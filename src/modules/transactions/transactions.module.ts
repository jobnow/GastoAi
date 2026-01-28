import { Module } from '@nestjs/common';
import { TransactionsController } from './interfaces/controllers/transactions.controller';
import { TransactionsService } from './application/services/transactions.service';
import { TransactionRepository } from './infrastructure/repositories/transaction.repository';
import { ITransactionRepository } from './domain/repositories/transaction.repository.interface';
import { IngestionJobRepository } from '../ingestion-jobs/infrastructure/repositories/ingestion-job.repository';
import { IIngestionJobRepository } from '../ingestion-jobs/domain/repositories/ingestion-job.repository.interface';

@Module({
  controllers: [TransactionsController],
  providers: [
    TransactionsService,
    {
      provide: ITransactionRepository,
      useClass: TransactionRepository,
    },
    {
      provide: IIngestionJobRepository,
      useClass: IngestionJobRepository,
    },
  ],
  exports: [TransactionsService, ITransactionRepository],
})
export class TransactionsModule {}
