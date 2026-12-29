# Backlog

_21/12/2026 · Formato: ID · tarea · responsable · depende de · criterio de aceptación · aprobación (A = requiere aprobación específica además de la de la fase)._

## Fase 1 — Estabilización, seguridad y base técnica
| ID | Tarea | Responsable | Depende | Criterio de aceptación | A |
|---|---|---|---|---|---|
| F1-01 | Versionar el arnés de prueba de humo y regresión visual con línea base (carpeta `tests/`, sin afectar la app) | qa-security | — | Corre en Cloud y genera capturas y dimensiones | A |
| F1-02 | Reparar "Comparar variantes" (H-01): sacar `data-noexport` del contenedor oculto o excluirlo de otra manera; registrar errores en lugar de silenciarlos | frontend | F1-01 | 3 miniaturas generadas; la descarga produce 1080×1920 | |
| F1-03 | Endurecer `api/proxy.js` (H-15, H-16, H-19): solo https, allowlist de hosts, bloqueo de IP privadas, CORS al dominio, tamaño y timeout, errores genéricos | backend-ai → qa-security | — | Pruebas de URL inválida o interna rechazadas; la importación válida sigue funcionando en producción (prueba manual) | A |
| F1-04 | Librerías desde el propio dominio `/vendor/` (mismas versiones) | software-architect → frontend | F1-01 | Regresión idéntica; la app no pide cdnjs | A |
| F1-05 | Exportación offscreen a tamaño fijo (H-11) y portada del feed con alto fijo (H-03) | render-export → frontend | F1-01 | Historias 1080×1920; feed 1080×1080 en todas las slides (4:5 queda para la Fase 5) | A (formato) |
| F1-06 | Tono de logo según el fondo del layout (H-02): sugerir u obligar "Oscuro" en G/H (y revisar K/M) | creative-director → frontend | F1-01 | Logo visible en los 17 layouts con la configuración por defecto | A (visual) |
| F1-07 | Responsive iPad vertical (H-26) | ux-ui → frontend | F1-01 | Sin desborde en 820 px; el precio queda dentro de su tarjeta | |
| F1-08 | Plan aprobado de retiro de la sección de agentes (sin ejecutar): mockups de G, J, L y CTA sin agentes | property-data + creative-director | — | Plan con capturas aprobado | A |
| F1-09 | URL como acción principal al abrir (H-27), sin quitar la carga manual | ux-ui → frontend | F1-01 | Importar en 2 acciones (pegar + Cargar) | A (UX) |
| F1-10 | Selección automática de fotos subidas (H-06) y nombre numerado por slide (H-09) | frontend | F1-01 | Las fotos subidas quedan seleccionadas; los archivos del feed salen `_01`, `_02`… | |
| F1-11 | Detección de iPad para la descarga (H-13) y Web Share API con archivos | render-export → frontend | F1-05 | Probado en iPad real por la persona responsable | |
| F1-12 | Confirmar datos legales: matrícula de Artigue (H-21), en qué piezas es obligatoria (H-20), logo oficial de Artigue (H-22), licencia de Proxima Nova (H-18), datos personales en DEMO (H-17) | product-lead (con la persona responsable) | — | Respuestas registradas en `docs/DECISIONS.md` | |
| F1-13 | Medir carga en móvil real y CPU con throttling; definir presupuestos | performance | F1-01 | Números en `docs/TESTING.md` | |

