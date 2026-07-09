import { Body, Controller, Get, Put } from '@nestjs/common';
import { ConfigService } from './config.service';

@Controller('config')
export class ConfigController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  async getConfig() {
    return this.configService.getConfig();
  }

  @Put()
  async updateConfig(
    @Body()
    body: {
      salary: number;
      categories: { name: string; percentage: number }[];
    },
  ) {
    return this.configService.updateConfig(body.salary, body.categories);
  }
}
