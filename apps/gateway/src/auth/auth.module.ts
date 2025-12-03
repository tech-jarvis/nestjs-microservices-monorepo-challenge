import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { NetworkingModule } from 'common/networking/networking.module';
import { NetworkingService } from 'common/networking/networking.service';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  imports: [
    NetworkingModule,
    ClientsModule.registerAsync([
      {
        name: 'AUTH_SERVICE',
        imports: [NetworkingModule],
        inject: [NetworkingService],
        useFactory: (networkingService: NetworkingService) =>
          networkingService.getAuthClientOptions(),
      },
    ]),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
