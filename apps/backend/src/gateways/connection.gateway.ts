import { ConnectionService } from './connection.service';
import { Socket } from 'socket.io';
import { WebSocketGateway } from '@nestjs/websockets';

@WebSocketGateway()
export class ConnectionGateway {
  constructor(private readonly connectionService: ConnectionService) {}

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);

    client.emit('connected', {
      message: 'Successfully connected to WebSocket gateway',
      socketId: client.id,
    });
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }
}
