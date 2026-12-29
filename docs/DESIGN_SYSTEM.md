# Sistema de diseño

_21/12/2026 · Documenta lo existente. No modificar valores sin aprobación._

## Marcas
| Token | Capparelli | Artigue |
|---|---|---|
| Acento `acc` | `#ffc62d` | `#E38B53` |
| Fondo `bg` | `#26282a` | `#042A39` |
| Fuente títulos `fT` | Proxima Nova | Lora |
| Fuente cuerpo `fB` | Proxima Nova | Inter |
| Logo horizontal / vertical | SVG oficiales `CAP_SVG.hd/hl/vd/vl` (`index.html:99`) | `ArtH` / `ArtV`, SVG simplificado en código |
| Marca de agua | `CappGhost` (C + cuadrado) | `ArtGhost` |
| Matrícula `mat` | `FRANCISCO CAPPARELLI, COL. 7365` | `ARTIGUE NEGOCIOS INMOBILIARIOS` (sin número: H-21) |

Paleta de UI: `C = {y:#ffc62d, d:#26282a, m:#53575a, g:#97999b}` (`index.html:93`), fondo de app `#F3F3F3`, tarjetas blancas con radio 12 y sombra `0 2px 10px rgba(0,0,0,.06)`.

## Tipografía
- Proxima Nova: Light 300, Regular 400, Semibold 600, Bold 700, Extrabold 800, Black 900 e itálicas 300/400 (`fonts/*.otf`, `font-display: swap`).
- Google Fonts: Nunito Sans (alternativa), Lora 400/600/700, Inter 300/400/600/700.
- `fs(texto, base, min, umbral)` reduce el tamaño 0,9 por carácter sobre el umbral (`index.html:164`).

## Escala
- Historias: `s = W/295`; preview `W = 320` → `s ≈ 1,085`. Exportación ×3,375.
- Feed: `s = W/285`. Galería y logo de historia: `sc = W/1080`.

## Componentes de pieza
| Componente | Función | Línea |
|---|---|---|
| `Feats` / `TerrenoFeats` / `SmartFeats` | Características con íconos (terreno: frente/fondo/superficie) | 177–241 |
| `buildItems(data, 'compact'\|'caps')` | Lista de características para layouts I, L, M | 212 |
| `PT` | Precio en caja con borde de acento | 243 |
| `Exp` | Expensas (se oculta si es 0) | 250 |
| `PhotoSlot` | Foto con zoom 1–4×, paneo y cambio por tap | 264 |
| `Drag` | Arrastre con snaps a guías | 367 |
| `SLogo` / `SDragLogo` / `LogoOverlay` | Logo fijo en 5 posiciones o libre | 434–466 |
| `SafeZones` | Overlay de guías (no se exporta) | 469 |
| `LZ` | Zona link 18 % (el fondo se exporta, el texto no) | 486 |
| `InfoInner` | Bloque tipo + operación + badge + dirección + características + precio | 495 |
| `DMat` | Matrícula centrada a `H·4,5 %` del borde inferior | 425 |

## Componentes de UI
`Card` (plegable), `Inp`, `Sel`, `MRow` (moneda USD/$ + valor), `SLabel`, `SDivider`, `PhotoMgr`, `SwapPicker`, `LayoutThumb` + `ThumbSVG` (miniaturas 36×60), `DLBtn`.

## Duplicaciones detectadas
- Bloque "ZONA LINK / WHATSAPP" con estilos copiados en D, G, H, I, K, N, O y R, además de `LZ`.
- Botones de opción con el mismo estilo repetidos unas 15 veces en el panel de controles.
- Badge con estilos copiados en 9 layouts.

## Reglas
- El acento se usa en líneas de 2–3 px, bordes de precio, badges e íconos.
- Sobre fondo claro, el texto usa `b.bg` y los íconos `b.bg` (`b={...b,acc:b.bg}`).
- Pendiente de decisión (H-02): tono de logo automático según el fondo del layout.
