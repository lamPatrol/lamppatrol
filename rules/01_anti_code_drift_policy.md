# Regla 01: Política Estricta Anti-Code Drift y Desarrollo "Document-First"
> **Ámbito:** Obligatorio para todos los miembros del equipo y agentes de desarrollo del Proyecto LampPatrol  
> **Autoridad de Revisión (CODEOWNERS):** Ronaldo Rodriguez (`@ronyrdl`)  
> **Estado:** Activa e Inmutable

---

## 1. Principio Fundamental: Cero "Code Drift"

En **LampPatrol**, **la documentación es la especificación ejecutiva vinculante**. Se define **Code Drift** como cualquier discrepancia entre el código implementado en Next.js / PostgreSQL y lo estipulado en la suite documental oficial (`documentation/` y `documentation/adr/`).

### ⚠️ Regla de Oro
> **ESTÁ PROHIBIDO INTRODUCIR CAMBIOS ESTRUCTURALES EN CÓDIGO O BASE DE DATOS QUE CONTRADIGAN O DESFASEN LA DOCUMENTACIÓN.**  
> Toda funcionalidad, endpoint, tabla o pantalla no respaldada por el backlog o un documento canónico actualizado será observada o rechazada en revisión de Pull Request.

---

## 2. Protocolo Obligatorio: "Document First, Code Second"

```mermaid
flowchart LR
    PASO1["1. Evaluar Impacto en Documentación\n(ADR o Documento Canónico)"] --> PASO2["2. Modificar / Crear Documentación\n(En la misma rama o PR previo)"]
    PASO2 --> PASO3["3. Implementar Código y Tests\n(Referenciando #Issue y Doc Oficial)"]
```

### Paso 1: Identificación del Impacto Documental

| Si el cambio afecta a... | Documento Obligatorio a Actualizar Primero |
| :--- | :--- |
| **Decisiones de arquitectura, stack, ORM, mapas o CI/CD** | Crear o actualizar un **ADR** en `documentation/adr/ADR-XXX-...` |
| **Entidades DER, catálogos, regla 10/10 o estados de hallazgos** | Actualizar `documentation/canonical/02_modelo_datos_y_reglas_negocio.md` |
| **Las 11 pantallas MVP, mapa de luminarias o navegación por roles** | Actualizar `documentation/canonical/03_arquitectura_frontend_y_pantallas_mvp.md` |
| **Arquitectura general, roles del equipo o alcance de Sprints** | Actualizar `documentation/canonical/01_arquitectura_general_y_plan_proyecto.md` |
| **Criterios de aceptación, dependencias o responsables** | Actualizar `documentation/04_product_backlog.md` y el Issue en GitHub |

### Paso 2: Actualización Documental y Trazabilidad
- Registrar primero el ajuste en el documento correspondiente o mediante un nuevo ADR.
- Referenciar el Issue oficial (`Closes #<numero>`) y el documento o ADR en la descripción del PR.

---

## 3. Criterios de Bloqueo en Pull Requests

Un Pull Request hacia `develop` o `main` será rechazado si incurre en alguna de las siguientes faltas:

1. **Ruptura de Flujo de Ramas:** Intentar hacer merge directo a `main` desde una rama distinta a `develop` (bloqueado por `.github/workflows/validate-branch.yml`).
2. **Fallos de Calidad:** Errores de ESLint, errores de tipado en TypeScript o fallos en `next build`.
3. **Desfase de Reglas de Negocio:** Permitir cerrar un recorrido con menos del 100% de luminarias revisadas (violación de regla 10/10), contar una visita solo al tocar el marcador en mapa, o saltar estados obligatorios en hallazgos (`pendiente -> en seguimiento -> atendido -> cerrado`).
4. **Omisión de ADR:** Cambiar tecnologías base (PostgreSQL, Next.js, estrategia de almacenamiento de fotos o auth) sin ADR documentado.
5. **Falta de Evidencia:** No adjuntar el archivo de entrega en `documentation/done/[modulo]/` cuando se cierra una Historia de Usuario.

---

## 4. Registro de Entregas y Verificación (`documentation/done/`)

Cada vez que una Historia de Usuario o Tarea sea finalizada:
1. Crear su reporte bajo `documentation/done/[modulo]/[modulo]-[id]-[nombre].md`.
2. Incluir referencia al Issue `#N`, verificación de criterios de aceptación, archivos modificados y comandos de validación ejecutados.

---

## 5. Política Obligatoria de Integración vía Pull Requests (PR)

1. **Prohibición de Merge Directo:** Todo código hacia `develop` o `main` debe transitar por Pull Request en GitHub usando `.github/pull_request_template.md`.
2. **Revisión Obligatoria:** Todo PR requiere aprobación según `CODEOWNERS` (`@ronyrdl`).
