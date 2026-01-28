import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/database/prisma.service';
import { IRuleRepository } from '../../domain/repositories/rule.repository.interface';
import { RuleEntity } from '../../domain/entities/rule.entity';

@Injectable()
export class RuleRepository implements IRuleRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserId(userId: string): Promise<RuleEntity[]> {
    const rules = await this.prisma.rule.findMany({
      where: { userId, enabled: true },
      orderBy: { priority: 'desc' },
    });

    return rules.map(RuleEntity.fromPrisma);
  }

  async findById(id: string): Promise<RuleEntity | null> {
    const rule = await this.prisma.rule.findUnique({
      where: { id },
    });

    return rule ? RuleEntity.fromPrisma(rule) : null;
  }

  async create(data: Omit<RuleEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<RuleEntity> {
    const rule = await this.prisma.rule.create({
      data: {
        userId: data.userId,
        matchType: data.matchType,
        pattern: data.pattern,
        categoryId: data.categoryId,
        priority: data.priority,
        enabled: data.enabled,
      },
    });

    return RuleEntity.fromPrisma(rule);
  }

  async update(id: string, data: Partial<RuleEntity>): Promise<RuleEntity> {
    const rule = await this.prisma.rule.update({
      where: { id },
      data: {
        matchType: data.matchType,
        pattern: data.pattern,
        categoryId: data.categoryId,
        priority: data.priority,
        enabled: data.enabled,
      },
    });

    return RuleEntity.fromPrisma(rule);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.rule.delete({
      where: { id },
    });
  }
}
