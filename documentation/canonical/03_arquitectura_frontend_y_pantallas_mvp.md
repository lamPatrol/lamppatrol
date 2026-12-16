# 03. Arquitectura Frontend y las 11 Pantallas del MVP — LampPatrol
> **Fuentes de Verdad:** Issues `#4 [PB-02]`, `#24 [ID-03]`, `#18 [FE-01]`, `#19 [FE-02]`, `#20 [FE-03]`, `#21 [FE-04]`, `#22 [FE-05]`, `#30 [ID-16]`, `#31 [ID-20]`, `#32 [ID-22]`  
> **Responsable UI/UX:** Emmanuel Archibold (`@emmanuelarchi30-alt`) & Elian Rivera (`@aZian10` en Figma)

---

## 1. Principios de Experiencia de Usuario (Mobile-First en Campo + Consola Admin)

1. **Responsive Mobile-Friendly:** Las vistas del **Rutero** están diseñadas para uso en terreno desde dispositivo móvil (botones táctiles amplios, captura directa de cámara/foto, mapa claro de ambos lados de la vía y captura opcional de geolocalización).
2. **Consola Administrativa:** Las vistas del **Administrador** optimizan la planificación de rutas, seguimiento por rutero, auditoría de hallazgos, dashboard analítico y exportación de reportes.
3. **Protección de Rutas por Rol:** El App Shell (`#18 [FE-01]`) restringe menús y rutas según el rol autenticado (`Administrador` vs. `Rutero`).

---

## 2. Mapa de las 11 Pantallas del MVP en Figma (`#24 [ID-03]`)

### A. Acceso Común (1 Pantalla)
1. **Login Unificado (`#18 [FE-01]`):** Autenticación por credenciales, validación de errores y redirección automática según rol.

### B. Vistas del Rutero (4 Pantallas)
2. **Mis Recorridos Asignados (`#19 [FE-02]`):** Listado de recorridos pendientes, en proceso y completados con progreso de luminarias.
3. **Mapa de Inspecciones — Ambos Lados de la Vía (`#30 [ID-16]`):** Mapa interactivo con marcadores diferenciados por costado de la vía y estado de revisión, más acción de cierre sujeta a la **regla 10/10 (`#31 [ID-20]`)**.
4. **Detalle de Luminaria (`#30 [ID-16]`):** Ficha informativa (código, ubicación, estado previo) que no registra visita al abrirse y ofrece las dos salidas explícitas: `Sin anomalías` o `Reportar anomalía`.
5. **Formulario de Inspección en Campo (`#20 [FE-03]`):** Registro de observaciones, captura/carga de fotografía, geolocalización opcional y selección de anomalía cuando aplica.

### C. Vistas del Administrador (6 Pantallas)
6. **Dashboard Resumen Administrativo (`#22 [FE-05]`):** Tarjetas y tablas resumidas filtrables por período, sector y responsable, con botón de exportación consolidada (`Excel/CSV` o `PDF`).
7. **Constructor y Asignación de Ruteros (`#19 [FE-02]`):** Creación/programación de rutas por sector, fecha, selección de luminarias y asignación de rutero.
8. **Seguimiento de Ruteros (`#32 [ID-22]`):** Filtro por rutero agrupando sus recorridos en `pendientes`, `en proceso` y `completados`.
9. **Gestión de Cuentas de Ruteros — CRUD (`#29 [ID-12]`):** Alta, consulta, edición y baja de ruteros con impacto inmediato en el selector de asignación de rutas.
10. **Lista, Detalle y Línea de Tiempo de Hallazgos (`#21 [FE-04]`):** Filtros por estado/categoría/sector, asignación de responsable, carga de notas/fotos de seguimiento y transición de estados (`pendiente -> en seguimiento -> atendido -> cerrado`).
11. **Historial Cronológico por Luminaria (`#22 [FE-05]`):** Vista dedicada por punto de iluminación mostrando todas sus inspecciones y hallazgos asociados en el tiempo.
