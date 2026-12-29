---
name: performance-audit
description: Auditoría de rendimiento: tiempo de carga, transpilación Babel, peso de recursos, memoria con fotos grandes, tiempo de exportación. Usar al medir o fijar presupuestos de rendimiento.
---

# performance-audit

Mediciones reproducibles y presupuestos.

## Contexto verificado del repositorio
- Medido 21/12/2026 (Chromium desktop, librerías locales): DOMContentLoaded ≈ 1,78 s; export historia ≈ 450–600 ms; heap ≈ 58 MB tras sesión con 6 fotos de 6 MP.
- En producción las librerías vienen de cdnjs (latencia adicional no medida desde Cloud).

## Procedimiento
1. Medir con Playwright: navigation timing, `performance.memory` (Chromium), tiempo de export por formato.
2. Repetir con CPU throttling ×4 para aproximar móvil (indicar que es aproximación).
3. Proponer presupuestos: carga interactiva < 3 s en móvil medio, export < 2 s, heap < 300 MB con 20 fotos.

## Criterios de aceptación
- Números medidos con método documentado.
- Aproximaciones marcadas como tales.

## Restricciones
- No optimizar sin aprobación; solo medir y proponer.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
