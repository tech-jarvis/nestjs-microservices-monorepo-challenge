import { registerAs } from '@nestjs/config';

export default registerAs('microservice', () => ({
  authService: {
    host: process.env.AUTH_SERVICE_HOST ?? 'localhost',
    port: parseInt(process.env.AUTH_SERVICE_PORT ?? '4000', 10),
  },
}));
