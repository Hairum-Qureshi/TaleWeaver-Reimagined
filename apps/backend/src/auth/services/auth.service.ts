import {
  ForbiddenException,
  HttpException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import type { Response } from 'express';
import { UserRepository } from 'src/repositories/user.repository';
import { OAuth2Client } from 'google-auth-library';
import SnowflakeId from 'snowflake-id';
import type { Database } from 'src/providers/postgres-db';
import type { UserPayload } from '@repo/shared-types';
import { TokensService } from './tokens.service';
import { CookieService } from './cookie.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import crypto from 'crypto';
import type { Cache } from 'cache-manager';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
  constructor(
    @Inject('GoogleOAuthClient') private googleOAuthClient: OAuth2Client,
    @Inject('NeonDBProvider') private readonly db: Database,
    private readonly userRepository: UserRepository,
    private tokensService: TokensService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private cookieService: CookieService,
    private httpService: HttpService,
    private configService: ConfigService,
  ) {}

  private async configureTokenCookies(
    res: Response,
    userId: string,
    email: string,
  ) {
    const { accessToken, refreshToken } =
      await this.tokensService.generateTokens(userId, email);

    const sid = crypto.randomBytes(16).toString('hex');

    await this.tokensService.setRefreshToken(userId, sid, refreshToken);

    this.cookieService.setAuthCookies(res, refreshToken, accessToken, sid);
  }

  private parseDiscordAvatar(user: {
    id: string;
    avatar: string | null;
    discriminator: string;
  }) {
    if (user.avatar) {
      const extension = user.avatar.startsWith('a_') ? 'gif' : 'png';
      return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${extension}`;
    }

    const index =
      user.discriminator === '0'
        ? Number((BigInt(user.id) >> 22n) % 6n)
        : Number(user.discriminator) % 5;
    return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
  }

  private async createUser(
    res: Response,
    username: string,
    avatar: string,
    email: string,
    global_name: string,
    last_name: string,
    provider: 'google' | 'discord',
    provider_id: string,
  ) {
    const snowflake = new SnowflakeId({
      mid: 42,
      offset: (2026 - 1970) * 31536000 * 1000,
    });

    const createdUser = await this.userRepository.createUser({
      id: snowflake.generate(),
      username: username,
      first_name: global_name,
      last_name: last_name,
      email,
      profile_picture: avatar,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      provider,
      provider_id,
    });

    await this.configureTokenCookies(res, createdUser.id, createdUser.email);
  }

  async googleAuth(accessToken: string, res: Response) {
    const response = await firstValueFrom(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      this.httpService.get('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }),
    );

    if (response.status !== 200) {
      throw new UnauthorizedException('Invalid Google access token');
    }

    const googleUser = (await response.data) as {
      email: string;
      picture: string;
      given_name: string;
      family_name: string;
      sub: string;
    };

    if (!googleUser?.email)
      throw new UnauthorizedException('Invalid Google credentials');

    const {
      email,
      picture,
      given_name,
      family_name,
      sub: providerId,
    } = googleUser;

    const user = await this.userRepository.findUserByEmail(email);

    if (user) {
      await this.configureTokenCookies(res, user.id, user.email);
      return;
    }

    const username = email.split('@')[0]; // temp username
    await this.createUser(
      res,
      username,
      picture,
      email,
      given_name,
      family_name,
      'google',
      providerId,
    );
  }

  async discordAuth(code: string, res: Response) {
    const formData = new URLSearchParams();
    formData.append(
      'client_id',
      this.configService.get<string>('DISCORD_CLIENT_ID') || '',
    );
    formData.append(
      'client_secret',
      this.configService.get<string>('DISCORD_CLIENT_SECRET') || '',
    );
    formData.append('grant_type', 'authorization_code');
    formData.append('code', code);
    formData.append(
      'redirect_uri',
      this.configService.get<string>('DISCORD_REDIRECT_URI') || '',
    );

    const response = await firstValueFrom(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      this.httpService.post(
        'https://discord.com/api/v10/oauth2/token',
        formData,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        },
      ),
    );

    if (!response.data)
      throw new HttpException('Failed to get Discord access token', 500);

    const accessToken = response.data.access_token;

    const userInfo = await firstValueFrom(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      this.httpService.get('https://discord.com/api/v10/users/@me', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }),
    );

    const discordUser = userInfo.data;
    const { username, email, global_name, id: providerId } = discordUser;
    let avatarUrl = this.parseDiscordAvatar(discordUser);

    const user = await this.userRepository.findUserByEmail(email);

    if (user) {
      if (discordUser.avatar) {
        const extension = discordUser.avatar.startsWith('a_') ? 'gif' : 'png';
        avatarUrl = `https://cdn.discordapp.com/avatars/${discordUser.id}/${discordUser.avatar}.${extension}`;
      } else {
        const index =
          discordUser.discriminator === '0'
            ? Number((BigInt(user.id) >> 22n) % 6n)
            : Number(discordUser.discriminator) % 5;
        avatarUrl = `https://cdn.discordapp.com/embed/avatars/${index}.png`;
      }
      await this.configureTokenCookies(res, user.id, user.email);
      return {
        url: `${this.configService.get('FRONTEND_URL')}/all-starters`,
        statusCode: 302,
      };
    }

    await this.createUser(
      res,
      username,
      avatarUrl,
      email,
      global_name,
      '',
      'discord',
      providerId,
    );

    return {
      url: this.configService.get('FRONTEND_URL'),
      statusCode: 302,
    };
  }

  async refreshTokens(
    userId: string,
    refreshToken: string,
    sid: string,
    response: Response,
  ) {
    const RT_KEY = `rt:${sid}`;

    const sessionData = await this.cacheManager.get<{
      refreshTokenHash: string;
      userId: string;
    }>(RT_KEY);

    if (!sessionData || sessionData.userId !== userId)
      throw new UnauthorizedException('Unauthorized');

    // hash the refresh token being passed in
    const currentHashedRefreshToken =
      this.tokensService.hashRefreshToken(refreshToken);

    // compare the hashed refresh token with the stored hash via crypto
    if (currentHashedRefreshToken !== sessionData.refreshTokenHash)
      throw new ForbiddenException('Access Denied');

    const user = await this.userRepository.getUserById(userId);

    if (!user) throw new UnauthorizedException('Unauthorized');

    await this.cacheManager.del(RT_KEY);

    const tokens = await this.tokensService.generateTokens(user.id, user.email);

    await this.tokensService.setRefreshToken(userId, sid, tokens.refreshToken);

    this.cookieService.setAuthCookies(
      response,
      tokens.refreshToken,
      tokens.accessToken,
      sid,
    );

    return { message: 'Tokens refreshed successfully' };
  }

  async signOut(response: Response, sid: string, userId: string) {
    // find the refresh token in the cache using the sid
    const RT_KEY = `rt:${sid}`;
    const sessionData = await this.cacheManager.get<{
      refreshTokenHash: string;
      userId: string;
    }>(RT_KEY);

    if (!sessionData || sessionData.userId !== userId)
      throw new UnauthorizedException('Unauthorized');

    await this.cacheManager.del(RT_KEY);

    this.cookieService.removeCookies(response);
  }

  async getCurrentUser(userId: string): Promise<UserPayload> {
    const user = await this.userRepository.getCachedUserById(userId);

    if (!user) throw new NotFoundException('User not found');

    return user;
  }
}
