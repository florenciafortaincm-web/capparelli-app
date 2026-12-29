---
name: image-rendering
description: Motor de render de piezas a canvas (hoy html2canvas 1.4.1 sobre el DOM de preview): fidelidad, fuentes, CORS y alternativas. Usar al auditar o evaluar cambios del motor.
---

# image-rendering

Límites del motor actual y criterios para evaluarlo o reemplazarlo.

## Contexto verificado del repositorio
- `html2canvas(target,{useCORS:true, allowTaint:true, scale:3.375, backgroundColor:null, imageTimeout:0, ignoreElements})` (`index.html:1311`).
- `allowTaint:true` con imágenes remotas sin CORS deja el canvas 'tainted' y `toDataURL` falla (no probado contra el sitio real desde Cloud).
- Render depende del DOM visible y de la escala de preview (W=320): el resultado depende de cómo el navegador maqueta a 320 px.
- html2canvas no soporta `object-fit` (por eso `PhotoSlot` usa px absolutos).

## Procedimiento
1. Definir casos de prueba: 17 layouts × 2 marcas, fotos locales y remotas con/sin CORS, textos largos.
2. Medir: dimensiones, tiempo, memoria, diferencias preview/export (píxeles distintos sobre captura de referencia escalada).
3. Evaluar alternativas con la misma batería: render offscreen a 1080 nativo con html2canvas; html2canvas-pro; render directo a Canvas 2D por layout; SVG foreignObject.
4. Para imágenes remotas, evaluar un endpoint de imagen en Vercel que agregue CORS (sin servicios pagos).

## Criterios de aceptación
- Matriz de resultados por alternativa con evidencia.
- Recomendación justificada en ADR.

## Restricciones
- No reemplazar el motor sin aprobación.
- No afirmar compatibilidad iOS sin prueba en dispositivo.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
