import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/database/prisma.service';
import { IRecurringRuleRepository } from '../../domain/repositories/recurring-rule.repository.interface';
import { RecurringRuleEntity } from '../../domain/entities/recurring-rule.entity';

@Injectable()
export class RecurringRuleRepository implements IRecurringRuleRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<RecurringRuleEntity | null> {
    const rule = await this.prisma.recurringRule.findUnique({
      where: { id },
    });

    return rule ? RecurringRuleEntity.fromPrisma(rule) : null;
  }

  async findByUserId(userId: string): Promise<RecurringRuleEntity[]> {
    const rules = await this.prisma.recurringRule.findMany({
      where: { userId },
      orderBy: { nextRunAt: 'asc' },
    });

    return rules.map(RecurringRuleEntity.fromPrisma);
  }

  async findDueRules(beforeDate: Date): Promise<RecurringRuleEntity[]> {
    const rules = await this.prisma.recurringRule.findMany({
      where: {
        enabled: true,
        nextRunAt: {
          lte: beforeDate,
        },
      },
    });

    return rules.map(RecurringRuleEntity.fromPrisma);
  }

  async create(
    data: Omit<RecurringRuleEntity, 'id' | 'createdAt' | 'updatedAt' | 'lastRunAt'>,
  ): Promise<RecurringRuleEntity> {
    const rule = await this.prisma.recurringRule.create({
      data: {
        userId: data.userId,
        amountCents: data.amountCents,
        interval: data.interval,
        nextRunAt: data.nextRunAt,
        categoryId: data.categoryId || undefined,
        description: data.description || undefined,
        merchant: data.merchant || undefined,
        enabled: data.enabled,
      },
    });

    return RecurringRuleEntity.fromPrisma(rule);
  }

  async update(id: string, data: Partial<RecurringRuleEntity>): Promise<RecurringRuleEntity> {
    const rule = await this.prisma.recurringRule.update({
      where: { id },
      data: {
        amountCents: data.amountCents,
        interval: data.interval,
        nextRunAt: data.nextRunAt,
        categoryId: data.categoryId,
        description: data.description,
        merchant: data.merchant,
        enabled: data.enabled,
        lastRunAt: data.lastRunAt,
      },
    });

    return RecurringRuleEntity.fromPrisma(rule);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.recurringRule.delete({
      where: { id },
    });
  }
}
