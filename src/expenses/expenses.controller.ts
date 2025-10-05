// expenses/expenses.controller.ts
import { Controller, Get, Post, Body, Patch, Put, Query, Delete, Param } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { UpsertExpenseDto } from './dto/upsert-expense.dto';
import { Expense } from './entities/expense.entity';

@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Put()
  async upsert(@Body() upsertExpenseDto: UpsertExpenseDto): Promise<Expense> {
    return this.expensesService.upsertExpense(upsertExpenseDto);
  }

@Get()
  async findFiltered(
    @Query('categories') categories?: string,         // "food,transport"
    @Query('period') period?: 'day' | 'week' | 'month',
    @Query('startDate') startDate?: string,           // YYYY-MM-DD
    @Query('endDate') endDate?: string,
    @Query('order') order?: 'ASC' | 'DESC'            // opcional
  ): Promise<Expense[]> {
    const categoryArray = categories ? categories.split(',') : undefined;
    return this.expensesService.findFiltered(categoryArray, period, startDate, endDate, order);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<{ deleted: boolean }> {
    return this.expensesService.deleteExpense(id);
  }
}
