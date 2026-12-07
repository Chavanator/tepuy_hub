# 02 — Homepage specification

## 1. Principios visuales

Dirección: editorial outdoor / adventure journal. Fotografía auténtica a gran escala, composición asimétrica controlada, tipografía serif expresiva en titulares y sans-serif legible en UI. Evitar estética de plantilla SaaS, marketplace genérico, exceso de tarjetas idénticas, gradientes decorativos y botones excesivos.

La fotografía debe ser protagonista. La interfaz debe sentirse cálida, robusta, contemporánea y conectada con la montaña.

### Paleta inicial (tokens)

| Token | Valor | Uso |
|---|---|---|
| `--color-accent` | `#F2BF63` | CTA principal, detalles, estados activos |
| `--color-bg` | `#171B18` | Fondo principal oscuro |
| `--color-surface` | `#252A25` | Superficies elevadas |
| `--color-surface-alt` | `#30352F` | Hover/variación de superficie |
| `--color-text` | `#F4F0E7` | Texto principal |
| `--color-muted` | `#B9B6AA` | Texto secundario |
| `--color-border` | `#45483E` | Bordes/divisores |
| `--color-ink` | `#171B18` | Texto sobre acento |

No usar amarillo para todos los textos. Mantener contraste WCAG AA. El amarillo es acento y color de acción, no el color predeterminado de párrafos.

## 2. Tipografía

Cargar las fuentes mediante el mecanismo ya existente en el proyecto. Si no existen, usar Google Fonts o archivos locales según la estrategia del repositorio:
- Headings: `Fraunces`, fallback `Georgia, "Times New Roman", serif`.
- Body/UI: `DM Sans`, fallback `Arial, sans-serif`.

Escala de referencia desktop:
- H1: clamp(3.5rem, 7vw, 5.625rem), weight 500, line-height 1.08.
- H2: clamp(2.25rem, 4vw, 3rem), weight 600, line-height 1.1.
- H3: 2rem, weight 600, line-height 1.1.
- Body lead: 1.25rem, weight 400, line-height 1.6.
- Body: 1rem, line-height 1.6.
- Navigation: 1rem, weight 500.
- Buttons: 1rem, weight 600.

En móvil reducir escala con `clamp()`/breakpoints; evitar H1 que desborde. No usar tamaños de escritorio fijos en móvil.

## 3. Header

- Posicionado en la parte superior del hero; puede ser overlay/transparente sobre la imagen.
- Contiene logo, nombre `Tepuy Hub` y navegación.
- Usar logo blanco/negativo o negro/positivo según contraste real de la imagen.
- El logo debe tener altura suficiente para ser reconocible, sin deformar ni recortar.
- En desktop: logo + Tepuy Hub a la izquierda; navegación a la derecha.
- En móvil: marca y menú accesible tipo drawer/disclosure.
- Header sticky opcional solo si no tapa contenido ni perjudica experiencia.
- Navegación: Experiencias, Hostal, Gimnasio, Eventos. Añadir CTA de consulta si cabe sin saturar.
- No inventar páginas/rutas finales. Usar anchors/secciones de homepage para destinos aún no construidos.

## 4. Hero

Texto obligatorio:
- Eyebrow: `Conoce. Explora. Escala.`
- H1: `Aventura Real en el Valle Sagrado`

Requisitos:
- Imagen full-bleed con recorte responsive y overlay para legibilidad.
- Seleccionar una fotografía distinta de forma aleatoria en cada carga completa/recarga, sin garantizar que no se repita entre sesiones.
- Usar únicamente imágenes del directorio local indicado por el usuario: `tools/home/`.
- No usar imágenes remotas ni stock como sustituto del material del cliente.
- Transición suave si hay cambio de imagen en runtime; respetar `prefers-reduced-motion`.
- Prevenir layout shift: definir ratio/altura y precargar la imagen seleccionada.
- Hero debe mantener texto y controles legibles con todos los fondos.
- Desktop: altura aproximada 78–90svh, con límites razonables.
- Móvil: altura aproximada 75–85svh; evitar que el contenido quede debajo del fold sin contexto.
- Añadir CTA principal como `Explorar experiencias` y secundario opcional `Consultar por WhatsApp`, sin inventar número telefónico. El enlace WA queda configurable y no debe fabricarse.
- La frase debe tener jerarquía editorial, con saltos de línea deliberados en desktop y composición adaptativa en móvil.

### Lógica de contraste del logo

Preferencia: elegir variante de logo en función de la imagen del hero. Implementar de forma robusta:
1. Si las imágenes tienen variantes de logo asociadas en un manifest, usar esa asociación.
2. Si no, se puede muestrear la luminancia media de una versión reducida de la imagen en canvas, siempre que CORS no aplique (assets locales) y el código maneje errores.
3. Alternativa segura: aplicar overlay oscuro consistente y usar logo claro.
4. Fallback si el cálculo falla: logo claro.
No introducir dependencias pesadas para resolver este punto.

