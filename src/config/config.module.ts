import { Module } from '@nestjs/common';
import { ConfigService } from './config.service';
import { ConfigController } from './config.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UserConfig, UserConfigSchema } from './schemas/config.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: UserConfig.name, schema: UserConfigSchema },
    ]),
  ],
  providers: [ConfigService],
  controllers: [ConfigController],
  exports: [ConfigService],
})
export class ConfigModule {}
