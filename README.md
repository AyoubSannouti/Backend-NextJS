# Badiri Car - NestJS Backend API

Complete backend API for Badiri Car rental agency.

## Tech Stack
- Node.js 18+
- NestJS 10
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication
- Swagger API Documentation

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# 3. Generate Prisma client
npx prisma generate

# 4. Run migrations
npx prisma migrate dev

# 5. Seed admin account
npx prisma db seed

# 6. Start development server
npm run start:dev
```

## API Documentation

Once running, access Swagger UI at: `http://localhost:3000/api`

## Environment Variables

```env
DATABASE_URL="postgresql://user:password@localhost:5432/badiri_car"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=3000
```

## Default Admin Credentials

- Email: `ayoubsannouti@gmail.com`
- Password: `Test+5214`

## API Endpoints

### Public
- `GET /cars/available?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD` - Get available cars

### Auth
- `POST /auth/login` - Admin login

### Admin Protected (JWT Required)
- `GET/POST /cars` - List/Create cars
- `PUT/DELETE /cars/:id` - Update/Delete car
- `GET/POST /customers` - List/Create customers
- `PUT/DELETE /customers/:id` - Update/Delete customer
- `GET/POST /reservations` - List/Create reservations
- `PUT /reservations/:id/status` - Update reservation status

## Project Structure

```
src/
├── auth/
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.module.ts
│   ├── jwt.strategy.ts
│   ├── jwt-auth.guard.ts
│   └── dto/
├── cars/
│   ├── cars.controller.ts
│   ├── cars.service.ts
│   ├── cars.module.ts
│   └── dto/
├── customers/
│   ├── customers.controller.ts
│   ├── customers.service.ts
│   ├── customers.module.ts
│   └── dto/
├── reservations/
│   ├── reservations.controller.ts
│   ├── reservations.service.ts
│   ├── reservations.module.ts
│   └── dto/
├── prisma/
│   ├── prisma.service.ts
│   └── prisma.module.ts
├── app.module.ts
└── main.ts
prisma/
├── schema.prisma
└── seed.ts
```
