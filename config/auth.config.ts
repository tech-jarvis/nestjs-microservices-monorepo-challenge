import { registerAs } from '@nestjs/config';

export default registerAs('auth', () => ({
  jwtSecret: process.env.AUTH_JWT_SECRET ?? 'change-me',
  jwtExpiresIn: process.env.AUTH_JWT_EXPIRES_IN ?? '1h',
  saltRounds: parseInt(process.env.AUTH_SALT_ROUNDS ?? '10', 10),
}));
