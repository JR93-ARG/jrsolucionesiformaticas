# JR Soluciones Informáticas — sitio principal

Sitio estático (HTML + CSS + JS, sin framework) publicado con GitHub Pages.

## Estructura
- `index.html` — todo el contenido
- `assets/css/style.css`, `assets/js/main.js`
- `assets/fonts/` — Archivo (variable), autoalojada
- `assets/img/projects/<proyecto>/NN-{800,1400}.webp` — capturas (datos personales pixelados)
- `assets/img/taller/NN-{600,1200}.webp` — fotos del taller

## Qué tiene la página
Portada con entradas por necesidad (descargar una app, sistema para un negocio, reparación, tienda, docentes, ingreso a las fuerzas), apps Android con descarga directa desde los repos `*-descargas`, plataformas web, sistemas con capturas, reparaciones, tiendas, preguntas frecuentes y contacto por WhatsApp.

Seguridad: sin formularios que envíen datos a un servidor (el contacto abre WhatsApp), política CSP restrictiva por `<meta>`, enlaces externos con `rel=noopener` y capturas con datos personales pixelados.

## Agregar un proyecto o capturas
Copiá un bloque `role="tab"` y su `role="tabpanel"` en `index.html`, y sumá las imágenes en WebP (800 y 1400 px de ancho) en `assets/img/projects/<proyecto>/`.
Antes de subir capturas: pixelá nombres, DNI, teléfonos, direcciones y rutas de archivos.
