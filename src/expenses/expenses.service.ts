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
    year: number,
    month: number,
    title: string,
    amount: number,
    isFixed: boolean,
  ): Promise<Expense> {
    const Category = isFixed ? 'Charges fixes' : 'Plaisirs';

    const newExpense = new this.expenseModel({
      year,
      month,
      title,
      amount,
      isFixed,
      Category,
      date: new Date(),
    });
    return newExpense.save();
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
