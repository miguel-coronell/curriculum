// Contacto: motivos rápidos, validación en línea, envío real por WhatsApp o correo y botón de copiar
(function () {
    const WA = '5492613863563', MAIL = 'miguelcarrasquillac@gmail.com';
    const form = document.getElementById('cvContactForm');
    if (!form) return;
    const $ = id => document.getElementById(id);
    const note = $('formNote'), msg = $('message'), subject = $('subject');
    const noteDefault = note ? note.innerHTML : '';

    // Motivos rápidos -> rellenan el asunto
    const chips = document.querySelectorAll('.topic-chip');
    chips.forEach(c => c.addEventListener('click', () => {
        const on = c.classList.contains('active');
        chips.forEach(x => x.classList.remove('active'));
        if (on) { subject.value = ''; return; }
        c.classList.add('active'); subject.value = c.dataset.topic;
        subject.parentElement.classList.add('field-focus');
        msg.focus({ preventScroll: true });
    }));
    subject.addEventListener('input', () => chips.forEach(x => x.classList.toggle('active', x.dataset.topic === subject.value)));

    // Botones "Consultar" de Servicios: llevan al formulario con el asunto ya escrito
    document.querySelectorAll('.svc-quote').forEach(a => a.addEventListener('click', () => {
        subject.value = a.dataset.subject || '';
        chips.forEach(x => x.classList.remove('active'));
        const c = document.querySelector('.topic-chip[data-topic^="Consultoría"]'); if (c) c.classList.add('active');
        setTimeout(() => msg.focus({ preventScroll: true }), 700);
    }));

    // Llegada desde una página de servicio (?servicio=...): asunto prellenado
    const fromSvc = new URLSearchParams(location.search).get('servicio');
    if (fromSvc) {
        subject.value = 'Consulta: ' + fromSvc;
        const c = document.querySelector('.topic-chip[data-topic^="Consultoría"]'); if (c) c.classList.add('active');
    }

    // Contador de caracteres
    const now = $('charNow');
    msg.addEventListener('input', () => { now.textContent = msg.value.length; });

    // Validación en línea (sin alert)
    const setErr = (name, text) => {
        const el = form.querySelector('.field-error[data-for="' + name + '"]');
        const input = $(name);
        if (el) el.textContent = text || '';
        if (input) input.classList.toggle('has-error', !!text);
    };
    const validate = () => {
        let ok = true;
        const v = n => $(n).value.trim();
        setErr('name', v('name') ? '' : 'Escribe tu nombre para saber quién eres.'); if (!v('name')) ok = false;
        setErr('message', v('message') ? '' : 'Cuéntame brevemente qué necesitas.'); if (!v('message')) ok = false;
        const badMail = v('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'));
        setErr('email', badMail ? 'Revisa el formato del correo.' : ''); if (badMail) ok = false;
        if (!ok) { const first = form.querySelector('.has-error'); if (first) first.focus(); }
        return ok;
    };
    ['name', 'email', 'message'].forEach(n => $(n).addEventListener('input', () => setErr(n, '')));

    form.addEventListener('submit', e => {
        e.preventDefault();
        if (!validate()) return;
        const channel = (e.submitter && e.submitter.dataset.channel) || 'wa';
        const d = Object.fromEntries(new FormData(form).entries());
        const subj = (d.subject || '').trim() || 'Contacto desde tu CV web';
        if (channel === 'mail') {
            const body = d.message.trim() + '\n\n— ' + d.name.trim() + (d.email ? ' (' + d.email.trim() + ')' : '');
            location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
        } else {
            const text = 'Hola Miguel, soy ' + d.name.trim() + '.\n*' + subj + '*\n\n' + d.message.trim() + (d.email ? '\n\nMi correo: ' + d.email.trim() : '');
            window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
        }
        note.classList.add('ok');
        note.innerHTML = '<i class="fas fa-circle-check"></i> ' + (channel === 'mail' ? 'Se abrió tu correo con el mensaje listo. Solo presiona enviar.' : 'Se abrió WhatsApp con el mensaje listo. Solo presiona enviar.');
        setTimeout(() => { note.classList.remove('ok'); note.innerHTML = noteDefault; }, 9000);
    });

    // Copiar correo
    document.querySelectorAll('.copy-btn').forEach(b => b.addEventListener('click', async ev => {
        ev.preventDefault(); ev.stopPropagation();
        const label = b.querySelector('span');
        try { await navigator.clipboard.writeText(b.dataset.copy); label.textContent = '¡Copiado!'; b.classList.add('done'); }
        catch (_) { label.textContent = 'Copia manual'; }
        setTimeout(() => { label.textContent = 'Copiar'; b.classList.remove('done'); }, 1800);
    }));
})();
