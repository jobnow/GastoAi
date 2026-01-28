import { IngestionStatus } from '@prisma/client';

export interface ExtractedData {
  type: 'INCOME' | 'EXPENSE';
  amountCents: number;
  date: string;
  merchant?: string;
  description?: string;
  confidence: number;
}

export class IngestionJobEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly attachmentId: string,
    public readonly status: IngestionStatus,
    public readonly extractedJson: ExtractedData | null,
    public readonly rawText: string | null,
    public readonly confidence: number | null,
    public readonly errorMessage: string | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly processedAt: Date | null,
  ) {}

  static fromPrisma(data: any): IngestionJobEntity {
    return new IngestionJobEntity(
      data.id,
      data.userId,
      data.attachmentId,
      data.status,
      data.extractedJson,
      data.rawText,
      data.confidence,
      data.errorMessage,
      data.createdAt,
      data.updatedAt,
      data.processedAt,
    );
  }
}
