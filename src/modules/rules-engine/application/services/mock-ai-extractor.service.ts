import { Injectable } from '@nestjs/common';
import { Logger } from '@/infrastructure/logger/logger.service';
import { ExtractedData } from '@/modules/ingestion-jobs/domain/entities/ingestion-job.entity';

@Injectable()
export class MockAiExtractorService {
  constructor(private readonly logger: Logger) {}

  async extract(attachmentId: string): Promise<ExtractedData> {
    this.logger.debug(`Mock AI extraction for attachment ${attachmentId}`, 'MockAiExtractorService');

    // Simular delay de processamento
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Retornar dados mockados variados
    const mockData = [
      {
        type: 'EXPENSE' as const,
        amountCents: 4520,
        date: new Date().toISOString(),
        merchant: 'Supermercado XYZ',
        description: 'Compra no supermercado',
        confidence: 0.92,
      },
      {
        type: 'EXPENSE' as const,
        amountCents: 15000,
        date: new Date().toISOString(),
        merchant: 'Posto Shell',
        description: 'Abastecimento',
        confidence: 0.88,
      },
      {
        type: 'EXPENSE' as const,
        amountCents: 85000,
        date: new Date().toISOString(),
        merchant: 'Imobiliária ABC',
        description: 'Aluguel',
        confidence: 0.95,
      },
      {
        type: 'INCOME' as const,
        amountCents: 500000,
        date: new Date().toISOString(),
        merchant: 'Empresa XYZ',
        description: 'Salário',
        confidence: 0.90,
      },
    ];

    const randomData = mockData[Math.floor(Math.random() * mockData.length)];

    return {
      ...randomData,
      // Adicionar variação na confiança para testar diferentes cenários
      confidence: randomData.confidence + (Math.random() - 0.5) * 0.1,
    };
  }
}
