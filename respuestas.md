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

## Parte 5

**Pregunta 8: con `enableCors` comentado, ¿la API ha recibido la petición y ha respondido? ¿Quién la bloquea? ¿Por qué con Postman sí funciona?**

La línea importante de la consola:

```
Access to fetch at 'http://localhost:3000/api/v1/plans' from origin 'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

En la pestaña Red la petición sale como fallida (`net::ERR_FAILED`) y la web enseña "No se han podido cargar los planes.". Pero la API sí recibió la petición y respondió **200** con los planes (lo comprobé con `curl`): lo que falta es la cabecera `Access-Control-Allow-Origin`. Quien bloquea es el **navegador**: la web está en otro origen (`localhost:5173`) y, sin esa cabecera, no deja que el JavaScript lea la respuesta. Postman (o `curl`) no es un navegador y no aplica la política del mismo origen, por eso ahí funciona.

**Pregunta 9: ¿qué datos lleva el token? ¿Lleva tu rol? ¿Para qué hace falta entonces `GET /auth/me`?**

El token es un JWT de tres partes. Su contenido (payload) es solo `{ "sub": 26, "iat": …, "exp": … }`: el id del usuario (`sub`), cuándo se emitió y cuándo caduca (una hora después). No lleva ni el correo ni el rol. Por eso hace falta `GET /auth/me`: la web le manda el token y la API, que sí puede verificar su firma, busca el usuario en la base de datos y responde `{ id, email, role }`. Así la web sabe si eres staff, y el rol siempre es el actual de la base de datos (si te cambian el rol, no hace falta un token nuevo).

(Lo decodifiqué en local, sin pegar el token en ninguna web: la parte del medio de un JWT es Base64 y cualquiera puede leerla. Lo que no se puede es cambiarla sin `JWT_SECRET`, porque la firma dejaría de valer.)

## Diario de errores

Todos los arreglos son en React salvo que se diga lo contrario. Cada síntoma lo reproduje contra mi API local (`http://localhost:3000`) con la petición que hacía la versión de json-server, y cada arreglo lo comprobé después en el navegador.

| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| Todas las peticiones daban **404** (`Cannot GET /api/plans`) con `VITE_API_URL=http://localhost:3000/api` | Mi API tiene versionado por URI (`enableVersioning`, versión por defecto `1`): las rutas son `/api/v1/...` | `VITE_API_URL=http://localhost:3000/api/v1` en `.env` y `.env.example` | Le pedí a Claude (Claude Code) que conectara la web con mi API; leyó `app.config.ts` y vio `enableVersioning` antes de cambiar nada. Bien a la primera |
| Buscar "yoga" daba las **7 clases** (200, sin filtrar) | Mi API filtra con `@Query('activity')` (`?activity=yoga`); `?activity:contains=` es la sintaxis de json-server y la API la ignora | `getClasses` en `src/app/api.ts`: `/classes?activity=...` | Claude comparó `getClasses` con el `@Get()` de `classes.controller.ts` y me explicó la causa. Bien a la primera |
| Entrar daba **404** (`Cannot GET /api/v1/users?email=...`) | Mi API no tiene `GET /users`: el login es `POST /auth/login` (responde `{ accessToken }`) y quién soy lo dice `GET /auth/me` con `Authorization: Bearer` | `src/features/auth/authService.ts` (POST con `{ email, password }`) y `getMe` en `src/app/api.ts` (`/auth/me`, sin `transformResponse`) | Claude leyó `auth.controller.ts` y `auth.service.ts`. Bien a la primera |
| Con contraseña mal, la API responde **401** `"Credenciales incorrectas"` y la web tenía que decir "Correo o contraseña incorrectos." | El login nuevo tiene que traducir los códigos de la API a mensajes para el usuario (401, 400 si el correo no tiene formato, 429 por el límite de 5 intentos por minuto) | `src/features/auth/authService.ts` | Claude vio el `@Throttle` del login y añadió el mensaje del 429. Bien a la primera |
| Crear cuenta daba **404** (`Cannot POST /api/v1/users`) y, en su ruta, **400** `property role should not exist` | El registro de mi API es `POST /auth/register` y `RegisterDto` solo acepta `email` y `password` (`forbidNonWhitelisted`); el rol lo decide la base de datos (`member` por defecto) | Mutation `register` en `src/app/api.ts`: url `/auth/register` y body sin `role` | Claude leyó `register.dto.ts` y `app.config.ts`. Bien a la primera |
| Crear una clase daba **400** `property trainerName should not exist` | `CreateClassDto` no tiene `trainerName`: la API saca el nombre de la tabla `trainers` con el `trainerId` | Quité `trainerName` de `NewGymClass` (`src/app/types.ts`) y de `CreateClassForm.tsx` | Claude leyó `create-class.dto.ts`. Bien a la primera |
| Nada fallaba, pero en Red los id llegaban como **números** (`"id": 2`) y `types.ts` decía `string` | Los id de PostgreSQL son `SERIAL` (enteros); json-server los guardaba como texto | `src/app/types.ts` (`id: number` en `Plan`, `GymClass` y `User`, y `memberCount` en `Plan`) y `deleteClass` recibe un `number` en `src/app/api.ts` | Claude comparó con `gym-class.ts`, `plan.ts` y `user.ts` de la API. Bien a la primera |
| Con el token viejo de json-server (`token-fake-1`), `GET /auth/me` da **401** `Token inválido o caducado` | No es un JWT firmado por mi API | Nada que cambiar: `ProtectedRoute` ya manda a `/login` cuando `/me` falla; hay que volver a entrar | — |
| En Render, `GET /api/v1/plans` y `/api/v1/health` daban **500** `Error interno del servidor` (el Swagger de `/docs` sí cargaba). En los logs de Render: `(ENOTFOUND) tenant/user postgres.… not found` | La base de datos de producción está en Supabase, y el plan gratis **pausa el proyecto tras una semana sin uso**: el pooler de Supabase ya no reconocía el proyecto | No era un fallo de código: en el panel de Supabase, *Restore project* (y esperar a que pase de "Coming up" a activo). La `DATABASE_URL` de Render no cambió | Le pegué a Claude la línea roja del log de Render; me explicó que el pooler no encontraba el proyecto y que lo más probable era la pausa por inactividad. Bien a la primera |
