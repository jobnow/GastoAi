import { Injectable } from '@nestjs/common';
import { IRuleRepository } from '../../domain/repositories/rule.repository.interface';

@Injectable()
export class RulesEngineService {
  constructor(private readonly ruleRepository: IRuleRepository) {}

  async suggestCategory(userId: string, text: string): Promise<string | null> {
    const rules = await this.ruleRepository.findByUserId(userId);

    // Aplicar regras em ordem de prioridade
    for (const rule of rules) {
      if (rule.matches(text)) {
        return rule.categoryId;
      }
    }

    return null;
  }

  async learnFromCorrection(
    userId: string,
    merchant: string,
    categoryId: string,
  ): Promise<void> {
    // Criar regra simples baseada na correção do usuário
    const existingRules = await this.ruleRepository.findByUserId(userId);
    const maxPriority = existingRules.length > 0 ? Math.max(...existingRules.map((r) => r.priority)) : 0;

    await this.ruleRepository.create({
      userId,
      matchType: 'CONTAINS',
      pattern: merchant.toLowerCase(),
      categoryId,
      priority: maxPriority + 1,
      enabled: true,
    });
  }
}