## Fase 2 — Editor de datos y modelo de documento
| ID | Tarea | Responsable | Depende | Criterio | A |
|---|---|---|---|---|---|
| F2-01 | Esquema de datos normalizado (monedas, operación con alquiler temporal, monoambiente, campos huérfanos) | property-data | F1-12 | Tabla de casos entrada → salida | A |
| F2-02 | Modelo de 3 niveles + adaptador `toLegacyData` para los layouts actuales | property-data + software-architect | F2-01 | Regresión idéntica con datos sin editar | A |
| F2-03 | UI del editor: editar, ocultar, reordenar, campos propios, restaurar, títulos y subtítulos | ux-ui → frontend | F2-02 | Criterios de `field-visibility-management` | A |
| F2-04 | Persistencia del proyecto en IndexedDB con autosave | software-architect → frontend | F2-02 | Recargar no pierde datos, fotos ni encuadres | A |
| F2-05 | Encuadre de foto guardado en el modelo (H-04) | frontend | F2-04 | Cambiar de layout conserva el encuadre | |
| F2-06 | Retiro de la sección de agentes según F1-08 | frontend → qa | F1-08, F2-03 | Regresión aprobada; matrícula y zócalos intactos | A |
| F2-07 | Fotos en Blob con versión de trabajo redimensionada (H-24) | performance → frontend | F2-04 | Memoria medida con 20 fotos dentro del presupuesto | A |

## Fase 3 — Historias por objetivo comercial
| F3-01 | Catálogo de objetivos con reglas de habilitación | real-estate-content | F2-02 | Cada objetivo con su dato fuente | A |
|---|---|---|---|---|---|
| F3-02 | Selector de objetivo y textos derivados de los datos | ux-ui → frontend | F3-01 | Ningún texto sin respaldo en la ficha | A |
| F3-03 | Recomendador por objetivo con explicación | real-estate-content + frontend | F3-01 | Determinístico; motivo visible | |

## Fase 4 — Plantillas y familias
| F4-01 | Especificar 2 familias nuevas (por ejemplo, precio destacado y ubicación) | template + creative-director | F3-01 | Especificación aprobada | A |
|---|---|---|---|---|---|
| F4-02 | Registro único de layouts (M4) | software-architect → frontend | F1-01 | Regresión idéntica | A |
| F4-03 | Implementar las familias | frontend → qa | F4-01, F4-02 | Ambas marcas, zonas seguras respetadas | |

## Fase 5 — Carruseles dinámicos
| F5-01 | Modelo de páginas y propuesta automática | carousel | F2-02 | Reglas de `carousel-storytelling` | A |
|---|---|---|---|---|---|
| F5-02 | Editor de páginas (agregar, duplicar, eliminar, reordenar, layout por página, fotos, encuadre, campos, estilo global y local, vista completa) | ux-ui → frontend | F5-01 | Todas las operaciones con prueba funcional | A |
| F5-03 | Formato 1080×1350 y exportación ZIP numerada (fflate) | render-export → frontend | F1-05 | ZIP con N archivos ordenados; memoria acotada | A (dependencia) |

## Fase 6 — Multimarca
| F6-01 | Esquema JSON de marca y migración de BR (sin UI) | brand-system + software-architect | F2-02 | Diferencia de píxeles nula | A |
|---|---|---|---|---|---|
| F6-02 | Apartado de marcas (crear, editar, logos, paleta, fuentes, matrícula, zócalo, presets) | ux-ui → frontend | F6-01 | Crear una marca de prueba y exportar | A |
| F6-03 | Modo sin marca con requisitos legales preservados | brand-system + real-estate-content | F6-01 | La matrícula sigue cuando corresponde | A |

## Fase 7 — Reels
| F7-01 | Prototipos de encoder A/B/C en dispositivos reales | video | F1-04 | Matriz de compatibilidad | A |
|---|---|---|---|---|---|
| F7-02 | Especificación de motion y guías de reels | motion | — | Presets numéricos aprobados | A |
| F7-03 | Editor de escenas y exportación MP4 | frontend + video | F7-01, F7-02, F2-04 | MP4 aceptado por Instagram | A |

## Fases 8 y 9
| F8-01 | Lista de proyectos, duplicar, historial, biblioteca de fotos | software-architect + ux-ui | F2-04 | Prueba funcional | A |
|---|---|---|---|---|---|
| F9-01 | Automatizaciones e IA opcional (cada una con su análisis de costo) | backend-ai + product-lead | F3, F5, F7 | Aprobación individual | A |
