import { MatchType } from '@prisma/client';

export class RuleEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly matchType: MatchType,
    public readonly pattern: string,
    public readonly categoryId: string,
    public readonly priority: number,
    public readonly enabled: boolean,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static fromPrisma(data: any): RuleEntity {
    return new RuleEntity(
      data.id,
      data.userId,
      data.matchType,
      data.pattern,
      data.categoryId,
      data.priority,
      data.enabled,
      data.createdAt,
      data.updatedAt,
    );
  }

  matches(text: string): boolean {
    if (!this.enabled) {
      return false;
    }

    const normalizedText = text.toLowerCase();
    const normalizedPattern = this.pattern.toLowerCase();

    switch (this.matchType) {
      case 'EXACT':
        return normalizedText === normalizedPattern;
      case 'CONTAINS':
        return normalizedText.includes(normalizedPattern);
      case 'REGEX':
        try {
          const regex = new RegExp(normalizedPattern, 'i');
          return regex.test(text);
        } catch {
          return false;
        }
      default:
        return false;
    }
  }
}
