import { Injectable } from '@nestjs/common';
import { OdataService } from 'src/odata/odata.service';

/**
 * Orquesta el informe: obtiene datos vía {@link OdataService} y los mapea a propiedades
 * en snake_case para la API HTTP.
 */
@Injectable()
export class ReportService {

    constructor(
        private readonly odataService: OdataService) { }

    /**
     * Descarga material–ubicación para el `centro` indicado (misma semántica que en OData:
     * usar `'all'` para todos los centros) y transforma cada fila al shape del informe.
     *
     * @param centro - Pasado a `fetchMaterialUbiData` (incl. `'all'`).
     * @returns Array de objetos con: `material`, `descripcion`, `cod_legado`, `tipo_material`,
     *   `grupo_material`, `unidad_medida`, `libre_utilizacion`, `centro`, `almacen`, `ubicacion`,
     *   `n_parte`, `precio_pen`, `precio_usd`.
     */
    async getMappedMaterialUbi(centro: string) {
        //console.log('maped')
        const rawData = await this.odataService.fetchMaterialUbiData(centro);
    
        return rawData.map(item => ({
          material: item.Material,
          descripcion: item.Descripcion,
          cod_legado: item.Cod_Legado,
          tipo_material: item.Tipo_Material,
          grupo_material: item.Grupo_Material,
          unidad_medida: item.Unidad_Medida,
          libre_utilizacion: item.Libre_Utilizacion,
          centro: item.Centro,
          almacen: item.Almacen,
          ubicacion: item.Ubicacion,
          n_parte: item.N_Parte,
          precio_pen: item.P_Soles,
          precio_usd: item.P_Dolares
        }));
      }
}
