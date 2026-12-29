---
name: architecture-review
description: Revisión de arquitectura de capparelli-app y evaluación de modularización incremental (sin reescritura). Usar al proponer cambios estructurales, build, módulos o modelos de estado.
---

# architecture-review

Evalúa propuestas técnicas contra el principio 'la app funciona en cada paso'.

## Contexto verificado del repositorio
- Sin `package.json` ni build: React 18.2 UMD + Babel standalone 7.23.5 + html2canvas 1.4.1 desde cdnjs (`index.html:64-67`).
- Todo el JSX (~2.170 líneas) se transpila en el navegador en cada carga.
- Estado: ~45 `useState` en `App` (`index.html:1504`); sin contexto salvo `SwapCtx`.
- Vercel: estático + función `api/proxy.js`; `vercel.json` solo tiene un rewrite redundante de `/api/(.*)`.

## Procedimiento
1. Describir la propuesta como secuencia de pasos pequeños y reversibles.
2. Para cada paso: qué cambia, cómo se verifica (regresión visual + prueba funcional), cómo se revierte.
3. Evaluar impacto en: carga móvil, exportación, despliegue Vercel, mantenibilidad, costo.
4. Comparar al menos 2 alternativas (ej. JSX precompilado con esbuild vs. módulos ES sin build vs. mantener Babel).
5. Registrar ADR en `docs/DECISIONS.md`.

## Criterios de aceptación
- Cada paso tiene verificación y reversión.
- No requiere servicios pagos.
- Preserva URL y flujo actuales.

## Restricciones
- No implementar refactors en Fase 0.
- No cambiar `vercel.json` ni agregar dependencias sin aprobación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
