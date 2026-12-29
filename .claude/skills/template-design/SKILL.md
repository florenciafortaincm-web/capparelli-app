---
name: template-design
description: Diseño de plantillas nuevas para historias y publicaciones dentro del sistema existente (familias, slots, info, zona link). Usar al especificar un layout o familia nueva.
---

# template-design

Especifica plantillas implementables con los componentes actuales.

## Contexto verificado del repositorio
- Patrón de layout oscuro: contenedor `W×H` flex column, fotos, línea acento 3 px, `InfoInner`, `LZ`, `LogoOverlay`, `DMat` (comentario `index.html:508-519`).
- Cada layout recibe `ph, data, brand, logoPos, logoLight, logoVert, logoMode, W, slRef, gapColor`.
- Registro en `SLAYS`, `LMAP`, `TNAMES`, `ThumbSVG`, `minPh`, `slots`, `FAM` (7 lugares).

## Procedimiento
1. Definir objetivo comercial y familia.
2. Definir slots de foto y mínimo de fotos.
3. Definir campos visibles y su orden.
4. Ubicar texto fuera de 0–140 px superiores y del 18 % inferior (zona link).
5. Definir variante clara/oscura y comportamiento del logo (contraste).
6. Dibujar el thumbnail (36×60) siguiendo `ThumbSVG`.
7. Listar los 7 registros a tocar para la implementación.
8. Revisión de creative-director.

## Criterios de aceptación
- Especificación completa en `docs/LAYOUT_CATALOG.md`.
- Compatible con ambas marcas.
- Respeta zonas seguras y matrícula.

## Restricciones
- No modificar layouts existentes.
- IDs nuevos sin reutilizar letras (Q y S libres).
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