## 5. Navegación de categorías

Debajo del hero, bloque de navegación con cuatro opciones:
- Experiencias
- Hostal
- Gimnasio
- Eventos

Estilo: botones/links transparentes, borde sutil, hover/focus visible y estado activo. Deben navegar a secciones reales de la homepage o a rutas existentes verificadas. No crear enlaces rotos.

## 6. Explorador / filtros

Título sugerido: `Encuentra tu próxima aventura`.

Filtros MVP:
- Categoría: Todas, Escalada, Trekking/Boulder, Hospedaje, Gimnasio, Eventos.
- Ubicación: Pachar, Pitumarca, Pumahuanca, Urubamba/Valle Sagrado, Todas.
- Duración: Medio día, Día completo, 2 días/1 noche, Flexible.
- Tipo de servicio: Compartido, Privado, Individual, Grupo (solo cuando el dato exista).
- Fecha: selector opcional de fecha futura. En esta fase NO implica disponibilidad real.
- Participantes: número de personas solo si ayuda a filtrar rangos publicados y no se presenta como booking.

Reglas:
- Los filtros deben cambiar realmente los resultados.
- Añadir botón para limpiar filtros.
- Mostrar cantidad de resultados.
- Estado vacío útil con opción de limpiar filtros.
- En móvil, filtros en panel desplegable o barra horizontal accesible.
- No presentar calendario como calendario de disponibilidad real. Etiquetar como `Fecha deseada` o reservarlo para la fase de pre-reservas.
- No crear un filtro si no existe metadata confiable para aplicarlo.

## 7. Catálogo de servicios

La agencia es la categoría prioritaria. Mostrar inicialmente:
1. Escalada deportiva en Pachar.
2. Escalada deportiva en Pitumarca.
3. Trekking + boulder + campamento/baño en Pumahuanca (2D/1N).

Se pueden añadir bloques de Hostal, Gimnasio y Eventos, pero no inventar productos ni eventos con fecha no confirmada.

Cada card puede mostrar, si existe:
- Fotografía.
- Categoría.
- Nombre.
- Descripción breve orientada a la experiencia.
- Ubicación.
- Duración.
- Altitud (cuando sea relevante).
- Nivel/dificultad solo si el operador lo valida.
- Modalidad: privado/compartido.
- Precio `desde` y moneda, únicamente si la tabla está inequívocamente definida.
- Capacidad máxima/mínima.
- CTA `Ver experiencia` o `Consultar`.

Diseño:
- Evitar cards todas iguales si el layout permite una composición editorial.
- Imagen 4:3 o 3:2 con recorte consistente y focal point ajustable.
- En desktop puede haber una card destacada y otras secundarias.
- En móvil, una columna o carrusel accesible con controles visibles.
- No usar carrusel automático para el catálogo.

## 8. Sección de marca/comunidad

Título editorial sugerido: `Más que escalar. Una comunidad en movimiento.`

Contenido: historia de Tepuy, raíces venezolanas, comunidad de escaladores, formación, intercambio cultural y trabajo con comunidades locales. Utilizar fotografía auténtica del cliente. Evitar afirmaciones cuantificadas no verificadas (alumnos becados, número de rutas, años, certificaciones).

CTA: conocer Tepuy / contactar.

## 9. Reseñas y confianza

Puede mostrarse una sección compacta de testimonios si se obtienen reseñas auténticas con permiso y fuente. No generar testimonios ficticios ni estrellas inventadas.
La información de guías/certificaciones solo se publica tras confirmar nombre, alcance, vigencia y documentación.

## 10. Footer

Tres columnas principales:
- Tepuy: links a Experiencias, Hostal, Gimnasio, Eventos, Nosotros.
- Contacto: Instagram, Facebook, WhatsApp, Google Maps/dirección (solo URLs confirmadas).
- Legal: Términos de uso, Privacidad, Cookies, Cancelaciones, Normas de conducta, Libro de Reclamaciones.

Los enlaces legales que todavía no tengan documento/ruta deben quedar como TODO de contenido; no dirigir a `#` ni publicar páginas legales inventadas. Footer incluye copyright y razón social/RUC únicamente cuando se verifiquen.

Redes confirmadas:
- Instagram: `https://instagram.com/tepuy_escaladacusco`
- Facebook: `https://www.facebook.com/share/1Dz4H2ioJr/`

## 11. Responsive

Diseñar y probar como mínimo:
- 360 × 800
- 390 × 844
- 768 × 1024
- 1280 × 800
- 1440 × 900

No permitir overflow horizontal, nav ilegible, botones demasiado pequeños ni tarjetas cortadas sin affordance.
