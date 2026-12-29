---
name: accessibility-review
description: Revisión de accesibilidad de la interfaz del editor (WCAG 2.1 AA): contraste, etiquetas, foco, teclado, objetivos táctiles. Usar al auditar o antes de aprobar cambios de UI.
---

# accessibility-review

Checklist AA adaptada a un editor visual.

## Contexto verificado del repositorio
- Botones de ícono sin `aria-label` (★ favoritos, ✕, ✏, ‹ ›).
- Etiquetas `<label>` sin `htmlFor` en `Inp`, `Sel`, `MRow`.
- Textos de 7–9 px en controles (ej. nombres de layouts 8 px, `index.html:1487`).
- Miniaturas de fotos con `<img>` sin `alt`.

## Procedimiento
1. Contraste de texto de UI ≥ 4,5:1 (≥ 3:1 para ≥ 18 px).
2. Todo control con nombre accesible.
3. Navegación completa por teclado y foco visible.
4. Objetivos táctiles ≥ 44×44 px en móvil.
5. Alternativa por botones para todo lo que hoy es solo arrastre (reordenar fotos ya tiene funciones `up/dn` sin UI).

## Criterios de aceptación
- Lista de incumplimientos con línea y severidad.

## Restricciones
- La accesibilidad de las piezas exportadas (imágenes) se cubre con texto alternativo sugerido, no cambiando el diseño.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
