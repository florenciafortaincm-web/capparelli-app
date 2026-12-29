---
name: video-generation
description: Diseño del generador de reels: escenas desde fotos y/o videos, orden, duración, transiciones, textos, audio opcional, marca opcional, export MP4 9:16. Usar al planificar o prototipar la Fase 7.
---

# video-generation

Modelo funcional del generador de reels.

## Contexto verificado del repositorio
- No existe código de video en la app.
- Debe funcionar sin IA generativa paga y en Safari/iOS (ver `video-rendering`).

## Procedimiento
1. Modelo: `reel = {formato:'1080x1920', fps:30, escenas:[{tipo:'foto'|'video', src, inicio, dur, movimiento, transicion, textos:[], campos:[]}], audio?, marca?}`.
2. Propuesta automática: 1 escena por foto seleccionada (máx. 12), escena de datos, escena de cierre con contacto y matrícula.
3. Editor: tira de escenas reordenable, duración por escena y total, preview en tiempo real con `requestAnimationFrame` sobre canvas.
4. Audio: solo archivos del usuario (no se incluye música con derechos).

## Criterios de aceptación
- Preview fiel al export.
- Duración total respeta lo configurado ±1 frame.

## Restricciones
- No usar música sin licencia.
- No depender de servicios pagos.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
