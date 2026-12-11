# Cero Yuyo

Sitio estático de Cero Yuyo, hecho con Astro, TypeScript estricto y Tailwind CSS. Leé PROJECT.md antes de trabajar.

## Node e instalación

El requisito del proyecto es Node `>=22.23.4`. La versión fijada para despliegue es **24.22.1**, registrada en `.node-version`. Configurá también `NODE_VERSION=24.22.1` en el entorno de build de Cloudflare.

```sh
npm ci
```

## Desarrollo

```sh
npm run dev
```

## Build y verificación

```sh
npm run build
npx astro check
npm run preview
```

El build genera `dist/`. Preview permite revisar ese resultado localmente.

## Cloudflare Workers

- Nombre del proyecto y Worker: `cero-yuyo`.
- Versión de Node del build: `24.22.1`.
- Comando de build: `npm run build`.
- Directorio de salida: `dist`.
- Comando de despliegue: `npx wrangler deploy`.
- Configuración: `wrangler.jsonc`, solo assets estáticos, sin script de Worker.
- Las rutas inexistentes usan `dist/404.html` con estado 404 (`not_found_handling: "404-page"`).
- URL pública actual: `https://cero-yuyo.tacuaralab.workers.dev`; sin dominio personalizado.

La conexión Git de Cloudflare usa este repositorio. Para un despliegue manual autorizado, ejecutá el build y luego `npx wrangler deploy` con una cuenta de Cloudflare autenticada.

## Alcance actual

Existen `/` y la página 404, en español (`lang="es"`, Open Graph `es_UY`). La home usa JavaScript mínimo sin dependencias nuevas para el formulario, los comparadores antes/después y revelados progresivos; la 404 no usa JavaScript cliente. Archivo Black se sirve localmente como WOFF2 latino, con preload y font-display swap, solo para títulos; el cuerpo mantiene la fuente de sistema. La página incluye servicios, proceso, presentación de Gustavo, formulario de presupuesto y contacto por WhatsApp.

- Texto y tipos: `src/data/site.ts`.
- Enlace compartido de WhatsApp: `src/lib/whatsapp.ts` y `src/components/WhatsAppLink.astro`.
- Paleta, tipografía y medidas: `src/styles/global.css`; decisiones documentadas en `DESIGN.md`.
- `heroImage` es opcional; si no existe, no se genera una imagen ni un contenedor vacío.
- `jobs` contiene los pares reales trabajo1, trabajo3, trabajo6 y trabajo8, en ese orden. Trabajos y su enlace del footer solo se generan si hay al menos una pareja completa.
- `src/components/BeforeAfter.astro` conserva ambas imágenes y agrega un range nativo para comparar con arrastre o teclado. Sin JavaScript muestra las dos fotos; el control permanece oculto y deshabilitado. El movimiento respeta `prefers-reduced-motion`, y el contenido se muestra completo sin JavaScript.
- `noindex` sigue activo hasta que el contador responda si hace falta registrarse antes de publicitar. El único interruptor está documentado abajo.
- La cabecera compartida incluye canonical, Open Graph, Twitter y un bloque JSON-LD LocalBusiness con los cuatro servicios actuales. No hay analítica.

Los archivos locales de verificación se guardan en `.qa/`, ignorado por Git. Lighthouse se ejecuta como herramienta temporal, sin modificar las dependencias del proyecto.

## Configurar el formulario de presupuesto (Task 4)

Las dos claves públicas se configuran **solo en `src/data/quote.ts`, objeto `quoteConfig`**:

```ts
export const quoteConfig = {
  web3formsKey: 'REPLACE_WITH_WEB3FORMS_KEY',
  hcaptchaSiteKey: 'REPLACE_WITH_HCAPTCHA_SITE_KEY',
};
```

