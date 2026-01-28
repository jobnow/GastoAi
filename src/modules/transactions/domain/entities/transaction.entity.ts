import { TransactionType, TransactionSource } from '@prisma/client';

export class TransactionEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly type: TransactionType,
    public readonly amountCents: number,
    public readonly date: Date,
    public readonly description: string | null,
    public readonly merchant: string | null,
    public readonly categoryId: string | null,
    public readonly source: TransactionSource,
    public readonly attachmentId: string | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static fromPrisma(data: any): TransactionEntity {
    return new TransactionEntity(
      data.id,
      data.userId,
      data.type,
      data.amountCents,
      data.date,
      data.description,
      data.merchant,
      data.categoryId,
      data.source,
      data.attachmentId,
      data.createdAt,
      data.updatedAt,
    );
  }
}
