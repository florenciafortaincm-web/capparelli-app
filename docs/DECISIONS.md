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

## ADR-006 — Una sola marca (30/12/2026)
- **Contexto:** la dueña indicó que no trabajan con Artigue.
- **Decisión:** se quitó Artigue (logos `ArtH`/`ArtV`/`ArtGhost`, entrada en `BR`, selector de marca y fuentes Lora/Inter). `brand` queda fijo en `"capparelli"`; los componentes siguen recibiendo `brand` para no reescribirlos.
- **Estado:** aceptada.

## ADR-007 — Sin sección Agentes (30/12/2026)
- **Decisión:** se quitó el formulario y los datos de ejemplo con teléfonos. G y J se eliminaron como layouts; en L la celda queda con dirección y expensas; el cierre del feed dice "Consultanos por mensaje directo" (texto genérico, sin teléfonos inventados) y la dirección si existe. El contacto en historias lo resuelve el sticker en la zona link.
- **Estado:** aceptada.

## ADR-008 — Set de 9 layouts de historia (30/12/2026)
- **Contexto:** revisión del creative-director con criterio visual, de marketing y de legibilidad.
- **Decisión:** quedan P, K, M, L, B, D, I, N y R. Se eliminaron A (casi igual a P), C (columnas verticales angostas), E (idéntico a B), F (2 fotos verticales), G y H (franja blanca vacía y logo invisible; repetían L y M), J (igual a P sin agentes) y O (foto recortada en vertical). Ajustes: P lleva el badge como etiqueta sobre la foto; I tiene la caja de características en 2 columnas. Presets, favoritos y recientes con layouts retirados caen en P.
- **Estado:** aceptada, con un cambio: **G y H se restauraron** el mismo día a pedido de la dueña. El logo se puede mover o pasar a modo oscuro, así que la franja blanca no justifica eliminarlos. Quedan 11 layouts.

## ADR-009 — Seis tipos de carrusel 1:1 (30/12/2026)
- **Contexto:** investigación del real-estate-content-strategist (fuentes en `docs/COMPETITIVE_RESEARCH.md`).
- **Decisión:** `CAR_TYPES` = Clásico, Tour por ambientes, Datos primero, Collage, Precio destacado y Minimal. Siete tipos de slide reutilizables (portada con datos, portada a sangre, portada con precio, foto, 2 fotos horizontales apiladas, grilla 3/4, características) más el cierre con matrícula. Todas en 1080×1080; máximo 20 slides. Nunca 2 fotos verticales lado a lado. Los tipos que no tienen datos suficientes se deshabilitan con el motivo.
- **Estado:** aceptada. Pendiente evaluar 4:5 (1080×1350).

## ADR-010 — Galería desactivada, no borrada (30/12/2026)
- **Decisión:** se oculta la pestaña; el código (`GalA`, `GalB`, `GalH`) queda para reactivarla agregando el `<Tab id="gal">`. Un preset guardado en Galería abre en Historia.
- **Estado:** aceptada.

## ADR-011 — Reels: prototipo con Canvas 2D + MediaRecorder (30/12/2026)
- **Contexto:** la dueña pidió probar la creación de reels. ADR-005 dejaba abiertas WebCodecs, MediaRecorder y ffmpeg.wasm.
- **Decisión:** para el prototipo, cada cuadro se dibuja en un canvas de 1080×1920 (`drawReel`) y se graba en tiempo real con `MediaRecorder` sobre `canvas.captureStream(30)`. El formato preferido es MP4/H.264 y, si no está, WebM. No suma dependencias: WebCodecs con un muxer MP4 necesitaría una librería nueva y por eso queda para una segunda etapa si hace falta mejor calidad o cadencia constante.
- **Escenas:** apertura (tipo, operación, dirección, badge), una escena por foto (hasta 12, con zoom y paneo y el nombre del ambiente opcional), datos (características y precio) y cierre (logo, "Agendá tu visita" y matrícula). Fundidos de 0,45 s. Ritmo de 2, 2,5 o 3,5 s por foto.
- **Encuadre por defecto:** "Foto completa", con la foto entera sobre un fondo desenfocado de la misma foto, para que las fotos horizontales no se recorten. La alternativa es "Llenar pantalla".
- **Zona segura:** conservadora para Reels: 250 px arriba, 520 px abajo y 80 px a los costados.
- **Limitaciones conocidas:**
  - Se graba en tiempo real: no hay que cambiar de pestaña.
  - La cadencia es variable (en Chromium headless dio unos 26 fps de promedio).
  - Las fotos importadas por URL sin CORS no se pueden grabar; la app avisa que se suban desde el dispositivo.
  - Sin música.
- **Estado:** prototipo en la rama; falta validarlo en iPhone/iPad y en Instagram.
- **Ajuste del 30/12/2026 (pedido de la dueña, con 5 reels de referencia de la marca):**
  - Selección de fotos dentro del editor del reel: se toca una miniatura para sacarla o volver a ponerla; el orden sigue saliendo de "Fotos".
  - Dos estilos nuevos copiados de los reels de la marca, sobre fotos a pantalla completa y con cierre negro con el logo blanco:
    - **"Amarillo"** (por defecto): dirección arriba; "EN VENTA" en amarillo con contorno oscuro, escrito letra por letra; badge en píldora amarilla; características centradas en amarillo; "AGENDÁ TU VISITA" en la última foto.
    - **"Con precio"**: "VENTA" grande en blanco, dirección, píldora blanca con tipo y dormitorios, y píldora negra con el precio.
  - El diseño original queda como estilo **"Editorial"**.
  - Lo que tienen las referencias y todavía no tiene el prototipo: clips de video, música y subtítulos o tipografía animada sincronizada con la voz.

## Preguntas abiertas para la persona responsable
1. ~~Matrícula de Artigue~~: ya no aplica (marca eliminada).
2. ¿En qué piezas es obligatoria la matrícula (galería, slides del feed)? (H-20)
3. ~~Logo de Artigue~~: ya no aplica.
4. ¿La licencia de Proxima Nova permite distribuir los .otf en un repositorio público? (H-18)
5. ~~Teléfonos en `DEMO`~~: quitados con la sección Agentes (siguen en el historial de git).
6. ~~B y E~~: E eliminado.
7. Referencia concreta de AVORA Studio (sitio o material).
8. ¿Formato de carrusel 4:5 (1080×1350) para todas las piezas de feed?
