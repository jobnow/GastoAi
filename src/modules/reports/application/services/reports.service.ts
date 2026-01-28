import { Injectable } from '@nestjs/common';
import { ITransactionRepository } from '../../transactions/domain/repositories/transaction.repository.interface';
import { PrismaService } from '@/infrastructure/database/prisma.service';

@Injectable()
export class ReportsService {
  constructor(
    private readonly transactionRepository: ITransactionRepository,
    private readonly prisma: PrismaService,
  ) {}

  async getMonthlyReport(userId: string, month: string) {
    return this.transactionRepository.aggregateByMonth(userId, month);
  }

  async getCompareReport(userId: string, month1: string, month2: string) {
    const [report1, report2] = await Promise.all([
      this.transactionRepository.aggregateByMonth(userId, month1),
      this.transactionRepository.aggregateByMonth(userId, month2),
    ]);

    return {
      month1: report1,
      month2: report2,
      difference: {
        income: report2.income - report1.income,
        expense: report2.expense - report1.expense,
        balance: report2.balance - report1.balance,
      },
    };
  }

  async getTopMerchants(userId: string, limit: number = 10) {
    const transactions = await this.prisma.transaction.findMany({
      where: {
        userId,
        merchant: { not: null },
        type: 'EXPENSE',
      },
      select: {
        merchant: true,
        amountCents: true,
      },
    });

    const merchantMap = new Map<string, number>();

    for (const transaction of transactions) {
      if (transaction.merchant) {
        const current = merchantMap.get(transaction.merchant) || 0;
        merchantMap.set(transaction.merchant, current + transaction.amountCents);
      }
    }

    const topMerchants = Array.from(merchantMap.entries())
      .map(([merchant, totalCents]) => ({
        merchant,
        totalCents,
        transactionCount: transactions.filter((t) => t.merchant === merchant).length,
      }))
      .sort((a, b) => b.totalCents - a.totalCents)
      .slice(0, limit);

    return topMerchants;
  }
}
