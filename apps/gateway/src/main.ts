import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('GatewayApp');
  const app = await NestFactory.create(GatewayModule);
  await app.listen(process.env.PORT ?? 3000);
  logger.log(`Gateway is listening on port ${process.env.PORT ?? 3000}`);
}
bootstrap();
