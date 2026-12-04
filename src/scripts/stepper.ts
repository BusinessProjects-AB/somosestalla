/**
 * Diagramas paso a paso (mejora progresiva).
 *
 * Marcado esperado:
 *   <div data-stepper>
 *     <… data-from="2">   elemento visible desde el paso 2 (SVG o HTML)
 *     <li data-step-text="2">  explicación del paso 2
 *     <button data-prev> / <button data-next> / <output data-step-label>
 *   </div>
 *
 * Sin JavaScript todo queda visible y la lista de pasos se lee completa.
 */
export function initSteppers(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-stepper]').forEach((el) => {
    const texts = Array.from(el.querySelectorAll<HTMLElement>('[data-step-text]'));
    const total = texts.length;
    if (total === 0) return;
    let current = 1;

    const prev = el.querySelector<HTMLButtonElement>('[data-prev]');
    const next = el.querySelector<HTMLButtonElement>('[data-next]');
    const label = el.querySelector<HTMLElement>('[data-step-label]');
    const live = el.querySelector<HTMLElement>('[data-live]');
    const controls = el.querySelector<HTMLElement>('[data-controls]');
    if (controls) controls.hidden = false;
    el.classList.add('is-enhanced');

    const render = (announce: boolean) => {
      el.querySelectorAll<Element>('[data-from]').forEach((node) => {
        const from = Number(node.getAttribute('data-from'));
        node.classList.toggle('is-hidden', from > current);
        node.classList.toggle('is-current', from === current);
      });
      texts.forEach((t) => {
        const n = Number(t.dataset.stepText);
        t.hidden = n !== current;
      });
      if (prev) prev.disabled = current === 1;
      if (next) next.disabled = current === total;
      if (label) label.textContent = `Paso ${current} de ${total}`;
      if (announce && live) {
        const t = texts.find((x) => Number(x.dataset.stepText) === current);
        live.textContent = t?.textContent?.trim() ?? '';
      }
    };

    prev?.addEventListener('click', () => {
      if (current > 1) current -= 1;
      render(true);
    });
    next?.addEventListener('click', () => {
      if (current < total) current += 1;
      render(true);
    });
    render(false);
  });
}
