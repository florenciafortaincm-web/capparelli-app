---
name: high-resolution-export
description: Exportación en alta resolución independiente de la pantalla: 1080×1920 (historias/reels), 1080×1350 (carrusel 4:5), 1080×1080 (cuadrado), PNG y JPG. Usar al diseñar o verificar exportaciones.
---

# high-resolution-export

Especificación de salida y verificación de dimensiones.

## Contexto verificado del repositorio
- Medido 21/12/2026 (Chromium): historia 1080×1920 ✓, galería 1080×1920 ✓, slide feed 1080×1080 ✓, portada feed 1080×1208 ✗ (altura depende del contenido).
- Solo JPEG calidad 0,92; el nombre se fuerza a `.jpg`.
- En móvil abre una ventana nueva con la imagen para 'mantener presionado y guardar' (`index.html:1309-1323`).

## Procedimiento
1. Renderizar en un contenedor fuera de pantalla con el tamaño lógico fijo del formato (no el ancho de la preview).
2. Escala = 1080 / ancho lógico; verificar que el canvas resultante sea exacto (recortar/rellenar si hay redondeo).
3. Ofrecer PNG (sin pérdida) y JPG (0,92 por defecto).
4. En iOS: usar Web Share API con archivos (`navigator.canShare({files})`) y fallback a la ventana actual.
5. Verificar leyendo las dimensiones del archivo descargado (la prueba de humo lo hace con el SOF del JPEG).

## Criterios de aceptación
- Dimensiones exactas por formato en 100 % de los casos de prueba.
- Archivo sin guías ni controles.

## Restricciones
- No cambiar formato ni calidad por defecto sin aprobación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
