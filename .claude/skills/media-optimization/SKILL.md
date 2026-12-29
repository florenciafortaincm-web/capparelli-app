---
name: media-optimization
description: Optimización de recursos multimedia y estáticos: tamaño de fotos, fuentes (.otf ~1,4 MB), librerías CDN, caché. Usar al auditar peso y memoria.
---

# media-optimization

Reduce peso y memoria sin perder calidad de salida.

## Contexto verificado del repositorio
- 8 fuentes Proxima Nova en .otf (≈ 1,4 MB total) declaradas con `font-display: swap`.
- Babel standalone (~3 MB sin comprimir) solo para transpilar JSX en el cliente.
- `assets/` (icons.js + 4 SVG de logo) no se usa: todo está inline en `index.html`.

## Procedimiento
1. Medir peso transferido y en memoria (DevTools/Playwright `performance`).
2. Proponer: WOFF2 de las fuentes (verificar licencia antes de convertir), subset de pesos usados, precompilar JSX (elimina Babel), fotos a tamaño de trabajo.
3. Definir `Cache-Control` para fuentes/estáticos en Vercel (requiere aprobación de config).

## Criterios de aceptación
- Informe antes/después con números medidos.

## Restricciones
- Las fuentes Proxima Nova son comerciales: no redistribuir ni convertir sin confirmar licencia.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
