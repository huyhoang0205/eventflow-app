import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { EventsServiceController } from './events-service.controller';
import { EventsServiceService } from './events-service.service';
import { KafkaModule } from '@app/kafka';
import { DatabaseModule } from '@app/database';
import { ServiceLoggerMiddleware } from './middlewares/service-logger.middleware';

@Module({
  imports: [KafkaModule.register('events-service-group'), DatabaseModule],
  controllers: [EventsServiceController],
  providers: [EventsServiceService],
})
export class EventsServiceModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(ServiceLoggerMiddleware).forRoutes('*');
  }
}
