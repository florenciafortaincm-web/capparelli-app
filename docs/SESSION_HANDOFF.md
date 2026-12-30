# Traspaso de sesión

_Última actualización: 30/12/2026._

## Dónde estamos
- **Fase 0 aprobada** y versionada (`b1ae635`). **Fase 1 en curso**: se implementó lo que pidió la dueña el 30/12/2026 (ver `docs/APPROVALS.md` y ADR-006 a ADR-010):
  - Marca única Capparelli (Artigue eliminada).
  - Sin sección Agentes.
  - 11 layouts de historia (se eliminaron A, C, E, F, J y O; G y H se restauraron; se ajustaron P e I).
  - Próximo pedido de la dueña: después del merge a `main`, probar la creación de reels (Fase 7).
  - 6 tipos de carrusel en 1:1 con orden de fotos por botones.
  - Pestaña Galería oculta.
  - "Comparar variantes" reparado.
- Todo está en la rama `claude/sharp-bell-8vdkpj`. **No hay merge a `main` ni deploy**: producción (Vercel) sigue con la versión anterior hasta que la dueña apruebe el merge.

## Para continuar en una sesión nueva
1. Verificar la rama y el estado: `git status`, `git log -3`, y que `main` siga en `204efa6` (o ver qué cambió).
2. Leer `CLAUDE.md`, después `docs/APPROVALS.md` (qué está aprobado) y `docs/CURRENT_STATE.md`.
3. Revisar las preguntas abiertas en `docs/DECISIONS.md`.
4. Pendientes de la Fase 1, sin aprobar todavía: F1-03 (seguridad del endpoint), F1-04 (librerías locales), F1-07 (iPad 820 px), F1-09 (URL primero) y las mejoras visuales propuestas por el creative-director (degradé detrás del logo, tamaños mínimos de texto, precio más arriba en las piezas de 1 foto).
5. Para delegar: ver `docs/AGENTS_GUIDE.md` (tabla de convocatoria y plantilla).
6. Antes y después de cada cambio visual: skill `visual-regression`.

## Qué se hizo en la Fase 0
- Verificación del entorno (repositorio, permisos, Vercel, red).
- Lectura completa del código y prueba de humo en Chromium (desktop, iPad y iPhone emulados).
- Diagnóstico confirmado del bug de variantes.
- Investigación de referencias con fuentes.
- 17 agentes, 36 skills, `CLAUDE.md` y 17 documentos.

## Bloqueos pendientes
- Red del entorno: cdnjs, el sitio de Capparelli, los portales y Vercel están bloqueados (hay una solución alternativa para cdnjs).
- No se puede probar en Safari/iOS ni la importación real por URL desde Cloud.
- Sin acceso al panel de Vercel (previews, variables, logs).
- Faltan datos de la persona responsable (preguntas 1–8 de `docs/DECISIONS.md`).
- AVORA Studio no se pudo identificar.

## Archivos temporales de la sesión anterior (no versionados)
Capturas y exportaciones de prueba en el scratchpad de la sesión del 21/12/2026; se pueden regenerar con `docs/TESTING.md`.
