# Pruebas

_21/12/2026 · No hay pruebas versionadas en la app. La prueba de humo vive en `.claude/skills/visual-regression/scripts/smoke.js`._

## Entorno Cloud: qué se puede y qué no
| Capacidad | Estado |
|---|---|
| Chromium + Playwright preinstalados | ✅ (no ejecutar `playwright install`) |
| npm (registry.npmjs.org) | ✅ |
| cdnjs.cloudflare.com | ❌ bloqueado: React, ReactDOM, Babel y html2canvas no cargan si no se interceptan |
| fonts.googleapis.com / fonts.gstatic.com | ✅ permitidos |
| capparellipropiedades.com, portales, vercel.com, api.vercel.com | ❌ bloqueados |
| Safari / WebKit de iOS | ❌ no disponible. El WebKit de Playwright en Linux no equivale a Safari de iOS. |
| Clave de Groq | ❌ solo existe en Vercel; no se usa en pruebas |

### Dependencias externas de la app
| Dominio | Recursos | Necesario para |
|---|---|---|
| cdnjs.cloudflare.com | react 18.2.0, react-dom 18.2.0, babel-standalone 7.23.5, html2canvas 1.4.1 | Que la app funcione |
| fonts.googleapis.com / fonts.gstatic.com | Nunito Sans, Lora, Inter | Tipografías de Artigue y alternativas |
| Sitios de fichas (por URL) | HTML e imágenes | Importación y fotos remotas |
| api.groq.com (desde Vercel) | Extracción con LLM | Importación automática |

### Propuesta para resolver los bloqueos (sin modificar la app todavía)
1. **Ya funciona:** interceptar cdnjs en Playwright y servir copias npm de las mismas versiones desde el scratchpad. No requiere cambiar la red ni el repositorio.
2. **Recomendado a mediano plazo (requiere aprobación, paso M1 de `docs/ARCHITECTURE.md`):** servir las librerías desde el propio dominio (`/vendor/`). Así producción no depende de cdnjs y las pruebas no necesitan interceptar.
3. **Opcional:** habilitar en un entorno Cloud propio de este repositorio los hosts `cdnjs.cloudflare.com` y `capparellipropiedades.com` (para fixtures reales). No conviene agregarlos al entorno "Default", que comparten todos los repositorios.
4. **iOS/iPadOS:** pruebas manuales en dispositivo real por la persona responsable, con la checklist de abajo; o un servicio de dispositivos en la nube (con costo: **no** se propone).

## Cómo correr la prueba de humo
```bash
cd /tmp/<scratchpad> && mkdir -p vt && cd vt && npm init -y && npm i react@18.2.0 react-dom@18.2.0 @babel/standalone@7.23.5 html2canvas@1.4.1
```
```bash
cd /home/user/capparelli-app && python3 -m http.server 8765 --bind 127.0.0.1
```
```bash
SCRATCH=/tmp/<scratchpad>/vt node /home/user/capparelli-app/.claude/skills/visual-regression/scripts/smoke.js
```
`SCRATCH` debe contener `node_modules/` y `photos/p1.jpg … p6.jpg` (fotos sintéticas generadas con PIL o fotos de prueba sin datos personales). Las salidas se guardan en `$SCRATCH/out/`.

## Resultados del 21/12/2026 (Chromium, librerías locales)
| Caso | Resultado |
|---|---|
| Carga sin errores de JS (solo el aviso de Babel en el navegador) | Pasa |
| Proxima Nova e Inter cargadas | Pasa (Lora y Nunito Sans se cargan recién al usarse) |
| Subir 6 fotos y seleccionarlas | Pasa |
| 17 layouts de historia renderizan | Pasa |
| Exportar historia A y L → 1080×1920 | Pasa (450–600 ms, ~150 KB) |
| Exportar galería → 1080×1920 | Pasa |
| Exportar slide del feed → 1080×1080 | Pasa |
| Exportar portada del feed → formato fijo | **Falla** (1080×1208) |
| Sugerir layout → 3 sugerencias | Pasa |
| Comparar variantes → miniaturas | **Falla** (0 miniaturas; causa en H-01) |
| Sin desborde en 390 / 1180 / 1440 px | Pasa |
| Sin desborde en 820 px | **Falla** (826 px) |
| Importación por URL | No ejecutable (red y clave) |
| Safari / iOS | No ejecutable |

