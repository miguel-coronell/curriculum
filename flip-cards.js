/* Tarjetas de proyectos que se voltean: frente = resumen, dorso = descripción y detalles.
   Escritorio: al pasar el mouse. Celular/táctil: al tocar la tarjeta. */
(function () {
    document.querySelectorAll('.project-card').forEach(card => {
        const q = s => card.querySelector(s);
        const link = q('.btn-project-link');
        if (!link) return;
        const name = q('.project-name').textContent, tag = q('.project-tag').textContent;
        const desc = q('.project-description').textContent;
        const icon = q('.app-huge-icon').className.replace('app-huge-icon', '').trim();
        const chips = q('.project-tech-tags').outerHTML;
        const url = link.href.replace(/^https?:\/\//, '').replace(/\/$/, '');
        const feats = (card.dataset.features || '').split('|').filter(Boolean);

        const bar = '<div class="win-bar"><span class="win-dots"><i></i><i></i><i></i></span><span class="win-url"></span></div>';
        const inner = document.createElement('div');
        inner.className = 'flip-inner';
        inner.innerHTML =
            '<div class="flip-face flip-front">' + bar +
              '<div class="flip-visual"><i class="' + icon + ' flip-icon"></i></div>' +
              '<div class="flip-body"><h3 class="flip-name"></h3><p class="flip-tag"></p>' + chips +
              '<span class="flip-hint"><i class="fas fa-rotate"></i><span class="hint-hover">Pasá el mouse para ver más</span><span class="hint-touch">Tocá para ver más</span></span></div>' +
            '</div>' +
            '<div class="flip-face flip-back">' + bar +
              '<div class="flip-body"><h3 class="flip-name"></h3><p class="flip-desc"></p><ul class="flip-list"></ul>' +
              '<a class="flip-cta" target="_blank" rel="noopener noreferrer">Abrir App <i class="fas fa-arrow-up-right-from-square"></i></a></div>' +
            '</div>';
        inner.querySelectorAll('.flip-name').forEach(n => n.textContent = name);
        inner.querySelector('.flip-tag').textContent = tag;
        inner.querySelector('.flip-desc').textContent = desc;
        inner.querySelectorAll('.win-url').forEach(n => n.textContent = url);
        const ul = inner.querySelector('.flip-list');
        feats.forEach(f => { const li = document.createElement('li'); li.innerHTML = '<i class="fas fa-check"></i><span></span>'; li.lastChild.textContent = f; ul.appendChild(li); });
        inner.querySelector('.flip-cta').href = link.href;

        card.appendChild(inner);
        card.classList.add('flip-ready');
        card.tabIndex = 0;

        if (matchMedia('(hover: none)').matches) {
            card.addEventListener('click', e => { if (!e.target.closest('a')) card.classList.toggle('flipped'); });
        }
        card.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === card) card.classList.toggle('flipped'); });
    });
})();
