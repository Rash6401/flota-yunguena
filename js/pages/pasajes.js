/* ============================================
   MÓDULO PÁGINA PASAJES
   Funcionalidad para búsqueda y selección de pasajes
   ============================================ */

/**
 * Inicializar página de pasajes
 */
function initializePasajes() {
    consoleLog('Página Pasajes inicializada', 'log');
    addPasajesEventListeners();
    loadOriginAndDestinationOptions();
}

/**
 * Cargar opciones de origen y destino
 */
function loadOriginAndDestinationOptions() {
    // Este código ya está en el HTML, pero aquí puedes agregar más validaciones
    consoleLog('Opciones de origen y destino cargadas', 'log');
}

/**
 * Buscar pasajes disponibles
 */
function searchTickets() {
    const origin = document.getElementById('origen').value;
    const destination = document.getElementById('destino').value;
    const date = document.getElementById('fecha').value;
    const passengers = document.getElementById('pasajeros').value;

    // Validar que todos los campos estén completos
    if (!origin || !destination || !date || !passengers) {
        showNotification(MESSAGES.error.incompleteForm, 'error');
        return;
    }

    consoleLog(`Buscando pasajes: ${origin} → ${destination} para ${passengers} pasajeros`, 'log');

    // Simular datos de salidas disponibles
    const availableTrips = generateAvailableTrips();
    
    // Mostrar resultados
    displayTicketResults(availableTrips, passengers);
    
    showNotification('Búsqueda completada', 'success');
}

/**
 * Generar viajes disponibles simulados
 * @returns {array} - Array de viajes disponibles
 */
function generateAvailableTrips() {
    return [
        {
            departure: '06:00',
            arrival: '07:30',
            available: 15,
            price: 25.00
        },
        {
            departure: '09:00',
            arrival: '10:30',
            available: 8,
            price: 25.00
        },
        {
            departure: '12:00',
            arrival: '13:30',
            available: 20,
            price: 25.00
        },
        {
            departure: '15:00',
            arrival: '16:30',
            available: 5,
            price: 25.00
        },
        {
            departure: '18:00',
            arrival: '19:30',
            available: 12,
            price: 25.00
        }
    ];
}

/**
 * Mostrar resultados de pasajes
 * @param {array} trips - Viajes disponibles
 * @param {number} passengers - Número de pasajeros
 */
function displayTicketResults(trips, passengers) {
    const tableBody = document.getElementById('tabla-body');
    const resultsContainer = document.getElementById('resultados');

    // Limpiar tabla
    tableBody.innerHTML = '';

    // Llenar tabla con viajes
    trips.forEach((trip, index) => {
        const row = document.createElement('tr');
        const statusColor = trip.available > 10 ? '#27ae60' : '#f39c12';
        const totalPrice = (trip.price * passengers).toFixed(2);

        row.innerHTML = `
            <td>${trip.departure}</td>
            <td>${trip.arrival}</td>
            <td>
                <span style="
                    background-color: ${statusColor};
                    color: white;
                    padding: 5px 10px;
                    border-radius: 5px;
                    font-weight: bold;
                ">
                    ${trip.available}
                </span>
            </td>
            <td>$${trip.price.toFixed(2)}</td>
            <td>
                <button class="btn-primary" onclick="selectTicket(${index}, '${trip.departure}', '${trip.arrival}', ${trip.price}, ${passengers})">
                    Seleccionar
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    // Mostrar contenedor de resultados
    resultsContainer.style.display = 'block';
    scrollToElement('resultados');
}

/**
 * Seleccionar un pasaje
 * @param {number} tripIndex - Índice del viaje
 * @param {string} departure - Hora de salida
 * @param {string} arrival - Hora de llegada
 * @param {number} price - Precio unitario
 * @param {number} passengers - Cantidad de pasajeros
 */
function selectTicket(tripIndex, departure, arrival, price, passengers) {
    const selectedTicket = {
        tripIndex: tripIndex,
        departure: departure,
        arrival: arrival,
        price: price,
        passengers: passengers,
        totalPrice: price * passengers
    };

    // Guardar pasaje seleccionado
    saveToStorage('selectedTicket', selectedTicket);
    
    // Navegar a reserva
    navigateToPage('reserva');
    
    showNotification(`Pasaje seleccionado: ${departure} - ${arrival}`, 'success');
    consoleLog(`Pasaje seleccionado: Salida ${departure}, Llegada ${arrival}`, 'log');
}

/**
 * Obtener pasaje seleccionado
 * @returns {object|null} - Pasaje seleccionado
 */
function getSelectedTicket() {
    return getFromStorage('selectedTicket') || null;
}

/**
 * Agregar event listeners específicos de la página
 */
function addPasajesEventListeners() {
    const searchButton = document.querySelector('[onclick="searchTickets()"]');
    if (searchButton) {
        searchButton.addEventListener('click', searchTickets);
    }
}

/**
 * Filtrar viajes por hora
 * @param {string} time - Hora a filtrar (ej: "09:00")
 * @param {array} trips - Array de viajes
 * @returns {array} - Viajes filtrados
 */
function filterTripsByTime(time, trips) {
    return trips.filter(trip => trip.departure === time);
}

/**
 * Obtener el viaje más barato
 * @param {array} trips - Array de viajes
 * @returns {object} - Viaje más barato
 */
function getCheapestTrip(trips) {
    return trips.reduce((cheapest, trip) => 
        trip.price < cheapest.price ? trip : cheapest
    );
}

/**
 * Obtener el viaje con más disponibilidad
 * @param {array} trips - Array de viajes
 * @returns {object} - Viaje con más asientos
 */
function getMostAvailableTrip(trips) {
    return trips.reduce((most, trip) => 
        trip.available > most.available ? trip : most
    );
}

// Ejecutar cuando la página es visible
document.addEventListener('pageChanged', function(e) {
    if (e.detail.page === 'pasajes') {
        consoleLog('Página de pasajes cargada', 'log');
    }
});
