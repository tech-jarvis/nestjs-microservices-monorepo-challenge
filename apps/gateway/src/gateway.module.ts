import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GatewayController } from './gateway.controller';
import { GatewayService } from './gateway.service';
import { AuthModule } from './auth/auth.module';
import { NetworkingModule } from 'common/networking/networking.module';
import appConfig from '../../../config/app.config';
import authConfig from '../../../config/auth.config';
import databaseConfig from '../../../config/database.config';
import microserviceConfig from '../../../config/microservice.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
      load: [appConfig, authConfig, databaseConfig, microserviceConfig],
    }),
    NetworkingModule,
    AuthModule,
  ],
  controllers: [GatewayController],
  providers: [GatewayService],
})
export class GatewayModule {}
