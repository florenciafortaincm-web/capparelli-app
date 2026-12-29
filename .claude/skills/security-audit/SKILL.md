---
name: security-audit
description: Auditoría de seguridad: endpoint serverless, SSRF, CORS, abuso de la clave LLM, XSS por dangerouslySetInnerHTML/document.write, datos personales en el repo público, secretos. Usar al revisar seguridad o antes de aprobar cambios de backend.
---

# security-audit

Riesgos verificados y cómo revisarlos.

## Contexto verificado del repositorio
- `api/proxy.js`: CORS `*`, sin auth, sin rate limit, `fetch(body.url)` sin validar esquema/host → SSRF potencial y consumo de la clave de Groq por terceros.
- `index.html` usa `dangerouslySetInnerHTML` solo con SVG/íconos estáticos (bajo riesgo) y `win.document.write` con `fname` derivado de datos (normalizado a [a-zA-Z0-9-], bajo riesgo).
- Repositorio público con: teléfonos y nombres en `DEMO.agentes`, fuentes comerciales Proxima Nova (.otf).
- No hay secretos en el código (`GROQ_API_KEY` se lee de `process.env`).

## Procedimiento
1. `git grep -nE "(sk-|gsk_|api[_-]?key|token|secret)"` y revisar coincidencias sin imprimir valores.
2. Revisar cada endpoint: método, auth, CORS, validación, límites, manejo de errores (no filtrar detalles internos).
3. Clasificar hallazgos por severidad y proponer mitigación sin costo (allowlist de dominios, `Origin` check, límite de tamaño, timeout, rate limit simple).
4. Registrar en `docs/AUDIT_REPORT.md` §Seguridad.

## Criterios de aceptación
- Cada hallazgo con evidencia, severidad y mitigación.
- Ningún secreto impreso.

## Restricciones
- No ejecutar pruebas ofensivas contra producción.
- No cambiar visibilidad del repo.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
