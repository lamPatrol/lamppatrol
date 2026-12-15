# LampPatrol — Sprint Backlog Detallado & Plan de Ejecución Técnica
## Desglose Operativo de Subtasks, Story Points, Responsables, Tags y Checkpoints (Sprints 1–4)

> **Líder de Proyecto, CODEOWNER & QA Lead:** Ronaldo Rodriguez (`@ronyrdl`)  
> **Arquitectura Base, Auth/RBAC & Datos Barranquilla:** Elian David Rivera Guaca (`@aZian10`)  
> **Backend Inspecciones, Hallazgos & Regla 10/10:** Jorge (`@JorgeCb12`)  
> **Backend Ruteros, Dashboard & KPIs:** Light-moonx4 (`@Light-moonx4`)  
> **UI/UX & Frontend Lead:** Emmanuel de Jesús Archibold Montaño (`@emmanuelarchi30-alt`)  
> **Ventana de Ejecución MVP:** 15 de Diciembre de 2026 al 10 de Enero de 2027  
> **Contrato Base:** [`documentation/04_product_backlog.md`](04_product_backlog.md)  
> **Política Vinculante:** [`rules/01_anti_code_drift_policy.md`](../rules/01_anti_code_drift_policy.md) (*Document First, Code Second*)

---

## 1. Reglas de Oro de la Ejecución Técnica

1. **Aislamiento por Módulos (`Single-Area Ownership`):**
   - **Gobierno, CI/CD & QA:** `@ronyrdl` (`.github/`, `CONTRIBUTING.md`, `tests/e2e/`, `documentation/qa/`).
   - **Setup Next.js/BD, Auth/RBAC, Catálogos/Barranquilla & Exportación:** `@aZian10` (`prisma/`, `src/app/api/auth/`, `src/app/api/catalogs/`, `src/app/api/users/`, `src/app/api/reports/export/`).
   - **Ruteros API, Seguimiento & Dashboard/KPIs:** `@Light-moonx4` (`src/app/api/routes/`, `src/app/api/ruteros/`, `src/app/api/dashboard/`, `src/app/api/reports/kpis/`).
   - **Inspecciones, Fotos, Hallazgos & Cierre 10/10:** `@JorgeCb12` (`src/app/api/inspections/`, `src/app/api/findings/`, `src/app/api/lighting-points/`, `src/app/api/ruteros/[id]/complete/`).
   - **Diseño Figma & Vistas Frontend Next.js:** `@emmanuelarchi30-alt` (`src/app/`, `src/components/`, `src/hooks/`).
2. **Estrategia "Contratos y DER Primero" (Sprint 1):**  
   Antes de implementar formularios o endpoints complejos, el equipo cierra el DER (`#25 [ID-04]`), las 11 pantallas en Figma (`#24 [ID-03]`), la validación del inventario de Barranquilla (`#26 [ID-05]`) y la base Next.js + PostgreSQL (`#5 [PB-03]`).
3. **Entrega Obligatoria de Evidencia en `documentation/done/`:**  
   Ningún ítem se mueve a `Done` sin su archivo en `documentation/done/[modulo]/[modulo]-[id]-[nombre].md` y PR aprobado por `CODEOWNERS` (`@ronyrdl`).

---

## 2. Tablero Maestro de Distribución de Carga (106 Story Points — 32 Ítems)

