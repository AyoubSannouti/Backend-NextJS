import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.customer.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { reservations: true },
        },
      },
    });
  }

  async findOne(id: string) {
    const customer = await this.prisma.customer.findUnique({
      where: { id },
      include: {
        reservations: {
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: {
            car: {
              select: {
                brand: true,
                model: true,
              },
            },
          },
        },
      },
    });

    if (!customer || customer.isDeleted) {
      throw new NotFoundException('Customer not found');
    }

    return customer;
  }

  async create(data: CreateCustomerDto) {
    return this.prisma.customer.create({
      data: {
        fullName: data.fullName,
        phoneNumber: data.phoneNumber,
        email: data.email,
        nationalIdOrPassport: data.nationalIdOrPassport,
        drivingLicenseNumber: data.drivingLicenseNumber,
        address: data.address,
      },
    });
  }

  async update(id: string, data: UpdateCustomerDto) {
    await this.findOne(id);

    return this.prisma.customer.update({
      where: { id },
      data,
    });
  }

  async softDelete(id: string) {
    await this.findOne(id);

    return this.prisma.customer.update({
      where: { id },
      data: { isDeleted: true },
    });
  }
}
