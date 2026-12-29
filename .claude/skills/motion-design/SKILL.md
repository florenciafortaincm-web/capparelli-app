---
name: motion-design
description: Lenguaje de movimiento para reels inmobiliarios: duración de escenas, Ken Burns, transiciones, textos animados, variante con o sin marca. Usar al especificar escenas de reels.
---

# motion-design

Presets de motion sobrios y reutilizables.

## Contexto verificado del repositorio
- La app no tiene módulo de video hoy (Fase 7).

## Procedimiento
1. Duración por escena 2,0–3,5 s; reel total configurable 10–60 s.
2. Movimiento sobre foto: zoom 100→108 % o paneo ≤ 6 % del ancho, easing ease-in-out.
3. Transiciones: corte, fundido 300 ms, deslizamiento 400 ms; una sola por reel por defecto.
4. Texto: entra 250 ms después de la escena, permanece ≥ 1,5 s, sale con la escena.
5. Escena final: contacto + matrícula ≥ 2,5 s.

## Criterios de aceptación
- Presets descritos con números.
- Textos dentro de la zona segura de reels.

## Restricciones
- No depender de IA generativa paga.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
