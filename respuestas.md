# Respuestas — FitVal web

## Parte 0

**Pregunta 1: ¿qué ves al abrir y recargar `/lo-que-sea`? ¿Y sin el `_redirects`?**

Veo la web de FitVal ("Hola, FitVal"): con la regla `/* /index.html 200`, Netlify devuelve `index.html` para cualquier ruta y React se carga igual. Sin el `_redirects` vería el 404 de Netlify, porque no existe ningún archivo `dist/lo-que-sea`: las rutas de una SPA solo existen dentro de React, en el navegador, y el servidor no las conoce cuando recargas.

## Parte 1

**Pregunta 2: ¿qué pasaría si no devolvieras la limpieza y el usuario cambiara de página antes de los 5 segundos?**

El `setTimeout` seguiría vivo aunque el componente `Loading` ya no esté en pantalla, y a los 5 segundos llamaría a `setSlow(true)` sobre un componente desmontado. Es trabajo inútil y una fuga: si se montan y desmontan muchos `Loading`, se acumulan temporizadores que nadie cancela. Con `clearTimeout` en la limpieza, el temporizador se cancela al salir.
