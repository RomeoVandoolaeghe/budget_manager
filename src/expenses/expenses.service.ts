import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Expense,
  ExpenseDocument,
  ExpenseType,
} from './schemas/expense.schema';
import { randomUUID } from 'crypto';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectModel(Expense.name)
    private readonly expenseModel: Model<ExpenseDocument>,
  ) {}

  async createExpense(
    year: number,
    month: number,
    title: string,
    amount: number,
    type: ExpenseType,
  ): Promise<Expense> {
    const Category = type === ExpenseType.FIXED ? 'Charges fixes' : 'Plaisirs';

    const newExpense = new this.expenseModel({
      id: randomUUID(),
      year,
      month,
      title,
      amount,
      type,
      Category,
      date: new Date(),
    });
    return newExpense.save();
  }

  async getExpenseById(id: string): Promise<Expense> {
    const expense = await this.expenseModel.findOne({ id }).exec();
    if (!expense) {
      throw new Error(`Expense with id ${id} not found`);
    }
    return expense;
  }

  async getAllExpenses(): Promise<Expense[]> {
    return this.expenseModel.find().exec();
  }

  async deleteExpenseByTitle(title: string): Promise<Expense> {
    const deletedExpense = await this.expenseModel
      .findOneAndDelete({ title })
      .exec();
    if (!deletedExpense) {
      throw new Error(`Expense with title ${title} not found`);
    }
    return deletedExpense;
  }
}
