import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway()
export class NotificationsGateway {
  @WebSocketServer()
  server!: Server;

  // Emit a new notification to all connected clients
  emitNewNotification(userId: string) {
    this.server.to(`user:${userId}`).emit('notification:created');
  }
}
