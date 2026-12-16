# Entrega de Historia de Usuario: [PB-03] Inicializar proyecto Next.js + PostgreSQL, esquema de BD y despliegue base

- **ID Oficial:** `PB-03` | **Issue GitHub:** `#5` | **Backlog ID:** `07`
- **Sprint:** Sprint 1 (15 Dic – 21 Dic 2026) | **Módulo:** `setup`
- **Rama Git:** `feat/setup-pb03-nextjs-postgres-init`
- **Responsable:** Elian David Rivera Guaca (`@aZian10`) | **Revisor:** `@ronyrdl`
- **Tags:** `P0`, `setup`, `backend`, `frontend`
- **Referencias Canónicas y ADRs:**
  - `documentation/04_product_backlog.md` (`#5 [PB-03]`, `#25 [ID-04]`)
  - `documentation/canonical/02_modelo_datos_y_reglas_negocio.md`
  - `documentation/adr/ADR-001-stack-nextjs-postgresql-monorepo.md`
  - `documentation/adr/ADR-003-orm-prisma-postgresql.md`

---

## 1. Checklist Anti-Code Drift Verificado

- [x] **Document-First:** Se registró [`ADR-003-orm-prisma-postgresql.md`](../../adr/ADR-003-orm-prisma-postgresql.md) antes de implementar `prisma/` y `src/lib/prisma.ts`.
- [x] **Cobertura del DER Canónico:** El esquema en `prisma/schema.prisma` cubre todas las entidades y relaciones del DER (`roles`, `users`, catálogos `zones`, `sectors`, `barrios`, `inspection_types`, `finding_categories`, `finding_statuses`, `luminarias`, `routes`, `route_luminarias`, `route_assignments`, `inspections`, `findings`, `finding_followups`, `photos`).
- [x] **Separación Ruta vs. Recorrido:** `Route` (`routes`) + `RouteLuminaria` (`route_luminarias`) representan la plantilla territorial; `RouteAssignment` (`route_assignments`) representa la ejecución asignada por fecha y rutero con estado (`pendiente`, `en_proceso`, `completado`).
- [x] **Soporte de Múltiples Revisiones con Hallazgo Único y Cardinalidad de Origen `1:0..1`:** `Inspection.originatedFinding` (`Finding?`) y la restricción `@unique` sobre `Finding.inspectionId` (`CREATE UNIQUE INDEX "findings_inspection_id_key"`) garantizan que una inspección origine cero o un hallazgo conforme al DER (`02_modelo_datos_y_reglas_negocio.md:34`), mientras `Inspection.linkedFinding` (`findingId`) / `Finding.linkedInspections` conservan la vinculación de revisiones posteriores a un hallazgo ya abierto sin duplicación espuria.
- [x] **Coordenadas Sin Verificar por Defecto (`#26`):** `Luminaria.isCoordinateVerified` usa `@default(false)` (`DEFAULT false` en SQL) para que las luminarias del inventario histórico de Barranquilla queden sin verificar hasta validar su ubicación.
- [x] **Estados Canónicos de Hallazgos:** Enum `FindingStatusCode` con `pendiente`, `en_seguimiento`, `atendido` y `cerrado`, y tabla de historial inmutable `finding_followups` con `author_id` y `created_at`.

---

## 2. Detalle de Implementación Técnica

### 2.1. Inicialización Next.js (ST-PB03.1)
- Configuración raíz en `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs` y `.gitignore` (preservando `.atl/` y rastreando `!.env.example`).
- App Router en `src/app/layout.tsx`, `src/app/globals.css` (Tailwind CSS v4) y `src/app/page.tsx` con vista base de LampPatrol.

### 2.2. ORM Prisma y Migraciones PostgreSQL (ST-PB03.2)
- Esquema completo en `prisma/schema.prisma` usando `@prisma/client` / `prisma` `6.19.3`.
- Cliente singleton reutilizable en `src/lib/prisma.ts`.
- Migración SQL inicial generada y versionada en `prisma/migrations/20261216000000_init_lamppatrol_der/migration.sql` y `prisma/migrations/migration_lock.toml`.

