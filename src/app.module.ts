import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule as UserConfigModule } from './config/config.module';
import { ExpensesModule } from './expenses/expenses.module';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [
    // 1. Charge le fichier .env en premier globalement
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 2. Connecte Mongoose de manière asynchrone en injectant ConfigService
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URL'),
      }),
    }),

    UserConfigModule,
    ExpensesModule,
    DashboardModule,
  ],
})
export class AppModule {}
