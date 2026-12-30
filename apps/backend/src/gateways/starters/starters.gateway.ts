import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway()
export class StartersGateway {
  @WebSocketServer()
  server!: Server;

  // Emit a new starter to all connected clients
  emitNewStarter() {
    this.server.emit('starter:created');
  }
}
