import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserConfig, UserConfigDocument } from './schemas/config.schema';

@Injectable()
export class ConfigService {
  constructor(
    @InjectModel(UserConfig.name)
    private readonly configModel: Model<UserConfigDocument>,
  ) {}

  // Récupère la config d'un mois précis
  async getConfig(year: number, month: number): Promise<UserConfig> {
    const config = await this.configModel.findOne({ year, month }).exec();

    // Si aucune config n'existe pour ce mois, erreur
    if (!config) {
      //erreur
      throw new Error('No config found for the specified month');
    }

    return config;
  }

  // Met à jour ou crée la config pour un mois précis
  async updateConfig(
    year: number,
    month: number,
    salary: number,
    percentages: { plaisir: number; epargne: number },
  ): Promise<UserConfig> {
    const { plaisir, epargne } = percentages;

    if (plaisir + epargne != 100) {
      throw new Error('The sum of percentages must be exactly 100');
    }

    const finalCategories = [
      { name: 'Plaisirs', percentage: plaisir },
      { name: 'Épargne', percentage: epargne },
    ];

    return this.configModel
      .findOneAndUpdate(
        { year, month },
        { salary, categories: finalCategories },
        { new: true, upsert: true },
      )
      .exec();
  }
}
