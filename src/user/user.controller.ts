import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/user.dto';
import { FirewallGuard } from 'src/firewall/firewall.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAllUser(): Array<object> {
    return this.userService.getAllUsers();
  }

  @Get('/:id')
  getUser(@Param('id', ParseIntPipe) id: number): object {
    try {
      return this.userService.getUser(id);
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new NotFoundException(error.message); // safe access to .message
      }
      throw new Error('Unknown error occurred');
    }
  }

  @Post()
  @UseGuards(FirewallGuard)
  addUser(
    @Body(new ValidationPipe({ transform: true })) user: UserDto,
  ): object {
    try {
      return this.userService.addUser(user);
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new NotFoundException(error.message); // safe access to .message
      }
      throw new Error('Unknown error occurred');
    }
  }
}
