import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConfigService } from '../config/config.service';
import { Expense, ExpenseDocument } from '../expenses/schemas/expense.schema';

@Injectable()
export class DashboardService {
  constructor(
    private readonly configService: ConfigService,
    @InjectModel(Expense.name)
    private readonly expenseModel: Model<ExpenseDocument>,
  ) {}

  async getMonthlyDashboard(year: number, month: number) {
    

  }
}
