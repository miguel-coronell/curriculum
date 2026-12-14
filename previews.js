/* Miniatura en vivo de cada app dentro de su tarjeta (iframe escalado, sin interacción). */
(function () {
    const W = 1280, H = 800;
    document.querySelectorAll('.project-card').forEach(card => {
        const link = card.querySelector('.btn-project-link');
        const box = card.querySelector('.project-icon-container');
        if (!link || !box) return;
        const url = link.href;
        card.dataset.url = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

        const frame = document.createElement('iframe');
        frame.className = 'app-preview';
        frame.src = url; frame.loading = 'lazy'; frame.tabIndex = -1;
        frame.setAttribute('aria-hidden', 'true'); frame.title = 'Vista previa';
        frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
        frame.addEventListener('load', () => frame.classList.add('ready'));

        const hit = document.createElement('a');       // toda la miniatura es clickeable
        hit.className = 'preview-hit'; hit.href = url; hit.target = '_blank'; hit.rel = 'noopener noreferrer';
        hit.setAttribute('aria-label', 'Abrir ' + (card.querySelector('.project-name')?.textContent || 'app'));

        box.prepend(hit); box.prepend(frame); box.classList.add('has-preview');

        const fit = () => frame.style.setProperty('--s', (box.clientWidth / W).toFixed(4));
        fit(); new ResizeObserver(fit).observe(box);
    });
})();
