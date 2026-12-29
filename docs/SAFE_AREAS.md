# Guías seguras y espacios reservados

_21/12/2026 · Los valores implementados son **protegidos**: cambiarlos requiere aprobación (`docs/APPROVALS.md`)._

## Implementado hoy (historias 1080×1920)
| Zona | Valor | Implementación |
|---|---|---|
| Superior (reloj/batería) | 140 px | `SafeZones`, `index.html:470`; los layouts claros la absorben con la cabecera (`safeTop`) |
| Inferior (link/sticker) | 265 px | `SafeZones`, `index.html:470` |
| Laterales | 50 px | `SafeZones`, `index.html:470` |
| Zona link / WhatsApp | 18 % inferior (≈ 346 px) | `LZ`, `index.html:486`; el fondo se exporta y el texto guía no |
| Matrícula | Centrada, a `H·4,5 %` del borde inferior (dentro de la zona link) | `DMat`, `index.html:425` |
| Logo "abajo" | `bottom = H·18,5 %` (sobre la zona link); L y M lo ubican dentro de la zona (`lzH·0,45`) | `SLogo`, `index.html:439` |
| Snaps del logo libre | x: 50, centro, W−50 · y: 140, centro, H−18,5 %−alto, H−265−alto | `Drag`, `index.html:388-394` |

El overlay solo existe en el modo historia. La galería y el feed no tienen overlay.

## Referencias externas (consultadas el 21/12/2026)
| Formato | Recomendación | Fuente | Nivel |
|---|---|---|---|
| Reels publicidad | Superior 14 % (~269 px), inferior 35 % (~672 px), laterales 6 % (~65 px) | [socialync.io](https://www.socialync.io/tools/safe-zones/instagram-reels), [lilachbullock.com](https://www.lilachbullock.com/instagram-reels-safe-zone/) | Terceros que citan a Meta |
| Reels publicidad con disclaimer | Inferior 40 % (768 px) | [admanage.ai](https://admanage.ai/instagram-reels-safe-zone) | Terceros |
| Reels orgánicos | Meta no publica márgenes; se recomienda usar los de publicidad como criterio prudente | [hopperhq.com](https://www.hopperhq.com/blog/instagram-reel-size/) | Terceros |
| Carrusel | 1080×1350 (4:5) recomendado; todas las slides con la misma proporción | [buffer.com](https://buffer.com/resources/instagram-image-size/), [metricool.com](https://metricool.com/instagram-image-size/) | Terceros |
| Grilla de perfil | Miniaturas en 3:4: contenido clave centrado dentro de 1013×1350 | [recurpost.com](https://recurpost.com/instagram-scheduler/instagram-post-size-guide/), [oktopost.com](https://www.oktopost.com/blog/instagram-grid-size-guide/) | Terceros |

## Propuesta para formatos nuevos (pendiente de aprobación)
- **Reels:** dos perfiles de guía, "Orgánico" (= historia: 140/265/50) y "Publicidad" (269/672/65, opción disclaimer 768). Texto crítico siempre dentro del perfil activo.
- **Carrusel 4:5:** margen interno de 60 px; contenido clave dentro del recorte 3:4 central de la grilla; matrícula en la página de cierre como mínimo (a validar: ¿en todas las páginas?).
- **Post 1:1:** margen interno de 60 px.
