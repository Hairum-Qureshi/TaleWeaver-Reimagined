import { Socket, Server } from 'socket.io';
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { TokensService } from 'src/auth/services/tokens.service';

@WebSocketGateway()
export class ConnectionGateway {
  constructor(private readonly tokensService: TokensService) {}

  @WebSocketServer()
  private server!: Server;

  private getConnectedUsers() {
    return [...this.server.sockets.adapter.rooms.keys()]
      .filter((room) => room.startsWith('user:'))
      .map((room) => room.replace('user:', ''));
  }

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

    const connectedUsers = this.getConnectedUsers();

    this.server.emit('connectedUsers', {
      users: connectedUsers,
    });
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);

    const connectedUsers = this.getConnectedUsers();
    console.log('in disconnect:', connectedUsers);

    this.server.emit('connectedUsers', {
      users: connectedUsers,
    });
  }
}
