import { Injectable } from '@nestjs/common';
import * as postgresDb from '../providers/postgres-db';
import * as transactional from '@nestjs-cls/transactional';

@Injectable()
export class NotificationRepository {
  constructor(
    @transactional.InjectTransaction()
    private readonly db: postgresDb.TransactionalDatabase,
  ) {}
}
