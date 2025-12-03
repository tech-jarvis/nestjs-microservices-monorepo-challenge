import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  env: process.env.NODE_ENV ?? 'development',
  name: process.env.APP_NAME ?? 'nestjs-microservices-monorepo',
  port: parseInt(process.env.APP_PORT ?? process.env.PORT ?? '3000', 10),
}));
