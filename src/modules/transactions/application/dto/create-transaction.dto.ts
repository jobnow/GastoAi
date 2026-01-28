import { IsEnum, IsInt, IsDateString, IsString, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TransactionType, TransactionSource } from '@prisma/client';

export class CreateTransactionDto {
  @ApiProperty({ enum: TransactionType })
  @IsEnum(TransactionType)
  type: TransactionType;

  @ApiProperty({ example: 10000, description: 'Valor em centavos' })
  @IsInt()
  @Min(1)
  amountCents: number;

  @ApiProperty({ example: '2024-01-15T10:00:00Z' })
  @IsDateString()
  date: string;

  @ApiProperty({ example: 'Compra no supermercado', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'Supermercado XYZ', required: false })
  @IsOptional()
  @IsString()
  merchant?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  categoryId?: string;

  @ApiProperty({ enum: TransactionSource, default: TransactionSource.MANUAL })
  @IsEnum(TransactionSource)
  @IsOptional()
  source?: TransactionSource;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  attachmentId?: string;
}
