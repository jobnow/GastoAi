import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ReportsService } from '../../application/services/reports.service';
import { MonthlyReportDto } from '../../application/dto/monthly-report.dto';
import { CompareReportDto } from '../../application/dto/compare-report.dto';
import { CurrentUser } from '../../auth/infrastructure/decorators/current-user.decorator';
import { IsOptional, IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

class TopMerchantsQuery {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number;
}

@ApiTags('Reports')
@ApiBearerAuth()
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('monthly')
  @ApiOperation({ summary: 'Relatório mensal' })
  async getMonthly(@CurrentUser() user: any, @Query() dto: MonthlyReportDto) {
    return this.reportsService.getMonthlyReport(user.userId, dto.month);
  }

  @Get('compare')
  @ApiOperation({ summary: 'Comparar dois meses' })
  async getCompare(@CurrentUser() user: any, @Query() dto: CompareReportDto) {
    return this.reportsService.getCompareReport(user.userId, dto.month1, dto.month2);
  }

  @Get('top-merchants')
  @ApiOperation({ summary: 'Top estabelecimentos por gasto' })
  async getTopMerchants(@CurrentUser() user: any, @Query() query: TopMerchantsQuery) {
    return this.reportsService.getTopMerchants(user.userId, query.limit || 10);
  }
}
