# Arquitectura

_21/12/2026 · Estado: actual verificado + propuesta pendiente de aprobación._

## 1. Arquitectura actual
```
Navegador
 └─ index.html
     ├─ <script> capIcon (íconos inline)
     ├─ cdnjs: react 18.2.0 UMD · react-dom 18.2.0 UMD · @babel/standalone 7.23.5 · html2canvas 1.4.1
     ├─ Google Fonts: Nunito Sans, Lora, Inter · fonts/*.otf Proxima Nova
     └─ <script type="text/babel"> App (≈2.170 líneas JSX)
          ├─ marcas BR, logos SVG inline
          ├─ componentes de pieza (Feats, PT, InfoInner, LZ, DMat, LogoOverlay, PhotoSlot, Drag…)
          ├─ 17 layouts de historia · 3 de galería · 3 slides de feed
          ├─ UI (Card, Inp, Sel, MRow, PhotoMgr, LayoutThumb…)
          └─ App: estado (≈45 useState) + localStorage + exportación con html2canvas
Vercel
 ├─ estático: index.html, fonts/, assets/ (sin uso)
 └─ api/proxy.js  →  fetch(ficha)  →  Groq chat completions (openai/gpt-oss-20b)
```
**Flujo de exportación:** pieza activa (DOM a W=320) → `html2canvas(scale 3,375, ignoreElements data-noexport)` → JPEG 0,92 → descarga (desktop) o ventana nueva (móvil).

**Flujo de importación:** URL → `POST /api/proxy {url}` → HTML → regex de imágenes + texto plano (12 k caracteres) → prompt → JSON → `applyEx` → `data` + fotos.

## 2. Integraciones
| Servicio | Uso | Credencial | Costo |
|---|---|---|---|
| Groq API | Extracción de datos | `GROQ_API_KEY` (Vercel) | Según el plan de la cuenta (no verificado). Endpoint abierto: ver H-15. |
| cdnjs | Librerías JS | — | Gratis |
| Google Fonts | Tipografías | — | Gratis |
| Vercel | Hosting y funciones | Integración GitHub | Según plan |

## 3. Principios de evolución
1. **La app funciona en cada paso**: cada cambio se verifica con regresión visual y se puede revertir.
2. **Sin reescritura**: se extrae, no se reimplementa.
3. **Sin servicios pagos nuevos.**
4. **El modelo de documento manda**: la UI y el render leen un modelo serializable (persistible y exportable).

## 4. Propuesta de modularización incremental
| Paso | Cambio | Verificación | Riesgo |
|---|---|---|---|
| M0 | Arnés de pruebas: prueba de humo + regresión visual con línea base (sin tocar la app) | Capturas de referencia | Ninguno |
| M1 | Librerías CDN servidas desde el propio dominio (`/vendor/…`), mismas versiones | Regresión idéntica | Bajo. Elimina la dependencia de cdnjs y facilita las pruebas en Cloud. |
| M2 | Separar el JSX en archivos `.jsx` que se siguen cargando con `type="text/babel" src=…` | Regresión idéntica | Bajo |
| M3 | Precompilar el JSX con esbuild (binario npm, sin servicio) a un `app.js`; quitar Babel del runtime | Regresión idéntica + tiempo de carga | Medio: introduce un paso de build en Vercel (`buildCommand`) |
| M4 | Registro único de layouts (`LAYOUTS = [{id, nombre, comp, thumb, minPh, slots, familia, campos}]`) en lugar de 7 estructuras | Regresión idéntica | Bajo |
| M5 | Modelo de documento + persistencia en IndexedDB | Pruebas funcionales | Medio |
| M6 | Motor de exportación offscreen a tamaño fijo | Dimensiones exactas + diferencia preview/export | Medio |

Alternativa considerada: migrar a Vite/Next. Se descarta por ahora (reescritura encubierta y mayor riesgo).

## 5. Modelo de documento propuesto
```js
Proyecto {
  schemaVersion, id, creado, modificado,
  marcaId | null,
  propiedad: { original:{…}, edits:{…}, custom:[{id,label,valor,icono}], fuente:{url, fecha} },
  fotos: [{ id, blobKey, ancho, alto, origen:'url'|'archivo', urlOriginal }],
  piezas: [
    { id, tipo:'historia'|'post'|'carrusel'|'reel', formato:'1080x1920'|'1080x1350'|'1080x1080',
      objetivo, estilo:{ logo:{modo,pos,vert,tono,xy}, grilla, … },
      paginas|escenas: [{ id, tipo, layoutId, fotos:[{id, zoom, offX, offY}],
                          visibilidad:{campo:bool}, orden:[campo], textos:{…}, estiloLocal }] }
  ]
}
```
- Valor de un campo = `edits[k] ?? original[k]`; ocultar no borra; restaurar = borrar `edits[k]`.
- Las historias son piezas de una sola página: los layouts actuales funcionan con un adaptador `toLegacyData(pagina)`.

## 6. Exportación (diseño objetivo)
- Render offscreen en un contenedor con el tamaño lógico del formato (por ejemplo, 320×569 para historia o 320×400 para 4:5) y escala exacta a 1080; corrección de redondeo a la medida final.
- `canvas.toBlob` (PNG o JPG), liberación del canvas entre piezas, ZIP con fflate (pendiente de aprobación).
- iOS: Web Share API con archivos; ventana como alternativa.
- Imágenes remotas: endpoint `/api/img?u=` que devuelva la imagen con CORS desde el mismo dominio (allowlist de hosts), para evitar canvas "tainted".
- Evaluación de motores (html2canvas offscreen, html2canvas-pro, Canvas 2D directo) con la batería de la skill `image-rendering`.

## 7. Reels (diseño objetivo, Fase 7)
Pipeline: modelo de escenas → reproductor canvas (`requestAnimationFrame`) → encoder:
1. **WebCodecs VideoEncoder H.264 + muxer MP4 en JS**: preferido donde esté disponible (iOS 26+ según caniuse, consultado el 21/12/2026).
2. **MediaRecorder** sobre `canvas.captureStream()`: alternativa (MP4 en Safari, WebM en Chromium).
3. **ffmpeg.wasm single-thread**: último recurso, lento.
Sin COOP/COEP en producción mientras no se evalúe su impacto. Requiere pruebas en dispositivos reales.

## 8. Backend (diseño objetivo)
- Validar la URL: solo `https`, allowlist de dominios de portales y del sitio propio, bloqueo de IP privadas, tamaño máximo y timeout.
- CORS restringido al dominio de la app; control de `Origin`; rate limit simple por IP (en memoria o en Vercel KV si existe sin costo; a evaluar).
- Extracción determinística primero (JSON-LD, og:image, patrones del sitio) y LLM solo para completar.
- Errores sin detalles internos.
