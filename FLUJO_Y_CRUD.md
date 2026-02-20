# 📊 Flujo de Navegación y CRUD

## 🔄 Flujo de Navegación Entre Páginas

```
                    ┌─────────────┐
                    │   INICIO    │ (READ - Show Features)
                    │ (Home Page) │
                    └──────┬──────┘
                           │
                           ▼
        ┌──────────────────────────────────────────┐
        │   Seleccionar una pestaña de navegación   │
        │  (Rutas, Pasajes, Reserva, Horarios)    │
        └──────────────────────────────────────────┘
                           │
          ┌────────────────┼────────────────┬──────────────┐
          ▼                ▼                ▼              ▼
      ┌────────┐      ┌──────────┐    ┌──────────┐   ┌─────────┐
      │ RUTAS  │      │ PASAJES  │    │ RESERVA  │   │HORARIOS │
      │(READ)  │      │ (READ)   │    │(CREATE)  │   │(READ)   │
      └────────┘      └──────────┘    └──────────┘   └─────────┘
          │                │                │
          │ Seleccionar    │ Seleccionar   │ Llenar Formulario
          │ Ruta           │ Pasaje        │ + Validar
          │                │                │
          └────────────────┼────────────────┘
                           │
                           ▼
        ┌──────────────────────────────────────┐
        │     Guardar en localStorage           │
        │  (UPDATE si es actualización)        │
        └──────────────────────────────────────┘
                           │
                           ▼
        ┌──────────────────────────────────────┐
        │   Mostrar Confirmación de Reserva     │
        │   ✓ Datos guardados exitosamente      │
        └──────────────────────────────────────┘
                           │
                           ▼
        ┌──────────────────────────────────────┐
        │   Opción: Compartir por WhatsApp      │
        │   (Enviar info a empresa)             │
        └──────────────────────────────────────┘
```

---

## 📚 CRUD Operations - Operaciones por Página

### **🏠 INICIO** 
```
┌──────────────────────────────┐
│ READ - Mostrar características │
├──────────────────────────────┤
│ • Cargar features             │
│ • Mostrar tarjetas animadas   │
│ • Navegación disponible       │
└──────────────────────────────┘
```

### **🗺️ RUTAS** 
```
┌──────────────────────────────┐
│ READ - Mostrar rutas          │
├──────────────────────────────┤
│ • GET APP_CONFIG.routes       │
│ • Mostrar tarjetas dinámicas  │
│ • Seleccionar ruta            │
│ • Guardar en storage (ref)    │
└──────────────────────────────┘
```

### **🎫 PASAJES** 
```
┌──────────────────────────────┐
│ READ - Buscar pasajes         │
├──────────────────────────────┤
│ • Formulario búsqueda         │
│ • Generar horarios            │
│ • Mostrar disponibilidad      │
│ • Seleccionar horario         │
│ • Guardar ticket en storage   │
└──────────────────────────────┘
```

### **📋 RESERVA** 
```
┌──────────────────────────────┐
│ CREATE/UPDATE - Gestionar     │
│          reservas             │
├──────────────────────────────┤
│ • Formulario completo         │
│ • Validar datos               │
│ • CREATE: Guardar nueva       │
│ • UPDATE: Modificar existente │
│ • DELETE: Eliminar reserva    │
│ • Generar ID único            │
│ • Guardar en localStorage     │
└──────────────────────────────┘
```

### **⏰ HORARIOS** 
```
┌──────────────────────────────┐
│ READ - Mostrar horarios       │
├──────────────────────────────┤
│ • Mostrar horarios empresa    │
│ • Mostrar salidas diarias     │
│ • Estado actual (abierto)     │
│ • Próxima salida              │
└──────────────────────────────┘
```

---

## 💾 Flujo de almacenamiento (localStorage)

```
┌─────────────────────────────────────────────┐
│         NAVEGACIÓN y SELECCIONES             │
└──────────────────┬──────────────────────────┘
                   │
        ┌──────────┴──────────┐
        ▼                     ▼
   ┌─────────────┐    ┌──────────────┐
   │ selectedRoute   │    │ selectedTicket   │
   │ (Ruta elegida) │    │ (Pasaje elegido) │
   └─────────────┘    └──────────────┘
        │                    │
        │                    │
        └──────────┬─────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │ Formulario Reserva   │
        │ (Datos personales +  │
        │  datos de viaje)     │
        └──────────┬───────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │ saveReservation()    │
        │ (storage.js)         │
        └──────────┬───────────┘
                   │
        ┌──────────▼──────────┐
        │ localStorage:       │
        │ "reservations": []  │
        │ ┌─────────────────┐ │
        │ │ ID: "ID-..."    │ │
        │ │ nombre: "Juan"  │ │
        │ │ email: "..."    │ │
        │ │ fecha: "..."    │ │
        │ │ hora: "09:00"   │ │
        │ │ ... más datos   │ │
        │ └─────────────────┘ │
        └─────────────────────┘
                   │
        ┌──────────▼─────────┐
        │ "lastReservation"  │
        │ (Última guardada)  │
        └────────────────────┘
```

