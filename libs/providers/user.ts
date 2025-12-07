import MICROSERVICE_NAMES from '../microservices-names';
import { ConfigService } from '@nestjs/config';
import { Provider } from '@nestjs/common';
import {
  ClientProxyFactory,
  Transport,
  ClientProxy,
} from '@nestjs/microservices';

export const UsersClientProvider: Provider = {
  provide: MICROSERVICE_NAMES.AUTH,
  useFactory: (configService: ConfigService): ClientProxy => {
    return ClientProxyFactory.create({
      transport: Transport.TCP,
      options: {
        port: configService.get<number>('USER_CONSUMER_PORT'),
        host: configService.get<string>('USER_CONSUMER_HOST'),
      },
    });
  },
  inject: [ConfigService],
};