### 2.3. Entorno, Despliegue Base y Endpoint de Salud (ST-PB03.3)
- Plantilla documentada en `.env.example` (sin secretos reales).
- Archivo `docker-compose.yml` con servicio PostgreSQL 16 local de referencia para desarrollo del equipo, limitado a `127.0.0.1` y con credenciales de ejemplo reservadas únicamente para uso local.
- Alineación de `eslint` a `^9.39.5` en `package.json` / `package-lock.json` para eliminar las advertencias de compatibilidad de `peerDependencies` con `eslint-plugin-import@2.32.0`, `eslint-plugin-react@7.37.5` y `eslint-plugin-jsx-a11y@6.10.2` (dependencias de `eslint-config-next@16.5.2`) durante `npm ci`.
- Endpoint `GET /api/health` en `src/app/api/health/route.ts` apoyado en `src/lib/health.ts`, ejecutando `SELECT 1` sobre PostgreSQL y respondiendo HTTP `200` (`status: "ok"`, `database: "connected"`) o HTTP `503` (`status: "error"`, `database: "disconnected"`).
- Pruebas unitarias y de contrato de esquema en `tests/health.test.mts` y `tests/schema.test.mts`, más prueba de integración PostgreSQL en vivo en `tests/schema-db.test.mts` (`npm run test:db`).

---

## 3. Verificación y Pruebas Ejecutadas

| Verificación | Comando | Resultado | Alcance / Observaciones |
| :--- | :--- | :--- | :--- |
| Validación local previa (commit `5687288`, revisor `@ronyrdl`) | `prisma migrate deploy` + servidor local (`npm run start`) | **OK (PostgreSQL 17)** | En base temporal vacía de **PostgreSQL 17**, `prisma migrate deploy` aplicó la migración y creó las 16 tablas; `/` respondió `200` y `/api/health` respondió `200` conectado y `503` al detener la BD. *Nota:* `docker-compose.yml` propone PostgreSQL 16. |
| Instalación limpia de dependencias | `npm ci` | **OK** | 416 paquetes auditados sin advertencias de `peerDependencies` de `eslint-plugin-import` / `eslint-plugin-react` (aviso informativo upstream de EOL para `eslint@9.39.5`) |
| Validación de esquema Prisma | `DATABASE_URL=... npx prisma validate` | **OK** | Esquema actualizado validado sintáctica y relacionalmente |
| Equivalencia SQL de migración | `npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script` | **OK** | `diff -u` sin diferencias frente a `prisma/migrations/20261216000000_init_lamppatrol_der/migration.sql` |
| Linting | `npm run lint` | **OK** | 0 errores ESLint |
| Tipado TypeScript | `npm run typecheck` (`tsc --noEmit`) | **OK** | 0 errores en `src/` y `tests/` |
| Compilación Next.js | `npm run build` | **OK** | Build de producción exitoso (`/`, `/_not-found`, `/api/health`) |
| Pruebas unitarias y de esquema | `npm test` (`node --test tests/health.test.mts tests/schema.test.mts`) | **OK (6/6)** | 2 pruebas mock de `/api/health` (`200`/`503`) + 4 pruebas de cardinalidad `1:0..1`, vinculación múltiple, índice único SQL y default `isCoordinateVerified = false` |
| Pruebas automatización `.github` | `node --test .github/tests/pr-automation.test.mjs` | **OK (8/8)** | Sin regresiones en workflows existentes |
| Prueba en base vacía PostgreSQL (esquema actualizado) | `npx prisma migrate deploy && npm run test:db` | **Pendiente de ejecución en BD vacía** | `tests/schema-db.test.mts` listo para validar `isCoordinateVerified=false`, restricción única `P2002` y vinculación múltiple contra PostgreSQL vivo; no ejecutado en este entorno por falta de credenciales/acceso a PostgreSQL desde el sandbox |

---

## 4. Impacto y Coordinación

Esta entrega desbloquea el trabajo paralelo de:
- `#28 [ID-08]` CI/CD (`npm run lint`, `npx tsc --noEmit`, `npm run build`)
- `#7 [PB-05]` API de catálogos y `prisma/seed.*`
- `#6 [PB-04]` Auth y RBAC backend
- `#8 [PB-06]` API de rutas y asignación de recorridos
- `#18 [FE-01]` App Shell y login
