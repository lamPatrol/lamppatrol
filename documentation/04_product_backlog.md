# LampPatrol — Product Backlog Oficial & Plan Maestro de Sprints
## Plataforma Web para Programación de Recorridos, Inspecciones y Seguimiento de Hallazgos del Alumbrado Público

> **Líder de Proyecto, CODEOWNER & QA Lead:** Ronaldo Rodriguez (`@ronyrdl`)  
> **Arquitectura Base, Auth/RBAC & Datos Barranquilla:** Elian David Rivera Guaca (`@aZian10`)  
> **Backend Inspecciones, Hallazgos & Regla 10/10:** Jorge (`@JorgeCb12`)  
> **Backend Ruteros, Dashboard & KPIs:** Light-moonx4 (`@Light-moonx4`)  
> **UI/UX & Frontend Lead:** Emmanuel de Jesús Archibold Montaño (`@emmanuelarchi30-alt`)  
> **Fecha de Inicio del Proyecto:** Martes 15 de Diciembre de 2026  
> **Meta de Entrega MVP (Producción):** Domingo 10 de Enero de 2027 (Sprints 1 al 4)  
> **Estado:** Aprobado y Vinculante según [`rules/01_anti_code_drift_policy.md`](../rules/01_anti_code_drift_policy.md)

---

## 1. Visión General y Células de Trabajo (Squads)

