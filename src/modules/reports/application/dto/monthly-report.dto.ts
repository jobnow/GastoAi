import { IsString, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class MonthlyReportDto {
  @ApiProperty({ example: '2024-01', pattern: '^\\d{4}-\\d{2}$' })
  @IsString()
  @Matches(/^\d{4}-\d{2}$/, { message: 'Month must be in format YYYY-MM' })
  month: string;
}
