import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  uri: process.env.DATABASE_URI ?? 'mongodb://localhost:27017/nest',
  name: process.env.DATABASE_NAME ?? 'nest',
  username: process.env.DATABASE_USERNAME ?? '',
  password: process.env.DATABASE_PASSWORD ?? '',
}));
