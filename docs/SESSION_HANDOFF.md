# Traspaso de sesión

_Última actualización: 29/12/2026._

## Dónde estamos
- **Fase 0 terminada, pendiente de aprobación.** No se modificó código funcional.
- Rama: `claude/sharp-bell-8vdkpj` (igual a `main` en `204efa6` más archivos nuevos **sin commit**: `.claude/`, `CLAUDE.md`, `docs/`).
- Si estos archivos no aparecen en una sesión nueva, es porque no se commitearon: la sesión anterior esperaba aprobación.

## Para continuar en una sesión nueva
1. Verificar la rama y el estado: `git status`, `git log -3`, y que `main` siga en `204efa6` (o ver qué cambió).
2. Leer `CLAUDE.md`, después `docs/APPROVALS.md` (qué está aprobado) y `docs/CURRENT_STATE.md`.
3. Revisar las preguntas abiertas en `docs/DECISIONS.md`.
4. Si la Fase 1 está aprobada: tomar los ítems del backlog en orden de dependencias, empezando por F1-01 (arnés de pruebas) y F1-02 (variantes).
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
