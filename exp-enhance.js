// Animación de contadores y entrada de los KPIs de la experiencia
(function () {
    const strips = document.querySelectorAll('.exp-kpis');
    if (!strips.length) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function countUp(el) {
        const to = +el.dataset.to;
        if (reduce) { el.textContent = to; return; }
        const t0 = performance.now(), dur = 1400;
        (function step(t) {
            const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(to * e);
            if (p < 1) requestAnimationFrame(step);
        })(t0);
    }

    if (!('IntersectionObserver' in window)) { strips.forEach(s => s.classList.add('in')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        en.target.querySelectorAll('.count').forEach(countUp);
        io.unobserve(en.target);
    }), { threshold: .35 });
    strips.forEach(s => io.observe(s));
})();

// Contadores de porcentaje en las tarjetas de habilidades
(function () {
    const cards = document.querySelectorAll('.skill-category-card');
    if (!cards.length || !('IntersectionObserver' in window)) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.querySelectorAll('.count').forEach(el => {
            const to = +el.dataset.to; if (reduce) return;
            const t0 = performance.now(), dur = 1500;
            (function step(t) {
                const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
                el.textContent = Math.round(to * e);
                if (p < 1) requestAnimationFrame(step);
            })(t0);
        });
        io.unobserve(en.target);
    }), { threshold: .3 });
    cards.forEach(c => io.observe(c));
})();
