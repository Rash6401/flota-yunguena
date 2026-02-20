/* ============================================
   FUNCIONES AUXILIARES GLOBALES
   Utilidades comunes para toda la aplicación
   ============================================ */

/**
 * Validar formato de email
 * @param {string} email - Email a validar
 * @returns {boolean} - True si es válido
 */
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Validar formato de teléfono
 * @param {string} phone - Teléfono a validar
 * @returns {boolean} - True si es válido
 */
function isValidPhone(phone) {
    const regex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    return regex.test(phone);
}

/**
 * Formatear fecha en formato legible
 * @param {string} date - Fecha a formatear
 * @returns {string} - Fecha formateada
 */
function formatDate(date) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(date).toLocaleDateString('es-ES', options);
}

/**
 * Mostrar notificación temporal
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de notificación (success, error, warning, info)
 * @param {number} duration - Duración en ms (default 3000)
 */
function showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;

    // Colores según el tipo
    const colors = {
        'success': '#27ae60',
        'error': '#e74c3c',
        'warning': '#f39c12',
        'info': '#3498db'
    };

    notification.style.backgroundColor = colors[type] || colors['info'];
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, duration);
}

/**
 * Calcular precio total
 * @param {number} basePrice - Precio base
 * @param {number} quantity - Cantidad de pasajeros
 * @returns {number} - Precio total
 */
function calculateTotalPrice(basePrice, quantity) {
    return basePrice * quantity;
}

/**
 * Desplazar a un elemento suavemente
 * @param {string} elementId - ID del elemento
 */
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Obtener valor de parámetro en URL
 * @param {string} paramName - Nombre del parámetro
 * @returns {string|null} - Valor del parámetro o null
 */
function getUrlParameter(paramName) {
    const params = new URLSearchParams(window.location.search);
    return params.get(paramName);
}

/**
 * Generar ID único
 * @returns {string} - ID único basado en timestamp
 */
function generateUniqueId() {
    return 'ID-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

/**
 * Copiar texto al portapapeles
 * @param {string} text - Texto a copiar
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('¡Copiado al portapapeles!', 'success');
    });
}

/**
 * Verificar si el dispositivo es móvil
 * @returns {boolean} - True si es móvil
 */
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

/**
 * Registrar en consola con formato
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de log (log, warn, error)
 */
function consoleLog(message, type = 'log') {
    const timestamp = new Date().toLocaleTimeString('es-ES');
    console[type](`[${timestamp}] ${message}`);
}

/**
 * Ocultar todos los elementos con clase especificada
 * @param {string} className - Clase CSS
 */
function hideAllByClass(className) {
    const elements = document.querySelectorAll(`.${className}`);
    elements.forEach(el => el.style.display = 'none');
}

/**
 * Mostrar elemento con clase especificada
 * @param {string} className - Clase CSS
 */
function showByClass(className) {
    const element = document.querySelector(`.${className}`);
    if (element) {
        element.style.display = 'block';
    }
}

/**
 * Animar número en contador
 * @param {HTMLElement} element - Elemento a animar
 * @param {number} finalNumber - Número final
 * @param {number} duration - Duración en ms
 */
function animateNumber(element, finalNumber, duration = 1000) {
    const initialNumber = 0;
    const increment = finalNumber / (duration / 50);
    let currentNumber = initialNumber;

    const interval = setInterval(() => {
        currentNumber += increment;
        if (currentNumber >= finalNumber) {
            element.textContent = finalNumber.toFixed(2);
            clearInterval(interval);
        } else {
            element.textContent = currentNumber.toFixed(2);
        }
    }, 50);
}

/**
 * Agregar clase CSS a elemento
 * @param {string} elementId - ID del elemento
 * @param {string} className - Clase a agregar
 */
function addClass(elementId, className) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.add(className);
    }
}

/**
 * Remover clase CSS de elemento
 * @param {string} elementId - ID del elemento
 * @param {string} className - Clase a remover
 */
function removeClass(elementId, className) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.remove(className);
    }
}
