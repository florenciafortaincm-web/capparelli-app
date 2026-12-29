# Guía de agentes

_21/12/2026 · 17 agentes en `.claude/agents/`._

## Qué son y qué no son
- Son **subagentes de Claude Code**: archivos Markdown con frontmatter (`name`, `description`, `tools`, `model`, `skills`) y un prompt de sistema. Claude Code los detecta en `.claude/agents/` al iniciar la sesión.
- **No trabajan en segundo plano por su cuenta.** Solo actúan cuando se los invoca dentro de una sesión. Cada invocación arranca sin contexto previo: hay que darles el objetivo, los archivos y las restricciones.
- Cada uno tiene su propia ventana de contexto y devuelve un informe a la sesión que lo convocó.
- **Un subagente no puede lanzar otros subagentes.** La orquestación la hace la sesión principal, o el product-lead si se inicia la sesión como ese agente (`claude --agent product-lead`).
- Precargan sus skills (`skills:` en el frontmatter), así que conocen los procedimientos del proyecto.

**Validación (29/12/2026):** al reanudar la sesión Cloud, Claude Code listó los 17 agentes como tipos disponibles para el tool Agent. Esa es la prueba de detección.

## Cómo invocarlos
1. **Por pedido en lenguaje natural**: "Usá el agente render-export-engineer para auditar la exportación de carruseles". Claude delega con el tool Agent.
2. **Delegación automática**: Claude puede elegir un agente por su `description` cuando la tarea coincide. Para tareas importantes conviene nombrarlo explícitamente.
3. **Como sesión principal**: `claude --agent product-lead` (en local o en una sesión nueva) hace que la sesión entera adopte ese rol y pueda delegar.
4. **En paralelo**: la sesión principal puede lanzar varios agentes independientes a la vez (por ejemplo, investigación y auditoría de seguridad).

## Equipo
| Área | Agente | Cuándo convocarlo | Skills precargadas |
|---|---|---|---|
| Dirección | product-lead | Iniciar o cerrar una fase, priorizar, consolidar | product-audit, roadmap-planning, real-estate-content-strategy |
| Dirección | creative-director | Revisar o aprobar estética | creative-direction, design-system, template-design, instagram-safe-areas |
| Dirección | design-researcher | Evidencia externa | competitive-research |
| Dirección | real-estate-content-strategist | Objetivos comerciales, textos, aspectos legales | real-estate-content-strategy, property-content-recommendations |
| Diseño | ux-ui-designer | Flujos y pantallas de la app | responsive-design, accessibility-review, design-system, mobile-testing |
| Diseño | template-specialist | Layouts de historias y posts | template-design, layout-design, instagram-safe-areas, design-system |
| Diseño | carousel-specialist | Carruseles | carousel-design, carousel-storytelling, layout-design, field-visibility-management |
| Diseño | motion-designer | Lenguaje de reels | motion-design, instagram-safe-areas, video-generation |
| Diseño | brand-system-specialist | Marcas | brand-system, design-system |
| Ingeniería | software-architect | Estructura y modelo de datos | architecture-review, data-persistence, api-integration |
| Ingeniería | frontend-engineer | Implementar tareas aprobadas | frontend-development, field-visibility-management, responsive-design, functional-testing |
| Ingeniería | backend-ai-engineer | `api/proxy.js`, scraping, LLM | property-scraping, api-integration, security-audit |
| Ingeniería | property-data-specialist | Modelo de datos y visibilidad | property-data-normalization, field-visibility-management, data-persistence |
| Ingeniería | render-export-engineer | Render y exportación | image-rendering, high-resolution-export, batch-export, image-processing |
| Ingeniería | video-engineer | Motor de reels | video-generation, video-rendering, media-optimization |
| Calidad | performance-engineer | Carga y memoria | performance-audit, media-optimization, mobile-testing |
| Calidad | qa-security-engineer | Pruebas, seguridad, despliegue | visual-regression, functional-testing, mobile-testing, security-audit, deployment-management |

## Límites entre responsabilidades
- La estética de las **piezas** es del creative-director; la de la **app**, del ux-ui-designer.
- Los **layouts** sueltos son del template-specialist; las **secuencias**, del carousel-specialist.
- La **especificación de motion** es del motion-designer; el **encoder**, del video-engineer.
- El **esquema de datos** es del property-data-specialist; la **extracción**, del backend-ai-engineer; la **persistencia**, del software-architect.
- Solo el frontend-engineer implementa UI, y solo con una tarea aprobada.

## Tabla de convocatoria por tipo de tarea
| Tarea | Agentes mínimos |
|---|---|
| Reparar un bug de UI | frontend-engineer → qa-security-engineer |
| Layout nuevo | template-specialist → creative-director → frontend-engineer → qa-security-engineer |
| Editor de datos | property-data-specialist + ux-ui-designer → frontend-engineer → qa-security-engineer |
| Carrusel dinámico | carousel-specialist + render-export-engineer → creative-director → frontend-engineer → qa |
| Exportación | render-export-engineer + performance-engineer → qa-security-engineer |
| Multimarca | brand-system-specialist + software-architect → qa-security-engineer (regresión) |
| Reels | motion-designer + video-engineer + performance-engineer → creative-director → qa |
| Cambio de backend | backend-ai-engineer → qa-security-engineer |

## Plantilla de delegación
```
Agente: <nombre>
Objetivo: <resultado esperado, verificable>
Contexto: <IDs de backlog, archivos:líneas, decisiones previas>
Restricciones: fase actual, qué no tocar, sin commits
Entrega: resumen · evidencia · riesgos · qué requiere aprobación
```

## Capacidades reales en Claude Code Cloud
- Disponible: lectura y edición del repositorio, Bash, Chromium + Playwright, npm en el scratchpad, WebSearch, git y `gh api` sobre este repositorio.
- Limitado: red con lista de hosts permitidos (cdnjs, el sitio de Capparelli, Vercel y los portales están bloqueados); sin Safari ni iOS; sin acceso al panel de Vercel ni a sus variables.
- Los agentes heredan esas mismas limitaciones.
