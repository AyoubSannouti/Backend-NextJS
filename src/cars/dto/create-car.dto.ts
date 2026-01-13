import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsEnum,
  IsOptional,
  IsArray,
  Min,
  Max,
} from 'class-validator';

export enum CarCategory {
  Economy = 'Economy',
  Sedan = 'Sedan',
  SUV = 'SUV',
  Luxury = 'Luxury',
}

export enum Transmission {
  Manual = 'Manual',
  Automatic = 'Automatic',
}

export enum FuelType {
  Petrol = 'Petrol',
  Diesel = 'Diesel',
  Hybrid = 'Hybrid',
  Electric = 'Electric',
}

export enum CarStatus {
  Available = 'Available',
  Maintenance = 'Maintenance',
}

export class CreateCarDto {
  @ApiProperty({ example: 'Mercedes-Benz' })
  @IsString()
  @IsNotEmpty()
  brand: string;

  @ApiProperty({ example: 'AMG GT' })
  @IsString()
  @IsNotEmpty()
  model: string;

  @ApiProperty({ example: 2024 })
  @IsNumber()
  @Min(2000)
  @Max(2030)
  year: number;

  @ApiProperty({ enum: CarCategory, example: CarCategory.Luxury })
  @IsEnum(CarCategory)
  category: CarCategory;

  @ApiProperty({ enum: Transmission, example: Transmission.Automatic })
  @IsEnum(Transmission)
  transmission: Transmission;

  @ApiProperty({ enum: FuelType, example: FuelType.Petrol })
  @IsEnum(FuelType)
  fuelType: FuelType;

  @ApiProperty({ example: 2500.0 })
  @IsNumber()
  @Min(0)
  dailyPrice: number;

  @ApiPropertyOptional({ enum: CarStatus, example: CarStatus.Available })
  @IsOptional()
  @IsEnum(CarStatus)
  status?: CarStatus;

  @ApiPropertyOptional({ example: 'Ultimate luxury sports car' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: ['/images/car1.jpg', '/images/car2.jpg'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  imageUrls?: string[];
}
