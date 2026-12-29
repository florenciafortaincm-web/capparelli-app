---
name: responsive-design
description: Comportamiento responsive de la app en móvil (390 px), iPad vertical (820 px), iPad horizontal (1180 px) y desktop. Usar al auditar o proponer cambios de layout de la interfaz.
---

# responsive-design

Reglas y verificación responsive de la UI del editor.

## Contexto verificado del repositorio
- Grilla de 3 columnas `minmax(240px,280px) 1fr minmax(220px,260px)` (`index.html:1766`).
- ≤700 px: una columna; el panel izquierdo pasa a pantalla completa con botón flotante 'Datos y fotos' (`index.html:74-84`).
- Verificado 21/12/2026 en Chromium: 820 px desborda 6 px horizontalmente y el campo de precio sobresale de su tarjeta; 390 px y 1180 px sin desborde.

## Procedimiento
1. Capturar en 390×844, 820×1180, 1180×820 y 1440×900 con la prueba de humo.
2. Medir `scrollWidth > innerWidth`.
3. Revisar tamaños táctiles (≥ 44 px) y textos ≥ 11 px en controles.
4. Documentar en `docs/TESTING.md`.

## Criterios de aceptación
- Sin desborde horizontal en los cuatro anchos.
- Preview visible completa sin zoom del navegador.

## Restricciones
- Safari/iPadOS real no se puede probar en Cloud: indicarlo.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
