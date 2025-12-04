import { CacheInterceptor, CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { LoggingModule } from 'core/logging/logging.module';
import { GatewayController } from './gateway.controller';
import { GatewayService } from './gateway.service';
import { AuthModule } from './auth/auth.module';
import { NetworkingModule } from 'common/networking/networking.module';
import appConfig from '../../../config/app.config';
import authConfig from '../../../config/auth.config';
import databaseConfig from '../../../config/database.config';
import microserviceConfig from '../../../config/microservice.config';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    CacheModule.register({ isGlobal: true }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
      load: [appConfig, authConfig, databaseConfig, microserviceConfig],
    }),
    ThrottlerModule.forRoot([{ ttl: 60, limit: 20 }]),
    LoggingModule,
    NetworkingModule,
    AuthModule,
    HealthModule,
  ],
  controllers: [GatewayController],
  providers: [
    GatewayService,
    {
      provide: APP_INTERCEPTOR,
      useClass: CacheInterceptor,
    },
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class GatewayModule {}
