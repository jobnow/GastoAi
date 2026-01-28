import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { IIngestionJobRepository } from '../../domain/repositories/ingestion-job.repository.interface';
import { CreateIngestionJobDto } from '../dto/create-ingestion-job.dto';
import { IngestionStatus } from '@prisma/client';

@Injectable()
export class IngestionJobsService {
  constructor(
    private readonly ingestionJobRepository: IIngestionJobRepository,
    @InjectQueue('ingestion') private readonly ingestionQueue: Queue,
  ) {}

  async create(userId: string, dto: CreateIngestionJobDto) {
    const job = await this.ingestionJobRepository.create({
      userId,
      attachmentId: dto.attachmentId,
      status: IngestionStatus.PENDING,
      extractedJson: null,
      rawText: null,
      confidence: null,
      errorMessage: null,
    });

    // Adicionar job na fila
    await this.ingestionQueue.add('process-attachment', {
      jobId: job.id,
      userId,
      attachmentId: dto.attachmentId,
    });

    return job;
  }

  async findAll(userId: string, status?: IngestionStatus) {
    return this.ingestionJobRepository.findByUserId(userId, status);
  }

  async findOne(id: string) {
    const job = await this.ingestionJobRepository.findById(id);
    if (!job) {
      throw new NotFoundException('Ingestion job not found');
    }

    return job;
  }
}
