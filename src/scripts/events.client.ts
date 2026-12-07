/**
 * Filtros del calendario de eventos.
 * Sin dependencias: filtra tarjetas por categoría y mantiene estados ARIA.
 */
const grid = document.querySelector<HTMLElement>('[data-event-grid]');
const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-event-filter]'));
const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-event-card]'));
const count = document.querySelector<HTMLElement>('[data-event-count]');
const empty = document.querySelector<HTMLElement>('[data-event-empty]');

if (grid && buttons.length > 0) {
  const applyFilter = (value: string) => {
    let visible = 0;

    cards.forEach((card) => {
      const matches = value === 'all' || card.dataset.eventCategory === value;
      card.hidden = !matches;
      if (matches) visible += 1;
    });

    buttons.forEach((button) => {
      const active = button.dataset.eventFilter === value;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    if (count) count.textContent = String(visible);
    if (empty) empty.hidden = visible > 0;
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => applyFilter(button.dataset.eventFilter ?? 'all'));
  });

  applyFilter('all');
}
