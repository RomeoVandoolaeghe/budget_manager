import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: [
      'https://budget-manager-front.onrender.com',
      'http://127.0.0.1:5500',
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  });
  
  // Configuration de Swagger
  const config = new DocumentBuilder()
    .setTitle('API Gestion de Budget')
    .addTag('budget') // Optionnel : pour catégoriser tes routes
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // On expose l'interface Swagger sur l'URL /api
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT || 3000, '0.0.0.0');
}
bootstrap();
