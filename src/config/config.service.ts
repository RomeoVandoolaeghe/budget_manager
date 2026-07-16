import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserConfig, UserConfigDocument } from './schemas/config.schema';

@Injectable()
export class ConfigService {
  constructor(
    @InjectModel(UserConfig.name)
    private configModel: Model<UserConfigDocument>,
  ) {}

  // Récupère la config d'un mois précis ou clone la plus récente
  async getConfig(year: number, month: number): Promise<UserConfig> {
    let config = await this.configModel.findOne({ year, month }).exec();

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
    preset?: '50-30-20' | '70-20-10' | 'custom',
    categories?: { name: string; percentage: number }[],
  ): Promise<UserConfig> {
    let finalCategories = categories || [];

    // Gestion des presets automatiques
    if (preset === '50-30-20') {
      finalCategories = [
        { name: 'Charges fixes', percentage: 50 },
        { name: 'Plaisir', percentage: 30 },
        { name: 'Épargne', percentage: 20 },
      ];
    } else if (preset === '70-20-10') {
      finalCategories = [
        { name: 'Charges fixes', percentage: 70 },
        { name: 'Plaisir', percentage: 20 },
        { name: 'Épargne', percentage: 10 },
      ];
    }

    return this.configModel
      .findOneAndUpdate(
        { year, month },
        { salary, categories: finalCategories },
        { new: true, upsert: true },
      )
      .exec();
  }
}
