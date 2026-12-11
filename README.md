# FitVal web

La web del gimnasio FitVal, hecha con React, TypeScript y Vite. Los socios ven los planes y el horario de clases; el personal del gimnasio entra en su panel para crear y borrar clases.

Publicada en Netlify: https://fitval-kevin.netlify.app

En esta versión (etiqueta `v1-json-server`) los datos vienen de `db.json` a través de **json-server**, que solo existe en tu ordenador: en Netlify la web carga, pero sin datos.

## Cómo arrancarla

Necesitas Node.js. En la carpeta del proyecto:

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3001
```

Después, en **dos terminales**:

```bash
npm run api   # json-server con db.json, en http://localhost:3001
npm run dev   # la web, en http://localhost:5173
```

Usuarios de prueba:

| Correo | Contraseña | Rol |
|---|---|---|
| staff@fitval.es | staff1234 | staff |
| lucia@gym.com | lucia1234 | socia |

Si las pruebas llenan `db.json`, vuelve a los datos del principio con `cp db.initial.json db.json`.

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
