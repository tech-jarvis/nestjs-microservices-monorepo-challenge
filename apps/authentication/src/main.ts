import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from '@nestjs/microservices';
import { AuthenticationModule } from './authentication.module';
import { NetworkingService } from 'common/networking/networking.service';

async function bootstrap() {
  const app = await NestFactory.create(AuthenticationModule);
  const networkingService = app.get(NetworkingService);

  const microserviceOptions = networkingService.getAuthMicroserviceOptions() as MicroserviceOptions;
  app.connectMicroservice(microserviceOptions);

  await app.init();
  await app.startAllMicroservices();
}
bootstrap();
