import { Body, Controller, Delete, Get, Put, Query } from '@nestjs/common';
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
    @Query('year') year: number,
    @Query('month') month: number,
    @Body()
    body: {
      salary: number;
      percentages: { epargne: number };
    },
  ) {
    // On passe bien tous les paramètres dans le bon ordre à notre service :
    return this.configService.updateConfig(
      year,
      month,
      body.salary,
      body.percentages,
    );
  }

  @Delete()
  async deleteConfig(@Query('year') year: number, @Query('month') month: number) {
    return this.configService.deleteConfig(year, month);
  }
}
