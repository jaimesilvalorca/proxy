import { Module } from '@nestjs/common';
import { ProxyService } from './proxy.service';
import { ProxyController } from './proxy.controller';
import { ExternalApiModule } from 'src/external-api/external-api.module';

@Module({
  controllers: [ProxyController],
  providers: [ProxyService],
  imports:[ExternalApiModule]
})
export class ProxyModule {}
