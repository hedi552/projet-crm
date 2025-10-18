import { Module } from '@nestjs/common';
import { MySQLService } from './database.service';

@Module({
  providers: [MySQLService],
  exports: [MySQLService],
})
export class DatabaseModule {}