---

## 🔐 CRUD Completo - Funciones Disponibles

### **CREATE** - Crear
```javascript
saveReservation(data)           // Crear nueva reserva
```

### **READ** - Leer
```javascript
getAllReservations()            // Obtener todas
getReservationById(id)          // Obtener por ID
getLastReservation()            // Obtener última
getFromStorage(key)             // Obtener dato específico
```

### **UPDATE** - Actualizar
```javascript
updateReservation(id, data)     // Actualizar reserva
saveToStorage(key, data)        // Actualizar dato
```

### **DELETE** - Eliminar
```javascript
deleteReservation(id)           // Eliminar por ID
removeFromStorage(key)          // Eliminar dato
clearAllStorage()               // Limpiar todo
```

### **EXPORT** - Exportar
```javascript
downloadReservationsAsCSV()     // Descargar CSV
exportDataAsJSON()              // Exportar JSON
```

---

## 🎯 Flujo de Validación en Reserva

```
                ┌──────────────────┐
                │ Llenar Formulario │
                └────────┬─────────┘
                         │
                         ▼
            ┌────────────────────────┐
            │ VALIDACIÓN DE DATOS    │
            └────────┬───────────────┘
                     │
      ┌──────────────┼──────────────┐
      ▼              ▼              ▼
  ┌────────┐   ┌──────────┐   ┌──────────┐
  │Campos  │   │ Formato  │   │ Términos │
  │Completos   │ Email    │   │ Aceptados│
  │        │   │ Teléfono │   │          │
  └────┬───┘   └────┬─────┘   └────┬─────┘
       │            │               │
       └────────────┴───────────────┘
                     │
             ┌───────▼────────┐
             │ ¿Válido todo?  │
             └───┬────────┬───┘
                 │        │
            Sí   │        │   No
                 ▼        ▼
            ┌────────┐ ┌──────────────┐
            │ Guardar│ │Mostrar Error │
            │en BD   │ │Señalar Campo │
            └────────┘ └──────────────┘
```

---

## 📱 Responsividad por Dispositivo

```
┌──────────────────────────────────────┐
│        DISPOSITIVO                    │
└──────────┬───────────────────────┬───┘
           │                       │
     ┌─────▼────┐          ┌──────▼──────┐
     │ MÓVIL    │          │ DESKTOP     │
     │(<768px)  │          │(>768px)     │
     └─────┬────┘          └──────┬──────┘
           │                     │
      ┌────▼─────────────────────▼────┐
      │   CSS Media Queries Aplicadas  │
      ├────────────────────────────────┤
      │ • Grid 1 columna → 2/3 col    │
      │ • Botones full-width          │
      │ • Tipografía más pequeña      │
      │ • Espacios reducidos          │
      │ • Navbar vertical → horizontal│
      └────────────────────────────────┘
```

---

## 🔗 Relación Entre Archivos

```
index.html
  ├── css/main.css (variables, reset)
  ├── css/header.css (navegación)
  ├── css/footer.css (pie página)
  └── css/pages/*.css (estilos por página)
      ├── inicio.css
      ├── rutas.css
      ├── pasajes.css
      ├── reserva.css
      └── horarios.css

  └── js/app.js (inicializador)
      ├── js/utils/constants.js (datos)
      ├── js/utils/helpers.js (funciones)
      ├── js/modules/navigation.js (navegación)
      ├── js/modules/storage.js (CRUD localStorage)
      └── js/pages/*.js (lógica por página)
          ├── inicio.js
          ├── rutas.js
          ├── pasajes.js
          ├── reserva.js
          └── horarios.js
```

---

## 🎓 Concepto CRUD en Este Proyecto

| OPERACIÓN | PÁGINA | ACCIÓN |
|-----------|--------|--------|
| **CREATE** | Reserva | Crear nueva reserva + Guardar |
| **READ** | Inicio, Rutas, Pasajes, Horarios | Mostrar información |
| **UPDATE** | Reserva | Modificar datos de reserva |
| **DELETE** | (Consola) | Eliminar reserva por ID |

Este proyecto demuestra un patrón CRUD modular donde cada página tiene una responsabilidad específica.

---

**Creado: Febrero 19, 2026**  
**Empresa: Flota Yungueña**
