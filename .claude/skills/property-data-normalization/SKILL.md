---
name: property-data-normalization
description: Normalización y validación de datos inmobiliarios argentinos (tipos, operaciones, monedas, precios con puntos de miles, m², ambientes, terrenos). Usar al diseñar el modelo de datos o el parser.
---

# property-data-normalization

Reglas para que los datos extraídos o editados sean consistentes.

## Contexto verificado del repositorio
- `applyEx` (`index.html:1666`) mapea op con `includes("alquiler")` → pierde 'alquiler temporal'.
- Moneda por defecto: alquiler → `$`, venta → `USD`.
- Campos huérfanos: `antig`, `aire`, `balcon` (se leen pero no hay UI ni extracción).
- `tipoOpts`: Departamento, Monoambiente, Casa, Dúplex, Triplex, PH, Local, Oficina, Terreno, Cochera; el extractor no contempla Monoambiente.

## Procedimiento
1. Definir esquema con tipos: números como número + formato de presentación aparte.
2. Precio: aceptar '237.000', '237000', 'USD 237.000', 'U$S 237 mil' → {monto: 237000, moneda: 'USD'}; presentar con punto de miles.
3. Operación: venta | alquiler | alquiler temporal.
4. Validar rangos (m² > 0, dorm ≤ amb salvo monoambiente).
5. Terreno: frente/fondo/superficie; ocultar dorm/baños.

## Criterios de aceptación
- Tabla de casos de prueba con entrada → salida esperada.
- Formato de presentación idéntico al actual.

## Restricciones
- No cambiar cómo se muestran los datos en las piezas sin aprobación.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
