# JR Soluciones Informáticas — sitio principal

Sitio estático (HTML + CSS + JS, sin framework) publicado con GitHub Pages.

## Estructura
- `index.html` — todo el contenido
- `assets/css/style.css`, `assets/js/main.js`
- `assets/fonts/` — Archivo (variable), autoalojada
- `assets/img/projects/<proyecto>/` — capturas. Computadora: `d-NN-{800,1366}.webp`; celular: `m-NN-{390,780}.webp` (los proyectos más viejos usan `NN-{800,1400}.webp`, solo computadora). Todas con datos de ejemplo o pixelados.
- `assets/img/taller/NN-{600,1200}.webp` — fotos del taller

## Qué tiene la página
Portada con entradas por necesidad (descargar una app, sistema para un negocio, reparación, tienda, docentes, ingreso a las fuerzas), apps Android con descarga directa desde los repos `*-descargas`, plataformas web, sistemas y apps con vista de computadora y de celular (selector arriba de cada pantalla), reparaciones, tiendas, preguntas frecuentes y contacto por WhatsApp.

Seguridad: sin formularios que envíen datos a un servidor (el contacto abre WhatsApp), política CSP restrictiva por `<meta>`, enlaces externos con `rel=noopener` y capturas con datos personales pixelados.

## Agregar un proyecto o capturas
Cada proyecto es un `<article class="case">` con un `.media` que tiene un panel por vista (`.pane` con `data-v="d"` o `"m"`). Sumá las capturas en WebP en `assets/img/projects/<proyecto>/` con los nombres de arriba. Las capturas nuevas se sacan con el sistema corriendo con datos de ejemplo (nunca con datos reales).
Antes de subir capturas: pixelá nombres, DNI, teléfonos, direcciones y rutas de archivos.