| Issue | ID Oficial | Backlog ID | Título | Sprint | Módulo | Responsable(s) | Revisor / Par | SP | Prioridad | Tags GitHub |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| **#23** | `ID-02` | `02` | Configurar Discord del equipo | S1 | Setup | `@ronyrdl` | Equipo | **1** | `P0` | `P0`, `setup`, `docs` |
| **#3** | `PB-01` | `01` | Configurar GitHub Projects y automatización PR | S1 | Setup | `@ronyrdl` | `@aZian10` | **2** | `P0` | `P0`, `setup` |
| **#27** | `ID-06` | `06` | Restringir origen de PR a `main` (`validate-branch`) | S1 | Setup | `@ronyrdl` | `@aZian10` | **2** | `P0` | `P0`, `setup` |
| **#33** | `ID-26` | `26` | Publicar plantilla de Pull Request | S1 | Setup | `@ronyrdl` | `@aZian10` | **1** | `P1` | `P1`, `setup`, `docs` |
| **#34** | `ID-27` | `27` | Integrar `CONTRIBUTING.md` en `develop` | S1 | Setup | `@ronyrdl` | `@aZian10` | **1** | `P1` | `P1`, `setup`, `docs` |
| **#4** | `PB-02` | `29` | Investigación UI/UX y referencias visuales | S1 | Setup | `@emmanuelarchi30-alt` | `@aZian10` | **2** | `P0` | `P0`, `frontend`, `design`, `por-validar` |
| **#24** | `ID-03` | `03` | Diseñar las 11 pantallas del MVP en Figma | S1 | Setup | `@aZian10`, `@emmanuelarchi30-alt` | `@ronyrdl` | **5** | `P0` | `P0`, `frontend`, `design` |
| **#25** | `ID-04` | `04` | Definir backend y modelo de datos (DER) | S1 | Setup | `@Light-moonx4`, `@JorgeCb12` | `@aZian10` | **5** | `P0` | `P0`, `setup`, `backend` |
| **#26** | `ID-05` | `05` | Validar inventario histórico de Barranquilla | S1 | Auth/Data | `@aZian10` | `@JorgeCb12` | **3** | `P0` | `P0`, `setup`, `backend`, `data` |
| **#5** | `PB-03` | `07` | Setup Next.js + PostgreSQL, BD y despliegue | S1 | Setup | `@aZian10` | `@ronyrdl` | **5** | `P0` | `P0`, `setup`, `backend`, `frontend` |
| **#28** | `ID-08` | `08` | CI ESLint, tipos TS, build y CODEOWNERS | S1 | Setup | `@ronyrdl` | `@aZian10` | **3** | `P0` | `P0`, `setup` |
| **#7** | `PB-05` | `09` | API de catálogos base y seed PostgreSQL | S1 | Auth/Data | `@aZian10` | `@JorgeCb12` | **3** | `P0` | `P0`, `backend`, `data` |
| **#6** | `PB-04` | `10` | Auth y control de acceso por roles (Backend) | S1 | Auth | `@aZian10` | `@ronyrdl` | **5** | `P0` | `P0`, `backend`, `auth` |
| **#18** | `FE-01` | `11` | App Shell Next.js, login y navegación por roles | S1 | Auth | `@emmanuelarchi30-alt` | `@aZian10` | **5** | `P0` | `P0`, `frontend`, `auth` |
| **#8** | `PB-06` | `13` | API creación y asignación de ruteros | S1 | Ruteros | `@Light-moonx4` | `@aZian10` | **5** | `P0` | `P0`, `backend`, `ruteros` |
| **#29** | `ID-12` | `12` | Gestionar cuentas de ruteros (CRUD Admin) | S2 | Auth | `@aZian10` | `@emmanuelarchi30-alt` | **3** | `P0` | `P0`, `backend`, `frontend`, `auth` |
| **#9** | `PB-07` | `15, 22` | API estado de ejecución e historial de recorridos | S2 | Ruteros | `@Light-moonx4` | `@JorgeCb12` | **5** | `P0` | `P0`, `backend`, `ruteros` |
| **#32** | `ID-22` | `22` | Buscar recorridos por rutero (3 estados) | S2 | Ruteros | `@Light-moonx4` | `@emmanuelarchi30-alt` | **3** | `P0` | `P0`, `backend`, `frontend`, `ruteros` |
| **#19** | `FE-02` | `14` | Interfaz Ruteros (Crear, Asignar, Mis Rutas) | S2 | Ruteros | `@emmanuelarchi30-alt` | `@Light-moonx4` | **5** | `P0` | `P0`, `frontend`, `ruteros` |
| **#30** | `ID-16` | `16` | Inspeccionar luminarias en mapa (ambos lados) | S2 | Inspections | `@emmanuelarchi30-alt` | `@JorgeCb12` | **5** | `P0` | `P0`, `frontend`, `inspections` |
| **#10** | `PB-08` | `17` | API inspecciones en campo y carga de fotos | S2 | Inspections | `@JorgeCb12` | `@aZian10` | **5** | `P0` | `P0`, `backend`, `inspections` |
| **#20** | `FE-03` | `19` | Formulario de inspección en campo y foto UI | S2 | Inspections | `@emmanuelarchi30-alt` | `@JorgeCb12` | **3** | `P0` | `P0`, `frontend`, `inspections` |
| **#31** | `ID-20` | `20` | Finalizar recorrido desde el mapa (regla 10/10) | S2 | Ruteros | `@JorgeCb12` | `@Light-moonx4` | **3** | `P0` | `P0`, `backend`, `frontend`, `ruteros`, `inspections` |
| **#11** | `PB-09` | `18, 30` | API registro y asignación de hallazgos | S2 | Findings | `@JorgeCb12` | `@ronyrdl` | **3** | `P0` | `P0`, `backend`, `findings` |
| **#12** | `PB-10` | `30` | API seguimiento de hallazgos y flujo de estados | S2 | Findings | `@JorgeCb12` | `@aZian10` | **5** | `P0` | `P0`, `backend`, `por-validar`, `findings` |
| **#21** | `FE-04` | `21, 30` | Lista, detalle y timeline de hallazgos UI | S2 | Findings | `@emmanuelarchi30-alt` | `@JorgeCb12` | **5** | `P0` | `P0`, `frontend`, `findings` |
| **#13** | `PB-11` | `31` | API historial cronológico por luminaria | S3 | Inspections | `@JorgeCb12` | `@Light-moonx4` | **3** | `P1` | `P1`, `backend`, `por-validar`, `inspections` |
| **#14** | `PB-12` | `23` | API agregación dashboard resumen | S3 | Dashboard | `@Light-moonx4` | `@aZian10` | **3** | `P1` | `P1`, `backend`, `dashboard` |
| **#15** | `PB-13` | `24` | API exportación consolidada de reportes | S3 | Reports | `@aZian10` | `@ronyrdl` | **3** | `P1` | `P1`, `backend`, `reports` |
| **#16** | `PB-14` | `32` | API indicadores básicos KPI (Stretch) | S3 | Reports | `@Light-moonx4` | `@aZian10` | **2** | `P2` | `P2`, `backend`, `por-validar`, `reports` |
| **#22** | `FE-05` | `25, 31` | Dashboard, historial por punto y export UI | S3 | Dashboard | `@emmanuelarchi30-alt` | `@Light-moonx4` | **5** | `P1` | `P1`, `frontend`, `dashboard`, `reports` |
| **#17** | `PB-15` | `28` | QA E2E, triaje de bugs P0 y release producción | S4/QA | QA | `@ronyrdl` | Todo el equipo | **5** | `P0` | `P0`, `setup`, `qa` |
| **TOTAL** | **32 Ítems** | | **Cobertura completa del MVP LampPatrol** | **S1–S4** | | **5 Colaboradores** | | **114 SP** | | **Meta: 10 Ene 2027** |

