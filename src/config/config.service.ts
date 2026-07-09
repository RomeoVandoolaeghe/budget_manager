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

  // Récupère la config unique ou en crée une vide par défaut si la base est neuve
  async getConfig(): Promise<UserConfig> {
    let config = await this.configModel.findOne().exec();
    if (!config) {
      //si aucune config n'existe encore, on en crée une nouvelle avec des valeurs par défaut
      config = new this.configModel({ salary: 0, categories: [] });
      await config.save();
    }
    return config;
  }

  // Met à jour le salaire et les catégories
  async updateConfig(
    salary: number,
    categories: { name: string; percentage: number }[],
  ): Promise<UserConfig> {
    let config = await this.configModel.findOne().exec();

    if (!config) {
      //si aucune config n'existe encore, on en crée une nouvelle avec les valeurs fournies
      config = new this.configModel({ salary, categories });
    } else {
      config.salary = salary; //on update le salaire
      config.categories = categories; //on update les catégories
    }

    return config.save();
  }
}
