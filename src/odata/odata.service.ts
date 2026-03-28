import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

/**
 * Consume el servicio OData de SAP (CDS ZC_MATERIAL_UBICACION): descarga paginada
 * y deduplicada de datos material–ubicación. Configuración vía `ConfigService` / `.env`.
 */
@Injectable()
export class OdataService {

    sap_client: any
    constructor(private configService: ConfigService,
      ) { }

      /**
       * Obtiene registros del OData con paginación (`$top`/`$skip`), orden y filtro opcional por centro.
       *
       * @param centro - Si es `'all'`, no aplica `$filter` por centro; si no, usa `Centro eq '<centro>'`.
       * @param top - Opcional. Límite máximo de registros **únicos** a devolver (`parseInt`). Sin valor, sin tope explícito.
       * @returns Filas crudas del OData (`response.data.d.results`), deduplicadas por `Material-Centro-Almacen`.
       *   Si falla una petición pero ya hay datos acumulados, devuelve lo obtenido; si no hay datos, relanza el error.
       */
      async fetchMaterialUbiData(centro: string, top?: string): Promise<any[]> {
        const url = this.configService.get<string>('ODATA_MATERIAL_UBICACION_URL')!;
        const username = this.configService.get<string>('ODATA_USER')!;
        const password = this.configService.get<string>('ODATA_PASS')!;
        const sapClient = this.configService.get<string>('SAP_CLIENT')!;
    
        const allData: any[] = [];
        const seenIds = new Set<string>();
        let skip = 0;
        const pageSize = 10000;
        const maxRecords = top ? parseInt(top) : Infinity;
        let hasMore = true;
        let duplicateCount = 0;
    
        const filterText = centro !== 'all' ? `Centro eq '${centro}'` : null;
        console.log(`Iniciando descarga de Material-Ubicación${centro !== 'all' ? ` para centro ${centro}` : ' (todos los centros)'} (máximo: ${maxRecords === Infinity ? 'sin límite' : maxRecords})...`);
    
        while (hasMore && allData.length < maxRecords) {
          try {
            const params: any = {
              'sap-client': sapClient,
              $orderby: 'Material,Centro,Almacen',
              $top: pageSize,
              $skip: skip,
            };
    
            // Agregar filtro solo si no es 'all'
            if (filterText) {
              params.$filter = filterText;
            }
    
            const response = await axios.get(url, {
              auth: { username, password },
              headers: { Accept: 'application/json' },
              params: params,
              timeout: 30000,
            });
    
            const results = response.data.d.results;
    
            if (results.length === 0) {
              hasMore = false;
              break;
            }
    
            // Filtrar duplicados usando clave única (Material + Centro + Almacen)
            for (const item of results) {
              const uniqueKey = `${item.Material}-${item.Centro}-${item.Almacen || ''}`;
    
              if (!seenIds.has(uniqueKey)) {
                seenIds.add(uniqueKey);
                allData.push(item);
    
                if (allData.length >= maxRecords) {
                  hasMore = false;
                  break;
                }
              } else {
                duplicateCount++;
                console.warn(`Duplicado detectado y filtrado: ${uniqueKey}`);
              }
            }
    
            skip += pageSize;
            console.log(`Progreso: ${allData.length} registros únicos obtenidos | ${duplicateCount} duplicados filtrados`);
    
            if (results.length < pageSize) {
              hasMore = false;
            }
    
          } catch (error) {
            console.error(`Error en skip ${skip}:`, error.message);
    
            if (allData.length > 0) {
              console.warn('Continuando con los datos obtenidos hasta ahora...');
              break;
            }
    
            throw error;
          }
        }
    
        console.log(`✓ Descarga completa: ${allData.length} registros únicos | ${duplicateCount} duplicados filtrados`);
        return allData;
      }

}