import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggingModule } from 'core/logging/logging.module';
import { NetworkingModule } from 'common/networking/networking.module';
import { AuthenticationController } from './authentication.controller';
import { AuthenticationService } from './authentication.service';
import { UsersModule } from './users/users.module';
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
    LoggingModule,
    NetworkingModule,
    UsersModule,
  ],
  controllers: [AuthenticationController],
  providers: [AuthenticationService],
})
export class AuthenticationModule {}
