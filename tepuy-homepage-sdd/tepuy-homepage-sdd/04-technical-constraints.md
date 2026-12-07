# 04 — Technical constraints

## Regla cero: auditar antes de modificar

Antes de editar:
- Identificar framework, versión, build tool, package manager y scripts.
- Revisar estructura de carpetas, rutas, layout, estilos, componentes y convenciones.
- Revisar git status y no sobrescribir trabajo no committeado.
- Identificar estrategia de assets, fuentes, imágenes y favicon.
- Revisar tests, lint, typecheck y build.
- No migrar framework ni instalar dependencias por preferencia personal.

Si el repositorio está vacío, proponer el stack mínimo adecuado y justificarlo antes de scaffolding. No asumir stack a partir de este spec.

## Assets locales proporcionados

El usuario indicó estas rutas WSL:

- Hero images: `\\wsl.localhost\Ubuntu\home\chavanat0r\projects\tepuy\tools\home`
- Logo para favicon: `\\wsl.localhost\Ubuntu\home\chavanat0r\projects\tepuy\tools\logo\logo n.png`
- Variantes para header: `\\wsl.localhost\Ubuntu\home\chavanat0r\projects\tepuy\tools\logo\logo b.png` y `logo n.png`

Desde WSL, rutas esperadas equivalentes:
- `/home/chavanat0r/projects/tepuy/tools/home`
- `/home/chavanat0r/projects/tepuy/tools/logo/logo n.png`
- `/home/chavanat0r/projects/tepuy/tools/logo/logo b.png`

La ruta puede no coincidir con el root actual. Verificar existencia y listar archivos antes de utilizarlos. No inventar nombres de imágenes. Si no están disponibles, reportarlo y pedir que se copien al repo; no sustituir con stock.

## Organización recomendada de assets

Respetar convención existente. Si no existe:
- `public/images/home/` para imágenes optimizadas del hero.
- `public/images/experiences/` para fotos de catálogo.
- `public/brand/` para logos.
- `public/favicon.png` o el formato que soporte el stack.

Mantener originales fuera del pipeline público cuando sea posible. Generar variantes optimizadas WebP/AVIF si la herramienta existente lo permite; conservar fallback compatible. No destruir originales.

Crear un manifest tipado/JSON de hero assets con nombre, alt, focal point opcional y logoVariant opcional. No hardcodear una lista de archivos que no existan.

## Hero aleatorio

- Seleccionar una imagen en carga de página (SSR: evitar mismatch/hydration).
- Si el framework usa SSR, seleccionar la imagen en el servidor mediante mecanismo compatible o renderizar un fallback estable y cambiarla en cliente tras hidratación.
- Preferir selección con `crypto.getRandomValues` si disponible, con fallback seguro.
- Evitar repetir inmediatamente la imagen anterior solo si se dispone de una preferencia persistente permitida; no es requisito bloquear repeticiones entre sesiones.
- Precalcular dimensiones/ratio y usar `object-fit: cover`.
- Definir `object-position` por asset si el sujeto necesita focal point.
- Overlay/gradiente accesible y constante.
- No descargar varias imágenes enormes para luego elegir una; elegir una y cargarla.

## Favicon

Usar `logo n.png` como fuente solicitada para favicon. Comprobar legibilidad a tamaños pequeños; generar tamaños/formats requeridos por el stack sin deformar ni alterar el logo. Configurar metadata/icons correctamente en el framework. No confundir logo del header con favicon.

## Responsive / accesibilidad

- Semántica HTML correcta, un H1 principal.
- Navegación usable por teclado.
- Focus visible.
- Contraste WCAG AA.
- Botones y controles con labels accesibles.
- `alt` descriptivo para contenido; `alt=""` para imágenes decorativas.
- Respetar `prefers-reduced-motion`.
- No usar color como único indicador.
- No bloquear zoom.
- No fijar altura que corte contenido.
- Menú móvil operable por teclado y lector de pantalla.

## Rendimiento

- Evitar cargar todas las imágenes del catálogo eager.
- Hero: `fetchpriority=high` o equivalente para imagen elegida.
- Imágenes bajo el fold lazy-load.
- Definir width/height o aspect-ratio.
- No incorporar librerías pesadas para filtros simples.
- Evitar animaciones continuas y efectos que dañen rendimiento.
- Revisar Core Web Vitals en build/preview cuando sea posible.

## Datos / filtros

Separar contenido de presentación. Mantener catálogo en una estructura de datos tipada/local, no dispersar strings por componentes. Definir categorías, location, duration, modes, price (amount + currency + priceUnit + status), capacity y publicationStatus.

Los filtros operan únicamente sobre metadata real. Productos con `priceStatus: "unverified"` no muestran precio público.

## Seguridad y privacidad

- No exponer datos bancarios, información sensible de clientes, credenciales ni datos personales.
- No recopilar datos de salud en un formulario público de homepage.
- No implementar pago ni almacenamiento de datos de reserva en esta fase.
- No insertar claves API en frontend.
- Enlaces externos con atributos seguros según corresponda.

## SEO / AEO inicial

- `title` y meta description descriptivos y únicos.
- Canonical solo si el dominio final está confirmado.
- Open Graph / social image con asset autorizado.
- HTML semántico e indexable.
- Texto de ubicación contextual (Valle Sagrado, Urubamba, Cusco, Perú) sin keyword stuffing.
- Organization/LocalBusiness structured data solo con datos legales/contacto reales y confirmados.
- No generar ratings, reviews, precios, disponibilidad o certificaciones en schema si no son verificables.
- hreflang solo cuando haya versiones idiomáticas reales.
- sitemap/robots según stack y dominio real; no indexar entornos de preview.

## Analítica

Preparar puntos de instrumentación, pero no inventar IDs:
- `hero_primary_cta_click`
- `hero_whatsapp_click`
- `category_nav_click`
- `catalog_filter_change`
- `experience_card_click`
- `experience_inquiry_click`
- `hostel_section_click`
- `gym_section_click`
- `social_link_click`

Si Analytics aún no tiene Measurement ID, crear integración configurable/desactivada y documentar variable requerida. No bloquear la web por ausencia de analytics.
