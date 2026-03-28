import { Controller, Get, Query } from '@nestjs/common';
import { ReportService } from './report.service';
import { ApiBasicAuth, ApiTags } from '@nestjs/swagger';

/**
 * Expone `GET /report` para el informe de material–ubicación. Swagger: tag `Material`, documentación Basic Auth.
 */
@ApiTags('Material')
@ApiBasicAuth()
@Controller('report')
export class ReportController {

    constructor(private readonly reportService: ReportService
      ) { }

    /**
     * `GET /report?centro=...` — delega en {@link ReportService.getMappedMaterialUbi}.
     *
     * @returns Mismo cuerpo que el servicio: JSON con el array mapeado de material–ubicación (200 por defecto).
     */
    @Get()
    async getMaterialUbiReport(@Query('centro') centro: string) {
      return await this.reportService.getMappedMaterialUbi(centro);
    }
}
