# Decisiones (ADR)

Formato: contexto · decisión · alternativas · consecuencias · estado (propuesta / aceptada / rechazada / reemplazada).

## ADR-001 — Evolución incremental, sin reescritura
- **Contexto:** la app funciona y está en producción; la auditoría no encontró impedimentos estructurales que obliguen a reescribirla.
- **Decisión:** modularizar por pasos (M0–M6 de `docs/ARCHITECTURE.md`), cada uno verificable por regresión visual.
- **Alternativas:** migrar a Vite o Next (más riesgo, sin beneficio inmediato).
- **Consecuencias:** convivencia temporal de código viejo y nuevo mediante adaptadores.
- **Estado:** propuesta (21/12/2026).

## ADR-002 — Pruebas en Cloud con librerías interceptadas
- **Contexto:** cdnjs está bloqueado en el entorno Cloud.
- **Decisión:** interceptar en Playwright y servir copias npm de las mismas versiones desde el scratchpad; nunca instalar dentro del repositorio durante la Fase 0.
- **Consecuencias:** las pruebas reflejan Chromium, no Safari.
- **Estado:** aceptada para la Fase 0 (método ya usado el 21/12/2026).

## ADR-003 — Exportación antes que carruseles
- **Contexto:** la exportación depende de la preview a 320 px y la portada del feed tiene alto variable.
- **Decisión:** rediseñar la exportación (offscreen, tamaño fijo) en la Fase 1, antes del editor de carruseles.
- **Estado:** propuesta.

## ADR-004 — Persistencia local, sin backend
- **Decisión:** IndexedDB para proyectos y fotos; localStorage para preferencias. Sin base de datos paga.
- **Estado:** propuesta.

## ADR-005 — Reels en el dispositivo, sin IA paga obligatoria
- **Decisión:** WebCodecs donde esté disponible; MediaRecorder y ffmpeg.wasm como alternativas. Validar en dispositivos reales antes de elegir.
- **Estado:** propuesta.

## Preguntas abiertas para la persona responsable
1. Número de matrícula o colegiado de Artigue (H-21).
2. ¿En qué piezas es obligatoria la matrícula (galería, slides del feed)? (H-20)
3. ¿Existe el logo oficial de Artigue en SVG? (H-22)
4. ¿La licencia de Proxima Nova permite distribuir los .otf en un repositorio público? (H-18)
5. ¿Se pueden quitar los teléfonos y nombres reales de `DEMO`? (H-17)
6. ¿Los layouts B y E deben ser distintos (la "banda color" solo existe en el thumbnail)?
7. Referencia concreta de AVORA Studio (sitio o material).
8. ¿Formato de carrusel 4:5 (1080×1350) para todas las piezas de feed?
