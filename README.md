# FitVal web

La web del gimnasio FitVal, hecha con React, TypeScript y Vite. Los socios ven los planes y el horario de clases; el personal del gimnasio entra en su panel para crear y borrar clases.

Publicada en Netlify: https://fitval-kevin.netlify.app

Los datos vienen de la **API de FitVal** (NestJS + PostgreSQL): https://api-fitval-ksun.onrender.com/api/v1. La primera versión de la web, con json-server, está en la etiqueta [`v1-json-server`](https://github.com/KevinLarriega98/fitval-web/tree/v1-json-server).

## Cómo arrancarla en local

Necesitas Node.js y la API de FitVal (`api-fitval`) funcionando en tu ordenador:

```bash
# En api-fitval
docker start postgres-fitval
npm run start:dev          # http://localhost:3000/api/v1
```

En la carpeta de esta web:

```bash
npm install
cp .env.example .env       # VITE_API_URL=http://localhost:3000/api/v1
npm run dev                # http://localhost:5173
```

La API solo acepta peticiones desde `http://localhost:5173` (CORS), así que la web tiene que ir en ese puerto. Las cuentas se crean en `/register`; para tener un usuario del personal, cambia su rol en la base de datos: `UPDATE users SET role = 'staff' WHERE email = '...'`.

Para volver a la versión con json-server: `git switch --detach v1-json-server`, `npm run api` y `npm run dev`.

## Otros comandos

| Comando | Qué hace |
|---|---|
| `npm run lint` | Revisa el código con oxlint |
| `npm run build` | Comprueba los tipos y genera `dist/` |
| `npx vitest run` | Pasa los tests una vez |
| `npm test` | Pasa los tests y se queda vigilando los cambios |

## Páginas

| Ruta | Página |
|---|---|
| `/` | Planes |
| `/classes` | Horario, con buscador (`?activity=yoga`) |
| `/classes/:id` | Detalle de una clase |
| `/login` | Entrar |
| `/register` | Crear cuenta |
| `/staff` | Panel del personal (solo staff) |
| cualquier otra | Página no encontrada |

## Capturas

### Planes

![Planes](docs/capturas/parte-2-planes.png)

### Horario buscando «yoga»

![Horario con yoga](docs/capturas/parte-2-yoga.png)

### Detalle de una clase

![Detalle de una clase](docs/capturas/parte-2-detalle.png)

### Entrar

![Entrar](docs/capturas/login.png)

### Crear cuenta

![Crear cuenta](docs/capturas/register.png)

### Panel del personal

![Panel del personal](docs/capturas/parte-4-panel.png)

## Funcionando en Netlify

La web publicada (https://fitval-kevin.netlify.app) con la API de Render.

### Planes

![Planes en Netlify](docs/capturas/parte-5-netlify-planes.png)

### Registro con un correo que ya existe (409 de la API)

![Registro con correo repetido en Netlify](docs/capturas/parte-5-netlify-registro-409.png)

### Panel del personal

![Panel del personal en Netlify](docs/capturas/parte-5-netlify-panel.png)
