import { NestFactory } from '@nestjs/core';
import { StockConsumerModule } from './stock-app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    StockConsumerModule,
    {
      transport: Transport.TCP,
      options: { port: +(process.env.STOCK_CONSUMER_PORT || 3002) },
    },
  );
  await app.listen();
}
bootstrap();
