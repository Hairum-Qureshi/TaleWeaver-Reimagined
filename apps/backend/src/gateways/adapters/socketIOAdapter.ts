import { IoAdapter } from '@nestjs/platform-socket.io';
import { INestApplicationContext } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export class SocketIOAdapter extends IoAdapter {
  private readonly configService: ConfigService;

  constructor(app: INestApplicationContext) {
    super(app);
    this.configService = app.get(ConfigService);
  }

  createIOServer(port: number, options?: any) {
    const cors = {
      origin: this.configService.get<string>('FRONTEND_URL'),
      credentials: true,
    };

    return super.createIOServer(port, {
      ...options,
      cors,
    });
  }
}
