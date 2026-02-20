/* ============================================
   MÓDULO PÁGINA INICIO
   Funcionalidad y datos de la página de inicio
   ============================================ */

/**
 * Inicializar página de inicio
 */
function initializeInicio() {
    consoleLog('Página Inicio inicializada', 'log');
    
    // Cargar características desde las constantes
    loadFeaturesCards();
    
    // Agregar event listeners específicos de esta página
    addInicioEventListeners();
}

/**
 * Cargar tarjetas de características
 */
function loadFeaturesCards() {
    const featuresContainer = document.querySelector('.features-grid');
    
    if (!featuresContainer) {
        consoleLog('Contenedor de características no encontrado', 'warn');
        return;
    }

    // Limpiar contenedor
    featuresContainer.innerHTML = '';

    // Agregar cada característica
    APP_CONFIG.features.forEach(feature => {
        const card = document.createElement('div');
        card.className = 'feature-card';
        card.innerHTML = `
            <i class="fas ${feature.icon}"></i>
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
        `;
        featuresContainer.appendChild(card);
    });
}

/**
 * Agregar event listeners específicos de la página
 */
function addInicioEventListeners() {
    // Agregar animación de scroll a botones de navegación
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            // La navegación se maneja en navigation.js
        });
    });
}

/**
 * Animar elementos al hacer scroll
 */
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.5s ease-in';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.feature-card');
    cards.forEach(card => observer.observe(card));
}

// Ejecutar cuando la página es visible
document.addEventListener('pageChanged', function(e) {
    if (e.detail.page === 'inicio') {
        animateOnScroll();
    }
});
