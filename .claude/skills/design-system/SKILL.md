---
name: design-system
description: Sistema de diseño de capparelli-app: tokens (color, tipografía, espaciado, escala s=W/295), componentes de pieza (InfoInner, Feats, PT, Exp, LZ, DMat, LogoOverlay) y de UI (Card, Inp, Sel, MRow). Usar al documentar o extender componentes.
---

# design-system

Documenta y protege los tokens y componentes existentes.

## Contexto verificado del repositorio
- Escala de piezas: `s = W/295` en historias, `W/285` en feed; preview `W = 320` (`index.html:1743`).
- Componentes de pieza: `Feats`, `TerrenoFeats`, `SmartFeats`, `PT` (precio), `Exp` (expensas), `InfoInner`, `LZ`, `DMat`, `SLogo`, `SDragLogo`, `LogoOverlay`, `SafeZones`, `PhotoSlot`.
- Componentes de UI: `Card`, `Inp`, `Sel`, `MRow`, `SLabel`, `SDivider`, `LayoutThumb`, `ThumbSVG`.
- Estilos inline; solo hay CSS global mínimo (`index.html:68-86`).

## Procedimiento
1. Ubicar el componente con `grep -n "function X\|const X=" index.html`.
2. Registrar props, tokens usados y dependencias en `docs/DESIGN_SYSTEM.md`.
3. Al proponer un componente nuevo, reutilizar tokens existentes; si falta uno, proponerlo como token con nombre.
4. Marcar duplicaciones (ej. el bloque 'ZONA LINK / WHATSAPP' copiado en D, G, H, I, K, N, O, R).

## Criterios de aceptación
- Cada token tiene nombre, valor y uso.
- Duplicaciones identificadas con línea.

## Restricciones
- No renombrar ni mover componentes en Fase 0.
- No introducir librerías de UI.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
