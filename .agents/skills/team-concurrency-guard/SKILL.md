---
name: team-concurrency-guard
description: Protocolo de concurrencia, no-colisión y prevención estricta de Code Drift para el equipo de desarrollo de LampPatrol. Rige la lectura obligatoria previa de rules/ y modelo de datos canónico, creación de ramas desde develop según el Backlog, aislamiento por módulos (setup, auth, ruteros, inspections, findings, dashboard, reports, qa), y registro obligatorio de completitud en documentation/done/[area]/.
---

# Team Concurrency Guard — LampPatrol

Esta habilidad gobierna el flujo de trabajo colaborativo para el equipo de desarrollo de **LampPatrol — Plataforma Web de Gestión de Alumbrado Público**, supervisado por **Ronaldo Rodriguez (`@ronyrdl`, CODEOWNER)**.

Su objetivo es doble:
1. **Evitar colisiones entre desarrolladores** mediante aislamiento de ramas y responsabilidad clara por módulo.
2. **Erradicar el Code Drift**: garantizar que ningún cambio altere el DER, la regla 10/10, los estados de hallazgos o las pantallas MVP sin actualizar primero las reglas y la documentación canónica.

---

## 0. Paso 0 Mandatorio: Inspección Previa (Document-First)

> [!IMPORTANT]
> **ANTES DE TOCAR CÓDIGO O CREAR UNA RAMA:**
> Es obligatorio consultar las siguientes fuentes de verdad del proyecto LampPatrol:

1. **Gobernanza y Reglas de Desarrollo:**
   - [`rules/01_anti_code_drift_policy.md`](../../../rules/01_anti_code_drift_policy.md)
   - [`rules/02_adr_workflow_and_governance.md`](../../../rules/02_adr_workflow_and_governance.md)
2. **Contratos y Reglas de Negocio de LampPatrol:**
   - [`documentation/canonical/01_arquitectura_general_y_plan_proyecto.md`](../../../documentation/canonical/01_arquitectura_general_y_plan_proyecto.md)
   - [`documentation/canonical/02_modelo_datos_y_reglas_negocio.md`](../../../documentation/canonical/02_modelo_datos_y_reglas_negocio.md)
   - [`documentation/canonical/03_arquitectura_frontend_y_pantallas_mvp.md`](../../../documentation/canonical/03_arquitectura_frontend_y_pantallas_mvp.md)
3. **Backlogs Oficiales:**
   - [`documentation/04_product_backlog.md`](../../../documentation/04_product_backlog.md)
   - [`documentation/05_sprint_backlog_detallado.md`](../../../documentation/05_sprint_backlog_detallado.md)

---

## 1. Regla de Oro: El Backlog y los Issues de GitHub son la Única Verdad

1. **Trazabilidad con Issues:** Toda rama y PR debe vincularse al issue oficial (`Closes #<numero>`) listado en `documentation/04_product_backlog.md`.
2. **Formato Oficial de Ramas:**
   - Funcionalidades: `feat/<modulo>-<id-issue>-<descripcion-corta>` (ej. `feat/auth-pb04-rbac-backend`, `feat/ruteros-id20-cierre-10-10`)
   - Configuración / CI / Docs: `chore/<descripcion-corta>` o `docs/<descripcion-corta>`
   - Correcciones: `fix/<modulo>-<descripcion-corta>`
3. **Flujo Protegido de Ramas:**
   - Toda rama nace de `develop` actualizado y se integra mediante Pull Request hacia `develop`.
   - `main` solo recibe Pull Requests provenientes de `develop` (validado por `.github/workflows/validate-branch.yml`).

---

## 2. Delimitación de Responsabilidades por Módulo

Para evitar conflictos de fusión (*merge conflicts*) entre los 5 integrantes:

