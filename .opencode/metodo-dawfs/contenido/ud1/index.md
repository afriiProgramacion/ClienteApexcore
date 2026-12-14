# The Engine Room {: .sr-only }

<div class="dawfs-head" markdown>
<span class="title">The Engine Room</span>
</div>

<p class="dawfs-lema">El backend: el servidor con Node y Express, la API y la base de datos en MongoDB.</p>

Las diapositivas recogen lo que explicamos en clase. Para juntar el servidor y el cliente del sprint 1, seguid esta guía.

## MERN: cuatro piezas que encajan {#mern}

Vuestro proyecto se construye con **MERN**, las iniciales de sus cuatro piezas. Las cuatro usan el mismo lenguaje, JavaScript.

<div class="dawfs-ciclo dawfs-ramas">
<svg viewBox="-2 0 724 222" role="img" aria-labelledby="mern-t mern-d" xmlns="http://www.w3.org/2000/svg">
<title id="mern-t">Las cuatro piezas de MERN</title>
<desc id="mern-d">React se ejecuta en el navegador y pide datos por HTTP a vuestra API. La API está construida con Express, una librería de Node.js, y se ejecuta en Node.js. Express guarda y lee los datos en MongoDB a través de Mongoose.</desc>
<defs><marker id="mern-flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="c-punta"/></marker></defs>
<text x="85" y="26" class="c-etiqueta">en el navegador</text>
<text x="370" y="26" class="c-etiqueta">en el servidor</text>
<text x="645" y="26" class="c-etiqueta">la base de datos</text>
<rect x="0" y="40" width="170" height="134" rx="14" class="c-caja"/>
<text x="85" y="94" class="c-titulo">React</text>
<text x="85" y="118" class="c-sub">las pantallas</text>
<text x="85" y="138" class="c-sub">que ve el usuario</text>
<rect x="260" y="40" width="220" height="134" rx="14" class="c-caja"/>
<text x="370" y="64" class="c-sub">Node.js ejecuta…</text>
<rect x="278" y="76" width="184" height="84" rx="10" class="c-caja c-destacada"/>
<text x="370" y="106" class="c-titulo">Vuestra API</text>
<text x="370" y="128" class="c-sub">construida con Express</text>
<text x="370" y="146" class="c-sub">responde en JSON</text>
<rect x="570" y="40" width="150" height="134" rx="14" class="c-caja"/>
<text x="645" y="94" class="c-titulo">MongoDB</text>
<text x="645" y="118" class="c-sub">guarda</text>
<text x="645" y="138" class="c-sub">los datos</text>
<path d="M172,100 L274,100" class="c-arco" marker-end="url(#mern-flecha)"/>
<path d="M276,134 L174,134" class="c-arco" marker-end="url(#mern-flecha)"/>
<path d="M464,100 L566,100" class="c-arco" marker-end="url(#mern-flecha)"/>
<path d="M568,134 L466,134" class="c-arco" marker-end="url(#mern-flecha)"/>
<text x="215" y="204" class="c-etiqueta">HTTP · JSON</text>
<text x="525" y="204" class="c-etiqueta">Mongoose</text>
</svg>
</div>

- **React** es la parte que ve el usuario. Se ejecuta en el navegador, pinta las pantallas y pide los datos a la API.
- **Express** es una librería de Node.js para construir **vuestra API**: el intermediario entre React y MongoDB. Con Express escribís las rutas («para `GET /api/health`, ejecuta esta función») y él se encarga de recibir cada petición, llevarla a su función y enviar la respuesta en JSON. La API hace falta porque React se ejecuta en el navegador, donde cualquiera puede ver y cambiar el código: no puede conectarse directamente a la base de datos. La API, en el servidor, decide qué se puede pedir y qué no.
- **MongoDB** es la base de datos. Guarda la información como documentos, parecidos a objetos de JavaScript.
- **Node.js** ejecuta JavaScript fuera del navegador. En él funciona vuestra API, y también npm y Vite.

Entre ellas hay dos ayudantes: **Mongoose** conecta vuestra API con MongoDB y **Vite** sirve React mientras desarrolláis. La cata comprueba que las cuatro piezas encajan.

## La cata: cómo se conectan las piezas {#la-cata-como-se-conectan-las-piezas}

### 0 · Qué vais a conseguir

Al abrir la portada veréis el nombre de vuestra aplicación y el mensaje **«La API responde y MongoDB también»**. Para mostrarlo, React tendrá que recibir la respuesta a un ping real.

