---
name: image-processing
description: Procesamiento de fotos en el navegador: decodificación, redimensionado, orientación EXIF, recorte/encuadre y control de memoria. Usar al importar fotos o preparar imágenes para render/export.
---

# image-processing

Cómo manejar fotos grandes sin agotar memoria en iOS.

## Contexto verificado del repositorio
- Fotos por URL: se usan las URLs remotas directamente en `<img>`; fotos subidas: dataURL del archivo original completo.
- `PhotoSlot` simula `object-fit: cover` con px absolutos porque html2canvas no soporta `object-fit` (`index.html:330-341`).
- Zoom 1–4× y paneo con límites (`computeClamp`).

## Procedimiento
1. Decodificar con `createImageBitmap` (o `<img>.decode()`), respetando EXIF.
2. Generar dos versiones: preview (lado mayor ≈ 1600 px) y export (lado mayor = lo necesario para el slot a 1080 px × zoom máximo, tope 4096).
3. Guardar como Blob/ObjectURL; revocar URLs al eliminar.
4. Guardar el encuadre (zoom, offset normalizado 0–1) en el modelo, no en estado local.

## Criterios de aceptación
- Memoria estable al cargar 20 fotos de 12 MP (medido).
- Encuadre se conserva al cambiar de layout (cuando se implemente).

## Restricciones
- No degradar la resolución disponible en la exportación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
