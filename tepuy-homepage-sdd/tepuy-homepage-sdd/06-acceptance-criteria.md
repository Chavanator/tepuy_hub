# 06 — Acceptance criteria

## Header
- [ ] Logo visible, nítido y sin deformación.
- [ ] Variante de logo adecuada al fondo o fallback contrastante.
- [ ] Marca Tepuy Hub visible.
- [ ] Navegación lleva a secciones reales.
- [ ] Menú móvil funciona por teclado y touch.
- [ ] No tapa el contenido ni produce overflow.

## Hero
- [ ] Se utiliza exclusivamente una imagen disponible en el directorio de assets acordado.
- [ ] Una imagen se selecciona aleatoriamente al cargar/recargar.
- [ ] Si solo hay una imagen válida, se utiliza sin error.
- [ ] Si no hay imágenes válidas, existe fallback visual local y se documenta.
- [ ] Imagen no causa layout shift apreciable.
- [ ] Texto exacto: `Conoce. Explora. Escala.` y `Aventura Real en el Valle Sagrado`.
- [ ] Texto legible en todas las imágenes probadas.
- [ ] CTAs funcionan y no conducen a enlaces ficticios.
- [ ] Respeta reduced motion.

## Navegación y filtros
- [ ] Categorías Experiencias, Hostal, Gimnasio y Eventos visibles.
- [ ] Cada opción navega a su sección o ruta real.
- [ ] Filtros alteran resultados de verdad.
- [ ] Limpiar filtros restablece el catálogo.
- [ ] Estado vacío explica cómo recuperar resultados.
- [ ] Fecha se presenta como fecha deseada, no disponibilidad confirmada.
- [ ] No hay controles decorativos/inertes.

## Catálogo
- [ ] Experiencias iniciales de Pachar, Pitumarca y Pumahuanca están representadas con contenido trazable.
- [ ] No se publican los precios ambiguos de Pachar/Pitumarca.
- [ ] Cualquier precio mostrado tiene moneda y unidad claramente indicadas.
- [ ] No se afirma disponibilidad, certificación o dificultad sin confirmación.
- [ ] Imágenes tienen alt apropiado y focal point si es necesario.
- [ ] CTA de consulta es funcional.

## Comunidad y footer
- [ ] Sección comunidad comunica la propuesta sin claims inventados.
- [ ] Instagram/Facebook usan URLs confirmadas.
- [ ] WhatsApp/Maps no aparecen como enlaces hasta contar con URLs confirmadas.
- [ ] Enlaces legales pendientes no llevan a `#` ni a páginas ficticias.
- [ ] Razón social/RUC solo aparecen tras verificación.

## Visual / responsive
- [ ] Revisado a 360×800, 390×844, 768×1024, 1280×800 y 1440×900.
- [ ] Sin overflow horizontal.
- [ ] Tipografía se adapta a viewport.
- [ ] Contraste WCAG AA en texto normal.
- [ ] Estados hover, focus, active y disabled distinguibles.
- [ ] Sin animaciones molestas ni movimiento automático del catálogo.

## Técnico
- [ ] Build pasa.
- [ ] Lint/typecheck/tests disponibles pasan o se documentan fallos preexistentes.
- [ ] Sin errores nuevos de consola.
- [ ] Sin hydration mismatch.
- [ ] Metadata SEO presente.
- [ ] No se exponen secretos ni datos sensibles.
- [ ] Imágenes below-the-fold lazy-loaded.
- [ ] No se agregaron dependencias sin justificación.
