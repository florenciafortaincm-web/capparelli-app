# Roadmap

_Versión 0.1 · 21/12/2026 · Pendiente de aprobación. Ajustado según la auditoría (`docs/AUDIT_REPORT.md`)._

**Transversal desde la Fase 1:** calidad de exportación, rendimiento, seguridad, compatibilidad móvil y regresión visual en cada entrega.

## Ajustes respecto del orden preliminar
1. **El motor de exportación sube a la Fase 1** (cimiento): sin exportación independiente de la pantalla y formato fijo no hay carrusel 4:5 ni ZIP confiables.
2. **La seguridad del endpoint entra en la Fase 1**: hoy cualquiera puede consumir la clave de Groq (H-15, H-16).
3. **La persistencia mínima del proyecto pasa de la Fase 8 a la Fase 2**: el editor de datos de tres niveles necesita guardar el estado para no perder trabajo.
4. **Se adelanta el modelo de marca (datos) a la Fase 2**, junto con el modelo de documento; la UI multimarca queda en la Fase 6.

| Fase | Objetivo | Responsables principales | Depende de | Riesgos | Aprobación |
|---|---|---|---|---|---|
| 0 | Equipo, skills, auditoría, investigación | product-lead | — | — | Este informe |
| 1 | Estabilizar: bugs, seguridad, arnés de pruebas, librerías locales, export offscreen, UX rápida (URL primero, iPad) | frontend, qa-security, render-export, backend-ai, ux-ui | 0 | Regresiones visuales | Al cierre |
| 2 | Editor de datos de 3 niveles + modelo de documento + persistencia + plan de eliminación de agentes | property-data, software-architect, ux-ui, frontend | 1 | Compatibilidad con layouts | Modelo y UI |
| 3 | Historias por objetivo comercial + recomendaciones basadas en datos | real-estate-content, template, frontend | 2 | Afirmar datos no verificados | Catálogo de objetivos y textos |
| 4 | Evolución de plantillas y familias visuales | template, creative-director | 1, 3 | Pérdida de coherencia | Cada familia |
| 5 | Editor dinámico de carruseles (4:5, páginas, ZIP) | carousel, render-export, frontend | 1, 2 | Memoria en iOS | Modelo y propuesta automática |
| 6 | Sistema multimarca (UI) | brand-system, software-architect | 2 | Cambios de píxeles en las marcas actuales | Esquema y migración |
| 7 | Generador de reels MP4 | motion, video, performance | 1, 2 | Soporte Safari/iOS | Prototipo en dispositivos |
| 8 | Proyectos, historial y biblioteca multimedia | software-architect, ux-ui | 2 | Cuota de almacenamiento en iOS | UI de proyectos |
| 9 | Automatización avanzada e IA opcional | backend-ai, product-lead | 3, 5, 7 | Costos | Cada integración |

## Objetivos y criterios de cierre por fase
- **Fase 1:** variantes funcionando; endpoint con allowlist, CORS y límites; librerías servidas localmente; exportación offscreen con dimensiones exactas (historia 1080×1920, portada del feed con alto fijo); sin desborde en 820 px; URL como acción principal; prueba de humo en el repo o en el skill con línea base.
- **Fase 2:** editar, ocultar, reordenar, agregar y restaurar campos; visibilidad por pieza; el proyecto sobrevive a la recarga; la sección de agentes se retira con regresión aprobada de G, J, L y la CTA.
- **Fase 3:** catálogo de objetivos con reglas de habilitación; el recomendador explica cada sugerencia; ningún objetivo se activa sin su dato fuente.
- **Fase 4:** al menos 2 familias nuevas aprobadas por el creative-director, en ambas marcas.
- **Fase 5:** carrusel de 2 a 10 páginas a 1080×1350, operaciones de página, propuesta automática no repetitiva, ZIP numerado.
- **Fase 6:** Capparelli y Artigue migradas con diferencia de píxeles nula; crear una marca nueva; modo sin marca que conserva la matrícula.
- **Fase 7:** MP4 H.264 1080×1920 30 fps generado en el dispositivo; aceptado por Instagram (prueba manual).
- **Fase 8:** lista de proyectos, duplicar, historial de exportaciones y biblioteca de fotos.
- **Fase 9:** automatizaciones opcionales, cada una aprobada por separado.

El detalle de tareas está en `docs/BACKLOG.md`.
