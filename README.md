# 🚌 Flota Yungueña - Sistema Web de Reservas

## Descripción
Página web profesional para una empresa de transporte de pasajeros con sistema completo de reservas online, búsqueda de horarios, rutas disponibles y contacto directo por WhatsApp.

## 📁 Estructura del Proyecto (CRUD Modular)

```
pag web/
├── index.html                  # Página HTML principal
├── styles.css                  # Estilos globales (antiguo, puede eliminarse)
├── script.js                   # Script antiguo (puede eliminarse)
│
├── css/                        # Estilos CSS organizados
│   ├── main.css               # Estilos generales y variables
│   ├── header.css             # Estilos del encabezado y navegación
│   ├── footer.css             # Estilos del pie de página
│   └── pages/                 # Estilos por página
│       ├── inicio.css         # Estilos página inicio (home)
│       ├── rutas.css          # Estilos página rutas
│       ├── pasajes.css        # Estilos página pasajes
│       ├── reserva.css        # Estilos página reserva
│       └── horarios.css       # Estilos página horarios
│
├── js/                        # Scripts JavaScript organizados
│   ├── app.js                 # Inicializador principal
│   ├── utils/                 # Funciones utilitarias
│   │   ├── constants.js       # Constantes y datos globales
│   │   └── helpers.js         # Funciones auxiliares
│   ├── modules/               # Módulos reutilizables
│   │   ├── navigation.js      # Sistema de navegación
│   │   └── storage.js         # Gestión de localStorage (CRUD)
│   └── pages/                 # Lógica de cada página (CRUD)
│       ├── inicio.js          # Lógica página inicio
│       ├── rutas.js           # Lógica página rutas (READ)
│       ├── pasajes.js         # Lógica página pasajes (READ)
│       ├── reserva.js         # Lógica página reserva (CREATE)
│       └── horarios.js        # Lógica página horarios (READ)
│
├── assets/                    # Recursos estáticos
│   ├── images/                # Imágenes del proyecto
│   └── icons/                 # Iconos personalizados
│
└── pages/                     # Carpeta auxiliar para futuras páginas

```

## 🎯 5 Pestañas Principales

### 1. **INICIO** (pages/inicio.js)
- Hero section con bienvenida
- Tarjetas de características (Seguridad, Confort, Atención, Precios)
- Carga dinámica desde constants.js

### 2. **RUTAS DE VIAJE** (pages/rutas.js)
- Mostrar todas las rutas disponibles
- Información: origen, destino, distancia, duración, precio
- Seleccionar ruta para ir a pasajes
- **CRUD: READ** - Solo lectura de rutas

### 3. **PASAJES** (pages/pasajes.js)
- Buscador: origen, destino, fecha, cantidad de pasajeros
- Tabla con horarios disponibles
- Ver disponibilidad en tiempo real
- Seleccionar pasaje para ir a reserva
- **CRUD: READ** - Búsqueda de disponibilidad

### 4. **RESERVA** (pages/reserva.js)
- Formulario completo con validaciones
- Datos personales, detalles del viaje, comentarios
- Guardar reserva en localStorage
- Compartir por WhatsApp
- **CRUD: CREATE, UPDATE** - Crear y actualizar reservas

### 5. **HORARIOS** (pages/horarios.js)
- Horarios de operación (L-V, sábado, domingo)
- Horarios de salida diarios
- Información de atención al cliente
- Estado en vivo (Abierto/Cerrado)
- **CRUD: READ** - Información de horarios

## 🔧 Módulos Principales

### **constants.js** - Datos Globales
```javascript
APP_CONFIG.company      // Información de la empresa
APP_CONFIG.routes       // Rutas disponibles
APP_CONFIG.schedules    // Horarios de salida
APP_CONFIG.features     // Características principales
```

### **helpers.js** - Funciones Auxiliares
- `isValidEmail()` - Validar email
- `isValidPhone()` - Validar teléfono
- `formatDate()` - Formatear fechas
- `showNotification()` - Mostrar notificaciones
- `calculateTotalPrice()` - Calcular precios
- `isMobileDevice()` - Detectar dispositivo móvil

### **navigation.js** - Sistema de Navegación
- `initializeNavigation()` - Inicializar sistema
- `navigateToPage(pageName)` - Cambiar de página
- `getCurrentPage()` - Página actual
- `getAvailablePages()` - Listar páginas disponibles

