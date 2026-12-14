# ApexCore

Aplicación web de Fórmula 1 (pilotos, escuderías, circuitos y academy) con formularios, API falsa y SPA con router propio.

## Cómo ejecutar

```bash
npm install
npm run api      # json-server en http://localhost:3000 (json/db.json)
```

Sirve la carpeta con un servidor estático (por ejemplo VS Code Live Server o `npx serve .`) y abre `index.html`.

## Hito 4

La app ahora es una **SPA**: un único `index.html` cambia de vista sin recargar. El router hash (`js/router.js`, clase `ApexRouter`) sincroniza la URL (`#/ruta`), soporta parámetros (`#/pilotos/:id`), recarga/pegado de URL y guards de sesión. Las vistas se renderizan en `<main id="app">` y los datos de pilotos/escuderías/circuitos/usuarios/mensajes se cargan desde la API (`js/almacen.js`).

### Mapa de rutas

| Ruta | Vista | Requiere sesión |
|---|---|---|
| `#/` | Inicio | No |
| `#/pilotos` | Listado de pilotos (búsqueda y filtro) | No |
| `#/pilotos/:id` | Detalle de piloto | No |
| `#/escuderias` | Listado de escuderías | No |
| `#/escuderias/:id` | Detalle de escudería | No |
| `#/circuitos` | Listado de circuitos | No |
| `#/circuitos/:id` | Detalle de circuito | No |
| `#/academy` | Academy | No |
| `#/registro` | Registro de usuario (validación) | No |
| `#/login` | Inicio de sesión | No |
| `#/contacto` | Formulario de contacto | No |
| `#/usuarios` | Listado/gestión de usuarios | **Sí** |
| `#/mensajes` | Mensajes recibidos | **Sí** |
| `#/perfil` | Perfil de la sesión | **Sí** |
| (cualquier otra) | 404 | No |

Las rutas protegidas redirigen a `#/login?next=...` si no hay sesión.

## Backlog

- [x] Datos desde API falsa (json-server) — Hito 1/3
- [x] Formularios con validación y guardado — Hito 2
- [x] Búsqueda/filtro de pilotos y sesión simulada — Hito 3
- [x] SPA con router hash, vistas y guards — Hito 4
- [ ] Pulido fino y depuración — Hito 5

## Decisiones

Ver `DECISIONES.md`.
