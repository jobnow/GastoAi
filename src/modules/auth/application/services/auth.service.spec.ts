import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { UserEntity } from '../../domain/entities/user.entity';
import * as bcrypt from 'bcrypt';

describe('AuthService', () => {
  let service: AuthService;
  let userRepository: jest.Mocked<IUserRepository>;
  let jwtService: jest.Mocked<JwtService>;

  beforeEach(async () => {
    const mockUserRepository = {
      findByEmail: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
    };

    const mockJwtService = {
      sign: jest.fn(),
      verify: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: IUserRepository,
          useValue: mockUserRepository,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    userRepository = module.get(IUserRepository);
    jwtService = module.get(JwtService);

    // Mock global config
    global['APP_CONFIG'] = {
      JWT_SECRET: 'test-secret',
      JWT_EXPIRES_IN: '15m',
      JWT_REFRESH_SECRET: 'test-refresh-secret',
      JWT_REFRESH_EXPIRES_IN: '7d',
    };
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('register', () => {
    it('should register a new user', async () => {
      const dto = {
        email: 'test@example.com',
        name: 'Test User',
        password: 'password123',
      };

      userRepository.findByEmail.mockResolvedValue(null);
      userRepository.create.mockResolvedValue(
        UserEntity.fromPrisma({
          id: '1',
          email: dto.email,
          password: 'hashed',
          name: dto.name,
          createdAt: new Date(),
          updatedAt: new Date(),
        }),
      );
      jwtService.sign.mockReturnValue('token');

      const result = await service.register(dto);

      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('refreshToken');
      expect(result.user.email).toBe(dto.email);
    });

    it('should throw if email already exists', async () => {
      const dto = {
        email: 'test@example.com',
        name: 'Test User',
        password: 'password123',
      };

      userRepository.findByEmail.mockResolvedValue(
        UserEntity.fromPrisma({
          id: '1',
          email: dto.email,
          password: 'hashed',
          name: dto.name,
          createdAt: new Date(),
          updatedAt: new Date(),
        }),
      );

      await expect(service.register(dto)).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('login', () => {
    it('should login with valid credentials', async () => {
      const dto = {
        email: 'test@example.com',
        password: 'password123',
      };

      const hashedPassword = await bcrypt.hash(dto.password, 10);

      userRepository.findByEmail.mockResolvedValue(
        UserEntity.fromPrisma({
          id: '1',
          email: dto.email,
          password: hashedPassword,
          name: 'Test User',
          createdAt: new Date(),
          updatedAt: new Date(),
        }),
      );
      jwtService.sign.mockReturnValue('token');

      const result = await service.login(dto);

      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('refreshToken');
    });

    it('should throw with invalid credentials', async () => {
      const dto = {
        email: 'test@example.com',
        password: 'wrongpassword',
      };

      const hashedPassword = await bcrypt.hash('password123', 10);

      userRepository.findByEmail.mockResolvedValue(
        UserEntity.fromPrisma({
          id: '1',
          email: dto.email,
          password: hashedPassword,
          name: 'Test User',
          createdAt: new Date(),
          updatedAt: new Date(),
        }),
      );

      await expect(service.login(dto)).rejects.toThrow(UnauthorizedException);
    });
  });
});
