import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { UsersClientProvider } from 'libs/providers/user';

@Module({
  controllers: [UsersController],
  providers: [UsersService, UsersClientProvider],
})
export class UsersModule {}
