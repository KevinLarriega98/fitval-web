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

## Parte 4

**Pregunta 6: ¿se ha borrado el Crossfit? Entonces, `ProtectedRoute` ¿basta para que un socio no pueda borrar clases? ¿Quién tiene que protegerlas de verdad?**

Sí: `curl -X DELETE http://localhost:3001/classes/7`, sin sesión ni token, responde 200 y el Crossfit desaparece de `/classes`. `ProtectedRoute` no basta, porque solo esconde la página en el navegador: cualquiera puede llamar a la API directamente, sin pasar por la web. Quien tiene que protegerlas es la API, comprobando en cada petición que el token es válido y de un usuario staff (y respondiendo 401 o 403 si no).

**Pregunta 7: ¿quién hace que la tabla (y el horario de `/classes`) muestre la clase nueva? Explícalo con las palabras `providesTags` e `invalidatesTags`.**

RTK Query. `getClasses` y `getClass` declaran con `providesTags: ["Class"]` que sus datos son de tipo "Class". `createClass` (y `deleteClass`) tienen `invalidatesTags: ["Class"]`: cuando terminan, marcan como viejos todos los datos con esa etiqueta, y RTK Query vuelve a pedir solo las consultas que están en pantalla. Por eso la tabla se actualiza sin escribir nada. Al comentar `invalidatesTags` (ejercicio 4.2), json-server respondió 201 y guardó la clase, pero la tabla no cambió hasta recargar.
