---
name: mobile-testing
description: Pruebas en móvil y tablet: emulación en Chromium (viewport, touch) y protocolo manual para Safari en iPhone/iPad. Usar al verificar comportamiento táctil, responsive, descarga y memoria en móviles.
---

# mobile-testing

Separa lo que se puede emular de lo que exige un dispositivo real.

## Contexto verificado del repositorio
- Emulable en Cloud: viewport, `hasTouch`, `isMobile`, user agent. Verificado: 390 px sin desborde; 820 px con desborde de 6 px.
- No emulable: WebKit real de iOS, límites de memoria/canvas de iOS, guardado en Fotos, Web Share, rendimiento real.
- La descarga móvil se decide por user agent (`/Mobi|Android|iPhone|iPad|iPod/`); iPadOS moderno se identifica como Mac → recibe la descarga de escritorio (riesgo a verificar en iPad real).

## Procedimiento
1. Emulación: correr la prueba de humo con perfiles iPhone (390×844) e iPad (820×1180, 1180×820).
2. Manual en dispositivo (persona responsable): checklist de `docs/TESTING.md` §Dispositivos reales con capturas.
3. Registrar modelo, versión de iOS y navegador.

## Criterios de aceptación
- Resultados emulados y reales separados en el informe.

## Restricciones
- Nunca reportar como probado en iOS algo emulado en Chromium.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
