# Restricción Mandatoria: Verificación Previa de Reglas y Lógica de Negocio en Documentación
> **Ámbito:** Vinculante para todo agente de IA y desarrollador en el repositorio **LampPatrol**  
> **Autoridad Técnica:** Ronaldo Rodriguez (`@ronyrdl` — CODEOWNER & Líder de Proyecto)  
> **Política:** Cero Code Drift — *Document First, Code Second*

---

## ⚠️ RESTRICCIÓN BLOQUEANTE DE DESARROLLO

**ESTÁ TERMINANTEMENTE PROHIBIDO CREAR O MODIFICAR CÓDIGO EN `src/` O ESQUEMAS DE BASE DE DATOS SIN ANTES CONSULTAR Y VALIDAR LAS REGLAS Y CONTRATOS CANÓNICOS EN `rules/` Y `documentation/`.**

Cualquier cambio implementado sin respaldo previo en la documentación aprobada o en un ADR será **rechazado en el Pull Request** por `CODEOWNERS` (`@ronyrdl`).

---

## 1. Protocolo Obligatorio Previo a Cualquier Acción Técnica

Antes de escribir código o abrir una rama, el agente o desarrollador debe ejecutar este ciclo de validación:

```mermaid
flowchart TD
    A["1. Identificar Requerimiento en Backlog\n(documentation/04_product_backlog.md)"] --> B["2. Leer Reglas & Lógica Canónica\n(rules/ & documentation/canonical/)"]
    B --> C{"¿El cambio requiere\nalterar el DER, reglas 10/10 o stack?"}
    C -- Sí --> D["3. DETENERSE: Actualizar Documentación o Crear ADR\n(Obtener aprobación de @ronyrdl)"]
    D --> E["4. Implementar Código en src/\n(Single-Area Ownership & Validaciones)"]
    C -- No --> E
    E --> F["5. Registrar Entrega en documentation/done/[area]/\ny actualizar changelog"]
```

---

## 2. Resumen de Reglas Canónicas y Fuentes de Verdad

### 📌 2.1. Política Anti-Code Drift (`rules/01_anti_code_drift_policy.md`)
- **Document-First:** La documentación no es un registro posterior; es la especificación ejecutiva vinculante.
- **Prohibición de *Hidden Features*:** No se permiten endpoints, tablas, columnas o flujos de estado que no figuren en las especificaciones canónicas.
- **Contratos de Datos:** Entidades de PostgreSQL, estados de recorrido y transiciones de hallazgos deben coincidir exactamente con la documentación.

### 📌 2.2. Gobernanza de Decisiones Técnicas (`rules/02_adr_workflow_and_governance.md`)
- Todo cambio estructural (ORM, almacenamiento de fotografías, librería de mapas, proveedor de autenticación o motor de exportación) exige un Architecture Decision Record en `documentation/adr/` numerado correlativamente (desde `ADR-003`).

### 📌 2.3. Lógica de Negocio Inmutable (`documentation/canonical/02_modelo_datos_y_reglas_negocio.md`)
- **Separación Ruta vs. Recorrido:** El modelo distingue la definición de ruta/sector de un recorrido asignado por fecha a un rutero.
- **Regla de Cierre 10/10 (`#31 [ID-20]`):** Un recorrido activo solo puede cerrarse cuando el 100% de las luminarias asignadas tienen revisión registrada (9 de 10 bloquea el cierre; 10 de 10 permite finalizar aunque existan anomalías).
- **Inspección vs. Consulta de Ficha (`#30 [ID-16]`):** Tocar una luminaria en el mapa abre su código, ubicación y ficha sin contabilizar automáticamente una visita hasta registrar la revisión.
- **Flujo de Estados de Hallazgos (`#12 [PB-10]`):** `pendiente` $\rightarrow$ `en seguimiento` $\rightarrow$ `atendido` $\rightarrow$ `cerrado`, registrando autor y marca temporal en cada transición.

### 📌 2.4. Protocolo de Concurrencia de Ramas & Obligatoriedad de PR (`.agents/skills/team-concurrency-guard/SKILL.md`)
- **Single-Area Ownership:** Respetar la propiedad por módulo asignada en el Backlog.
- **Ramas Oficiales:** Partir siempre de `develop` y usar el formato `feat/<modulo>-<id>-<nombre-corto>` (o `chore/...`, `docs/...`, `fix/...`).
- **PROHIBICIÓN DE MERGE DIRECTO:** Ningún integrante puede hacer merge directo a `main` ni a `develop` sin Pull Request aprobado. Solo `develop` puede integrarse a `main` (`validate-branch.yml`).
- **Registro Obligatorio:** Toda historia o tarea terminada debe generar su reporte de evidencias en `documentation/done/[area]/[area]-[nombre]-[id].md` antes de solicitar revisión.

---

## 3. Matriz de Verificación Documental Rápida

| Si vas a tocar... | Debes verificar obligatoriamente primero... |
| :--- | :--- |
| Arquitectura general, roles o Sprints | [`documentation/canonical/01_arquitectura_general_y_plan_proyecto.md`](../../documentation/canonical/01_arquitectura_general_y_plan_proyecto.md) |
| Modelo DER, luminarias Barranquilla o regla 10/10 | [`documentation/canonical/02_modelo_datos_y_reglas_negocio.md`](../../documentation/canonical/02_modelo_datos_y_reglas_negocio.md) y [`documentation/adr/ADR-001-...`](../../documentation/adr/ADR-001-stack-nextjs-postgresql-monorepo.md) |
| Pantallas MVP, mapa interactivo o formularios UI | [`documentation/canonical/03_arquitectura_frontend_y_pantallas_mvp.md`](../../documentation/canonical/03_arquitectura_frontend_y_pantallas_mvp.md) |
| Flujo Git, CI/CD o CODEOWNERS | [`documentation/adr/ADR-002-flujo-ramas-ci-codeowners.md`](../../documentation/adr/ADR-002-flujo-ramas-ci-codeowners.md) |
| Historias, criterios y etiquetas | [`documentation/04_product_backlog.md`](../../documentation/04_product_backlog.md) |
| Subtasks, Story Points y asignación | [`documentation/05_sprint_backlog_detallado.md`](../../documentation/05_sprint_backlog_detallado.md) |
| Políticas del Repositorio | [`rules/01_anti_code_drift_policy.md`](../../rules/01_anti_code_drift_policy.md) y [`rules/02_adr_workflow_and_governance.md`](../../rules/02_adr_workflow_and_governance.md) |
