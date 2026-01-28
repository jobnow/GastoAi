import { Injectable, NotFoundException } from '@nestjs/common';
import { IRecurringRuleRepository } from '../../domain/repositories/recurring-rule.repository.interface';
import { CreateRecurringRuleDto } from '../dto/create-recurring-rule.dto';
import { UpdateRecurringRuleDto } from '../dto/update-recurring-rule.dto';

@Injectable()
export class RecurringRulesService {
  constructor(private readonly recurringRuleRepository: IRecurringRuleRepository) {}

  async findAll(userId: string) {
    return this.recurringRuleRepository.findByUserId(userId);
  }

  async findOne(id: string) {
    const rule = await this.recurringRuleRepository.findById(id);
    if (!rule) {
      throw new NotFoundException('Recurring rule not found');
    }

    return rule;
  }

  async create(userId: string, dto: CreateRecurringRuleDto) {
    return this.recurringRuleRepository.create({
      userId,
      amountCents: dto.amountCents,
      interval: dto.interval,
      nextRunAt: new Date(dto.nextRunAt),
      categoryId: dto.categoryId,
      description: dto.description,
      merchant: dto.merchant,
      enabled: dto.enabled ?? true,
    });
  }

  async update(id: string, dto: UpdateRecurringRuleDto) {
    const rule = await this.recurringRuleRepository.findById(id);
    if (!rule) {
      throw new NotFoundException('Recurring rule not found');
    }

    return this.recurringRuleRepository.update(id, {
      amountCents: dto.amountCents,
      interval: dto.interval,
      nextRunAt: dto.nextRunAt ? new Date(dto.nextRunAt) : undefined,
      categoryId: dto.categoryId,
      description: dto.description,
      merchant: dto.merchant,
      enabled: dto.enabled,
    });
  }

  async delete(id: string) {
    const rule = await this.recurringRuleRepository.findById(id);
    if (!rule) {
      throw new NotFoundException('Recurring rule not found');
    }

    await this.recurringRuleRepository.delete(id);
  }
}
