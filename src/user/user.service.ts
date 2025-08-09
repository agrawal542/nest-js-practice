import { Injectable } from '@nestjs/common';
import { UserDto } from './dto/user.dto';

@Injectable()
export class UserService {
  private users = [
    { id: 1, name: 'Gautam', age: 23 },
    { id: 2, name: 'Ayaan', age: 24 },
  ];
  private index = 2;

  getAllUsers(): Array<object> {
    return this.users;
  }

  getUser(id: number) {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  addUser(user: UserDto) {
    this.index = this.index + 1;
    this.users.push({ id: this.index, ...user });
    return this.getUser(this.index);
  }
}
