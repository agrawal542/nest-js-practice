import { Transform } from 'class-transformer';
import { MinLength } from 'class-validator';

export class UserDto {
  @Transform(({ value }) => {
    if (value == 'gautam') return 'pallavi';
    if (value == 'pallavi') return 'gautam';
    return;
  })
  @MinLength(3)
  name: string;

  age: number;
}
