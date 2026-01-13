import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin account
  const hashedPassword = await bcrypt.hash('Test+5214', 10);

  const admin = await prisma.admin.upsert({
    where: { email: 'ayoubsannouti@gmail.com' },
    update: {},
    create: {
      email: 'ayoubsannouti@gmail.com',
      password: hashedPassword,
    },
  });

  console.log('✅ Admin created:', admin.email);

  // Create sample cars
  const cars = await prisma.car.createMany({
    skipDuplicates: true,
    data: [
      {
        brand: 'Mercedes-Benz',
        model: 'AMG GT',
        year: 2024,
        category: 'Luxury',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        dailyPrice: 2500,
        status: 'Available',
        description: 'Ultimate luxury sports car with stunning performance',
        imageUrls: ['/images/mercedes-amg.jpg'],
      },
      {
        brand: 'BMW',
        model: 'M4 Competition',
        year: 2024,
        category: 'Luxury',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        dailyPrice: 2000,
        status: 'Available',
        description: 'High-performance luxury coupe',
        imageUrls: ['/images/bmw-m4.jpg'],
      },
      {
        brand: 'Range Rover',
        model: 'Sport',
        year: 2024,
        category: 'SUV',
        transmission: 'Automatic',
        fuelType: 'Diesel',
        dailyPrice: 1800,
        status: 'Available',
        description: 'Premium luxury SUV with commanding presence',
        imageUrls: ['/images/range-rover.jpg'],
      },
      {
        brand: 'Audi',
        model: 'RS7',
        year: 2024,
        category: 'Luxury',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        dailyPrice: 2200,
        status: 'Available',
        description: 'Quattro performance with elegant design',
        imageUrls: ['/images/audi-rs7.jpg'],
      },
      {
        brand: 'Mercedes-Benz',
        model: 'G-Class',
        year: 2024,
        category: 'SUV',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        dailyPrice: 2800,
        status: 'Available',
        description: 'Iconic luxury off-road SUV',
        imageUrls: ['/images/g-class.jpg'],
      },
    ],
  });

  console.log('✅ Sample cars created:', cars.count);

  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
