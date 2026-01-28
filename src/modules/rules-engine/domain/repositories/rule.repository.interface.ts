import { RuleEntity } from '../entities/rule.entity';

export interface IRuleRepository {
  findByUserId(userId: string): Promise<RuleEntity[]>;
  findById(id: string): Promise<RuleEntity | null>;
  create(data: Omit<RuleEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<RuleEntity>;
  update(id: string, data: Partial<RuleEntity>): Promise<RuleEntity>;
  delete(id: string): Promise<void>;
}
