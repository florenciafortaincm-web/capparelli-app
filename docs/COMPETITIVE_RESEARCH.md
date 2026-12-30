# Investigación de referencias

_Consulta: 21/12/2026, con WebSearch desde el entorno Cloud. El acceso directo a los sitios de terceros (canva.com, capcut.com, etc.) no se intentó porque la red del entorno solo permite una lista de hosts; los resultados provienen del buscador._
_Niveles: **V** verificado en documentación oficial · **D** declarado por el proveedor (marketing) · **T** fuente de terceros · **I** inferencia propia._

## Canva
| Funcionalidad | Nivel | Fuente |
|---|---|---|
| Plantillas inmobiliarias y solución "Real Estate" para brokers | D | [canva.com/solutions/real-estate](https://www.canva.com/en_in/solutions/real-estate/) |
| Bulk Create: una plantilla → piezas para cada propiedad, agente o mercado | D | [canva.com/resources/latest-tools-for-real-estate](https://www.canva.com/resources/latest-tools-for-real-estate/) |
| Magic Resize: hasta 50 diseños, 5 tamaños nuevos por diseño y 250 salidas por acción | V | [canva.com/help/resize](https://www.canva.com/help/resize/) |
| Brand Kit (logos, colores, fuentes), plantillas bloqueadas y flujos de aprobación | D/T | [theclose.com](https://theclose.com/canva-real-estate/), página de solución |
| Integración con MLS que completa plantillas con fotos y datos | D | Página de solución de Canva (texto de marketing) |

## CapCut
| Funcionalidad | Nivel | Fuente |
|---|---|---|
| Plantillas de video inmobiliario (tour, promoción, antes/después) en 9:16; algunas exigen una cantidad fija de clips (por ejemplo, 16) | D | [capcut.com/explore/real-estate-templates](https://www.capcut.com/explore/real-estate-templates) |
| Subtítulos automáticos y redimensionado y reencuadre por plataforma | D | [capcut.com/create/real-estate-video-marketing-ai](https://www.capcut.com/create/real-estate-video-marketing-ai) |
| Función "auto cut" específica | No encontrada | — |

## Adobe Express
| Funcionalidad | Nivel | Fuente |
|---|---|---|
| Plantillas de posts, videos y carruseles | V | [helpx.adobe.com — templates](https://helpx.adobe.com/express/web/create-with-templates/templates-in-adobe-express.html) |
| Content Scheduler con calendario para Instagram, Facebook, TikTok y otras redes | V | [helpx.adobe.com — scheduler](https://helpx.adobe.com/gr_en/express/web/share-and-publish/schedule-and-publish-content/content-scheduler-overview.html) |
| Brand kits y controles de marca en plantillas compartidas | D | [adobe.com/express/pricing/business](https://www.adobe.com/express/pricing/business) |
| Biblioteca de plantillas específica para fichas inmobiliarias | No confirmada | — |

## AVORA Studio
**No verificado.** Dos búsquedas (21/12/2026, en inglés y en español) no encontraron un producto con ese nombre relacionado con contenido inmobiliario. El único resultado "Avora" es una constructora. **Pendiente:** que la persona responsable comparta el sitio o un material de referencia.

## Herramientas inmobiliarias "link → contenido"
| Herramienta | Qué declara | Nivel | Fuente |
|---|---|---|---|
| Fototale for Listings (BIGVU) | Link de Zillow/Realtor → video narrado para Reels/TikTok, con tono elegible | D | [bigvu.tv](https://bigvu.tv/tools/fototale-for-listings) |
| Fliki | URL, texto o fotos → MP4 1080p en 16:9, 9:16 y 1:1 | D | [fliki.ai](https://fliki.ai/features/real-estate-video-maker) |
| Captions | Pegar el link de la ficha (desktop) → video | D | [captions.ai](https://captions.ai/use-cases/real-estate-listing-videos) |
| Castmagic | Recorrido o link → descripción, posts, clips, email y guía de barrio | D | [castmagic.io](https://www.castmagic.io/es/use-cases/real-estate) |
| ngram | Lee la ficha pública → guion y storyboard | D | [ngram.com](https://www.ngram.com/convert/real-estate-listing-to-video) |
| Giraffe360 Content Studio | Escaneo de la propiedad → fotos, planos, tours y video | D | [giraffe360.com](https://www.giraffe360.com/the-product/content-studio/) |

## Tecnología relevante
| Tema | Hallazgo | Nivel | Fuente |
|---|---|---|---|
| WebCodecs VideoEncoder en Safari iOS | Soporte completo desde iOS 26; parcial o inconsistente entre 16.4 y 18.x | T | [caniuse.com/mdn-api_videoencoder](https://caniuse.com/mdn-api_videoencoder) |
| ffmpeg.wasm multihilo | Requiere SharedArrayBuffer, es decir, cross-origin isolation (COOP/COEP) | T | [shotstack.io](https://shotstack.io/learn/ffmpeg-wasm/), [issue #263](https://github.com/ffmpegwasm/ffmpeg.wasm/issues/263) |
| Límites de canvas en iOS | Cifras dispares (3–5 MP en documentación antigua; ~16,7 MP en reportes); falla silenciosa al excederlos | T | [pqina.nl](https://pqina.nl/blog/canvas-area-exceeds-the-maximum-limit/), [FAQ html2canvas-pro](https://yorickshan.github.io/html2canvas-pro/faq.html) |
| `object-fit` en html2canvas | No soportado en el original; sí en el fork html2canvas-pro | T | [docs html2canvas-pro](https://docsearch.algolia.com/mcp/docs/repo/yorickshan/html2canvas-pro) |
| Formato de feed | 1080×1350 (4:5) recomendado; 3:4 (1080×1440) fuera del rango de la API de Meta | T | [skedsocial.com](https://skedsocial.com/blog/best-instagram-image-and-video-size-recommendations) |

## Carruseles inmobiliarios (consulta: 29/12/2026, WebSearch; real-estate-content-strategist)
Sin acceso directo a Instagram desde el entorno: no se revisaron cuentas reales de inmobiliarias.
| Hallazgo | Nivel | Fuente |
|---|---|---|
| Estructura habitual: portada con dirección, precio y datos → slide de características → cierre | T | [therealestatetrainer.com](https://therealestatetrainer.com/instagram-carousel-posts-the-secret-to-3x-more-engagement-for-realtors/) |
| Un mensaje por slide; recorrido por ambientes | T | [typito.com](https://typito.com/blog/30-real-estate-instagram-post-ideas-that-get-saved-shared-and-dmd-with-examples-for-every-listing-stage/), [theclose.com](https://theclose.com/real-estate-instagram-posts) |
| Plantilla de showcase: portada con precio, exterior, living, cocina, dormitorio, pileta, plano | D | [studio.swiperjs.com](https://studio.swiperjs.com/templates/real-estate-property-showcase) |
| Hasta 20 slides en orgánico (10 en anuncios); el recorte de todas sigue la proporción de la primera | T | [skedsocial.com](https://skedsocial.com/es/blog/creative-ways-to-use-instagram-carousels-in-2025), [hootsuite.com](https://blog.hootsuite.com/es/publicaciones-por-secuencia-en-instagram-como-crear/) |
| Variar el contenido entre carruseles y no repetir las mismas fotos | T | [theclose.com](https://theclose.com/news/news-instagram-edits-carousel-real-estate-agents/) |
Los tipos "Collage" y "Precio destacado" son inferencias propias (I), no prácticas medidas.

## Oportunidades para capparelli-app (I, propuestas propias)
1. **Link → paquete de piezas**: la app ya parte del link; el siguiente paso es generar historia + carrusel + reel coherentes en una sola acción (comparable con "Bulk Create" o con las herramientas link → video, pero con datos verificables y la identidad propia).
2. **Marca como configuración**: como los brand kits, pero con los **requisitos legales** (matrícula) como parte obligatoria de la marca.
3. **Formato de salida único por pieza** con redimensionado controlado (Magic Resize), sin recortar textos críticos.
4. **Reels sin IA paga**: las referencias usan narración y avatares con IA; nuestro diferencial puede ser Ken Burns + datos reales + marca, generado en el dispositivo.
5. **Calendario o programación**: fuera de alcance por ahora (requiere APIs de Meta); queda anotado para la Fase 9.
