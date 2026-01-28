import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { TransactionsService } from '../../application/services/transactions.service';
import { CreateTransactionDto } from '../../application/dto/create-transaction.dto';
import { UpdateTransactionDto } from '../../application/dto/update-transaction.dto';
import { TransactionFiltersDto } from '../../application/dto/transaction-filters.dto';
import { CurrentUser } from '../../auth/infrastructure/decorators/current-user.decorator';

@ApiTags('Transactions')
@ApiBearerAuth()
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar transações com filtros' })
  async findAll(@CurrentUser() user: any, @Query() filters: TransactionFiltersDto) {
    return this.transactionsService.findAll(user.userId, filters);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter transação por ID' })
  async findOne(@Param('id') id: string) {
    return this.transactionsService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar nova transação' })
  async create(@CurrentUser() user: any, @Body() dto: CreateTransactionDto) {
    return this.transactionsService.create(user.userId, dto);
  }

  @Post('from-ingestion/:id')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar transação a partir de job de ingestão' })
  async createFromIngestion(@CurrentUser() user: any, @Param('id') id: string) {
    return this.transactionsService.createFromIngestion(user.userId, id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar transação' })
  async update(@Param('id') id: string, @Body() dto: UpdateTransactionDto) {
    return this.transactionsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Deletar transação' })
  async delete(@Param('id') id: string) {
    await this.transactionsService.delete(id);
  }
}
