import { Global, Module } from '@nestjs/common';
import { NetworkingService } from './networking.service';

@Global()
@Module({
  providers: [NetworkingService],
  exports: [NetworkingService],
})
export class NetworkingModule {}
