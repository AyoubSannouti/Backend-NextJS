import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CarsService } from '../cars/cars.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationStatusDto } from './dto/update-reservation-status.dto';
import { Decimal } from '@prisma/client/runtime/library';

@Injectable()
export class ReservationsService {
  constructor(
    private prisma: PrismaService,
    private carsService: CarsService,
  ) {}

  async findAll() {
    return this.prisma.reservation.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        car: {
          select: {
            brand: true,
            model: true,
            category: true,
            dailyPrice: true,
          },
        },
        customer: {
          select: {
            fullName: true,
            phoneNumber: true,
            email: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const reservation = await this.prisma.reservation.findUnique({
      where: { id },
      include: {
        car: true,
        customer: true,
      },
    });

    if (!reservation) {
      throw new NotFoundException('Reservation not found');
    }

    return reservation;
  }

  async create(data: CreateReservationDto) {
    const startDate = new Date(data.startDate);
    const endDate = new Date(data.endDate);

    // Validate dates
    if (endDate <= startDate) {
      throw new BadRequestException('End date must be after start date');
    }

    // Check car exists and get daily price
    const car = await this.carsService.findOne(data.carId);

    // Check availability (no overlapping reservations)
    const hasOverlap = await this.carsService.hasOverlappingReservation(
      data.carId,
      startDate,
      endDate,
    );

    if (hasOverlap) {
      throw new BadRequestException(
        'Car is not available for the selected dates',
      );
    }

    // Verify customer exists
    const customer = await this.prisma.customer.findUnique({
      where: { id: data.customerId },
    });

    if (!customer || customer.isDeleted) {
      throw new NotFoundException('Customer not found');
    }

    // Calculate total price
    const days = Math.ceil(
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
    );
    const totalPrice = new Decimal(car.dailyPrice.toString()).mul(days);

    // Create reservation
    return this.prisma.reservation.create({
      data: {
        carId: data.carId,
        customerId: data.customerId,
        startDate,
        endDate,
        totalPrice,
        status: 'Pending',
        paymentStatus: 'Unpaid',
        notes: data.notes,
      },
      include: {
        car: {
          select: {
            brand: true,
            model: true,
          },
        },
        customer: {
          select: {
            fullName: true,
            phoneNumber: true,
          },
        },
      },
    });
  }

  async updateStatus(id: string, data: UpdateReservationStatusDto) {
    const reservation = await this.findOne(id);

    // If changing to Confirmed, verify car is still available
    if (
      data.status === 'Confirmed' &&
      reservation.status !== 'Confirmed'
    ) {
      const hasOverlap = await this.carsService.hasOverlappingReservation(
        reservation.carId,
        reservation.startDate,
        reservation.endDate,
        id, // Exclude current reservation
      );

      if (hasOverlap) {
        throw new BadRequestException(
          'Cannot confirm: car has conflicting reservation',
        );
      }
    }

    return this.prisma.reservation.update({
      where: { id },
      data: {
        status: data.status,
        paymentStatus: data.paymentStatus,
      },
      include: {
        car: {
          select: {
            brand: true,
            model: true,
          },
        },
        customer: {
          select: {
            fullName: true,
            phoneNumber: true,
          },
        },
      },
    });
  }
}
