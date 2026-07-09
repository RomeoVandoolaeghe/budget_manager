import { Body, Controller, Get, Put, Query } from '@nestjs/common';
import { ConfigService } from './config.service';

@Controller('config')
export class ConfigController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  async getConfig(@Query('year') year: string, @Query('month') month: string) {
    // Si non fournis, on prend le mois et l'année en cours
    const currentYear = year ? Number(year) : new Date().getFullYear();
    const currentMonth = month ? Number(month) : new Date().getMonth() + 1;

    return this.configService.getConfig(currentYear, currentMonth);
  }

  @Put()
  async updateConfig(
    @Query('year') year: string,
    @Query('month') month: string,
    @Body()
    body: {
      salary: number;
      categories: { name: string; percentage: number }[];
    },
  ) {
    const currentYear = year ? Number(year) : new Date().getFullYear();
    const currentMonth = month ? Number(month) : new Date().getMonth() + 1;

    return this.configService.updateConfig(
      currentYear,
      currentMonth,
      body.salary,
      body.categories,
    );
  }
}
