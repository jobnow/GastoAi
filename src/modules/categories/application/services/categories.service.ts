import { Injectable, NotFoundException } from '@nestjs/common';
import { ICategoryRepository } from '../../domain/repositories/category.repository.interface';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { UpdateCategoryDto } from '../dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly categoryRepository: ICategoryRepository) {}

  async findAll(userId: string) {
    const [userCategories, globalCategories] = await Promise.all([
      this.categoryRepository.findByUserId(userId),
      this.categoryRepository.findGlobal(),
    ]);

    return [...globalCategories, ...userCategories];
  }

  async findOne(id: string) {
    const category = await this.categoryRepository.findById(id);
    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  async create(userId: string, dto: CreateCategoryDto) {
    return this.categoryRepository.create({
      userId,
      name: dto.name,
      description: dto.description,
      color: dto.color,
      icon: dto.icon,
      parentId: dto.parentId,
    });
  }

  async update(id: string, dto: UpdateCategoryDto) {
    const category = await this.categoryRepository.findById(id);
    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return this.categoryRepository.update(id, dto);
  }

  async delete(id: string) {
    const category = await this.categoryRepository.findById(id);
    if (!category) {
      throw new NotFoundException('Category not found');
    }

    await this.categoryRepository.delete(id);
  }
}
