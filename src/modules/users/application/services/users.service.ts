import { Injectable, NotFoundException } from '@nestjs/common';
import { IUserRepository } from '@/modules/auth/domain/repositories/user.repository.interface';

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: IUserRepository) {}

  async getProfile(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
    };
  }
}
