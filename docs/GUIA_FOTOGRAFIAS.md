# Guía de fotografías STIC

## A. Fotografías ya incorporadas

| Nombre actual | Carpeta | Uso en el sitio |
|---|---|---|
| `stic-mark.webp` | `public/images/brand/` | Logotipo recortado con fondo transparente para encabezado y pie de página |
| `stic-logo.webp` | `public/images/brand/` | Archivo original del logotipo, conservado como recurso maestro |
| `conveyor-automation-line.jpg` | `public/images/services/` | Imagen principal del inicio y fabricación/automatización |
| `conveyor-curved-line.webp` | `public/images/services/` | Soluciones metalmecánicas y transportadores |
| `conveyor-white-line.jpg` | `public/images/services/` | Galería de proyectos y líneas de producción |
| `control-panel-automation.webp` | `public/images/services/` | Automatización y tableros de control |
| `industrial-installation-team.webp` | `public/images/workshop/` | Equipo técnico, Nosotros y Coaprendizaje |
| `technician-machine-maintenance.webp` | `public/images/workshop/` | Tornería, mecanizado y mantenimiento |
| `gas-system-maintenance.webp` | `public/images/workshop/` | Mantenimiento de instalaciones |
| `industrial-oven-maintenance.webp` | `public/images/workshop/` | Mantenimiento industrial y galería |
| `spacer-black-jeep-installation.webp` | `public/images/products/` | Aplicación automotriz / separadores instalados |
| `spacer-adapters-steel.webp` | `public/images/products/` | Adaptadores metálicos de acero |
| `spacer-adapters-machined.jpg` | `public/images/products/` | Detalle de piezas mecanizadas |
| `spacer-adapters-black.webp` | `public/images/products/` | Separadores negros y detalle de producto |

## B. Fotografías adicionales recomendadas

No necesitas enviar todas. Añade las que tengas y sean auténticas; si no existen, la sección puede mantenerse sin ellas hasta contar con material.

| Nombre exacto sugerido | Carpeta donde agregar | Qué debe mostrar | Dónde se utilizaría |
|---|---|---|---|
| `stic-team-portrait.webp` | `public/images/brand/` | Foto del equipo STIC, idealmente en el taller | Nosotros / pie institucional |
| `industrial-robotic-cell.webp` | `public/images/services/` | Robot industrial o celda automatizada | Automatización industrial |
| `cnc-lathe-operation.webp` | `public/images/services/` | Torno CNC o convencional trabajando | Tornería y mecanizado |
| `industrial-milling-operation.webp` | `public/images/services/` | Fresadora trabajando una pieza | Tornería y mecanizado |
| `electrical-control-panel-detail.webp` | `public/images/services/` | Tablero eléctrico ordenado, de frente y con buena luz | Automatización |
| `custom-machine-full-view.webp` | `public/images/services/` | Máquina fabricada por STIC, vista completa | Fabricación de maquinaria |
| `machine-detail-fabrication.webp` | `public/images/projects/` | Detalle de soldadura, estructura o mecanismo terminado | Proyectos |
| `conveyor-installation-client-site.webp` | `public/images/projects/` | Transportador instalado en planta, con autorización | Proyectos |
| `spacer-measurement-detail.webp` | `public/images/products/` | Separador con calibre y medidas visibles | Catálogo automotriz |
| `spacer-aluminum-finish.webp` | `public/images/products/` | Separador de aluminio acabado | Catálogo automotriz |
| `spacer-installed-wheel-closeup.webp` | `public/images/products/` | Separador instalado en rueda, toma cercana | Aplicaciones automotrices |
| `technical-training-young-people.webp` | `public/images/education/` | Jóvenes realizando práctica técnica | Coaprendizaje |
| `technical-training-women.webp` | `public/images/education/` | Mujeres participando en actividad técnica | Inclusión en Coaprendizaje |
| `welding-training-practice.webp` | `public/images/education/` | Práctica de soldadura con protección completa | Coaprendizaje |
| `lathe-training-practice.webp` | `public/images/education/` | Participante aprendiendo tornería con supervisión | Coaprendizaje |

## C. Reglas para preparar nuevas fotografías

1. Preferir JPG o WEBP, con el sujeto enfocado y buena iluminación.
2. Para banners horizontales, usar proporción aproximada 16:9 (mínimo 1600 × 900 px si es posible).
3. Para tarjetas, usar horizontal 4:3 (mínimo 1200 × 900 px).
4. Para producto automotriz, tomar fotos limpias sobre fondo neutro y mostrar frente, perfil, centro y patrón de pernos.
5. Evitar marcas de agua, capturas de WhatsApp, collages y fotos borrosas.
6. No publicar rostros de trabajadores o clientes sin autorización.
7. No incluir datos de clientes, placas de vehículos ni información confidencial.
8. No editar las piezas de forma que cambie su geometría o características técnicas.

## D. Cómo agregar una imagen nueva

1. Copiar el archivo a la carpeta indicada.
2. Mantener exactamente el nombre sugerido de esta guía.
3. Enviar el nombre del archivo y describir dónde debería aparecer.
4. Para añadirlo a una sección, se actualiza el componente correspondiente en `src/app/[locale]/...` y se mantiene la ruta de imagen centralizada.

Las carpetas `projects/` y `education/` están reservadas para ampliar la galería y el Coaprendizaje. Puedes agregar archivos allí cuando tengas nuevas fotos.
