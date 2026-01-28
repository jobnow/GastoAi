import { RecurringRuleEntity } from '../entities/recurring-rule.entity';

export interface IRecurringRuleRepository {
  findById(id: string): Promise<RecurringRuleEntity | null>;
  findByUserId(userId: string): Promise<RecurringRuleEntity[]>;
  findDueRules(beforeDate: Date): Promise<RecurringRuleEntity[]>;
  create(data: Omit<RecurringRuleEntity, 'id' | 'createdAt' | 'updatedAt' | 'lastRunAt'>): Promise<RecurringRuleEntity>;
  update(id: string, data: Partial<RecurringRuleEntity>): Promise<RecurringRuleEntity>;
  delete(id: string): Promise<void>;
}
