# 🎓 Ejemplos Prácticos - Flota Yungueña

## 📌 Ejemplo 1: Personalizar Rutas

### **Situación:** Quieres agregar una nueva ruta a la empresa

**Archivo:** `js/utils/constants.js`

**Código original:**
```javascript
APP_CONFIG.routes = [
    // ... 4 rutas existentes ...
]
```

**Código nuevo:**
```javascript
APP_CONFIG.routes = [
    // ... 4 rutas existentes ...
    
    // NUEVA RUTA
    {
        id: 5,
        name: 'Ruta Airport',
        origin: 'Centro de la Ciudad',
        destination: 'Aeropuerto Internacional',
        distance: '25 km',
        duration: '45 minutos',
        price: 15.00,
        badge: 'Rápida'
    }
]
```

**Resultado:** La nueva ruta aparecerá automáticamente en la página de RUTAS

---

## 📌 Ejemplo 2: Cambiar Información de Empresa

### **Situación:** Tienes una nueva empresa y quieres actualizar todos los datos

**Archivo:** `js/utils/constants.js`

```javascript
// ANTES
APP_CONFIG.company = {
    name: 'Flota Yungueña',
    phone: '+1 234 567 8900',
    email: 'info@flotayunguena.com',
    address: 'Calle Principal #123',
    whatsapp: '1234567890'
}

// DESPUÉS
APP_CONFIG.company = {
    name: 'Transportes Express',
    phone: '+57 300 123 4567',
    email: 'contacto@express.com',
    address: 'Cra. 5 #12-34, Bogotá',
    whatsapp: '573001234567'  // SIN + ni guiones
}
```

**Cambios afectados:**
- ✅ Header (logo y título)
- ✅ Footer (contacto)
- ✅ Página de Horarios (contacto)
- ✅ Enlace de WhatsApp en reservas

---

## 📌 Ejemplo 3: Cambiar Horarios de Operación

### **Situación:** Tu empresa cambia los horarios (ej: ahora abre a las 7 AM)

**Archivo:** `js/utils/constants.js`

```javascript
// ANTES
APP_CONFIG.operatingHours = {
    weekdays: '06:00 AM - 10:00 PM',
    saturday: '06:00 AM - 11:00 PM',
    sunday: '07:00 AM - 10:00 PM'
}

// DESPUÉS
APP_CONFIG.operatingHours = {
    weekdays: '07:00 AM - 11:00 PM',      // Abre 1 hora más tarde
    saturday: '07:00 AM - 12:00 AM',      // Y cierra más tarde
    sunday: '08:00 AM - 10:00 PM'
}
```

**Impacto:** Se actualiza en la página de Horarios

---

## 📌 Ejemplo 4: Acceder a Reservas en Consola

### **Situación:** Quieres verificar que una reserva se guardó correctamente

**Pasos:**
1. Presiona **F12** en tu navegador
2. Ve a la pestaña **Console**
3. Copia y pega este código:

```javascript
// Ver todas las reservas guardadas
const reservas = FlotaYunguena.getAllReservations();
console.table(reservas);

// Ver solo la última reserva
const ultimaReserva = FlotaYunguena.getLastReservation();
console.log(ultimaReserva);

// Contar cuántas reservas hay
console.log(`Total de reservas: ${reservas.length}`);

// Ver detalles de una reserva específica
if (reservas.length > 0) {
    console.log('Primera reserva:', reservas[0]);
}
```

**Resultado:** Verás toda la información de las reservas en formato de tabla

---

## 📌 Ejemplo 5: Descargar Reportes

### **Situación:** Quieres exportar todas las reservas para análisis

**En Consola (F12):**

```javascript
// Opción 1: Descargar como CSV (Abre en Excel)
FlotaYunguena.exportCSV();

// Opción 2: Exportar como JSON (Para programadores)
FlotaYunguena.exportJSON();
```

**Archivos que se descargan:**
- `reservas_YYYY-MM-DD.csv` - Hoja de cálculo
- `flota-data-YYYY-MM-DD.json` - Datos estructurados

---

## 📌 Ejemplo 6: Navegar por Código

### **Situación:** Quieres cambiar los horarios de salida disponibles

**Archivo:** `js/utils/constants.js`

**Código original:**
```javascript
APP_CONFIG.schedules = [
    '06:00',    // Primera salida a las 6 AM
    '09:00',    // Segunda a las 9 AM
    '12:00',    // Y así sucesivamente...
    '15:00',
    '18:00'
]
```

**Código modificado:**
```javascript
APP_CONFIG.schedules = [
    '05:00',    // Más temprano
    '07:30',    // Nuevas horas
    '10:00',
    '13:00',
    '16:00',
    '19:00',
    '21:30'     // Más salidas
]
```

**Impacto:** Al buscar pasajes, verás los nuevos horarios

---

## 📌 Ejemplo 7: Crear Función Personalizada

### **Situación:** Quieres aplicar descuento a grupos de 5+ pasajeros

**Archivo:** Agregar en `js/utils/helpers.js`

