import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { IngestionJobsService } from '../../application/services/ingestion-jobs.service';
import { CreateIngestionJobDto } from '../../application/dto/create-ingestion-job.dto';
import { CurrentUser } from '../../auth/infrastructure/decorators/current-user.decorator';
import { IngestionStatus } from '@prisma/client';

@ApiTags('Ingestion Jobs')
@ApiBearerAuth()
@Controller('ingestion-jobs')
export class IngestionJobsController {
  constructor(private readonly ingestionJobsService: IngestionJobsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar novo job de ingestão' })
  async create(@CurrentUser() user: any, @Body() dto: CreateIngestionJobDto) {
    return this.ingestionJobsService.create(user.userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar jobs de ingestão' })
  async findAll(
    @CurrentUser() user: any,
    @Query('status') status?: IngestionStatus,
  ) {
    return this.ingestionJobsService.findAll(user.userId, status);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter job de ingestão por ID' })
  async findOne(@Param('id') id: string) {
    return this.ingestionJobsService.findOne(id);
  }
}
