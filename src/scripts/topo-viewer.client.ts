/**
 * Visor de topos: pestañas de sector, zoom y sincronización
 * entre las líneas del croquis y la tabla de vías.
 */

const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-topo-tab]'));
const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-topo-panel]'));

function activateTab(id: string, focus = false) {
  tabs.forEach((tab) => {
    const active = tab.dataset.topoTab === id;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    if (active && focus) tab.focus();
  });

  panels.forEach((panel) => {
    panel.hidden = panel.dataset.topoPanel !== id;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab.dataset.topoTab ?? ''));

  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();

    let nextIndex = index;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;

    const next = tabs[nextIndex];
    if (next) activateTab(next.dataset.topoTab ?? '', true);
  });
});

/* Zoom del croquis ------------------------------------------------------- */
const canvas = document.querySelector<HTMLElement>('[data-topo-canvas]');
const zoomLevel = document.querySelector<HTMLElement>('[data-topo-zoom-level]');
const zoomIn = document.querySelector<HTMLButtonElement>('[data-topo-zoom-in]');
const zoomOut = document.querySelector<HTMLButtonElement>('[data-topo-zoom-out]');
const zoomReset = document.querySelector<HTMLButtonElement>('[data-topo-zoom-reset]');

let zoom = 1;
const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

function applyZoom() {
  if (canvas) canvas.style.setProperty('--topo-zoom', String(zoom));
  if (zoomLevel) zoomLevel.textContent = `${Math.round(zoom * 100)}%`;
}

zoomIn?.addEventListener('click', () => {
  zoom = Math.min(MAX_ZOOM, zoom + ZOOM_STEP);
  applyZoom();
});

zoomOut?.addEventListener('click', () => {
  zoom = Math.max(MIN_ZOOM, zoom - ZOOM_STEP);
  applyZoom();
});

zoomReset?.addEventListener('click', () => {
  zoom = 1;
  applyZoom();
});

/* Sincronización croquis ↔ tabla ---------------------------------------- */
const rows = Array.from(document.querySelectorAll<HTMLTableRowElement>('[data-route-row]'));
const routeGroups = Array.from(document.querySelectorAll<SVGGElement>('[data-topo-route]'));

let selectedRoute: string | null = null;
let hoveredRoute: string | null = null;

function paintRoutes() {
  const activeRoute = hoveredRoute ?? selectedRoute;

  rows.forEach((row) => {
    const active = row.dataset.routeRow === activeRoute;
    row.classList.toggle('is-active', active);
    row.setAttribute('aria-pressed', String(row.dataset.routeRow === selectedRoute));
  });

  routeGroups.forEach((group) => {
    const active = group.dataset.topoRoute === activeRoute;
    group.classList.toggle('is-active', active);
    group.setAttribute('aria-pressed', String(group.dataset.topoRoute === selectedRoute));
  });
}

function toggleRoute(id: string | undefined) {
  if (!id) return;
  selectedRoute = selectedRoute === id ? null : id;
  paintRoutes();
}

rows.forEach((row) => {
  const id = row.dataset.routeRow;

  row.addEventListener('mouseenter', () => {
    hoveredRoute = id ?? null;
    paintRoutes();
  });

  row.addEventListener('mouseleave', () => {
    hoveredRoute = null;
    paintRoutes();
  });

  row.addEventListener('focus', () => {
    hoveredRoute = id ?? null;
    paintRoutes();
  });

  row.addEventListener('blur', () => {
    hoveredRoute = null;
    paintRoutes();
  });

  row.addEventListener('click', () => toggleRoute(id));
  row.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    toggleRoute(id);
  });
});

routeGroups.forEach((group) => {
  const id = group.dataset.topoRoute;

  group.addEventListener('mouseenter', () => {
    hoveredRoute = id ?? null;
    paintRoutes();
  });

  group.addEventListener('mouseleave', () => {
    hoveredRoute = null;
    paintRoutes();
  });

  group.addEventListener('focus', () => {
    hoveredRoute = id ?? null;
    paintRoutes();
  });

  group.addEventListener('blur', () => {
    hoveredRoute = null;
    paintRoutes();
  });

  group.addEventListener('click', () => toggleRoute(id));
  group.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    toggleRoute(id);
  });
});

applyZoom();
paintRoutes();
