# ADR-003: Selección de Prisma ORM y Migraciones Tipadas para PostgreSQL
> **Estado:** Aceptado  
> **Fecha:** 16 de Diciembre de 2026  
> **Autores:** Elian David Rivera Guaca (`@aZian10`)  
> **Aprobador:** Ronaldo Rodriguez (`@ronyrdl`)

---

## 1. Contexto y Problema

De acuerdo con [`ADR-001`](ADR-001-stack-nextjs-postgresql-monorepo.md) y el ítem `#5 [PB-03]`, LampPatrol requiere conectar la aplicación fullstack Next.js (App Router + TypeScript) con PostgreSQL mediante un ORM con migraciones versionadas que cubra todas las entidades y relaciones del DER canónico ([`02_modelo_datos_y_reglas_negocio.md`](../canonical/02_modelo_datos_y_reglas_negocio.md)) dentro de la ventana de 4 semanas del MVP (15 de Diciembre de 2026 — 10 de Enero de 2027).

El esquema debe soportar trabajo paralelo entre 4 células (`auth`, `ruteros`, `inspections`, `findings`, `dashboard`, `reports`) con tipado estricto en TypeScript y cero *Code Drift*.

---

## 2. Alternativas Evaluadas

- **Opción A — Prisma ORM (`prisma` + `@prisma/client`) con migraciones SQL (`prisma migrate`):**
  - *Ventajas:* Esquema declarativo único (`prisma/schema.prisma`), generación automática de tipos TypeScript para consultas y transacciones, migraciones SQL versionadas en `prisma/migrations/`, cliente singleton reutilizable en Next.js Route Handlers y compatibilidad directa con la estructura `prisma/` referenciada en el backlog (`#5 [PB-03]`, `#7 [PB-05]`).
  - *Desventajas:* Requiere ejecutar `prisma generate` durante el build/postinstall y cuidar el patrón singleton de `PrismaClient` en desarrollo para evitar agotamiento de conexiones.
- **Opción B — Drizzle ORM (`drizzle-orm` + `drizzle-kit`):**
  - *Ventajas:* Ligero y cercano a SQL puro.
  - *Desventajas:* Menor estandarización inicial para el equipo en un MVP de 4 semanas y requeriría ajustar las referencias previas a `prisma/` en la documentación del backlog.
- **Opción C — Consultas SQL manuales (`pg` sin ORM):**
  - *Ventajas:* Control total sin capa de abstracción.
  - *Desventajas:* Alto riesgo de errores tipográficos, desincronización de contratos entre desarrolladores y mayor tiempo de desarrollo para CRUDs, transacciones y seed.

---

## 3. Decisión Adoptada

Se adopta **Prisma ORM (`prisma` + `@prisma/client`)** junto con **PostgreSQL** para:
1. Definir el esquema canónico del DER en `prisma/schema.prisma`.
2. Gestionar la evolución controlada del esquema mediante migraciones SQL versionadas en `prisma/migrations/`.
3. Exponer una instancia singleton tipada en `src/lib/prisma.ts` para todos los Route Handlers y servicios en `src/`.

---

## 4. Consecuencias

### Positivas:
- Fuente única de verdad tipada entre la base de datos PostgreSQL y los endpoints REST de Next.js.
- Migraciones reproducibles entre entornos locales, CI y despliegue productivo.
- Desbloqueo inmediato de `#7 [PB-05]` (`prisma/seed.*`), `#6 [PB-04]` (Auth/RBAC), `#8 [PB-06]` (Ruteros) y `#10 [PB-08]` (Inspecciones).

### Negativas / Riesgos y Mitigaciones:
- **Generación de cliente en CI/Deploy:** Se agrega `"postinstall": "prisma generate"` o generación previa al build en `package.json` para garantizar disponibilidad de tipos antes de `tsc --noEmit` y `next build`.
- **Reutilización de conexiones en Next.js:** Se centraliza el cliente en `src/lib/prisma.ts` usando `globalThis` en entornos no productivos.

---

## 5. Documentos Afectados que Deben Actualizarse

- `documentation/04_product_backlog.md` (`#5 [PB-03]`, `#7 [PB-05]` — ya alineados con `prisma/`)
- `documentation/05_sprint_backlog_detallado.md` (`#5 [PB-03]`, `#7 [PB-05]` — ya alineados con `prisma/`)
- `documentation/canonical/02_modelo_datos_y_reglas_negocio.md` (especificación DER vinculante)
