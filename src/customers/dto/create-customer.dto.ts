import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail, IsOptional } from 'class-validator';

export class CreateCustomerDto {
  @ApiProperty({ example: 'Ahmed Ben Ali' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ example: '+212661090702' })
  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @ApiPropertyOptional({ example: 'ahmed@example.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ example: 'AB123456' })
  @IsString()
  @IsNotEmpty()
  nationalIdOrPassport: string;

  @ApiProperty({ example: 'DL789012' })
  @IsString()
  @IsNotEmpty()
  drivingLicenseNumber: string;

  @ApiPropertyOptional({ example: 'Casablanca, Morocco' })
  @IsOptional()
  @IsString()
  address?: string;
}
