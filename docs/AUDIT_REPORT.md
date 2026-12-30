# Informe de auditoría — Fase 0

_21/12/2026 · Commit `204efa6` · Auditores: product-lead (consolidación), software-architect, frontend-engineer, backend-ai-engineer, render-export-engineer, performance-engineer, qa-security-engineer, creative-director, ux-ui-designer, brand-system-specialist, property-data-specialist._
_Método: lectura completa de `index.html` y `api/proxy.js`; prueba de humo en Chromium 1440/1180/820/390 px con librerías locales; diagnóstico dirigido de variantes. No probado: Safari/iOS, importación real por URL, Groq._

> **Estado de los hallazgos al 30/12/2026:** resueltos H-01 (variantes), H-02 (se resuelve con el tono "Oscuro" o moviendo el logo; G y H siguen disponibles), H-03 (portada del feed 1:1), H-06 (autoselección de fotos), H-09 (archivos numerados), H-10 (orden con botones) y H-17 (teléfonos quitados de `DEMO`, siguen en el historial de git). H-21 y H-22 ya no aplican (Artigue eliminada). La sección 5 (agentes) quedó ejecutada. El resto sigue abierto.

## 1. Resumen ejecutivo
La app es **funcional y valiosa**: 17 layouts de historia cuidados, exportación de historias a 1080×1920 exactos y un flujo rápido. Su arquitectura (un solo HTML con JSX transpilado en el navegador) limita el rendimiento móvil y la mantenibilidad, pero **no justifica una reescritura**: se puede modularizar por pasos. Hay **un bug confirmado** (variantes), **riesgos de seguridad y costo** en el endpoint, **riesgos legales** (matrícula ausente en algunas piezas, matrícula de Artigue sin número) e inconsistencias de formato en el feed.

## 2. Hallazgos
Severidad: **A** alta · **M** media · **B** baja.

### Funcionales
| ID | Sev | Hallazgo | Evidencia |
|---|---|---|---|
| H-01 | A | "Comparar variantes" nunca genera miniaturas; la descarga de variantes queda deshabilitada. El contenedor oculto lleva `data-noexport="1"` y `ignoreElements` lo excluye junto con su contenido; el error se oculta en `catch(e){}`. | `index.html:2250`, `1643-1645`. Reproducido: con `ignoreElements` → error; sin él → 320×569 ok. |
| H-02 | M | El logo "Claro" por defecto es invisible sobre la franja blanca de los layouts G y H. | Captura `story-G/H`; `logoLight` inicia en `true` (`index.html:1513`). |
| H-03 | M | La portada del feed exporta 1080×1208 (alto variable) y las slides 1080×1080: no es un formato de carrusel consistente; Instagram recorta a la proporción de la primera. | Medido. `FeedCover` sin alto (`index.html:1113`). |
| H-04 | M | Encuadre y zoom de cada foto viven en estado local de `PhotoSlot`: se pierden al cambiar de layout. Las variantes se renderizan con encuadre por defecto. | `index.html:266-276`. |
| H-05 | M | Datos, fotos y textos se pierden al recargar. Solo persisten favoritos, recientes y presets. | `index.html:1534-1541`. |
| H-06 | B | Las fotos subidas no se seleccionan automáticamente (las importadas por URL sí). | `index.html:1248` vs `1676`. |
| H-07 | B | Campos `antig`, `aire`, `balcon` sin UI ni extracción; el recomendador los cuenta. | `index.html:184-185`, `1586`. |
| H-08 | B | "Alquiler temporal" se pierde al importar (se mapea a "alquiler"); el extractor no contempla "Monoambiente". | `index.html:1668`; prompt de `api/proxy.js`. |
| H-09 | B | Todas las slides del feed se descargan con el mismo nombre de archivo. | `index.html:2241`. |
| H-10 | B | Funciones `up`/`dn` para reordenar sin UI; reordenar solo por arrastre HTML5 (no funciona con touch en iOS). | `index.html:1250-1263`. |

### Exportación y render
| ID | Sev | Hallazgo |
|---|---|---|
| H-11 | M | La exportación depende de la preview a W=320 (escala ×3,375): el resultado está atado a cómo el navegador maqueta 320 px (redondeos, reajuste de texto). |
| H-12 | M | `allowTaint:true` + imágenes remotas sin CORS → el canvas queda "tainted" y `toDataURL` falla. No verificable desde Cloud con el sitio real; requiere prueba en producción. |
| H-13 | M | En iPadOS moderno el user agent es de Mac: recibe la descarga de escritorio en lugar del flujo móvil (riesgo, no verificado en dispositivo). `index.html:1306`. |
| H-14 | B | Solo JPEG 0,92; no hay PNG, ZIP ni descarga de carrusel completo. |

