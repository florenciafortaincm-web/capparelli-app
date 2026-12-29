# Visión de producto

_Versión 0.1 — 21/12/2026 — pendiente de aprobación._

## Propósito
Un estudio de contenido inmobiliario que, a partir de la información **real** de una propiedad, genere en minutos historias, publicaciones, carruseles y reels profesionales con la identidad de la marca elegida, en computadora, iPad y teléfono.

## Principios de preservación (no negociables)
1. La importación por URL con extracción automática de datos y fotos sigue siendo el punto de partida.
2. Los 17 layouts de historia, los 3 de galería y el feed actual siguen disponibles hasta que haya reemplazos aprobados.
3. Estética, colores y tipografías actuales; logos oficiales de Capparelli; identidad de Artigue.
4. Controles de logo: posición fija (5 posiciones) o libre con snaps, orientación horizontal/vertical, tono claro/oscuro, sin logo.
5. Guías seguras de Instagram, zona reservada para link/sticker y zócalo de matrícula.
6. Favoritos, recientes, presets y sugerencias (operativos). La comparación de variantes **no funciona hoy** (ver `docs/AUDIT_REPORT.md` H-01): se repara, no se elimina.
7. Funcionamiento en desktop, tablet y móvil.

## Principios de evolución
- **Rápido por defecto, potente si se necesita**: siempre una propuesta automática en un paso; la personalización es opcional.
- **Datos verdaderos**: nada se afirma en una pieza que no esté en la ficha o confirmado por el usuario.
- **Incremental**: cada cambio deja la app funcionando y es verificable por regresión visual.
- **Sin costos obligatorios**: ninguna funcionalidad central depende de servicios pagos o IA generativa paga.
- **Sin pérdida de trabajo**: el proyecto en curso sobrevive a una recarga.

## Objetivos funcionales (resumen)
| Área | Hoy | Objetivo |
|---|---|---|
| A. Historias | 17 layouts + recomendador por fotos/datos | Tipos de contenido por objetivo comercial; recomendaciones basadas en datos verificables; biblioteca ampliada en familias |
| B. Editor de datos | Un solo nivel; ocultar = borrar | Original / editado / visible; ocultar sin borrar; reordenar; campos propios; restaurar; visibilidad por pieza, página o escena |
| C. Carruseles | Secuencia fija portada + fotos + CTA; portada de altura variable | Editor de páginas independientes con identidad compartida, propuesta automática, 1080×1350 |
| D. Exportación | html2canvas sobre la preview, JPEG, una pieza por vez | Independiente de pantalla, PNG/JPG, ZIP numerado, coincidencia preview/export, memoria controlada en iOS |
| E. Reels | No existe | Módulo MP4 9:16 desde fotos/videos, sin servicios pagos obligatorios |
| F. Multimarca | Objeto `BR` en código con 2 marcas | Apartado de marcas configurable; modo sin marca que conserva requisitos legales |
| G. UX | 3 columnas, muchos controles visibles | Flujo guiado de pocos pasos, panel avanzado opcional, táctil y accesible |

## Catálogo de objetivos comerciales (propuesta)
Presentación general · Lanzamiento · Precio destacado · Oportunidad · Retasada (solo con precio anterior confirmado) · Diferenciales · Aspiracional · Ubicación destacada · Amenities · Apto crédito · Financiación · Últimas unidades · Inversión en pozo · Entrega inmediata · Recordatorio · Invitación a coordinar visita.
Las reglas de habilitación de cada uno están en `.claude/skills/real-estate-content-strategy/SKILL.md`.

## Propuesta de evolución de experiencia de usuario
1. **Inicio en un paso**: campo de URL grande al abrir ("Pegá el link de la propiedad"), con "Cargar manualmente" como alternativa. Hoy la carga automática está escondida detrás de "Modo de carga → Automático".
2. **Flujo en 3 pasos visibles**: 1) Propiedad (datos y fotos) → 2) Pieza (tipo y objetivo, propuesta automática) → 3) Ajustar y exportar.
3. **Panel avanzado plegable**: logo, color de grilla, zonas seguras, presets, dentro de "Ajustes de diseño".
4. **Contraste automático del logo**: sugerir el tono oscuro en layouts de fondo claro (G, H, K, M), donde hoy el logo blanco puede quedar invisible.
5. **Móvil**: preview arriba y una barra inferior con pestañas (Datos · Fotos · Diseño · Exportar), en lugar de un único botón flotante.
6. **iPad**: dos columnas (controles | preview), porque en 820 px las tres columnas desbordan.
7. **Accesibilidad**: nombres accesibles en botones de ícono, objetivos táctiles de al menos 44 px, alternativa por botones al arrastre.
8. **Prevención de pérdida**: autoguardado del proyecto y "Continuar donde lo dejaste".

Responsables: ux-ui-designer (con frontend-engineer y performance-engineer). Cada punto es un ítem de `docs/BACKLOG.md`.
