/* ============================================
   MÓDULO PÁGINA HORARIOS
   Funcionalidad para mostrar horarios de atención
   ============================================ */

/**
 * Inicializar página de horarios
 */
function initializeHorarios() {
    consoleLog('Página Horarios inicializada', 'log');
    loadSchedules();
    addHorariosEventListeners();
}

/**
 * Cargar y mostrar tarjetas de horarios
 */
function loadSchedules() {
    consoleLog('Horarios de operación cargados', 'log');
    // Los horarios ya están en el HTML
}

/**
 * Obtener horarios de operación
 * @returns {object} - Horarios de la empresa
 */
function getOperatingHours() {
    return APP_CONFIG.operatingHours;
}

/**
 * Obtener horarios de salida
 * @returns {array} - Array de horarios disponibles
 */
function getSchedules() {
    return APP_CONFIG.schedules;
}

/**
 * Verificar si la empresa está abierta ahora
 * @returns {boolean} - True si está abierta
 */
function isOpenNow() {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 = domingo, 1 = lunes, etc.
    const currentTime = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');

    // Determinar rango de horario según el día
    let openTime = '06:00';
    let closeTime = '22:00';

    if (dayOfWeek === 0) { // Domingo
        closeTime = '22:00';
    } else if (dayOfWeek === 6) { // Sábado
        closeTime = '23:00';
    }

    return currentTime >= openTime && currentTime < closeTime;
}

/**
 * Obtener estado actual de operación
 * @returns {string} - Estado: "Abierto", "Cerrado" o "Cierra pronto"
 */
function getOperationStatus() {
    if (isOpenNow()) {
        const now = new Date();
        if (now.getHours() >= 21) {
            return 'Cierra pronto';
        }
        return 'Abierto';
    }
    return 'Cerrado';
}

/**
 * Obtener próximo horario de salida
 * @returns {string} - Próximo horario disponible
 */
function getNextDepartureTime() {
    const now = new Date();
    const currentTime = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');

    const schedules = getSchedules();
    const nextSchedule = schedules.find(schedule => schedule > currentTime);

    return nextSchedule || schedules[0]; // Si no hay más hoy, retornar el primero del día
}

/**
 * Calcular tiempo hasta próxima salida
 * @returns {object} - Objeto con horas y minutos restantes
 */
function getTimeUntilNextDeparture() {
    const nextTime = getNextDepartureTime();
    const [nextHours, nextMinutes] = nextTime.split(':').map(Number);
    
    const now = new Date();
    const next = new Date();
    next.setHours(nextHours, nextMinutes, 0);

    // Si la hora ya pasó, es para mañana
    if (next < now) {
        next.setDate(next.getDate() + 1);
    }

    const diff = next - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return { hours, minutes };
}

/**
 * Mostrar información de horarios en consola
 */
function displayScheduleInfo() {
    const status = getOperationStatus();
    const nextDeparture = getNextDepartureTime();
    const timeRemaining = getTimeUntilNextDeparture();

    consoleLog(`Estado: ${status}`, 'log');
    consoleLog(`Próxima salida: ${nextDeparture}`, 'log');
    consoleLog(`Tiempo restante: ${timeRemaining.hours}h ${timeRemaining.minutes}m`, 'log');
}

/**
 * Crear elemento de estado
 * @returns {HTMLElement} - Elemento con el estado actual
 */
function createStatusElement() {
    const status = getOperationStatus();
    const statusElement = document.createElement('div');
    statusElement.className = 'operation-status';
    
    let color = '#27ae60'; // Verde
    if (status === 'Cerrado') color = '#e74c3c'; // Rojo
    if (status === 'Cierra pronto') color = '#f39c12'; // Naranja

    statusElement.innerHTML = `
        <div style="
            background-color: ${color};
            color: white;
            padding: 10px 20px;
            border-radius: 5px;
            text-align: center;
            font-weight: bold;
            margin-bottom: 20px;
        ">
            ${status}
        </div>
    `;

    return statusElement;
}

/**
 * Obtener detalles completos de horarios
 * @returns {string} - HTML con detalles
 */
function getDetailedScheduleInfo() {
    const hours = getOperatingHours();
    
    return `
        <div class="schedule-details">
            <h4>Horarios de Operación</h4>
            <p><strong>Lunes - Viernes:</strong> ${hours.weekdays}</p>
            <p><strong>Sábado:</strong> ${hours.saturday}</p>
            <p><strong>Domingo:</strong> ${hours.sunday}</p>
            
            <h4 style="margin-top: 20px;">Salidas Diarias</h4>
            <p>${getSchedules().join(', ')}</p>
            
            <h4 style="margin-top: 20px;">Próxima Salida</h4>
            <p>Hora: ${getNextDepartureTime()}</p>
            <p>En: ${getTimeUntilNextDeparture().hours}h ${getTimeUntilNextDeparture().minutes}m</p>
        </div>
    `;
}

/**
 * Agregar event listeners específicos de la página
 */
function addHorariosEventListeners() {
    // Actualizar información de horarios cada minuto
    setInterval(() => {
        displayScheduleInfo();
    }, 60000);
}

// Mostrar información de horarios al cargar
displayScheduleInfo();

// Ejecutar cuando la página es visible
document.addEventListener('pageChanged', function(e) {
    if (e.detail.page === 'horarios') {
        displayScheduleInfo();
    }
});
