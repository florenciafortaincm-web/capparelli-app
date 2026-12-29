---
name: layout-design
description: Reglas geométricas de los layouts: proporciones (H=W·16/9), alturas relativas (sh=H·0,82), absorción de la zona segura superior y cálculo de slots. Usar al auditar o crear layouts de historia, feed o carrusel.
---

# layout-design

Fija las reglas numéricas que comparten todos los layouts.

## Contexto verificado del repositorio
- Historias: `H = round(W·16/9)`; en preview W=320 → H=569; export ×3,375 → 1080×1920.
- Layouts claros G/H/K/J usan `sh = H·0,82` y `safeTop = H·140/1920` para la cabecera.
- Zona link: `H·0,18` (LZ). Matrícula: `bottom = H·0,045`. Logo 'abajo': `bottom = H·0,185` o `logoMb` propio (L, M).
- Feed: portada de altura libre (exportó 1080×1208), slides 1:1.

## Procedimiento
1. Partir del formato destino (9:16, 4:5, 1:1).
2. Reservar zonas: superior 140/1920, inferior 265/1920 (guía IG) + zona link 18 %.
3. Distribuir alturas en proporciones de H (nunca px fijos de preview).
4. Verificar con 2, 4 y 10 fotos y con textos largos (`fs()` reduce tamaño por longitud).
5. Verificar a W=320 y a export 1080.

## Criterios de aceptación
- Sin desbordes con textos largos.
- Proporciones idénticas en preview y export.

## Restricciones
- No cambiar la zona link ni las guías sin aprobación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
