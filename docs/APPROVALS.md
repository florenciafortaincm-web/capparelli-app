# Aprobaciones

Registro de lo que la persona responsable aprobó. Un agente **solo** avanza sobre ítems con estado `aprobado`.

| Fecha | Ítem | Descripción | Estado | Aprobado por |
|---|---|---|---|---|
| 21/12/2026 | Fase 0 | Crear agentes, skills y documentación; auditoría e investigación. Sin cambios funcionales. | aprobado | Persona responsable |
| 30/12/2026 | Commit y push de la Fase 0 | `.claude/`, `CLAUDE.md` y `docs/` en `claude/sharp-bell-8vdkpj` (commit `b1ae635`) | aprobado | Persona responsable |
| 30/12/2026 | Cierre de la Fase 0 | "Apruebo todo lo que vos me digas, apruebo el commit y el push" | aprobado | Persona responsable |
| 30/12/2026 | Eliminar marca Artigue | "No trabajamos con esa inmobiliaria… queda únicamente Capparelli" | aprobado y hecho | Persona responsable |
| 30/12/2026 | Eliminar sección Agentes | "Esa opción tampoco va más. No la utilizamos" (afecta G, J, L y cierre del feed) | aprobado y hecho | Persona responsable |
| 30/12/2026 | Depurar layouts | Eliminar los de 2 fotos verticales y los muy parecidos, o modificarlos (revisión del creative-director) | aprobado y hecho | Persona responsable |
| 30/12/2026 | Varias opciones de carrusel | Elegir fotos, ordenarlas y elegir entre varios tipos de carrusel | aprobado y hecho | Persona responsable |
| 30/12/2026 | Desactivar historias de solo foto | "Por el momento lo sacaría… o al menos dejarlo inhabilitado" → pestaña Galería oculta | aprobado y hecho | Persona responsable |
| 30/12/2026 | Restaurar layouts G y H | "Tenemos la opción de mover el logo o ponerlo modo oscuro… esas restauralas" | aprobado y hecho | Persona responsable |
| 30/12/2026 | Commit y push de estos cambios | En `claude/sharp-bell-8vdkpj` (sin merge ni deploy) | aprobado | Persona responsable |
| 30/12/2026 | Merge a `main` / despliegue en producción | Fast-forward de `main` a `c93ec36`; Vercel informó "Deployment has completed" (Production) | aprobado y hecho | Persona responsable |
| 30/12/2026 | Fase 7 (reels): prototipo | "Arrancar reels" con el plan propuesto: Canvas 2D + MediaRecorder, sin dependencias ni música, en la rama | aprobado y hecho en la rama | Persona responsable |
| — | Publicar los reels en producción | Merge a `main` tras la prueba en iPhone/iPad y la subida de prueba a Instagram | pendiente | — |
| — | Resto de la Fase 1 | Seguridad del endpoint, librerías locales, iPad 820, URL primero, mejoras visuales propuestas | pendiente | — |

## Siempre requieren aprobación explícita
- Commits, push, pull requests, merge a `main`, despliegues.
- Nuevas dependencias, servicios o APIs (más aún si tienen costo).
- Cambios en `vercel.json`, variables de entorno, dominios o visibilidad del repositorio.
- Cambios visuales en layouts, logos, colores, tipografías, guías seguras, zona link o zócalos.
- Eliminar funcionalidades (incluida la sección de agentes).
