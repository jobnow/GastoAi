import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RecurringRulesService } from '../../application/services/recurring-rules.service';
import { CreateRecurringRuleDto } from '../../application/dto/create-recurring-rule.dto';
import { UpdateRecurringRuleDto } from '../../application/dto/update-recurring-rule.dto';
import { CurrentUser } from '../../auth/infrastructure/decorators/current-user.decorator';

@ApiTags('Recurring Rules')
@ApiBearerAuth()
@Controller('recurring-rules')
export class RecurringRulesController {
  constructor(private readonly recurringRulesService: RecurringRulesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas as regras recorrentes' })
  async findAll(@CurrentUser() user: any) {
    return this.recurringRulesService.findAll(user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter regra recorrente por ID' })
  async findOne(@Param('id') id: string) {
    return this.recurringRulesService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar nova regra recorrente' })
  async create(@CurrentUser() user: any, @Body() dto: CreateRecurringRuleDto) {
    return this.recurringRulesService.create(user.userId, dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar regra recorrente' })
  async update(@Param('id') id: string, @Body() dto: UpdateRecurringRuleDto) {
    return this.recurringRulesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Deletar regra recorrente' })
  async delete(@Param('id') id: string) {
    await this.recurringRulesService.delete(id);
  }
}
