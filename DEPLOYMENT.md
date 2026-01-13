# Deployment Guide

## Railway Deployment

1. **Create Railway Account**: https://railway.app

2. **Create New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your repository

3. **Add PostgreSQL**:
   - Click "+ New" in your project
   - Select "Database" → "PostgreSQL"
   - Railway will auto-configure `DATABASE_URL`

4. **Set Environment Variables**:
   ```
   JWT_SECRET=your-production-secret-key-at-least-32-characters
   JWT_EXPIRES_IN=7d
   FRONTEND_URL=https://your-frontend-domain.com
   ```

5. **Deploy**:
   - Railway will auto-detect NestJS and deploy
   - Run migrations: `npx prisma migrate deploy`
   - Seed database: `npx prisma db seed`

## Render Deployment

1. **Create Render Account**: https://render.com

2. **Create Web Service**:
   - Click "New" → "Web Service"
   - Connect your repository
   - Set Build Command: `npm install && npx prisma generate && npm run build`
   - Set Start Command: `npm run start:prod`

3. **Create PostgreSQL Database**:
   - Click "New" → "PostgreSQL"
   - Copy the Internal Database URL

4. **Set Environment Variables**:
   ```
   DATABASE_URL=<your-render-postgres-url>
   JWT_SECRET=your-production-secret-key
   JWT_EXPIRES_IN=7d
   FRONTEND_URL=https://your-frontend.lovable.app
   ```

5. **Run Migrations**:
   - After first deploy, open Shell
   - Run: `npx prisma migrate deploy && npx prisma db seed`

## Docker Deployment

### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci

COPY . .

RUN npx prisma generate
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start:prod"]
```

### docker-compose.yml
```yaml
version: '3.8'
services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/badiri_car
      - JWT_SECRET=your-secret-key
      - JWT_EXPIRES_IN=7d
    depends_on:
      - db

  db:
    image: postgres:15
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=badiri_car
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## Post-Deployment Checklist

- [ ] Run database migrations
- [ ] Seed admin account
- [ ] Test `/api` Swagger documentation
- [ ] Test admin login
- [ ] Test public `/cars/available` endpoint
- [ ] Update frontend to use production API URL
- [ ] Set up SSL/HTTPS
- [ ] Configure CORS for production frontend URL

## Connecting to Lovable Frontend

Update your Lovable frontend to call this API:

```typescript
// In your Lovable project
const API_URL = 'https://your-nestjs-api.railway.app';

// Example: Get available cars
const response = await fetch(
  `${API_URL}/cars/available?startDate=2024-01-15&endDate=2024-01-20`
);
const cars = await response.json();
```

## Production Security Notes

1. **Change JWT_SECRET**: Use a strong, random 64+ character string
2. **Enable HTTPS**: Both Railway and Render provide free SSL
3. **Restrict CORS**: Set `FRONTEND_URL` to your exact frontend domain
4. **Database Backups**: Enable automated backups on your database provider
