import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Expense, ExpenseDocument } from './schemas/expense.schema';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectModel(Expense.name)
    private readonly expenseModel: Model<ExpenseDocument>,
  ) {}

  async createExpense(
    title: string,
    amount: number,
    category: string,
  ): Promise<Expense> {
    const newExpense = new this.expenseModel({
      title,
      amount,
      category,
      date: new Date(),
    });
    return newExpense.save();
  }

  async getAllExpenses(): Promise<Expense[]> {
    return this.expenseModel.find().exec();
  }

  async getExpenseById(id: string): Promise<Expense> {
    const expense = await this.expenseModel.findById(id).exec();
    if (!expense) {
      throw new Error(`Expense with id ${id} not found`);
    }
    return expense;
  }

  async deleteExpenseById(id: string): Promise<Expense> {
    const deletedExpense = await this.expenseModel.findByIdAndDelete(id).exec();
    if (!deletedExpense) {
      throw new Error(`Expense with id ${id} not found`);
    }
    return deletedExpense;
  }
}
