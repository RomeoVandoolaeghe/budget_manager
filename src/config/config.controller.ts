import { Body, Controller, Get, Put, Query } from '@nestjs/common';
import { ConfigService } from './config.service';

@Controller('config')
export class ConfigController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  async getConfig(@Query('year') year: number, @Query('month') month: number) {
    //Paramètres obligatoires pour la récupération de la config : année et mois
    if (!year || !month) {
      throw new Error('Year and month are required');
    }
    const currentYear = year;
    const currentMonth = month;

    return this.configService.getConfig(currentYear, currentMonth);
  }

  @Put()
  async updateConfig(
    @Query('year') year: string,
    @Query('month') month: string,
    @Body()
    body: {
      salary: number;
      preset?: '50-30-20' | '70-20-10' | 'custom';
      categories?: { name: string; percentage: number }[];
    },
  ) {
    const currentYear = year ? Number(year) : new Date().getFullYear();
    const currentMonth = month ? Number(month) : new Date().getMonth() + 1;

    // On passe bien tous les paramètres dans le bon ordre à notre service :
    return this.configService.updateConfig(
      currentYear,
      currentMonth,
      body.salary,
      body.preset || 'custom', // 4ème argument : le preset (par défaut 'custom')
      body.categories, // 5ème argument : ton tableau de catégories
    );
  }
}
