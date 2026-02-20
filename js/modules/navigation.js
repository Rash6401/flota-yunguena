/* ============================================
   MÓDULO DE NAVEGACIÓN
   Sistema de navegación entre páginas/pestañas
   ============================================ */

/**
 * Inicializar el sistema de navegación
 * Se ejecuta cuando se carga el DOM
 */
function initializeNavigation() {
    // Obtener todos los botones de navegación
    const navButtons = document.querySelectorAll('.nav-btn');
    
    // Agregar event listener a cada botón
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            navigateToPage(tabName);
        });
    });

    // Navegar a la página inicial por defecto
    navigateToPage('inicio');
    
    consoleLog('Sistema de navegación inicializado', 'log');
}

/**
 * Navegar a una página específica
 * @param {string} pageName - Nombre de la página (inicio, rutas, pasajes, etc)
 */
function navigateToPage(pageName) {
    // Validar que la página exista
    const page = document.getElementById(pageName);
    if (!page) {
        consoleLog(`Página '${pageName}' no encontrada`, 'warn');
        return;
    }

    // Ocultar todas las secciones de contenido
    const allPages = document.querySelectorAll('.tab-content');
    allPages.forEach(section => {
        section.classList.remove('active');
    });

    // Desactivar todos los botones de navegación
    const allButtons = document.querySelectorAll('.nav-btn');
    allButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostrar la página seleccionada
    page.classList.add('active');

    // Activar el botón correspondiente
    const activeButton = document.querySelector(`[data-tab="${pageName}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }

    // Actualizar el estado global
    APP_STATE.currentPage = pageName;

    // Desplazar al inicio de la página
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Log de navegación
    consoleLog(`Navegando a página: ${pageName}`, 'log');

    // Disparar evento personalizado
    const event = new CustomEvent('pageChanged', { detail: { page: pageName } });
    document.dispatchEvent(event);
}

/**
 * Obtener la página actual
 * @returns {string} - Nombre de la página actual
 */
function getCurrentPage() {
    return APP_STATE.currentPage;
}

/**
 * Ir a la página anterior
 */
function goToPreviousPage() {
    // Implementar lógica de página anterior si es necesario
    window.history.back();
}

/**
 * Ir a la página siguiente
 */
function goToNextPage() {
    // Implementar lógica de página siguiente si es necesario
    window.history.forward();
}

/**
 * Validar si una página existe
 * @param {string} pageName - Nombre de la página
 * @returns {boolean} - True si existe
 */
function pageExists(pageName) {
    return document.getElementById(pageName) !== null;
}

/**
 * Obtener lista de páginas disponibles
 * @returns {array} - Array de nombres de páginas
 */
function getAvailablePages() {
    const pages = document.querySelectorAll('.tab-content');
    return Array.from(pages).map(page => page.id);
}