---

## 3. Desglose Exhaustivo de Subtasks por Squad e Ítem

---

### 🛡️ SQUAD 1: Infraestructura, Gobierno, Datos Base & QA
**Responsables:** Ronaldo Rodriguez (`@ronyrdl`) y Elian Rivera (`@aZian10`)

#### [#23 / ID-02] Configurar Discord del equipo
- **Responsable:** `@ronyrdl` | **SP:** 1 | **Tags:** `P0`, `setup`, `docs` | **Sprint 1**
- **Subtasks Técnicas:**
  - [ ] `ST-ID02.1`: Crear servidor de Discord LampPatrol y estructura de canales (`#anuncios`, `#general`, `#frontend`, `#backend`, `#recursos`).
  - [ ] `ST-ID02.2`: Configurar roles/permisos por integrante y canal de voz para ceremonias del sprint.
  - [ ] `ST-ID02.3`: Validar ingreso de los 5 colaboradores y publicar enlace permanente en `#recursos`.
- **Entrega Documental:** `documentation/done/setup/setup-id02-discord-equipo.md`

---

#### [#3 / PB-01] Configurar tablero de GitHub Projects y automatización de PRs
- **Responsable:** `@ronyrdl` | **SP:** 2 | **Tags:** `P0`, `setup` | **Sprint 1 (In Progress)**
- **Subtasks Técnicas:**
  - [ ] `ST-PB01.1`: Configurar columnas (`Backlog`, `Todo`, `In Progress`, `In Review`, `Done`) y vistas por Sprint y Módulo.
  - [ ] `ST-PB01.2`: Configurar campos `Priority`, `Module`, `Sprint` y `Backlog ID` en Project #3 (`LampPatrol MVP`).
  - [ ] `ST-PB01.3`: Activar workflows built-in y automatización de movimiento de tarjetas con apertura/fusión de PRs.
- **Entrega Documental:** `documentation/done/setup/setup-pb01-github-projects.md`

---

#### [#27 / ID-06] Restringir el origen de PR a `main` (`chore/github-actions`)
- **Responsable:** `@ronyrdl` | **SP:** 2 | **Tags:** `P0`, `setup` | **Sprint 1 (In Review)**
- **Subtasks Técnicas:**
  - [ ] `ST-ID06.1`: Revisar e integrar `.github/workflows/validate-branch.yml` desde `chore/github-actions` hacia `develop` vía PR revisado por otro miembro.
  - [ ] `ST-ID06.2`: Configurar regla de protección de rama `main` exigiendo el status check `Validate source branch`.
  - [ ] `ST-ID06.3`: Comprobar en vivo que acepta PR desde `develop` y rechaza ramas distintas o forks.
- **Verificación:** `gh workflow list` y prueba de PR en GitHub.
- **Entrega Documental:** `documentation/done/setup/setup-id06-validate-branch-main.md`

---

#### [#33 / ID-26] Publicar la plantilla de Pull Request (`chore/pr-template`)
- **Responsable:** `@ronyrdl` | **SP:** 1 | **Tags:** `P1`, `setup`, `docs` | **Sprint 1 (In Review)**
- **Subtasks Técnicas:**
  - [ ] `ST-ID26.1`: Validar `.github/pull_request_template.md` (descripción, `Closes #`, tipo, área, pruebas, capturas, checklist).
  - [ ] `ST-ID26.2`: Integrar `chore/pr-template` en `develop` mediante PR aprobado.
- **Entrega Documental:** `documentation/done/setup/setup-id26-pr-template.md`

---

