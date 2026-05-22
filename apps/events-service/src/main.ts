import { NestFactory } from '@nestjs/core';
import { EventsServiceModule } from './events-service.module';
import { ValidationPipe } from '@nestjs/common';
import { SERVICES_PORTS } from '@app/common';
import { ServiceExceptionFilter } from './exceptions/service-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(EventsServiceModule);

  // Enable validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.useGlobalFilters(new ServiceExceptionFilter());

  await app.listen(SERVICES_PORTS.EVENTS_SERVICE);
  console.log(
    `Auth Service is running on port ${SERVICES_PORTS.EVENTS_SERVICE}`,
  );
}
bootstrap();
