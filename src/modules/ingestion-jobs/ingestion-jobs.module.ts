import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { IngestionJobsController } from './interfaces/controllers/ingestion-jobs.controller';
import { IngestionJobsService } from './application/services/ingestion-jobs.service';
import { IngestionJobRepository } from './infrastructure/repositories/ingestion-job.repository';
import { IIngestionJobRepository } from './domain/repositories/ingestion-job.repository.interface';
import { IngestionProcessor } from './application/processors/ingestion.processor';
import { RulesEngineModule } from '../rules-engine/rules-engine.module';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'ingestion',
    }),
    RulesEngineModule,
  ],
  controllers: [IngestionJobsController],
  providers: [
    IngestionJobsService,
    {
      provide: IIngestionJobRepository,
      useClass: IngestionJobRepository,
    },
    IngestionProcessor,
  ],
  exports: [IngestionJobsService, IIngestionJobRepository],
})
export class IngestionJobsModule {}
