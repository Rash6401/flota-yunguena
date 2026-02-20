# 🚀 CÓMO COMPARTIR TU PÁGINA WEB

## Opción 1: GitHub + Vercel (Recomendado - GRATIS) ⭐

### PASO 1: Descargar Git (Si no lo tienes)
1. Ve a https://git-scm.com/download/win
2. Descarga e instala (siguiente, siguiente, siguiente)
3. Abre PowerShell y verifica: `git --version`

---

### PASO 2: Crear cuenta GitHub
1. Ve a https://github.com
2. Haz clic en "Sign up"
3. Completa: Email, contraseña, username
4. Verifica tu email

---

### PASO 3: Crear Repositorio en GitHub
1. Inicia sesión en GitHub
2. Haz clic en "+" (arriba a la derecha)
3. Selecciona "New repository"
4. Nombre: `flota-yunguena`
5. Descripción: "Página web de reservas Flota Yungueña"
6. Selecciona "Public" (para que sea visible)
7. Haz clic en "Create repository"

---

### PASO 4: Subir archivos a GitHub (PowerShell)

Abre PowerShell en tu carpeta `pag web`:
```powershell
# Navega a tu carpeta
cd "e:\flota yungueña\pag web"

# Inicializa Git
git init

# Agrega todos los archivos
git add .

# Crea un commit
git commit -m "Flota Yungueña - Página web de reservas"

# Crea la rama main
git branch -M main

# Conecta con GitHub (reemplaza TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/flota-yunguena.git

# Sube los archivos
git push -u origin main
```

**Nota:** Git te pedirá tu usuario y contraseña de GitHub

---

### PASO 5: Habilitar GitHub Pages
1. Ve a tu repositorio en GitHub: https://github.com/TU_USUARIO/flota-yunguena
2. Haz clic en "Settings" (ajustes)
3. En el menú izquierdo, haz clic en "Pages"
4. En "Branch" selecciona "main"
5. En carpeta selecciona "/ (root)"
6. Haz clic en "Save"

**¡Tu link es:** `https://tu-usuario.github.io/flota-yunguena`

---

### PASO 6: Usar Vercel para mejor rendimiento (Opcional pero recomendado)

**Opción A: Vercel desde GitHub**
1. Ve a https://vercel.com
2. Haz clic en "Sign Up" → "Continue with GitHub"
3. Autoriza Vercel
4. Haz clic en "Add New" → "Project"
5. Selecciona el repositorio `flota-yunguena`
6. Haz clic en "Import"
7. Vercel desplegará automáticamente

**¡Tu nuevo link es:** `https://flota-yunguena.vercel.app`

---

## Opción 2: Netlify (Más Fácil, Sin Git)

### PASO 1: Ir a Netlify
1. Ve a https://netlify.com
2. Haz clic en "Sign up"
3. Elige "Email"

### PASO 2: Desplegar
1. Haz clic en "Deploy manually"
2. Arrastra la carpeta `pag web` a la zona indicada
3. ¡Listo! Te da un link automáticamente

**Link:** `https://nombre-aleatorio.netlify.app`

Para cambiar el nombre:
1. Ve a "Site settings"
2. Haz clic en "Change site name"
3. Escribe `flota-yunguena`

**Nuevo link:** `https://flota-yunguena.netlify.app`

---

## Opción 3: Hosting Pagado (Dominio Propio)

Si quieres `www.flotayunguena.com`:

### Paso 1: Comprar Hosting
- Hostinger: $3-10/mes
- GoDaddy: $5-12/mes
- Bluehost: $2-10/mes

### Paso 2: Subir archivos
Usa FileZilla o el panel del hosting para subir los archivos

### Paso 3: Configurar
Sigue las instrucciones de tu proveedor de hosting

---

## ¿Cuál Elegir?

| Opción | Costo | Facilidad | Dominio | Velocidad |
|--------|-------|-----------|---------|-----------|
| **GitHub Pages** | Gratis | ⭐⭐⭐ | usuario.github.io | ⭐⭐⭐⭐ |
| **Vercel** | Gratis | ⭐⭐⭐⭐⭐ | Personalizado | ⭐⭐⭐⭐⭐ |
| **Netlify** | Gratis | ⭐⭐⭐⭐ | Personalizado | ⭐⭐⭐⭐ |
| **Hosting Pagado** | $3-10/mes | ⭐⭐⭐ | Tu dominio | ⭐⭐⭐⭐ |

**Mi recomendación:** Vercel o Netlify (ambos gratis y fáciles)

---

## ✅ Checklist Final

- [ ] ¿Instalaste Git?
- [ ] ¿Creaste cuenta GitHub/Netlify/Vercel?
- [ ] ¿Subiste los archivos?
- [ ] ¿Tienes tu link?
- [ ] ¿Probaste que funciona?
- [ ] ¿Compartiste el link?

---

## 🔗 Ejemplos de Links Finales

**GitHub Pages:** `https://juanperez.github.io/flota-yunguena`

**Vercel:** `https://flota-yunguena.vercel.app`

**Netlify:** `https://flota-yunguena.netlify.app`

**Hosting Pagado:** `https://www.flotayunguena.com`

---

## 💡 Tips

1. **Asegúrate de que `index.html` esté en la raíz** (no dentro de una carpeta)
2. **Todos los links CSS y JS deben ser relativos** (lo ya está hecho)
3. **Prueba en tu navegador local primero** (abre index.html)
4. **Los cambios pueden tardar unos minutos en reflejarse online**
5. **Para actualizar, solo haz `git push` después de cambios** (GitHub)

---

## 🎯 Resumen Rápido (Si ya tienes Git)

```powershell
cd "e:\flota yungueña\pag web"
git init
git add .
git commit -m "Flota Yungueña"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/flota-yunguena.git
git push -u origin main
# Habilita Pages en GitHub settings
# ¡Listo! Tu link estará en Settings > Pages
```

---

**¿Necesitas ayuda? Revisa esta guía de nuevo o pregunta cualquier duda.** 🚀
