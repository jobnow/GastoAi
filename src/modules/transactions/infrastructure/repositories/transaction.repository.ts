import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/database/prisma.service';
import { ITransactionRepository } from '../../domain/repositories/transaction.repository.interface';
import { TransactionEntity } from '../../domain/entities/transaction.entity';
import { TransactionType } from '@prisma/client';

@Injectable()
export class TransactionRepository implements ITransactionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<TransactionEntity | null> {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
    });

    return transaction ? TransactionEntity.fromPrisma(transaction) : null;
  }

  async findByUserId(
    userId: string,
    filters?: {
      type?: TransactionType;
      categoryId?: string;
      startDate?: Date;
      endDate?: Date;
      page?: number;
      limit?: number;
    },
  ): Promise<{ data: TransactionEntity[]; total: number }> {
    const page = filters?.page || 1;
    const limit = filters?.limit || 50;
    const skip = (page - 1) * limit;

    const where: any = { userId };

    if (filters?.type) {
      where.type = filters.type;
    }

    if (filters?.categoryId) {
      where.categoryId = filters.categoryId;
    }

    if (filters?.startDate || filters?.endDate) {
      where.date = {};
      if (filters.startDate) {
        where.date.gte = filters.startDate;
      }
      if (filters.endDate) {
        where.date.lte = filters.endDate;
      }
    }

    const [data, total] = await Promise.all([
      this.prisma.transaction.findMany({
        where,
        skip,
        take: limit,
        orderBy: { date: 'desc' },
      }),
      this.prisma.transaction.count({ where }),
    ]);

    return {
      data: data.map(TransactionEntity.fromPrisma),
      total,
    };
  }

  async create(
    data: Omit<TransactionEntity, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<TransactionEntity> {
    const transaction = await this.prisma.transaction.create({
      data: {
        userId: data.userId,
        type: data.type,
        amountCents: data.amountCents,
        date: data.date,
        description: data.description || undefined,
        merchant: data.merchant || undefined,
        categoryId: data.categoryId || undefined,
        source: data.source,
        attachmentId: data.attachmentId || undefined,
      },
    });

    return TransactionEntity.fromPrisma(transaction);
  }

  async update(id: string, data: Partial<TransactionEntity>): Promise<TransactionEntity> {
    const transaction = await this.prisma.transaction.update({
      where: { id },
      data: {
        type: data.type,
        amountCents: data.amountCents,
        date: data.date,
        description: data.description,
        merchant: data.merchant,
        categoryId: data.categoryId,
      },
    });

    return TransactionEntity.fromPrisma(transaction);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.transaction.delete({
      where: { id },
    });
  }

  async aggregateByMonth(userId: string, month: string): Promise<any> {
    const [year, monthNum] = month.split('-').map(Number);
    const startDate = new Date(year, monthNum - 1, 1);
    const endDate = new Date(year, monthNum, 0, 23, 59, 59);

    const transactions = await this.prisma.transaction.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    const income = transactions
      .filter((t) => t.type === 'INCOME')
      .reduce((sum, t) => sum + t.amountCents, 0);

    const expense = transactions
      .filter((t) => t.type === 'EXPENSE')
      .reduce((sum, t) => sum + t.amountCents, 0);

    return {
      month,
      income,
      expense,
      balance: income - expense,
      transactionCount: transactions.length,
    };
  }
}
