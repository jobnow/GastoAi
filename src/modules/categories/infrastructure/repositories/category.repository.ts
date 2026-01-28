import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/database/prisma.service';
import { ICategoryRepository } from '../../domain/repositories/category.repository.interface';
import { CategoryEntity } from '../../domain/entities/category.entity';

@Injectable()
export class CategoryRepository implements ICategoryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<CategoryEntity | null> {
    const category = await this.prisma.category.findUnique({
      where: { id },
    });

    return category ? CategoryEntity.fromPrisma(category) : null;
  }

  async findByUserId(userId: string): Promise<CategoryEntity[]> {
    const categories = await this.prisma.category.findMany({
      where: { userId },
    });

    return categories.map(CategoryEntity.fromPrisma);
  }

  async findGlobal(): Promise<CategoryEntity[]> {
    const categories = await this.prisma.category.findMany({
      where: { userId: null },
    });

    return categories.map(CategoryEntity.fromPrisma);
  }

  async create(
    data: Omit<CategoryEntity, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<CategoryEntity> {
    const category = await this.prisma.category.create({
      data: {
        userId: data.userId || undefined,
        name: data.name,
        description: data.description || undefined,
        color: data.color || undefined,
        icon: data.icon || undefined,
        parentId: data.parentId || undefined,
      },
    });

    return CategoryEntity.fromPrisma(category);
  }

  async update(id: string, data: Partial<CategoryEntity>): Promise<CategoryEntity> {
    const category = await this.prisma.category.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
        color: data.color,
        icon: data.icon,
        parentId: data.parentId,
      },
    });

    return CategoryEntity.fromPrisma(category);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.category.delete({
      where: { id },
    });
  }
}
