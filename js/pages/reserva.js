/* ============================================
   MÓDULO PÁGINA RESERVA
   Funcionalidad para crear y gestionar reservas
   ============================================ */

/**
 * Inicializar página de reserva
 */
function initializeReserva() {
    consoleLog('Página Reserva inicializada', 'log');
    addReservaEventListeners();
}

/**
 * Procesar formulario de reserva
 * @param {event} event - Evento del formulario
 */
function processReservation(event) {
    event.preventDefault();

    // Obtener valores del formulario
    const reservationData = {
        // Información personal
        nombre: document.getElementById('nombre').value.trim(),
        apellido: document.getElementById('apellido').value.trim(),
        email: document.getElementById('email').value.trim(),
        telefono: document.getElementById('telefono').value.trim(),
        documento: document.getElementById('documento').value.trim(),
        
        // Detalles del viaje
        origen: document.getElementById('res-origen').value,
        destino: document.getElementById('res-destino').value,
        fecha: document.getElementById('res-fecha').value,
        hora: document.getElementById('res-hora').value,
        pasajeros: document.getElementById('res-pasajeros').value,
        
        // Información adicional
        comentarios: document.getElementById('comentarios').value.trim(),
        terminos: document.getElementById('terminos').checked
    };

    // Validar datos
    if (!validateReservationForm(reservationData)) {
        return;
    }

    // Guardar reserva
    const reservationId = saveReservation(reservationData);

    // Mostrar confirmación
    showReservationConfirmation();
    
    // Limpiar formulario
    document.querySelector('.reservation-form').reset();
    
    showNotification(MESSAGES.success.reservation, 'success');
    consoleLog(`Reserva procesada con ID: ${reservationId}`, 'log');
}

/**
 * Validar datos del formulario de reserva
 * @param {object} data - Datos a validar
 * @returns {boolean} - True si es válido
 */
function validateReservationForm(data) {
    // Validar campos obligatorios
    if (!data.nombre || !data.apellido || !data.email || !data.telefono || 
        !data.documento || !data.origen || !data.destino || !data.fecha || !data.hora) {
        showNotification(MESSAGES.error.incompleteForm, 'error');
        return false;
    }

    // Validar email
    if (!isValidEmail(data.email)) {
        showNotification(MESSAGES.error.invalidEmail, 'error');
        return false;
    }

    // Validar teléfono
    if (!isValidPhone(data.telefono)) {
        showNotification(MESSAGES.error.invalidPhone, 'error');
        return false;
    }

    // Validar términos
    if (!data.terminos) {
        showNotification(MESSAGES.error.termsNotAccepted, 'error');
        return false;
    }

    return true;
}

/**
 * Mostrar mensaje de confirmación de reserva
 */
function showReservationConfirmation() {
    const form = document.querySelector('.reservation-form');
    const confirmation = document.getElementById('confirmacion-reserva');

    if (form && confirmation) {
        form.style.display = 'none';
        confirmation.style.display = 'block';
        scrollToElement('confirmacion-reserva');
    }
}

/**
 * Compartir reserva por WhatsApp
 */
function shareViaWhatsApp() {
    const reservation = getLastReservation();

    if (!reservation) {
        showNotification('No hay reserva para compartir', 'warning');
        return;
    }

    // Construir mensaje
    const message = `
🚌 *RESERVA CONFIRMADA - FLOTA YUNGUEÑA* 🚌

📋 *Datos del Pasajero:*
Nombre: ${reservation.nombre} ${reservation.apellido}
Documento: ${reservation.documento}
Teléfono: ${reservation.telefono}

🗺️ *Detalles del Viaje:*
Origen: ${reservation.origen}
Destino: ${reservation.destino}
Fecha: ${reservation.fecha}
Hora: ${reservation.hora}
Pasajeros: ${reservation.pasajeros}

${reservation.comentarios ? `💬 Comentarios: ${reservation.comentarios}` : ''}

Estamos listos para tu viaje. ¡Gracias por confiar en nosotros!
    `.trim();

    // Codificar mensaje
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${APP_CONFIG.company.whatsapp}?text=${encodedMessage}`;

    // Abrir WhatsApp
    window.open(whatsappUrl, '_blank');
    
    consoleLog('Abriendo WhatsApp con mensaje de reserva', 'log');
}

/**
 * Obtener resumen de la reserva
 * @returns {string} - HTML con resumen
 */
function getReservationSummary() {
    const reservation = getLastReservation();

    if (!reservation) {
        return '<p>No hay información de reserva disponible</p>';
    }

    return `
        <div class="reservation-summary">
            <h4>Resumen de tu Reserva</h4>
            <p><strong>Nombre:</strong> ${reservation.nombre} ${reservation.apellido}</p>
            <p><strong>Email:</strong> ${reservation.email}</p>
            <p><strong>Teléfono:</strong> ${reservation.telefono}</p>
            <p><strong>Ruta:</strong> ${reservation.origen} → ${reservation.destino}</p>
            <p><strong>Fecha:</strong> ${reservation.fecha}</p>
            <p><strong>Hora:</strong> ${reservation.hora}</p>
            <p><strong>Pasajeros:</strong> ${reservation.pasajeros}</p>
        </div>
    `;
}

/**
 * Cancelar reserva
 * @param {string} reservationId - ID de la reserva a cancelar
 */
function cancelReservation(reservationId) {
    if (confirm('¿Estás seguro de que deseas cancelar esta reserva?')) {
        if (deleteReservation(reservationId)) {
            showNotification('Reserva cancelada exitosamente', 'success');
            consoleLog(`Reserva cancelada: ${reservationId}`, 'log');
            return true;
        }
    }
    return false;
}

/**
 * Agregar event listeners específicos de la página
 */
function addReservaEventListeners() {
    const form = document.querySelector('.reservation-form');
    if (form) {
        form.addEventListener('submit', processReservation);
    }

    // Validación en tiempo real de email
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value && !isValidEmail(this.value)) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '#27ae60';
            }
        });
    }

    // Validación en tiempo real de teléfono
    const phoneInput = document.getElementById('telefono');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            if (this.value && !isValidPhone(this.value)) {
                this.style.borderColor = '#f39c12';
            } else {
                this.style.borderColor = '#27ae60';
            }
        });
    }
}

// Ejecutar cuando la página es visible
document.addEventListener('pageChanged', function(e) {
    if (e.detail.page === 'reserva') {
        // Restablecer vista si se vuelve a la página
        const form = document.querySelector('.reservation-form');
        const confirmation = document.getElementById('confirmacion-reserva');
        if (form) form.style.display = 'block';
        if (confirmation) confirmation.style.display = 'none';
    }
});
