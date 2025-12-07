import { NestFactory } from '@nestjs/core';
import { UsersConsumerModule } from './users-app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('UsersConsumerApp');
  const port = process.env.USER_CONSUMER_PORT || 3001;
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    UsersConsumerModule,
    {
      transport: Transport.TCP,
      options: { port: +port },
    },
  );
  await app.listen();
  logger.log(`Users Consumer Microservice is listening on port ${port}`);
}
bootstrap();
