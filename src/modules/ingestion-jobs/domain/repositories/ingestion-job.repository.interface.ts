import { IngestionJobEntity } from '../entities/ingestion-job.entity';
import { IngestionStatus } from '@prisma/client';

export interface IIngestionJobRepository {
  findById(id: string): Promise<IngestionJobEntity | null>;
  findByUserId(userId: string, status?: IngestionStatus): Promise<IngestionJobEntity[]>;
  findByStatus(status: IngestionStatus): Promise<IngestionJobEntity[]>;
  create(data: Omit<IngestionJobEntity, 'id' | 'createdAt' | 'updatedAt' | 'processedAt'>): Promise<IngestionJobEntity>;
  update(id: string, data: Partial<IngestionJobEntity>): Promise<IngestionJobEntity>;
}