1. Creá y verificá un formulario propio de Cero Yuyo en [Web3Forms](https://web3forms.com/#start), asociado al correo de destino del negocio. Reemplazá `quoteConfig.web3formsKey` por su access key real. No uses una clave de Tacuara Lab ni credenciales de prueba.
2. Reemplazá `quoteConfig.hcaptchaSiteKey` por la clave pública compatible con ese formulario. Para el plan gratuito, la [documentación de Web3Forms sobre la integración manual de hCaptcha](https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha#manual-setup) indica `50b2fe65-b00b-4b9e-ad62-3ba471098be2`. Una clave propia requiere un plan compatible y su secret configurado en Web3Forms; nunca guardes secretos en el repositorio.
3. En el dashboard de Web3Forms, abrí ese formulario y habilitá **hCaptcha** para exigir su verificación también del lado del proveedor. Configurá allí el correo de destino; el sitio no publica esa dirección. Las claves anteriores se incluyen en el HTML y son públicas.
4. Ejecutá `npm run build` y `npm run check`. Los cambios requieren un nuevo build para tener efecto. Verificá posteriormente la entrega al correo con autorización del dueño; esta tarea no envió solicitudes reales ni accedió al hosting o a dashboards.

Los placeholders, valores vacíos o claves con formato inválido bloquean el envío y la carga de hCaptcha; se muestra un aviso con alternativa por WhatsApp, nunca un éxito. Con configuración válida, hCaptcha se carga en la primera interacción (foco, puntero o intento de envío), nunca al abrir la página. Se envía FormData por HTTPS a `https://api.web3forms.com/submit` después de validar los campos y obtener un token. La clave con formato correcto todavía debe ser aceptada por el proveedor: el cliente no puede comprobar su vigencia por adelantado.

Los primeros cuatro campos son obligatorios y Mensaje es opcional. El teléfono admite de 7 a 15 dígitos con separadores habituales; los textos permiten 150 caracteres y Mensaje 2000. `Otro` permite describir una consulta, sin agregar un servicio al catálogo. Hay honeypot y bloqueo de duplicados durante el envío y después del éxito. Un rechazo, error de red, respuesta inválida o espera superior a 20 segundos conserva los datos y ofrece reintentar; cada intento consume el token y exige uno nuevo.

Solo una respuesta HTTP correcta con `success: true` reemplaza el formulario y enfoca el título de éxito. No confirma un precio ni un trabajo, ni garantiza la recepción en la bandeja de entrada. El botón de continuación abre WhatsApp únicamente al hacer clic, con `Hola, quiero pedir un presupuesto.` seguido de los valores enviados, manteniendo acentos y saltos de línea. Los botones de WhatsApp existentes conservan su mensaje. Sin JavaScript, el envío queda deshabilitado y WhatsApp sigue disponible.

La nota visible explica el tratamiento por Web3Forms y la carga de hCaptcha. El sitio no guarda solicitudes en almacenamiento local ni agrega analítica. Código: `src/components/RequestForm.astro`, `src/lib/request-form-client.ts`; campos e introducción de WhatsApp: `src/data/quote.ts`. Las comprobaciones locales con proveedores simulados y Lighthouse se registran en Status de PROJECT.md y en `.qa/`, sin solicitudes reales.

## URL pública e indexación

Las dos constantes se editan únicamente en `src/data/site.ts`:

```ts
export const INDEXABLE = false;
export const SITE_URL = 'https://cero-yuyo.tacuaralab.workers.dev';
```

`SITE_URL` es la base pública de todas las URLs del canonical, Open Graph, Twitter, JSON-LD y sitemap. Para pasar a un dominio propio, reemplazá solo este valor por la URL HTTPS del dominio y ejecutá un nuevo build y despliegue. No hace falta editar la cabecera ni los endpoints.

Con `INDEXABLE = false` (estado que se publica ahora), la home lleva `robots="noindex"`, no hay enlace de sitemap ni se genera `dist/sitemap.xml`. `dist/robots.txt` contiene solamente:

```txt
User-agent: *
Disallow:
```

Esto permite rastrear y leer el noindex. No agregues `Disallow: /`.

Cuando corresponda habilitar la indexación después de la respuesta del contador, cambiá **solo** `INDEXABLE` a `true` y ejecutá `npm run build`, `npm run check` y el despliegue. La home pasa a `robots="index, follow"`, agrega el enlace a `/sitemap.xml`, genera ese archivo con una sola URL (la home) y añade su URL absoluta como línea `Sitemap:` en robots.txt. La página 404 permanece noindex y fuera del sitemap. Para volver a noindex, poné la constante en `false` y volvé a compilar y desplegar: el build elimina el sitemap anterior.

## Generar la imagen social manualmente

Con los originales privados disponibles y las dependencias instaladas, ejecutá desde la raíz:

```sh
node scripts/generate-social-image.mjs
```

El script usa el sharp ya instalado por Astro y lee exclusivamente `photos-originals/trabajo1-antes.jpg` y `photos-originals/trabajo1-despues.jpg`. Aplica la orientación EXIF, recorta cada foto al centro para cubrir una mitad de 600×630 y compone el antes a la izquierda y el después a la derecha. No agrega texto, modifica originales ni regenera las fotos de la página.

La salida versionada es **`public/og-cero-yuyo.jpg`**, servida en **`/og-cero-yuyo.jpg`**: JPEG de 1200×630, menor a 300.000 bytes, sin EXIF/GPS, ICC, XMP, IPTC ni comentarios. El script verifica estas condiciones antes de escribir y muestra dimensiones, bytes y calidad. La calidad comienza en 88 y baja en pasos de dos solo si hace falta para cumplir el límite.

Es una tarea manual y **no forma parte de `npm run build`**. El build usa la imagen ya guardada en `public/` y funciona sin `photos-originals/`. Sus dimensiones y alt en español se comparten desde `socialImage` en `src/data/site.ts`.

## Optimizar fotografías manualmente

Los originales privados deben estar en `photos-originals/`, que está ignorado por Git. No se modifican, borran ni publican. Antes de agregar una pareja, revisá ambas fotos por números de puerta, matrículas, nombres de calles legibles, personas y documentos. No se recorta ni difumina ninguna imagen automáticamente.

Con las dependencias del lockfile instaladas mediante `npm ci`, ejecutá desde la raíz:

```sh
node scripts/optimize-photos.mjs
npm run build
node scripts/optimize-photos.mjs --verify-dist
npm run check
```

El script usa el sharp que ya instala Astro, sin dependencias adicionales. Es manual y no forma parte del build: una copia del repositorio puede compilar sin los originales.

La selección revisada está fijada en el script: `hero.jpg`; `trabajo1-antes.jpg`/`trabajo1-despues.jpg`; `trabajo3-antes.jpg`/`trabajo3-despues.jpg`; `trabajo6-antes.webp`/`trabajo6-despues.webp`; y `trabajo8-antes.webp`/`trabajo8-despues.webp`. Se generan `hero.webp` y `job1` a `job4` con sufijos `-before.webp`/`-after.webp` en `src/assets/photos/`, sin partir de copias procesadas.

Se aplica primero la orientación EXIF y se exporta WebP con calidad 78, effort 6 y smart subsampling. El hero tiene un máximo de 1600px de ancho y las parejas un máximo de 1200px, sin agrandar originales más chicos. Cada pareja conserva su proporción y comparte dimensiones; si las proporciones originales difieren, el script se detiene antes de escribir copias. No recorta ni estira.

Ambos comandos del script imprimen un informe JSON con dimensiones, bytes y ausencia de EXIF/GPS, ICC, XMP e IPTC. El modo `--verify-dist` revisa todas las imágenes que se van a servir, incluidas las variantes responsivas y el favicon. Astro genera atributos width/height; el hero mantiene carga eager y prioridad alta, y las parejas carga lazy. Las únicas leyendas visibles son «Antes» y «Después»; las descripciones opcionales siguen vacías.

Para regenerar únicamente las tres fotos de las tarjetas de servicios:

```sh
node scripts/optimize-photos.mjs --services
```

Este modo lee `trabajo4-despues.jpg`, `bordes.jpeg` y `poda-lavanda.jpeg`; genera `service-lawn.webp`, `service-edging.webp` y `service-pruning.webp` con la misma configuración de Sharp y ancho máximo 1200px. Los encuadres se hacen solo con CSS. La tarjeta de desmalezado reutiliza los archivos y las variantes de Astro de `job4-before.webp` y `job4-after.webp`; este comando no los regenera. La foto de lavanda se usa solo en servicios. `cesped-cortado.jpeg` no forma parte de la selección solicitada.
