/* ============================================
   APP.JS - SCRIPT PRINCIPAL DE INICIALIZACIÓN
   Inicializa todos los módulos y páginas
   ============================================ */

/**
 * Inicializar la aplicación completa
 * Se ejecuta cuando el DOM está completamente cargado
 */
document.addEventListener('DOMContentLoaded', function() {
    consoleLog('=== INICIANDO APLICACIÓN ===', 'log');
    
    // Inicializar módulos globales
    initializeModules();
    
    // Inicializar páginas
    initializePages();
    
    // Mostrar información de la app
    displayAppInfo();
    
    consoleLog('=== APLICACIÓN INICIALIZADA EXITOSAMENTE ===', 'log');
});

/**
 * Inicializar módulos globales
 */
function initializeModules() {
    consoleLog('Inicializando módulos globales...', 'log');
    
    // Inicializar navegación
    initializeNavigation();
    
    // Agregar estilos dinámicos (animaciones)
    addDynamicStyles();
    
    consoleLog('Módulos globales inicializados', 'log');
}

/**
 * Inicializar todas las páginas
 */
function initializePages() {
    consoleLog('Inicializando páginas...', 'log');
    
    // Inicializar cada página
    initializeInicio();
    initializeRutas();
    initializePasajes();
    initializeReserva();
    initializeHorarios();
    
    consoleLog('Páginas inicializadas', 'log');
}

/**
 * Agregar estilos dinámicos que no pueden ir en CSS
 */
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateX(20px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }

        @keyframes pulse {
            0% {
                opacity: 1;
            }
            50% {
                opacity: 0.7;
            }
            100% {
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Mostrar información de la aplicación en consola
 */
function displayAppInfo() {
    console.log('%c🚌 Flota Yungueña - Sistema de Reservas Online 🚌', 
        'color: #ff6b35; font-size: 16px; font-weight: bold;');
    
    console.log('%cEmpresa:', 'font-weight: bold; color: #004e89;');
    console.log(`Nombre: ${APP_CONFIG.company.name}`);
    console.log(`Teléfono: ${APP_CONFIG.company.phone}`);
    console.log(`Email: ${APP_CONFIG.company.email}`);
    console.log(`Dirección: ${APP_CONFIG.company.address}`);
    
    console.log('%cRutas Disponibles:', 'font-weight: bold; color: #004e89;');
    APP_CONFIG.routes.forEach(route => {
        console.log(`- ${route.name}: ${route.origin} → ${route.destination} ($${route.price})`);
    });
    
    console.log('%cHorarios de Operación:', 'font-weight: bold; color: #004e89;');
    console.log(`L-V: ${APP_CONFIG.operatingHours.weekdays}`);
    console.log(`Sábado: ${APP_CONFIG.operatingHours.saturday}`);
    console.log(`Domingo: ${APP_CONFIG.operatingHours.sunday}`);
    
    console.log('%cFunciones Disponibles en Consola:', 'font-weight: bold; color: #004e89;');
    console.log('- getAllReservations(): Obtener todas las reservas');
    console.log('- getLastReservation(): Obtener última reserva');
    console.log('- downloadReservationsAsCSV(): Descargar CSV');
    console.log('- exportDataAsJSON(): Exportar JSON');
    console.log('- navigateToPage(page): Navegar a una página');
}

/**
 * Manejar errores globales
 */
window.addEventListener('error', function(event) {
    consoleLog(`Error: ${event.message}`, 'error');
});

/**
 * Manejar promesas rechazadas sin capturar
 */
window.addEventListener('unhandledrejection', function(event) {
    consoleLog(`Promise rechazada: ${event.reason}`, 'error');
});

/**
 * Detectar cambios en la visibilidad de la página
 */
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        consoleLog('Página oculta', 'log');
    } else {
        consoleLog('Página visible', 'log');
    }
});

/**
 * Limpiar datos al cerrar la pestaña (opcional)
 */
window.addEventListener('beforeunload', function(event) {
    // Aquí puedes guardar datos antes de cerrar la página
    consoleLog('Página siendo cerrada', 'log');
});

/**
 * Función auxiliar para buscar pasajes (conecta las funciones de búsqueda)
 */
function buscarPasajes() {
    searchTickets();
}

/**
 * Función auxiliar para procesar reserva (conecta las funciones)
 */
function procesarReserva(event) {
    processReservation(event);
}

/**
 * Función auxiliar para compartir por WhatsApp
 */
function compartirWhatsApp() {
    shareViaWhatsApp();
}

// Exportar funciones globales útiles
window.FlotaYunguena = {
    // Navegación
    navigateTo: navigateToPage,
    getCurrentPage: getCurrentPage,
    
    // Reservas
    getAllReservations: getAllReservations,
    getLastReservation: getLastReservation,
    cancelReservation: cancelReservation,
    
    // Almacenamiento
    exportCSV: downloadReservationsAsCSV,
    exportJSON: exportDataAsJSON,
    
    // Utilidades
    showNotification: showNotification,
    getRoutes: () => APP_CONFIG.routes,
    getSchedules: () => APP_CONFIG.schedules,
    
    // Estado
    getAppState: () => APP_STATE,
    getConfig: () => APP_CONFIG
};

consoleLog('FlotaYunguena global disponible en ventana', 'log');
