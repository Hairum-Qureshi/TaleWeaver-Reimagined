import { ConnectionService } from './connection.service';

export class ConnectionGateway {
  constructor(private readonly connectionService: ConnectionService) {}
}
