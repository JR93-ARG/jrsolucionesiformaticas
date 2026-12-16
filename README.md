# JR Soluciones Informáticas — sitio principal

Sitio estático (HTML + CSS + JS, sin framework) publicado con GitHub Pages.

## Estructura
- `index.html` — todo el contenido
- `assets/css/style.css`, `assets/js/main.js`
- `assets/fonts/` — Archivo (variable), autoalojada
- `assets/img/projects/<proyecto>/` — capturas. Computadora: `d-NN-{800,1366}.webp`; celular: `m-NN-{390,780}.webp` (solo las apps de escritorio Estadística y Control de Personal conservan `NN-{800,1400}.webp`). Todas son capturas de los sistemas en funcionamiento con datos inventados.
- `assets/img/logos/<app>.webp` — logo de cada aplicación (160 px; los de Gerencia, Estadística, Control de Personal y Turnos están diseñados para la página), usado junto al nombre en toda la página
- `assets/img/taller/NN-{600,1200}.webp` — fotos del taller

## Qué tiene la página
Portada con entradas por necesidad (descargar una app, sistema para un negocio, reparación, tienda, docentes, ingreso a las fuerzas), apps Android con descarga directa desde los repos `*-descargas`, plataformas web, sistemas y apps con vista de computadora y de celular (selector arriba de cada pantalla), reparaciones, tiendas, preguntas frecuentes y contacto por WhatsApp.

Seguridad: sin formularios que envíen datos a un servidor (el contacto abre WhatsApp), política CSP restrictiva por `<meta>`, enlaces externos con `rel=noopener` y capturas con datos personales pixelados.

## Agregar un proyecto o capturas
Cada proyecto es un `<article class="case">` con un `.media` que tiene un panel por vista (`.pane` con `data-v="d"` o `"m"`). Sumá las capturas en WebP en `assets/img/projects/<proyecto>/` con los nombres de arriba. Las capturas nuevas se sacan con el sistema corriendo con datos de ejemplo (nunca con datos reales).
Antes de subir capturas: pixelá nombres, DNI, teléfonos, direcciones y rutas de archivos.

## Estructura de la página

- **Portada:** título, accesos rápidos y una vitrina que rota sola entre cinco trabajos (computadora + celular).
- **Nuestros trabajos:** grilla de tarjetas con filtros (Negocios, Apps y herramientas, Instituciones, Escritorio). Cada tarjeta abre una ficha (`<dialog>`) armada desde un `<template id="t-<trabajo>">`; el enlace `#<trabajo>` abre esa ficha directamente.
- **Lo que podemos sumar a tu sistema:** IA, facturación ARCA, Google, WhatsApp, apps instalables, QR, PDF/Excel, cobros y seguridad.
- Reparaciones, tiendas, preguntas y contacto. En celular hay una barra fija abajo (WhatsApp, Apps, Contacto).
