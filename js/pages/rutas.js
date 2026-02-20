/* ============================================
   MÓDULO PÁGINA RUTAS
   Funcionalidad para mostrar rutas disponibles
   ============================================ */

/**
 * Inicializar página de rutas
 */
function initializeRutas() {
    consoleLog('Página Rutas inicializada', 'log');
    loadRoutesCards();
    addRutasEventListeners();
}

/**
 * Cargar y mostrar tarjetas de rutas
 */
function loadRoutesCards() {
    const routesContainer = document.querySelector('.routes-grid');
    
    if (!routesContainer) {
        consoleLog('Contenedor de rutas no encontrado', 'warn');
        return;
    }

    // Limpiar contenedor
    routesContainer.innerHTML = '';

    // Agregar cada ruta
    APP_CONFIG.routes.forEach(route => {
        const card = document.createElement('div');
        card.className = 'route-card';
        card.innerHTML = `
            <div class="route-header">
                <h3>${route.name}</h3>
                <span class="badge">${route.badge}</span>
            </div>
            <div class="route-info">
                <p><strong><i class="fas fa-map-marker-alt"></i> Salida:</strong> ${route.origin}</p>
                <p><strong><i class="fas fa-map-pin"></i> Destino:</strong> ${route.destination}</p>
                <p><strong><i class="fas fa-road"></i> Distancia:</strong> ${route.distance}</p>
                <p><strong><i class="fas fa-hourglass-half"></i> Duración:</strong> ${route.duration}</p>
                <p><strong><i class="fas fa-dollar-sign"></i> Tarifa:</strong> $${route.price.toFixed(2)}</p>
            </div>
        `;
        
        // Agregar evento al hacer click en la tarjeta
        card.addEventListener('click', function() {
            selectRoute(route);
        });
        
        routesContainer.appendChild(card);
    });
}

/**
 * Seleccionar una ruta y navegar a pasajes
 * @param {object} route - Datos de la ruta seleccionada
 */
function selectRoute(route) {
    // Guardar ruta seleccionada
    saveToStorage('selectedRoute', route);
    
    // Navegar a la página de pasajes
    navigateToPage('pasajes');
    
    // Mostrar notificación
    showNotification(`Ruta ${route.name} seleccionada`, 'success');
    
    consoleLog(`Ruta seleccionada: ${route.name}`, 'log');
}

/**
 * Obtener ruta seleccionada
 * @returns {object|null} - Ruta seleccionada o null
 */
function getSelectedRoute() {
    return getFromStorage('selectedRoute') || null;
}

/**
 * Agregar event listeners específicos de la página
 */
function addRutasEventListeners() {
    // Los eventos se agregan dinámicamente al crear las tarjetas
}

/**
 * Filtrar rutas por destino
 * @param {string} destination - Destino a filtrar
 * @returns {array} - Rutas filtradas
 */
function filterRoutesByDestination(destination) {
    return APP_CONFIG.routes.filter(route => 
        route.destination.toLowerCase().includes(destination.toLowerCase())
    );
}

/**
 * Filtrar rutas por precio
 * @param {number} maxPrice - Precio máximo
 * @returns {array} - Rutas filtradas
 */
function filterRoutesByPrice(maxPrice) {
    return APP_CONFIG.routes.filter(route => route.price <= maxPrice);
}

/**
 * Obtener ruta por ID
 * @param {number} routeId - ID de la ruta
 * @returns {object|null} - Ruta encontrada o null
 */
function getRouteById(routeId) {
    return APP_CONFIG.routes.find(route => route.id === routeId) || null;
}

/**
 * Obtener información detallada de una ruta
 * @param {number} routeId - ID de la ruta
 * @returns {string} - Información formateada
 */
function getRouteDetails(routeId) {
    const route = getRouteById(routeId);
    if (!route) return null;

    return `
        <strong>${route.name}</strong><br>
        Origen: ${route.origin}<br>
        Destino: ${route.destination}<br>
        Distancia: ${route.distance}<br>
        Duración: ${route.duration}<br>
        Precio: $${route.price.toFixed(2)}
    `;
}

// Ejecutar cuando la página es visible
document.addEventListener('pageChanged', function(e) {
    if (e.detail.page === 'rutas') {
        loadRoutesCards();
    }
});
