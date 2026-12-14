/**
 * ARGENLIQUID CV ENGINE - PARTE 0
 * Preloader y Botón "Volver Arriba"
 */

// 1. PRELOADER: se oculta una vez que la página terminó de cargar
const initPreloader = () => {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    const status = document.getElementById('plStatus');

    // Mensajes que acompañan el "viaje" del camión (tema logístico)
    const msgs = ['Recibiendo mercancía…', 'Verificando stock…', 'Cargando el camión…', 'En ruta…'];
    let i = 0;
    const ticker = setInterval(() => { i = Math.min(i + 1, msgs.length - 1); if (status) status.textContent = msgs[i]; }, 450);

    const hidePreloader = () => {
        clearInterval(ticker);
        if (status) status.textContent = '¡Listo para despachar!';
        preloader.classList.add('pl-done');
        setTimeout(() => {
            preloader.classList.add('preloader-hidden');
            document.body.classList.add('is-loaded');
            setTimeout(() => preloader.remove(), 700);
        }, 280);
    };

    // Primera visita: animación completa. Visitas siguientes (ej. al volver desde un servicio): más corta.
    let seen = false;
    try { seen = sessionStorage.getItem('cvSeen') === '1'; sessionStorage.setItem('cvSeen', '1'); } catch (e) {}
    const minDelay = new Promise(resolve => setTimeout(resolve, seen ? 500 : 1500));
    const pageLoaded = new Promise(resolve => {
        if (document.readyState === 'complete') resolve();
        else window.addEventListener('load', resolve);
    });

    Promise.all([minDelay, pageLoaded]).then(hidePreloader);
};

// 2. BOTÓN "VOLVER ARRIBA": funciona con JS en vez de anclas (el header es fixed
// y las anclas hacia elementos con position:fixed no siempre desplazan el scroll)
const initScrollTop = () => {
    const btn = document.getElementById('scrollTopBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
};

initPreloader();
initScrollTop();


const initAnimations = () => {
    // 1. CONFIGURACIÓN DEL OBSERVER
    // Definimos qué tan visible debe estar el elemento (20%) para activarse
    const observerOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    // 2. LÓGICA DE APARICIÓN SUAVE (FADE-UP)
    // Aplicamos esto a tarjetas de experiencia, educación y secciones
    const appearanceObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Una vez animado, dejamos de observarlo para ahorrar recursos
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Seleccionamos todos los elementos con data-aos (que definimos en el HTML)
    const elementsToAnimate = document.querySelectorAll('[data-aos], .exp-card-wrapper, .edu-card');
    elementsToAnimate.forEach(el => appearanceObserver.observe(el));


    // 3. LÓGICA DE LAS BARRAS DE HABILIDADES (SKILL BARS)
    // Queremos que las barras se "llenen" solo cuando el usuario las vea
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const barFill = entry.target.querySelector('.skill-bar-fill');
                if (barFill) {
                    // Extraemos el valor del estilo inline que pusimos en el HTML
                    const targetWidth = barFill.style.width;
                    // Resetemos a 0 y luego aplicamos para disparar la transición CSS
                    barFill.style.width = '0';
                    setTimeout(() => {
                        barFill.style.width = targetWidth;
                    }, 100);
                }
                // Dejamos de observar la categoría una vez animada
                skillObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const skillCategories = document.querySelectorAll('.skill-category-card');
    skillCategories.forEach(cat => skillObserver.observe(cat));


    // 4. EFECTO DE PARALLAX SUTIL EN EL HERO
    // El "Super Hover" ya está en CSS, pero esto añade un movimiento extra con el mouse
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual && window.innerWidth > 1024) {
        window.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
            const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
            heroVisual.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    }
};

// Ejecutamos la función de inicialización
initAnimations();

console.log("✨ Animaciones dinámicas e Intersection Observer activos.");

/**
 * ARGENLIQUID CV ENGINE - PARTE 3
 * Lógica de Impresión y Exportación PDF
 */

