/* Recorrido de un pedido: stepper interactivo de 5 etapas. */
(function () {
    const root = document.getElementById('journey');
    if (!root) return;

    const STEPS = [
        { title: 'Recepción de mercancía',
          lead: 'Todo empieza en el muelle: lo que entra mal, sale mal.',
          todo: ['Verifico la mercancía contra la orden y la documentación del proveedor.',
                 'Cuento y reviso el estado físico antes de aceptar.',
                 'Registro el ingreso en el sistema el mismo día.'],
          risk: 'Ingresos con cantidades o referencias equivocadas que después se arrastran por todo el inventario.',
          tools: ['Oracle Inventory', 'Excel', 'Control documental'] },
        { title: 'Codificación y almacenamiento',
          lead: 'Un producto bien codificado y bien ubicado se encuentra en segundos.',
          todo: ['Asigno código y ubicación a cada ítem.',
                 'Acomodo de forma estratégica, pensando en los tiempos de despacho.',
                 'Opero montacargas y cargadores hidráulicos de forma segura.'],
          risk: 'Errores de registro y codificación que generan faltantes aparentes y búsquedas que hacen perder tiempo.',
          tools: ['Oracle Inventory', 'Montacargas', 'Clasificación'] },
        { title: 'Control de stock',
          lead: 'El inventario no se cuida solo: se audita y se concilia.',
          todo: ['Realizo auditorías y conciliaciones periódicas entre físico y sistema.',
                 'Investigo cada diferencia hasta encontrar su causa.',
                 'Sigo indicadores logísticos para detectar desvíos a tiempo.'],
          risk: 'Diferencias de stock que se descubren tarde, cuando ya afectaron un despacho o un cliente.',
          tools: ['Auditorías', 'KPIs logísticos', 'Conciliaciones'] },
        { title: 'Preparación y despacho',
          lead: 'Cumplir lo prometido, en la fecha prometida.',
          todo: ['Preparo cada pedido según la programación de entregas.',
                 'Verifico producto y cantidad antes de que salga.',
                 'Gestioné entre 120 y 400 despachos mensuales.'],
          risk: 'Entregas incompletas, equivocadas o fuera de fecha por falta de verificación al salir.',
          tools: ['Programación de entregas', 'Despachos', 'Verificación'] },
        { title: 'Trazabilidad y seguimiento',
          lead: 'Poder responder siempre: ¿dónde está y qué pasó con esto?',
          todo: ['Mantengo el seguimiento documental de cada movimiento.',
                 'Coordino la operación entre varios puntos de la región.',
                 'Con los controles internos, reduje incidencias de registro y codificación.'],
          risk: 'Pedidos sin historial: cuando hay un reclamo nadie puede reconstruir qué ocurrió.',
          tools: ['Seguimiento documental', 'Coordinación regional', 'Liderazgo de equipos'] }
    ];

    const nodes = Array.from(root.querySelectorAll('.journey-node'));
    const panel = document.getElementById('journeyPanel');
    const fill = document.getElementById('journeyFill');
    const prev = document.getElementById('jpPrev'), next = document.getElementById('jpNext'), cta = document.getElementById('jpCta');
    const $ = id => document.getElementById(id);
    let cur = 0;

    function render(i, animate) {
        cur = Math.max(0, Math.min(STEPS.length - 1, i));
        const s = STEPS[cur];
        $('jpStep').textContent = 'Etapa ' + (cur + 1) + ' de ' + STEPS.length;
        $('jpTitle').textContent = s.title;
        $('jpLead').textContent = s.lead;
        $('jpRisk').textContent = s.risk;
        $('jpDo').innerHTML = s.todo.map(t => '<li>' + t + '</li>').join('');
        $('jpTools').innerHTML = s.tools.map(t => '<span>' + t + '</span>').join('');
        nodes.forEach((n, k) => {
            n.classList.toggle('active', k === cur);
            n.classList.toggle('done', k < cur);
            n.setAttribute('aria-selected', k === cur ? 'true' : 'false');
            n.tabIndex = k === cur ? 0 : -1;
        });
        fill.style.width = (cur / (STEPS.length - 1) * 100) + '%';
        prev.disabled = cur === 0;
        const last = cur === STEPS.length - 1;
        next.hidden = last;
        cta.hidden = !last;
        if (animate) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }
    }

    nodes.forEach((n, k) => n.addEventListener('click', () => render(k, true)));
    prev.addEventListener('click', () => render(cur - 1, true));
    next.addEventListener('click', () => render(cur + 1, true));
    root.querySelector('.journey-track').addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { render(cur + 1, true); nodes[cur].focus(); e.preventDefault(); }
        if (e.key === 'ArrowLeft') { render(cur - 1, true); nodes[cur].focus(); e.preventDefault(); }
    });
    render(0, false);
})();