```javascript
/**
 * Calcular precio con descuento por grupo
 * @param {number} basePrice - Precio base
 * @param {number} quantity - Cantidad de pasajeros
 * @returns {number} - Precio con descuento
 */
function calculateGroupPrice(basePrice, quantity) {
    const DISCOUNT_THRESHOLD = 5;  // A partir de 5 pasajeros
    const DISCOUNT_PERCENT = 0.10;  // 10% de descuento
    
    let totalPrice = basePrice * quantity;
    
    if (quantity >= DISCOUNT_THRESHOLD) {
        const discount = totalPrice * DISCOUNT_PERCENT;
        totalPrice -= discount;
        console.log(`Descuento de grupo aplicado: -$${discount.toFixed(2)}`);
    }
    
    return totalPrice;
}
```

**Uso:**
```javascript
// En la consola:
const precioFinal = calculateGroupPrice(25.00, 6);
console.log(`Precio final para 6 pasajeros: $${precioFinal.toFixed(2)}`);
// Resultado: Precio final para 6 pasajeros: $135.00 (con 10% desc)
```

---

## 📌 Ejemplo 8: Validación Personalizada

### **Situación:** Quieres validar que el teléfono sea de un país específico

**Archivo:** `js/utils/helpers.js`

```javascript
/**
 * Validar teléfono de Colombia
 * @param {string} phone - Teléfono a validar
 * @returns {boolean} - True si es válido
 */
function isValidColombianPhone(phone) {
    // Formato: +57 300 123 4567 o 3001234567
    const regex = /^(\+57|0057)?[1-9]\d{9}$/;
    return regex.test(phone.replace(/[^0-9]/g, ''));
}

// Uso:
console.log(isValidColombianPhone('3001234567'));      // true
console.log(isValidColombianPhone('+573001234567'));   // true
console.log(isValidColombianPhone('1234567890'));      // false
```

---

## 📌 Ejemplo 9: Agregar Características

### **Situación:** Quieres agregar una nueva característica en la página de INICIO

**Archivo:** `js/utils/constants.js`

**Código original:**
```javascript
APP_CONFIG.features = [
    {
        icon: 'fa-shield-alt',
        title: 'Seguridad',
        description: 'Viajes seguros con conductores certificados'
    },
    // ... más características ...
]
```

**Código nuevo:**
```javascript
APP_CONFIG.features = [
    {
        icon: 'fa-shield-alt',
        title: 'Seguridad',
        description: 'Viajes seguros con conductores certificados'
    },
    {
        icon: 'fa-wifi',
        title: 'WiFi Gratis',
        description: 'Conexión a internet en todos nuestros buses'
    },
    // ... más características ...
]
```

**Resultado:** Aparecerá una nueva tarjeta en INICIO

---

## 📌 Ejemplo 10: Depuración

### **Situación:** Quieres ver qué está pasando en la navegación

**Archivo:** `js/modules/navigation.js` ya tiene logs

**Para activar más logs, en la Consola (F12):**

```javascript
// Ver página actual
console.log('Página actual:', APP_STATE.currentPage);

// Ver todas las páginas disponibles
console.log('Páginas disponibles:', FlotaYunguena.getAppState());

// Ver configuración completa
console.log('Configuración:', FlotaYunguena.getConfig());

// Ver rutas
console.log('Rutas:', FlotaYunguena.getRoutes());

// Ver horarios
console.log('Horarios:', FlotaYunguena.getSchedules());
```

---

## 🔗 Relación Entre Ejemplos

```
Ejemplo 1 (Rutas)
      ↓
  Ejemplo 7 (Descuentos)
      ↓
  Ejemplo 4 (Ver en consola)
      ↓
  Ejemplo 5 (Exportar datos)

Ejemplo 2 (Info empresa)
      ↓
  Ejemplo 3 (Horarios)
      ↓
  Ejemplo 10 (Depurar)

Ejemplo 6 (Horarios de salida)
      ↓
  Ejemplo 9 (Características)
      ↓
  Ejemplo 8 (Validaciones)
```

---

## 📚 Recursos Adicionales

### **Documentación:**
- `README.md` - Documentación completa
- `GUIA_RAPIDA.md` - Guía para principiantes
- `FLUJO_Y_CRUD.md` - Flujo de la aplicación

### **Archivos Clave:**
- `js/utils/constants.js` - Todos los datos modificables
- `js/utils/helpers.js` - Funciones reutilizables
- `css/main.css` - Colores y variables

### **Consejos:**
1. Siempre guarda un backup antes de cambios grandes
2. Usa la consola (F12) para probar código
3. Lee los comentarios en los archivos JS
4. Las validaciones están en `helpers.js`

---

## ✅ Checklist: ¿Qué Aprendiste?

- [ ] Cómo agregar una nueva ruta
- [ ] Cómo cambiar la información de la empresa
- [ ] Cómo modificar horarios
- [ ] Cómo acceder a reservas guardadas
- [ ] Cómo descargar reportes
- [ ] Cómo crear funciones nuevas
- [ ] Cómo validar datos
- [ ] Cómo agregar características
- [ ] Cómo depurar problemas
- [ ] Dónde encontrar los datos principales

---

**¿Necesitas ayuda?**  
Revisa los comentarios en los archivos `.js` - ¡todos están documentados!

Creado: Febrero 19, 2026  
Empresa: Flota Yungueña
