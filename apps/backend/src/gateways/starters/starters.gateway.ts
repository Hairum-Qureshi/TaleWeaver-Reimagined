import { WebSocketGateway } from '@nestjs/websockets';
import { StartersService } from './starters.service';

@WebSocketGateway()
export class StartersGateway {
  constructor(private readonly startersService: StartersService) {}
}
