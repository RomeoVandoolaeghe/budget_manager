import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConfigService } from '../config/config.service';
import { Expense, ExpenseDocument } from '../expenses/schemas/expense.schema';
import { ExpenseType } from '../expenses/schemas/expense.schema';

@Injectable()
export class DashboardService {
  constructor(
    private readonly configService: ConfigService,
    @InjectModel(Expense.name)
    private readonly expenseModel: Model<ExpenseDocument>,
  ) {}

  async getMonthlyDashboard(year: number, month: number) {
    const userConfig = await this.configService.getConfig(year, month);
    if (!userConfig) {
      throw new Error(`No configuration found for ${month}/${year}`);
    }

    console.log('Configuration utilisateur :', userConfig);

    const GetCharges = await this.expenseModel.find({
      type: ExpenseType.FIXED,
    });

    const GetPlaisirs = await this.expenseModel.find({
      year,
      month,
      type: ExpenseType.VARIABLE,
    });

    // Récupérer la somme des charges fixes
    const totalChargesFixes = GetCharges.reduce(
      (acc, expense) => acc + expense.amount,
      0,
    );

    // Récupérer le salaire
    const salary = userConfig.salary;

    // Récupérer le pourcentage d'épargne
    const epargneCat = userConfig.categories.find(
      (cat) => cat.name.toLowerCase() === 'epargne',
    );

    const epargnePercentage = epargneCat ? epargneCat.percentage : 0;

    // Récupérer la somme des plaisirs dépensés
    const totalPlaisirsDepenses = GetPlaisirs.reduce(
      (acc, expense) => acc + expense.amount,
      0,
    );

    // Calculer le total de l'épargne
    const totalEpargne =
      (salary - totalChargesFixes) * (epargnePercentage / 100);

    // Calculer le reste pour les plaisirs
    const restePlaisir =
      salary - totalChargesFixes - totalEpargne - totalPlaisirsDepenses;

    return {
      totalChargesFixes,
      salary,
      restePlaisir,
      totalPlaisirsDepenses,
      epargnePercentage,
      totalEpargne,
    };
  }
}
