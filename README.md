# app-ubicacion-material

API REST en **NestJS** que integra datos de **SAP OData** (servicio CDS de material–ubicación) y los expone de forma homogénea para consumo desde informes (por ejemplo Power BI u otros clientes HTTP). Incluye documentación interactiva con **Swagger**.

## Qué hace la aplicación

- Consulta el servicio OData configurado (`ZC_MATERIAL_UBICACION`), con paginación, orden y filtro opcional por centro.
- Deduplica registros por la clave material–centro–almacén.
- El módulo de informe (`GET /report`) devuelve los campos mapeados a nombres en snake_case (material, descripción, precios, ubicación, etc.).
- Expone la documentación OpenAPI en **`/api-docs`** y habilita CORS para llamadas desde el navegador u otros orígenes.

## Requisitos previos

- [Node.js](https://nodejs.org/) (versión compatible con el proyecto; se recomienda LTS actual).
- Acceso de red al host SAP OData y credenciales válidas (variables en `.env`).

## Configuración

1. Clonar el repositorio e instalar dependencias:

   ```bash
   npm install
   ```

2. Crear o copiar un archivo **`.env`** en la raíz del proyecto (no subir secretos al repositorio). Variables usadas por la app:

   | Variable | Descripción |
   |----------|-------------|
   | `PORT` | Puerto en el que escucha la API (por defecto en código: `3000` si no está definido). |
   | `ODATA_USER` / `ODATA_PASS` | Usuario y contraseña para autenticación básica contra OData. |
   | `ODATA_MATERIAL_UBICACION_URL` | URL del servicio OData de material–ubicación. |
   | `SAP_CLIENT` | Mandante SAP (`sap-client` en las peticiones). |

## Comandos principales

| Comando | Descripción |
|---------|-------------|
| `npm run start:dev` | Arranca en modo desarrollo con recarga automática al cambiar código. |
| `npm run start` | Arranca una vez (sin watch). |
| `npm run start:debug` | Igual que desarrollo con depurador Node adjunto. |
| `npm run build` | Compila TypeScript a `dist/`. |
| `npm run start:prod` | Ejecuta la app compilada (`node dist/main`); ejecutar `build` antes. |
| `npm run lint` | Ejecuta ESLint sobre el código fuente (con `--fix` donde aplique). |
| `npm run format` | Formatea con Prettier (`src` y `test`). |
| `npm test` | Tests unitarios (Jest). |
| `npm run test:watch` | Tests en modo watch. |
| `npm run test:cov` | Cobertura de tests. |
| `npm run test:e2e` | Tests end-to-end (configuración en `test/`). |

### Inicio rápido (desarrollo)

```bash
npm install
# configurar .env
npm run start:dev
```

Con el servidor en marcha, la API queda en `http://localhost:<PORT>` (según `.env` o `3000`). Documentación Swagger: **`http://localhost:<PORT>/api-docs`**. Ejemplo de endpoint: `GET /report?centro=all` o `GET /report?centro=<código_centro>`.

## Librerías relevantes

### Dependencias de producción

| Paquete | Uso en el proyecto |
|---------|-------------------|
| **@nestjs/common**, **@nestjs/core**, **@nestjs/platform-express** | Framework NestJS y adaptador HTTP Express. |
| **@nestjs/config** | Carga de variables de entorno y configuración tipada. |
| **@nestjs/swagger**, **swagger-ui-express** | OpenAPI/Swagger y UI en `/api-docs`. |
| **axios** | Cliente HTTP para llamadas al servicio OData SAP. |
| **rxjs** | Programación reactiva (uso interno de Nest). |
| **reflect-metadata** | Metadatos para decoradores (requerido por Nest/TypeScript). |

### Dependencias de desarrollo

| Paquete | Uso |
|---------|-----|
| **@nestjs/cli** | CLI `nest` (build, start, etc.). |
| **typescript**, **ts-node**, **tsconfig-paths** | Compilación y ejecución TypeScript. |
| **eslint**, **typescript-eslint**, **eslint-config-prettier**, **eslint-plugin-prettier** | Lint y integración con Prettier. |
| **prettier** | Formateo de código. |
| **jest**, **ts-jest**, **supertest**, **@nestjs/testing** | Tests unitarios, e2e y utilidades Nest. |
| **@swc/core**, **@swc/cli** | Compilación rápida opcional vía toolchain SWC (según configuración del CLI). |

## Estructura resumida

- `src/main.ts` — Arranque, CORS y Swagger.
- `src/odata/` — Servicio OData (descarga y paginación).
- `src/report/` — Controlador y servicio del informe material–ubicación.

## Licencia

`UNLICENSED` (privado; ver `package.json`).
