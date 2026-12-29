# Catálogo de layouts

_21/12/2026 · Datos tomados de `SLAYS`, `TNAMES`, `minPh`, `slots` y `FAM` (`index.html:1343`, `1492`, `1589-1599`). Capturas de referencia generadas con la prueba de humo (no se versionan)._

## Historias 9:16 (1080×1920)
| ID | Nombre | Fondo | Fotos mín./slots | Familia | Contenido | Agentes | Grilla |
|---|---|---|---|---|---|---|---|
| A | Foto+3 mini | Oscuro | 4/4 | four | Foto flex + 3 miniaturas + InfoInner | — | ✔ |
| B | Foto+Info | Oscuro | 1/1 | single | Foto flex + InfoInner | — | — |
| C | 2/1 col | Oscuro | 3/3 | three | 2fr + 2 apiladas + InfoInner | — | ✔ |
| D | Pantalla full | Foto | 1/1 | bleed | Foto completa, degradado, info sobre la zona link | — | — |
| E | Banda color | Oscuro | 1/1 | single | Igual que B (sin banda real en el código: diferencia solo en el thumbnail) | — | — |
| F | 2 fotos | Oscuro | 2/2 | two | 2 fotos lado a lado + InfoInner | — | — |
| G | Split claro | Claro | 2/2 | two | Cabecera blanca, foto, split info/foto, características, barra de teléfonos | ✔ | — |
| H | Collage | Claro | 3/3 | three | Cabecera, título + precio, 2 fotos + panorámica, características, dirección | — | ✔ |
| I | Ghost | Foto | 1/1 | bleed | Foto con velo, marca de agua, caja de características | — | — |
| J | Header+Grid | Oscuro | 4/4 | four | Foto con overlay, 3 miniaturas, características, dirección, contactos | ✔ | ✔ |
| K | 1+3 cols | Claro | 4/4 | four | 3fr + 3 apiladas, características, título, dirección | — | ✔ |
| L | Barra feat. | Oscuro | 2/2 | two | Cabecera con título y precio, panorámica, split, barra de acento con características | ✔ (nombre) | — |
| M | Iconos centr. | Claro | 3/3 | three | 2 fotos + panorámica, info centrada, íconos grandes, dirección | — | ✔ |
| N | Hero editorial | Foto | 1/1 | editorial | Foto completa + tarjeta blanca flotante | — | — |
| O | Split 40/60 | Oscuro | 1/1 | vsplit | Columna de info al 40 % + foto al 60 % | — | — |
| P | Hero+3 mini | Oscuro | 4/4 | four | Foto principal con título, 3 miniaturas, info | — | — |
| R | Minimal | Foto | 1/1 | minimal | Foto completa, operación, tipo y precio | — | — |

Observaciones:
- **E y B son idénticos en código** (`LE` = `LB`): la "banda color" solo existe en el thumbnail. A confirmar si es intencional.
- **G y H**: con el logo "Claro" por defecto, el logo queda invisible (H-02).
- IDs libres para nuevos layouts: Q, S en adelante.

## Galería 9:16 (sin información; solo logo arrastrable, sin matrícula)
| ID | Nombre | Fotos |
|---|---|---|
| `4fotos` | 4 fotos (2×2) | 4 |
| `full` | Pantalla completa (navegable foto a foto) | 1 por pieza |
| `4h` | 4 horizontales | 4 |

## Feed / carrusel
| Slide | Formato exportado | Contenido |
|---|---|---|
| Portada `FeedCover` | 1080×**variable** (medido 1208) | Foto (60 % del ancho), InfoInner, logo arrastrable |
| Foto `FeedSlide` | 1080×1080 | Foto, título y subtítulo por foto, alterna izquierda/derecha |
| CTA `FeedCTA` | 1080×1080 | Logo, "Agendá tu visita", agentes, matrícula |

## Afinidad propuesta objetivo ↔ familia (para el recomendador, pendiente de aprobación)
| Objetivo | Familias preferidas |
|---|---|
| Presentación general | four, three |
| Precio destacado | minimal, bleed (R, D, I) + L |
| Ubicación destacada | L, K, O (dirección visible) |
| Aspiracional | editorial, bleed (N, D) |
| Diferenciales / amenities | I, L, M (características destacadas) |
| Recordatorio / visita | minimal, single |
