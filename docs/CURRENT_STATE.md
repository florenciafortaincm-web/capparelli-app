# Estado actual verificado

_Verificado el 21/12/2026 sobre `204efa6` (main = rama de trabajo). Método: lectura completa del código + prueba de humo en Chromium (Playwright) con librerías locales. Safari/iOS **no** probados._

> **Actualización 30/12/2026** (verificada en Chromium con `check2.js`/`check3.js`, sin errores de consola):
> - Única marca Capparelli: sin selector de marca, sin logos ni fuentes de Artigue.
> - Sin sección "Agentes" ni teléfonos de ejemplo.
> - Historias: 11 layouts (P, K, M, H, L, G, B, D, I, N, R); todos renderizan y la exportación sale en 1080×1920.
> - Feed: 6 tipos de carrusel; todas las slides, incluida la portada, se exportan en **1080×1080** y los archivos salen numerados `_01`, `_02`…
> - Fotos: las subidas se seleccionan solas, hay botón "Todas/Ninguna" y botones ‹ › para ordenar (también sirven en pantallas táctiles).
> - "Comparar variantes": **reparado** (genera las 3 miniaturas).
> - Pestaña Galería: oculta (código conservado).
> - Reels (en la rama, sin publicar): pestaña "🎬 Reel"; en Chromium genera un MP4 H.264 de 1080×1920.
> - Sigue sin verificar: Safari/iOS, importación real por URL y desborde en iPad 820 px.
> Las tablas de abajo describen el estado del 21/12/2026; donde contradicen esta nota, vale la nota.

Leyenda: ✅ verificado en navegador · 🟡 presente en código, no verificado en navegador · ⚠️ parcial · ❌ roto · ⛔ ausente

## Entrada de datos
| Funcionalidad | Estado | Evidencia |
|---|---|---|
| Carga manual de datos (tipo, operación, m², amb., dorm., baños, coch., pileta, precio, expensas, dirección, badge) | ✅ | `index.html:1867-1901` |
| Campos de terreno (frente, fondo, superficie) | 🟡 | `index.html:1872-1877` |
| Importación desde URL | 🟡 | `index.html:1699`, `api/proxy.js`. No ejecutable desde Cloud (red bloqueada al sitio + clave en Vercel). |
| Importación por texto pegado | 🟡 | `index.html:1710` |
| Fotos por URL: 10 + "Cargar 10 más" | 🟡 | `index.html:1674-1677`, `1857-1864` |
| Subida de fotos (máx. 20, arrastrar o click) | ✅ | `index.html:1248`. Las fotos subidas **no** se seleccionan solas: hay que tocarlas. |
| Selección y orden por arrastre | ✅ selección / 🟡 arrastre | `index.html:1252-1263`. Funciones `up`/`dn` definidas sin UI (`1250-1251`). |
| Intercambiar foto tocando un slot | 🟡 | `SwapCtx`, `SwapPicker` (`index.html:1175`, `1726`) |
| Zoom y encuadre por foto | 🟡 | `PhotoSlot` (`index.html:264`). Se reinicia al cambiar de layout. |
| Agentes (3 slots nombre/teléfono/visible) | 🟡 | `index.html:1914-1933` |
| Campos `antig`, `aire`, `balcon` | ⛔ sin UI | Se leen en `Feats` y el recomendador (`184-185`, `1586`) pero no se pueden cargar. |

## Generación
| Funcionalidad | Estado | Evidencia |
|---|---|---|
| 17 layouts de historia (A–P, R) | ✅ todos renderizan | `LMAP`, `index.html:1499` |
| Galería: 4 fotos, pantalla completa, 4 horizontales | ✅ | `index.html:1075-1107` |
| Feed/carrusel: portada + 1 slide por foto + CTA | ✅ | `index.html:1738`. La portada no tiene alto fijo. |
| Texto por foto (feed) | 🟡 | `index.html:1903` |
| Marcas Capparelli / Artigue | ✅ Capparelli / 🟡 Artigue | `BR`, `index.html:151` |
| Logo: sin logo, fijo (5 posiciones), libre con snaps, H/V, claro/oscuro | ✅ fijo / 🟡 libre | `index.html:2036-2077`, `Drag` `367` |
| Zonas seguras (overlay) | ✅ | Solo en modo historia. |
| Zona link y matrícula | ✅ | `LZ`, `DMat`. **No** aparecen en galería ni en las slides de foto del feed. |
| Color de grilla (A, C, H, J, K, M y galería) | 🟡 | `index.html:2217` |

## Asistencia
| Funcionalidad | Estado | Evidencia |
|---|---|---|
| Favoritos de layouts (localStorage) | 🟡 | `cap_favs`, `index.html:1534` |
| Recientes (5) | ✅ | `cap_recents` |
| Presets (máx. 10; guardan configuración visual, no datos) | ✅ UI / 🟡 aplicar | `index.html:1540-1578` |
| Sugerir layout (top 3 por familia) | ✅ | `index.html:1582` |
| Comparar variantes (miniaturas + descarga) | ❌ | Las miniaturas no se generan: el contenedor oculto tiene `data-noexport` y html2canvas lo excluye (`index.html:2250`, `1643`). Error silenciado. |

## Exportación (medido)
| Pieza | Resultado |
|---|---|
| Historia | ✅ 1080×1920 JPG, ~450–600 ms |
| Galería | ✅ 1080×1920 |
| Slide de foto del feed | ✅ 1080×1080 |
| Portada del feed | ⚠️ 1080×1208 (alto variable según el contenido) |
| CTA del feed | 🟡 1080×1080 esperado |
| PNG, ZIP, descarga de carrusel completo | ⛔ |
| Nombre de archivo inteligente | ✅ `venta-Casa-Calle-489-e-133-y-134-Gonnet.jpg` (el mismo para todas las slides) |
| Móvil: abre una ventana con la imagen para guardarla a mano | 🟡 |

## Responsive (Chromium emulado)
| Ancho | Resultado |
|---|---|
| 390 px (iPhone) | ✅ una columna, botón "Datos y fotos" |
| 820 px (iPad vertical) | ⚠️ desborde horizontal de 6 px; el campo de precio sobresale de la tarjeta |
| 1180 px (iPad horizontal) | ✅ |
| 1440 px | ✅ |

## Infraestructura
- Sin `package.json`, build, tests ni CI. Babel transpila el JSX en cada carga (aviso en consola).
- Vercel: producción automática desde `main`. `vercel.json` con un rewrite redundante.
- `assets/` no se usa.