Este Product Backlog gobierna la ejecución técnica de **4 Sprints** (del 15 de diciembre de 2026 al 10 de enero de 2027) para construir y desplegar el **MVP oficial de LampPatrol**. Cada ítem corresponde directamente a un Issue abierto en `lamPatrol/lamppatrol` (`#3` a `#34`), conserva sus **etiquetas oficiales de GitHub**, su **Backlog ID** del tablero **LampPatrol MVP** (GitHub Project #3), sus dependencias reales, criterios de aceptación verificables y su registro obligatorio de entrega bajo `documentation/done/[modulo]/`.

### Matriz de Distribución de Células (`Single-Area Ownership`):

| Célula | Área Técnica | Líder | Soporte / Par | Módulos y Tags Principales |
| :--- | :--- | :--- | :--- | :--- |
| **Squad 1** | **Infraestructura, Gobierno, Datos Base & QA** | `@ronyrdl` (Ronaldo Rodriguez) | `@aZian10`, `@Light-moonx4`, `@JorgeCb12` | `setup`, `docs`, `data`, `qa`, `.github/`, `prisma/` o `db/` |
| **Squad 2** | **Auth/RBAC, Ruteros & Analítica Backend** | `@aZian10` (Elian Rivera) | `@Light-moonx4` | `auth`, `ruteros`, `dashboard`, `reports`, `src/app/api/` |
| **Squad 3** | **Inspecciones en Campo, Hallazgos & Regla 10/10** | `@JorgeCb12` (Jorge) | `@Light-moonx4`, `@emmanuelarchi30-alt` | `inspections`, `findings`, `ruteros`, `src/app/api/` |
| **Squad 4** | **UI/UX, Diseño Figma & Frontend Next.js** | `@emmanuelarchi30-alt` (Emmanuel Archibold) | `@aZian10` | `design`, `frontend`, `src/app/`, `src/components/` |

### Etiquetas Oficiales del Repositorio (`GitHub Labels`)

| Categoría | Etiquetas (`Tags`) | Propósito |
| :--- | :--- | :--- |
| **Prioridad** | `P0`, `P1`, `P2` | `P0`: Crítico MVP (10 Ene) · `P1`: Alta prioridad · `P2`: Stretch / opcional |
| **Capa** | `setup`, `backend`, `frontend`, `design`, `docs`, `qa` | Delimitación técnica de trabajo y flujo CI/CD |
| **Dominio** | `auth`, `ruteros`, `inspections`, `findings`, `dashboard`, `reports`, `data` | Agrupación funcional en el tablero **LampPatrol MVP** |
| **Estado** | `por-validar` | Alcance o criterios de aceptación sujetos a validación funcional final |

---

## 2. Mapa de Dependencias y Cronograma de Sprints (15 Dic 2026 — 10 Ene 2027)

```mermaid
flowchart TD
    subgraph S1["Sprint 1 (15 - 21 Dic): Fundaciones, Gobierno, DER, Diseño y Base App"]
        I23["#23 [ID-02] Discord del equipo"]
        I3["#3 [PB-01] GitHub Projects y automatización PR"]
        I27["#27 [ID-06] Restringir PR a main"]
        I33["#33 [ID-26] Plantilla de Pull Request"]
        I34["#34 [ID-27] Guía CONTRIBUTING.md"]
        I4["#4 [PB-02] Investigación UI/UX"]
        I24["#24 [ID-03] 11 Pantallas MVP en Figma"]
        I25["#25 [ID-04] Backend y Modelo DER"]
        I26["#26 [ID-05] Validar Inventario Barranquilla"]
        I5["#5 [PB-03] Setup Next.js + PostgreSQL + BD"]
        I28["#28 [ID-08] CI ESLint, TS, Build y CODEOWNERS"]
        I7["#7 [PB-05] API Catálogos y Seed PostgreSQL"]
        I6["#6 [PB-04] Auth y RBAC Backend"]
        I18["#18 [FE-01] App Shell, Login y Roles UI"]
        I8["#8 [PB-06] API Programación y Asignación Ruteros"]
    end

    subgraph S2["Sprint 2 (22 - 28 Dic): Operación en Campo, Mapa, 10/10 y Hallazgos"]
        I29["#29 [ID-12] CRUD Cuentas Ruteros Admin"]
        I9["#9 [PB-07] API Estado e Historial Recorridos"]
        I19["#19 [FE-02] Interfaz Ruteros UI"]
        I32["#32 [ID-22] Buscar Recorridos por Rutero"]
        I30["#30 [ID-16] Mapa Luminarias Ambos Lados Vía"]
        I10["#10 [PB-08] API Inspecciones y Fotos"]
        I20["#20 [FE-03] Formulario Inspección y Foto UI"]
        I31["#31 [ID-20] Finalizar Recorrido Regla 10/10"]
        I11["#11 [PB-09] API Registro y Asignación Hallazgos"]
        I12["#12 [PB-10] API Seguimiento y Estados Hallazgos"]
        I21["#21 [FE-04] Lista, Detalle y Timeline Hallazgos UI"]
    end

    subgraph S3["Sprint 3 (29 Dic - 04 Ene): Historial, Dashboard, Reportes y KPIs"]
        I13["#13 [PB-11] API Historial por Luminaria"]
        I14["#14 [PB-12] API Dashboard Resumen"]
        I15["#15 [PB-13] API Exportación Consolidada"]
        I16["#16 [PB-14] API Indicadores KPI (Stretch)"]
        I22["#22 [FE-05] Dashboard, Historial y Export UI"]
    end

    subgraph S4["Sprint 4 / QA (05 - 10 Ene): Validación E2E y Salida a Producción"]
        I17["#17 [PB-15] QA E2E, Triaje P0 y Release Producción"]
    end

    I4 --> I24 --> I18
    I25 --> I5 --> I28
    I26 --> I7
    I5 --> I7
    I5 --> I6 --> I18
    I6 --> I29
    I18 --> I29
    I7 --> I8 --> I9 --> I19 --> I30
    I26 --> I30
    I9 --> I32
    I20 --> I31
    I9 --> I31
    I10 --> I20
    I10 --> I11 --> I12 --> I21
    I10 --> I13
    I9 --> I14 --> I22
    I12 --> I14
    I14 --> I15 --> I22
    I13 --> I22
    I14 --> I16
    I21 --> I17
    I22 --> I17
    I31 --> I17
    I28 --> I17
```

---

## 3. Historias de Usuario y Tareas Detalladas por Squad

---

### 🛡️ SQUAD 1: Infraestructura, Gobierno, Datos Base & QA
**Líder:** Ronaldo Rodriguez (`@ronyrdl`)  
**Soporte:** Elian David Rivera Guaca (`@aZian10`), Light-moonx4 (`@Light-moonx4`), Jorge (`@JorgeCb12`)

---

#### [ID-02] Configurar Discord del equipo (`#23`)
- **ID / Issue:** `ID-02` | GitHub Issue [`#23`](https://github.com/lamPatrol/lamppatrol/issues/23) | **Backlog ID:** `02`
- **Responsable:** Ronaldo Rodriguez (`@ronyrdl`) / Revisor: Todo el equipo
- **Prioridad:** `P0` | **Tags:** `P0`, `setup`, `docs` | **Sprint:** Sprint 1 (Todo)
- **Rama Oficial:** `chore/setup-discord-equipo` (tarea operativa sin cambio de código)
- **Historia / Objetivo:**  
  *Como Líder de Proyecto, quiero estructurar el servidor oficial de Discord de LampPatrol con canales temáticos y sala de voz, para centralizar la comunicación diaria, bloqueos y acuerdos de los 5 integrantes.*
- **Criterios de Aceptación:**
  1. Servidor creado con canales organizados: `#anuncios`, `#general`, `#frontend`, `#backend` y `#recursos`.
  2. Permisos verificados para lectura de anuncios, escritura en canales técnicos y acceso a sala de voz para reuniones.
  3. Los 5 integrantes (`@ronyrdl`, `@aZian10`, `@JorgeCb12`, `@Light-moonx4`, `@emmanuelarchi30-alt`) ingresan con enlace de invitación verificado.
- **Entregable en Documentación:** `documentation/done/setup/setup-id02-discord-equipo.md`

---

#### [PB-01] Configurar tablero de GitHub Projects y automatización de PRs (`#3`)
- **ID / Issue:** `PB-01` | GitHub Issue [`#3`](https://github.com/lamPatrol/lamppatrol/issues/3) | **Backlog ID:** `01`
- **Responsable:** Ronaldo Rodriguez (`@ronyrdl`) / Revisor: `@aZian10`
- **Prioridad:** `P0` | **Tags:** `P0`, `setup` | **Sprint:** Sprint 1 (In Progress)
- **Rama Oficial:** `chore/setup-github-project-automation`
- **Historia / Objetivo:**  
  *Como Líder de Proyecto, quiero configurar el tablero de GitHub Projects (LampPatrol MVP) con columnas, campos personalizados, etiquetas y flujos automáticos de PR, para visualizar el avance real de cada sprint sin actualización manual innecesaria.*
- **Criterios de Aceptación:**
  1. Tablero configurado con columnas oficiales: `Backlog`, `Todo`, `In Progress`, `In Review`, `Done`.
  2. Campos personalizados activos: `Priority` (`P0`, `P1`, `P2`), `Module` (`Setup`, `Auth`, `Ruteros`, `Inspections`, `Findings`, `Dashboard`, `Reports`, `QA`), `Sprint` (`Sprint 1`–`Sprint 4/QA`) y `Backlog ID`.
  3. Flujos integrados y GitHub Action configurados para mover automáticamente issues/PRs en apertura, revisión y cierre.
- **Entregable en Documentación:** `documentation/done/setup/setup-pb01-github-projects.md`

---

#### [ID-06] Restringir el origen de PR a `main` (`chore/github-actions`) (`#27`)
- **ID / Issue:** `ID-06` | GitHub Issue [`#27`](https://github.com/lamPatrol/lamppatrol/issues/27) | **Backlog ID:** `06`
- **Responsable:** Ronaldo Rodriguez (`@ronyrdl`) / Revisor: Otro integrante + validación `CODEOWNERS`
- **Prioridad:** `P0` | **Tags:** `P0`, `setup` | **Sprint:** Sprint 1 (In Review)
- **Rama Oficial:** `chore/github-actions`
- **Módulo de Código:** `.github/workflows/validate-branch.yml`
- **Historia / Objetivo:**  
  *Como Líder de Proyecto, quiero integrar y exigir el workflow `validate-branch.yml` en la rama protegida `main`, para garantizar que únicamente la rama `develop` del mismo repositorio pueda integrarse a producción.*
- **Criterios de Aceptación:**
  1. Rama `chore/github-actions` integrada en `develop` mediante PR formal revisado por otro integrante del equipo.
  2. Regla de protección de `main` exigiendo el check `Validate source branch`.
  3. Prueba verificada: acepta PR desde `develop` y rechaza cualquier PR abierto desde otra rama o fork.
- **Entregable en Documentación:** `documentation/done/setup/setup-id06-validate-branch-main.md`

---

#### [ID-26] Publicar la plantilla de Pull Request (`chore/pr-template`) (`#33`)
- **ID / Issue:** `ID-26` | GitHub Issue [`#33`](https://github.com/lamPatrol/lamppatrol/issues/33) | **Backlog ID:** `26`
- **Responsable:** Ronaldo Rodriguez (`@ronyrdl`) / Revisor: `@aZian10`
- **Prioridad:** `P1` | **Tags:** `P1`, `setup`, `docs` | **Sprint:** Sprint 1 (In Review)
- **Rama Oficial:** `chore/pr-template`
- **Módulo de Código:** `.github/pull_request_template.md`
- **Historia / Objetivo:**  
  *Como Líder de Proyecto, quiero publicar la plantilla oficial de Pull Request en `develop`, para estandarizar la descripción, el enlace al issue (`Closes #`), la evidencia de pruebas y el checklist de calidad en cada entrega.*
- **Criterios de Aceptación:**
  1. Rama `chore/pr-template` integrada en `develop`.
  2. Al crear un nuevo PR hacia `develop`, GitHub carga automáticamente la plantilla con secciones de descripción, `Closes #`, tipo de cambio, área afectada, pruebas, capturas y checklist.
- **Entregable en Documentación:** `documentation/done/setup/setup-id26-pr-template.md`

---

#### [ID-27] Integrar la guía de contribución (`CONTRIBUTING.md`) en `develop` (`#34`)
- **ID / Issue:** `ID-27` | GitHub Issue [`#34`](https://github.com/lamPatrol/lamppatrol/issues/34) | **Backlog ID:** `27`
- **Responsable:** Ronaldo Rodriguez (`@ronyrdl`) / Revisor: `@aZian10`
- **Prioridad:** `P1` | **Tags:** `P1`, `setup`, `docs` | **Sprint:** Sprint 1 (Todo)
- **Rama Oficial:** `docs/setup-id27-contributing`
- **Módulo de Código:** `CONTRIBUTING.md`
- **Historia / Objetivo:**  
  *Como Líder de Proyecto, quiero integrar `CONTRIBUTING.md` en `develop`, para dejar documentado el flujo oficial de ramas, convenciones de commits y reglas de revisión para los 5 colaboradores.*
- **Criterios de Aceptación:**
  1. Archivo `CONTRIBUTING.md` disponible en la raíz de `develop`.
  2. Documenta explícitamente el flujo `feat/*` $\rightarrow$ `develop` $\rightarrow$ `main`, commits convencionales, validación de CI y revisión obligatoria de `CODEOWNERS` (`@ronyrdl`).
- **Entregable en Documentación:** `documentation/done/setup/setup-id27-contributing.md`

---

#### [ID-04] Definir el backend y el modelo de datos (DER) (`#25`)
- **ID / Issue:** `ID-04` | GitHub Issue [`#25`](https://github.com/lamPatrol/lamppatrol/issues/25) | **Backlog ID:** `04`
- **Responsables:** Light-moonx4 (`@Light-moonx4`) & Jorge (`@JorgeCb12`) / Revisor: `@aZian10` y `@ronyrdl`
- **Prioridad:** `P0` | **Tags:** `P0`, `setup`, `backend` | **Sprint:** Sprint 1 (Todo)
- **Rama Oficial:** `docs/setup-id04-modelo-der`
- **Módulo de Código:** `documentation/canonical/02_modelo_datos_y_reglas_negocio.md`, diseño DER (desbloquea `#5 [PB-03]`)
- **Historia / Objetivo:**  
  *Como Desarrolladores Backend, queremos definir el Diagrama Entidad-Relación (DER) y la estructura modular del backend antes de codificar tablas, para garantizar integridad referencial entre rutas, recorridos por fecha, luminarias, inspecciones y hallazgos.*
- **Criterios de Aceptación:**
  1. El DER distingue claramente entre la entidad **Ruta** (plantilla/sector) y el **Recorrido** (ejecución asignada por fecha y rutero).
  2. Incluye todas las claves primarias (`PK`), foráneas (`FK`) y cardinalidades entre usuarios, roles, catálogos, luminarias, rutas, recorridos, inspecciones, hallazgos y fotografías.
  3. El diseño permite registrar dos revisiones sobre una luminaria dentro de un mismo recorrido manteniendo un único reporte de anomalía vinculado sin duplicación espuria.
- **Entregable en Documentación:** `documentation/done/setup/setup-id04-modelo-der.md`

---

#### [ID-05] Validar ubicaciones del inventario histórico de Barranquilla (`#26`)
- **ID / Issue:** `ID-05` | GitHub Issue [`#26`](https://github.com/lamPatrol/lamppatrol/issues/26) | **Backlog ID:** `05`
- **Responsable:** Elian David Rivera Guaca (`@aZian10`) / Revisor: `@JorgeCb12`
- **Prioridad:** `P0` | **Tags:** `P0`, `setup`, `backend`, `data` | **Sprint:** Sprint 1 (Todo)
- **Rama Oficial:** `feat/data-id05-validar-inventario-barranquilla`
- **Módulo de Código:** `scripts/`, `prisma/seeds/` o `data/` (desbloquea `#7 [PB-05]` y `#30 [ID-16]`)
- **Historia / Objetivo:**  
  *Como Responsable de Datos, quiero auditar la vigencia, sistema de coordenadas y distribución en ambos lados de la vía del inventario estadístico histórico de luminarias de Barranquilla, para asegurar que el mapa y los catálogos operen con coordenadas limpias y confiables.*
- **Criterios de Aceptación:**
  1. Se identifica y documenta el sistema de coordenadas (WGS84 lat/lng o conversión aplicada) del Excel histórico de Barranquilla.
  2. Se contrastan geográficamente puntos situados a ambos lados de una vía real de prueba.
  3. Se separan explícitamente registros con posiciones dudosas, coordenadas fuera de rango o códigos ausentes en un reporte/cuarentena antes de poblar PostgreSQL.
- **Entregable en Documentación:** `documentation/done/auth/data-id05-inventario-barranquilla.md`

---

#### [PB-03] Inicializar proyecto Next.js + PostgreSQL, esquema de BD y despliegue base (`#5`)
- **ID / Issue:** `PB-03` | GitHub Issue [`#5`](https://github.com/lamPatrol/lamppatrol/issues/5) | **Backlog ID:** `07` | **Depende de:** `#25 [ID-04]`
- **Responsable:** Elian David Rivera Guaca (`@aZian10`) / Revisor: `@ronyrdl`
- **Prioridad:** `P0` | **Tags:** `P0`, `setup`, `backend`, `frontend` | **Sprint:** Sprint 1 (Todo)
- **Rama Oficial:** `feat/setup-pb03-nextjs-postgres-init`
- **Módulo de Código:** `package.json`, `src/`, `prisma/` (o ORM elegido), `.env.example` (desbloquea `#28 [ID-08]`)
- **Historia / Objetivo:**  
  *Como Arquitecto Base, quiero inicializar la aplicación Next.js con TypeScript, conectar PostgreSQL mediante ORM y migraciones basadas en el DER, y dejar configurado el despliegue base, para desbloquear al resto del equipo en frontend y backend.*
- **Criterios de Aceptación:**
  1. Proyecto Next.js (App Router + TypeScript + Tailwind CSS + ESLint) inicializado y compilando sin errores (`npm run build`).
  2. Conexión verificada a PostgreSQL mediante ORM/migraciones con todas las tablas núcleo del DER: `users`, `roles`, `catalogs` (sectores, zonas, barrios, tipos, categorías, estados), `luminarias`, `routes`, `route_assignments` (recorridos), `inspections`, `findings`, `finding_followups`, `photos`.
  3. Archivo `.env.example` documentado y entorno de despliegue base operativo con endpoint de salud (`/api/health`).
- **Entregable en Documentación:** `documentation/done/setup/setup-pb03-nextjs-postgres.md`

---

#### [ID-08] Automatizar validaciones de código (ESLint, tipos, build y CODEOWNERS) (`#28`)
- **ID / Issue:** `ID-08` | GitHub Issue [`#28`](https://github.com/lamPatrol/lamppatrol/issues/28) | **Backlog ID:** `08` | **Depende de:** `#5 [PB-03]`
- **Responsable:** Ronaldo Rodriguez (`@ronyrdl`) / Revisor: `@aZian10`
- **Prioridad:** `P0` | **Tags:** `P0`, `setup` | **Sprint:** Sprint 1 (Backlog)
- **Rama Oficial:** `chore/setup-id08-ci-lint-typecheck-build`
- **Módulo de Código:** `.github/workflows/ci.yml`, `.github/CODEOWNERS`
- **Historia / Objetivo:**  
  *Como Líder de Proyecto, quiero configurar un pipeline de Integración Continua en GitHub Actions que valide ESLint, verificación de tipos TypeScript y build de Next.js en cada Pull Request, para impedir que código roto llegue a `develop` o `main`.*
- **Criterios de Aceptación:**
  1. Workflow CI ejecutado automáticamente en todo PR hacia `develop` y `main` corriendo `npm ci`, `npm run lint`, `npx tsc --noEmit` y `npm run build`.
  2. Todo PR con errores de lint, tipos o build queda bloqueado para merge.
  3. Cambios en `.github/`, configuración base y archivos críticos exigen revisión aprobada de `CODEOWNERS` (`@ronyrdl`).
- **Entregable en Documentación:** `documentation/done/setup/setup-id08-ci-validaciones.md`

---

#### [PB-05] API de catálogos base y datos semilla (`seed`) en PostgreSQL (`#7`)
- **ID / Issue:** `PB-05` | GitHub Issue [`#7`](https://github.com/lamPatrol/lamppatrol/issues/7) | **Backlog ID:** `09` | **Depende de:** `#5 [PB-03]`, `#26 [ID-05]`
- **Responsable:** Elian David Rivera Guaca (`@aZian10`) / Revisor: `@JorgeCb12`
- **Prioridad:** `P0` | **Tags:** `P0`, `backend`, `data` | **Sprint:** Sprint 1 (Backlog)
- **Rama Oficial:** `feat/data-pb05-catalogos-seed`
- **Módulo de Código:** `prisma/seed.*`, `src/app/api/catalogs/`
- **Historia / Objetivo:**  
  *Como Desarrollador Backend, quiero poblar PostgreSQL con los catálogos maestros e inventario validado de Barranquilla y exponer sus endpoints de consulta, para que los formularios de ruteros, inspecciones y hallazgos consuman datos consistentes.*
- **Criterios de Aceptación:**
  1. Script `seed` idempotente que carga sectores, zonas, barrios, luminarias validadas de Barranquilla, tipos de inspección, categorías de hallazgo y los 4 estados canónicos (`pendiente`, `en seguimiento`, `atendido`, `cerrado`).
  2. Endpoints `GET /api/catalogs` (o rutas por catálogo) devolviendo listas ordenadas y filtrables (ej. barrios por sector/zona).
  3. Cero duplicación al ejecutar el `seed` múltiples veces.
- **Entregable en Documentación:** `documentation/done/auth/data-pb05-catalogos-seed.md`

---

#### [PB-15] QA End-to-End, triaje de errores P0 y despliegue a producción (`#17`)
- **ID / Issue:** `PB-15` | GitHub Issue [`#17`](https://github.com/lamPatrol/lamppatrol/issues/17) | **Backlog ID:** `28` | **Depende de:** Cierre de funcionalidades P0 de Sprints 1–3
- **Responsable:** Ronaldo Rodriguez (`@ronyrdl`) / Revisor: Todo el equipo LampPatrol
- **Prioridad:** `P0` | **Tags:** `P0`, `setup`, `qa` | **Sprint:** Sprint 4 / QA (Meta: antes del 10 de Enero de 2027)
- **Rama Oficial:** `chore/qa-pb15-e2e-release`
- **Módulo de Código:** `tests/e2e/`, `documentation/qa/`, flujo `develop` $\rightarrow$ `main`
- **Historia / Objetivo:**  
  *Como Líder de Proyecto y QA Lead, quiero coordinar las pruebas End-to-End de todos los flujos críticos, resolver los defectos P0 detectados y validar el despliegue productivo antes del 10 de Enero de 2027, para entregar un MVP estable y listo para operar en campo.*
- **Criterios de Aceptación:**
  1. Matriz de pruebas E2E ejecutada en verde cubriendo: login/RBAC, CRUD ruteros, programación/asignación de recorrido, mapa ambos lados de la vía, inspección con/sin hallazgo + foto, regla de cierre 10/10, workflow de hallazgos (`pendiente` $\rightarrow$ `cerrado`), historial por luminaria, dashboard y exportación.
  2. Cero bugs abiertos con severidad `P0`.
  3. Merge aprobado de `develop` hacia `main` pasando todos los checks de CI y verificación smoke en producción antes del **10 de Enero de 2027**.
- **Entregable en Documentación:** `documentation/done/qa/qa-pb15-e2e-release.md`

---

### 🔐 SQUAD 2: Autenticación, Ruteros & Analítica Backend
**Líder:** Elian David Rivera Guaca (`@aZian10`)  
**Par Técnico:** Light-moonx4 (`@Light-moonx4`)

---

#### [PB-04] Autenticación y control de acceso basado en roles (RBAC Backend) (`#6`)
- **ID / Issue:** `PB-04` | GitHub Issue [`#6`](https://github.com/lamPatrol/lamppatrol/issues/6) | **Backlog ID:** `10` | **Depende de:** `#5 [PB-03]`
- **Responsable:** Elian David Rivera Guaca (`@aZian10`) / Revisor: `@ronyrdl`
- **Prioridad:** `P0` | **Tags:** `P0`, `backend`, `auth` | **Sprint:** Sprint 1 (Backlog)
- **Rama Oficial:** `feat/auth-pb04-rbac-backend`
- **Módulo de Código:** `src/app/api/auth/`, `src/lib/auth/`, `src/middleware.ts`
- **Historia de Usuario:**  
  *Como Administrador y Rutero, quiero autenticarme de forma segura con control de sesión y permisos por rol en el backend, para proteger los endpoints administrativos y restringir cada vista a las acciones autorizadas.*
- **Criterios de Aceptación:**
  1. Endpoints operativos para `login`, `logout` y obtención de sesión/usuario actual (`/api/auth/me`) con hashing seguro de contraseñas (`bcrypt`/`argon2`) y cookies HTTP-only o JWT firmado.
  2. Middleware/guardia RBAC que valida roles (`ADMIN` / `RUTERO`) en rutas API y rechaza accesos no autenticados (`401`) o sin permisos (`403`).
  3. Un rutero autenticado solo puede operar sobre sus recorridos asignados y no puede acceder a CRUD administrativo de usuarios o asignación global.
- **Entregable en Documentación:** `documentation/done/auth/auth-pb04-rbac-backend.md`

---

#### [ID-12] Gestionar cuentas de ruteros (CRUD Admin) (`#29`)
- **ID / Issue:** `ID-12` | GitHub Issue [`#29`](https://github.com/lamPatrol/lamppatrol/issues/29) | **Backlog ID:** `12` | **Depende de:** `#6 [PB-04]`, `#18 [FE-01]`
- **Responsable:** Elian David Rivera Guaca (`@aZian10`) / Revisor: `@emmanuelarchi30-alt`
- **Prioridad:** `P0` | **Tags:** `P0`, `backend`, `frontend`, `auth` | **Sprint:** Sprint 2 (Backlog)
- **Rama Oficial:** `feat/auth-id12-crud-ruteros`
- **Módulo de Código:** `src/app/api/users/ruteros/`, `src/app/(admin)/ruteros-gestion/`
- **Historia de Usuario:**  
  *Como Administrador, quiero crear, consultar, editar y desactivar/eliminar cuentas de ruteros desde la vista `Gestión de ruteros`, para mantener actualizado el personal de campo y reflejar cambios de inmediato al asignar rutas.*
- **Criterios de Aceptación:**
  1. API CRUD (`/api/users/ruteros`) protegida exclusivamente para rol Administrador con validación de unicidad de correo/documento y cambio seguro de estado/contraseña.
  2. Vista administrativa `Gestión de ruteros` permitiendo crear, listar, editar y desactivar/eliminar ruteros con retroalimentación inmediata.
  3. Cualquier alta, edición o desactivación de rutero se refleja instantáneamente en el selector de responsable de `#8 [PB-06]` y `#19 [FE-02]`.
- **Entregable en Documentación:** `documentation/done/auth/auth-id12-crud-ruteros.md`

---

#### [PB-06] API de programación, creación y asignación de recorridos (Ruteros) (`#8`)
- **ID / Issue:** `PB-06` | GitHub Issue [`#8`](https://github.com/lamPatrol/lamppatrol/issues/8) | **Backlog ID:** `13` | **Depende de:** `#5 [PB-03]`, `#7 [PB-05]`, `#6 [PB-04]`
- **Responsable:** Light-moonx4 (`@Light-moonx4`) / Revisor: `@aZian10`
- **Prioridad:** `P0` | **Tags:** `P0`, `backend`, `ruteros` | **Sprint:** Sprint 1 (Todo)
- **Rama Oficial:** `feat/ruteros-pb06-creacion-asignacion-api`
- **Módulo de Código:** `src/app/api/routes/`, `src/app/api/assignments/`
- **Historia de Usuario:**  
  *Como Administrador / Coordinador, quiero disponer de endpoints para crear rutas, programar recorridos por fecha y asignarlos a un rutero con su lista de luminarias y sector, para organizar la cobertura diaria del alumbrado público.*
- **Criterios de Aceptación:**
  1. Endpoints `POST /api/routes` y `POST /api/ruteros` (o `/api/assignments`) validando sector existente, fecha programada, lista no vacía de luminarias válidas y rutero activo asignado.
  2. Soporte de consulta y filtrado básico de recorridos creados con conteo total de luminarias asignadas.
  3. Validación estricta de permisos de Administrador y respuestas HTTP estandarizadas (`201`, `400`, `403`, `404`).
- **Entregable en Documentación:** `documentation/done/ruteros/ruteros-pb06-creacion-asignacion.md`

---

#### [PB-07] API de estado de ejecución e historial de recorridos por rutero (`#9`)
- **ID / Issue:** `PB-07` | GitHub Issue [`#9`](https://github.com/lamPatrol/lamppatrol/issues/9) | **Backlog ID:** `15, 22` | **Depende de:** `#8 [PB-06]`
- **Responsable:** Light-moonx4 (`@Light-moonx4`) / Revisor: `@JorgeCb12`
- **Prioridad:** `P0` | **Tags:** `P0`, `backend`, `ruteros` | **Sprint:** Sprint 2 (Backlog)
- **Rama Oficial:** `feat/ruteros-pb07-estado-historial-api`
- **Módulo de Código:** `src/app/api/ruteros/`
- **Historia de Usuario:**  
  *Como Rutero y Administrador, quiero consultar los recorridos asignados, actualizar su progreso de ejecución (`pendiente` $\rightarrow$ `en proceso` $\rightarrow$ `completado`) y revisar su historial, para llevar control operativo en tiempo real.*
- **Criterios de Aceptación:**
  1. Endpoint para que el rutero autenticado obtenga sus recorridos asignados con progreso (`luminarias_revisadas / luminarias_totales`).
  2. Endpoint de actualización de estado de ejecución respetando transiciones válidas (`pendiente` $\rightarrow$ `en proceso` $\rightarrow$ `completado`) e integrando la regla 10/10 en el cierre (`#31 [ID-20]`).
  3. Consulta de historial de recorridos con marcas temporales de inicio y finalización.
- **Entregable en Documentación:** `documentation/done/ruteros/ruteros-pb07-estado-historial.md`

---

#### [ID-22] Buscar recorridos por rutero (pendientes, en proceso y completados) (`#32`)
- **ID / Issue:** `ID-22` | GitHub Issue [`#32`](https://github.com/lamPatrol/lamppatrol/issues/32) | **Backlog ID:** `22` | **Depende de:** `#9 [PB-07]`, `#31 [ID-20]`
- **Responsable:** Light-moonx4 (`@Light-moonx4`) / Revisor: `@emmanuelarchi30-alt`
- **Prioridad:** `P0` | **Tags:** `P0`, `backend`, `frontend`, `ruteros` | **Sprint:** Sprint 2 (Backlog)
- **Rama Oficial:** `feat/ruteros-id22-seguimiento-por-rutero`
- **Módulo de Código:** `src/app/api/ruteros/tracking/`, `src/app/(admin)/seguimiento-ruteros/`
- **Historia de Usuario:**  
  *Como Administrador, quiero filtrar y visualizar en `Seguimiento de ruteros` todos los recorridos de un rutero específico agrupados en pendientes, en proceso y completados, para auditar la carga y cumplimiento individual.*
- **Criterios de Aceptación:**
  1. Endpoint con filtro por `ruteroId` o búsqueda por nombre que retorna los recorridos agrupados en `pendientes`, `en proceso` y `completados`.
  2. Vista administrativa `Seguimiento de ruteros` que muestra únicamente los recorridos del rutero seleccionado separados claramente en los 3 estados.
  3. Cada tarjeta/fila refleja fecha programada, sector y porcentaje de avance de luminarias.
- **Entregable en Documentación:** `documentation/done/ruteros/ruteros-id22-buscar-por-rutero.md`

---

#### [PB-12] API de agregación para el dashboard resumen administrativo (`#14`)
- **ID / Issue:** `PB-12` | GitHub Issue [`#14`](https://github.com/lamPatrol/lamppatrol/issues/14) | **Backlog ID:** `23` | **Depende de:** `#9 [PB-07]`, `#10 [PB-08]`, `#12 [PB-10]`
- **Responsable:** Light-moonx4 (`@Light-moonx4`) / Revisor: `@aZian10`
- **Prioridad:** `P1` | **Tags:** `P1`, `backend`, `dashboard` | **Sprint:** Sprint 3 (Backlog)
- **Rama Oficial:** `feat/dashboard-pb12-agregacion-api`
- **Módulo de Código:** `src/app/api/dashboard/summary/`
- **Historia de Usuario:**  
  *Como Administrador, quiero un endpoint de agregación que consolide conteos de recorridos, inspecciones y hallazgos por estado, filtrables por período, sector y responsable, para alimentar las tarjetas y tablas del dashboard principal.*
- **Criterios de Aceptación:**
  1. Endpoint `GET /api/dashboard/summary` aceptando parámetros opcionales: `from`, `to` (período), `sectorId` y `assigneeId`.
  2. Retorna totales exactos de recorridos por estado, inspecciones realizadas (con/sin anomalía) y hallazgos agrupados en `pendiente`, `en seguimiento`, `atendido` y `cerrado`.
  3. Consultas SQL optimizadas con índices sin degradar el tiempo de respuesta (< 500 ms con seed completo).
- **Entregable en Documentación:** `documentation/done/dashboard/dashboard-pb12-summary-api.md`

---

#### [PB-13] API de exportación consolidada de reportes (`Excel/CSV` o `PDF`) (`#15`)
- **ID / Issue:** `PB-13` | GitHub Issue [`#15`](https://github.com/lamPatrol/lamppatrol/issues/15) | **Backlog ID:** `24` | **Depende de:** `#14 [PB-12]`
- **Responsable:** Elian David Rivera Guaca (`@aZian10`) / Revisor: `@ronyrdl`
- **Prioridad:** `P1` | **Tags:** `P1`, `backend`, `reports` | **Sprint:** Sprint 3 (Backlog)
- **Rama Oficial:** `feat/reports-pb13-exportacion-consolidada`
- **Módulo de Código:** `src/app/api/reports/export/`
- **Historia de Usuario:**  
  *Como Administrador, quiero exportar los recorridos, inspecciones y hallazgos filtrados en un formato priorizado (`Excel/CSV` o `PDF`), para entregar reportes operativos formales fuera de la plataforma.*
- **Criterios de Aceptación:**
  1. Endpoint `GET /api/reports/export` aplicando los mismos filtros de período, sector y responsable del dashboard.
  2. Genera archivo descargable válido con cabeceras HTTP `Content-Type` y `Content-Disposition` correctas y codificación UTF-8 limpia (tildes y eñes preservadas).
  3. Manejo controlado cuando no existen registros para los filtros seleccionados.
- **Entregable en Documentación:** `documentation/done/reports/reports-pb13-export-api.md`

---

#### [PB-14] API de indicadores básicos KPI (Stretch) (`#16`)
- **ID / Issue:** `PB-14` | GitHub Issue [`#16`](https://github.com/lamPatrol/lamppatrol/issues/16) | **Backlog ID:** `32` | **Depende de:** `#14 [PB-12]`
- **Responsable:** Light-moonx4 (`@Light-moonx4`) / Revisor: `@aZian10`
- **Prioridad:** `P2` | **Tags:** `P2`, `backend`, `por-validar`, `reports` | **Sprint:** Sprint 3 (Backlog)
- **Rama Oficial:** `feat/reports-pb14-kpis-stretch`
- **Módulo de Código:** `src/app/api/reports/kpis/`
- **Historia de Usuario:**  
  *Como Administrador, quiero consultar indicadores KPI de cumplimiento de rutas, cobertura de inspección y tasa de cierre de hallazgos, para evaluar el desempeño operativo de la red de alumbrado.*
- **Criterios de Aceptación:**
  1. Fórmulas explícitas y determinísticas (evitando división por cero):
     - $\text{Cumplimiento de Rutas (\%)} = \frac{\text{Recorridos Completados}}{\text{Recorridos Programados}} \times 100$
     - $\text{Cobertura de Inspección (\%)} = \frac{\text{Luminarias Inspeccionadas Únicas}}{\text{Total Luminarias Activas/Asignadas}} \times 100$
     - $\text{Tasa de Cierre de Hallazgos (\%)} = \frac{\text{Hallazgos Cerrados}}{\text{Total Hallazgos Registrados}} \times 100$
  2. Endpoint filtrable por período y sector, con alcance `por-validar` según avance P0/P1.
- **Entregable en Documentación:** `documentation/done/reports/reports-pb14-kpis-api.md`

---

### 🔦 SQUAD 3: Inspecciones en Campo, Hallazgos & Reglas Operativas
**Líder:** Jorge (`@JorgeCb12`)  
**Par Técnico:** Light-moonx4 (`@Light-moonx4`) / Emmanuel Archibold (`@emmanuelarchi30-alt`)

---

#### [PB-08] API de inspecciones en campo y carga de evidencia fotográfica (`#10`)
- **ID / Issue:** `PB-08` | GitHub Issue [`#10`](https://github.com/lamPatrol/lamppatrol/issues/10) | **Backlog ID:** `17` | **Depende de:** `#5 [PB-03]`, `#9 [PB-07]`
- **Responsable:** Jorge (`@JorgeCb12`) / Revisor: `@aZian10`
- **Prioridad:** `P0` | **Tags:** `P0`, `backend`, `inspections` | **Sprint:** Sprint 2 (Backlog)
- **Rama Oficial:** `feat/inspections-pb08-api-inspecciones-fotos`
- **Módulo de Código:** `src/app/api/inspections/`, `src/app/api/uploads/`
- **Historia de Usuario:**  
  *Como Rutero en campo, quiero registrar inspecciones asociadas a una luminaria y recorrido con observaciones, fotografía (persistiendo su URL en PostgreSQL), geolocalización opcional y cierre sin hallazgos, para documentar cada visita de forma confiable.*
- **Criterios de Aceptación:**
  1. Endpoint `POST /api/inspections` que valida luminaria, sector, fecha, rutero autenticado, recorrido activo, observaciones y coordenadas opcionales (`lat`, `lng`).
  2. Carga de fotografía con validación de tipo/tamaño y persistencia de la URL resultante en PostgreSQL.
  3. Soporte explícito para cerrar la inspección con salida `Sin anomalías` sin requerir la creación de un hallazgo.
- **Entregable en Documentación:** `documentation/done/inspections/inspections-pb08-api-fotos.md`

---

#### [ID-20] Finalizar recorrido desde el mapa (regla 10/10) (`#31`)
- **ID / Issue:** `ID-20` | GitHub Issue [`#31`](https://github.com/lamPatrol/lamppatrol/issues/31) | **Backlog ID:** `20` | **Depende de:** `#9 [PB-07]`, `#10 [PB-08]`, `#20 [FE-03]`
- **Responsable:** Jorge (`@JorgeCb12`) / Revisor: `@Light-moonx4` y `@emmanuelarchi30-alt`
- **Prioridad:** `P0` | **Tags:** `P0`, `backend`, `frontend`, `ruteros`, `inspections` | **Sprint:** Sprint 2 (Backlog)
- **Rama Oficial:** `feat/ruteros-id20-regla-cierre-10-10`
- **Módulo de Código:** `src/app/api/ruteros/[id]/complete/`, componente de cierre en mapa
- **Historia de Usuario:**  
  *Como Rutero en campo, quiero que el sistema valide que todas las luminarias asignadas al recorrido tengan revisión registrada antes de permitir finalizarlo desde el mapa, para garantizar cobertura del 100% sin recorridos incompletos.*
- **Criterios de Aceptación:**
  1. Si el recorrido tiene **9 de 10** luminarias revisadas (o cualquier porcentaje < 100%), tanto el endpoint como la UI **bloquean el cierre** indicando cuántas luminarias faltan.
  2. Con **10 de 10** luminarias revisadas se permite finalizar el recorrido **aunque existan anomalías reportadas**.
  3. Al completar el cierre, el recorrido pasa a estado `completado` y el rutero queda habilitado para iniciar otro recorrido asignado.
- **Entregable en Documentación:** `documentation/done/ruteros/ruteros-id20-cierre-10-10.md`

---

#### [PB-09] API de registro y asignación de hallazgos (`#11`)
- **ID / Issue:** `PB-09` | GitHub Issue [`#11`](https://github.com/lamPatrol/lamppatrol/issues/11) | **Backlog ID:** `18, 30` | **Depende de:** `#10 [PB-08]`
- **Responsable:** Jorge (`@JorgeCb12`) / Revisor: `@ronyrdl`
- **Prioridad:** `P0` | **Tags:** `P0`, `backend`, `findings` | **Sprint:** Sprint 2 (Backlog)
- **Rama Oficial:** `feat/findings-pb09-registro-asignacion-api`
- **Módulo de Código:** `src/app/api/findings/`
- **Historia de Usuario:**  
  *Como Rutero y Administrador, quiero registrar hallazgos vinculados a una inspección con tipo de anomalía, ubicación y descripción, y asignar un responsable de seguimiento, para gestionar la reparación oportuna del alumbrado.*
- **Criterios de Aceptación:**
  1. Endpoint `POST /api/findings` exigiendo vínculo con `inspectionId`, categoría válida del catálogo, ubicación y descripción.
  2. Inicialización automática del hallazgo en estado `pendiente` y registro de bitácora inicial.
  3. Endpoint para asignar o reasignar responsable de seguimiento (`PATCH /api/findings/[id]/assign`) restringido a usuarios autorizados.
- **Entregable en Documentación:** `documentation/done/findings/findings-pb09-registro-asignacion.md`

---

#### [PB-10] API de seguimiento de hallazgos y flujo de estados (`#12`)
- **ID / Issue:** `PB-10` | GitHub Issue [`#12`](https://github.com/lamPatrol/lamppatrol/issues/12) | **Backlog ID:** `30` | **Depende de:** `#11 [PB-09]`
- **Responsable:** Jorge (`@JorgeCb12`) / Revisor: `@aZian10`
- **Prioridad:** `P0` | **Tags:** `P0`, `backend`, `por-validar`, `findings` | **Sprint:** Sprint 2 (Backlog)
- **Rama Oficial:** `feat/findings-pb10-workflow-estados`
- **Módulo de Código:** `src/app/api/findings/[id]/followups/`
- **Historia de Usuario:**  
  *Como Administrador o Responsable de Mantenimiento, quiero registrar acciones de seguimiento, adjuntar fotografías de evidencia y avanzar el estado del hallazgo de forma controlada (`pendiente` $\rightarrow$ `en seguimiento` $\rightarrow$ `atendido` $\rightarrow$ `cerrado`), para mantener una línea de auditoría completa.*
- **Criterios de Aceptación:**
  1. Máquina de estados estricta: `pendiente` $\rightarrow$ `en seguimiento` $\rightarrow$ `atendido` $\rightarrow$ `cerrado` (rechaza transiciones inválidas con HTTP `400`/`422`).
  2. Cada acción de seguimiento registra nota descriptiva, URLs de fotos de evidencia opcionales, `authorId` y `timestamp` inmutable.
  3. Endpoint `GET /api/findings/[id]` devuelve el detalle del hallazgo junto con su línea de tiempo cronológica completa.
- **Entregable en Documentación:** `documentation/done/findings/findings-pb10-workflow-estados.md`

---

#### [PB-11] API de historial cronológico de inspecciones por luminaria (`#13`)
- **ID / Issue:** `PB-11` | GitHub Issue [`#13`](https://github.com/lamPatrol/lamppatrol/issues/13) | **Backlog ID:** `31` | **Depende de:** `#10 [PB-08]`, `#11 [PB-09]`
- **Responsable:** Jorge (`@JorgeCb12`) / Revisor: `@Light-moonx4`
- **Prioridad:** `P1` | **Tags:** `P1`, `backend`, `por-validar`, `inspections` | **Sprint:** Sprint 3 (Backlog)
- **Rama Oficial:** `feat/inspections-pb11-historial-luminaria`
- **Módulo de Código:** `src/app/api/lighting-points/[id]/history/`
- **Historia de Usuario:**  
  *Como Administrador, quiero consultar el historial cronológico de inspecciones y hallazgos vinculados de una luminaria específica, para detectar fallas recurrentes por punto de iluminación.*
- **Criterios de Aceptación:**
  1. Endpoint `GET /api/lighting-points/[id]/history` retornando datos base de la luminaria (código, sector, barrio, coordenadas, lado de vía) y su historial ordenado descendentemente por fecha.
  2. Cada elemento del historial incluye datos de la inspección, rutero, fotos y hallazgo asociado (con su estado actual) si existió.
- **Entregable en Documentación:** `documentation/done/inspections/inspections-pb11-historial-luminaria.md`

---

### 🎨 SQUAD 4: UI/UX, Diseño Figma & Frontend Next.js
**Líder:** Emmanuel de Jesús Archibold Montaño (`@emmanuelarchi30-alt`)  
**Par Técnico:** Elian David Rivera Guaca (`@aZian10`)

---

#### [PB-02] Investigación UI/UX y referencias visuales de campo (`#4`)
- **ID / Issue:** `PB-02` | GitHub Issue [`#4`](https://github.com/lamPatrol/lamppatrol/issues/4) | **Backlog ID:** `29`
- **Responsable:** Emmanuel de Jesús Archibold Montaño (`@emmanuelarchi30-alt`) / Revisor: `@aZian10`
- **Prioridad:** `P0` | **Tags:** `P0`, `frontend`, `design`, `por-validar` | **Sprint:** Sprint 1 (In Progress)
- **Rama Oficial:** `docs/design-pb02-referencias-ui-ux`
- **Módulo de Código:** `documentation/propuestas/` o enlace en repositorio/Figma (desbloquea `#24 [ID-03]`)
- **Historia de Usuario:**  
  *Como Diseñador UI/UX, quiero recopilar referencias visuales y patrones de usabilidad de plataformas de inspección en campo, para fundamentar la ergonomía móvil y administrativa de LampPatrol antes de prototipar en Figma.*
- **Criterios de Aceptación:**
  1. Colección de capturas y enlaces de plataformas comparables cubriendo: listas de rutas, formularios de inspección en campo, líneas de tiempo de hallazgos y dashboards.
  2. Síntesis escrita de qué patrones adopta LampPatrol y por qué (optimización móvil en calle, contraste nocturno/exterior, acciones rápidas).
- **Entregable en Documentación:** `documentation/done/setup/design-pb02-referencias-ux.md`

---

#### [ID-03] Diseñar las 11 pantallas del MVP en Figma (`#24`)
- **ID / Issue:** `ID-03` | GitHub Issue [`#24`](https://github.com/lamPatrol/lamppatrol/issues/24) | **Backlog ID:** `03` | **Depende de:** `#4 [PB-02]`
- **Responsables:** Elian David Rivera Guaca (`@aZian10`) & Emmanuel de Jesús Archibold Montaño (`@emmanuelarchi30-alt`) / Revisor: `@ronyrdl`
- **Prioridad:** `P0` | **Tags:** `P0`, `frontend`, `design` | **Sprint:** Sprint 1 (Todo)
- **Rama Oficial:** `docs/design-id03-figma-11-pantallas`
- **Módulo de Código:** `documentation/canonical/03_arquitectura_frontend_y_pantallas_mvp.md` + enlace editable Figma
- **Historia de Usuario:**  
  *Como Equipo de Producto y Frontend, queremos diseñar las 11 pantallas del MVP en Figma siguiendo el mapa de navegación y guía funcional, para validar flujos y componentes antes de implementarlos en Next.js.*
- **Criterios de Aceptación:**
  1. Prototipo editable en Figma con exactamente **11 pantallas**: 1 login común, 4 vistas del rutero y 6 vistas del administrador.
  2. El flujo de detalle de luminaria distingue explícitamente ambas salidas: `Sin anomalías` y `Reportar anomalía`.
  3. Enlace editable compartido con todo el equipo y referenciado en la documentación canónica.
- **Entregable en Documentación:** `documentation/done/setup/design-id03-figma-11-pantallas.md`

---

#### [FE-01] Shell de aplicación Next.js, inicio de sesión y navegación por roles (`#18`)
- **ID / Issue:** `FE-01` | GitHub Issue [`#18`](https://github.com/lamPatrol/lamppatrol/issues/18) | **Backlog ID:** `11` | **Depende de:** `#5 [PB-03]`, `#6 [PB-04]`, `#24 [ID-03]`
- **Responsable:** Emmanuel de Jesús Archibold Montaño (`@emmanuelarchi30-alt`) / Revisor: `@aZian10`
- **Prioridad:** `P0` | **Tags:** `P0`, `frontend`, `auth` | **Sprint:** Sprint 1 (Backlog)
- **Rama Oficial:** `feat/frontend-fe01-app-shell-login`
- **Módulo de Código:** `src/app/login/`, `src/components/layout/`, guards de rutas por rol
- **Historia de Usuario:**  
  *Como Usuario de LampPatrol, quiero contar con una pantalla de login responsiva, protección de rutas y navegación adaptada a mi rol (`Administrador` o `Rutero`), para acceder rápidamente a mis herramientas desde móvil o escritorio.*
- **Criterios de Aceptación:**
  1. Pantalla de inicio de sesión conectada a `#6 [PB-04]` con manejo claro de errores, estado de carga y cierre de sesión.
  2. App Shell responsivo (mobile-friendly para campo y sidebar/topbar administrativo en escritorio).
  3. Protección de rutas en cliente y servidor redirigiendo usuarios no autenticados a `/login` y bloqueando vistas fuera de su rol.
- **Entregable en Documentación:** `documentation/done/auth/frontend-fe01-app-shell-login.md`

---

#### [FE-02] Interfaz de Ruteros (Crear, Asignar y Mis Recorridos) (`#19`)
- **ID / Issue:** `FE-02` | GitHub Issue [`#19`](https://github.com/lamPatrol/lamppatrol/issues/19) | **Backlog ID:** `14` | **Depende de:** `#8 [PB-06]`, `#9 [PB-07]`, `#18 [FE-01]`
- **Responsable:** Emmanuel de Jesús Archibold Montaño (`@emmanuelarchi30-alt`) / Revisor: `@Light-moonx4`
- **Prioridad:** `P0` | **Tags:** `P0`, `frontend`, `ruteros` | **Sprint:** Sprint 2 (Backlog)
- **Rama Oficial:** `feat/frontend-fe02-ruteros-ui`
- **Módulo de Código:** `src/app/(admin)/ruteros/`, `src/app/(rutero)/mis-recorridos/`
- **Historia de Usuario:**  
  *Como Coordinador y Rutero, quiero interfaces dedicadas para construir/asignar rutas (Admin) y consultar mis recorridos asignados con el avance de cada punto (Rutero), para ejecutar el trabajo diario sin fricción.*
- **Criterios de Aceptación:**
  1. Vista administrativa para crear/programar recorrido eligiendo sector, fecha, luminarias y rutero responsable.
  2. Vista móvil `Mis Recorridos` mostrando rutas asignadas al rutero, estado (`pendiente`, `en proceso`, `completado`) y contador de progreso por luminaria.
  3. Transición directa hacia el mapa de inspección (`#30 [ID-16]`).
- **Entregable en Documentación:** `documentation/done/ruteros/frontend-fe02-ruteros-ui.md`

---

#### [ID-16] Inspeccionar luminarias desde el mapa (ambos lados de la vía) (`#30`)
- **ID / Issue:** `ID-16` | GitHub Issue [`#30`](https://github.com/lamPatrol/lamppatrol/issues/30) | **Backlog ID:** `16` | **Depende de:** `#26 [ID-05]`, `#19 [FE-02]`, `#9 [PB-07]`
- **Responsable:** Emmanuel de Jesús Archibold Montaño (`@emmanuelarchi30-alt`) / Revisor: `@JorgeCb12`
- **Prioridad:** `P0` | **Tags:** `P0`, `frontend`, `inspections` | **Sprint:** Sprint 2 (Backlog)
- **Rama Oficial:** `feat/frontend-id16-mapa-luminarias`
- **Módulo de Código:** `src/components/map/`, `src/app/(rutero)/recorridos/[id]/mapa/`
- **Historia de Usuario:**  
  *Como Rutero en campo, quiero un mapa interactivo que muestre las luminarias asignadas a ambos lados de la vía y me permita abrir su ficha técnica al tocarlas sin registrar una visita automática, para ubicar cada punto exacto antes de inspeccionar.*
- **Criterios de Aceptación:**
  1. El mapa renderiza con precisión las luminarias del recorrido en **ambos lados de la vía**, diferenciando visualmente pendientes vs. ya revisadas.
  2. Tocar un marcador abre la ficha de detalle con código, ubicación y acciones disponibles **sin contabilizar visita ni crear inspección automáticamente**.
  3. Desde la ficha el rutero puede iniciar la inspección (`#20 [FE-03]`) eligiendo `Sin anomalías` o `Reportar anomalía`.
- **Entregable en Documentación:** `documentation/done/inspections/frontend-id16-mapa-luminarias.md`

---

#### [FE-03] Formulario de inspección en campo y carga de fotografías UI (`#20`)
- **ID / Issue:** `FE-03` | GitHub Issue [`#20`](https://github.com/lamPatrol/lamppatrol/issues/20) | **Backlog ID:** `19` | **Depende de:** `#10 [PB-08]`, `#30 [ID-16]`
- **Responsable:** Emmanuel de Jesús Archibold Montaño (`@emmanuelarchi30-alt`) / Revisor: `@JorgeCb12`
- **Prioridad:** `P0` | **Tags:** `P0`, `frontend`, `inspections` | **Sprint:** Sprint 2 (Backlog)
- **Rama Oficial:** `feat/frontend-fe03-inspeccion-fotos-ui`
- **Módulo de Código:** `src/components/inspections/`
- **Historia de Usuario:**  
  *Como Rutero en campo, quiero un formulario móvil ágil para registrar observaciones, capturar o subir fotografías, adjuntar geolocalización opcional y marcar la visita sin hallazgos o reportando anomalía, para completar cada punto en segundos.*
- **Criterios de Aceptación:**
  1. Formulario móvil-friendly con luminaria y sector prellenados, campo de observaciones, selector/cámara de fotografía con previsualización y botón de geolocalización opcional.
  2. Toggle/salida clara entre `Sin anomalías` y `Reportar anomalía` (desplegando tipo y descripción de hallazgo si aplica).
  3. Envío conectado a `#10 [PB-08]` actualizando inmediatamente el progreso del recorrido y el estado del marcador en mapa (`#31 [ID-20]`).
- **Entregable en Documentación:** `documentation/done/inspections/frontend-fe03-formulario-inspeccion.md`

---

#### [FE-04] Lista de hallazgos, detalle y línea de tiempo de estados UI (`#21`)
- **ID / Issue:** `FE-04` | GitHub Issue [`#21`](https://github.com/lamPatrol/lamppatrol/issues/21) | **Backlog ID:** `21, 30` | **Depende de:** `#11 [PB-09]`, `#12 [PB-10]`, `#18 [FE-01]`
- **Responsable:** Emmanuel de Jesús Archibold Montaño (`@emmanuelarchi30-alt`) / Revisor: `@JorgeCb12`
- **Prioridad:** `P0` | **Tags:** `P0`, `frontend`, `findings` | **Sprint:** Sprint 2 (Backlog)
- **Rama Oficial:** `feat/frontend-fe04-hallazgos-timeline-ui`
- **Módulo de Código:** `src/app/(admin)/hallazgos/`
- **Historia de Usuario:**  
  *Como Administrador / Responsable, quiero consultar la lista filtrable de hallazgos, abrir su detalle, asignar responsable, agregar notas/fotos de seguimiento y avanzar su estado visualizando la línea de tiempo, para garantizar el cierre efectivo de cada anomalía.*
- **Criterios de Aceptación:**
  1. Listado de hallazgos con filtros por estado (`pendiente`, `en seguimiento`, `atendido`, `cerrado`), sector, categoría y responsable.
  2. Vista detalle con asignación de responsable, formulario para agregar nota/foto de seguimiento y controles de transición válida de estado.
  3. Línea de tiempo cronológica mostrando cada cambio de estado con autor, fecha/hora y evidencias fotográficas.
- **Entregable en Documentación:** `documentation/done/findings/frontend-fe04-hallazgos-timeline.md`

---

#### [FE-05] Interfaz de Dashboard, historial por luminaria y exportación (`#22`)
- **ID / Issue:** `FE-05` | GitHub Issue [`#22`](https://github.com/lamPatrol/lamppatrol/issues/22) | **Backlog ID:** `25, 31` | **Depende de:** `#13 [PB-11]`, `#14 [PB-12]`, `#15 [PB-13]`
- **Responsable:** Emmanuel de Jesús Archibold Montaño (`@emmanuelarchi30-alt`) / Revisor: `@Light-moonx4` y `@aZian10`
- **Prioridad:** `P1` | **Tags:** `P1`, `frontend`, `dashboard`, `reports` | **Sprint:** Sprint 3 (Backlog)
- **Rama Oficial:** `feat/frontend-fe05-dashboard-export-ui`
- **Módulo de Código:** `src/app/(admin)/dashboard/`, `src/app/(admin)/luminarias/[id]/`
- **Historia de Usuario:**  
  *Como Administrador, quiero visualizar tarjetas y tablas resumidas filtrables por período, sector y responsable, consultar el historial completo de cualquier luminaria y descargar reportes consolidados con un clic, para tomar decisiones operativas basadas en datos.*
- **Criterios de Aceptación:**
  1. Dashboard conectado a `#14 [PB-12]` con filtros reactivos de rango de fechas, sector y responsable.
  2. Vista de historial cronológico por punto de iluminación conectada a `#13 [PB-11]`.
  3. Botón de exportación conectado a `#15 [PB-13]` respetando los filtros activos y descargando el archivo sin errores.
- **Entregable en Documentación:** `documentation/done/dashboard/frontend-fe05-dashboard-export.md`

---

## 4. Definición de Hecho (Definition of Done - DoD) Global

Para que cualquier ítem (`PB-*`, `FE-*`, `ID-*`) sea aceptado y fusionado en `develop` (y posteriormente liberado en `main`), debe satisfacer:

1. **Alineación Document-First:** Cumple al 100% los criterios de aceptación de este backlog, el modelo DER (`02_modelo_datos_y_reglas_negocio.md`) y las pantallas MVP (`03_arquitectura_frontend_y_pantallas_mvp.md`).
2. **Validaciones Técnicas en Verde:** Pasan sin errores `npm run lint`, `npx tsc --noEmit` y `npm run build` en GitHub Actions (`#28 [ID-08]`).
3. **Pull Request Formal:** Creado desde rama dedicada hacia `develop` usando `.github/pull_request_template.md`, vinculando `Closes #<issue>` y sin conflictos de fusión.
4. **Reporte de Entrega en `documentation/done/`:** Archivo de evidencias creado en `documentation/done/[modulo]/[modulo]-[id]-[nombre].md` y entrada registrada en `documentation/changelog/`.
5. **Aprobación Obligatoria:** Revisado y aprobado por `CODEOWNERS` (`@ronyrdl`) y el revisor par asignado.
