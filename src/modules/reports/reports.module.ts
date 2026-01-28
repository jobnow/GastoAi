import { Module } from '@nestjs/common';
import { ReportsController } from './interfaces/controllers/reports.controller';
import { ReportsService } from './application/services/reports.service';
import { TransactionsModule } from '../transactions/transactions.module';
import { DatabaseModule } from '@/infrastructure/database/database.module';

@Module({
  imports: [TransactionsModule, DatabaseModule],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
