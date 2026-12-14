/* Preguntas frecuentes por categorías: muestra solo las preguntas de la categoría elegida. */
(function () {
    const chips = Array.from(document.querySelectorAll('.faq-chip'));
    const items = Array.from(document.querySelectorAll('.faq-item[data-cat]'));
    if (!chips.length) return;

    function show(cat) {
        chips.forEach(c => { const on = c.dataset.cat === cat; c.classList.toggle('active', on); c.setAttribute('aria-selected', on); });
        items.forEach(it => {
            const on = it.dataset.cat === cat;
            it.hidden = !on;
            if (on) { it.classList.remove('rv', 'in', 'rv-up', 'rv-left', 'rv-right', 'rv-zoom'); }
            else it.classList.remove('active');
        });
    }
    chips.forEach(c => c.addEventListener('click', () => show(c.dataset.cat)));
    show(chips[0].dataset.cat);
})();
