/* Simulador de diagnóstico logístico: calcula una estimación orientativa y arma el mensaje de WhatsApp. */
(function () {
    const $ = id => document.getElementById(id);
    const desp = $('simDespachos'), exa = $('simExactitud'), hor = $('simHoras');
    if (!desp || !exa || !hor) return;

    const META = 98;          // exactitud objetivo (%)
    const AHORRO_TIEMPO = 0.4; // reducción asumida de horas en búsquedas/conciliación
    const fmt = n => n.toLocaleString('es-AR');

    function animate(el, to, suffix) {
        const from = parseFloat(el.dataset.v || '0');
        el.dataset.v = to;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = fmt(to) + (suffix || ''); return; }
        const t0 = performance.now(), dur = 450;
        (function step(t) {
            const k = Math.min(1, (t - t0) / dur);
            el.textContent = fmt(Math.round(from + (to - from) * k)) + (suffix || '');
            if (k < 1) requestAnimationFrame(step);
        })(t0);
    }

    function update() {
        const d = +desp.value, e = +exa.value, h = +hor.value;
        $('outDespachos').textContent = fmt(d);
        $('outExactitud').textContent = e + '%';
        $('outHoras').textContent = h + ' h';

        const horasMes = Math.round(h * 4.33 * AHORRO_TIEMPO);
        const gap = Math.max(0, META - e) / 100;
        const errores = Math.round(d * gap);

        animate($('resHoras'), horasMes);
        animate($('resErrores'), errores);
        $('resExactitud').textContent = Math.max(META, e) + '%';

        const msg = 'Hola Miguel, usé el diagnóstico de tu CV: ' + fmt(d) + ' despachos/mes, exactitud de inventario ' + e +
            '% y ' + h + ' h semanales en búsquedas. Me gustaría conversar sobre cómo mejorar mi operación.';
        $('simCta').href = 'https://wa.me/5492613863563?text=' + encodeURIComponent(msg);
    }

    [desp, exa, hor].forEach(r => r.addEventListener('input', update));
    update();
})();
