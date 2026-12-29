---
name: product-audit
description: Auditoría de producto de capparelli-app: inventario de funcionalidades reales vs. declaradas, estado, riesgos y oportunidades. Invocar manualmente al iniciar una fase o retomar el proyecto.
disable-model-invocation: true
argument-hint: "[área opcional]"
---

# product-audit

Verifica qué hace realmente la aplicación, no lo que se supone que hace.

## Contexto verificado del repositorio
- La app es un único `index.html` (≈2.266 líneas) con React 18 UMD + Babel standalone y una función `api/proxy.js`.
- Modos: `story` (17 layouts), `feed` (portada + slides + CTA) y `gal` (3 layouts de galería), selector en `index.html:2025`.
- Persistencia solo en `localStorage`: `cap_favs`, `cap_recents`, `cap_presets` (`index.html:1534-1541`).
- El inventario vigente está en `docs/CURRENT_STATE.md`.

## Procedimiento
1. Leer `docs/CURRENT_STATE.md` y el `git log -20` para detectar cambios desde la última auditoría.
2. Para cada funcionalidad declarada, ubicar el código (`grep -n`) y anotar archivo:línea.
3. Clasificar cada una: Operativa verificada (probada en navegador) / Presente no verificada / Parcial / Rota / Ausente.
4. Ejecutar la prueba de humo de `visual-regression` si el entorno lo permite; si no, marcar 'no verificada en navegador'.
5. Listar riesgos (legal, seguridad, pérdida de trabajo, rendimiento) con severidad Alta/Media/Baja.
6. Actualizar `docs/CURRENT_STATE.md` y, si hay hallazgos nuevos, `docs/AUDIT_REPORT.md`.

## Criterios de aceptación
- Cada funcionalidad tiene estado y referencia de código.
- Ninguna funcionalidad se marca 'verificada' sin ejecución real.
- Los cambios respecto de la auditoría anterior están señalados.

## Restricciones
- No corregir nada durante la auditoría.
- No afirmar comportamiento en Safari/iOS sin prueba en dispositivo.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
