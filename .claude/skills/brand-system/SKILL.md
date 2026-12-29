---
name: brand-system
description: Arquitectura multimarca: esquema de marca (nombre, logos y variantes, paleta, tipografías, matrícula, zócalos, presets) y migración de Capparelli y Artigue sin cambios visuales. Usar al trabajar sobre BR o el apartado de marcas.
---

# brand-system

Lleva `BR` a datos configurables con regresión visual cero.

## Contexto verificado del repositorio
- `BR` (`index.html:151-154`): `{id,name,mat,acc,bg,fT,fB,H,V,Ghost}` con componentes React por marca.
- Logos Capparelli: SVG oficiales inline (`CAP_SVG`, 4 variantes h/v × claro/oscuro). Artigue: SVG simplificado dibujado en código (`ArtH`, `ArtV`).
- Matrícula Capparelli: 'FRANCISCO CAPPARELLI, COL. 7365'. Artigue: 'ARTIGUE NEGOCIOS INMOBILIARIOS' (sin número de colegiado — verificar con la persona responsable).
- El selector de marca está en la cabecera (`index.html:1757`).

## Procedimiento
1. Definir esquema JSON: `{id, nombre, logos:{h:{claro,oscuro}, v:{claro,oscuro}, ghost}, colores:{acento, fondo, texto}, fuentes:{titulo, cuerpo}, legal:{matricula, zocalo, obligatorio:true}, presets:[]}`.
2. Mapear cada uso de `b.acc`, `b.bg`, `b.fT`, `b.fB`, `b.mat`, `b.H/V/Ghost`.
3. Definir 'sin marca': sin logo ni colores de marca, pero el campo legal sigue siendo requerido si la pieza es publicidad inmobiliaria.
4. Plan de migración: 1) extraer datos sin cambiar render, 2) regresión visual, 3) UI de marcas.

## Criterios de aceptación
- Regresión visual idéntica para ambas marcas tras migrar.
- El modo sin marca no omite requisitos legales.

## Restricciones
- No modificar logos, colores ni matrículas.
- No crear marcas reales nuevas sin datos provistos por la persona responsable.
- Fase 0: solo análisis y documentación. No modificar código funcional sin aprobación registrada en `docs/APPROVALS.md`.
