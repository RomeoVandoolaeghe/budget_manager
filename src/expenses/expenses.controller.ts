import { Controller } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { Get, Post, Body, Param, Delete } from '@nestjs/common';

@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post()
  async createExpense(
    @Body() body: { title: string; amount: number; category: string },
  ) {
    return this.expensesService.createExpense(
      body.title,
      body.amount,
      body.category,
    );
  }

  @Get()
  async getAllExpenses() {
    return this.expensesService.getAllExpenses();
  }

  @Get(':id')
  async getExpenseById(@Param('id') id: string) {
    return this.expensesService.getExpenseById(id);
  }

  @Delete(':id')
  async deleteExpenseById(@Param('id') id: string) {
    return this.expensesService.deleteExpenseById(id);
  }
}
