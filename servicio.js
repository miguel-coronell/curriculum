// Páginas de servicio: resalta en el índice la sección visible y abre/cierra las preguntas con suavidad
(function () {
    const chips = Array.from(document.querySelectorAll('.toc-chip'));
    if (!chips.length || !('IntersectionObserver' in window)) return;
    const map = new Map(chips.map(c => [c.getAttribute('href').slice(1), c]));
    const secs = Array.from(map.keys()).map(id => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
            if (!en.isIntersecting) return;
            chips.forEach(c => c.classList.remove('active'));
            const c = map.get(en.target.id);
            if (c) { c.classList.add('active'); c.scrollIntoView({ block: 'nearest', inline: 'center' }); }
        });
    }, { rootMargin: '-30% 0px -60% 0px' });
    secs.forEach(s => io.observe(s));
    chips.forEach(c => c.addEventListener('click', e => {
        const t = document.getElementById(c.getAttribute('href').slice(1));
        if (!t) return; e.preventDefault();
        t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', '#' + t.id);
    }));
    // Solo una pregunta abierta a la vez
    const ds = document.querySelectorAll('.sfaq');
    ds.forEach(d => d.addEventListener('toggle', () => { if (d.open) ds.forEach(o => { if (o !== d) o.open = false; }); }));
})();
