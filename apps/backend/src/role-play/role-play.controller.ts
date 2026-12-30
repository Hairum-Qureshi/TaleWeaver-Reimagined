import { Controller } from '@nestjs/common';
import { RolePlayService } from './role-play.service';

@Controller('role-play')
export class RolePlayController {
  constructor(private readonly rolePlayService: RolePlayService) {}
}
