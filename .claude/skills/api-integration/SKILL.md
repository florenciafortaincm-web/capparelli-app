---
name: api-integration
description: Integraciones externas (Groq, fetch de fichas, futuros servicios) con foco en costo, límites, errores y secretos. Usar al revisar o proponer cualquier llamada a servicios externos.
---

# api-integration

Reglas para integrar sin costos ni riesgos ocultos.

## Contexto verificado del repositorio
- Única integración: Groq chat completions desde `api/proxy.js` con la variable `GROQ_API_KEY` (valor no expuesto).
- El endpoint es público, CORS `*`, sin autenticación ni límite de uso.

## Procedimiento
1. Documentar proveedor, endpoint, modelo, costo/plan, límites de tasa y quién paga.
2. Toda clave en variables de entorno de Vercel; nunca en código o docs.
3. Timeouts explícitos y mensajes de error en castellano.
4. Rate limit y validación de entrada en el endpoint.
5. Fallback sin IA (modo manual siempre disponible).

## Criterios de aceptación
- Tabla de integraciones actualizada en `docs/ARCHITECTURE.md`.
- Ningún secreto en el repo (`git grep` limpio).

## Restricciones
- No activar APIs con costo ni crear cuentas.
- No mover claves ni cambiar variables de entorno sin aprobación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
