import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class AvailableCarsQueryDto {
  @ApiProperty({
    example: '2024-01-15',
    description: 'Start date (YYYY-MM-DD)',
  })
  @IsDateString()
  @IsNotEmpty()
  @Type(() => Date)
  startDate: Date;

  @ApiProperty({
    example: '2024-01-20',
    description: 'End date (YYYY-MM-DD)',
  })
  @IsDateString()
  @IsNotEmpty()
  @Type(() => Date)
  endDate: Date;
}
