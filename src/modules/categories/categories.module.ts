import { Module } from '@nestjs/common';
import { CategoriesController } from './interfaces/controllers/categories.controller';
import { CategoriesService } from './application/services/categories.service';
import { CategoryRepository } from './infrastructure/repositories/category.repository';
import { ICategoryRepository } from './domain/repositories/category.repository.interface';

@Module({
  controllers: [CategoriesController],
  providers: [
    CategoriesService,
    {
      provide: ICategoryRepository,
      useClass: CategoryRepository,
    },
  ],
  exports: [CategoriesService, ICategoryRepository],
})
export class CategoriesModule {}
