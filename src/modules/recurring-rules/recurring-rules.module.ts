import { Module } from '@nestjs/common';
import { RecurringRulesController } from './interfaces/controllers/recurring-rules.controller';
import { RecurringRulesService } from './application/services/recurring-rules.service';
import { RecurringRuleRepository } from './infrastructure/repositories/recurring-rule.repository';
import { IRecurringRuleRepository } from './domain/repositories/recurring-rule.repository.interface';

@Module({
  controllers: [RecurringRulesController],
  providers: [
    RecurringRulesService,
    {
      provide: IRecurringRuleRepository,
      useClass: RecurringRuleRepository,
    },
  ],
  exports: [RecurringRulesService, IRecurringRuleRepository],
})
export class RecurringRulesModule {}
