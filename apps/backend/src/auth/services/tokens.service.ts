import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import type { Cache } from 'cache-manager';
import crypto from 'crypto';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import * as cookie from 'cookie';

@Injectable()
export class TokensService {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async generateTokens(userId: string, email: string) {
    const [accessToken, refreshToken] = await Promise.all([
      // access token
      this.jwtService.signAsync(
        { sub: userId, email },
        {
          secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
          expiresIn: 60 * 15,
        },
      ),

      // refresh token
      this.jwtService.signAsync(
        { sub: userId, email },
        {
          secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
          expiresIn: 60 * 60 * 24 * 7,
        },
      ),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }

  async setRefreshToken(userId: string, sid: string, refreshToken: string) {
    const refreshTokenHash = this.hashRefreshToken(refreshToken);
    await this.cacheManager.set(
      `rt:${sid}`,
      {
        refreshTokenHash,
        userId,
      },
      // Env values are strings, and the cache silently skips expiry for a non-number TTL
      Number(this.configService.getOrThrow('JWT_REFRESH_EXPIRY')), // milliseconds (1 week)
    );
  }

  hashRefreshToken(refreshToken: string) {
    return crypto.createHash('sha256').update(refreshToken).digest('hex');
  }

  async verifyWebSocketUser(rawCookies: string | undefined) {
    if (!rawCookies) throw new Error('Unauthorized: No cookies sent');

    const parsedCookies = cookie.parse(rawCookies);
    const accessToken = parsedCookies['accessToken'];

    if (!accessToken)
      return new UnauthorizedException('Unauthorized: Missing access token');

    if (!accessToken)
      throw new UnauthorizedException('Unauthorized: Missing access token');

    try {
      const payload = await this.jwtService.verifyAsync(accessToken as string, {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
      });

      const userId = payload.sub as string;
      return userId;
    } catch (error) {
      console.log(error);
      throw new UnauthorizedException('Unauthorized: Invalid access token');
    }
  }
}