#### [#34 / ID-27] Integrar la guía de contribución (`CONTRIBUTING.md`) en `develop`
- **Responsable:** `@ronyrdl` | **SP:** 1 | **Tags:** `P1`, `setup`, `docs` | **Sprint 1 (Todo)**
- **Subtasks Técnicas:**
  - [ ] `ST-ID27.1`: Redactar/actualizar `CONTRIBUTING.md` con flujo de ramas (`feat/*` $\rightarrow$ `develop` $\rightarrow$ `main`), commits convencionales y reglas de revisión `CODEOWNERS`.
  - [ ] `ST-ID27.2`: Abrir PR hacia `develop` vinculando `Closes #34`.
- **Entrega Documental:** `documentation/done/setup/setup-id27-contributing.md`

---

#### [#25 / ID-04] Definir el backend y el modelo de datos (DER)
- **Responsables:** `@Light-moonx4` & `@JorgeCb12` | **SP:** 5 | **Tags:** `P0`, `setup`, `backend` | **Sprint 1 (Todo)**
- **Subtasks Técnicas:**
  - [ ] `ST-ID04.1`: Diseñar entidades del DER distinguiendo **Ruta** vs. **Recorrido asignado por fecha**.
  - [ ] `ST-ID04.2`: Definir PKs, FKs y cardinalidades para usuarios, roles, catálogos, luminarias, inspecciones, hallazgos, seguimientos y fotos.
  - [ ] `ST-ID04.3`: Validar regla de dos revisiones sobre un mismo recorrido vinculadas a un único reporte de anomalía sin duplicación.
  - [ ] `ST-ID04.4`: Definir estructura modular de carpetas backend (`src/app/api/*`, `src/lib/*`, `src/services/*`) y documentar en `documentation/canonical/02_modelo_datos_y_reglas_negocio.md`.
- **Entrega Documental:** `documentation/done/setup/setup-id04-modelo-der.md`

---

#### [#26 / ID-05] Validar ubicaciones del inventario histórico de Barranquilla
- **Responsable:** `@aZian10` | **SP:** 3 | **Tags:** `P0`, `setup`, `backend`, `data` | **Sprint 1 (Todo)**
- **Subtasks Técnicas:**
  - [ ] `ST-ID05.1`: Inspeccionar el Excel histórico de luminarias de Barranquilla e identificar el sistema de coordenadas y columnas clave.
  - [ ] `ST-ID05.2`: Validar geográficamente puntos situados a ambos lados de una vía para confirmar la separación lateral en mapa.
  - [ ] `ST-ID05.3`: Aislar registros con coordenadas dudosas, fuera de límites de Barranquilla o códigos ausentes antes de generar el dataset limpio para seed.
- **Entrega Documental:** `documentation/done/auth/data-id05-inventario-barranquilla.md`

---

#### [#5 / PB-03] Inicializar proyecto Next.js + PostgreSQL, esquema de BD y despliegue base
- **Responsable:** `@aZian10` | **SP:** 5 | **Tags:** `P0`, `setup`, `backend`, `frontend` | **Sprint 1 (Todo)**
- **Subtasks Técnicas:**
  - [ ] `ST-PB03.1`: Inicializar Next.js (App Router, TypeScript, Tailwind CSS, ESLint) en la raíz del repositorio.
  - [ ] `ST-PB03.2`: Configurar conexión a PostgreSQL con ORM y migraciones reflejando fielmente el DER (`#25 [ID-04]`).
  - [ ] `ST-PB03.3`: Crear `.env.example`, endpoint de salud `/api/health` y validar despliegue base.
- **Verificación:** `npm run lint; npx tsc --noEmit; npm run build`
- **Entrega Documental:** `documentation/done/setup/setup-pb03-nextjs-postgres.md`

---

#### [#28 / ID-08] Automatizar validaciones de código (ESLint, tipos, build y CODEOWNERS)
- **Responsable:** `@ronyrdl` | **SP:** 3 | **Tags:** `P0`, `setup` | **Sprint 1 (Backlog)**
- **Subtasks Técnicas:**
  - [ ] `ST-ID08.1`: Crear `.github/workflows/ci.yml` ejecutando `npm ci`, `npm run lint`, `npx tsc --noEmit` y `npm run build` en PRs.
  - [ ] `ST-ID08.2`: Configurar branch protection en `develop` y `main` exigiendo check de CI en verde y aprobación de `CODEOWNERS` (`@ronyrdl`).
- **Entrega Documental:** `documentation/done/setup/setup-id08-ci-validaciones.md`

---

#### [#7 / PB-05] API de catálogos base y datos semilla (`seed`) en PostgreSQL
- **Responsable:** `@aZian10` | **SP:** 3 | **Tags:** `P0`, `backend`, `data` | **Sprint 1 (Backlog)**
- **Subtasks Técnicas:**
  - [ ] `ST-PB05.1`: Implementar script `seed` idempotente para sectores, zonas, barrios, luminarias validadas de Barranquilla, tipos de inspección, categorías de hallazgo y estados (`pendiente`, `en seguimiento`, `atendido`, `cerrado`).
  - [ ] `ST-PB05.2`: Crear endpoints `GET /api/catalogs` (con filtros por sector/zona) listos para consumo de UI.
