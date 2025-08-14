import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import * as express from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  // Serve static files from public/browser
  app.use(express.static(join(__dirname, '..', 'public', 'browser')));

  // SPA Fallback: only for GET requests not handled by API
  const expressApp = app.getHttpAdapter().getInstance();
  expressApp.get('*', (req, res) => {
    res.sendFile(join(__dirname, '..', 'public', 'browser', 'index.html'));
  });

  await app.listen(5556, '0.0.0.0'); 
}
bootstrap();


