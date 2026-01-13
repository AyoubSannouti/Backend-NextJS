import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

@Injectable()
export class CarsService {
  constructor(private prisma: PrismaService) {}

  // Find all cars available for the given date range
  // A car is available if:
  // 1. It's not soft deleted
  // 2. Its status is 'Available' (not in Maintenance)
  // 3. No overlapping confirmed/pending reservations exist
  async findAvailable(startDate: Date, endDate: Date) {
    // Get all cars that are available and not deleted
    const cars = await this.prisma.car.findMany({
      where: {
        isDeleted: false,
        status: 'Available',
      },
      orderBy: { createdAt: 'desc' },
    });

    // Filter out cars with overlapping reservations
    const availableCars = await Promise.all(
      cars.map(async (car) => {
        const hasOverlap = await this.hasOverlappingReservation(
          car.id,
          startDate,
          endDate,
        );
        return hasOverlap ? null : car;
      }),
    );

    return availableCars.filter((car) => car !== null);
  }

  // Check if a car has overlapping reservations for given dates
  async hasOverlappingReservation(
    carId: string,
    startDate: Date,
    endDate: Date,
    excludeReservationId?: string,
  ): Promise<boolean> {
    const overlapping = await this.prisma.reservation.findFirst({
      where: {
        carId,
        status: { in: ['Pending', 'Confirmed'] },
        id: excludeReservationId ? { not: excludeReservationId } : undefined,
        // Overlap condition: existing.start <= new.end AND existing.end >= new.start
        startDate: { lte: endDate },
        endDate: { gte: startDate },
      },
    });

    return !!overlapping;
  }

  // Admin: Get all cars (including soft deleted for reference)
  async findAll() {
    return this.prisma.car.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Admin: Get single car by ID
  async findOne(id: string) {
    const car = await this.prisma.car.findUnique({ where: { id } });

    if (!car || car.isDeleted) {
      throw new NotFoundException('Car not found');
    }

    return car;
  }

  // Admin: Create new car
  async create(data: CreateCarDto) {
    return this.prisma.car.create({
      data: {
        brand: data.brand,
        model: data.model,
        year: data.year,
        category: data.category,
        transmission: data.transmission,
        fuelType: data.fuelType,
        dailyPrice: data.dailyPrice,
        status: data.status || 'Available',
        description: data.description,
        imageUrls: data.imageUrls || [],
      },
    });
  }

  // Admin: Update car
  async update(id: string, data: UpdateCarDto) {
    await this.findOne(id); // Verify exists

    return this.prisma.car.update({
      where: { id },
      data,
    });
  }

  // Admin: Soft delete car
  async softDelete(id: string) {
    await this.findOne(id); // Verify exists

    return this.prisma.car.update({
      where: { id },
      data: { isDeleted: true },
    });
  }
}
