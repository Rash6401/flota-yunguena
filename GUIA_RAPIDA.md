# ⚡ Guía Rápida - Flota Yungueña

## 🚀 Inicio Rápido

### 1️⃣ **Abrir la Página Web**
```
1. Abre explorer
2. Navega a: e:\flota yungueña\pag web
3. Haz doble clic en: index.html
4. ¡Listo! La página se abrirá en tu navegador
```

---

## 📋 Las 5 Pestañas Principales

```
HEADER STICKY
┌─────────────────────────────────────────────────────┐
│ 🚌 Flota Yungueña  [🏠 INICIO] [🗺️ RUTAS] [🎫 PASAJES] [📋 RESERVA] [⏰ HORARIOS] │
└─────────────────────────────────────────────────────┘
```

### **1. 🏠 INICIO** (Home Page)
- **Qué ves:** Bienvenida + 4 tarjetas de características
- **Características:** Seguridad, Confort, Atención, Precios
- **Qué puedes hacer:** Navegar a otras páginas

---

### **2. 🗺️ RUTAS DE VIAJE**
- **Qué ves:** 4 tarjetas con todas las rutas disponibles
- **Datos por ruta:**
  - Nombre de ruta
  - Origen → Destino
  - Distancia y duración
  - Precio por pasajero
  - Badge (Rápida, Popular, etc)

**💡 TIP:** Haz clic en una tarjeta de ruta para ir directamente a PASAJES

---

### **3. 🎫 PASAJES**
- **Qué ves:** Formulario de búsqueda + Tabla de resultados
- **Campos de búsqueda:**
  - Origen
  - Destino
  - Fecha de salida
  - Cantidad de pasajeros
- **Resultados:** Tabla con horarios disponibles y botón "Seleccionar"

**📍 Flujo:** Busca → Ve disponibilidad → Selecciona hora → Va a Reserva

---

### **4. 📋 RESERVA**
- **Qué ves:** Formulario grande con 3 secciones

**Sección 1: INFORMACIÓN PERSONAL**
- Nombre y Apellido
- Email (con validación)
- Teléfono/WhatsApp (con validación)
- Número de Documento

**Sección 2: DETALLES DEL VIAJE**
- Origen y Destino
- Fecha y Hora
- Cantidad de Pasajeros

**Sección 3: INFORMACIÓN ADICIONAL**
- Comentarios especiales
- Aceptar términos (obligatorio)

**Botones:** 
- ✓ Confirmar Reserva
- 🔄 Limpiar Formulario

**✅ Después de enviar:**
- Mensaje de éxito
- Botón para compartir por WhatsApp

---

### **5. ⏰ HORARIOS**
- **Qué ves:** 4 tarjetas con información de horarios

**Tarjeta 1: Terminal Principal**
- Ubicación: Calle Principal #123
- L-V: 06:00 AM - 10:00 PM
- Sábado: 06:00 AM - 11:00 PM
- Domingo: 07:00 AM - 10:00 PM

**Tarjeta 2: Atención al Cliente**
- Teléfono, Email, WhatsApp
- Disponible 24/7

**Tarjeta 3: Salidas Diarias**
- Mañana: 06:00, 09:00, 11:30
- Tarde: 14:00, 16:30, 18:00
- Noche: 20:00, 21:30, 23:00

**Tarjeta 4: Información Importante**
- Llegada con 30 min anticipación
- Cancelaciones hasta 24h antes
- Equipaje: 30 kg incluido

---

## 💾 ¿Dónde se guardan las reservas?

### **En tu Navegador (localStorage)**
```
Las reservas se guardan automáticamente en el navegador
No necesitas servidor ni base de datos
```

### **Para ver tus reservas, abre Consola (F12):**

```javascript
// Ver todas las reservas
FlotaYunguena.getAllReservations()

// Ver la última reserva
FlotaYunguena.getLastReservation()

// Descargar como CSV
FlotaYunguena.exportCSV()

// Exportar como JSON
FlotaYunguena.exportJSON()
```

---

## ✏️ Cómo Personalizar

### **1. Cambiar nombre de empresa**
Archivo: `js/utils/constants.js`
```javascript
APP_CONFIG.company.name = 'Mi Empresa'
```

### **2. Cambiar número de WhatsApp**
Archivo: `js/utils/constants.js`
```javascript
APP_CONFIG.company.whatsapp = 'TU_NUMERO_AQUI'
```

### **3. Agregar nueva ruta**
Archivo: `js/utils/constants.js`
```javascript
APP_CONFIG.routes.push({
    id: 5,
    name: 'Nueva Ruta',
    origin: 'Ciudad A',
    destination: 'Ciudad B',
    distance: '100 km',
    duration: '2 horas',
    price: 50.00,
    badge: 'Nueva'
});
```

### **4. Cambiar colores**
Archivo: `css/main.css`
```css
:root {
    --primary-color: #ff6b35;      /* Naranja - Cámbialo aquí */
    --secondary-color: #004e89;    /* Azul - O aquí */
}
```

