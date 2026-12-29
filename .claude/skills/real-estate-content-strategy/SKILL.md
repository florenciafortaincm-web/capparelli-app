---
name: real-estate-content-strategy
description: Estrategia de contenido inmobiliario por objetivo comercial (venta y alquiler): qué pieza usar, qué mensaje, qué datos se necesitan y qué está prohibido. Usar al definir tipos de historia, textos o recomendaciones.
---

# real-estate-content-strategy

Asocia cada objetivo comercial con datos habilitantes, mensaje y formato.

## Contexto verificado del repositorio
- Hoy la app no tiene 'objetivo comercial': solo `badge` libre (`index.html:1900`) y el recomendador de layouts.
- Operaciones: venta, alquiler, alquiler temporal (`index.html:1741`); el extractor solo devuelve venta/alquiler (`api/proxy.js`).

## Procedimiento
1. Tomar la ficha normalizada de la propiedad.
2. Evaluar cada objetivo con su regla de habilitación:
3.   · Presentación general: siempre.
4.   · Lanzamiento: el usuario marca 'nuevo ingreso'.
5.   · Precio destacado: `precio` presente.
6.   · Oportunidad: el usuario lo confirma (no se infiere).
7.   · Retasada: SOLO con precio anterior confirmado por el usuario.
8.   · Apto crédito / Financiación / Entrega inmediata / Pozo / Últimas unidades: SOLO si el dato existe en la ficha o lo confirma el usuario.
9.   · Ubicación destacada: `dir` presente. Amenities: lista de amenities no vacía. Diferenciales: ≥ 1 característica marcada como diferencial.
10.   · Visita / Recordatorio: siempre disponibles (no afirman datos).
11. Elegir formato: historia (urgencia, recordatorio), carrusel (diferenciales, recorrido), reel (aspiracional, recorrido).
12. Redactar el texto con datos literales de la ficha; nunca superlativos no verificables.

## Criterios de aceptación
- Ningún objetivo habilitado sin su dato fuente.
- Cada texto puede rastrearse a un campo de la ficha.
- Matrícula presente en piezas publicables.

## Restricciones
- No inventar condiciones comerciales, precios ni plazos.
- No usar 'retasada', 'apto crédito' o 'financiación' por inferencia del texto de la publicación sin confirmación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