const initPrintEngine = () => {
    const btnPrint = document.getElementById('btnPrint');
    const printArea = document.getElementById('print-content-dynamic');

    // 1. FUNCIÓN DE PREPARACIÓN DE DOCUMENTO
    // Clonamos el contenido relevante para que el PDF sea una versión limpia
    const preparePrintDocument = () => {
        if (!printArea) return;

        // Limpiamos el área por si hubo impresiones previas
        printArea.innerHTML = '';

        // Clonamos secciones clave: Perfil, Experiencia, Educación y Skills
        const sectionsToClone = [
            { id: 'perfil', title: 'RESUMEN PROFESIONAL' },
            { id: 'experiencia', title: 'EXPERIENCIA LABORAL' },
            { id: 'educacion', title: 'FORMACIÓN ACADÉMICA' },
            { id: 'habilidades', title: 'COMPETENCIAS TÉCNICAS' }
        ];

        sectionsToClone.forEach(section => {
            const original = document.getElementById(section.id);
            if (original) {
                const clone = original.cloneNode(true);
                
                // Eliminamos elementos que no queremos en el papel (botones, indicadores)
                const junk = clone.querySelectorAll('.hero-cta-group, .scroll-indicator, .section-subtitle, button');
                junk.forEach(el => el.remove());

                // Añadimos un título formal para el PDF
                const printTitle = document.createElement('h2');
                printTitle.className = 'print-section-title';
                printTitle.innerText = section.title;
                
                printArea.appendChild(printTitle);
                printArea.appendChild(clone);
            }
        });
    };

    // 2. DISPARADOR DE IMPRESIÓN
    const handlePrint = () => {
        // Feedback visual antes de abrir el diálogo
        const originalText = btnPrint.innerHTML;
        btnPrint.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        
        // Preparamos el DOM oculto de impresión
        preparePrintDocument();

        // Pequeño delay para asegurar que el navegador renderice el clon
        setTimeout(() => {
            window.print();
            btnPrint.innerHTML = originalText;
        }, 500);
    };

    // 3. EVENT LISTENERS
    // Los botones de descarga (header, sidebar y footer) ahora son enlaces
    // directos a Google Drive (target="_blank"), así que solo el ícono de
    // impresión dispara el diálogo de impresión / PDF del navegador.
    if (btnPrint) btnPrint.addEventListener('click', handlePrint);

    // 4. TRUCO DE ATAJO DE TECLADO (Ctrl + P / Cmd + P)
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
            e.preventDefault();
            handlePrint();
        }
    });
};

// Inicializamos el motor de impresión
initPrintEngine();

console.log("📑 Motor de impresión A4 configurado y listo.");

/**
 * ARGENLIQUID CV ENGINE - PARTE 4
 * Validación de Formulario y Feedback de Usuario (Modales)
 */

const initContactForm = () => {
    const form = document.getElementById('cvContactForm');
    const modalSuccess = document.getElementById('modalSuccess');
    const btnCloseModal = document.getElementById('btnCloseModal');
    const btnSubmit = form ? form.querySelector('.btn-submit-form') : null;

    if (!form) return;

    // 1. FUNCIÓN DE VALIDACIÓN (Regex para Email)
    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    // 2. MANEJO DEL ENVÍO (SUBMIT)
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Extraemos valores
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Validación básica previa
        if (!isValidEmail(data.email)) {
            alert("Por favor, ingresa un correo electrónico válido."); // Fallback rápido
            return;
        }

        // ESTADO: ENVIANDO (Visual Feedback)
        const originalBtnHTML = btnSubmit.innerHTML;
        btnSubmit.disabled = true;
        btnSubmit.innerHTML = '<span>Enviando...</span> <i class="fas fa-circle-notch fa-spin"></i>';

        // SIMULACIÓN DE ENVÍO (Simulamos un delay de red de 1.5s)
        // Aquí podrías integrar servicios como EmailJS o Formspree
        setTimeout(() => {
            // ÉXITO: Mostramos Modal
            showModal(modalSuccess);
            
            // Reset del formulario y el botón
            form.reset();
            btnSubmit.disabled = false;
            btnSubmit.innerHTML = originalBtnHTML;
            
            console.log("📨 Datos capturados:", data);
        }, 1500);
    });

    // 3. LÓGICA DE MODALES
    const showModal = (modal) => {
        modal.classList.add('active');
        document.body.classList.add('no-scroll'); // Bloqueamos scroll de fondo
    };

    const hideModal = (modal) => {
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    // Cerrar modal al hacer clic en el botón o fuera del contenido
    if (btnCloseModal) {
        btnCloseModal.addEventListener('click', () => hideModal(modalSuccess));
    }

    modalSuccess.addEventListener('click', (e) => {
        if (e.target === modalSuccess) hideModal(modalSuccess);
    });

    // 4. INTERACTIVIDAD DE INPUTS (Focus Effects)
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('field-focus');
        });
        input.addEventListener('blur', () => {
            if (input.value === "") {
                input.parentElement.classList.remove('field-focus');
            }
        });
    });
};

