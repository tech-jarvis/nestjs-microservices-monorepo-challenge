# NestJS Microservices Monorepo

Backend challenge implementing a NestJS monorepo with a public HTTP gateway and an authentication microservice communicating over TCP. Includes validation, Swagger, caching, rate limiting, health checks, JWT auth, and MongoDB persistence.

## Project Layout

- `apps/gateway/` — Public HTTP API (auth endpoints, Swagger, validation, cache, throttling, health).
- `apps/authentication/` — Authentication microservice (user registration/login/list, MongoDB via Mongoose).
- `common/` — Shared modules (e.g., `networking` for TCP client/server options).
- `core/` — Cross-cutting concerns (e.g., global exception filter).
- `config/` — Config factories loaded by `@nestjs/config` (app, auth, database, microservice).

## Key Features

- TCP microservices using Nest `@nestjs/microservices`.
- DTO validation with `class-validator`.
- JWT login flow with guards/strategy in the gateway.
- MongoDB persistence with `@nestjs/mongoose`.
- Global exception filter in gateway.
- Caching via `@nestjs/cache-manager` and rate limiting via `@nestjs/throttler`.
- Health checks with `@nestjs/terminus` (`GET /health` on gateway).
- Swagger UI at `/docs` on gateway.

## Environment Variables

Create a `.env` in the repo root. Common vars (defaults in `config/*.config.ts`):

- `APP_PORT` — Gateway HTTP port (default `3000`).
- `AUTH_SERVICE_HOST` — Host for auth microservice TCP server (default `localhost`).
- `AUTH_SERVICE_PORT` — Port for auth microservice TCP server (default `4000`).
- `DATABASE_URI` — MongoDB connection string (default `mongodb://localhost:27017/nest`).
- `DATABASE_NAME` — MongoDB database name (default `nest`).
- `DATABASE_USERNAME`, `DATABASE_PASSWORD` — Optional Mongo credentials.
- `AUTH_JWT_SECRET` — JWT secret (default `change-me`; set in production).
- `AUTH_JWT_EXPIRES_IN` — JWT expiration (default `1h`).
- `AUTH_SALT_ROUNDS` — Placeholder for hashing (default `10`; not yet used).
- `APP_NAME`, `NODE_ENV` — Optional app metadata.

## Installation

```bash
npm install
```

## Running Locally

### Start authentication microservice (TCP)

```bash
npm run start:dev authentication   # or nest start authentication --watch
```

### Start gateway HTTP API

```bash
npm run start:dev gateway          # or nest start gateway --watch
```

Gateway listens on `APP_PORT` (default `3000`); Auth microservice binds to `AUTH_SERVICE_PORT` (default `4000`).

### API

- `POST /auth/register` — Register user.
- `POST /auth/login` — Login, returns JWT + user.
- `GET /auth/users` — List users.
- `GET /health` — Health check.
- Swagger UI: `GET /docs`.

## Docker & Compose

Builds use multistage images and compiled dist output.

```bash
docker compose up --build
```

Services:

- `mongo` on `27017`.
- `authentication` on `4001` (env `DATABASE_URI`, `DATABASE_NAME`, `AUTH_SERVICE_HOST/PORT`).
- `gateway` on `3000` (env `AUTH_SERVICE_HOST/PORT`, `APP_PORT`).

## Scripts

- `npm run build` — Build both apps (`dist/`).
- `npm run build:gateway` / `npm run build:authentication` — Build per app.
- `npm run start:prod:gateway` / `npm run start:prod:authentication` — Run compiled apps.
- `npm run test` — All tests.
- `npm run test:unit` — Unit tests.
- `npm run test:e2e` — E2E tests.

## Tests

- Unit: `apps/authentication/src/users/users.service.spec.ts`.
- E2E: `apps/gateway/test/health.e2e-spec.ts` (checks `/health`).
  Requires `@nestjs/platform-express` for NestFactory in tests (already included).

## Tools Used

- NestJS (gateway + microservice) with `@nestjs/config`, `@nestjs/microservices`, `@nestjs/mongoose`, `@nestjs/swagger`, `@nestjs/passport`, `@nestjs/jwt`, `@nestjs/cache-manager`, `@nestjs/throttler`, `@nestjs/terminus`.
- MongoDB (Mongoose).
- Passport JWT for auth.
- Jest + Supertest for unit/e2e tests.
- Docker / Docker Compose for containerized runs.

## Notes & Next Steps

- Passwords are not hashed yet; integrate hashing (bcrypt) and update login/register accordingly.
- Add more e2e coverage for auth flows (register/login/list) and DB integration (use test Mongo or in-memory server).
- Consider shared logging and metrics if needed.
