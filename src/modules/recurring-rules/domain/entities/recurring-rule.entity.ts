import { RecurringInterval } from '@prisma/client';

export class RecurringRuleEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly amountCents: number,
    public readonly interval: RecurringInterval,
    public readonly nextRunAt: Date,
    public readonly categoryId: string | null,
    public readonly description: string | null,
    public readonly merchant: string | null,
    public readonly enabled: boolean,
    public readonly lastRunAt: Date | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static fromPrisma(data: any): RecurringRuleEntity {
    return new RecurringRuleEntity(
      data.id,
      data.userId,
      data.amountCents,
      data.interval,
      data.nextRunAt,
      data.categoryId,
      data.description,
      data.merchant,
      data.enabled,
      data.lastRunAt,
      data.createdAt,
      data.updatedAt,
    );
  }
}
