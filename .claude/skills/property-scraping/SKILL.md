---
name: property-scraping
description: Importación de propiedades por URL: fetch de la ficha, extracción de imágenes por regex y de datos con LLM (api/proxy.js). Usar al auditar o mejorar la importación automática.
---

# property-scraping

Cómo funciona y cómo evaluar la importación actual.

## Contexto verificado del repositorio
- `api/proxy.js`: si recibe `url`, hace `fetch` con User-Agent de navegador; extrae imágenes de `src/data-*/srcset/meta/JSON` con regex (excluye logo|icon|sprite|avatar|thumb_xs|favicon); limpia HTML a texto (12.000 caracteres).
- Luego pide a Groq (`openai/gpt-oss-20b`, temperature 0.1) un JSON fijo con tipo, op, m2, amb, dorm, ban, gar, pool, precio, moneda, expensas, monedaExp, dir, badge, frente, fondo.
- El front toma 10 fotos y deja el resto en 'Cargar 10 más' (`index.html:1674-1677`).
- Modo 'Pegar texto' envía `text` al mismo endpoint.
- No se pudo probar contra sitios reales desde Cloud (capparellipropiedades.com bloqueado por la red del entorno).

## Procedimiento
1. Reunir 5–10 URLs reales provistas por la persona responsable (no inventar).
2. Guardar el HTML de cada una como fixture local (fuera del repo si contiene datos personales).
3. Medir: campos correctos/incorrectos/vacíos, fotos válidas vs. basura, duplicados por tamaño (mismo archivo en distintas resoluciones).
4. Priorizar extracción determinística: JSON-LD `RealEstateListing`/`Product`, `og:image`, patrones conocidos del sitio; LLM solo para lo que falte.
5. Preferir la versión de mayor resolución de cada imagen (srcset con mayor ancho).

## Criterios de aceptación
- Informe de precisión por campo sobre fixtures reales.
- Ninguna foto de logos o íconos en el resultado.

## Restricciones
- No raspar sitios cuyos términos lo prohíban.
- No guardar en el repo HTML con datos personales.
- No cambiar el proveedor LLM ni el modelo sin aprobación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
