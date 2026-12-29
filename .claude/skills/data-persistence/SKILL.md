---
name: data-persistence
description: Persistencia local de trabajo (favoritos, recientes, presets y futuros proyectos/historial) y prevención de pérdida de trabajo. Usar al diseñar proyectos, autosave o biblioteca.
---

# data-persistence

Hoy casi nada se guarda; esta skill define cómo hacerlo sin servidor.

## Contexto verificado del repositorio
- `localStorage`: `cap_favs`, `cap_recents` (5), `cap_presets` (máx. 10; guardan configuración visual, no datos ni fotos).
- Datos de la propiedad, fotos, textos por foto y encuadres se pierden al recargar.
- Fotos subidas viven como dataURL en memoria (`FileReader.readAsDataURL`, `index.html:1248`).

## Procedimiento
1. Separar: preferencias (localStorage) vs. proyectos con imágenes (IndexedDB, Blobs, no dataURL).
2. Autosave con debounce (≥ 1 s) y versión de esquema (`schemaVersion`) con migraciones.
3. Cuota: `navigator.storage.estimate()`; avisar antes de llenar; pedir `persist()` en iOS (Safari puede borrar datos de sitios no usados).
4. Recuperación: al abrir, ofrecer 'continuar último proyecto'.

## Criterios de aceptación
- Recargar no pierde el proyecto abierto.
- Presets existentes se leen sin cambios (compatibilidad).

## Restricciones
- Sin backend ni base de datos paga.
- No borrar claves existentes de localStorage.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
