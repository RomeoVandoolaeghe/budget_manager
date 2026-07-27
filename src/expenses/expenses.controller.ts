import { Controller, Query } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { Get, Post, Body, Delete } from '@nestjs/common';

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
  async getExpenseById(@Query('id') id: string) {
    return this.expensesService.getExpenseById(id);
  }

  @Get('all')
  async getAllExpenses() {
    return this.expensesService.getAllExpenses();
  }

  @Delete()
  async deleteExpenseByTitle(@Body('title') title: string) {
    return this.expensesService.deleteExpenseByTitle(title);
  }
}
