# Sprint 1 · El estudio, listo para construir {: .sr-only }

<div class="dawfs-head" markdown>
<span class="title">Sprint 1 · El estudio, listo para construir</span>
</div>

## Qué es este sprint

Un sprint **corto**, de cinco días, en el que **no se construye ninguna funcionalidad de la aplicación**. Se prepara el terreno para que, a partir del sprint 2, todo el estudio construya sobre la misma base y sin tropezar con la instalación.

Al terminar el sprint:

- **Cada persona** tiene su agente (OpenCode) funcionando y sus sesiones llegan al registro.
- **El repositorio** tiene las reglas del estudio: instrucciones del agente, plantillas de issue y pull request y `main` y `develop` protegidas.
- **El proyecto se pone en marcha** en el ordenador de cualquiera del estudio siguiendo el `README`: el servidor (Express) y la página de inicio (React) se abren sin errores, y las pruebas y el linter pasan.
- **La cata funciona**: la página de React llama a la API, la API consulta MongoDB y la respuesta vuelve a la pantalla.
- **El plan de sprints** está hecho: todo vuestro MVP en issues, repartidas entre los sprints 2 y 9.

Con el agente, montar el proyecto es rápido. Lo que lleva tiempo es entender qué se ha montado. Si cada persona entiende su parte, el sprint 2 irá rodado.

---

## Fechas

- **Vie 27/11** · en clase: planning y taller (entorno, issues y primera pull request).
- **Mar 1/12** · 23:59: cierre y **entrega calificable**: todo el sprint integrado en `develop` y el PR de cierre a `main`, con la etiqueta `sprint-1`.
- **Mié 2/12** · en clase: review del sprint 1 y arranque del sprint 2.

El calendario completo, los roles y las reglas del flujo y del agente están en [Sprints](index.md).

---

## Roles de este sprint

Decidid hoy quién es **Product Owner** y quién **Scrum Master** en este sprint. El Product Owner se encarga de la issue 6: el backlog y el plan de sprints.

---

## Las tareas del sprint

Seis issues. Con cuatro personas, cada una lleva una de las issues 2 a 5. Con tres, alguien lleva dos. La 1 es de todos y la 6 es del Product Owner con todo el equipo.

| # | Issue | Quién | Está hecha cuando… |
|:---:|---|---|---|
| 1 | **Entorno de cada persona** | Todos | Cada persona ha pegado en la issue la salida correcta de `comprobar-registro.mjs` y el *ping* a su MongoDB |
| 2 | **Reglas del estudio** | 1 o 2 personas | `AGENTS.md`, skills, plantillas de GitHub y ramas protegidas, en `develop` |
| 3 | **Servidor** | 1 persona | Express se conecta a MongoDB, `/api/health` responde y pasa pruebas y linter |
| 4 | **Cliente** | 1 persona | React arranca con el proxy a la API y pasa pruebas y linter |
| 5 | **La cata** | 1 persona | La portada muestra el estado de la API y de MongoDB, y otra persona lo reproduce desde un clon limpio |
| 6 | **Backlog y plan de sprints** | Product Owner + equipo | Todo el MVP está en issues repartidas por sprints, y las del sprint 2 están listas |

