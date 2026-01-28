import { Module, Global } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { z } from 'zod';

const configSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().default('3000'),
  API_PREFIX: z.string().default('api/v1'),
  DATABASE_URL: z.string(),
  REDIS_HOST: z.string().default('localhost'),
  REDIS_PORT: z.string().default('6379'),
  REDIS_PASSWORD: z.string().optional(),
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  STORAGE_PROVIDER: z.enum(['s3', 'r2']).default('s3'),
  STORAGE_ENDPOINT: z.string(),
  STORAGE_REGION: z.string(),
  STORAGE_BUCKET: z.string(),
  STORAGE_ACCESS_KEY_ID: z.string(),
  STORAGE_SECRET_ACCESS_KEY: z.string(),
  STORAGE_PRESIGNED_URL_EXPIRES_IN: z.string().default('3600'),
  AI_SERVICE_URL: z.string().optional(),
  AI_SERVICE_API_KEY: z.string().optional(),
  AI_CONFIDENCE_THRESHOLD: z.string().default('0.85'),
  RATE_LIMIT_TTL: z.string().default('60'),
  RATE_LIMIT_MAX: z.string().default('100'),
  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
});

export type AppConfig = z.infer<typeof configSchema>;

@Global()
@Module({
  providers: [
    {
      provide: 'APP_CONFIG',
      useFactory: (configService: ConfigService) => {
        const config = {
          NODE_ENV: configService.get('NODE_ENV'),
          PORT: configService.get('PORT'),
          API_PREFIX: configService.get('API_PREFIX'),
          DATABASE_URL: configService.get('DATABASE_URL'),
          REDIS_HOST: configService.get('REDIS_HOST'),
          REDIS_PORT: configService.get('REDIS_PORT'),
          REDIS_PASSWORD: configService.get('REDIS_PASSWORD'),
          JWT_SECRET: configService.get('JWT_SECRET'),
          JWT_EXPIRES_IN: configService.get('JWT_EXPIRES_IN'),
          JWT_REFRESH_SECRET: configService.get('JWT_REFRESH_SECRET'),
          JWT_REFRESH_EXPIRES_IN: configService.get('JWT_REFRESH_EXPIRES_IN'),
          STORAGE_PROVIDER: configService.get('STORAGE_PROVIDER'),
          STORAGE_ENDPOINT: configService.get('STORAGE_ENDPOINT'),
          STORAGE_REGION: configService.get('STORAGE_REGION'),
          STORAGE_BUCKET: configService.get('STORAGE_BUCKET'),
          STORAGE_ACCESS_KEY_ID: configService.get('STORAGE_ACCESS_KEY_ID'),
          STORAGE_SECRET_ACCESS_KEY: configService.get('STORAGE_SECRET_ACCESS_KEY'),
          STORAGE_PRESIGNED_URL_EXPIRES_IN: configService.get('STORAGE_PRESIGNED_URL_EXPIRES_IN'),
          AI_SERVICE_URL: configService.get('AI_SERVICE_URL'),
          AI_SERVICE_API_KEY: configService.get('AI_SERVICE_API_KEY'),
          AI_CONFIDENCE_THRESHOLD: configService.get('AI_CONFIDENCE_THRESHOLD'),
          RATE_LIMIT_TTL: configService.get('RATE_LIMIT_TTL'),
          RATE_LIMIT_MAX: configService.get('RATE_LIMIT_MAX'),
          LOG_LEVEL: configService.get('LOG_LEVEL'),
        };
        const parsed = configSchema.parse(config);
        // Set global para acesso em outros lugares
        global['APP_CONFIG'] = parsed;
        return parsed;
      },
      inject: [ConfigService],
    },
  ],
  exports: ['APP_CONFIG'],
})
export class AppConfigModule {}
