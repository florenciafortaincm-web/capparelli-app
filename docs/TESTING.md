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
