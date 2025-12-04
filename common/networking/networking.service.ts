import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientOptions, MicroserviceOptions, Transport } from '@nestjs/microservices';

@Injectable()
export class NetworkingService {
  constructor(private readonly configService: ConfigService) {}

  private getAuthTcpOptions(): { host: string; port: number } {
    const host = this.configService.get<string>('microservice.authService.host', 'localhost');
    const port = this.configService.get<number>('microservice.authService.port', 4000);
    return { host, port };
  }

  getAuthMicroserviceOptions(): MicroserviceOptions {
    const { host, port } = this.getAuthTcpOptions();
    return {
      transport: Transport.TCP,
      options: { host, port },
    };
  }

  getAuthClientOptions(): ClientOptions {
    const { host, port } = this.getAuthTcpOptions();
    return {
      transport: Transport.TCP,
      options: { host, port },
    };
  }
}
