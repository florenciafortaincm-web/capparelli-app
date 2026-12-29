---
name: field-visibility-management
description: Modelo de tres niveles de datos (original extraído / editado por usuario / visible en cada pieza) y visibilidad independiente por historia, página de carrusel o escena de reel. Usar al diseñar el editor de información.
---

# field-visibility-management

Define cómo ocultar sin borrar y restaurar sin perder ediciones.

## Contexto verificado del repositorio
- Hoy existe un solo nivel: `data` se sobrescribe al importar (`applyEx`) y la visibilidad depende de que el campo esté vacío.
- Ocultar un dato hoy implica borrarlo (se pierde).
- Agentes tienen un flag `on` propio: es el único precedente de visibilidad.

## Procedimiento
1. Modelo: `original` (inmutable), `edits` (parches por campo), `valor = edits[k] ?? original[k]`.
2. Visibilidad: `visibility[scope][k] = true|false`, donde scope = global | pieza:<id> | pagina:<id> | escena:<id>; herencia global → local.
3. Orden de características: lista `order[]` por scope.
4. Campos personalizados: `{id, label, valor, icono?}` en `custom[]`.
5. Restaurar: por campo (borra `edits[k]`) o todo.
6. Persistir junto al proyecto (ver `data-persistence`).

## Criterios de aceptación
- Ocultar y volver a mostrar conserva el valor.
- Restaurar recupera el valor extraído.
- Cambiar visibilidad en una página no afecta a otras.

## Restricciones
- Mantener compatibilidad con layouts actuales que leen `data.x` directamente (adaptador).
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
