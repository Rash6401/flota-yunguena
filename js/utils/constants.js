/* ============================================
   CONSTANTES Y DATOS GLOBALES
   Información estática de la aplicación
   ============================================ */

// Objeto global para almacenar todas las constantes
const APP_CONFIG = {
    // Información de la empresa
    company: {
        name: 'Flota Yungueña',
        phone: '+1 234 567 8900',
        email: 'info@flotayunguena.com',
        address: 'Calle Principal #123',
        whatsapp: '1234567890' // Número para WhatsApp
    },

    // Rutas disponibles
    routes: [
        {
            id: 1,
            name: 'Ruta Principal',
            origin: 'Centro de la Ciudad',
            destination: 'Valle Hermoso',
            distance: '45 km',
            duration: '1 hora 30 min',
            price: 25.00,
            badge: 'Popular'
        },
        {
            id: 2,
            name: 'Ruta Express',
            origin: 'Terminal Centro',
            destination: 'Montaña Verde',
            distance: '60 km',
            duration: '1 hora 45 min',
            price: 30.00,
            badge: 'Rápida'
        },
        {
            id: 3,
            name: 'Ruta Costera',
            origin: 'Centro de la Ciudad',
            destination: 'Playa del Sur',
            distance: '80 km',
            duration: '2 horas 15 min',
            price: 35.00,
            badge: 'Panorámica'
        },
        {
            id: 4,
            name: 'Ruta Noctural',
            origin: 'Terminal Centro',
            destination: 'Ciudad Lejana',
            distance: '120 km',
            duration: '3 horas',
            price: 45.00,
            badge: 'Especial'
        }
    ],

    // Horarios de salida disponibles
    schedules: [
        '06:00',
        '09:00',
        '12:00',
        '15:00',
        '18:00'
    ],

    // Horarios de atención
    operatingHours: {
        weekdays: '06:00 AM - 10:00 PM',
        saturday: '06:00 AM - 11:00 PM',
        sunday: '07:00 AM - 10:00 PM'
    },

    // Características principales
    features: [
        {
            icon: 'fa-shield-alt',
            title: 'Seguridad',
            description: 'Viajes seguros con conductores certificados'
        },
        {
            icon: 'fa-smile',
            title: 'Confort',
            description: 'Buses modernos y cómodos para tu viaje'
        },
        {
            icon: 'fa-headset',
            title: 'Atención',
            description: 'Servicio al cliente disponible 24/7'
        },
        {
            icon: 'fa-dollar-sign',
            title: 'Precios',
            description: 'Tarifas competitivas y promociones especiales'
        }
    ]
};

// Constantes de mensajes
const MESSAGES = {
    success: {
        reservation: '¡Reserva confirmada exitosamente!',
        search: 'Búsqueda completada'
    },
    error: {
        incompleteForm: 'Por favor, completa todos los campos requeridos.',
        invalidEmail: 'Por favor, ingresa un correo electrónico válido.',
        invalidPhone: 'Por favor, ingresa un teléfono válido.',
        termsNotAccepted: 'Debes aceptar los términos y condiciones para continuar.'
    },
    info: {
        loadingData: 'Cargando datos...'
    }
};

// Estado global de la aplicación
const APP_STATE = {
    currentPage: 'inicio',
    selectedTicket: null,
    userReservations: [],
    isLoading: false
};
