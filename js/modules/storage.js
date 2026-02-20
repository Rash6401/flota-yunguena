/* ============================================
   MÓDULO DE ALMACENAMIENTO
   Sistema de localStorage para guardar datos
   ============================================ */

/**
 * Guardar datos en localStorage
 * @param {string} key - Clave de almacenamiento
 * @param {any} data - Datos a guardar
 */
function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        consoleLog(`Datos guardados en localStorage: ${key}`, 'log');
        return true;
    } catch (error) {
        consoleLog(`Error al guardar en localStorage: ${error}`, 'error');
        return false;
    }
}

/**
 * Obtener datos de localStorage
 * @param {string} key - Clave de almacenamiento
 * @returns {any|null} - Datos recuperados o null
 */
function getFromStorage(key) {
    try {
        const data = localStorage.getItem(key);
        if (data) {
            consoleLog(`Datos obtenidos de localStorage: ${key}`, 'log');
            return JSON.parse(data);
        }
        return null;
    } catch (error) {
        consoleLog(`Error al obtener de localStorage: ${error}`, 'error');
        return null;
    }
}

/**
 * Eliminar datos de localStorage
 * @param {string} key - Clave de almacenamiento
 */
function removeFromStorage(key) {
    try {
        localStorage.removeItem(key);
        consoleLog(`Datos eliminados de localStorage: ${key}`, 'log');
        return true;
    } catch (error) {
        consoleLog(`Error al eliminar de localStorage: ${error}`, 'error');
        return false;
    }
}

/**
 * Limpiar todo el localStorage
 */
function clearAllStorage() {
    try {
        localStorage.clear();
        consoleLog('localStorage completamente limpiado', 'log');
        return true;
    } catch (error) {
        consoleLog(`Error al limpiar localStorage: ${error}`, 'error');
        return false;
    }
}

/**
 * Guardar una nueva reserva
 * @param {object} reservationData - Datos de la reserva
 * @returns {string} - ID de la reserva
 */
function saveReservation(reservationData) {
    const reservationId = generateUniqueId();
    
    const reservation = {
        id: reservationId,
        ...reservationData,
        createdAt: new Date().toISOString()
    };

    // Obtener reservas existentes
    let reservations = getFromStorage('reservations') || [];
    
    // Agregar nueva reserva
    reservations.push(reservation);
    
    // Guardar en localStorage
    saveToStorage('reservations', reservations);
    
    // Guardar también la última reserva
    saveToStorage('lastReservation', reservation);
    
    consoleLog(`Reserva guardada con ID: ${reservationId}`, 'log');
    
    return reservationId;
}

/**
 * Obtener todas las reservas
 * @returns {array} - Array de reservas
 */
function getAllReservations() {
    return getFromStorage('reservations') || [];
}

/**
 * Obtener una reserva específica
 * @param {string} reservationId - ID de la reserva
 * @returns {object|null} - Datos de la reserva o null
 */
function getReservationById(reservationId) {
    const reservations = getAllReservations();
    return reservations.find(res => res.id === reservationId) || null;
}

/**
 * Actualizar una reserva
 * @param {string} reservationId - ID de la reserva
 * @param {object} updatedData - Datos a actualizar
 */
function updateReservation(reservationId, updatedData) {
    let reservations = getAllReservations();
    
    const index = reservations.findIndex(res => res.id === reservationId);
    if (index !== -1) {
        reservations[index] = {
            ...reservations[index],
            ...updatedData,
            updatedAt: new Date().toISOString()
        };
        saveToStorage('reservations', reservations);
        consoleLog(`Reserva actualizada: ${reservationId}`, 'log');
        return true;
    }
    return false;
}

/**
 * Eliminar una reserva
 * @param {string} reservationId - ID de la reserva
 */
function deleteReservation(reservationId) {
    let reservations = getAllReservations();
    
    const newReservations = reservations.filter(res => res.id !== reservationId);
    
    if (newReservations.length < reservations.length) {
        saveToStorage('reservations', newReservations);
        consoleLog(`Reserva eliminada: ${reservationId}`, 'log');
        return true;
    }
    return false;
}

/**
 * Obtener la última reserva
 * @returns {object|null} - Última reserva o null
 */
function getLastReservation() {
    return getFromStorage('lastReservation') || null;
}

/**
 * Descargar reservas en formato CSV
 */
function downloadReservationsAsCSV() {
    const reservations = getAllReservations();
    
    if (reservations.length === 0) {
        showNotification('No hay reservas para descargar', 'warning');
        return;
    }

    // Headers para CSV
    const headers = ['ID', 'Nombre', 'Apellido', 'Email', 'Teléfono', 'Documento', 
                     'Origen', 'Destino', 'Fecha', 'Hora', 'Pasajeros', 'Fecha Creación'];

    // Crear contenido CSV
    let csvContent = headers.join(',') + '\n';
    
    reservations.forEach(reservation => {
        const row = [
            reservation.id,
            reservation.nombre || '',
            reservation.apellido || '',
            reservation.email || '',
            reservation.telefono || '',
            reservation.documento || '',
            reservation.origen || '',
            reservation.destino || '',
            reservation.fecha || '',
            reservation.hora || '',
            reservation.pasajeros || '',
            reservation.createdAt || ''
        ].map(field => `"${field}"`).join(',');
        
        csvContent += row + '\n';
    });

    // Crear y descargar archivo
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `reservas_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('Reservas descargadas exitosamente', 'success');
}

/**
 * Exportar datos en JSON
 */
function exportDataAsJSON() {
    const data = {
        reservations: getAllReservations(),
        exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `flota-data-${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('Datos exportados exitosamente', 'success');
}
