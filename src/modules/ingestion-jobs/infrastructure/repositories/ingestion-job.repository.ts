import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/database/prisma.service';
import { IIngestionJobRepository } from '../../domain/repositories/ingestion-job.repository.interface';
import { IngestionJobEntity } from '../../domain/entities/ingestion-job.entity';
import { IngestionStatus } from '@prisma/client';

@Injectable()
export class IngestionJobRepository implements IIngestionJobRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<IngestionJobEntity | null> {
    const job = await this.prisma.ingestionJob.findUnique({
      where: { id },
    });

    return job ? IngestionJobEntity.fromPrisma(job) : null;
  }

  async findByUserId(userId: string, status?: IngestionStatus): Promise<IngestionJobEntity[]> {
    const jobs = await this.prisma.ingestionJob.findMany({
      where: {
        userId,
        ...(status && { status }),
      },
      orderBy: { createdAt: 'desc' },
    });

    return jobs.map(IngestionJobEntity.fromPrisma);
  }

  async findByStatus(status: IngestionStatus): Promise<IngestionJobEntity[]> {
    const jobs = await this.prisma.ingestionJob.findMany({
      where: { status },
      orderBy: { createdAt: 'asc' },
    });

    return jobs.map(IngestionJobEntity.fromPrisma);
  }

  async create(
    data: Omit<IngestionJobEntity, 'id' | 'createdAt' | 'updatedAt' | 'processedAt'>,
  ): Promise<IngestionJobEntity> {
    const job = await this.prisma.ingestionJob.create({
      data: {
        userId: data.userId,
        attachmentId: data.attachmentId,
        status: data.status,
        extractedJson: data.extractedJson as any,
        rawText: data.rawText || undefined,
        confidence: data.confidence || undefined,
        errorMessage: data.errorMessage || undefined,
      },
    });

    return IngestionJobEntity.fromPrisma(job);
  }

  async update(id: string, data: Partial<IngestionJobEntity>): Promise<IngestionJobEntity> {
    const job = await this.prisma.ingestionJob.update({
      where: { id },
      data: {
        status: data.status,
        extractedJson: data.extractedJson as any,
        rawText: data.rawText,
        confidence: data.confidence,
        errorMessage: data.errorMessage,
        processedAt: data.processedAt,
      },
    });

    return IngestionJobEntity.fromPrisma(job);
  }
}
