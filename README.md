# SQL Injection & Sanitización - BTSoft Bootcamp

Presentación interactiva sobre seguridad en aplicaciones web, enfocada en SQL Injection, sanitización de datos y protección contra URLs maliciosas.

## 🎯 Contenido

- **SQL Injection**: Ataques y defensas
- **Laravel vs Sequelize**: Comparación práctica
- **Sanitización**: Regex, validación de tipos, whitelists
- **URLs Maliciosas**: XSS, SSRF y prevención
- **Mejores Prácticas**: Checklist de seguridad

## 📁 Estructura del Proyecto

```
sql_injection_presentation/
├── index.html              # Archivo principal
├── css/
│   └── styles.css          # Estilos de la presentación
├── js/
│   └── navigation.js       # Lógica de navegación
└── images/
    ├── rocket.png          # Logo del bootcamp
    └── btsoft_logo.png     # Logo de BTSoft
```

## 🚀 Cómo usar

### Opción 1: Abrir localmente
1. Descarga todos los archivos manteniendo la estructura de carpetas
2. Abre `index.html` en tu navegador

### Opción 2: Servidor local
```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx http-server

# Luego abre http://localhost:8000
```

## ⌨️ Controles

- **Flecha derecha** o **Click en "Siguiente"**: Avanzar
- **Flecha izquierda** o **Click en "Anterior"**: Retroceder
- **Home**: Ir al inicio
- **End**: Ir al final
- **Swipe** (móvil): Deslizar para navegar

## 📊 Slides

1. **Introducción** - Presentación del tema
2. **El Problema** - Demostración de SQL Injection
3-4. **Laravel** - Código vulnerable vs seguro
5-6. **Sequelize** - Código vulnerable vs seguro
7. **Comparación** - Laravel vs Sequelize
8. **Sanitización** - Regex, tipos, whitelists
9. **URLs Maliciosas** - Dos escenarios
10. **URLs Escenario 1** - Solo mostrar links
11. **SSRF** - Backend visita URLs
12. **Resumen** - Checklist de mejores prácticas

## 🎓 BTSoft Academy

Material educativo desarrollado para el Bootcamp de Desarrollo Web de BTSoft.

**Transformando ideas en código** 🚀

## 📝 Notas

- Presentación diseñada para 7-8 minutos
- Incluye ejemplos prácticos en PHP y JavaScript
- Con branding de BTSoft en cada slide
- Responsive para proyectores y dispositivos móviles

## 🔧 Personalización

### Cambiar logos
Reemplaza los archivos en `images/`:
- `rocket.png` - Logo del bootcamp
- `btsoft_logo.png` - Logo de la empresa

### Modificar estilos
Edita `css/styles.css` para cambiar:
- Colores de los gradientes
- Tamaños de fuente
- Animaciones

### Agregar slides
1. Añade un nuevo `<div class="slide slide-X">` en `index.html`
2. Actualiza `totalSlides` en `js/navigation.js`
3. Añade estilos para `.slide-X` en `css/styles.css`

## 📄 Licencia

Material educativo de BTSoft Academy - Todos los derechos reservados
