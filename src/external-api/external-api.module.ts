import { Module } from '@nestjs/common';
import { ExternalApiService } from './external-api.service';
import { CommonModule } from 'src/common/common.module';


@Module({
  providers: [ExternalApiService],
  imports:[CommonModule],
  exports:[ExternalApiService]
})
export class ExternalApiModule {}