### **storage.js** - CRUD de Reservas (localStorage)
```javascript
// CREATE
saveReservation(data)     // Guardar nueva reserva

// READ
getAllReservations()      // Obtener todas
getReservationById(id)    // Obtener por ID
getLastReservation()      // Última reserva

// UPDATE
updateReservation(id, data)  // Actualizar

// DELETE
deleteReservation(id)     // Eliminar
clearAllStorage()         // Limpiar todo

// EXPORT
downloadReservationsAsCSV()  // Descargar CSV
exportDataAsJSON()           // Exportar JSON
```

## 🎨 Variables CSS Globales

```css
--primary-color: #ff6b35;      /* Naranja vibrante */
--secondary-color: #004e89;    /* Azul oscuro */
--success-color: #27ae60;      /* Verde */
--danger-color: #e74c3c;       /* Rojo */
--warning-color: #f39c12;      /* Naranja */
```

## 📱 Características Principales

✅ **Sistema de Navegación** - 5 pestañas principales
✅ **Búsqueda de Pasajes** - Buscar por origen, destino, fecha
✅ **Formulario de Reserva** - Con validaciones en tiempo real
✅ **Almacenamiento Local** - localStorage para guardar reservas
✅ **Integración WhatsApp** - Compartir reserva por WhatsApp
✅ **Diseño Responsivo** - Adaptable a cualquier dispositivo
✅ **Modular y Escalable** - Fácil de agregar nuevas funciones
✅ **Comentarios Detallados** - Todo el código está documentado

## 🚀 Cómo Usar

### Abrir la Página
1. Abrir `index.html` en el navegador
2. Las pestañas cargarán automáticamente

### Hacer una Reserva
1. Ir a **RUTAS** y seleccionar una ruta
2. Ir a **PASAJES** y buscar disponibilidad
3. Ir a **RESERVA** y completar el formulario
4. Compartir por WhatsApp

### Ver Reservas (Consola)
```javascript
// En la consola del navegador (F12):
FlotaYunguena.getAllReservations()     // Ver todas
FlotaYunguena.getLastReservation()     // Ver última
FlotaYunguena.exportCSV()              // Descargar CSV
FlotaYunguena.exportJSON()             // Exportar JSON
```

## 📝 Personalización

### Cambiar Información de la Empresa
En `js/utils/constants.js`:
```javascript
APP_CONFIG.company = {
    name: 'Tu Empresa',
    phone: '+57 300 123 4567',
    email: 'contacto@empresa.com',
    whatsapp: '573001234567'
}
```

### Agregar Rutas
En `js/utils/constants.js`:
```javascript
APP_CONFIG.routes.push({
    id: 5,
    name: 'Nueva Ruta',
    origin: 'Origen',
    destination: 'Destino',
    distance: '100 km',
    duration: '2 horas',
    price: 50.00,
    badge: 'Nueva'
});
```

### Cambiar Colores
En `css/main.css`, modificar variables:
```css
:root {
    --primary-color: #tu-color-aqui;
    --secondary-color: #otro-color;
}
```

## 🔒 Seguridad

- Las reservas se guardan en localStorage (dispositivo del usuario)
- Validaciones en cliente con isValidEmail() e isValidPhone()
- Números de teléfono no se transmiten automáticamente
- Enlace de WhatsApp es seguro y directo

## 📊 Estadísticas del Proyecto

- **Total de Archivos**: 21
- **Líneas de Código**: ~2000+
- **Documentación**: Comentarios en cada función
- **Funciones CRUD**: 15+
- **Validaciones**: 5+

## 🎓 Patrón de Diseño

**CRUD Modular con Separación de Responsabilidades:**
- **C**reate - Crear reservas (reserva.js)
- **R**ead - Leer rutas, pasajes, horarios (rutas.js, pasajes.js, horarios.js)
- **U**pdate - Actualizar reservas (reserva.js + storage.js)
- **D**elete - Eliminar reservas (storage.js)

## 📞 Contacto de la Empresa

- 📱 WhatsApp: +1 234 567 8900
- 📧 Email: info@flotayunguena.com
- 📍 Dirección: Calle Principal #123

## 📅 Fecha de Creación

Febrero 19, 2026

---

**¡Tu página web está lista para usar!** 🚀
Personaliza los datos y ¡comienza a recibir reservas!
