# Diseño de Cero Yuyo

## Dirección

Sitio fuerte y directo, mobile first, con fotografías reales. Archivo Black latino WOFF2 autoalojado, preloaded y con font-display swap, exclusivamente en títulos. El cuerpo conserva la tipografía de sistema. Sin JavaScript cliente.

## Tokens y contraste

Los tokens están centralizados en `src/styles/global.css`:

- Fondo crema: `#F6F4EC`; texto `#1B2A1F`.
- Verde principal existente: `#1F5A2E`, también theme-color.
- Amarillo `#F4C430`, solo para botones principales de WhatsApp y etiquetas Antes/Después, siempre con texto verde principal.
- Contraste amarillo/verde: **4,99:1**, superior al mínimo de 4,5:1.
- Verde profundo `#163F22` para el proceso, con texto blanco y numerales verde pálido `#C5DBB9`.
- Footer `#12351C`, un tono más oscuro que el cierre verde.
- Contenedor máximo `70rem`, márgenes fluidos y radio compartido `1.25rem`.

El foco es verde sobre crema y crema sobre fondos verdes. Botones y enlaces de teléfono conservan objetivos táctiles de al menos 44px. El amarillo no se usa como texto sobre fondos claros.

## Composición y accesibilidad

- Encabezado, marca de pasto, enlace de salto y navegación del footer conservados.
- Hero verde: H1 blanco CERO / YUYO, dos líneas, tamaño fluido; subtítulo y línea de presupuesto suministrados. Foto completa de Gustavo, a la derecha desde 1024px y debajo en móvil, eager y fetchpriority high.
- Cuatro tarjetas con imagen arriba, títulos fuertes y texto suministrado; dos columnas desde 768px y una debajo. Media 16/10, overflow hidden y radio compartido. Hover translateY(-2px) y sombra solo con hover disponible y sin preferencia de movimiento reducido.
- Corte: center top, scale(1.3), origen center top. Bordeado: 40% 55%, scale(1.15), origen 40% 55%. Poda: 55% 55%, scale(1.3), mismo origen. Solo encuadre CSS, sin recortes destructivos.
- Desmalezado: las dos imágenes existentes de job4, lado a lado también en móvil, gap 0.25rem, etiquetas amarillas; posiciones 30% center y 55% center, sin zoom. Reutiliza los alt y las variantes WebP de la galería.
- Proceso en banda verde profunda, con numerales grandes verde pálido. Contenido intacto.
- Trabajos recientes sobre crema: cuatro parejas originales, fotos completas y etiquetas amarillas. Mantiene introducción, orden y descripciones vacías; un alt se ajustó para retirar una mención de servicio eliminada.
- Quién soy sobre crema, con título grande y texto intacto. Cierre verde con botón amarillo y teléfono; footer más oscuro, con Sitio por Tacuara Lab.
- Astro Image genera WebP responsivos con width/height; todas las fotos salvo el hero tienen loading lazy.

## Contenido y contacto

Texto y tipos en `src/data/site.ts`. Cuatro servicios actuales compartidos con el catálogo JSON-LD. `src/lib/whatsapp.ts` construye el enlace único; número y mensaje se conservan. Fotografías originales privadas e ignoradas; solo copias WebP sin metadata se publican. La lavanda aparece exclusivamente en servicios, sin leyenda ni referencia a clientes.

## Indexación

`INDEXABLE=false` sigue intacto. Inicio y 404 conservan noindex, no se genera sitemap. Canonical, Open Graph, Twitter y JSON-LD mantienen la URL pública de Workers; solo se actualizó la descripción solicitada. Sin analítica.
