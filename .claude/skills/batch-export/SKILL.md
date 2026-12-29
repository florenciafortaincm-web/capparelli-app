---
name: batch-export
description: Exportación por lotes: carrusel completo en ZIP con archivos numerados y nombres inteligentes por operación y dirección. Usar al diseñar la descarga de carruseles o múltiples piezas.
---

# batch-export

Cómo exportar muchas piezas sin agotar memoria.

## Contexto verificado del repositorio
- `buildExportFilename` (`index.html:165`): `op-tipo-dir` normalizado sin acentos, máx. 76 caracteres + `.jpg`. Ej. verificado: `venta-Casa-Calle-489-e-133-y-134-Gonnet.jpg`.
- No existe exportación múltiple ni ZIP hoy; cada slide se descarga a mano y todas con el mismo nombre.

## Procedimiento
1. Nombre: `<op>-<tipo>-<dir>_<NN>-<tipoPagina>.<ext>` con NN de 2 dígitos (01, 02…); ZIP: `<op>-<tipo>-<dir>_carrusel.zip`.
2. Renderizar secuencialmente, convertir a Blob con `canvas.toBlob`, liberar el canvas (ancho/alto a 0) antes del siguiente.
3. Empaquetar con una librería ZIP liviana servida localmente (propuesta: fflate) — requiere aprobación de dependencia.
4. Mostrar progreso 'n de N' y permitir cancelar.
5. En iOS, alternativa: compartir varios archivos con Web Share API.

## Criterios de aceptación
- ZIP con N archivos ordenados y nombres válidos.
- Memoria pico acotada (no crece lineal con N, medido).

## Restricciones
- No agregar dependencias sin aprobación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
