/* Efectos de aparición al hacer scroll (cada sección entra con su propio movimiento). */
(function () {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const mobile = matchMedia('(max-width: 820px)');
    const items = [];

    function add(sel, effect, base) {
        document.querySelectorAll(sel).forEach(el => {
            if (mobile.matches && el.classList.contains('stack-item')) return;   // las apiladas ya tienen su efecto
            const sibs = Array.from(el.parentElement.children).filter(c => c.matches(sel));
            const i = sibs.indexOf(el);
            el.classList.add('rv', 'rv-' + effect);
            el.style.setProperty('--d', ((base || 0) + (i % 4) * 0.1).toFixed(2) + 's');
            items.push(el);
        });
    }

    // Portada (entra al terminar el preloader)
    add('.hero-content > *', 'up', 0.15);
    add('.hero-visual', 'zoom', 1.0);
    // Secciones
    add('.section-header-group', 'up');
    add('.section-intro-text', 'up', .1);
    add('.exp-card-wrapper', 'left');
    add('.edu-card', 'up');
    add('.skill-category-card', 'zoom');
    add('.soft-skill-tag', 'zoom');
    add('.service-card', 'zoom');
    add('.project-card', 'up');
    add('.faq-item', 'left');
    add('.contact-info-column', 'left');
    add('.contact-form-column', 'right');
    add('.footer-column', 'up');

    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const el = e.target; io.unobserve(el);
            el.classList.add('in');
            const wait = (parseFloat(el.style.getPropertyValue('--d')) + 1.1) * 1000;
            setTimeout(() => { el.classList.remove('rv', 'in', 'rv-up', 'rv-left', 'rv-right', 'rv-zoom'); el.style.removeProperty('--d'); }, wait);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    const start = () => setTimeout(() => items.forEach(el => io.observe(el)), 700);
    document.readyState === 'complete' ? start() : addEventListener('load', start);
})();
