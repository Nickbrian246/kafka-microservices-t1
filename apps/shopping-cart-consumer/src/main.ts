import { NestFactory } from '@nestjs/core';
import { ShoppingCartAppConsumerModule } from './shopping-app-consumer.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ShoppingCartAppConsumerModule,
    {
      transport: Transport.TCP,
      options: { port: +(process.env.SHOPPING_CART_CONSUMER_PORT || 3003) },
    },
  );
  await app.listen();
}
bootstrap();
