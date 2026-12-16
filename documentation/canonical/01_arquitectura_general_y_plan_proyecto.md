# 01. Arquitectura General y Plan de Proyecto — LampPatrol
> **Proyecto:** LampPatrol (`lamPatrol/lamppatrol`)  
> **Propósito:** Plataforma web para programar recorridos, registrar inspecciones y dar seguimiento a hallazgos del alumbrado público  
> **Líder de Proyecto & CODEOWNER:** Ronaldo Rodriguez (`@ronyrdl`)  
> **Ventana MVP:** 15 de Diciembre de 2026 — 10 de Enero de 2027 (4 Sprints)  
> **Versión:** 1.0.0

---

## 1. Visión Ejecutiva del Producto

**LampPatrol** digitaliza y controla de punta a punta la operación de inspección del alumbrado público (con foco inicial en el inventario histórico de luminarias de **Barranquilla**):

1. **Programación y Seguimiento de Ruteros:** Creación de rutas por sector/fecha, asignación a ruteros y monitoreo en tiempo real por estado (`pendiente`, `en proceso`, `completado`).
2. **Inspección Georreferenciada en Campo:** Mapa interactivo móvil que distingue luminarias a **ambos lados de la vía**, permite consultar fichas sin alterar visitas, registrar inspecciones con fotografía y geolocalización opcional, y aplica la **regla de cierre 10/10**.
3. **Gestión Integral de Hallazgos:** Registro de anomalías vinculadas a una inspección, asignación de responsable de seguimiento, adjunto de evidencias y máquina de estados auditable (`pendiente` $\rightarrow$ `en seguimiento` $\rightarrow$ `atendido` $\rightarrow$ `cerrado`).
4. **Visibilidad Administrativa y Reportes:** Dashboard filtrable por período, sector y responsable; historial cronológico por luminaria; exportación consolidada (Excel/CSV o PDF) e indicadores KPI.

---

## 2. Arquitectura Técnica de Alto Nivel

```mermaid
flowchart TD
    subgraph USERS["Roles de Usuario"]
        ADMIN["Administrador / Coordinador\n(6 vistas MVP)"]
        RUTERO["Rutero / Supervisor de Campo\n(4 vistas MVP)"]
    end

    subgraph NEXTJS["Aplicación Web Fullstack (Next.js + TypeScript)"]
        UI["Frontend Responsivo\nApp Shell, Mapa, Formularios, Dashboard"]
        AUTH["Middleware Auth & RBAC\nSesiones / Permisos por Rol"]
        API["Next.js Route Handlers (API REST)\nRuteros, Inspecciones, Hallazgos, Catálogos, Reportes"]
    end

    subgraph DATA["Persistencia y Almacenamiento"]
        PG[("PostgreSQL\nDER LampPatrol + Catálogos Barranquilla")]
        MEDIA["Almacenamiento de Evidencia Fotográfica\n(URLs persistidas en PostgreSQL)"]
    end

    ADMIN --> UI
    RUTERO --> UI
    UI --> AUTH --> API
    API --> PG
    API --> MEDIA
```

---

## 3. Equipo de Ingeniería y Organización por Células (Squads)

| Integrante | Usuario GitHub | Rol Principal | Célula / Módulos (`Single-Area Ownership`) |
| :--- | :--- | :--- | :--- |
| **Ronaldo Rodriguez** | `@ronyrdl` | **Líder de Proyecto, CODEOWNER, DevOps & QA Lead** | Gobierno del repositorio, CI/CD (`validate-branch.yml`, ESLint/TS/Build), Discord, Docs y QA E2E (`setup`, `docs`, `qa`) |
| **Elian David Rivera Guaca** | `@aZian10` | **Arquitectura Base, Auth/RBAC & Datos Barranquilla** | Setup Next.js + PostgreSQL, Auth/RBAC, CRUD Ruteros, Catálogos/Seed, Validación inventario Barranquilla, Exportación Backend (`setup`, `auth`, `data`, `reports`) |
| **Jorge** | `@JorgeCb12` | **Backend Inspecciones, Hallazgos & Regla 10/10** | DER (con `@Light-moonx4`), API Inspecciones + Fotos, API Hallazgos + Workflow, Historial por Luminaria, Cierre 10/10 (`inspections`, `findings`) |
| **Light-moonx4** | `@Light-moonx4` | **Backend Ruteros, Dashboard & KPIs** | DER (con `@JorgeCb12`), API Ruteros (creación, asignación, estado e historial), Filtro seguimiento ruteros, Dashboard Resumen & KPIs (`ruteros`, `dashboard`, `reports`) |
| **Emmanuel de Jesús Archibold Montaño** | `@emmanuelarchi30-alt` | **UI/UX & Frontend Lead** | Investigación UI/UX, Figma 11 pantallas (con `@aZian10`), App Shell, Ruteros UI, Mapa/Inspecciones UI, Hallazgos UI, Dashboard & Export UI (`design`, `frontend`) |

---

## 4. Plan de Ejecución en 4 Sprints (Tablero GitHub Project #3)

| Sprint | Ventana | Objetivo Principal | Entregables Clave |
| :--- | :--- | :--- | :--- |
| **Sprint 1** | 15 Dic — 21 Dic 2026 | Fundaciones, CI/CD, Diseño UI/UX, DER, Inventario, Auth y App Shell | `#3`, `#4`, `#5`, `#6`, `#7`, `#8`, `#18`, `#23`, `#24`, `#25`, `#26`, `#27`, `#28`, `#33`, `#34` |
| **Sprint 2** | 22 Dic — 28 Dic 2026 | Core Operativo: Ruteros, Mapa, Inspecciones, Regla 10/10 y Hallazgos | `#9`, `#10`, `#11`, `#12`, `#19`, `#20`, `#21`, `#29`, `#30`, `#31`, `#32` |
| **Sprint 3** | 29 Dic 2026 — 04 Ene 2027 | Analítica, Historial por Luminaria, Dashboard, Exportación y KPIs | `#13`, `#14`, `#15`, `#16`, `#22` |
| **Sprint 4 / QA** | 05 Ene — 10 Ene 2027 | Pruebas E2E, Triaje de Bugs P0 y Release a Producción (Meta: 10 Ene) | `#17` |
