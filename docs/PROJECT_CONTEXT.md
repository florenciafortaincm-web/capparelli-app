# Contexto del proyecto

_Última actualización: 21/12/2026 — Fase 0._

## Qué es
Aplicación web interna para generar piezas de Instagram de propiedades en venta y alquiler, con la identidad de **Capparelli Propiedades** (Artigue se eliminó el 30/12/2026 a pedido de la dueña: no trabajan con esa inmobiliaria). A partir de una URL de ficha (o de un texto pegado, o de una carga manual) arma historias 9:16, carruseles de feed y galerías, listas para descargar.

## Quién la usa
Equipo comercial y de marketing de la inmobiliaria, desde computadora, iPad e iPhone. El valor central es la **rapidez**: de un link a una historia descargada en pocos pasos.

## Dónde vive
- Repositorio: `florenciafortaincm-web/capparelli-app` (público).
- Producción: Vercel, con despliegue automático por cada push a `main` (deployments "Production" registrados en GitHub; el último corresponde a `204efa6`, del 30/08/2026).
- Rama de trabajo de la evolución: `claude/sharp-bell-8vdkpj` (creada a partir de `204efa6`).

## Historia breve (según `git log`)
- 10/06/2026: primeras subidas manuales de archivos; prueba de Netlify Functions, luego migración a `api/proxy.js` de Vercel.
- 06–08/2026: iteraciones de layouts y del editor.
- 30/08/2026: `ac3365e` presets, favoritos, sugerencias y variantes; `204efa6` layouts N/O/P/R, nombre de archivo inteligente y recomendador actualizado.
- 50 commits en total, mayormente con el mensaje "Add files via upload" (edición fuera de git).

## Objetivo de la evolución
Convertirla progresivamente en un estudio profesional de contenido inmobiliario (editor de datos, historias por objetivo comercial, carruseles dinámicos, multimarca, reels) **sin perder** su identidad visual ni la rapidez del flujo. Detalle en `docs/PRODUCT_VISION.md`.

## Restricciones permanentes
Ver `CLAUDE.md` §Reglas obligatorias.
