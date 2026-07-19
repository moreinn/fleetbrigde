# FleetBridge Backend

Production-ready backend foundation for FleetBridge, a B2B transportation marketplace.

## Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- Zod
- Winston
- Morgan
- Helmet
- CORS
- Express Rate Limit

## Project Structure

```txt
src/
  app.ts
  server.ts
  config/
  core/
    constants/
    errors/
    middlewares/
    responses/
    utils/
  database/
  modules/
    auth/
    users/
    companies/
    vendors/
    drivers/
    vehicles/
    posts/
    applications/
    documents/
    admin/
    health/
  routes/
```

## Setup

```bash
npm install
cp .env.example .env
docker compose up -d postgres
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

## Docker

```bash
docker compose up --build
```

## Scripts

```bash
npm run dev
npm run build
npm start
npm run typecheck
npm run prisma:validate
npm run prisma:generate
npm run prisma:migrate
npm run prisma:migrate:deploy
```

## Notes

- Business logic, controllers, services, repositories, and feature routes are intentionally not implemented yet.
- The current foundation configures the application shell, error handling, validation middleware, logging, Prisma Client, and API response utilities.
