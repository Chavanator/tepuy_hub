# Tepuy Hub — Homepage SDD Package

Este paquete define la primera entrega del nuevo sitio web de Tepuy Hub: la homepage. Está preparado para que OpenCode inspeccione el repositorio existente y lo implemente sin asumir ni reemplazar arbitrariamente el stack actual.

## Orden de lectura

1. `01-product-brief.md` — propósito, alcance y criterios de producto.
2. `02-homepage-spec.md` — estructura, diseño y comportamiento de la página.
3. `03-content-and-data.md` — contenido confirmado, datos incompletos y modelo de catálogo.
4. `04-technical-constraints.md` — restricciones técnicas, assets y calidad.
5. `05-implementation-plan.md` — fases y definición de terminado.
6. `06-acceptance-criteria.md` — pruebas verificables.
7. `AGENTS.md` — instrucciones de ejecución para OpenCode.

## Instrucción de inicio

Desde la raíz del repositorio, entregar estos archivos a OpenCode y solicitar primero una auditoría del proyecto. OpenCode debe identificar framework, rutas, sistema de estilos, gestor de paquetes, convenciones, tests y despliegue. Después debe proponer un plan breve y ejecutar la implementación.

**No iniciar un scaffold nuevo ni migrar el stack** salvo que el repositorio esté vacío o exista una razón técnica demostrable y aprobada.

## Alcance de esta entrega

Incluye:
- Header y hero fotográfico con selección aleatoria de imagen por carga/recarga.
- Identidad visual inicial basada en `#F2BF63`.
- Navegación por Experiencias, Hostal, Gimnasio y Eventos.
- Explorador/filtros funcionales sobre datos disponibles en la homepage.
- Catálogo inicial de servicios.
- Sección de identidad/comunidad.
- Footer y enlaces legales/sociales.
- SEO técnico y accesibilidad básica.

No incluye todavía:
- Checkout o cobro en línea.
- Confirmación de disponibilidad en tiempo real.
- Panel administrativo/CMS.
- Sincronización Airbnb.
- Sistema completo de reservas.
- Páginas internas definitivas de cada servicio/unidad.
- Traducción completa EN/FR.

La homepage debe dejar la arquitectura preparada para esas fases, sin simular funcionalidades que aún no existen.

## Estado de los datos

Los datos comerciales incluidos son información proporcionada por el cliente en las notas del proyecto. Algunos precios y modalidades presentan ambigüedades; están marcados como pendientes y no deben publicarse como definitivos hasta validación.
