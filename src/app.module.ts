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
      'mongodb://romeo4172:Chr1sr0m2808*@ac-gmguhlf-shard-00-00.pofduaw.mongodb.net:27017,ac-gmguhlf-shard-00-01.pofduaw.mongodb.net:27017,ac-gmguhlf-shard-00-02.pofduaw.mongodb.net:27017/?ssl=true&replicaSet=atlas-4hdrje-shard-0&authSource=admin&appName=Cluster0',
    ),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
