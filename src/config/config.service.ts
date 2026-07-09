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

    // Si aucune config n'existe pour ce mois, on cherche la dernière en date pour copier les catégories
    if (!config) {
      const lastConfig = await this.configModel
        .findOne()
        .sort({ year: -1, month: -1 })
        .exec();

      config = new this.configModel({
        year,
        month,
        salary: lastConfig ? lastConfig.salary : 0,
        categories: lastConfig ? lastConfig.categories : [],
      });
      await config.save();
    }

    return config;
  }

  // Met à jour ou crée la config pour un mois précis
  async updateConfig(
    year: number,
    month: number,
    salary: number,
    categories: { name: string; percentage: number }[],
  ): Promise<UserConfig> {
    return this.configModel
      .findOneAndUpdate(
        { year, month },
        { salary, categories },
        { new: true, upsert: true }, // Crée le document s'il n'existe pas
      )
      .exec();
  }
}
