import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpsertExpenseDto } from './dto/upsert-expense.dto';
import { Expense } from './entities/expense.entity';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private readonly expenseRepository: Repository<Expense>,
  ) {}

  async upsertExpense(upsertExpenseDto: UpsertExpenseDto): Promise<Expense> {
    const expense = this.expenseRepository.create({
      ...upsertExpenseDto,
      date: new Date(upsertExpenseDto.date),
    });

    return await this.expenseRepository.save(expense);
  }

  async findFiltered(
    categories?: string[],
    period?: 'day' | 'week' | 'month',
    startDate?: string,
    endDate?: string,
    order: 'ASC' | 'DESC' = 'DESC',
  ): Promise<Expense[]> {
    const query = this.expenseRepository.createQueryBuilder('expense');

    query.select([
      'expense.id',
      'expense.description',
      'expense.category',
      'expense.amount',
      'expense.date',
      'expense.notes',
    ]);

    if (categories && categories.length > 0) {
      query.andWhere('expense.category IN (:...categories)', { categories });
    }

    if (period) {
      const now = new Date();
      let periodStart: Date;

      switch (period) {
        case 'day':
          periodStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          break;
        case 'week':
          const dayOfWeek = now.getDay();
          periodStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOfWeek);
          break;
        case 'month':
          periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
          break;
      }

      query.andWhere('expense.date >= :periodStart', { periodStart });
    }

    if (startDate) {
      query.andWhere('expense.date >= :startDate', { startDate });
    }

    if (endDate) {
      query.andWhere('expense.date <= :endDate', { endDate });
    }

    query.orderBy('expense.date', order);

    return query.getMany();
  }

  async deleteExpense(id: string): Promise<{ deleted: boolean }> {
    const result = await this.expenseRepository.softDelete(id);
    return { deleted: (result.affected ?? 0) > 0 };
  }
}
