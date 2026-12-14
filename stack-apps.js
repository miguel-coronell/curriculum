/* Tarjetas apiladas en móvil (apps, servicios, experiencia, educación, habilidades).
   Cada tarjeta se pega arriba; la siguiente sube y la tapa; la anterior se achica y oscurece. */
(function () {
    const GROUPS = [['.projects-grid', '.project-card'], ['.services-grid', '.service-card'],
        ['.timeline-container', '.exp-card-wrapper'], ['.edu-grid', '.edu-card'], ['.skills-wrapper', '.skill-category-card']];
    const mq = window.matchMedia('(max-width: 820px)');
    const groups = GROUPS.map(([g, c]) => Array.from(document.querySelectorAll(g + ' > ' + c))).filter(a => a.length > 1);
    groups.flat().forEach(c => c.classList.add('stack-item'));
    let raf = false;

    function layout() {          // 'top' de cada tarjeta; si es más alta que la pantalla, se pega por abajo para poder leerla
        groups.forEach(list => list.forEach((c, i) => {
            c.style.top = mq.matches ? Math.min(84 + i * 16, innerHeight - c.offsetHeight - 16) + 'px' : '';
        }));
    }
    function update() {
        raf = false;
        groups.forEach(list => list.forEach((c, i) => {
            if (!mq.matches) { c.style.transform = c.style.filter = ''; return; }
            const n = list[i + 1]; let p = 0;
            if (n) p = Math.min(1, Math.max(0, 1 - (n.getBoundingClientRect().top - parseFloat(c.style.top)) / c.offsetHeight));
            c.style.transform = 'scale(' + (1 - p * 0.06) + ')';
            c.style.filter = 'brightness(' + (1 - p * 0.2) + ')';
        }));
    }
    const tick = () => { if (!raf) { raf = true; requestAnimationFrame(update); } };
    addEventListener('scroll', tick, { passive: true });
    addEventListener('resize', () => { layout(); tick(); });
    addEventListener('load', () => { layout(); update(); });
    layout(); update();
})();
