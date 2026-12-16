# Bitácora de Cambios Diaria — 16-12-2026
> **Proyecto:** LampPatrol — Plataforma Web de Gestión de Alumbrado Público  
> **Fecha:** Miércoles, 16 de Diciembre de 2026

---

### Registro de Actividades

- `[Miércoles]-[16/12/2026]-[07:35] - [@aZian10] : [feat(setup): #5 [PB-03] inicialización de Next.js 16 (App Router, TypeScript, Tailwind CSS, ESLint), ADR-003 (Prisma ORM), esquema DER completo y migración inicial SQL en prisma/migrations/, .env.example, docker-compose.yml y endpoint /api/health con pruebas mockeadas]`
- `[Miércoles]-[16/12/2026]-[08:55] - [@aZian10] : [fix(setup): #5 [PB-03] alinear cardinalidad 1:0..1 en Inspection.originatedFinding y Finding.inspectionId (@unique + índice único SQL), cambiar Luminaria.isCoordinateVerified a @default(false), restringir docker-compose.yml a 127.0.0.1, alinear eslint@^9.39.5 para npm ci sin advertencias de plugins y añadir pruebas de esquema/BD]`
