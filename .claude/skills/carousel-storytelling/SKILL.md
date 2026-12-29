---
name: carousel-storytelling
description: Narrativa de carruseles inmobiliarios: secuencias por objetivo y cantidad de fotos, reglas anti-repetición. Usar al generar la propuesta automática de carrusel.
---

# carousel-storytelling

Reglas para que una propuesta automática cuente una historia y no repita.

## Contexto verificado del repositorio
- La propuesta actual es fija: portada, una página por foto con título 'Ambiente N', CTA.

## Procedimiento
1. Secuencia base: Portada (gancho: tipo+operación+precio o zona) → Recorrido (2–6 páginas de foto, alternando 1 foto / 2 fotos / foto+dato) → Diferenciales (si existen) → Datos clave → Cierre (visita + contacto + matrícula).
2. Cantidad de páginas = min(10, 2 + ceil(fotos/1,5)); el usuario puede cambiarla.
3. No repetir el mismo layout en páginas consecutivas; no repetir foto salvo pedido.
4. Ordenar fotos: fachada/living primero si el usuario las marcó; si no, el orden de selección.
5. Textos de página tomados de etiquetas del usuario; si no hay, no inventar nombres de ambientes (usar solo número o nada).

## Criterios de aceptación
- Propuesta generada en < 1 s para 10 fotos.
- Ninguna página con datos no presentes en la ficha.

## Restricciones
- No inferir el ambiente de una foto con IA paga.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
