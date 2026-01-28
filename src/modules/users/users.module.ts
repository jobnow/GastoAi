import { Module } from '@nestjs/common';
import { UsersController } from './interfaces/controllers/users.controller';
import { UsersService } from './application/services/users.service';
import { UserRepository } from '../auth/infrastructure/repositories/user.repository';
import { IUserRepository } from '../auth/domain/repositories/user.repository.interface';

@Module({
  controllers: [UsersController],
  providers: [
    UsersService,
    {
      provide: IUserRepository,
      useClass: UserRepository,
    },
  ],
  exports: [UsersService],
})
export class UsersModule {}
