# LampPatrol
> **Plataforma Web de Gestión Operativa del Alumbrado Público**  
> Programación de recorridos (ruteros), inspecciones georreferenciadas en campo y seguimiento integral de hallazgos en Barranquilla

![Framework](https://img.shields.io/badge/Framework-Next.js%20%2B%20TypeScript-black?style=for-the-badge)
![Database](https://img.shields.io/badge/Database-PostgreSQL-336791?style=for-the-badge)
![Governance](https://img.shields.io/badge/Governance-Document--First%20%2B%20CODEOWNERS-purple?style=for-the-badge)
![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?style=for-the-badge)
![Status](https://img.shields.io/badge/MVP%20Target-10%20Ene%202027-success?style=for-the-badge)

---

## 🎯 Fechas Clave del Proyecto (LampPatrol MVP)

- **Inicio de Ejecución (Sprint 1):** Martes 15 de Diciembre de 2026
- **Sprint 2 (Core Operativo):** 22 de Diciembre — 28 de Diciembre de 2026
- **Sprint 3 (Analítica y Reportes):** 29 de Diciembre de 2026 — 04 de Enero de 2027
- **Sprint 4 / QA y Release Producción:** 05 de Enero — **10 de Enero de 2027** (Meta crítica P0)

---

## 🚀 Visión General y Capacidades del Sistema

**LampPatrol** reemplaza el registro manual desconectado por una plataforma web móvil y administrativa con **4 pilares operativos**:

1. **Programación y Seguimiento de Ruteros:**  
   Creación de rutas por sector y fecha, asignación a ruteros, gestión CRUD de cuentas de ruteros y tablero administrativo de seguimiento agrupado en recorridos *pendientes*, *en proceso* y *completados*.
2. **Inspección en Campo sobre Mapa Interactivo:**  
   Visualización de luminarias a **ambos lados de la vía** usando el inventario histórico validado de Barranquilla, consulta de ficha sin contabilizar visita automática, captura de fotografía y geolocalización opcional, y validación estricta de cierre **10/10**.
3. **Flujo Auditable de Hallazgos:**  
   Registro de anomalías vinculadas a inspecciones, asignación de responsable de seguimiento, adjunto de evidencias y máquina de estados controlada (`pendiente` $\rightarrow$ `en seguimiento` $\rightarrow$ `atendido` $\rightarrow$ `cerrado`) con sello de autor y fecha.
4. **Dashboard Administrativo, Historial y Reportes:**  
   Resumen filtrable por período, sector y responsable, historial cronológico por luminaria, exportación consolidada (`Excel/CSV` o `PDF`) e indicadores KPI.

---

## 👥 Equipo de Ingeniería y Matriz de Responsabilidades

El proyecto es ejecutado por **5 integrantes** bajo el principio de **Propiedad por Módulo (`Single-Area Ownership`)** y revisión centralizada por `CODEOWNERS` (`@ronyrdl`):

| Integrante | Usuario GitHub | Rol Oficial | Módulos y Responsabilidades Clave | Issues Asignados |
| :--- | :--- | :--- | :--- | :--- |
| **Ronaldo Rodriguez** | `@ronyrdl` | **Líder de Proyecto, CODEOWNER, CI/CD & QA Lead** | - Tablero GitHub Projects y automatización de PRs.<br>- Flujo de ramas protegido (`validate-branch.yml`), CI (ESLint, TS, build) y `CODEOWNERS`.<br>- Discord del equipo, `CONTRIBUTING.md`, plantilla PR y QA E2E / Release. | `#3`, `#17`, `#23`, `#27`, `#28`, `#33`, `#34` |
| **Elian David Rivera Guaca** | `@aZian10` | **Arquitectura Base, Auth/RBAC & Datos** | - Inicialización Next.js + PostgreSQL, esquema base y despliegue.<br>- Auth/RBAC, CRUD cuentas de ruteros y API de catálogos/seed.<br>- Validación del inventario histórico de Barranquilla.<br>- Exportación consolidada de reportes y apoyo en diseño Figma. | `#5`, `#6`, `#7`, `#15`, `#24`, `#26`, `#29` |
| **Jorge** | `@JorgeCb12` | **Backend Inspecciones, Hallazgos & Regla 10/10** | - Diseño del DER y estructura modular backend (con `@Light-moonx4`).<br>- API de inspecciones en campo + carga de fotos.<br>- API de registro, asignación y workflow de estados de hallazgos.<br>- Historial por luminaria y validación de cierre 10/10. | `#10`, `#11`, `#12`, `#13`, `#25`, `#31` |
| **Light-moonx4** | `@Light-moonx4` | **Backend Ruteros, Dashboard & KPIs** | - Diseño del DER y estructura modular backend (con `@JorgeCb12`).<br>- API de programación, asignación, estado e historial de recorridos.<br>- Búsqueda y seguimiento de recorridos por rutero.<br>- API de dashboard resumen y KPIs básicos. | `#8`, `#9`, `#14`, `#16`, `#25`, `#32` |
| **Emmanuel de Jesús Archibold Montaño** | `@emmanuelarchi30-alt` | **UI/UX & Frontend Lead** | - Investigación UI/UX y diseño de las **11 pantallas MVP en Figma**.<br>- App Shell Next.js, login y navegación por roles.<br>- UI de Ruteros, Mapa de luminarias (ambos lados), Formulario de inspección.<br>- UI de Hallazgos (timeline) y Dashboard/Historial/Exportación. | `#4`, `#18`, `#19`, `#20`, `#21`, `#22`, `#24`, `#30` |

---

## 📂 Estructura Documental y de Gobernanza del Repositorio

```bash
capstone_project/
├── .agents/                          # Reglas y skills operativas para agentes de IA
│   ├── rules/                        # Política mandatoria anti-code-drift
│   └── skills/team-concurrency-guard/# Protocolo de no-colisión por módulo y ramas
├── .atl/                             # Registro de skills e índice generado por gentle-ai
├── .github/                          # CODEOWNERS, workflows de CI y plantilla de PR
├── documentation/                    # Suite documental oficial de LampPatrol
│   ├── 04_product_backlog.md         # Product Backlog completo (32 ítems #3-#34, tags, criterios)
│   ├── 05_sprint_backlog_detallado.md# Sprint Backlog táctico (subtasks, SP, responsables, checkpoints)
│   ├── canonical/                    # Especificaciones maestras (arquitectura, DER, 11 pantallas MVP)
│   ├── adr/                          # Architecture Decision Records (ADR-001, ADR-002...)
│   ├── changelog/                    # Bitácoras diarias de avance
│   └── done/                         # Evidencias obligatorias por módulo al cerrar cada ítem
├── rules/                            # Políticas vinculantes de código y ADRs
│   ├── 01_anti_code_drift_policy.md  # Desarrollo Document-First
│   └── 02_adr_workflow_and_governance.md
└── README.md
```

---

## 📖 Suite Documental Oficial

- 👉 [04. Product Backlog Oficial](documentation/04_product_backlog.md) *(32 ítems de backlog `#3`–`#34`, etiquetas oficiales, dependencias y criterios de aceptación)*
- 👉 [05. Sprint Backlog Detallado](documentation/05_sprint_backlog_detallado.md) *(Desglose operativo de subtasks `ST-*`, Story Points, Sprints 1–4 y protocolo de verificación)*
- [01. Arquitectura General y Plan de Proyecto](documentation/canonical/01_arquitectura_general_y_plan_proyecto.md)
- [02. Modelo de Datos (DER) y Reglas de Negocio](documentation/canonical/02_modelo_datos_y_reglas_negocio.md)
- [03. Arquitectura Frontend y 11 Pantallas MVP](documentation/canonical/03_arquitectura_frontend_y_pantallas_mvp.md)
- [ADR-001: Stack Fullstack Next.js + PostgreSQL](documentation/adr/ADR-001-stack-nextjs-postgresql-monorepo.md)
- [ADR-002: Flujo de Ramas, CI y CODEOWNERS](documentation/adr/ADR-002-flujo-ramas-ci-codeowners.md)
- [Regla 01: Política Anti-Code Drift](rules/01_anti_code_drift_policy.md)
- [Regla 02: Gobernanza de ADRs](rules/02_adr_workflow_and_governance.md)

---

## 🔄 Protocolo de Contribución y Flujo Git

1. Partir siempre de `develop` actualizado:
   ```bash
   git checkout develop && git pull origin develop
   ```
2. Crear la rama oficial del ítem según el Backlog:
   ```bash
   git checkout -b feat/<modulo>-<id>-<descripcion-corta>
   ```
3. Registrar evidencia en `documentation/done/<modulo>/` y abrir Pull Request hacia `develop` vinculando `Closes #<issue>` para revisión de `@ronyrdl`.
4. Solo `develop` puede fusionarse hacia `main` (validado automáticamente por GitHub Actions).
