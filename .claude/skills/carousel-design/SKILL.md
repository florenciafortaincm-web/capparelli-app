---
name: carousel-design
description: Diseño del editor de carruseles de páginas independientes: tipos de página, layouts por página, estilo global vs local, formato 1080×1350. Usar al especificar o revisar el carrusel.
---

# carousel-design

Define el modelo del futuro editor de carruseles.

## Contexto verificado del repositorio
- Hoy: `carSlides = [cover, …fotos[1..], cta]` (`index.html:1738`); portada `FeedCover` sin alto fijo; slides `FeedSlide` 1:1; CTA `FeedCTA` 1:1 con agentes.
- Textos por foto en 'Texto por foto' (`labels`, `index.html:1903`).

## Procedimiento
1. Modelo de página: `{id, tipo: portada|info|foto|diferencial|cierre, layoutId, fotos[], campos[], estiloLocal}`.
2. Estilo global: marca, color de grilla, tono de logo; cada página puede sobreescribir.
3. Operaciones: agregar, duplicar, eliminar, reordenar (drag + botones accesibles), cambiar layout.
4. Formato único por carrusel (4:5 recomendado; 1:1 opcional). Todas las páginas igual tamaño.
5. Vista general en tira + página activa grande.

## Criterios de aceptación
- Todas las operaciones definidas con estado resultante.
- Formato consistente en todas las páginas.

## Restricciones
- Mantener disponible el carrusel actual hasta que el nuevo esté aprobado.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
