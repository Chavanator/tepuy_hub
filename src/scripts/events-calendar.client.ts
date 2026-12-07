/**
 * Navegación del calendario de actividades de /eventos.
 * Los 12 meses se renderizan en el servidor; este script solo alterna el panel visible.
 */
const root = document.querySelector<HTMLElement>('[data-events-calendar]');

if (root) {
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-calendar-month]'));
  const prevButton = root.querySelector<HTMLButtonElement>('[data-calendar-prev]');
  const nextButton = root.querySelector<HTMLButtonElement>('[data-calendar-next]');
  const label = root.querySelector<HTMLElement>('[data-calendar-label]');

  let currentIndex = Math.max(
    0,
    panels.findIndex((panel) => !panel.hidden),
  );

  function render(index: number) {
    if (panels.length === 0) return;

    currentIndex = Math.min(Math.max(index, 0), panels.length - 1);

    panels.forEach((panel, panelIndex) => {
      panel.hidden = panelIndex !== currentIndex;
    });

    const activePanel = panels[currentIndex];
    const monthLabel = activePanel?.dataset.monthLabel ?? '';
    if (label) label.textContent = monthLabel;

    if (prevButton) prevButton.disabled = currentIndex === 0;
    if (nextButton) nextButton.disabled = currentIndex === panels.length - 1;
  }

  prevButton?.addEventListener('click', () => render(currentIndex - 1));
  nextButton?.addEventListener('click', () => render(currentIndex + 1));

  root.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const target = event.target;
    if (target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) {
      return;
    }
    event.preventDefault();
    render(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
  });

  render(currentIndex);
}