- **Entrega Documental:** `documentation/done/auth/data-pb05-catalogos-seed.md`

---

#### [#17 / PB-15] QA End-to-End, triaje de errores P0 y despliegue a producción
- **Responsable:** `@ronyrdl` | **SP:** 5 | **Tags:** `P0`, `setup`, `qa` | **Sprint 4 / QA (05–10 Ene 2027)**
- **Subtasks Técnicas:**
  - [ ] `ST-PB15.1`: Ejecutar pruebas E2E integrales sobre todos los flujos de Administrador y Rutero (incluyendo regla 10/10, ambos lados de vía y workflow de hallazgos).
  - [ ] `ST-PB15.2`: Realizar triaje y verificación de cierre de todos los bugs `P0`.
  - [ ] `ST-PB15.3`: Ejecutar PR final `develop` $\rightarrow$ `main`, validar smoke tests en producción y cerrar release antes del 10 de Enero de 2027.
- **Entrega Documental:** `documentation/done/qa/qa-pb15-e2e-release.md`

---

### 🔐 SQUAD 2: Autenticación, Ruteros & Analítica Backend
**Responsables:** Elian Rivera (`@aZian10`) y Light-moonx4 (`@Light-moonx4`)

#### [#6 / PB-04] Autenticación y control de acceso basado en roles (RBAC Backend)
- **Responsable:** `@aZian10` | **SP:** 5 | **Tags:** `P0`, `backend`, `auth` | **Sprint 1**
- **Subtasks Técnicas:**
  - [ ] `ST-PB04.1`: Implementar endpoints `POST /api/auth/login`, `POST /api/auth/logout` y `GET /api/auth/me` con hash seguro de contraseñas.
  - [ ] `ST-PB04.2`: Implementar manejo de sesión/token HTTP-only y middleware de autorización por rol (`ADMIN`, `RUTERO`).
  - [ ] `ST-PB04.3`: Verificar respuestas `401` / `403` ante accesos no autorizados.
- **Entrega Documental:** `documentation/done/auth/auth-pb04-rbac-backend.md`

#### [#29 / ID-12] Gestionar cuentas de ruteros (CRUD Admin)
- **Responsable:** `@aZian10` | **SP:** 3 | **Tags:** `P0`, `backend`, `frontend`, `auth` | **Sprint 2**
- **Subtasks Técnicas:**
  - [ ] `ST-ID12.1`: Implementar endpoints `/api/users/ruteros` (`GET`, `POST`, `PATCH`, `DELETE`/desactivar) exclusivos para rol `ADMIN`.
  - [ ] `ST-ID12.2`: Construir vista `Gestión de ruteros` integrada con Auth/RBAC para crear, editar y dar de baja ruteros.
  - [ ] `ST-ID12.3`: Validar actualización inmediata en el selector de asignación de recorridos (`#8 [PB-06]`).
- **Entrega Documental:** `documentation/done/auth/auth-id12-crud-ruteros.md`

#### [#8 / PB-06] API de programación, creación y asignación de recorridos (Ruteros)
- **Responsable:** `@Light-moonx4` | **SP:** 5 | **Tags:** `P0`, `backend`, `ruteros` | **Sprint 1 (Todo)**
- **Subtasks Técnicas:**
  - [ ] `ST-PB06.1`: Implementar endpoints para crear rutas y programar recorridos con sector, fecha, conjunto de luminarias y rutero asignado.
  - [ ] `ST-PB06.2`: Validar integridad de luminarias pertenecientes al catálogo y existencia de rutero activo.
  - [ ] `ST-PB06.3`: Exponer listado y detalle de recorridos programados para el panel administrativo.
- **Entrega Documental:** `documentation/done/ruteros/ruteros-pb06-creacion-asignacion.md`

#### [#9 / PB-07] API de estado de ejecución e historial de recorridos por rutero
- **Responsable:** `@Light-moonx4` | **SP:** 5 | **Tags:** `P0`, `backend`, `ruteros` | **Sprint 2**
- **Subtasks Técnicas:**
  - [ ] `ST-PB07.1`: Endpoint `GET /api/ruteros/my-routes` devolviendo los recorridos del rutero autenticado con conteo de luminarias revisadas vs. totales.
  - [ ] `ST-PB07.2`: Endpoint `PATCH /api/ruteros/[id]/status` controlando transiciones (`pendiente` $\rightarrow$ `en proceso` $\rightarrow$ `completado`).
  - [ ] `ST-PB07.3`: Endpoint de historial de recorridos ejecutados con marcas de tiempo de inicio y cierre.
- **Entrega Documental:** `documentation/done/ruteros/ruteros-pb07-estado-historial.md`