Cada issue sigue [el flujo del estudio](index.md#las-ramas). Nadie integra su propia pull request.

### 1 · Entorno de cada persona

Cada persona, en **su** ordenador y con **su** fichero del correo de alta: [Trabajar con el agente · instalación](../agente.md#instalacion).

- [ ] Los 7 pasos de la instalación hechos.
- [ ] La salida de `comprobar-registro.mjs` con «✅ Tu registro funciona», pegada como comentario en la issue.
- [ ] Node 24 y MongoDB con mongosh instalados, siguiendo el [paso 1 de la guía de la cata](../../ud1/index.md#1-instalad-lo-necesario-en-cada-ordenador). Pegad también en la issue el `ok: 1` de `mongosh "mongodb://127.0.0.1:27017" --eval "db.runCommand({ ping: 1 })"`.

### 2 · Reglas del estudio

Las piezas 1 a 5 de [lo del estudio](../agente.md#estudio), cada una con sus mínimos y su pull request revisada por otra persona:

- [ ] **1 · `AGENTS.md`**, puesto a prueba: en una sesión nueva, el agente cita una convención del estudio y, ante una issue con una decisión pendiente, carga `metodo-dawfs` y pregunta antes de tocar nada.
- [ ] **2 · La skill de método** `metodo-dawfs` y las que hayáis elegido (buenas prácticas de cada parte y seguridad), justificadas en `FUENTES.md`, y el agente las reconoce.
- [ ] **3 · `opencode.json`**.
- [ ] **4 · Las plantillas** de issue «Funcionalidad» y de pull request.
- [ ] **5 · `main` y `develop` protegidas.**

### 3 · Servidor

Pasos [3](../../ud1/index.md#el-servidor-por-dentro) y [4](../../ud1/index.md#4-comprobad-la-api-por-separado) de la guía de la cata, y las pruebas del servidor del [paso 7](../../ud1/index.md#7-dejad-pruebas-que-otra-persona-pueda-repetir). Estructura de `server/` según el `AGENTS.md` (`routes/`, `controllers/`, `models/`, `middlewares/`, `config/`).

- [ ] `npm run dev` arranca Express **después** de conectarse a MongoDB con la URI de `server/.env`. Si falta la variable o no conecta, el servidor termina con un mensaje claro.
- [ ] `server/.env.example` con las variables necesarias, **sin valores reales**. `.env` y `node_modules/` en el `.gitignore`.
- [ ] `GET /api/health` hace un *ping* real a MongoDB y responde:
    - `200` con `{ "status": "ok", "db": "up" }` si la base de datos responde.
    - `503` con `{ "status": "error", "db": "down" }` si no responde.
- [ ] Middleware central de errores: una ruta que no existe devuelve `404` en JSON.
- [ ] Una prueba con Vitest y Supertest comprueba el `200` de `/api/health` y otra el `503`.
- [ ] `npm test` y `npm run lint` pasan.

### 4 · Cliente

La primera parte del [paso 5 de la guía](../../ud1/index.md#5-conectad-la-portada): crear el cliente y configurarlo.

- [ ] `client/` con React + Vite. `npm run dev` muestra la página de inicio con el nombre del proyecto.
- [ ] En `vite.config.js`, el proxy de `/api` hacia `http://127.0.0.1:3000`.
- [ ] Vitest con `jsdom` y Testing Library, y al menos una prueba real de un componente.
- [ ] `npm test` y `npm run lint` pasan.

### 5 · La cata

La cata es la prueba de que **todas las piezas se comunican de verdad**. Se hace cuando el servidor y el cliente ya están en `develop`: la portada del [paso 5](../../ud1/index.md#5-conectad-la-portada), la demostración del [paso 6](../../ud1/index.md#6-demostradlo-desde-el-navegador) y la prueba y el clon limpio del [paso 7](../../ud1/index.md#7-dejad-pruebas-que-otra-persona-pueda-repetir). Cada paso termina con lo que tenéis que ver, y el [paso 8](../../ud1/index.md#comprobad-que-todo-funciona) lo repasa todo. Si algo falla, el [paso 9](../../ud1/index.md#9-si-la-cata-falla).

- [ ] Al cargar, la portada pide `/api/health` y muestra uno de estos mensajes, nunca una pantalla en blanco:
    - «La API responde y MongoDB también».
    - «La API responde, pero MongoDB no está disponible».
    - «No se ha podido consultar la API».
- [ ] Las ocho comprobaciones del [paso 8](../../ud1/index.md#comprobad-que-todo-funciona) coinciden con los ejemplos de cada paso: la portada en sus tres estados y la pestaña Red con el 200, el 503 y el error con Express parado.
- [ ] Una prueba del cliente comprueba el mensaje cuando la API no responde.
- [ ] El `README` explica cómo arrancar el proyecto desde cero. **Otra persona del estudio**, desde un clon limpio y siguiendo solo el `README`, ha ejecutado `npm ci`, `npm run lint` y `npm test` en `client/` y en `server/`, ha arrancado las dos partes y ha visto la portada. Lo deja escrito en la issue.
- [ ] Habéis dejado preparada la issue «Automatizar las comprobaciones del proyecto» como primera tarea técnica del sprint 2. Será la pieza 6 de [lo del estudio](../agente.md#ci).

**Lo que tenéis que ver:**

| Dónde | Qué se ve |
|---|---|
| Terminal de `server/` (`npm run dev`) | El servidor se ha conectado a MongoDB y escucha en el 3000 |
| Otra terminal · `curl -i http://localhost:3000/api/health` | `200` y `{ "status": "ok", "db": "up" }` |
| Navegador · `http://localhost:5173` (`npm run dev` en `client/`) | La portada con el nombre de vuestra aplicación y «La API responde y MongoDB también» |
| `npm test` y `npm run lint` en las dos carpetas | Pruebas en verde y ningún error |

### 6 · Backlog y plan de sprints

Qué construís y en qué orden lo decidís vosotros, a partir del MVP de vuestra propuesta.

- [ ] **El backlog:** todo el MVP en issues con la plantilla «Funcionalidad» (quién, qué necesita, criterios de aceptación y un caso de error). Si ya tenéis issues por capas (base de datos, frontend…), convertidlas en funcionalidades completas.
- [ ] **El mapa de datos:** las entidades principales y sus relaciones, si cada relación se incrusta o se enlaza (y la consulta que lo justifica) y qué datos son de cada usuario. Sin campos: esos llegan en cada sprint con la funcionalidad que los necesita. Cómo hacerlo, con un ejemplo, en [The Engine Room](../../ud1/index.md#la-base-de-datos-tambien-se-disena-por-partes).
- [ ] **El campo Sprint** que creasteis en la UD0, con sus iteraciones ajustadas a las fechas del [calendario](index.md#calendario): el sprint 1 va de viernes a martes y el 4 dura hasta el 7/1.
- [ ] **El plan:** cada issue asignada a un sprint, del 2 al 9.
- [ ] **Las issues del sprint 2**, listas para empezar el miércoles 2/12 y revisadas por todo el estudio antes del cierre.

Tres reglas para el plan:

- **Cada sprint termina con algo que funciona**: pantalla, API y base de datos, no una capa suelta.
- **Cada sprint se califica**: comprometed lo que de verdad podéis terminar.
- **El sprint 9 es para cerrar**: casos de error, pruebas y documentación. No se empieza nada nuevo.

---

## Cómo se revisa

**El miércoles 2/12**, antes de la clase, el profesor revisa en cada repositorio:

- Lo que hay en `main` y en `develop`.
- Las pull requests, con su revisión y aprobación.
- Las comprobaciones locales de cliente y servidor y la issue «Automatizar las comprobaciones del proyecto» preparada para el sprint 2.
- Que haya sesiones registradas de cada persona.

**En la clase del miércoles 2/12**, en la sprint review, cada estudio enseña en dos minutos la cata funcionando **desde un clon limpio de `main`**.

Lo que no esté terminado pasa al sprint 2 tras montar la CI, y ese tiempo se resta a la primera funcionalidad.

### Definición de hecho

- [ ] Las seis issues cerradas mediante pull requests revisadas y aprobadas por otra persona.
- [ ] `main` y `develop` protegidas, las comprobaciones locales de cliente y servidor superadas y el PR de cierre de `develop` a `main` integrado.
- [ ] Cada persona tiene sesiones registradas y al menos una pull request suya o una revisión hecha.
- [ ] La cata funciona desde un clon limpio de `main` siguiendo el `README`.
- [ ] El plan de sprints en el tablero, con las issues del sprint 2 listas.

