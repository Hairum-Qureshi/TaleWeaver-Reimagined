import { StartersService } from './starters.service';
import { WebSocketGateway } from '@nestjs/websockets';

@WebSocketGateway()
export class StartersGateway {
  constructor(private readonly startersService: StartersService) {}
}