## Reels (30/12/2026, Chromium, `reel-check.js`)
| Caso | Resultado |
|---|---|
| Pestaña Reel, vista previa en canvas, barra de tiempo | Pasa |
| Duración con 6 fotos a 2,5 s | 19,7 s |
| Formatos que soporta MediaRecorder en Chromium | mp4/avc1 sí, webm sí |
| Grabación | 20 s (tiempo real); archivo MP4 H.264 Constrained Baseline, 1080×1920, ~5,7 MB |
| Cadencia | Variable, ~26 fps de promedio (headless) |
| Errores de consola | Ninguno |
| Estilos Amarillo / Con precio / Editorial y selección de fotos (`reel-styles-check.js`) | Pasa: al sacar 2 de 6 fotos la duración baja de 15,9 s a 11,8 s; sin errores |
| Grabación con el estilo Amarillo | MP4 H.264, 1080×1920, 16,1 s |
| Safari iPhone/iPad, subida a Instagram | **No probado** (manual) |

### Vistas previas de Vercel y `GROQ_API_KEY`
- Cada deployment de Vercel tiene su propia URL y conserva las variables de entorno con las que se construyó. Si se cambia una variable, hace falta un deployment nuevo (Redeploy o push) y abrir **su** URL.
- Para que la importación por link funcione en las vistas previas de las ramas, `GROQ_API_KEY` tiene que tener tildado el entorno **Preview** (Settings → Environment Variables). Si no, `api/proxy.js:9` responde "GROQ_API_KEY no configurada en Vercel."
- Para probar el reel no hace falta la clave: alcanza con la carga manual y las fotos subidas desde el dispositivo.

### Checklist manual de reels en iPhone/iPad
1. Abrir la app en Safari, subir de 4 a 8 fotos desde Fotos y ordenarlas.
2. En la pestaña Reel, reproducir la vista previa: ¿se ve fluida?
3. Tocar "Generar reel" sin bloquear la pantalla, esperar y después tocar "Compartir / Guardar" → "Guardar video".
4. Revisar en Fotos que el video dure lo esperado, que no tenga cortes y que los textos se lean.
5. Subirlo como Reel a Instagram (se puede como borrador): ¿lo acepta? ¿algún texto queda tapado por la interfaz?

## Casos funcionales (checklist)
1. Carga manual de cada tipo, incluido Terreno.
2. Importar URL (en producción, por la persona responsable): datos correctos, fotos sin logos, "Cargar 10 más".
3. Pegar texto.
4. Subir, seleccionar, deseleccionar, reordenar, eliminar e intercambiar fotos (tap en un slot).
5. Zoom y paneo en una foto; exportar y verificar el encuadre.
6. Cada modo de logo (sin logo, 5 posiciones, libre, H/V, claro/oscuro) en ambas marcas.
7. Favoritos, recientes y presets (guardar, aplicar, renombrar, eliminar, límite de 10) tras recargar.
8. Sugerir layout y comparar variantes.
9. Exportar en historia, feed (todas las slides) y galería.

## Dispositivos reales (manual, persona responsable)
| Dispositivo | Verificar |
|---|---|
| iPhone (Safari) | Carga, panel "Datos y fotos", subir fotos desde Fotos, pellizco y arrastre en fotos, exportar → guardar en Fotos, memoria con 20 fotos |
| iPad (Safari, vertical y horizontal) | Grilla de 3 columnas, arrastre del logo libre, flujo de descarga (iPadOS se identifica como Mac: H-13) |
| Desktop Safari / Chrome | Exportación y nombres de archivo |
Registrar el modelo, la versión del sistema y capturas.

## Regresión visual
Antes de cualquier cambio visual: generar la línea base con la prueba de humo; después del cambio, comparar las capturas por diferencia de píxeles y justificar cada diferencia.
