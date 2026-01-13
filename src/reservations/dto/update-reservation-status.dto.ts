import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';

export enum ReservationStatus {
  Pending = 'Pending',
  Confirmed = 'Confirmed',
  Cancelled = 'Cancelled',
  Completed = 'Completed',
}

export enum PaymentStatus {
  Unpaid = 'Unpaid',
  Paid = 'Paid',
}

export class UpdateReservationStatusDto {
  @ApiPropertyOptional({ enum: ReservationStatus, example: ReservationStatus.Confirmed })
  @IsOptional()
  @IsEnum(ReservationStatus)
  status?: ReservationStatus;

  @ApiPropertyOptional({ enum: PaymentStatus, example: PaymentStatus.Paid })
  @IsOptional()
  @IsEnum(PaymentStatus)
  paymentStatus?: PaymentStatus;
}
