---
name: roadmap-planning
description: Planificación del roadmap por fases con objetivos, tareas, responsables, dependencias, riesgos, criterios de aceptación y puntos de aprobación. Invocar manualmente al cerrar una auditoría o fase.
disable-model-invocation: true
---

# roadmap-planning

Mantiene `docs/ROADMAP.md` y `docs/BACKLOG.md` consistentes entre sí.

## Contexto verificado del repositorio
- Fases acordadas 0–9 (ver `docs/ROADMAP.md`); calidad de exportación, rendimiento, seguridad y mobile son transversales.
- IDs de backlog con formato `F<fase>-<n>` (ej. `F1-03`).

## Procedimiento
1. Partir de `docs/AUDIT_REPORT.md` (problemas) y `docs/PRODUCT_VISION.md` (objetivos).
2. Agrupar trabajo por fase; mover a la fase más temprana lo que bloquea a otras (ej. motor de export antes de carruseles ZIP).
3. Para cada ítem: ID, título, responsable (agente), dependencias (IDs), riesgo, criterio de aceptación verificable, requiere aprobación (sí/no).
4. Verificar que no haya dependencias circulares ni ítems sin responsable.
5. Registrar el cambio en `docs/DECISIONS.md` si altera el orden acordado.

## Criterios de aceptación
- Todo ítem tiene criterio de aceptación medible.
- El orden respeta dependencias.
- Cada fase termina en un punto de aprobación.

## Restricciones
- No iniciar fases: solo planificar.
- No cambiar prioridades acordadas sin aprobación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
