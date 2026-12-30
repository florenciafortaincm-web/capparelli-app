# Catálogo de layouts

_Actualizado el 30/12/2026, después de la depuración aprobada (ADR-008) y de agregar los carruseles (ADR-009). Datos tomados de `SLAYS`, `TNAMES`, `minPh`, `slots`, `FAM` y `CAR_TYPES` en `index.html`._

## Historias 9:16 (1080×1920): 11 layouts
El orden en la app es P, K, M, H, L, G, B, D, I, N y R. P es el layout por defecto.

| ID | Nombre | Fondo | Fotos | Familia | Uso | Grilla |
|---|---|---|---|---|---|---|
| P | Hero+3 mini | Oscuro | 4 | four | Presentación general con 4 fotos; el título va sobre la foto y el badge es una etiqueta | ✔ |
| K | 1+3 cols | Claro | 4 | four | 4 fotos sobre fondo claro con la info ordenada | ✔ |
| M | Iconos centr. | Claro | 3 | three | 3 fotos con la info centrada y los íconos grandes | ✔ |
| H | Collage | Claro | 3 | three | Cabecera blanca con título y precio, 2 fotos y una panorámica. **Usar el logo en "Oscuro"** o moverlo | ✔ |
| L | Barra feat. | Oscuro | 2 | two | 2 fotos, la dirección destacada y una barra amarilla de características | — |
| G | Split claro | Claro | 2 | two | Cabecera blanca, foto grande y split de info + foto (sin barra de agentes). **Usar el logo en "Oscuro"** o moverlo | — |
| B | Foto+Info | Oscuro | 1 | single | La pieza base de 1 foto | — |
| D | Pantalla full | Foto | 1 | bleed | Foto completa con degradé; la que mejor muestra la foto | — |
| I | Ghost | Foto | 1 | bleed | Características como protagonistas (caja en 2 columnas) | — |
| N | Hero editorial | Foto | 1 | editorial | Tarjeta blanca flotante, con el mejor contraste para el precio | — |
| R | Minimal | Foto | 1 | minimal | Pieza de impacto o adelanto: operación, tipo y precio | — |

### Layouts eliminados (30/12/2026)
G y H se eliminaron y se restauraron el mismo día: la franja blanca se resuelve con el logo en modo oscuro o moviéndolo.
| ID | Motivo |
|---|---|
| A | Casi igual a P, que tiene la foto más grande |
| C | Columna derecha angosta con fotos verticales |
| E | Idéntico a B en el código |
| F | 2 fotos verticales lado a lado: no se aprecian |
| J | Sin agentes quedaba igual a P |
| O | Recortaba la foto en vertical (≈30 % de una foto horizontal) |

Si un preset, favorito o reciente apunta a un layout eliminado, se reemplaza por P.

## Carruseles del feed (todas las slides 1080×1080, máximo 20)
Las fotos se usan en el orden elegido en "Fotos": cada miniatura tiene los botones ‹ › y un número de orden. El archivo de cada slide se descarga como `op-tipo-direccion_NN.jpg`.

| Tipo | Secuencia | Fotos mín. | Requisitos |
|---|---|---|---|
| Clásico | Portada con datos → una foto por slide (con texto "Ambiente N" o el rótulo cargado) → cierre | 1 | — |
| Tour por ambientes | Portada a sangre → fotos con su rótulo (sin texto si no hay rótulo) → características → cierre | 3 | — |
| Datos primero | Portada con datos → características → 2 fotos horizontales apiladas → resto de fotos → cierre | 3 | 3 características cargadas |
| Collage | Portada a sangre → grilla de 3 → foto → grilla de 4 → (se repite) → cierre | 4 | — |
| Precio destacado | Portada con precio grande → foto → características con precio → resto de fotos → cierre | 2 | Precio cargado |
| Minimal | Portada a sangre → fotos limpias sin texto → cierre | 2 | — |

### Tipos de slide
| Slide | Componente | Contenido |
|---|---|---|
| Portada con datos | `FeedCover` | Foto, línea de acento e InfoInner compacto (ahora cuadrada) |
| Portada a sangre | `FeedCoverFull` | Foto completa, badge, tipo en operación, dirección y "Deslizá →" |
| Portada con precio | `FeedCoverPrice` | Foto y banda oscura con el precio grande en amarillo, más expensas |
| Foto | `FeedSlide` | Foto completa con rótulo opcional (`plain` sin texto si no hay rótulo) |
| 2 fotos | `FeedDuo` | 2 fotos horizontales apiladas con una línea amarilla |
| Grilla | `FeedGrid` | 3 fotos (1 grande arriba y 2 abajo) o 4 fotos (2×2) |
| Características | `FeedData` | Fondo oscuro, íconos en círculos y precio opcional |
| Cierre | `FeedCTA` | Logo, "Agendá tu visita", "Consultanos por mensaje directo", dirección y matrícula |

Ninguna slide pone 2 fotos verticales lado a lado. Las grillas recortan con encuadre de portada (`PhotoSlot`), y cada foto se puede reencuadrar con zoom y arrastre.

## Galería (desactivada)
`GalA` (4 fotos), `GalB` (pantalla completa) y `GalH` (4 horizontales) siguen en el código, pero la pestaña está oculta (ADR-010).
