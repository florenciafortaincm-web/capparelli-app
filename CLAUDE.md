# CLAUDE.md — capparelli-app

Generador web de piezas inmobiliarias para Instagram (historias, publicaciones/carruseles y galerías) para **Capparelli Propiedades** (única marca desde el 30/12/2026; Artigue se eliminó). Está en producción en Vercel y se despliega automáticamente con cada push a `main`.

## Estado y fase
- **Fase 0 cerrada y Fase 1 en curso** (aprobadas el 30/12/2026, ver `docs/APPROVALS.md`). Solo se implementa lo que figure aprobado allí. Sin cambios de dependencias ni de infraestructura sin aprobación específica.
- Estado real verificado: `docs/CURRENT_STATE.md`. Para continuar desde una sesión nueva, leer `docs/SESSION_HANDOFF.md`.

## Estructura
| Ruta | Qué es |
|---|---|
| `index.html` | Toda la app: React 18 UMD + JSX transpilado en el navegador por Babel standalone. Íconos y logos inline. ~2.060 líneas. |
| `api/proxy.js` | Función serverless de Vercel: descarga la ficha por URL, extrae fotos con regex y datos con Groq (`GROQ_API_KEY`). |
| `vercel.json` | Un rewrite redundante de `/api/(.*)`. |
| `fonts/` | Proxima Nova en .otf (fuente comercial). |
| `assets/` | `icons.js` y 4 SVG de logo **no referenciados** (copias de lo que está inline). |
| `.claude/agents/` | 17 agentes especialistas (ver `docs/AGENTS_GUIDE.md`). |
| `.claude/skills/` | 36 skills (ver `docs/SKILLS_GUIDE.md`). |
| `docs/` | Documentación del proyecto. |

No hay `package.json`, build, tests ni linter en el repositorio.

## Reglas obligatorias
1. Trabajar solo en la rama de desarrollo asignada (`claude/...`). Nunca `main`, nunca merge, nunca deploy, nunca cambiar la visibilidad del repo.
2. Commits, push y PR solo con aprobación explícita de la persona responsable.
3. No alterar estética, colores, tipografías, logos, guías seguras (140/265/50 px sobre 1080×1920), zona link (18 % inferior) ni zócalos de matrícula sin aprobación.
4. No eliminar funcionalidades existentes sin aprobación. Ya eliminadas con aprobación (30/12/2026): marca Artigue, sección "Agentes", layouts A, C, E, F, J y O (G y H se restauraron el 30/12/2026). La pestaña Galería está desactivada (código conservado).
5. No inventar datos inmobiliarios, condiciones comerciales, resultados de pruebas ni fuentes.
6. No exponer secretos (se puede nombrar `GROQ_API_KEY`, nunca su valor). No activar APIs ni servicios con costo.
7. Toda afirmación sobre el código cita `archivo:línea`; toda afirmación externa cita URL y fecha.

## Cómo probar (entorno Cloud)
`cdnjs.cloudflare.com` está bloqueado. La prueba de humo con Playwright sirve las librerías desde copias npm en el scratchpad (nunca dentro del repo): ver `docs/TESTING.md` y `.claude/skills/visual-regression/`. Lo probado en Chromium **no** equivale a Safari/iOS.

## Convenciones del código
- Estilos inline; componentes de pieza escalan con `s = W/295` (historias) o `W/285` (feed); preview con `W = 320`, exportación ×3,375 → 1080 px.
- Todo lo que no debe exportarse lleva `data-noexport="1"`.
- Un layout nuevo se registra en 7 lugares: `SLAYS`, `LMAP`, `TNAMES`, `ThumbSVG`, `minPh`, `slots`, `FAM`.
- Carruseles: los tipos están en `CAR_TYPES` y la secuencia de slides la arma `buildCarousel(tipo, nFotos, data)`. Todas las slides son 1:1 (1080×1080).
- Reels (prototipo): `ReelStudio` dibuja en canvas 1080×1920 con `drawReel` y graba con `MediaRecorder`. Las escenas las arma `buildReel`. La zona segura es `REEL_SAFE`.

## Documentación
Producto: `docs/PRODUCT_VISION.md`, `docs/ROADMAP.md`, `docs/BACKLOG.md`, `docs/APPROVALS.md`, `docs/DECISIONS.md`.
Técnica: `docs/CURRENT_STATE.md`, `docs/AUDIT_REPORT.md`, `docs/ARCHITECTURE.md`, `docs/TESTING.md`.
Diseño: `docs/DESIGN_SYSTEM.md`, `docs/LAYOUT_CATALOG.md`, `docs/SAFE_AREAS.md`.
Equipo: `docs/AGENTS_GUIDE.md`, `docs/SKILLS_GUIDE.md`. Contexto: `docs/PROJECT_CONTEXT.md`, `docs/COMPETITIVE_RESEARCH.md`. Continuidad: `docs/SESSION_HANDOFF.md`.