#### [#32 / ID-22] Buscar recorridos por rutero (pendientes, en proceso y completados)
- **Responsable:** `@Light-moonx4` | **SP:** 3 | **Tags:** `P0`, `backend`, `frontend`, `ruteros` | **Sprint 2**
- **Subtasks Técnicas:**
  - [ ] `ST-ID22.1`: Endpoint de seguimiento filtrable por `ruteroId` o nombre agrupando los resultados en `pendientes`, `en proceso` y `completados`.
  - [ ] `ST-ID22.2`: Vista administrativa `Seguimiento de ruteros` mostrando exclusivamente las rutas del rutero filtrado separadas en los 3 bloques de estado.
- **Entrega Documental:** `documentation/done/ruteros/ruteros-id22-buscar-por-rutero.md`

#### [#14 / PB-12] API de agregación para el dashboard resumen administrativo
- **Responsable:** `@Light-moonx4` | **SP:** 3 | **Tags:** `P1`, `backend`, `dashboard` | **Sprint 3**
- **Subtasks Técnicas:**
  - [ ] `ST-PB12.1`: Implementar `GET /api/dashboard/summary` agregando recorridos, inspecciones y hallazgos por estado.
  - [ ] `ST-PB12.2`: Soportar filtros combinables por período (`from`, `to`), `sectorId` y `assigneeId`.
- **Entrega Documental:** `documentation/done/dashboard/dashboard-pb12-summary-api.md`

#### [#15 / PB-13] API de exportación consolidada de reportes (`Excel/CSV` o `PDF`)
- **Responsable:** `@aZian10` | **SP:** 3 | **Tags:** `P1`, `backend`, `reports` | **Sprint 3**
- **Subtasks Técnicas:**
  - [ ] `ST-PB13.1`: Implementar `GET /api/reports/export` aplicando filtros de período, sector y responsable sobre recorridos, inspecciones y hallazgos.
  - [ ] `ST-PB13.2`: Generar archivo descargable válido en el formato priorizado (`Excel/CSV` o `PDF`) con cabeceras de descarga correctas.
- **Entrega Documental:** `documentation/done/reports/reports-pb13-export-api.md`

#### [#16 / PB-14] API de indicadores básicos KPI (Stretch)
- **Responsable:** `@Light-moonx4` | **SP:** 2 | **Tags:** `P2`, `backend`, `por-validar`, `reports` | **Sprint 3**
- **Subtasks Técnicas:**
  - [ ] `ST-PB14.1`: Calcular cumplimiento de rutas, cobertura de inspección y tasa de cierre de hallazgos con resguardo ante denominadores cero.
  - [ ] `ST-PB14.2`: Exponer `GET /api/reports/kpis` filtrable por período y sector.
- **Entrega Documental:** `documentation/done/reports/reports-pb14-kpis-api.md`

---

### 🔦 SQUAD 3: Inspecciones en Campo, Hallazgos & Reglas Operativas
**Responsable Principal:** Jorge (`@JorgeCb12`)

#### [#10 / PB-08] API de inspecciones en campo y carga de evidencia fotográfica
- **Responsable:** `@JorgeCb12` | **SP:** 5 | **Tags:** `P0`, `backend`, `inspections` | **Sprint 2**
- **Subtasks Técnicas:**
  - [ ] `ST-PB08.1`: Implementar endpoint de carga de fotos validando MIME/tamaño y devolviendo URL pública/firmada.
  - [ ] `ST-PB08.2`: Implementar `POST /api/inspections` registrando luminaria, sector, fecha, rutero, observaciones, URL de foto en PostgreSQL y geolocalización opcional.
  - [ ] `ST-PB08.3`: Soportar cierre de visita `Sin anomalías` sin crear hallazgo asociado.
- **Entrega Documental:** `documentation/done/inspections/inspections-pb08-api-fotos.md`

#### [#31 / ID-20] Finalizar recorrido desde el mapa (regla 10/10)
- **Responsable:** `@JorgeCb12` | **SP:** 3 | **Tags:** `P0`, `backend`, `frontend`, `ruteros`, `inspections` | **Sprint 2**
- **Subtasks Técnicas:**
  - [ ] `ST-ID20.1`: Validar en `POST /api/ruteros/[id]/complete` que el número de luminarias revisadas en el recorrido iguale al 100% de las asignadas (ej. bloquear con 9/10, permitir con 10/10 aunque haya anomalías).
  - [ ] `ST-ID20.2`: Conectar el botón de finalizar recorrido en el mapa mostrando progreso exacto y desbloqueando un nuevo recorrido al completar.
- **Entrega Documental:** `documentation/done/ruteros/ruteros-id20-cierre-10-10.md`

