import { Module } from '@nestjs/common';
import { OdataService } from './odata.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  providers: [OdataService],
  exports: [OdataService],
  imports: [ConfigModule]
})
export class OdataModule {}
