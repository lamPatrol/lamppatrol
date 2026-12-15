# 02. Modelo de Datos Canónico (DER) y Reglas de Negocio — LampPatrol
> **Fuentes de Verdad:** Issues `#25 [ID-04]`, `#26 [ID-05]`, `#7 [PB-05]`, `#10 [PB-08]`, `#11 [PB-09]`, `#12 [PB-10]`, `#30 [ID-16]`, `#31 [ID-20]`  
> **Estado:** Especificación Vinculante

---

## 1. Principios del Modelo Entidad-Relación (DER)

1. **Separación entre Ruta y Recorrido Asignado (`#25 [ID-04]`):**
   - Una **Ruta** representa la definición base o plantilla territorial (sector, zona, conjunto de luminarias).
   - Un **Recorrido** (`rutero_asignado` / ejecución) representa la asignación operativa de una ruta en una **fecha programada** hacia un **rutero responsable**, con su propio estado de ejecución (`pendiente`, `en proceso`, `completado`).
2. **Cardinalidad de Inspecciones y Anomalías:**
   - Una luminaria puede recibir más de una revisión dentro de un recorrido o en distintos recorridos históricos, garantizando trazabilidad sin duplicar innecesariamente reportes de anomalía si ya existe uno abierto vinculado.
3. **Catálogo Territorial e Inventario Histórico de Barranquilla (`#26 [ID-05]`, `#7 [PB-05]`):**
   - Catálogos normalizados para: `sectores`, `zonas`, `barrios`, `tipos_inspeccion`, `categorias_hallazgo` y `estados_hallazgo`.
   - Validación previa del inventario estadístico de luminarias de Barranquilla: verificación de vigencia, sistema de coordenadas geográficas, identificación del lado de la vía (ambos costados) y aislamiento de coordenadas dudosas o códigos ausentes antes del seed en PostgreSQL.

---

## 2. Entidades Principales del Esquema PostgreSQL

```mermaid
erDiagram
    USERS ||--o{ RECORRIDOS : "tiene asignados"
    ROLES ||--o{ USERS : "clasifica"
    SECTORES ||--o{ BARRIOS : "agrupa"
    SECTORES ||--o{ LUMINARIAS : "contiene"
    RUTAS ||--o{ RUTA_LUMINARIAS : "incluye"
    LUMINARIAS ||--o{ RUTA_LUMINARIAS : "pertenece"
    RUTAS ||--o{ RECORRIDOS : "instancia por fecha"
    RECORRIDOS ||--o{ INSPECCIONES : "registra"
    LUMINARIAS ||--o{ INSPECCIONES : "es evaluada en"
    INSPECCIONES ||--o{ FOTOS : "adjunta"
    INSPECCIONES ||--o| HALLAZGOS : "puede generar"
    HALLAZGOS ||--o{ SEGUIMIENTO_HALLAZGOS : "registra historial"
    SEGUIMIENTO_HALLAZGOS ||--o{ FOTOS : "evidencia"
```

---

## 3. Reglas de Negocio Inmutables

### 3.1. Inspección desde Mapa (Ambos Lados de la Vía — `#30 [ID-16]`)
- El mapa interactivo renderiza las luminarias asignadas al recorrido mostrando ambos lados de la vía.
- **Tocar un punto en el mapa** abre el código, ubicación y ficha de la luminaria **sin contar una visita** ni registrar inspección automática.
- Toda inspección puede cerrarse con dos salidas explícitas:
  - **`Sin anomalías`** (`sin_hallazgo = true`)
  - **`Reportar anomalía`** (crea un hallazgo vinculado a la inspección).

### 3.2. Regla de Cierre de Recorrido 10/10 (`#31 [ID-20]`)
- Para finalizar un recorrido activo desde el mapa o API:
  - Si existen luminarias asignadas sin revisión registrada (ej. **9 de 10 revisadas**), el backend y la UI **bloquean el cierre** indicando las luminarias pendientes.
  - Cuando el **100% de las luminarias asignadas** tienen revisión registrada (**10 de 10**), se permite finalizar el recorrido **incluso si existen anomalías reportadas**.
  - Al finalizar, la ruta/recorrido pasa a estado `completado` y el rutero queda habilitado para iniciar otro recorrido.

### 3.3. Máquina de Estados de Hallazgos (`#12 [PB-10]`)
Todo hallazgo sigue el flujo controlado con registro obligatorio de `autor` y `timestamp` en cada transición:

```mermaid
stateDiagram-v2
    [*] --> pendiente: Registro desde inspección (#11 PB-09)
    pendiente --> en_seguimiento: Asignación / acción inicial (#12 PB-10)
    en_seguimiento --> atendido: Evidencia de reparación / intervención
    atendido --> cerrado: Validación final de cierre
```

- Estados canónicos: `pendiente`, `en seguimiento`, `atendido`, `cerrado`.
- Cada acción de seguimiento permite registrar notas de avance y adjuntar fotografías de evidencia.
