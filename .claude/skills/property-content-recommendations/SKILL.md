---
name: property-content-recommendations
description: Recomendador de piezas y layouts según la propiedad real (fotos, datos, objetivo). Usar al auditar o extender getLayoutSuggestions o al diseñar recomendaciones por objetivo comercial.
---

# property-content-recommendations

Extiende el recomendador actual sin perder su lógica de familias.

## Contexto verificado del repositorio
- `getLayoutSuggestions` (`index.html:1582-1611`): puntúa por uso de slots (`minPh`/`slots`), suma por badge, riqueza de info (≥3 campos), escasez (≤1), dirección y agentes; evita repetir familia (`FAM`).
- Se resetea al cambiar cantidad de fotos o datos clave (`index.html:1580`).
- Usa `d.aire` y `d.balcon`, que no tienen campo de edición (siempre vacíos).

## Procedimiento
1. Calcular señales: nFotos, orientación de fotos (si se mide), campos presentes, objetivo comercial elegido.
2. Filtrar layouts por mínimo de fotos y por campos que el layout necesita.
3. Puntuar: uso de fotos + afinidad objetivo↔layout (tabla en `docs/LAYOUT_CATALOG.md`) + diversidad de familia.
4. Devolver top 3 de familias distintas con una explicación legible ('usa tus 4 fotos', 'destaca el precio').
5. Registrar la regla nueva en `docs/LAYOUT_CATALOG.md`.

## Criterios de aceptación
- Cada recomendación incluye el motivo basado en datos reales.
- Nunca recomienda un layout que deje slots vacíos si hay alternativa.
- Determinístico: mismos datos → mismo resultado.

## Restricciones
- Sin IA paga para recomendar.
- No eliminar la lógica de familias existente sin aprobación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
