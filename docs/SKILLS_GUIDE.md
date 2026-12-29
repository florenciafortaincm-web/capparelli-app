# Guía de skills

_21/12/2026 · 36 skills en `.claude/skills/<nombre>/SKILL.md`._

## Cómo funcionan
- Cada skill es una carpeta con `SKILL.md` (frontmatter `name` y `description`, más procedimiento, criterios de aceptación y restricciones). Pueden incluir archivos de apoyo (por ejemplo, `visual-regression/scripts/smoke.js`).
- **Activación automática:** Claude carga una skill cuando la tarea coincide con su `description`.
- **Invocación manual:** escribir `/nombre-de-skill [argumentos]` en la sesión.
- **Solo manuales** (`disable-model-invocation: true`): no se activan solas para evitar trabajo pesado o sensible sin pedido explícito.
- **Delegables:** cualquier skill precargada en un agente (campo `skills:`) se usa dentro de ese subagente cuando se lo convoca.

**Validación (29/12/2026):** al reanudar la sesión, Claude Code listó las 32 skills automáticas como disponibles, cada una con su descripción. Las 4 manuales no aparecen en esa lista porque no se ofrecen para activación automática, que es el comportamiento esperado; se invocan con `/nombre`.

## Inventario
| Grupo | Skill | Activación | Agentes que la precargan |
|---|---|---|---|
| Producto | product-audit | **Manual** | product-lead |
| Producto | competitive-research | **Manual** | design-researcher |
| Producto | roadmap-planning | **Manual** | product-lead |
| Producto | real-estate-content-strategy | Auto | product-lead, real-estate-content-strategist |
| Producto | property-content-recommendations | Auto | real-estate-content-strategist |
| Diseño | creative-direction | Auto | creative-director |
| Diseño | design-system | Auto | creative-director, ux-ui-designer, template-specialist, brand-system-specialist |
| Diseño | template-design | Auto | creative-director, template-specialist |
| Diseño | layout-design | Auto | template-specialist, carousel-specialist |
| Diseño | carousel-design | Auto | carousel-specialist |
| Diseño | carousel-storytelling | Auto | carousel-specialist |
| Diseño | motion-design | Auto | motion-designer |
| Diseño | brand-system | Auto | brand-system-specialist |
| Diseño | instagram-safe-areas | Auto | creative-director, template-specialist, motion-designer |
| Diseño | responsive-design | Auto | ux-ui-designer, frontend-engineer |
| Diseño | accessibility-review | Auto | ux-ui-designer |
| Desarrollo | architecture-review | Auto | software-architect |
| Desarrollo | frontend-development | Auto | frontend-engineer |
| Desarrollo | property-scraping | Auto | backend-ai-engineer |
| Desarrollo | property-data-normalization | Auto | property-data-specialist |
| Desarrollo | field-visibility-management | Auto | carousel-specialist, frontend-engineer, property-data-specialist |
| Desarrollo | api-integration | Auto | software-architect, backend-ai-engineer |
| Desarrollo | data-persistence | Auto | software-architect, property-data-specialist |
| Multimedia | image-processing | Auto | render-export-engineer |
| Multimedia | image-rendering | Auto | render-export-engineer |
| Multimedia | high-resolution-export | Auto | render-export-engineer |
| Multimedia | batch-export | Auto | render-export-engineer |
| Multimedia | video-generation | Auto | motion-designer, video-engineer |
| Multimedia | video-rendering | Auto | video-engineer |
| Multimedia | media-optimization | Auto | video-engineer, performance-engineer |
| Calidad | visual-regression | Auto | qa-security-engineer |
| Calidad | functional-testing | Auto | frontend-engineer, qa-security-engineer |
| Calidad | mobile-testing | Auto | ux-ui-designer, performance-engineer, qa-security-engineer |
| Calidad | performance-audit | Auto | performance-engineer |
| Calidad | security-audit | Auto | backend-ai-engineer, qa-security-engineer |
| Calidad | deployment-management | **Manual** | qa-security-engineer |

## Convenciones para editar skills
- Toda cifra o comportamiento citado lleva `archivo:línea` o fecha de medición.
- Al cambiar el código, actualizar el "Contexto verificado" de las skills afectadas (`grep -rl "index.html:" .claude/skills`).
- No crear skills que solo repitan su nombre: deben tener procedimiento, criterios y restricciones.
