# Respuestas — FitVal web

## Parte 0

**Pregunta 1: ¿qué ves al abrir y recargar `/lo-que-sea`? ¿Y sin el `_redirects`?**

Veo la web de FitVal ("Hola, FitVal"): con la regla `/* /index.html 200`, Netlify devuelve `index.html` para cualquier ruta y React se carga igual. Sin el `_redirects` vería el 404 de Netlify, porque no existe ningún archivo `dist/lo-que-sea`: las rutas de una SPA solo existen dentro de React, en el navegador, y el servidor no las conoce cuando recargas.

## Parte 1

**Pregunta 2: ¿qué pasaría si no devolvieras la limpieza y el usuario cambiara de página antes de los 5 segundos?**

El `setTimeout` seguiría vivo aunque el componente `Loading` ya no esté en pantalla, y a los 5 segundos llamaría a `setSlow(true)` sobre un componente desmontado. Es trabajo inútil y una fuga: si se montan y desmontan muchos `Loading`, se acumulan temporizadores que nadie cancela. Con `clearTimeout` en la limpieza, el temporizador se cancela al salir.

## Parte 2

**Pregunta 3: ¿qué pasa con el texto del buscador al recargar y al ir atrás? ¿Pasaría lo mismo si `activity` fuera un `useState`?**

Al recargar, el texto sigue ahí, porque se lee de la URL (`?activity=yoga`). Al ir atrás, el texto se va borrando letra a letra (`yog`, `yo`, `y`, vacío), porque cada cambio guarda una entrada nueva en el historial. Con un `useState`, al recargar el buscador saldría vacío y Atrás te sacaría directamente de la página, porque el estado solo vive en memoria y no está en la URL.

**Pregunta 4: ¿cuántas peticiones salen la segunda vez? ¿Por qué?**

Ninguna. La primera vez salen 4 (`s`, `sp`, `spi`, `spin`). La segunda vez, RTK Query ya tiene en su caché el resultado de cada uno de esos textos y lo reutiliza sin volver a pedirlo (por defecto guarda los datos 60 segundos después de dejar de usarlos).

## Parte 3

**Pregunta 5: ¿sigues dentro después de recargar? ¿Qué hay guardado en `localStorage`? ¿Por qué ese token no le serviría a una API de verdad?**

Sí, sigo dentro: al arrancar, el store lee el token de `localStorage` y la cabecera vuelve a pedir el usuario a `/me`. En `localStorage` solo está `token: "token-fake-2"`, sin correo ni rol. A una API de verdad no le serviría porque es un texto inventado en el navegador: no está firmado por el servidor (como un JWT), así que cualquiera podría escribir `token-fake-1` a mano y hacerse pasar por el staff. La API lo rechazaría con un 401.
