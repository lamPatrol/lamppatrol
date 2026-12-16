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
- [x] **Soporte de Múltiples Revisiones con Hallazgo Único:** `inspections` permite múltiples revisiones por luminaria y recorrido vinculadas opcionalmente mediante `finding_id` a un único registro de anomalía en `findings` sin duplicación espuria.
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
- Archivo `docker-compose.yml` con servicio PostgreSQL 16 local de referencia para desarrollo del equipo.
- Endpoint `GET /api/health` en `src/app/api/health/route.ts` apoyado en `src/lib/health.ts`, ejecutando `SELECT 1` sobre PostgreSQL y respondiendo HTTP `200` (`status: "ok"`, `database: "connected"`) o HTTP `503` (`status: "error"`, `database: "disconnected"`).
- Pruebas unitarias con mock de base de datos en `tests/health.test.mts`.

---

## 3. Verificación y Pruebas Ejecutadas

| Verificación | Comando | Resultado | Alcance / Observaciones |
| :--- | :--- | :--- | :--- |
| Validación de esquema Prisma | `DATABASE_URL=... npx prisma validate` | **OK** | Esquema validado sintáctica y relacionalmente |
| Linting | `npm run lint` | **OK** | 0 errores ESLint |
| Tipado TypeScript | `npx tsc --noEmit` | **OK** | 0 errores en `src/` y `tests/` |
| Compilación Next.js | `npm run build` | **OK** | Build de producción exitoso (`/`, `/_not-found`, `/api/health`) |
| Pruebas unitarias `/api/health` (mock) | `npm test` (`node --test tests/health.test.mts`) | **OK (2/2)** | Verifica respuesta HTTP `200` y `503` mediante mock de ping a PostgreSQL |
| Pruebas automatización `.github` | `node --test .github/tests/pr-automation.test.mjs` | **OK (8/8)** | Sin regresiones en workflows existentes |
| Smoke test servidor Next.js | `npm run start` + `curl /` y `curl /api/health` | **OK parcial** | `/` responde HTTP `200`; `/api/health` responde HTTP `503` al no existir instancia PostgreSQL provisionada aún en este entorno |
| Migración en PostgreSQL vivo | `npx prisma migrate deploy` | **Pendiente de BD destino** | La BD PostgreSQL será creada/provisionada por el responsable correspondiente; la migración SQL inicial ya queda versionada y lista para aplicarse |

---

## 4. Impacto y Coordinación

Esta entrega desbloquea el trabajo paralelo de:
- `#28 [ID-08]` CI/CD (`npm run lint`, `npx tsc --noEmit`, `npm run build`)
- `#7 [PB-05]` API de catálogos y `prisma/seed.*`
- `#6 [PB-04]` Auth y RBAC backend
- `#8 [PB-06]` API de rutas y asignación de recorridos
- `#18 [FE-01]` App Shell y login
