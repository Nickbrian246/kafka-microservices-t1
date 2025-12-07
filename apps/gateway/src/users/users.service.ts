import { Inject, Injectable } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import MICROSERVICE_NAMES from 'libs/microservices-names';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import MSG_PATTERNS from 'libs/message-patterns';

@Injectable()
export class UsersService {
  constructor(
    @Inject(MICROSERVICE_NAMES.AUTH) private readonly usersClient: ClientProxy,
  ) {}

  create(createUserDto: any) {
    console.log(MSG_PATTERNS.AUTH.LOGIN);
    return this.usersClient.send('auth.login', {}).pipe(
      catchError((err) => {
        throw err;
      }),
    );
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
