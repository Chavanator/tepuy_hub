# 05 — Implementation plan

## Fase 0 — Auditoría

1. Inspeccionar repositorio y estado git.
2. Detectar stack, scripts, rutas, diseño y dependencias.
3. Verificar assets indicados en `04-technical-constraints.md`.
4. Identificar si existe código previo que deba preservarse o si el repo está vacío.
5. Entregar resumen de auditoría + plan de cambios antes de editar.

## Fase 1 — Foundation

1. Definir design tokens de color, tipografía, spacing, radius y breakpoints.
2. Configurar Fraunces y DM Sans respetando estrategia del proyecto.
3. Preparar favicon y logos.
4. Crear manifest de assets y mecanismo de selección de hero.
5. Crear estructura de página y componentes reutilizables.
6. Configurar metadata básica.

## Fase 2 — Homepage

Implementar en este orden:
1. Header responsive.
2. Hero aleatorio con contraste y CTAs.
3. Navegación de categorías.
4. Explorador y filtros funcionales.
5. Catálogo de experiencias con datos validados/estados de precio.
6. Sección comunidad/identidad.
7. Footer.

## Fase 3 — Calidad

1. Probar resoluciones de aceptación.
2. Probar selección de imágenes y fallback.
3. Probar filtros, limpiar filtros y estado vacío.
4. Revisar navegación por teclado y lector de pantalla.
5. Revisar errores de consola, hydration, rutas y assets.
6. Ejecutar lint, typecheck, tests y build disponibles.
7. Revisar SEO metadata y noindex de preview.
8. Revisar performance y optimizar imágenes.

## Fase 4 — Entrega

Entregar:
- Resumen de arquitectura encontrada.
- Archivos creados/modificados.
- Componentes y decisiones principales.
- Comandos para desarrollo/build.
- Tests ejecutados y resultados.
- Variables de entorno requeridas (sin secretos).
- Datos pendientes de cliente.
- Capturas de desktop y móvil si el entorno permite.
- Lista explícita de funcionalidades no implementadas.

## Restricciones de ejecución

- No implementar páginas internas en esta entrega.
- No implementar reservas, pagos, sincronización Airbnb ni panel.
- No simular disponibilidad.
- No inventar datos faltantes.
- No hacer refactors ajenos a la homepage.
- Mantener cambios pequeños y coherentes con el stack.
