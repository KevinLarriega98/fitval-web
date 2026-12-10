# Respuestas — FitVal web

## Parte 0

**Pregunta 1: ¿qué ves al abrir y recargar `/lo-que-sea`? ¿Y sin el `_redirects`?**

Veo la web de FitVal ("Hola, FitVal"): con la regla `/* /index.html 200`, Netlify devuelve `index.html` para cualquier ruta y React se carga igual. Sin el `_redirects` vería el 404 de Netlify, porque no existe ningún archivo `dist/lo-que-sea`: las rutas de una SPA solo existen dentro de React, en el navegador, y el servidor no las conoce cuando recargas.
