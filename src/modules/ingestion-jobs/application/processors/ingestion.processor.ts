import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Injectable } from '@nestjs/common';
import { Logger } from '@/infrastructure/logger/logger.service';
import { IIngestionJobRepository } from '../../domain/repositories/ingestion-job.repository.interface';
import { IngestionStatus } from '@prisma/client';
import { MockAiExtractorService } from '@/modules/rules-engine/application/services/mock-ai-extractor.service';
import { RulesEngineService } from '@/modules/rules-engine/application/services/rules-engine.service';

interface IngestionJobData {
  jobId: string;
  userId: string;
  attachmentId: string;
}

@Processor('ingestion')
@Injectable()
export class IngestionProcessor extends WorkerHost {
  constructor(
    private readonly logger: Logger,
    private readonly ingestionJobRepository: IIngestionJobRepository,
    private readonly aiExtractor: MockAiExtractorService,
    private readonly rulesEngine: RulesEngineService,
  ) {
    super();
  }

  async process(job: Job<IngestionJobData>) {
    const { jobId, userId, attachmentId } = job.data;

    this.logger.log(`Processing ingestion job ${jobId}`, 'IngestionProcessor');

    try {
      // Atualizar status para PROCESSING
      await this.ingestionJobRepository.update(jobId, {
        status: IngestionStatus.PROCESSING,
      });

      // Extrair dados usando IA (mock)
      const extractedData = await this.aiExtractor.extract(attachmentId);

      // Aplicar regras de categorização
      const categoryId = await this.rulesEngine.suggestCategory(
        userId,
        extractedData.merchant || extractedData.description || '',
      );

      // Determinar status baseado na confiança
      const config = global['APP_CONFIG'] || {};
      const confidenceThreshold = parseFloat(config.AI_CONFIDENCE_THRESHOLD || '0.85');
      const status =
        extractedData.confidence >= confidenceThreshold
          ? IngestionStatus.AUTO_APPROVED
          : IngestionStatus.NEEDS_REVIEW;

      // Atualizar job com resultado
      await this.ingestionJobRepository.update(jobId, {
        status,
        extractedJson: {
          ...extractedData,
          categoryId,
        },
        confidence: extractedData.confidence,
        processedAt: new Date(),
      });

      this.logger.log(`Ingestion job ${jobId} completed with status ${status}`, 'IngestionProcessor');
    } catch (error) {
      this.logger.error(
        `Error processing ingestion job ${jobId}`,
        error instanceof Error ? error.stack : String(error),
        'IngestionProcessor',
      );

      await this.ingestionJobRepository.update(jobId, {
        status: IngestionStatus.ERROR,
        errorMessage: error instanceof Error ? error.message : String(error),
        processedAt: new Date(),
      });

      throw error;
    }
  }
}