### **5. Cambiar horarios**
Archivo: `js/utils/constants.js`
```javascript
APP_CONFIG.operatingHours = {
    weekdays: '06:00 AM - 10:00 PM',
    saturday: '06:00 AM - 11:00 PM',
    sunday: '07:00 AM - 10:00 PM'
}
```

---

## 🔍 Validaciones Automáticas

### **Email** ✉️
- Debe contener @
- Ejemplo válido: `juan@ejemplo.com`

### **Teléfono** 📱
- Formato: +código-número
- Ejemplo válido: `+1 234 567 8900`

### **Campos Obligatorios** ⚠️
- Nombre, Apellido, Email, Teléfono, Documento
- Origen, Destino, Fecha, Hora

### **Términos** ✅
- Debes aceptar antes de confirmar

---

## 🎨 Estructura de Colores

```
🟠 Naranja (#ff6b35)      - Color principal, botones, acentos
🔵 Azul (#004e89)         - Color secundario, encabezados
🟢 Verde (#27ae60)        - Éxito, confirmaciones
🔴 Rojo (#e74c3c)         - Errores
🟡 Amarillo (#f39c12)     - Advertencias, badges
⚪ Gris claro (#ecf0f1)   - Fondos, divisores
⚫ Gris oscuro (#2c3e50)  - Textos, oscuro
```

---

## 📱 Adaptabilidad

```
ANCHO DE PANTALLA              COMPORTAMIENTO
────────────────────────────────────────────────
> 1200px (Desktop)        → Diseño full ancho
768px - 1200px (Tablet)   → Grid 2-3 columnas
< 768px (Móvil)           → Grid 1 columna
< 480px (Móvil pequeño)   → Comprimido al máximo
```

---

## 🐛 Solucionar Problemas

### **Problema: Las reservas no se guardan**
✅ **Solución:** Asegúrate de aceptar los términos y llenar todos los campos

### **Problema: No se envía por WhatsApp**
✅ **Solución:** Cambia el número en `constants.js`:
```javascript
APP_CONFIG.company.whatsapp = 'TU_NUMERO_COMPLETO'
// Ejemplo: '573001234567'
```

### **Problema: Los estilos no se ven**
✅ **Solución:** Abre el HTML en un editor de texto y verifica que todos los links CSS apunten correctamente

### **Problema: El navegador no carga la página**
✅ **Solución:** 
1. Asegúrate de tener `index.html` en la carpeta principal
2. Abre el archivo HTML (no la carpeta)
3. Espera a que carguen todos los CSS y JS

---

## 📁 Estructura de Carpetas Simplificada

```
pag web/
├── index.html              ← ABRE ESTO
├── css/                    ← Estilos
│   ├── main.css           (Variables, reset)
│   ├── header.css         (Navegación)
│   ├── footer.css         (Pie de página)
│   └── pages/             (Estilos por página)
├── js/                    ← Funcionalidad
│   ├── app.js             (Inicializador)
│   ├── utils/             (Funciones comunes)
│   ├── modules/           (Navegación, almacenamiento)
│   └── pages/             (Lógica de cada página)
└── assets/                ← Imágenes (futuro)
```

---

## 🚀 Checklist de Prueba

- [ ] ¿Puedo abrir `index.html`?
- [ ] ¿Se ve correctamente en móvil?
- [ ] ¿Funciona la navegación entre pestañas?
- [ ] ¿Puedo buscar pasajes?
- [ ] ¿Puedo hacer una reserva?
- [ ] ¿Se guarda la reserva?
- [ ] ¿Puedo ver la reserva en consola?
- [ ] ¿Funciona el botón de WhatsApp?
- [ ] ¿Los colores se ven correctamente?

---

## 📚 Archivos Importantes

| Archivo | Propósito |
|---------|-----------|
| `index.html` | Estructura HTML principal |
| `js/app.js` | Inicializador de la app |
| `js/utils/constants.js` | Datos de la empresa |
| `js/modules/storage.js` | Guardar/obtener reservas |
| `css/main.css` | Variables y estilos globales |
| `README.md` | Documentación completa |

---

## 💡 Tips Útiles

1. **Presiona F12** en el navegador para abrir la consola de desarrollador
2. **Usa `FlotaYunguena.*`** para acceder a funciones en consola
3. **localStorage** está en Aplicación → Storage → Local Storage
4. **Recarga la página** si ves cambios que no se aplican
5. **Limpia caché** (Ctrl+Shift+Supr) si tienes problemas

---

## 📞 Contacto de la Empresa

```
🚌 Flota Yungueña
📱 +1 234 567 8900 (WhatsApp)
📧 info@flotayunguena.com
📍 Calle Principal #123
```

---

**¡Listo! Ya conoces todo lo que necesitas.** 🎉

Para más información, ver `README.md` y `FLUJO_Y_CRUD.md`
