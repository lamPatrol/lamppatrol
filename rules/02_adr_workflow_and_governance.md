# Regla 02: Gobernanza y Flujo de Registro de Decisiones de Arquitectura (ADRs)
> **Ámbito:** Obligatorio para todo cambio estructural en el Proyecto LampPatrol  
> **Autoridad de Revisión (CODEOWNERS):** Ronaldo Rodriguez (`@ronyrdl`)  
> **Estado:** Activa e Inmutable

---

## 1. ¿Qué es un ADR en LampPatrol y Cuándo es Obligatorio?

Un **Architecture Decision Record (ADR)** captura una decisión arquitectónica significativa tomada para LampPatrol, junto con su contexto, alternativas evaluadas y consecuencias técnicas.

### Es OBLIGATORIO crear un ADR cuando se pretenda:
1. **Seleccionar o cambiar tecnologías estructurales** (ORM/query builder para PostgreSQL, proveedor de mapas interactivos, estrategia de almacenamiento de fotografías, librería de exportación Excel/CSV/PDF).
2. **Modificar el modelo de autenticación o RBAC** (manejo de sesiones/tokens, middleware de permisos entre Administrador y Rutero).
3. **Alterar reglas de integridad del modelo de datos** (relación ruta vs. recorrido por fecha, cardinalidad inspección $\leftrightarrow$ hallazgo, regla 10/10).
4. **Cambiar políticas de CI/CD, ramas protegidas o despliegue** (GitHub Actions, Vercel/hosting, migraciones en producción).

---

## 2. Nomenclatura y Ubicación Obligatoria

Todo nuevo ADR debe alojarse exclusivamente en:  
`documentation/adr/`

Siguiendo numeración consecutiva estricta:  
`ADR-[NUMERO]-[nombre-descriptivo-kebab-case].md`  
*(Ejemplo: `ADR-003-almacenamiento-imagenes-inspecciones.md`)*

---

## 3. Estructura Canónica Obligatoria de un ADR

```markdown
# ADR-[NUMERO]: [Título Claro de la Decisión]
> **Estado:** Propuesto | Aceptado | Reemplazado por ADR-XXX  
> **Fecha:** [DD de Mes de AAAA]  
> **Autores:** [Nombre(s) y @usuario]  
> **Aprobador:** Ronaldo Rodriguez (@ronyrdl)

---

## 1. Contexto y Problema
- Situación técnica o de negocio que motiva la decisión.
- Restricciones de tiempo (entrega MVP 10 de Enero de 2027) y alcance.

## 2. Alternativas Evaluadas
- Opción A: Ventajas y desventajas.
- Opción B: Ventajas y desventajas.

## 3. Decisión Adoptada
- Declaración explícita, concisa e inequívoca de lo adoptado.

## 4. Consecuencias
### Positivas:
- Beneficios concretos para LampPatrol.
### Negativas / Riesgos y Mitigaciones:
- Deuda técnica asumida o riesgos y cómo se mitigan.

## 5. Documentos Afectados que Deben Actualizarse
- Lista de documentos en `documentation/` y/o issues afectados.
```

---

## 4. Estados del Ciclo de Vida de un ADR

1. **`Propuesto`:** En revisión técnica por el equipo.
2. **`Aceptado`:** Aprobado por el equipo y `CODEOWNERS` (`@ronyrdl`). Pasa a ser vinculante.
3. **`Reemplazado (Superseded)`:** Sustituido por un ADR posterior. Nunca se borra el ADR antiguo para preservar la trazabilidad histórica.
