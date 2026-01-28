import { IsEnum, IsString, IsInt, IsBoolean, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { MatchType } from '@prisma/client';

export class CreateRuleDto {
  @ApiProperty({ enum: MatchType })
  @IsEnum(MatchType)
  matchType: MatchType;

  @ApiProperty({ example: 'supermercado' })
  @IsString()
  pattern: string;

  @ApiProperty()
  @IsString()
  categoryId: string;

  @ApiProperty({ example: 0, default: 0, required: false })
  @IsOptional()
  @IsInt()
  @Min(0)
  priority?: number;

  @ApiProperty({ default: true, required: false })
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;
}
