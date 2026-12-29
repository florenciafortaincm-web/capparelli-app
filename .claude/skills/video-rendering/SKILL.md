---
name: video-rendering
description: Codificación de video en el navegador y su compatibilidad: WebCodecs VideoEncoder + muxer MP4, MediaRecorder, ffmpeg.wasm; requisitos de Safari/iOS y Vercel. Usar al evaluar el motor de reels.
---

# video-rendering

Matriz técnica para elegir el encoder.

## Contexto verificado del repositorio
- Investigación 21/12/2026 (fuentes en `docs/COMPETITIVE_RESEARCH.md`): VideoEncoder en Safari iOS con soporte completo desde iOS 26 según caniuse (parcial/inconsistente en 16.4–18.x); ffmpeg.wasm multihilo requiere SharedArrayBuffer → cross-origin isolation (COOP/COEP) que puede romper imágenes remotas sin CORP.
- MediaRecorder en Safari graba MP4 (H.264) pero en tiempo real y con calidad variable (a validar).

## Procedimiento
1. Prototipo A: canvas → VideoEncoder (H.264 avc1) → muxer MP4 en JS (p. ej. mp4-muxer) — preferido si el dispositivo lo soporta.
2. Prototipo B: canvas.captureStream → MediaRecorder (mp4 en Safari / webm en Chromium, este último requiere conversión).
3. Prototipo C: ffmpeg.wasm single-thread (sin COOP/COEP) como fallback lento.
4. Medir en dispositivo real: tiempo por segundo de video, memoria, compatibilidad del MP4 al subirlo a Instagram.
5. Detectar capacidades en runtime y elegir ruta; informar al usuario si su dispositivo no puede.

## Criterios de aceptación
- MP4 H.264 1080×1920 30 fps aceptado por Instagram (prueba manual de la persona responsable).
- Ruta elegida documentada en ADR.

## Restricciones
- No agregar headers COOP/COEP a producción sin evaluar el impacto en imágenes remotas.
- Pruebas en iOS solo en dispositivo real (no disponible en Cloud).
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
