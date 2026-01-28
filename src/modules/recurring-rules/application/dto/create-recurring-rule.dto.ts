import { IsEnum, IsInt, IsDateString, IsString, IsOptional, IsBoolean, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { RecurringInterval } from '@prisma/client';

export class CreateRecurringRuleDto {
  @ApiProperty({ example: 10000, description: 'Valor em centavos' })
  @IsInt()
  @Min(1)
  amountCents: number;

  @ApiProperty({ enum: RecurringInterval })
  @IsEnum(RecurringInterval)
  interval: RecurringInterval;

  @ApiProperty({ example: '2024-02-01T10:00:00Z' })
  @IsDateString()
  nextRunAt: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  categoryId?: string;

  @ApiProperty({ example: 'Aluguel', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'Imobiliária XYZ', required: false })
  @IsOptional()
  @IsString()
  merchant?: string;

  @ApiProperty({ default: true, required: false })
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;
}
