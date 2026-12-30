import { Socket } from 'socket.io';
import { WebSocketGateway } from '@nestjs/websockets';
import { TokensService } from 'src/auth/services/tokens.service';

@WebSocketGateway()
export class ConnectionGateway {
  constructor(private readonly tokensService: TokensService) {}

  async handleConnection(client: Socket) {
    const rawCookies = client.handshake.headers.cookie;

    const userId = await this.tokensService.verifyWebSocketUser(rawCookies);

    await client.join(`user:${userId}`);

    console.log(
      `Client connected with Socket ID: ${client.id} and joined room: user:${userId}`,
    );

    client.emit('connected', {
      message: 'Successfully connected to WebSocket gateway',
      socketId: client.id,
    });
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }
}
