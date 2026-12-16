# ADR-001: Stack Fullstack Unificado con Next.js, TypeScript y PostgreSQL
> **Estado:** Aceptado  
> **Fecha:** 15 de Diciembre de 2026  
> **Autores:** Elian David Rivera Guaca (`@aZian10`), Ronaldo Rodriguez (`@ronyrdl`), Equipo LampPatrol  
> **Aprobador:** Ronaldo Rodriguez (`@ronyrdl`)

---

## 1. Contexto y Problema

LampPatrol requiere construir y desplegar un MVP completo en una ventana de ~4 semanas (15 de Diciembre de 2026 al 10 de Enero de 2027) con un equipo de 5 integrantes, cubriendo tanto vistas administrativas y mapas móviles en campo como una API REST robusta y persistencia relacional para recorridos, luminarias de Barranquilla, inspecciones y hallazgos.

---

## 2. Alternativas Evaluadas

- **Opción A (Monorepo Next.js Fullstack + PostgreSQL):** Frontend React/TypeScript y Route Handlers de API en un único proyecto Next.js conectado a PostgreSQL mediante ORM y migraciones tipadas.
  - *Ventajas:* Un solo repositorio, tipos compartidos entre frontend y backend, despliegue unificado y menor sobrecarga de infraestructura antes del 10 de Enero.
  - *Desventajas:* Requiere disciplina estricta de carpetas (`Single-Area Ownership`) para evitar conflictos de fusión entre los 5 desarrolladores.
- **Opción B (Backend separado en FastAPI/NestJS + Frontend Next.js):** Dos proyectos, dos pipelines de CI y mayor fricción de despliegue y CORS.

---

## 3. Decisión Adoptada

Se adopta **Next.js (App Router + TypeScript) + PostgreSQL** como plataforma única fullstack según lo definido en `#5 [PB-03]` y `#25 [ID-04]`.

---

## 4. Consecuencias

### Positivas:
- Validación automatizada unificada (`ESLint`, `tsc --noEmit`, `next build`) en cada PR (`#28 [ID-08]`).
- Integración directa de contratos de datos entre endpoints REST y vistas React.
### Negativas / Mitigaciones:
- Riesgo de colisión en el mismo repositorio: se mitiga mediante el protocolo `team-concurrency-guard`, aislamiento por módulos y revisión obligatoria en `CODEOWNERS` (`@ronyrdl`).

---

## 5. Documentos Afectados
- `documentation/canonical/01_arquitectura_general_y_plan_proyecto.md`
- `documentation/04_product_backlog.md` (`#5 [PB-03]`, `#25 [ID-04]`, `#28 [ID-08]`)
