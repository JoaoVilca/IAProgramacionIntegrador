import { Module } from '@nestjs/common';
import { ReportService } from './report.service';
import { ReportController } from './report.controller';
import { OdataModule } from 'src/odata/odata.module';

@Module({
  providers: [ReportService],
  controllers: [ReportController],
  imports: [OdataModule],
  exports: [ReportService]
})
export class ReportModule {}
