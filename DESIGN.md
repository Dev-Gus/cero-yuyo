# Diseño de Cero Yuyo

## Dirección

Sitio fuerte y directo, mobile first, con fotografías reales. Archivo Black latino WOFF2 autoalojado, preloaded y con font-display swap, exclusivamente en títulos. El cuerpo conserva la tipografía de sistema. JavaScript mínimo, sin dependencias nuevas, para formulario, comparadores y revelados progresivos; todo el contenido y ambas fotos de cada pareja siguen disponibles sin JavaScript.

## Tokens y contraste

Los tokens están centralizados en `src/styles/global.css`:

- Fondo crema: `#F6F4EC`; texto `#1B2A1F`.
- Verde principal existente: `#1F5A2E`, también theme-color.
- Amarillo `#F4C430`, solo para botones principales de WhatsApp y etiquetas Antes/Después, siempre con texto verde principal.
- Contraste amarillo/verde: **4,99:1**, superior al mínimo de 4,5:1.
- Verde profundo `#163F22` para el proceso, con texto blanco y numerales verde pálido `#C5DBB9`.
- Footer `#12351C`, un tono más oscuro que el cierre verde.
- Contenedor máximo `70rem`, márgenes fluidos y radio compartido `0.5rem` en fotos y hero. Botones de esquinas firmes (`0.25rem`), peso 800 y altura mínima `3.5rem`.

El foco es verde sobre crema y crema sobre fondos verdes. Botones y enlaces de teléfono conservan objetivos táctiles de al menos 44px. El amarillo no se usa como texto sobre fondos claros.

## Composición y accesibilidad

- Encabezado, marca de pasto, enlace de salto y navegación del footer conservados.
- Hero verde alineado a la izquierda: H1 blanco CERO / YUYO, dos líneas, tamaño fluido hasta `11rem`; subtítulo y línea de presupuesto suministrados, con el botón inmediatamente debajo. Foto completa de Gustavo, a la derecha desde 1024px y debajo en móvil, eager y fetchpriority high.
- Títulos de sección de hasta `6rem`, espacio vertical fluido entre `4.5rem` y `9rem`, líneas finas y pequeños índices de sección. No se agregan textos comerciales.
- Cuatro filas numeradas de servicios con títulos y texto suministrados; fotografía a la derecha desde 768px y debajo en móvil. Media 16/10 y radio compartido; sin tarjetas, sombras ni movimiento al pasar el puntero.
- Corte: center top, scale(1.3), origen center top. Bordeado: 40% 55%, scale(1.15), origen 40% 55%. Poda: 55% 55%, scale(1.3), mismo origen. Solo encuadre CSS, sin recortes destructivos.
- Desmalezado: las dos imágenes existentes de job4, lado a lado también en móvil, gap 0.25rem, etiquetas amarillas; posiciones 30% center y 55% center, sin zoom. Reutiliza los alt y las variantes WebP de la galería.
- Proceso en banda verde profunda: tres filas numeradas con separadores finos, título y explicación en columnas desde 768px. Contenido intacto.
- Trabajos recientes sobre crema: cuatro parejas originales, dos comparadores por fila desde 768px y uno en móvil. Cada foto conserva su proporción completa, sin recorte ni estiramiento; el control revela la foto superpuesta con un separador. Range nativo con arrastre, flechas, Home/End, nombre accesible, porcentaje anunciado y foco visible. El gesto vertical sigue permitiendo desplazar la página. Sin JavaScript, las dos fotos se muestran juntas con sus etiquetas. Introducción, orden, alt y descripciones vacías intactos.
- Quién soy sobre crema, con título grande y texto intacto. Cierre verde alineado a la izquierda con botón amarillo y teléfono; footer más oscuro, con Sitio por Tacuara Lab.
- Astro Image genera WebP responsivos con width/height; todas las fotos salvo el hero tienen loading lazy.
- Movimiento discreto: entrada del texto del hero (`600ms`, solo desplazamiento de `1rem`) y revelados al entrar en pantalla (`500ms`, opacidad y `1rem`). IntersectionObserver se desconecta de cada elemento al revelarlo. Las posiciones se leen en bloque antes de cambiar estilos. `prefers-reduced-motion` elimina animaciones y transiciones; cambiar la preferencia también revela todo. El foco de teclado revela su contenedor. Sin parallax.

## Contenido y contacto

Texto y tipos en `src/data/site.ts`. Cuatro servicios actuales compartidos con el catálogo JSON-LD. `src/lib/whatsapp.ts` construye el enlace único; número y mensaje se conservan. Fotografías originales privadas e ignoradas; solo copias WebP sin metadata se publican. La lavanda aparece exclusivamente en servicios, sin leyenda ni referencia a clientes.

## Formulario de presupuesto

Antes del cierre verde, sobre crema, con el mismo título grande, separador fino e índice `05 / 05`. Las secciones anteriores actualizan su denominador a 05. Contenido del formulario de hasta 52rem, alineado a la derecha en escritorio; dos columnas desde 768px, una en móvil y Mensaje a todo el ancho. Etiquetas siempre visibles, obligatoriedad explícita, campos con borde verde de 2px y altura mínima de 56px; tipografía de sistema de 16px o más. Foco visible verde, errores asociados por `aria-describedby` y `aria-invalid`, además de borde discontinuo. El botón de envío es verde; el amarillo se reserva para la continuación por WhatsApp. Sin animación del formulario.

Nombre, Teléfono, Servicio y Barrio o zona obligatorios; Mensaje opcional. Los campos usan `content-visibility: auto` con tamaño intrínseco estimado para diferir su renderizado fuera de pantalla; hCaptcha permanece fuera de ese contenedor. hCaptcha compacto, en español y cargado al interactuar, únicamente cuando ambas claves públicas están configuradas. Estado anunciado mediante región viva; envío en curso deshabilita el botón y marca el formulario ocupado. El éxito oculta el formulario, enfoca su título y ofrece continuar por WhatsApp con el texto enviado. Errores y configuración incompleta ofrecen el enlace alternativo. Sin JavaScript se explica la alternativa y el envío permanece deshabilitado. Los botones y el cierre existentes permanecen intactos. Configuración y tratamiento de datos documentados en README.md; no se guarda información en el navegador.

## Indexación

`INDEXABLE=false` sigue intacto. Inicio y 404 conservan noindex, no se genera sitemap. Canonical, Open Graph, Twitter y JSON-LD mantienen la URL pública de Workers; solo se actualizó la descripción solicitada. Sin analítica.
