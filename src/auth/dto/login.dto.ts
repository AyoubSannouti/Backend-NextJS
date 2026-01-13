import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'ayoubsannouti@gmail.com',
    description: 'Admin email address',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    example: 'Test+5214',
    description: 'Admin password',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
