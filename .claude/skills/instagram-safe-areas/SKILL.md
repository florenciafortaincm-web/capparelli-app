---
name: instagram-safe-areas
description: Guías seguras de Instagram para historias, reels (orgánico y publicidad), feed y carruseles, y su implementación actual (SafeZones, LZ, Drag snaps). Usar antes de ubicar cualquier texto o logo.
---

# instagram-safe-areas

Valores vigentes en el código y referencias externas.

## Contexto verificado del repositorio
- `SafeZones` (`index.html:469`): superior 140/1920, inferior 265/1920, laterales 50/1080. Solo en modo historia.
- Zona link/sticker: 18 % inferior (`LZ`, `index.html:486`); el texto guía es `data-noexport`.
- Snaps del logo libre (`Drag`, `index.html:388-394`): x {50, centro, W−50}, y {140, centro, H−18,5 %, H−265}.
- Reels publicidad (terceros que citan a Meta, consultado 21/12/2026): superior 14 % (~269 px), inferior 35 % (~672 px), laterales 6 % (~65 px); con disclaimer, inferior 40 %. Orgánico: Meta no publica márgenes.
- Detalle y fuentes en `docs/SAFE_AREAS.md`.

## Procedimiento
1. Identificar formato y uso (orgánico / pauta).
2. Aplicar las guías de `docs/SAFE_AREAS.md`.
3. Activar 'Zonas seguras' en la preview y capturar.
4. Verificar que ningún texto crítico, precio, logo ni matrícula quede en zona no segura (la matrícula vive deliberadamente dentro de la zona link, centrada).

## Criterios de aceptación
- Captura con overlay sin elementos críticos fuera de zona.

## Restricciones
- No modificar valores de guías, zona link ni zócalos sin aprobación explícita.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
