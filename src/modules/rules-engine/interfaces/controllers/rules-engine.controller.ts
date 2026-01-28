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
  NotFoundException,
  Inject,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RulesEngineService } from '../../application/services/rules-engine.service';
import { CreateRuleDto } from '../../application/dto/create-rule.dto';
import { UpdateRuleDto } from '../../application/dto/update-rule.dto';
import { CurrentUser } from '../../auth/infrastructure/decorators/current-user.decorator';
import { IRuleRepository } from '../../domain/repositories/rule.repository.interface';

@ApiTags('Rules Engine')
@ApiBearerAuth()
@Controller('rules')
export class RulesEngineController {
  constructor(
    private readonly rulesEngineService: RulesEngineService,
    @Inject(IRuleRepository) private readonly ruleRepository: IRuleRepository,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas as regras' })
  async findAll(@CurrentUser() user: any) {
    return this.ruleRepository.findByUserId(user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter regra por ID' })
  async findOne(@Param('id') id: string) {
    const rule = await this.ruleRepository.findById(id);
    if (!rule) {
      throw new NotFoundException('Rule not found');
    }
    return rule;
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar nova regra' })
  async create(@CurrentUser() user: any, @Body() dto: CreateRuleDto) {
    return this.ruleRepository.create({
      userId: user.userId,
      matchType: dto.matchType,
      pattern: dto.pattern,
      categoryId: dto.categoryId,
      priority: dto.priority || 0,
      enabled: dto.enabled ?? true,
    });
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar regra' })
  async update(@Param('id') id: string, @Body() dto: UpdateRuleDto) {
    return this.ruleRepository.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Deletar regra' })
  async delete(@Param('id') id: string) {
    await this.ruleRepository.delete(id);
  }
}