#### [#11 / PB-09] API de registro y asignación de hallazgos
- **Responsable:** `@JorgeCb12` | **SP:** 3 | **Tags:** `P0`, `backend`, `findings` | **Sprint 2**
- **Subtasks Técnicas:**
  - [ ] `ST-PB09.1`: Implementar `POST /api/findings` registrando tipo de anomalía, ubicación, descripción y vínculo con `inspectionId`.
  - [ ] `ST-PB09.2`: Implementar asignación de responsable de seguimiento y listado filtrable `GET /api/findings`.
- **Entrega Documental:** `documentation/done/findings/findings-pb09-registro-asignacion.md`

#### [#12 / PB-10] API de seguimiento de hallazgos y flujo de estados
- **Responsable:** `@JorgeCb12` | **SP:** 5 | **Tags:** `P0`, `backend`, `por-validar`, `findings` | **Sprint 2**
- **Subtasks Técnicas:**
  - [ ] `ST-PB10.1`: Implementar `POST /api/findings/[id]/followups` registrando notas de seguimiento, fotos de evidencia, `authorId` y `timestamp`.
  - [ ] `ST-PB10.2`: Validar transiciones obligatorias `pendiente` $\rightarrow$ `en seguimiento` $\rightarrow$ `atendido` $\rightarrow$ `cerrado`.
  - [ ] `ST-PB10.3`: Exponer `GET /api/findings/[id]` con línea de tiempo histórica completa.
- **Entrega Documental:** `documentation/done/findings/findings-pb10-workflow-estados.md`

#### [#13 / PB-11] API de historial cronológico de inspecciones por luminaria
- **Responsable:** `@JorgeCb12` | **SP:** 3 | **Tags:** `P1`, `backend`, `por-validar`, `inspections` | **Sprint 3**
- **Subtasks Técnicas:**
  - [ ] `ST-PB11.1`: Implementar `GET /api/lighting-points/[id]/history` devolviendo inspecciones ordenadas cronológicamente y sus hallazgos vinculados.
- **Entrega Documental:** `documentation/done/inspections/inspections-pb11-historial-luminaria.md`

---

### 🎨 SQUAD 4: UI/UX, Diseño Figma & Frontend Next.js
**Responsables:** Emmanuel Archibold (`@emmanuelarchi30-alt`) y Elian Rivera (`@aZian10`)

#### [#4 / PB-02] Investigación UI/UX y referencias visuales de campo
- **Responsable:** `@emmanuelarchi30-alt` | **SP:** 2 | **Tags:** `P0`, `frontend`, `design`, `por-validar` | **Sprint 1 (In Progress)**
- **Subtasks Técnicas:**
  - [ ] `ST-PB02.1`: Recopilar capturas y enlaces de plataformas de inspección de campo (rutas, formularios móviles, líneas de tiempo, dashboards).
  - [ ] `ST-PB02.2`: Documentar aprendizajes aplicables a LampPatrol para alinear el diseño en Figma.
- **Entrega Documental:** `documentation/done/setup/design-pb02-referencias-ux.md`

#### [#24 / ID-03] Diseñar las 11 pantallas del MVP en Figma
- **Responsables:** `@aZian10` & `@emmanuelarchi30-alt` | **SP:** 5 | **Tags:** `P0`, `frontend`, `design` | **Sprint 1 (Todo)**
- **Subtasks Técnicas:**
  - [ ] `ST-ID03.1`: Diseñar 1 pantalla de login común y 4 vistas móviles del rutero (Mis Recorridos, Mapa ambos lados, Detalle luminaria con salidas `Sin anomalías` / `Reportar anomalía`, Formulario inspección).
  - [ ] `ST-ID03.2`: Diseñar 6 vistas del administrador (Dashboard, Crear/Asignar ruteros, Seguimiento de ruteros, CRUD Ruteros, Hallazgos/Timeline, Historial por luminaria).
  - [ ] `ST-ID03.3`: Compartir prototipo interactivo editable con el equipo.
- **Entrega Documental:** `documentation/done/setup/design-id03-figma-11-pantallas.md`

#### [#18 / FE-01] Shell de aplicación Next.js, inicio de sesión y navegación por roles
- **Responsable:** `@emmanuelarchi30-alt` | **SP:** 5 | **Tags:** `P0`, `frontend`, `auth` | **Sprint 1**
- **Subtasks Técnicas:**
  - [ ] `ST-FE01.1`: Implementar pantalla `/login` responsiva conectada a `#6 [PB-04]`.
  - [ ] `ST-FE01.2`: Construir App Shell responsivo con navegación condicionada por rol (`ADMIN` vs. `RUTERO`) y guardas de ruta.
- **Entrega Documental:** `documentation/done/auth/frontend-fe01-app-shell-login.md`

#### [#19 / FE-02] Interfaz de Ruteros (Crear, Asignar y Mis Recorridos)
- **Responsable:** `@emmanuelarchi30-alt` | **SP:** 5 | **Tags:** `P0`, `frontend`, `ruteros` | **Sprint 2**
- **Subtasks Técnicas:**
  - [ ] `ST-FE02.1`: Vista Admin para crear, programar y asignar recorridos conectada a `#8 [PB-06]`.
  - [ ] `ST-FE02.2`: Vista Rutero `Mis Recorridos` conectada a `#9 [PB-07]` mostrando estado y progreso por luminaria.
