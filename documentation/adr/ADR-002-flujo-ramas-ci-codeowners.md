# ADR-002: Flujo de Ramas Protegido, CI Automatizado y Revisión por CODEOWNERS
> **Estado:** Aceptado  
> **Fecha:** 15 de Diciembre de 2026  
> **Autores:** Ronaldo Rodriguez (`@ronyrdl`)  
> **Aprobador:** Ronaldo Rodriguez (`@ronyrdl`)

---

## 1. Contexto y Problema

Con 5 desarrolladores trabajando en paralelo sobre un mismo repositorio Next.js, es indispensable evitar integraciones directas a `main`, detectar errores de tipado o compilación antes de fusionar y asegurar una revisión centralizada.

---

## 2. Alternativas Evaluadas

- **Opción A (GitFlow ligero: `feature/*` $\rightarrow$ `develop` $\rightarrow$ `main` con GitHub Actions + CODEOWNERS):**
  - Ya iniciado en `.github/CODEOWNERS`, rama `chore/github-actions` (`.github/workflows/validate-branch.yml`) y rama `chore/pr-template`.
- **Opción B (Trunk-based directo a `main`):** Mayor riesgo de romper producción antes de la entrega del 10 de Enero.

---

## 3. Decisión Adoptada

1. Toda rama de trabajo parte de `develop` y se integra por Pull Request hacia `develop` usando `.github/pull_request_template.md` (`#33 [ID-26]`) y las convenciones de `CONTRIBUTING.md` (`#34 [ID-27]`).
2. La rama `main` solo acepta Pull Requests cuyo origen sea `develop` del mismo repositorio (`validate-branch.yml` en `#27 [ID-06]`).
3. Todo Pull Request ejecutará validaciones automáticas de ESLint, TypeScript y build de Next.js junto con revisión obligatoria de `@ronyrdl` (`CODEOWNERS`, `#28 [ID-08]`).
4. El workflow `.github/workflows/pr-automation.yml` automatiza la trazabilidad completa del ciclo de vida (limitando las escrituras de `pull_request_target` a eventos y participantes autorizados del repositorio):
   - Al crear una rama o abrir un PR en borrador (`Draft`) asociado a un issue abierto (`Refs #N`, `PB-XX`, `FE-XX`, `ID-XX`), pasa su estado en Project #3 a `In Progress` sin reabrir ni reasignar incidencias ya cerradas (la reapertura siempre es intencional).
   - Al abrir o marcar un PR listo para revisión, asigna el PR al autor, solicita revisión automática a `@ronyrdl`, conserva `Refs #N` como referencia informativa sin inyectar `Closes #N` automáticamente y mueve el estado de las incidencias abiertas vinculadas en Project #3 a `In Review`.
   - Al fusionarse el PR tras validar que todas las comprobaciones requeridas finalizaron satisfactoriamente (conservando el estado y registrando el motivo si hay checks pendientes, fallidos, faltantes o error de consulta), cierra únicamente los issues con instrucción explícita de cierre (`Closes/Fixes/Resolves #<issue>`) y los mueve a `Done` en Project #3 (requiere secreto `PROJECT_TOKEN` con permiso `project` y/o workflows integrados activos en GitHub Project #3).

---

## 4. Consecuencias

### Positivas:
- Cero regresiones de build o tipado en `develop` y `main`.
- Trazabilidad completa entre cada PR y su Issue (`Closes #<numero>`).
### Negativas / Mitigaciones:
- Un único `CODEOWNER` (`@ronyrdl`) puede convertirse en cuello de botella en cierres de sprint: se mitiga mediante entregas tempranas, PRs pequeños por módulo y reportes claros en `documentation/done/`.

---

## 5. Documentos Afectados
- `rules/01_anti_code_drift_policy.md`
- `.agents/skills/team-concurrency-guard/SKILL.md`
- `documentation/04_product_backlog.md` (`#27 [ID-06]`, `#28 [ID-08]`, `#33 [ID-26]`, `#34 [ID-27]`)
