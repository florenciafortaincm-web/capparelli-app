---
name: functional-testing
description: Pruebas funcionales del flujo: carga manual, importación por URL/texto, fotos (subir, seleccionar, reordenar, intercambiar), modos, presets, favoritos, recientes, sugerencias, variantes y exportación. Usar para verificar comportamiento.
---

# functional-testing

Checklist funcional con resultados verificados el 21/12/2026.

## Contexto verificado del repositorio
- Verificado en Chromium: subida y selección de 6 fotos, 17 layouts renderizan, export de historia/galería/feed, sugerencias (3 filas), presets en UI.
- Roto verificado: 'Comparar variantes' no genera miniaturas (wrapper `data-noexport`) → la descarga de variantes queda deshabilitada.
- No verificado: importación por URL (requiere red a la ficha y clave Groq del despliegue).

## Procedimiento
1. Ejecutar cada caso de `docs/TESTING.md` §Casos funcionales.
2. Registrar Pasa / Falla / No ejecutable (motivo).
3. Para fallas: pasos, esperado, obtenido, evidencia (captura/log).

## Criterios de aceptación
- Cada caso con resultado y evidencia.
- Ningún 'Pasa' sin ejecución real.

## Restricciones
- No usar la clave de producción ni el endpoint productivo para pruebas automatizadas masivas.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
