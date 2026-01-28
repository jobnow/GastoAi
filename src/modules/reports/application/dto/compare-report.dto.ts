import { IsString, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CompareReportDto {
  @ApiProperty({ example: '2024-01', pattern: '^\\d{4}-\\d{2}$' })
  @IsString()
  @Matches(/^\d{4}-\d{2}$/, { message: 'Month must be in format YYYY-MM' })
  month1: string;

  @ApiProperty({ example: '2024-02', pattern: '^\\d{4}-\\d{2}$' })
  @IsString()
  @Matches(/^\d{4}-\d{2}$/, { message: 'Month must be in format YYYY-MM' })
  month2: string;
}
