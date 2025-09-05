import { Module } from '@nestjs/common';
import { CommonModule } from './common/common.module';
import { ProxyModule } from './proxy/proxy.module';
import { ExternalApiModule } from './external-api/external-api.module';
import { ConfigModule } from '@nestjs/config';



@Module({
  imports: [CommonModule, ProxyModule, ExternalApiModule,ConfigModule.forRoot({isGlobal:true})],
  controllers: [],
  providers: [],
})
export class AppModule {}
