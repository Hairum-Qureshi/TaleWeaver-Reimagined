import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { StarterWithOwner } from '@repo/shared-types';
import { Server } from 'socket.io';

@WebSocketGateway()
export class StartersGateway {
  @WebSocketServer()
  server!: Server;

  // Emit a new starter to all connected clients
  emitNewStarter(starter: StarterWithOwner) {
    this.server.emit('starter:created', starter);
    console.log('Emitted', starter);
  }
}
