---
name: creative-direction
description: Criterios de dirección creativa para revisar piezas (historias, feed, carruseles, reels) de Capparelli y Artigue: jerarquía, legibilidad, contraste, coherencia de marca. Usar al revisar capturas o proponer composiciones.
---

# creative-direction

Checklist de revisión visual aplicada a capturas reales.

## Contexto verificado del repositorio
- Paleta Capparelli `C={y:#ffc62d,d:#26282a,m:#53575a,g:#97999b}` (`index.html:93`). Artigue: acento `#E38B53`, fondo `#042A39` (`index.html:153`).
- Tipografías: Proxima Nova (local, .otf), Lora (títulos Artigue), Inter (cuerpo Artigue), Nunito Sans (fallback) vía Google Fonts.
- Problema verificado: con logo 'Claro' por defecto, en layouts G y H el logo blanco es invisible sobre la franja blanca superior.

## Procedimiento
1. Obtener capturas (prueba de humo de `visual-regression`) para ambas marcas.
2. Revisar jerarquía: 1) tipo+operación o precio según objetivo, 2) foto, 3) datos, 4) dirección, 5) marca.
3. Revisar legibilidad a 1/3 de tamaño (simula el teléfono) y contraste de logo/textos sobre foto.
4. Revisar zonas seguras con overlay activado.
5. Emitir veredicto por pieza: Aprobada / Ajustar (con indicación concreta) / Rechazada.

## Criterios de aceptación
- Veredicto con captura y motivo.
- Problemas de contraste detectados en ambas marcas.
- Sin elementos críticos en zonas no seguras.

## Restricciones
- No cambiar paleta, tipografías ni logos.
- Las referencias externas inspiran criterios, no se copian.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