| Integrante | Usuario GitHub | Áreas / Módulos Asignados | Issues Principales |
| :--- | :--- | :--- | :--- |
| **Ronaldo Rodriguez** | `@ronyrdl` | Gobierno repo, CI/CD, Discord, Docs base, QA E2E & CODEOWNER | `#3`, `#17`, `#23`, `#27`, `#28`, `#33`, `#34` |
| **Elian David Rivera Guaca** | `@aZian10` | Setup Next.js/PostgreSQL, Auth/RBAC, CRUD Ruteros, Catálogos/Inventario Barranquilla, Exportación Backend | `#5`, `#6`, `#7`, `#15`, `#24`, `#26`, `#29` |
| **Jorge** | `@JorgeCb12` | DER, API Inspecciones + Fotos, API Hallazgos + Workflow, Historial Luminaria, Cierre 10/10 | `#10`, `#11`, `#12`, `#13`, `#25`, `#31` |
| **Light-moonx4** | `@Light-moonx4` | DER, API Ruteros (Creación/Asignación/Estado), Seguimiento Ruteros, Dashboard Resumen & KPIs | `#8`, `#9`, `#14`, `#16`, `#25`, `#32` |
| **Emmanuel de Jesús Archibold Montaño** | `@emmanuelarchi30-alt` | Investigación UI/UX, Figma 11 pantallas, App Shell, Ruteros UI, Mapa e Inspecciones UI, Hallazgos UI, Dashboard UI | `#4`, `#18`, `#19`, `#20`, `#21`, `#22`, `#24`, `#30` |

---

## 3. Estándar de Documentación de Entregas: `documentation/done/`

Al finalizar cualquier ítem del Backlog, se debe crear su reporte de evidencia en:
`documentation/done/[modulo]/[modulo]-[id]-[nombre-corto].md`

Carpetas válidas bajo `documentation/done/`:
- `setup/` (`PB-01`, `PB-02`, `PB-03`, `ID-02`, `ID-03`, `ID-04`, `ID-06`, `ID-08`, `ID-26`, `ID-27`)
- `auth/` (`PB-04`, `PB-05`, `FE-01`, `ID-05`, `ID-12`)
- `ruteros/` (`PB-06`, `PB-07`, `FE-02`, `ID-20`, `ID-22`)
- `inspections/` (`PB-08`, `PB-11`, `FE-03`, `ID-16`)
- `findings/` (`PB-09`, `PB-10`, `FE-04`)
- `dashboard/` (`PB-12`, `FE-05`)
- `reports/` (`PB-13`, `PB-14`)
- `qa/` (`PB-15`)
- `other/` (entregas transversales)

### Estructura Obligatoria del Reporte en `documentation/done/`
1. **Encabezado y Metadatos:** ID (`PB-XX`/`FE-XX`/`ID-XX`), Issue `#N`, Backlog ID, Rama Git, Responsable, Tags, Documento canónico/ADR de referencia.
2. **Checklist Anti-Code Drift Verificado:** Criterios de aceptación cumplidos al 100% y sin alteración no autorizada del DER o reglas de negocio.
3. **Detalle de Implementación Técnica:** Rutas API, tablas/migraciones, componentes UI o flujos creados/modificados.
4. **Verificación y Pruebas:** Comandos ejecutados (`npm run lint`, `npx tsc --noEmit`, `npm run build`, pruebas) y evidencia de éxito.
5. **Impacto y Coordinación:** Módulos dependientes desbloqueados.

---

## 4. Ciclo de Cierre: Commit, Changelog y Pull Request

1. **Commit Convencional:**
   `git commit -m "feat(<modulo>): <descripción concisa referenciando #<issue>"`
2. **Bitácora Diaria:**
   Registrar la entrega en `documentation/changelog/[DD]-[MM]-[YYYY]-changelog.md`:
   `- [Día]-[DD/MM/YYYY]-[HH:MM] - [@usuario] : [<ID> (#<issue>): descripción técnica]`
3. **Pull Request Obligatorio hacia `develop`:**
   - Usar la plantilla `.github/pull_request_template.md` vinculando `Closes #<issue>`.
   - Verificar que ESLint, TypeScript (`tsc --noEmit`) y `next build` pasen en verde.
   - Esperar revisión obligatoria de `@ronyrdl` (`CODEOWNERS`).
