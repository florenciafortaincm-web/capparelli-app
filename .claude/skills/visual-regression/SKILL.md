---
name: visual-regression
description: Regresión visual con Playwright en Chromium sirviendo las librerías de cdnjs desde copias locales: captura de los 17 layouts, feed, galería y exportaciones. Usar antes y después de cualquier cambio visual.
---

# visual-regression

Procedimiento reproducible en el entorno Cloud aunque cdnjs esté bloqueado.

## Contexto verificado del repositorio
- Chromium y Playwright están preinstalados en el entorno Cloud (no ejecutar `playwright install`).
- cdnjs.cloudflare.com está bloqueado: se resuelve interceptando las requests y sirviendo `react@18.2.0`, `react-dom@18.2.0`, `@babel/standalone@7.23.5`, `html2canvas@1.4.1` instalados con npm en el scratchpad.
- Script de referencia: `.claude/skills/visual-regression/scripts/smoke.js` (no modifica el repo).

## Procedimiento
1. En el scratchpad: `npm i react@18.2.0 react-dom@18.2.0 @babel/standalone@7.23.5 html2canvas@1.4.1` (nunca dentro del repo).
2. Generar fotos sintéticas (ver `docs/TESTING.md`) o usar fotos provistas.
3. Servir el repo: `python3 -m http.server 8765 --bind 127.0.0.1` desde la raíz.
4. Ejecutar `node smoke.js` con `SCRATCH` apuntando a la carpeta con node_modules y fotos.
5. Guardar capturas como línea base antes del cambio; repetir después y comparar (diferencia de píxeles por imagen).
6. Adjuntar al informe: tabla de diferencias y capturas de las que cambiaron.

## Criterios de aceptación
- Sin diferencias no intencionadas en layouts, feed y galería.
- Dimensiones de exportación sin cambios.

## Restricciones
- Chromium ≠ Safari: no extrapolar resultados a iOS.
- No subir capturas con datos reales al repo.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
