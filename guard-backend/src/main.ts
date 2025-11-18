import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const appOptions = {cors: true};
  const app = await NestFactory.create(AppModule, appOptions);
  app.setGlobalPrefix('api/guard');

  const options = new DocumentBuilder()
  .setTitle('Guard API')
  .setDescription('The Guard API description')
  .setVersion('1.0')
  .setBasePath('api/guard')
  .addBearerAuth()
  .build();
  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('/docs', app, document);

  const port = process.env.PORT || 3001;
  await app.listen(port);
}
bootstrap();
