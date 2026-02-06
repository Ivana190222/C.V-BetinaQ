// Animaciones en scroll
document.addEventListener('DOMContentLoaded', function() {
    // Observador para animaciones en scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar todas las tarjetas
    document.querySelectorAll('.experience-card, .education-card, .cert-item, .skill-card, .contact-card').forEach(el => {
        observer.observe(el);
    });

    // Animar las barras de progreso cuando se vean
    const progressObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.progress-bar');
                progressBars.forEach(bar => {
                    bar.style.animation = 'animateProgress 1.5s ease forwards';
                });
                progressObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.progress').forEach(el => {
        progressObserver.observe(el);
    });

    // Animación de números de animación
    animateOnScroll();
});

// Función para animar números
function animateOnScroll() {
    const animateElements = document.querySelectorAll('[data-animate]');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const finalValue = parseInt(element.dataset.animate);
                animateCounter(element, 0, finalValue, 1500);
                observer.unobserve(element);
            }
        });
    });

    animateElements.forEach(el => observer.observe(el));
}

function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 50);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 50);
}

// Suavizar desplazamiento a secciones
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Cerrar navbar al hacer click en un enlace
document.querySelectorAll('.navbar-nav a').forEach(link => {
    link.addEventListener('click', () => {
        const navbarToggle = document.querySelector('.navbar-toggler');
        if (navbarToggle && window.getComputedStyle(navbarToggle).display !== 'none') {
            navbarToggle.click();
        }
    });
});

// Efectos hover mejorados
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Manejo del formulario de contacto - Envío por WhatsApp
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    
    // Validar campos
    if (nombre === '' || telefono === '' || mensaje === '') {
        showErrorMessage('Por favor completa todos los campos');
        return;
    }
    
    // Crear mensaje para WhatsApp
    const mensajeWhatsApp = `Hola Betina, he completado el formulario de contacto:\n\nNombre: ${nombre}\nTeléfono: ${telefono}\n\nMensaje:\n${mensaje}`;
    
    // Mostrar éxito
    showSuccessMessage();
    document.getElementById('contactForm').reset();
    
    // Abrir WhatsApp después de un pequeño delay
    setTimeout(() => {
        const urlWhatsApp = `https://wa.me/543465596952?text=${encodeURIComponent(mensajeWhatsApp)}`;
        window.open(urlWhatsApp, '_blank');
    }, 500);
});


function showSuccessMessage() {
    const form = document.getElementById('contactForm');
    const successDiv = document.createElement('div');
    successDiv.className = 'alert alert-success alert-dismissible fade show';
    successDiv.innerHTML = `
        <strong>¡Éxito!</strong> Tu mensaje ha sido enviado correctamente. Me pondré en contacto pronto.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    form.parentNode.insertBefore(successDiv, form);
    
    // Remover el mensaje después de 5 segundos
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

function showErrorMessage(message) {
    const form = document.getElementById('contactForm');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'alert alert-danger alert-dismissible fade show';
    errorDiv.innerHTML = `
        <strong>Error:</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    form.parentNode.insertBefore(errorDiv, form);
    
    // Remover el mensaje después de 5 segundos
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// Cambiar navbar en scroll
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Añadir sombra al hacer scroll
    if (scrollTop > 10) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Contador de años de experiencia
document.addEventListener('DOMContentLoaded', function() {
    const experienciaInicio = 2013;
    const annoActual = new Date().getFullYear();
    const anosExperiencia = annoActual - experienciaInicio;
    
    // Actualizar años de experiencia si hay un elemento para ello
    const expElement = document.querySelector('[data-experience-years]');
    if (expElement) {
        expElement.textContent = anosExperiencia;
    }
});

// Efecto ripple en botones (click)
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Mostrar botón "Ir arriba"
window.addEventListener('scroll', function() {
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    if (window.pageYOffset > 300) {
        if (!scrollToTopBtn) {
            const btn = document.createElement('button');
            btn.id = 'scrollToTopBtn';
            btn.className = 'btn btn-primary btn-scroll-top';
            btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
            btn.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                border-radius: 50%;
                width: 50px;
                height: 50px;
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                cursor: pointer;
                animation: slideInUp 0.3s ease;
            `;
            
            btn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
            
            document.body.appendChild(btn);
        }
    } else {
        const btn = document.getElementById('scrollToTopBtn');
        if (btn) btn.remove();
    }
});

// Cargar datos dinámicamente (opcional)
function loadDynamicContent() {
    // Aquí puedes cargar datos desde una API o servidor
    console.log('Contenido dinámico listo');
}

// Inicializar Bootstrap tooltips
document.addEventListener('DOMContentLoaded', function() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Efecto de tipeo en el título
function typewriterEffect(element, text, speed = 50) {
    let index = 0;
    element.innerHTML = '';
    
    function type() {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Pausa para que la página cargue completamente
window.addEventListener('load', function() {
    loadDynamicContent();
});
