import { CategoryEntity } from '../entities/category.entity';

export interface ICategoryRepository {
  findById(id: string): Promise<CategoryEntity | null>;
  findByUserId(userId: string): Promise<CategoryEntity[]>;
  findGlobal(): Promise<CategoryEntity[]>;
  create(data: Omit<CategoryEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<CategoryEntity>;
  update(id: string, data: Partial<CategoryEntity>): Promise<CategoryEntity>;
  delete(id: string): Promise<void>;
}
