import { StartersService } from './starters.service';

export class StartersGateway {
  constructor(private readonly startersService: StartersService) {}
}
