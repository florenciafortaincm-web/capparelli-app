---
name: deployment-management
description: Gestión de despliegues en Vercel: integración GitHub, producción desde main, previews por rama, variables de entorno. Invocar manualmente; nunca despliega por sí misma.
disable-model-invocation: true
---

# deployment-management

Cómo se despliega hoy y qué controles aplicar.

## Contexto verificado del repositorio
- GitHub registra deployments 'Production' de Vercel por cada push a `main` (último: `204efa6`, 30/08/2026).
- No hay CLI ni token de Vercel en el entorno Cloud; vercel.com y api.vercel.com están bloqueados por la red.
- `vercel.json`: solo `rewrites` de `/api/(.*)` a sí mismo (redundante).

## Procedimiento
1. Verificar estado vía GitHub: `gh api repos/<owner>/<repo>/deployments?per_page=5`.
2. Las ramas de trabajo generan previews si la integración lo tiene habilitado (verificar en el panel de Vercel; no visible desde Cloud).
3. Checklist pre-merge: regresión visual, pruebas funcionales, auditoría de seguridad, aprobación en `docs/APPROVALS.md`.
4. Merge a `main` = despliegue a producción: solo la persona responsable lo decide.

## Criterios de aceptación
- Checklist completo y aprobado antes de cualquier merge.

## Restricciones
- Nunca merge, push a main ni despliegue desde un agente.
- No modificar variables de entorno ni dominios.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
