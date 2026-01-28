import { TransactionEntity } from '../entities/transaction.entity';
import { TransactionType } from '@prisma/client';

export interface ITransactionRepository {
  findById(id: string): Promise<TransactionEntity | null>;
  findByUserId(
    userId: string,
    filters?: {
      type?: TransactionType;
      categoryId?: string;
      startDate?: Date;
      endDate?: Date;
      page?: number;
      limit?: number;
    },
  ): Promise<{ data: TransactionEntity[]; total: number }>;
  create(data: Omit<TransactionEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<TransactionEntity>;
  update(id: string, data: Partial<TransactionEntity>): Promise<TransactionEntity>;
  delete(id: string): Promise<void>;
  aggregateByMonth(userId: string, month: string): Promise<any>;
}
