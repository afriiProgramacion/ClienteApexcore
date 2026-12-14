# ApexCore — App de Fórmula 1

SPA funcional con datos, formularios validados, API falsa y sesión.

## Cómo ejecutar

```bash
npm install
npm run api     # json-server sobre json/db.json, puerto 3000
npm run dev     # servidor estático en http://localhost:5173
```

Abre `http://localhost:5173/index.html#/` (o cualquier servidor estático; el router usa hash, así que no hacen falta rewrites).

```bash
npm run lint    # ESLint, sin errores
```

## Backlog

### Hito 2 — datos y formularios ✅

- [x] **almacen.js**: CRUD sobre json-server (usuarios y mensajes)
- [x] **validacion.js**: 10 funciones de validación puras y reutilizables
- [x] **Formulario Registro**: 6 campos + validaciones cruzadas (password/repetir, edad ≥ 13)
- [x] **Formulario Contacto**: 6 campos + validación condicional (teléfono si "prefiero llamada")
- [x] **Validación en tiempo real**: blur + input en campos tocados, sin alert, con ARIA
- [x] **Vista Usuarios**: tabla con editar/borrar
- [x] **Vista Mensajes**: lista con borrar
- [x] **Confirmación borrado**: `<dialog>` nativo
- [x] **Persistencia**: datos en la API, recuerda de contacto en `localStorage`
- [x] **Contador caracteres**: mensaje de contacto (0-500)
- [x] **Accesibilidad**: `novalidate`, `aria-invalid`, `aria-describedby`, foco al primer error

### Hito 3 — API falsa y sesión ✅

- [x] **json-server**: pilotos, escuderías, circuitos, usuarios y mensajes
- [x] **Búsqueda de pilotos**: por nombre, siglas o escudería, con filtro combinado
- [x] **Sesión simulada**: login contra los usuarios de la API y persistencia en `localStorage`
- [x] **Perfil de sesión**: avatar, nombre y cierre de sesión en el shell

### Hito 4 — SPA ✅

- [x] **Un único `index.html`** con shell y cambio de vista sin recargar
- [x] **Router propio** (`js/router.js`): rutas con parámetros y query, 404 y guards
- [x] **URL sincronizada**: recargar o pegar `#/pilotos/7` muestra esa vista
- [x] **Estado en memoria** (`js/store.js`): caché de colecciones e invalidación tras CRUD
- [x] **Ciclo de vida por vista**: `AbortController` que limpia listeners al navegar
- [x] **Todas las vistas**: inicio, pilotos + detalle, escuderías + detalle, circuitos + detalle, academy, registro, login, contacto, usuarios, mensajes y 404
- [x] **Rutas protegidas**: `/usuarios` y `/mensajes` redirigen a `/login?next=...`
- [x] **Compatibilidad**: los antiguos `*.html` redirigen a su ruta hash
- [x] **ESLint sin errores**

### Pendiente para Hito 5 (pulido y depuración)

- [ ] Sanitización de salida en los pocos `innerHTML` con datos de la API
- [ ] Tests unitarios de `validacion.js` y del router
- [ ] Modo oscuro / temas e i18n
- [ ] Service Worker para offline
- [ ] Revisar accesibilidad del modal y del menú responsive

## Hito 4 · Mapa de rutas

El router usa el **hash** (`#/...`) para funcionar en servidores estáticos. Todas las rutas se pueden recargar o pegar directamente.

| Ruta | Vista | ¿Sesión? |
|------|-------|----------|
| `#/` | Inicio | No |
| `#/pilotos` | Listado de pilotos (búsqueda + filtro) | No |
| `#/pilotos?q=nor&escuderia=mclaren` | Listado filtrado (query en la URL) | No |
| `#/pilotos/:id` | Detalle del piloto | No |
| `#/escuderias` | Listado de escuderías | No |
| `#/escuderias/:id` | Detalle de la escudería | No |
| `#/circuitos` | Listado de circuitos | No |
| `#/circuitos/:id` | Detalle del circuito | No |
| `#/academy` | Academy | No |
| `#/registro` | Formulario de registro (edición con `?editar=id`) | No |
| `#/login` | Inicio de sesión (`?next=ruta` tras guard) | No |
| `#/contacto` | Formulario de contacto | No |
| `#/usuarios` | Gestión de usuarios | **Sí** |
| `#/mensajes` | Mensajes recibidos | **Sí** |
| `#/404` o cualquier ruta desconocida | No encontrado | No |

## Estructura

```
index.html              # único HTML: shell + <div id="app">
js/
├── app.js              # ensambla router, store, sesión y tabla de rutas
├── router.js           # class ApexRouter
├── store.js            # class ApexStore (estado en memoria)
├── sesion.js           # sesión única + guards
├── almacen.js          # CRUD contra json-server
├── validacion.js       # validadores puros
├── formularios.js      # validación en tiempo real y helpers
├── plantillas.js       # HTML de los formularios
├── ui.js               # escaparHTML, modal, avisos
└── vistas/             # una vista por ruta
css/
├── style.css           # tema F1, grids, shell
└── formulario.css      # formularios y estados
json/db.json            # datos de la API (incluye circuitos)
DECISIONES.md           # decisiones y trabajo con el agente
eslint.config.js        # configuración de ESLint
```

## Trabajo con agente

Las sesiones de OpenCode sobre este repositorio se registran en Langfuse gracias a `opencode.json` (plugin `@langfuse/opencode-observability-plugin@0.7.0`). La clave personal está fuera del repositorio. Para verificar el registro:

```bash
node ~/.config/opencode/comprobar-registro.mjs
```

El paso concreto dado con el agente y los cambios que revisé están en `DECISIONES.md`.

## Etiqueta de entrega

`h4`