### Seguridad y costos
| ID | Sev | Hallazgo |
|---|---|---|
| H-15 | A | `api/proxy.js` es público, con CORS `*`, sin autenticación ni rate limit, y cada llamada consume la clave de Groq del despliegue (`GROQ_API_KEY`): cualquiera puede usarlo y generar costo o agotar la cuota. |
| H-16 | A | `fetch(body.url)` sin validar esquema ni host: riesgo de SSRF (por ejemplo, a direcciones internas o de metadatos). |
| H-17 | M | Repositorio público con nombres y teléfonos en `DEMO.agentes` (`index.html:161`). |
| H-18 | M | Fuentes comerciales Proxima Nova (.otf) distribuidas en un repositorio público: verificar la licencia. |
| H-19 | B | Los mensajes de error devuelven texto crudo de Groq al cliente (`api/proxy.js`, primeros 150 caracteres). |
| — | ok | No hay secretos en el código. `dangerouslySetInnerHTML` solo con SVG estáticos. |

### Legal y marca
| ID | Sev | Hallazgo |
|---|---|---|
| H-20 | A | La matrícula (`DMat`) no aparece en galería (GalA/B/H), ni en la portada ni en las slides de foto del feed; solo en historias y en la CTA del feed. Validar con la persona responsable qué piezas la requieren. |
| H-21 | M | La matrícula de Artigue es "ARTIGUE NEGOCIOS INMOBILIARIOS", sin número de colegiado. Requiere el dato real. |
| H-22 | M | El logo de Artigue es un SVG simplificado dibujado en código (`ArtH`/`ArtV`), no un archivo oficial. Confirmar si existe el logo oficial. |

### Rendimiento
| ID | Sev | Hallazgo |
|---|---|---|
| H-23 | M | Babel standalone (2,8 MB minificado) transpila unas 2.170 líneas de JSX en cada carga. DOMContentLoaded ≈ 1,78 s en desktop rápido con librerías locales; en móviles será mayor (no medido). |
| H-24 | M | Las fotos subidas se guardan como dataURL del archivo original completo: memoria alta en iOS con 20 fotos. |
| H-25 | B | 8 fuentes .otf ≈ 1,4 MB; `assets/` duplicado sin uso. |

### UX y accesibilidad
| ID | Sev | Hallazgo |
|---|---|---|
| H-26 | M | iPad vertical (820 px): desborde horizontal de 6 px y precio fuera de la tarjeta. |
| H-27 | M | La carga automática por URL, que es el flujo principal, está escondida (requiere "Modo de carga → Automático"). |
| H-28 | B | Textos de controles de 7–9 px; botones de ícono sin nombre accesible; `<label>` sin asociar; `<img>` sin `alt`. |

### Deuda técnica
- Unas 45 variables de estado en un solo componente `App`; bloques duplicados (zona link copiada en 8 layouts, botones de opción repetidos).
- Registrar un layout requiere tocar 7 estructuras.
- El historial de git tiene mensajes "Add files via upload": no explica los cambios.
- **Cobertura de pruebas: 0 %** en el repositorio. La prueba de humo vive en `.claude/skills/visual-regression/scripts/`.

## 3. Fortalezas
- Layouts bien resueltos y consistentes, con un sistema de proporciones relativas a H.
- Exportación de historias exacta (1080×1920) y guías visuales que no se exportan.
- Recomendador determinístico con diversidad de familias.
- Logos oficiales de Capparelli en SVG con variantes.
- Despliegue simple y sin costos de infraestructura.

## 4. Oportunidades
Detalladas en `docs/ROADMAP.md` y `docs/BACKLOG.md`. Las principales: reparar variantes (trivial y de alto impacto), exportación offscreen a tamaño fijo, persistencia del proyecto, modelo de datos de tres niveles, endurecer el endpoint y precompilar el JSX.

## 5. Sección de agentes inmobiliarios (auditoría para su eliminación)
Usos de `data.agentes`:
1. Formulario "Agentes" (`index.html:1914-1933`).
2. Layout **G**: barra con teléfonos (`index.html:651`).
3. Layout **J**: bloque de contactos (hasta 2, `index.html:772`).
4. Layout **L**: nombre del primer agente (`index.html:866`).
5. **FeedCTA**: nombres y teléfonos (`index.html:1146`).
6. Recomendador: +1 a G y J si hay agentes (`index.html:1598`).
7. `DEMO.agentes` con datos personales (`index.html:161`).

**No** afectan `DMat`, la matrícula, la zona link ni los zócalos. El plan está en el backlog (F1-08): reemplazar el contacto por un dato de contacto de marca (configurable en marcas), ajustar G/J/L/CTA con regresión visual aprobada y limpiar `DEMO`.