- **Entrega Documental:** `documentation/done/ruteros/frontend-fe02-ruteros-ui.md`

#### [#30 / ID-16] Inspeccionar luminarias desde el mapa (ambos lados de la vía)
- **Responsable:** `@emmanuelarchi30-alt` | **SP:** 5 | **Tags:** `P0`, `frontend`, `inspections` | **Sprint 2**
- **Subtasks Técnicas:**
  - [ ] `ST-ID16.1`: Integrar mapa interactivo renderizando las luminarias asignadas a ambos lados de la vía según el inventario validado (`#26 [ID-05]`).
  - [ ] `ST-ID16.2`: Mostrar ficha de detalle (código, ubicación, estado) al tocar un punto sin contar visita automática.
- **Entrega Documental:** `documentation/done/inspections/frontend-id16-mapa-luminarias.md`

#### [#20 / FE-03] Formulario de inspección en campo y carga de fotografías UI
- **Responsable:** `@emmanuelarchi30-alt` | **SP:** 3 | **Tags:** `P0`, `frontend`, `inspections` | **Sprint 2**
- **Subtasks Técnicas:**
  - [ ] `ST-FE03.1`: Implementar formulario móvil con luminaria/sector, observaciones, captura/subida de fotografía y geolocalización opcional.
  - [ ] `ST-FE03.2`: Implementar selector de cierre `Sin anomalías` vs. `Reportar anomalía` conectado a `#10 [PB-08]` y `#11 [PB-09]`.
- **Entrega Documental:** `documentation/done/inspections/frontend-fe03-formulario-inspeccion.md`

#### [#21 / FE-04] Lista de hallazgos, detalle y línea de tiempo de estados UI
- **Responsable:** `@emmanuelarchi30-alt` | **SP:** 5 | **Tags:** `P0`, `frontend`, `findings` | **Sprint 2**
- **Subtasks Técnicas:**
  - [ ] `ST-FE04.1`: Implementar vista filtrable de hallazgos conectada a `#11 [PB-09]`.
  - [ ] `ST-FE04.2`: Implementar detalle con asignación de responsable, carga de notas/fotos y línea de tiempo de estados conectada a `#12 [PB-10]`.
- **Entrega Documental:** `documentation/done/findings/frontend-fe04-hallazgos-timeline.md`

#### [#22 / FE-05] Interfaz de Dashboard, historial por luminaria y exportación
- **Responsable:** `@emmanuelarchi30-alt` | **SP:** 5 | **Tags:** `P1`, `frontend`, `dashboard`, `reports` | **Sprint 3**
- **Subtasks Técnicas:**
  - [ ] `ST-FE05.1`: Implementar tarjetas y tablas resumen con filtros de período, sector y responsable (`#14 [PB-12]`).
  - [ ] `ST-FE05.2`: Implementar vista de historial cronológico por punto de iluminación (`#13 [PB-11]`) y botón de exportación (`#15 [PB-13]`).
- **Entrega Documental:** `documentation/done/dashboard/frontend-fe05-dashboard-export.md`

---

## 4. Cronograma de Sprints y Cadencia de Sincronización

| Sprint | Fechas | Foco Principal | Story Points |
| :--- | :--- | :--- | :---: |
| **Sprint 1** | 15 Dic — 21 Dic 2026 | Gobierno repo, CI/CD, UI/UX Figma, DER, Inventario Barranquilla, Next.js + PostgreSQL, Catálogos, Auth y App Shell | **48 SP** |
| **Sprint 2** | 22 Dic — 28 Dic 2026 | CRUD Ruteros, Flujo de Ruteros, Mapa ambos lados, Inspecciones + Fotos, Regla 10/10, Hallazgos y Timeline | **45 SP** |
| **Sprint 3** | 29 Dic 2026 — 04 Ene 2027 | Historial por luminaria, Dashboard Resumen, Exportación consolidada, KPIs Stretch y UI Analítica | **16 SP** |
| **Sprint 4 / QA** | 05 Ene — 10 Ene 2027 | QA E2E integral, resolución de bugs P0 y despliegue final a producción | **5 SP** |

---

## 5. Protocolo de Aprobación y Fusión (Gatekeeper Final)

1. **Verificación Automática de CI (`#28 [ID-08]`):** `npm run lint`, `npx tsc --noEmit` y `npm run build` en verde obligatorio antes de revisión.
2. **Aprobación `CODEOWNERS`:** Revisión obligatoria de **Ronaldo Rodriguez (`@ronyrdl`)** en todo Pull Request hacia `develop` y en la promoción final `develop` $\rightarrow$ `main` (`#27 [ID-06]`).
3. **Evidencia Documental:** Verificación de archivo de cierre en `documentation/done/[modulo]/` y actualización en `documentation/changelog/`.
