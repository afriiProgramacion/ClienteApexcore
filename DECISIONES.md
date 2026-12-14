# Decisiones del Hito 4

## 1. Paso dado con el agente (OpenCode + Langfuse)

**Qué le pedí.** Le pedí al agente, sin que escribiera archivos, que leyera el proyecto y propusiera una arquitectura para convertir las páginas en SPA: mapa de rutas, estructura de archivos, diseño de una clase JavaScript, migración por commits y riesgos. La sesión quedó registrada en Langfuse (comprobado con `node ~/.config/opencode/comprobar-registro.mjs`: repositorio «Client», usuario «africa-galindo», interacción registrada hoy).

**Qué propuso.** Router hash con `#/...`, una `class ApexRouter` con tabla de rutas, `parsear()`, guards, ciclo de vida y 404; una `class ApexApp`/store con estado en memoria; sesión unificada en `localStorage`; detalle como ruta en vez de modal; filtros en la query; `AbortController` por vista; circuitos como colección de `json/db.json`; y arreglo del login.

**Qué cambié yo y por qué.**

- **Acepté el router hash** pero no History API: el proyecto se sirve con servidor estático y `#/ruta` se puede pegar y recargar sin configurar rewrites.
- **Acepté el `AbortController` por vista**, pero lo apliqué a los listeners de cada `mount()`; el listener de `hashchange` vive en el router y se quita con `destroy()`.
- **Acepté unificar la sesión** en `localStorage` con migración única del `sessionStorage` antiguo: antes había dos claves con el mismo nombre y el guard podía no coincidir con la vista.
- **Rechacé el `passwordHash` con Web Crypto** que proponía el agente. El Hito 3 es una API falsa: el registro guarda la contraseña tal cual en json-server y ya había usuarios creados. Meter hashing ahora habría roto el login existente. Mantuve el login simulado (usuario + contraseña contra la API) y lo documenté.
- **Corregí un bug que el agente señaló y yo confirmé leyendo `app.js`**: el login leía `form.email`, campo que no existe en `#form-login` (solo tiene usuario y contraseña). Ahora valida usuario + contraseña y guarda la sesión con los datos devueltos por la API.
- **Corregí `npm run api`**: apuntaba al `db.json` raíz (el ejemplo dummy con `posts`), no al `json/db.json` con pilotos, escuderías y usuarios.
- **Añadí la colección `circuitos`**: `circuitos.html` estaba vacío y no cumplía "todas las vistas implementadas".
- **Encontré y arreglé un fallo propio durante la verificación**: `parsear()` asignaba los parámetros con el índice de todas las segmentos (`['pilotos', ':id']`) en vez de solo los dinámicos, y `#/pilotos/7` daba `id: 'undefined'`. Lo detecté con un arnés del router y lo corregí filtrando `parte.startsWith(':')`.

**Resultado verificado.** `npm run lint` sin errores; router probado con query, parámetros, guard y 404; CRUD y login simulado probados contra json-server.

## 2. Características de orientación a objetos reconocidas al escribir la clase

La clase `ApexRouter` (`js/router.js`) usa:

- **Encapsulación**: estado privado de la navegación (`outlet`, `rutas`, `actual`, `controlador`, `vista`) accesible solo desde métodos públicos (`start`, `navegar`, `resolve`, `destroy`).
- **Constructor y campos de instancia**: `constructor({ outlet, rutas, sesion, notFound })` inicializa cada router; `this.rutas` se construye en `registrarRutas()`.
- **Métodos públicos y privados por convención**: `parsear()`, `crearContexto()` y `limpiarVista()` son métodos internos de apoyo (el agente propuso `#limpiarVista` con sintaxis privada; decidí dejarlo como método normal para mantener la clase legible y fácil de depurar en clase); `destroy()` libera el listener y aborta la vista actual.
- **Composición**: el router no extiende nada; recibe la sesión y el outlet por inyección. `ApexStore` es otra clase con `cargar`, `invalidar` y `suscribir`, y `app.js` compone router + store + módulo de sesión.
- **Polimorfismo estructural**: cada vista es un objeto con la misma interfaz `{ html, mount, destroy }`. El router no necesita saber si muestra pilotos, login o 404; llama a los mismos métodos.
- **Gestión de ciclo de vida**: `limpiarVista()` llama a `destroy()` de la vista y aborta su `AbortController` antes de montar la siguiente, evitando listeners huérfanos.
- **Métodos ligados al contexto**: `this.resolve = this.resolve.bind(this)` permite pasar el método directamente como callback de `hashchange` sin perder `this`.
