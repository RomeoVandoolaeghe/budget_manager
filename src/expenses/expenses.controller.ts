import { Controller } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { Get, Post, Body, Param, Delete } from '@nestjs/common';

@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post()
  async createExpense(
    @Body()
    body: {
      year: number;
      month: number;
      title: string;
      amount: number;
      isFixed: boolean;
    },
  ) {
    return this.expensesService.createExpense(
      body.year,
      body.month,
      body.title,
      body.amount,
      body.isFixed,
    );
  }

  @Get()
  async getAllExpenses() {
    return this.expensesService.getAllExpenses();
  }

  @Delete()
  async deleteExpenseById(@Body('title') title: string) {
    return this.expensesService.deleteExpenseByTitle(title);
  }
}
