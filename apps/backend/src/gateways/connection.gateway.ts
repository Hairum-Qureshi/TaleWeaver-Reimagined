import { WebSocketGateway } from '@nestjs/websockets';
import { ConnectionService } from './connection.service';

@WebSocketGateway()
export class ConnectionGateway {
  constructor(private readonly connectionService: ConnectionService) {}
}
