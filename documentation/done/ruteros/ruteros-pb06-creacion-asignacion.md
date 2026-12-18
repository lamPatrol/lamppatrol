# PB-06 · Creación y asignación de recorridos · En progreso

[Issue #8](https://github.com/lamPatrol/lamppatrol/issues/8) · Backlog 13 · Sprint 1 · P0, backend, ruteros  
Responsable @Light-moonx4 · Revisión @aZian10  
Rama prevista feat/ruteros-pb06-creacion-asignacion-api. Esta copia carece de .git y no se pudo verificar la rama.
Referencias en documentation/canonical/01, 02 y 03, backlogs 04 y 05 y ADR-003.

## Alcance y control de cambios

- [x] Separar plantilla reutilizable y ejecución por fecha y responsable.
- [x] Validar inventario completo, responsable y permisos en servicios.
- [x] Mantener DER, migraciones, regla 10/10 y estados existentes.
- [ ] Integrar PB-04 y comprobar 401, 403 y acceso ADMIN con sesiones reales.
- [ ] Probar con catálogo PB-05 y PostgreSQL, incluidos rollback y concurrencia. Pendientes build y revisión.

## Archivos y flujo

Los controladores oficiales están en src/app/api/routes y src/app/api/ruteros, con detalle en [id]/route.ts.
Se retiró el alias en español tras comprobar que no había consumidores locales.
La lógica compartida está en src/lib/ruteros/.
route.types.ts define entradas y resultados. route.validator.ts convierte unknown y filtros.
route.errors.ts contiene RouteError. route.service.ts autoriza y valida reglas.
route.repository.ts encapsula el singleton Prisma y las transacciones.
route.http.ts gestiona sesión, JSON y respuestas. Ante errores inesperados registra un mensaje fijo
con console.error, siguiendo el endpoint de salud, y devuelve 500 sin detalles de la excepción.

El controlador pide la identidad a sessionUserId. Actualmente devuelve null y todas las operaciones
administrativas responden 401 con {"error":"Autenticación requerida."}. PB-04 debe resolver la sesión verificada
del servidor en ese punto. Nunca usar el cuerpo para identificar al actor.
Después de autenticar se valida el formato antes de abrir una transacción. asAdmin verifica users y roles
en esa misma transacción antes de ejecutar el servicio. Solo se seleccionan actividad y código de rol.
El servicio recibe el repositorio ligado a la transacción y devuelve resultados al controlador.

- Crear consulta sectors y luminarias y escribe routes y route_luminarias en una operación anidada,
  con createdById de sesión y sortOrder desde cero.
- Programar lee la plantilla y sus vínculos, revalida inventario y users/roles del rutero e inserta
  route_assignments en pendiente por defecto. El esquema requiere responsable al programar.
- Reasignar consulta también route_assignments y cambia solo assigneeId y assignedById.
  Se conserva el último administrador, sin historial. No se definieron bloqueos por estado ni por fecha.
- Consultar lee routes y route_luminarias y, para recorridos, route_assignments.
  El total refleja los vínculos actuales de la plantilla. El detalle incluye los identificadores ordenados.

Serializable agrupa autorización, lecturas y escrituras. Una excepción cancela la transacción.
P2034, P2002, P2003 y P2025 devuelven 409 para revisar datos antes de reintentar.
No hay reintentos automáticos. Una modificación posterior al commit exige nueva validación.

## Disponibilidad y decisiones pendientes

Por autorización del responsable de esta revisión, programar una plantilla con isActive=false
devuelve 400 antes de crear la asignación. La consulta y la reasignación de recorridos existentes
siguen disponibles para administradores una vez integrada PB-04. Los resúmenes y detalles incluyen isActive.

- **Propuesta pendiente de aprobación.** Permitir reasignaciones únicamente en pendiente.
  El documento canónico 02 describe los estados pero no restringe la reasignación. Actualmente
  se admite también en_proceso y completado si se cumplen las demás validaciones.
- **Zona pendiente de definición.** El documento 02 menciona la zona territorial, pero no exige
  copiar Sector.zoneId a Route.zoneId. Ambos campos son opcionales. Se ignora zoneId del cliente
  y se omite al insertar la ruta. Si se aprueba la herencia, se tomará del sector leído en la transacción.

## Prueba manual con Postman

Usar la base http://localhost:3000 con npm run dev y Content-Type application/json.
Hoy solo se puede verificar 401. Tras integrar PB-04, usar una sesión ADMIN en una base de pruebas
y sustituir los UUID ilustrativos por registros existentes. Las escrituras siguientes modificarán esa base.

1. POST /api/routes crea una plantilla. GET /api/routes lista resúmenes. GET /api/routes/{id} devuelve el detalle.

~~~json
{"name":"Centro","sectorId":"aaaaaaaa-0000-4000-8000-000000000001","luminariasIds":["aaaaaaaa-0000-4000-8000-000000000002"]}
~~~

Respuesta ilustrativa 201

~~~json
{"id":"aaaaaaaa-0000-4000-8000-000000000004","isActive":true,"name":"Centro","description":null,"sectorId":"aaaaaaaa-0000-4000-8000-000000000001","totalLuminarias":1,"routeLuminarias":[{"luminariaId":"aaaaaaaa-0000-4000-8000-000000000002","sortOrder":0}]}
~~~

2. POST /api/ruteros usa el id anterior como routeId.

~~~json
{"routeId":"aaaaaaaa-0000-4000-8000-000000000004","fechaProgramada":"2026-12-20","ruteroId":"aaaaaaaa-0000-4000-8000-000000000005"}
~~~

Respuesta ilustrativa 201

~~~json
{"id":"aaaaaaaa-0000-4000-8000-000000000007","routeId":"aaaaaaaa-0000-4000-8000-000000000004","assigneeId":"aaaaaaaa-0000-4000-8000-000000000005","scheduledDate":"2026-12-20T00:00:00.000Z","status":"pendiente","route":{"id":"aaaaaaaa-0000-4000-8000-000000000004","isActive":true,"name":"Centro","sectorId":"aaaaaaaa-0000-4000-8000-000000000001","totalLuminarias":1}}
~~~

3. GET /api/ruteros?fechaProgramada=2026-12-20 lista recorridos. Admite también sectorId y ruteroId.
   GET /api/ruteros/{id} incluye route.routeLuminarias. Usar la parte UTC de scheduledDate para mostrar el día.
4. PATCH /api/ruteros/{id} recibe otro responsable. Repetir GET y verificar que fecha y estado se mantienen.

~~~json
{"ruteroId":"aaaaaaaa-0000-4000-8000-000000000008"}
~~~

GET y PATCH exitosos devuelven 200. POST devuelve 201.
400 indica JSON o tipos inválidos, UUID incorrecto, nombre vacío, fecha civil inexistente,
lista vacía o duplicada, sector o luminaria inactivos, sector incorrecto o responsable sin rol RUTERO activo.
401 indica sesión ausente, 403 actor sin permisos, 404 registro inexistente, 409 conflicto y 500 error interno genérico.
Ejemplo 400 con sesión ADMIN y lista vacía

~~~json
{"error":"Se requiere al menos una luminaria."}
~~~

## Evidencia local del 17/12/2026

Con Node 26.13.1 se restauró el lockfile mediante npm ci --ignore-scripts --no-audit --no-fund
y se generó Prisma con npm run db:generate. npm run typecheck y npm run lint sin errores.
npm test incluye tests/ruteros.test.mts en package.json. Pasaron 34/34 pruebas (6 existentes y 28 de PB-06).
Se comprueban inactividad, recursos inexistentes, GET sin sesión, filtros inválidos, zona enviada por
el cliente y ausencia de escrituras ante rechazos de validación o permisos. Las pruebas simulan Prisma,
incluido un fallo P2034. No demuestran rollback real ni integración HTTP autenticada.
npm run build generó Prisma y falló antes de compilar la aplicación. Control de aplicaciones de Windows
bloqueó el binario SWC nativo y el intento automático de Next.js de obtener SWC WASM falló con spawn npm ENOENT.
No se ejecutaron migraciones, Docker ni test:db. FE-02 podrá consumir los contratos tras PB-04.
PB-07 conserva progreso e historial y el cierre corresponde a ID-20.