<div class="dawfs-ciclo dawfs-ramas">
<svg viewBox="-2 0 724 162" role="img" aria-labelledby="cata-t cata-d" xmlns="http://www.w3.org/2000/svg">
<title id="cata-t">Recorrido de la cata</title>
<desc id="cata-d">La página de React pide /api/health. Vite, en el puerto 5173, reenvía la petición a Express en el 3000. Express usa la conexión de Mongoose para hacer un ping a MongoDB. La respuesta vuelve al navegador: 200 con db up si MongoDB responde, o 503 con db down si no.</desc>
<defs><marker id="cata-flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="c-punta"/></marker></defs>
<path d="M127,52.0 L146,52.0" class="c-arco" marker-end="url(#cata-flecha)"/>
<path d="M276,52.0 L295,52.0" class="c-arco" marker-end="url(#cata-flecha)"/>
<path d="M425,52.0 L444,52.0" class="c-arco" marker-end="url(#cata-flecha)"/>
<path d="M574,52.0 L593,52.0" class="c-arco" marker-end="url(#cata-flecha)"/>
<rect x="0" y="6" width="124" height="92" rx="14" class="c-caja"/>
<text x="62.0" y="40" class="c-titulo" style="font-size:15px">Navegador</text>
<text x="62.0" y="62" class="c-sub" style="text-anchor:middle">React pide</text>
<text x="62.0" y="78" class="c-item-s" style="text-anchor:middle">/api/health</text>
<rect x="149" y="6" width="124" height="92" rx="14" class="c-caja"/>
<text x="211.0" y="40" class="c-titulo" style="font-size:15px">Vite :5173</text>
<text x="211.0" y="62" class="c-sub" style="text-anchor:middle">proxy de</text>
<text x="211.0" y="78" class="c-item-s" style="text-anchor:middle">/api</text>
<rect x="298" y="6" width="124" height="92" rx="14" class="c-caja c-destacada"/>
<text x="360.0" y="40" class="c-titulo" style="font-size:15px">Express :3000</text>
<text x="360.0" y="62" class="c-sub" style="text-anchor:middle">ruta</text>
<text x="360.0" y="78" class="c-item-s" style="text-anchor:middle">/api/health</text>
<rect x="447" y="6" width="124" height="92" rx="14" class="c-caja"/>
<text x="509.0" y="40" class="c-titulo" style="font-size:15px">Mongoose</text>
<text x="509.0" y="62" class="c-sub" style="text-anchor:middle">la conexión</text>
<text x="509.0" y="78" class="c-sub" style="text-anchor:middle">abierta</text>
<rect x="596" y="6" width="124" height="92" rx="14" class="c-caja"/>
<text x="658.0" y="40" class="c-titulo" style="font-size:15px">MongoDB</text>
<text x="658.0" y="62" class="c-sub" style="text-anchor:middle">responde</text>
<text x="658.0" y="78" class="c-sub" style="text-anchor:middle">al ping</text>
<path d="M658.0,102 L658.0,120 L62.0,120 L62.0,104" class="c-arco" fill="none" marker-end="url(#cata-flecha)"/>
<text x="360.0" y="144" class="c-etiqueta">vuelta: 200 { "db": "up" } si MongoDB responde · 503 { "db": "down" } si no</text>
</svg>
</div>

### 1 · Instalad lo necesario en cada ordenador

