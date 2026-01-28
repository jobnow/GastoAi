export class CategoryEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string | null,
    public readonly name: string,
    public readonly description: string | null,
    public readonly color: string | null,
    public readonly icon: string | null,
    public readonly parentId: string | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static fromPrisma(data: any): CategoryEntity {
    return new CategoryEntity(
      data.id,
      data.userId,
      data.name,
      data.description,
      data.color,
      data.icon,
      data.parentId,
      data.createdAt,
      data.updatedAt,
    );
  }
}
