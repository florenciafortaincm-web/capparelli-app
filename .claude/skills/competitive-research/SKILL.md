---
name: competitive-research
description: Investigación de herramientas de referencia (Canva, CapCut, Adobe Express, generadores inmobiliarios) con fuentes y fechas. Invocar manualmente cuando se necesite evidencia externa.
disable-model-invocation: true
argument-hint: "[herramienta o tema]"
---

# competitive-research

Produce evidencia externa trazable; distingue hechos de marketing e inferencias.

## Contexto verificado del repositorio
- El entorno Cloud bloquea muchos dominios (ver `docs/TESTING.md` §Red). WebSearch funciona; el fetch directo a sitios de terceros puede fallar.
- AVORA Studio no apareció en búsquedas del 21/12/2026: está registrado como 'no verificado' en `docs/COMPETITIVE_RESEARCH.md`.

## Procedimiento
1. Definir preguntas concretas (qué funcionalidad, qué flujo, qué formato).
2. Buscar con WebSearch (modo standard; extended solo si el resultado es pobre).
3. Para cada hallazgo registrar: herramienta, afirmación, URL, fecha de consulta, tipo de fuente (oficial-doc / oficial-marketing / tercero) y nivel (Verificado / Declarado / Inferido).
4. Registrar bloqueos: host denegado, página no accesible, producto no encontrado.
5. Traducir hallazgos en oportunidades para capparelli-app sin copiar interfaces.
6. Actualizar `docs/COMPETITIVE_RESEARCH.md`.

## Criterios de aceptación
- 100 % de afirmaciones con URL y fecha.
- Marketing nunca presentado como hecho verificado.
- Oportunidades redactadas como propuestas propias.

## Restricciones
- No copiar textos, interfaces, nombres ni assets de terceros.
- No crear cuentas ni usar pruebas pagas.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
