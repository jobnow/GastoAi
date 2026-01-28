import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { ITransactionRepository } from '../../domain/repositories/transaction.repository.interface';
import { CreateTransactionDto } from '../dto/create-transaction.dto';
import { UpdateTransactionDto } from '../dto/update-transaction.dto';
import { TransactionFiltersDto } from '../dto/transaction-filters.dto';
import { TransactionSource, IngestionStatus } from '@prisma/client';
import { IIngestionJobRepository } from '../../ingestion-jobs/domain/repositories/ingestion-job.repository.interface';

@Injectable()
export class TransactionsService {
  constructor(
    private readonly transactionRepository: ITransactionRepository,
    private readonly ingestionJobRepository: IIngestionJobRepository,
  ) {}

  async findAll(userId: string, filters: TransactionFiltersDto) {
    return this.transactionRepository.findByUserId(userId, {
      type: filters.type,
      categoryId: filters.categoryId,
      startDate: filters.startDate ? new Date(filters.startDate) : undefined,
      endDate: filters.endDate ? new Date(filters.endDate) : undefined,
      page: filters.page,
      limit: filters.limit,
    });
  }

  async findOne(id: string) {
    const transaction = await this.transactionRepository.findById(id);
    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }

  async create(userId: string, dto: CreateTransactionDto) {
    return this.transactionRepository.create({
      userId,
      type: dto.type,
      amountCents: dto.amountCents,
      date: new Date(dto.date),
      description: dto.description,
      merchant: dto.merchant,
      categoryId: dto.categoryId,
      source: dto.source || TransactionSource.MANUAL,
      attachmentId: dto.attachmentId,
    });
  }

  async update(id: string, dto: UpdateTransactionDto) {
    const transaction = await this.transactionRepository.findById(id);
    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return this.transactionRepository.update(id, {
      type: dto.type,
      amountCents: dto.amountCents,
      date: dto.date ? new Date(dto.date) : undefined,
      description: dto.description,
      merchant: dto.merchant,
      categoryId: dto.categoryId,
    });
  }

  async delete(id: string) {
    const transaction = await this.transactionRepository.findById(id);
    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    await this.transactionRepository.delete(id);
  }

  async createFromIngestion(userId: string, ingestionJobId: string) {
    const job = await this.ingestionJobRepository.findById(ingestionJobId);
    if (!job) {
      throw new NotFoundException('Ingestion job not found');
    }

    if (job.userId !== userId) {
      throw new BadRequestException('Ingestion job does not belong to user');
    }

    if (job.status !== IngestionStatus.NEEDS_REVIEW && job.status !== IngestionStatus.AUTO_APPROVED) {
      throw new BadRequestException('Ingestion job is not ready to be confirmed');
    }

    if (!job.extractedJson) {
      throw new BadRequestException('Ingestion job has no extracted data');
    }

    const transaction = await this.transactionRepository.create({
      userId,
      type: job.extractedJson.type as any,
      amountCents: job.extractedJson.amountCents,
      date: new Date(job.extractedJson.date),
      description: job.extractedJson.description,
      merchant: job.extractedJson.merchant,
      categoryId: (job.extractedJson as any).categoryId,
      source: TransactionSource.AI_SCAN,
      attachmentId: job.attachmentId,
    });

    // Marcar job como CONFIRMED
    await this.ingestionJobRepository.update(ingestionJobId, {
      status: IngestionStatus.CONFIRMED,
    });

    return transaction;
  }
}
