import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from './config/config.module';
import { ExpensesModule } from './expenses/expenses.module';

@Module({
  imports: [
    ConfigModule,
    ExpensesModule,
    MongooseModule.forRoot(
      'mongodb+srv://romeo4172:2Z4nTpmx18eKfTXS@cluster0.pofduaw.mongodb.net/budget_db?appName=Cluster0',
    ),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
