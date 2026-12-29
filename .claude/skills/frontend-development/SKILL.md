---
name: frontend-development
description: Implementación de cambios aprobados en index.html (React 18 sin build, estilos inline). Usar solo con una tarea aprobada del backlog.
---

# frontend-development

Convenciones para tocar el código sin regresiones.

## Contexto verificado del repositorio
- Los elementos de guía llevan `data-noexport="1"` y se excluyen en `html2canvas` con `ignoreElements` (`index.html:1311`).
- Bug verificado: los renders ocultos de variantes están envueltos en un `div data-noexport` (`index.html:2250`), por eso html2canvas descarta el nodo y las miniaturas nunca se generan (error silenciado en `catch(e){}`).
- `pRef` se pasa a la pieza activa; la exportación captura ese nodo.
- `PhotoSlot` guarda zoom/encuadre en estado local: se pierde al cambiar de layout.

## Procedimiento
1. Confirmar ID aprobado en `docs/APPROVALS.md`.
2. Leer el área afectada completa antes de editar.
3. Hacer el cambio mínimo; mantener estilo de código (compacto, inline).
4. Ejecutar la prueba de humo y la regresión visual de los 17 layouts + feed + galería.
5. Verificar consola sin errores nuevos.
6. Documentar en el informe: diff resumido, evidencia, riesgos.

## Criterios de aceptación
- Regresión visual sin cambios no intencionados.
- Sin errores de consola nuevos.
- Export con dimensiones esperadas.

## Restricciones
- No mezclar refactor con funcionalidad.
- No cambiar dependencias CDN sin aprobación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
