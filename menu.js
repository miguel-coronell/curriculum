/* Resalta la sección actual en el menú (móvil y escritorio). */
(function () {
    const ids = ['perfil','experiencia','educacion','habilidades','servicios','proyectos','faq','contacto'];
    const links = Array.from(document.querySelectorAll('.sidebar-link, .nav-links .nav-item'));
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean);
    function setActive(id) {
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    }
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => io.observe(s));
    setActive('perfil');
})();

/* Al abrir el menú, deja a la vista el link de la sección actual (útil en pantallas bajas). */
(function () {
    const burger = document.getElementById('hamburger');
    if (!burger) return;
    burger.addEventListener('click', () => setTimeout(() => {
        const a = document.querySelector('.sidebar-link.active');
        if (a) a.scrollIntoView({ block: 'nearest' });
    }, 80));
})();