// Inicializamos el motor de contacto
initContactForm();

console.log("✉️ Sistema de contacto y validación operativo.");

/**
 * ARGENLIQUID CV ENGINE - PARTE 5 (FINAL)
 * Optimización de Rendimiento, Gestión de Errores y Cierre
 */

const finalizeProject = () => {
    
    // 1. OPTIMIZACIÓN DE EVENTOS (DEBOUNCING)
    // Evita que funciones pesadas se ejecuten cientos de veces por segundo
    function debounce(func, wait = 20) {
        let timeout;
        return function() {
            const context = this, args = arguments;
            const later = function() {
                timeout = null;
                func.apply(context, args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Aplicamos debounce al scroll para que el navegador respire
    const optimizedScroll = debounce(() => {
        // Actualizamos el estado del header solo cuando es necesario
        if (window.scrollY > 100) {
            document.body.classList.add('is-scrolling');
        } else {
            document.body.classList.remove('is-scrolling');
        }
    }, 50);

    window.addEventListener('scroll', optimizedScroll);

    // 2. DETECCIÓN DE ERRORES DE IMAGEN (FALLBACK)
    // Si la foto de perfil no carga, ponemos un placeholder elegante
    const profileImg = document.getElementById('profileImg');
    if (profileImg) {
        profileImg.addEventListener('error', () => {
            profileImg.src = 'https://ui-avatars.com/api/?name=Miguel+Carrasquilla&background=0056b3&color=fff&size=400';
            console.warn("⚠️ Imagen de perfil no encontrada. Cargando avatar de respaldo.");
        });
    }

    // 3. ACTUALIZACIÓN AUTOMÁTICA DEL AÑO EN FOOTER
    const footerYear = document.getElementById('footerYear');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    // 4. BIENVENIDA EN CONSOLA (Professional Branding)
    const consoleStyle = `
        background: linear-gradient(135deg, #0056b3 0%, #00a8ff 100%);
        color: white;
        padding: 10px 20px;
        border-radius: 5px;
        font-weight: bold;
        font-size: 14px;
    `;
    console.log("%c🚀 CV Logística - Miguel Carrasquilla inicializado.", consoleStyle);
    console.log("Capa de interactividad y PDF A4 operando al 100%.");

};

// Lanzamos la optimización final
finalizeProject();


// LÓGICA DE APERTURA Y CIERRE DEL MENÚ
const hamburger = document.getElementById('hamburger');
const mobileSidebar = document.getElementById('mobileSidebar');
const menuOverlay = document.getElementById('menuOverlay');
const closeSidebar = document.getElementById('closeSidebar');

function toggleSidebar() {
    mobileSidebar.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
}

if (hamburger) hamburger.addEventListener('click', toggleSidebar);
if (menuOverlay) menuOverlay.addEventListener('click', toggleSidebar);
if (closeSidebar) closeSidebar.addEventListener('click', toggleSidebar);

// Cerrar al hacer clic en un link
document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', toggleSidebar);
});


document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        item.classList.toggle('active');
    });

});







      
   // 2. LÓGICA PARA LA PASARELA DE PROYECTOS (Opcional)
    // Aunque el CSS maneja el scroll, este código ayuda a que el 
    // "scroll-snap" sea más suave en navegadores antiguos.
    const slider = document.querySelector('.projects-grid');
    let isDown = false;
    let startX;
    let scrollLeft;

    if (slider) {
        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.classList.add('active');
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });
        slider.addEventListener('mouseleave', () => {
            isDown = false;
        });
        slider.addEventListener('mouseup', () => {
            isDown = false;
        });
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2; // Velocidad de desplazamiento
            slider.scrollLeft = scrollLeft - walk;
        });
    }


    // 3. NAVEGACIÓN DE LA PASARELA DE PROYECTOS (Flechas Prev/Next para escritorio)
    const btnPrevProject = document.getElementById('btnPrevProject');
    const btnNextProject = document.getElementById('btnNextProject');

    if (slider && btnPrevProject && btnNextProject) {
        const scrollByCard = (direction) => {
            const card = slider.querySelector('.project-card');
            const gap = 25;
            const cardWidth = card ? card.getBoundingClientRect().width + gap : 300;
            slider.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
        };
        btnPrevProject.addEventListener('click', () => scrollByCard(-1));
        btnNextProject.addEventListener('click', () => scrollByCard(1));
    }