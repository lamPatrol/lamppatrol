# LampPatrol — Repositorio de Reglas y Gobernanza de Código
> **Control de Calidad, Prevención de Code Drift y Flujo Document-First**

---

## 📌 Propósito de esta Carpeta

Este directorio define las **reglas vinculantes de desarrollo, colaboración y arquitectura** para el equipo de ingeniería del proyecto **LampPatrol** (*Plataforma web para programar recorridos, registrar inspecciones y dar seguimiento a hallazgos del alumbrado público*).

El objetivo primordial es **eliminar el Code Drift**: evitar que el código diverja del modelo de datos, las 11 pantallas MVP o las reglas operativas de campo (como la regla 10/10, la distinción ruta/recorrido y el flujo de estados de hallazgos).

---

## 📜 Índice de Reglas Oficiales

| Archivo | Título de la Regla | Resumen Ejecutivo |
| :--- | :--- | :--- |
| [`01_anti_code_drift_policy.md`](01_anti_code_drift_policy.md) | **Política Estricta Anti-Code Drift (Document-First)** | Prohíbe cambios de código desfasados del DER, del backlog o de la lógica de negocio. Obliga al ciclo *Document First $\rightarrow$ Code Second*. |
| [`02_adr_workflow_and_governance.md`](02_adr_workflow_and_governance.md) | **Gobernanza y Ciclo de Vida de ADRs** | Define cuándo es obligatorio registrar un Architecture Decision Record, su plantilla oficial y el protocolo de revisión técnica. |

---

## 🚦 Checklist Rápido antes de Abrir un Pull Request

Antes de enviar un PR hacia `develop` o solicitar revisión a `CODEOWNERS` (`@ronyrdl`), verifica:

- [ ] ¿La tarea corresponde a un Issue oficial (#3–#34) y cumple sus criterios en [`documentation/04_product_backlog.md`](../documentation/04_product_backlog.md)?
- [ ] Si modificaste el modelo de datos, ¿actualizaste primero [`documentation/canonical/02_modelo_datos_y_reglas_negocio.md`](../documentation/canonical/02_modelo_datos_y_reglas_negocio.md)?
- [ ] Si cambiaste pantallas o flujos de UI, ¿están alineados con [`documentation/canonical/03_arquitectura_frontend_y_pantallas_mvp.md`](../documentation/canonical/03_arquitectura_frontend_y_pantallas_mvp.md)?
- [ ] ¿El PR referencia `Closes #<issue>` usando `.github/pull_request_template.md`?
- [ ] ¿Se redactó el reporte de entrega correspondiente en `documentation/done/[modulo]/`?
- [ ] ¿Pasan en verde ESLint, verificación de tipos TypeScript y build de Next.js?