Elegid la última actualización de la versión **24** y vuestro sistema en la [descarga oficial de Node.js](https://nodejs.org/es/download). Seguid las instrucciones de instalación con npm. Abrid otra terminal y ejecutad `node --version` y `npm --version`. El primero debe empezar por `v24.` y el segundo debe mostrar un número.

=== "Windows"

    Instalad MongoDB Community Server con el MSI. Elegid «Complete» y dejad marcada «Install MongoD as a Service». Abrid «Servicios», buscad MongoDB y pulsad «Iniciar» si está detenido. Instalad también MongoDB Shell con su propio instalador y abrid otra terminal. [Guía para Windows](https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-windows/) · [Instalar mongosh](https://www.mongodb.com/docs/mongodb-shell/install/).

=== "macOS"

    Necesitáis [Homebrew](https://brew.sh/es/). Después:

    ```sh
    brew tap mongodb/brew
    brew update
    brew install mongodb-community@9.0
    brew services start mongodb-community@9.0
    ```

    Se instala también mongosh. Comprobad con `brew services list` que `mongodb-community@9.0` figura como `started`. [Guía para macOS](https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-os-x/).

=== "Linux"

    En Ubuntu, consultad vuestra versión con `cat /etc/os-release`. Seguid la guía para importar la clave y añadir el repositorio oficial correspondiente a esa versión. Ejecutad:

    ```sh
    sudo apt update
    sudo apt install -y mongodb-org
    sudo systemctl start mongod
    systemctl is-active mongod
    ```

    Debéis ver `active`. El paquete incluye mongosh. Para otra distribución, cambiad el selector de la [guía de instalación para Linux](https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-ubuntu/).

**Comprobación en los tres sistemas.** Ejecutad en la terminal:

```sh
mongosh "mongodb://127.0.0.1:27017" --eval "db.runCommand({ ping: 1 })"
```

**Debéis ver:**

```text
{ ok: 1 }
```

Con eso, podéis pasar al servidor.

### 2 · Situad el trabajo en el repositorio

Trabajad en el repositorio del estudio, en la rama de vuestra issue, creada desde `develop` actualizado. La **raíz** es la carpeta principal del repositorio, la que contiene `AGENTS.md`. Al final, el repositorio queda así:

<div class="dawfs-ciclo dawfs-ramas">
<svg viewBox="0 0 720 185" role="img" aria-labelledby="repo-t repo-d" xmlns="http://www.w3.org/2000/svg">
<title id="repo-t">Carpetas del repositorio</title>
<desc id="repo-d">En la raíz están las reglas y el README. client y server tienen dependencias y pruebas propias.</desc>
<path d="M360 45 V66 M120 83 V66 H600 V83 M360 66 V83" class="c-arco"/>
<rect x="240" y="5" width="240" height="38" rx="10" class="c-caja c-destacada"/>
<text x="360" y="29" class="c-titulo">Raíz del repositorio</text>
<rect x="8" y="83" width="224" height="80" rx="10" class="c-caja"/>
<text x="120" y="107" class="c-titulo">Ficheros compartidos</text>
<text x="120" y="128" class="c-sub">AGENTS.md · README.md</text>
<text x="120" y="149" class="c-sub">.gitignore · .nvmrc</text>
<rect x="248" y="83" width="224" height="80" rx="10" class="c-caja"/>
<text x="360" y="107" class="c-titulo">client/</text>
<text x="360" y="128" class="c-sub">package.json · vite.config.js</text>
<text x="360" y="149" class="c-sub">src/ · componentes y pruebas</text>
<rect x="488" y="83" width="224" height="80" rx="10" class="c-caja"/>
<text x="600" y="107" class="c-titulo">server/</text>
<text x="600" y="128" class="c-sub">package.json · .env.example</text>
<text x="600" y="149" class="c-sub">src/ · tests/</text>
</svg>
</div>

Las issues de servidor y cliente pueden avanzar en paralelo, cada una en su rama. Abrid la rama de la cata cuando las dos estén integradas en `develop`.

Añadid estas líneas al `.gitignore` de la raíz. Cubren las dependencias y la configuración local de los dos proyectos.

```gitignore
node_modules/
.env
```

### 3 · Montad el servidor {#el-servidor-por-dentro}

Desde la raíz, preparad el proyecto npm del servidor.

```sh
mkdir server
cd server
npm init -y
npm pkg set type=module
npm install express mongoose
npm install -D vitest supertest
npm init @eslint/config@latest
npm pkg set "scripts.dev=node --watch --env-file-if-exists=.env src/server.js" "scripts.lint=eslint ." "scripts.test=vitest run"
```

En el asistente de ESLint elegid JavaScript, detección de problemas, módulos ES, sin framework, sin TypeScript y entorno Node. Aceptad instalar las dependencias con npm. Comprobad que se ha creado un fichero cuyo nombre empieza por `eslint.config.`.

En el editor, cread `server/.env.example` con estos valores de ejemplo. Duplicadlo como `server/.env` para configurar vuestro ordenador.

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/cata
PORT=3000
```

Proponed a OpenCode el reparto de vuestro `AGENTS.md` y revisad juntos qué importará cada fichero antes de escribirlo. Cread estas piezas dentro de `server/src/`.

<div class="dawfs-ciclo dawfs-ramas">
<svg viewBox="0 0 720 202" role="img" aria-labelledby="piezas-t piezas-d" xmlns="http://www.w3.org/2000/svg">
<title id="piezas-t">Cómo decide Express quién responde</title>
<desc id="piezas-d">server.js arranca app.js. La ruta de salud llama al controlador y este consulta MongoDB con Mongoose. Si ninguna ruta coincide, el middleware de 404 pasa el error al manejador final.</desc>
<defs><marker id="piezas-flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="c-punta"/></marker></defs>
<path d="M135 40 H165" class="c-arco" marker-end="url(#piezas-flecha)"/>
<path d="M302 40 H332" class="c-arco" marker-end="url(#piezas-flecha)"/>
<path d="M473 40 H503" class="c-arco" marker-end="url(#piezas-flecha)"/>
<path d="M610 69 V107" class="c-arco" marker-end="url(#piezas-flecha)"/>
<path d="M402 69 V151 H333" class="c-arco" marker-end="url(#piezas-flecha)"/>
<path d="M181 151 H145" class="c-arco" marker-end="url(#piezas-flecha)"/>
<rect x="4" y="10" width="131" height="59" rx="10" class="c-caja"/>
<text x="69" y="34" class="c-titulo">server.js</text>
<text x="69" y="55" class="c-sub">arranca la app</text>
<rect x="170" y="10" width="132" height="59" rx="10" class="c-caja"/>
<text x="236" y="34" class="c-titulo">app.js</text>
<text x="236" y="55" class="c-sub">monta el router</text>
<rect x="337" y="10" width="136" height="59" rx="10" class="c-caja"/>
<text x="405" y="34" class="c-titulo">Router</text>
<text x="405" y="55" class="c-sub">GET /api/health</text>
<rect x="508" y="10" width="204" height="59" rx="10" class="c-caja"/>
<text x="610" y="34" class="c-titulo">Controlador</text>
<text x="610" y="55" class="c-sub">prepara la respuesta</text>
<rect x="508" y="112" width="204" height="59" rx="10" class="c-caja"/>
<text x="610" y="136" class="c-titulo">Mongoose</text>
<text x="610" y="157" class="c-sub">ping a MongoDB</text>
<rect x="181" y="122" width="147" height="59" rx="10" class="c-caja"/>
<text x="254" y="146" class="c-titulo">404</text>
<text x="254" y="167" class="c-sub">ruta desconocida</text>
<rect x="4" y="122" width="136" height="59" rx="10" class="c-caja"/>
<text x="72" y="146" class="c-titulo">Errores</text>
<text x="72" y="167" class="c-sub">respuesta JSON</text>
</svg>
</div>

| Fichero o carpeta | Qué tenéis que conectar |
|---|---|
| `config/` | Leed `process.env.MONGODB_URI` y `process.env.PORT` (3000 por defecto). Exportad la configuración y la función de conexión. |
| `controllers/health.js` | Exportad la función asíncrona `getHealth(req, res)`. Importad `mongoose` para consultar la conexión. |
| `routes/health.js` | Importad `Router` de Express y `{ getHealth }` de `../controllers/health.js`. Cread `const router = Router()`, registrad `router.get('/', getHealth)` y exportad `router` por defecto. |
| `app.js` | Cread `app` con `express()`. Importad el router de `./routes/health.js`, montadlo con `app.use('/api/health', router)` y exportad `app` por defecto. |
| `middlewares/` | Después del router, montad en `app.js` una función que pase a `next` un error con estado 404. Al final, montad el manejador `(err, req, res, next)` que responde en JSON con ese estado o 500. |
| `models/` | Aquí irán los esquemas cuando guardéis datos. Para el ping basta la conexión. |

Por ejemplo, en la función que recoge las rutas desconocidas podéis usar este fragmento. El manejador final lee `err.status` y devuelve un mensaje sin trazas. [Gestión de errores en Express](https://expressjs.com/en/guide/error-handling/)

```js
next(Object.assign(new Error('Route not found'), { status: 404 }))
```

**Arranque.** En `src/server.js`, importad `app` de `./app.js` y la configuración. El script `dev` carga el entorno. Comprobad la URI y esperad la conexión antes de abrir el puerto. Dentro de la función de conexión usaréis esta llamada.

```js
await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
```

Si falta la URI o falla la conexión inicial, mostrad en la terminal qué revisar y terminad con código 1. Guardad la URI fuera del mensaje. Tras conectar, llamad a `app.listen(port)` e indicad el puerto en la terminal.

**Debéis ver**, al ejecutar `npm run dev` desde `server/`, que la terminal se queda abierta y dice que se ha conectado a MongoDB y en qué puerto escucha. Los mensajes son los vuestros; por ejemplo:

```text
MongoDB connected
API listening on http://localhost:3000
```

Si en vez de eso el proceso termina con un mensaje sobre `MONGODB_URI` o sobre la conexión, id al paso 9.

### 4 · Comprobad la API por separado

Dentro de `getHealth`, comprobad que hay conexión abierta y ejecutad el ping dentro de un `try`.

```js
await mongoose.connection.db.command({ ping: 1 })
```

Solo tras recibir respuesta devolved **200** con `{ "status": "ok", "db": "up" }`. Si falta la conexión o el comando lanza un error, devolved **503** con `{ "status": "error", "db": "down" }`. Usad `res.status(...).json(...)` en ambos casos.

Con MongoDB activo, ejecutad `npm run dev` desde `server/`. Dejad esa terminal abierta. En otra, ejecutad `curl -i http://localhost:3000/api/health` (en PowerShell, `curl.exe`). **Debéis ver:**

```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
…

{"status":"ok","db":"up"}
```

Repetid con `curl -i http://localhost:3000/api/no-existe`. **Debéis ver** un 404 en JSON, no una página HTML (el texto del error es el vuestro):

```text
HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8
…

{"error":"Route not found"}
```

### 5 · Conectad la portada

En otra terminal, volved a la raíz. Cread el proyecto React en JavaScript. Si el asistente ofrece arrancarlo inmediatamente, dejad el arranque para después de configurarlo.

```sh
npm create vite@latest client -- --template react
cd client
npm install
npm install -D vitest jsdom @testing-library/react @testing-library/dom
npm pkg set "scripts.test=vitest run"
```

Mirad el script `lint` en `client/package.json`. Si ya ejecuta ESLint, conservad la configuración. Si falta o usa otra herramienta, ejecutad desde `client/` los dos comandos siguientes. En el asistente elegid JavaScript, detección de problemas, módulos ES, React, sin TypeScript y entorno navegador. Instalad las dependencias con npm.

```sh
npm init @eslint/config@latest
npm pkg set "scripts.lint=eslint ."
```

Comprobad que `npm run lint` termina sin errores. En `client/vite.config.js`, conservad el plugin de React e incorporad estas opciones dentro de `defineConfig`. Vitest usará `jsdom` para renderizar el componente en un navegador simulado. [Entornos de Vitest](https://vitest.dev/config/environment)

```js
server: {
  port: 5173,
  strictPort: true,
  proxy: { '/api': 'http://127.0.0.1:3000' }
},
test: { environment: 'jsdom' }
```

En `client/src/App.jsx`, importad `useEffect` y `useState` de React. Dentro del componente, guardad el mensaje en el estado. Lanzad la consulta al montar la portada.

```jsx
const [message, setMessage] = useState('Consultando la API…')
useEffect(() => {
  // Define loadHealth here, then call it.
  loadHealth()
}, [])
```

Completad `loadHealth` como función asíncrona. Dentro de un `try`, esperad `fetch('/api/health')` y después `response.json()`. El navegador pide la ruta al mismo origen que la portada. Vite la reenvía a Express y así evitáis problemas de CORS. Elegid el texto con `setMessage` y mostrad `{message}` junto al nombre del proyecto.

| Qué recibís | Qué se lee en la portada |
|---|---|
| 200 y `ok/up` | La API responde y MongoDB también. |
| 503 y `error/down` | La API responde, pero MongoDB no está disponible. |
| Estado o cuerpo inesperado, error de red o de lectura del JSON | No se ha podido consultar la API. |

Un 503 también resuelve la promesa de `fetch`. Comprobad el estado HTTP y los campos del cuerpo. Usad el tercer mensaje tanto para respuestas inesperadas como en el `catch`.

### 6 · Demostradlo desde el navegador

<div class="dawfs-ciclo dawfs-ramas">
<svg viewBox="0 0 720 94" role="img" aria-labelledby="procesos-t procesos-d" xmlns="http://www.w3.org/2000/svg">
<title id="procesos-t">Qué dejáis en marcha</title>
<desc id="procesos-d">MongoDB es un servicio local. Express y Vite se ejecutan en dos terminales distintas. Los tres deben estar activos para ver la respuesta correcta.</desc>
<rect x="6" y="5" width="228" height="80" rx="10" class="c-caja"/>
<text x="120" y="29" class="c-titulo">MongoDB · 27017</text>
<text x="120" y="50" class="c-sub">Servicio del sistema</text>
<text x="120" y="71" class="c-sub">En segundo plano</text>
<rect x="246" y="5" width="228" height="80" rx="10" class="c-caja"/>
<text x="360" y="29" class="c-titulo">Express · 3000</text>
<text x="360" y="50" class="c-sub">Terminal 1 en server/</text>
<text x="360" y="71" class="c-sub">npm run dev</text>
<rect x="486" y="5" width="228" height="80" rx="10" class="c-caja"/>
<text x="600" y="29" class="c-titulo">Vite · 5173</text>
<text x="600" y="50" class="c-sub">Terminal 2 en client/</text>
<text x="600" y="71" class="c-sub">npm run dev</text>
</svg>
</div>

Arrancad Vite con `npm run dev` desde `client/`. **Debéis ver:**

```text
  VITE v…  ready in … ms

  ➜  Local:   http://localhost:5173/
```

1. Abrid `http://localhost:5173` y las herramientas de desarrollo (F12 o el menú del navegador). En **Red**, recargad la portada y seleccionad la petición `health`. Comprobad la URL en el puerto 5173, el estado 200 y el JSON en **Respuesta**. ¿Coincide con el mensaje?
2. Dejad Express y Vite abiertos. Parad MongoDB desde Servicios en Windows, con `brew services stop mongodb-community@9.0` en macOS o con `sudo systemctl stop mongod` en Ubuntu. Recargad. Debéis ver el 503 en Red y el segundo mensaje.
3. Pulsad Ctrl+C en la terminal de Express y recargad. Vite sigue sirviendo la portada. Ahora debe aparecer el tercer mensaje. Arrancad MongoDB como en el paso 1 y después Express. Recargad hasta comprobar el 200.

**Debéis ver** estas tres portadas, con el nombre de vuestra aplicación:

<div class="dawfs-ciclo dawfs-ramas">
<svg viewBox="-2 0 724 200" role="img" aria-labelledby="portada-t portada-d" xmlns="http://www.w3.org/2000/svg">
<title id="portada-t">La portada en sus tres estados</title>
<desc id="portada-d">Con todo en marcha, la portada dice que la API y MongoDB responden. Con MongoDB parado, que la API responde pero MongoDB no está disponible. Con Express parado, que no se ha podido consultar la API.</desc>
<rect x="0" y="10" width="228" height="150" rx="12" class="c-caja c-destacada"/>
<path d="M0,38 L228,38" class="c-arco" style="stroke-width:1.5"/>
<text x="14" y="29" class="c-item-s">localhost:5173</text>
<text x="114" y="76" class="c-titulo">Vuestra app</text>
<text x="114" y="110" class="c-sub">La API responde</text>
<text x="114" y="130" class="c-sub">y MongoDB también.</text>
<text x="114" y="186" class="c-etiqueta">todo en marcha · 200</text>
<rect x="246" y="10" width="228" height="150" rx="12" class="c-caja"/>
<path d="M246,38 L474,38" class="c-arco" style="stroke-width:1.5"/>
<text x="260" y="29" class="c-item-s">localhost:5173</text>
<text x="360" y="76" class="c-titulo">Vuestra app</text>
<text x="360" y="110" class="c-sub">La API responde, pero</text>
<text x="360" y="130" class="c-sub">MongoDB no está disponible.</text>
<text x="360" y="186" class="c-etiqueta">MongoDB parado · 503</text>
<rect x="492" y="10" width="228" height="150" rx="12" class="c-caja"/>
<path d="M492,38 L720,38" class="c-arco" style="stroke-width:1.5"/>
<text x="506" y="29" class="c-item-s">localhost:5173</text>
<text x="606" y="76" class="c-titulo">Vuestra app</text>
<text x="606" y="110" class="c-sub">No se ha podido</text>
<text x="606" y="130" class="c-sub">consultar la API.</text>
<text x="606" y="186" class="c-etiqueta">Express parado · 500</text>
</svg>
</div>

**Y en la pestaña Red**, en la petición `health`:

| Situación | Dirección | Estado | Respuesta | Terminal de Vite |
|---|---|---|---|---|
| Todo en marcha | `http://localhost:5173/api/health` | `200` | `{"status":"ok","db":"up"}` | Nada |
| MongoDB parado | La misma | `503` | `{"status":"error","db":"down"}` | Nada |
| Express parado | La misma | `500` | Vacía | `http proxy error: /api/health` y `ECONNREFUSED` |

Si la dirección apunta a `localhost:3000` en vez de a `5173`, el `fetch` no usa la ruta relativa y no pasa por el proxy. Volved a arrancar MongoDB y después Express, y recargad hasta ver otra vez el 200.

### 7 · Dejad pruebas que otra persona pueda repetir

**Servidor.** Cread `server/tests/health.test.js`. Importad los hooks, `it` y las aserciones que uséis desde `vitest`, `request` desde `supertest`, Mongoose y la aplicación desde `../src/app.js`. En `beforeAll`, esperad la conexión a `mongodb://127.0.0.1:27017/cata_test`. En `afterAll`, esperad `mongoose.disconnect()`. Dentro del caso correcto, enviad la petición a la aplicación.

```js
await request(app).get('/api/health')
  .expect(200, { status: 'ok', db: 'up' })
```

En otro fichero de prueba, importad la aplicación sin abrir la conexión. Exigid el 503 y el cuerpo de error. Podéis ejecutar ambas pruebas con MongoDB activo y Express cerrado.

**Cliente.** Cread `client/src/App.test.jsx`. Importad `App` de `./App.jsx` y `render`, `screen` y `cleanup` de `@testing-library/react`. Desde `vitest`, importad `it`, `expect`, `vi` y `afterEach`. Antes de renderizar, simulad la caída de la API.

```jsx
vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
render(<App />)
expect(await screen.findByText('No se ha podido consultar la API.')).toBeTruthy()
```

En `afterEach`, llamad a `cleanup()` y `vi.unstubAllGlobals()`. Ejecutad `npm test` y `npm run lint` en **cada carpeta**. Incluid ambos `package-lock.json` en el repositorio.

**Debéis ver**, en cada carpeta:

```text
$ npm test
 ✓ …
 Test Files  2 passed (2)
      Tests  2 passed (2)

$ npm run lint
```

`npm run lint` no muestra ningún problema. Si aparece `failed` en las pruebas o una lista de problemas en el linter, la cata no está terminada.

**Clon limpio.** Anotad en el `README` los requisitos, el ping, la copia de `.env.example`, los comandos con sus carpetas y el resultado esperado. Al cerrar el sprint, otra persona clonará `main` en una carpeta nueva. Siguiendo solo el `README`, debe ejecutar `npm ci`, `npm run lint` y `npm test` en ambos proyectos, arrancarlos y comprobar la portada. Que deje el resultado en la issue.

### 8 · Repasad todo antes de darla por terminada {#comprobad-que-todo-funciona}

Es la lista que sigue la persona que reproduce la cata desde un clon limpio y la que enseñáis en la review. Cada comprobación tiene su ejemplo en su paso. Lo que tiene que coincidir es el **código de estado** y el **JSON**; los mensajes de la terminal son los vuestros.

1. `mongosh … ping` devuelve `{ ok: 1 }`. [Paso 1](#1-instalad-lo-necesario-en-cada-ordenador)
2. `npm run dev` en `server/` se conecta a MongoDB y escucha en el 3000. [Paso 3](#el-servidor-por-dentro)
3. `curl -i http://localhost:3000/api/health` da `200` y `{"status":"ok","db":"up"}`. [Paso 4](#4-comprobad-la-api-por-separado)
4. `curl -i http://localhost:3000/api/no-existe` da `404` en JSON. [Paso 4](#4-comprobad-la-api-por-separado)
5. `npm run dev` en `client/` sirve `http://localhost:5173`. [Paso 6](#6-demostradlo-desde-el-navegador)
6. La portada muestra el mensaje correcto con todo en marcha, con MongoDB parado y con Express parado. [Paso 6](#6-demostradlo-desde-el-navegador)
7. En la pestaña Red, `/api/health` da `200`, `503` y `500` en esos tres casos. [Paso 6](#6-demostradlo-desde-el-navegador)
8. `npm test` y `npm run lint` pasan en `server/` y en `client/`. [Paso 7](#7-dejad-pruebas-que-otra-persona-pueda-repetir)

### 9 · Si la cata falla

| Qué observáis | Qué comprobar |
|---|---|
| La terminal no encuentra `mongosh` | Revisad la instalación del shell y su carpeta en el PATH. Abrid otra terminal. |
| El ping local falla | Arrancad el servicio MongoDB y repetid el ping al puerto 27017. |
| `EADDRINUSE` | Mirad qué puerto está ocupado y cerrad la instancia duplicada. |
| `ECONNREFUSED` en Vite | Probad la ruta directamente en el 3000. Revisad la terminal de Express y el destino del proxy. |
| Error CORS | En Red, comprobad que el navegador pide la URL relativa al 5173. |
| Falta `MONGODB_URI` | Comprobad el nombre de `server/.env` y ejecutad `npm run dev` desde `server/`. |
| Fallo al arrancar o 503 | Comparad la URI con el host y puerto del ping. Si Express terminó, volved a arrancarlo tras MongoDB. |
| El 3000 da JSON y el 5173 devuelve HTML o 404 | Revisad el prefijo `/api` del proxy y la ruta montada en Express. |

## La base de datos también se diseña por partes

Durante años la regla fue *primero se diseña toda la base de datos y después se programa*. Tenía sentido cuando cambiar el esquema a mitad de proyecto rompía media aplicación. Hoy, en los equipos que trabajan por iteraciones, la base de datos **evoluciona con la aplicación**: no se diseña entera al principio, pero tampoco se improvisa.

- **Cuándo lo necesitaréis:** en el sprint 1, para el mapa de datos, y en cada funcionalidad que guarde o consulte datos.

### Qué dicen las referencias

- **Martin Fowler y Pramod Sadalage** ([*Evolutionary Database Design*](https://www.martinfowler.com/articles/evodb.html)): si los requisitos cambian durante el proyecto, una fase larga de diseño inicial es poco práctica. El diseño de la base de datos es un proceso continuo: cambios pequeños, guardados en el control de versiones y probados.
- **Scott Ambler** ([*Agile Data Modeling*](https://agiledata.org/essays/agileDataModeling.html)): al principio basta un modelo *muy ligero* con las entidades principales y sus relaciones, sin atributos. En cada iteración se modela solo lo que pide esa funcionalidad. Avisa también del coste: cambiar el esquema puede obligar a adaptar los datos que ya existen, y sin pruebas no se puede hacer con seguridad.
- **MongoDB** ([modelado de datos](https://www.mongodb.com/docs/manual/data-modeling/) y [proceso de diseño](https://www.mongodb.com/docs/manual/data-modeling/schema-design-process/)): el esquema es flexible y se puede añadir un campo sin tocar los documentos que ya hay. La regla de oro es *lo que se consulta junto, se guarda junto*. Por eso se diseña a partir de **cómo usa los datos la aplicación**, no de una lista de tablas.

### Lo que se decide al principio y lo que se deja para después

| Al principio: el mapa de datos | Sprint a sprint |
|---|---|
| Las entidades principales y sus relaciones | Los campos de cada entidad |
| Si cada relación se **incrusta** o se **enlaza**, según cómo se consulta | Las validaciones (`required`, `enum`, longitudes…) |
| **De quién es cada dato**: todo documento privado lleva a su usuario | Los índices, cuando una consulta lo pida |

Lo de la primera columna es caro de cambiar después. Pasar de incrustar a enlazar, o añadir el usuario propietario cuando ya hay diez rutas que no lo tienen en cuenta, obliga a rehacer modelos, controladores y pruebas.

### Un ejemplo: el préstamo de material del taller

El mismo ejemplo de las diapositivas de la UD0. El **mapa de datos** del sprint 1 sería:

- **Usuario**, **Material** y **Préstamo**. Un préstamo es de un usuario y de un material.
- El préstamo **enlaza** al material, porque el catálogo se consulta por separado y el material cambia (su estado, su ubicación).
- La **devolución va incrustada** en el préstamo, porque siempre se consulta junto a él.
- El préstamo **guarda a su usuario**. Cuando haya autenticación, la API lo usará para filtrar y comprobar el permiso: así cada persona ve solo los suyos.

Y la base de datos crece con las funcionalidades:

| Funcionalidad | Cambio en la base de datos |
|---|---|
| Ver el catálogo | Colección `materials`: nombre y categoría |
| Registrarse e iniciar sesión | Colección `users`: correo, *hash* de la contraseña (con sal, con una función específica para contraseñas) y rol |
| Pedir un préstamo | Colección `loans`: usuario, material, fecha de inicio y fecha límite |
| Devolver el material | `loans` gana el campo `returnedAt`. Si los préstamos antiguos no lo tienen porque nunca se devolvieron, su ausencia significa «sin devolver» y no hay que migrar nada |
| Avisar de los retrasos | Un índice sobre la fecha límite, porque ahora se consulta por ella |

### Cómo cambiar el esquema sin romper nada

- **En Mongoose el esquema sí existe: vive en el código**, en `models/`. Cada cambio va en una pull request y se revisa como cualquier otro.
- **Añadir es barato.** Un campo nuevo, opcional o con valor por defecto, no rompe los documentos que ya hay. Ojo: el valor por defecto del modelo no se escribe solo en los documentos ya guardados; comprobad qué leerá la API cuando el campo falte.
- **Cambiar cuesta.** Renombrar un campo, cambiarle el tipo o pasar de incrustar a enlazar obliga a adaptar los datos que ya existen.
- **Mientras desarrolláis, los datos son de prueba.** Tened un script que borre la base de datos y la vuelva a cargar con datos ficticios. Si cambia la forma de los datos, se vuelve a ejecutar y listo.
- **Desde el despliegue hay datos que no se pueden perder.** A partir de ahí, solo cambios que añaden, o un script que adapte los documentos antiguos, probado antes en local.

**Con el agente, empezad por las consultas.** No le pidáis «hazme el modelo de préstamos». Contadle qué pantalla vais a hacer y qué datos muestra: «en la lista de mis préstamos se ve el nombre del material y si está devuelto». A partir de ahí, que os proponga qué incrustar y qué enlazar, y que os explique por qué.

- **Para saber más:**
    - MongoDB: [incrustar o enlazar](https://www.mongodb.com/docs/manual/data-modeling/concepts/embedding-vs-references/).
    - Mongoose: [esquemas](https://mongoosejs.com/docs/guide.html) y [validación](https://mongoosejs.com/docs/validation.html).
