import { Module } from '@nestjs/common';
import { RulesEngineController } from './interfaces/controllers/rules-engine.controller';
import { RulesEngineService } from './application/services/rules-engine.service';
import { MockAiExtractorService } from './application/services/mock-ai-extractor.service';
import { RuleRepository } from './infrastructure/repositories/rule.repository';
import { IRuleRepository } from './domain/repositories/rule.repository.interface';

@Module({
  controllers: [RulesEngineController],
  providers: [
    RulesEngineService,
    MockAiExtractorService,
    {
      provide: IRuleRepository,
      useClass: RuleRepository,
    },
  ],
  exports: [RulesEngineService, MockAiExtractorService, IRuleRepository],
})
export class RulesEngineModule {}
