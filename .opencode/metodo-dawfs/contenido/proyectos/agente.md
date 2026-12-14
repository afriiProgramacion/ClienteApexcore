# Trabajar con el agente {: .sr-only }

<div class="dawfs-head" markdown>
<span class="title">Trabajar con el agente</span>
</div>

<p class="dawfs-lema">OpenCode para diseñar y programar, Langfuse para dejar constancia de cómo lo hacéis.</p>

Todo el proyecto se diseña y se desarrolla con **OpenCode**, un agente de programación que trabaja en vuestro terminal y sobre vuestro repositorio. Cada sesión queda registrada en **Langfuse**, el servidor de registro del módulo.

!!! warning "Sin registro, no se evalúa"
    Uso **obligatorio**: no se evalúa el código ni la funcionalidad diseñados o desarrollados sin este sistema. El registro sirve para seguir el diseño y las decisiones del proyecto. **No se evalúa** el número de prompts ni el tiempo de conversación.

## Las piezas: lo tuyo y lo del estudio {#piezas}

Una imagen para entender las piezas:

- **OpenCode** es el programa: el ayudante que trabaja en vuestro terminal.
- **El modelo** es su cerebro: la inteligencia artificial que piensa las respuestas.
- **El repositorio** son las normas de la casa: lo que comparte todo el estudio.
- **Langfuse** es el cuaderno de bitácora: donde queda registrado lo que hacéis.

La configuración del agente tiene dos partes. Una está en **tu ordenador** y es personal. La otra está en **el repositorio** y es igual para todo el estudio. Cuando abres OpenCode en la carpeta del proyecto, junta las dos.

<div class="dawfs-ciclo dawfs-partes">
<svg viewBox="-2 -2 684 384" role="img" aria-labelledby="partes-t partes-d" xmlns="http://www.w3.org/2000/svg">
<title id="partes-t">Las dos partes de la configuración del agente</title>
<desc id="partes-d">En tu ordenador, una vez por persona: OpenCode, tu clave de Langfuse y tu cuenta del modelo. En el repositorio, una vez por estudio: las reglas del agente en AGENTS.md, las skills y la configuración común en opencode.json, que activa el registro. Al abrir OpenCode en la carpeta del proyecto, se juntan las dos partes.</desc>
<defs><marker id="partes-flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="c-punta"/></marker></defs>
<rect x="0" y="0" width="310" height="236" rx="14" class="c-caja"/>
<text x="155.0" y="32" class="c-titulo">Tu ordenador</text>
<text x="155.0" y="54" class="c-sub">una vez por persona</text>
<text x="24" y="92" class="c-item"><tspan class="c-item-t">OpenCode</tspan></text>
<text x="24" y="108" class="c-item-s c-plano">el programa</text>
<text x="24" y="128" class="c-item"><tspan class="c-item-t">Tu clave de Langfuse</tspan></text>
<text x="24" y="144" class="c-item-s">opencode-langfuse.json, personal</text>
<text x="24" y="164" class="c-item"><tspan class="c-item-t">Tu cuenta del modelo</tspan></text>
<text x="24" y="180" class="c-item-s c-plano">cada uno, la suya</text>
<rect x="370" y="0" width="310" height="236" rx="14" class="c-caja"/>
<text x="525.0" y="32" class="c-titulo">El repositorio</text>
<text x="525.0" y="54" class="c-sub">una vez por estudio</text>
<text x="394" y="92" class="c-item"><tspan class="c-item-t">Las reglas del agente</tspan></text>
<text x="394" y="108" class="c-item-s">AGENTS.md</text>
<text x="394" y="128" class="c-item"><tspan class="c-item-t">Las skills</tspan></text>
<text x="394" y="144" class="c-item-s">.opencode/skills/</text>
<text x="394" y="164" class="c-item"><tspan class="c-item-t">La configuración común</tspan></text>
<text x="394" y="180" class="c-item-s">opencode.json: activa el registro</text>
<text x="394" y="200" class="c-item"><tspan class="c-item-t">Plantillas e integración continua</tspan></text>
<text x="394" y="216" class="c-item-s">.github/</text>
<path d="M155.0,242 L260,292" class="c-arco" marker-end="url(#partes-flecha)"/>
<path d="M525.0,242 L420,292" class="c-arco" marker-end="url(#partes-flecha)"/>
<rect x="190" y="300" width="300" height="78" rx="14" class="c-caja c-destacada"/>
<text x="340.0" y="333" class="c-titulo">OpenCode, cada día</text>
<text x="340.0" y="356" class="c-sub">abierto en la carpeta del proyecto: junta las dos</text>
</svg>
</div>

### En el repositorio: lo de todo el estudio

**Las reglas del agente (`AGENTS.md`).** Un documento de texto en la carpeta principal del proyecto. Cada vez que abrís OpenCode en el proyecto, el agente lo lee antes de hacer nada. Es el reglamento que se le da a un compañero nuevo: aquí trabajamos así, primero preguntas, propones un plan, programas en cambios pequeños lo que se aprueba y explicas lo que haces. Está en el repositorio para que todo el estudio tenga el mismo agente con las mismas normas.

**Las skills (`.opencode/skills/`).** Manuales de consulta especializados que el agente tiene a mano. No los lee siempre, solo cuando la tarea encaja: al empezar ve la descripción de cada uno y, si le pedís un formulario, abre el de buenas prácticas web. Al estar en el repositorio, quien lo clona ya los tiene.

**La configuración común (`opencode.json` del proyecto).** Los ajustes de OpenCode que tienen que ser iguales para todo el estudio. El más importante: **activa el registro en Langfuse**, así que se registra lo que hacéis con OpenCode en el proyecto y nada más. También irán aquí las reglas de seguridad. El modelo no va aquí: cada persona elige el suyo.

Cómo se prepara cada una: [Lo del estudio](#estudio).

### En tu ordenador: lo personal

Todo esto va en una carpeta oculta de tu ordenador, la **carpeta de configuración** de OpenCode (`~/.config/opencode/`), que no tiene nada que ver con el proyecto.

**Tu clave de Langfuse (`opencode-langfuse.json`).** El fichero que te llegó por correo. Lleva tu identificación en el registro: quién eres y en qué estudio estás. Nunca va al repositorio: si estuviera ahí, otra persona podría usarla y su trabajo aparecería como tuyo. Es como una tarjeta de fichar: cada uno lleva la suya.

**Tu modelo.** OpenCode por sí solo no piensa: se conecta a un modelo de inteligencia artificial de algún proveedor. Cada persona elige el que prefiera y, si hace falta, inicia sesión con su cuenta ([paso 7](#modelo)).

**Dos ficheros con el mismo nombre.** Puede haber dos `opencode.json`: el del proyecto, con la configuración común y el registro, y uno personal en tu carpeta de configuración, solo si quieres ajustes tuyos. OpenCode combina los dos y, si dicen cosas distintas, manda el del proyecto. El personal **no activa el registro** y nunca se sube al repositorio.

## Qué se registra

Langfuse guarda lo que ocurre en vuestras sesiones de OpenCode: lo que le pedís al agente, sus respuestas, los ficheros que lee o modifica y los comandos que ejecuta. Cada persona tiene su identificador y cada estudio, su proyecto en Langfuse. Podéis consultar vuestro registro, pero no borrarlo ni modificarlo.

**Lo que escribís queda guardado.** No peguéis contraseñas, claves, cadenas de conexión ni datos personales reales. El `.env` no se sube nunca al repositorio y no se le enseña al agente.

## Registrar solo el proyecto {#solo-proyecto}

Al principio, el registro se activaba en vuestro ordenador: Langfuse guardaba todo lo que hacíais con OpenCode, en cualquier carpeta, también lo que no era del proyecto. **Ahora se activa en el repositorio**: solo se registra lo que hacéis con OpenCode en la carpeta del proyecto y en sus subcarpetas, como `client/` o `server/`. Vuestra clave sigue en el mismo sitio de vuestro ordenador.

### Si ya lo tenéis funcionando {#solo-proyecto-cambiar}

Hacedlo en este orden, para no quedaros ni un momento sin registro.

**1 · Activad el registro en el repositorio.** Una persona del estudio añade la línea `plugins` al `opencode.json` de la raíz del repositorio, con su issue, su rama y su pull request, como cualquier otro cambio ([pieza 3](#opencode-json)):

```json title="opencode.json"
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["@langfuse/opencode-observability-plugin@0.7.0"]
}
```

Cuando esté integrada en `develop`, cada persona la trae a su ordenador. Si trabajáis en otra rama, traedla también a ella:

```sh
git switch develop
git pull
git switch <vuestra-rama>
git merge develop
```

Seguid solo cuando el `merge` termine sin conflictos.

**2 · Desactivad el registro en vuestro ordenador.** Si vuestro `opencode.json` personal solo tiene el `$schema` y la línea `plugins`, como el que se creaba con el correo de alta, borradlo:

=== "macOS y Linux"

    ```sh
    rm ~/.config/opencode/opencode.json
    ```

=== "Windows (PowerShell)"

    ```powershell
    Remove-Item $HOME\.config\opencode\opencode.json
    ```

Si le añadisteis otros ajustes, como el modelo, no lo borréis: abridlo y quitad solo la línea `plugins`. Si lo renombrasteis a `opencode.json.off` con el aviso anterior, ya está desactivado: podéis borrar el `.off` y olvidaros de los comandos de activar y desactivar. Si ese `.off` tenía ajustes vuestros, devolvedle su nombre (`opencode.json`) y quitad solo la línea `plugins`. **No toquéis `opencode-langfuse.json`**: es vuestra clave y se queda donde está.

**3 · Reiniciad OpenCode.**

```sh
opencode service restart
```

**4 · Comprobad el registro** como se explica [más abajo](#comprobar-el-registro).

### Si todavía no lo tenéis {#solo-proyecto-instalar}

Seguid la [instalación en vuestro ordenador](#instalacion): ya está preparada para registrar solo el proyecto. Instaláis OpenCode, guardáis vuestra clave en la carpeta de configuración y reiniciáis, pero **no creáis un `opencode.json` personal con el plugin**. El registro lo activa el `opencode.json` del repositorio: si vuestro estudio todavía no ha añadido la línea `plugins`, que lo haga una persona, como en el paso 1 del apartado anterior.

### Comprobar el registro {#comprobar-el-registro}

**Una vez en cada ordenador**, descargad el comprobador en vuestra carpeta de configuración, junto a vuestra clave:

=== "macOS y Linux"

    ```sh
    curl -fL -o ~/.config/opencode/comprobar-registro.mjs https://ies-rafael-alberti.github.io/DAWFS-26-27/descargas/comprobar-registro.mjs
    ```

=== "Windows (PowerShell)"

    ```powershell
    curl.exe -fL -o "$HOME\.config\opencode\comprobar-registro.mjs" https://ies-rafael-alberti.github.io/DAWFS-26-27/descargas/comprobar-registro.mjs
    ```

Si teníais una versión anterior, este comando la sustituye. Si da error, no sigáis: comprobad la conexión y repetidlo. También podéis [descargarlo desde el navegador](../descargas/comprobar-registro.mjs){ download="comprobar-registro.mjs" } y moverlo a esa carpeta.

**Cada vez que queráis comprobarlo**, abrid el terminal en la carpeta del repositorio y haced una pregunta corta al agente:

```sh
opencode run "Responde solo: prueba de registro"
```

Si el modelo responde con un error de límite de uso, no pasa nada: la pregunta queda registrada igual. Esperad un minuto y ejecutad el comprobador desde esa misma carpeta:

=== "macOS y Linux"

    ```sh
    node ~/.config/opencode/comprobar-registro.mjs
    ```

=== "Windows (PowerShell)"

    ```powershell
    node $HOME\.config\opencode\comprobar-registro.mjs
    ```

La última línea os dice cómo está vuestro registro:

- **«✅ Tu registro funciona y registra solo el proyecto»**: ya está.
- **«⚠️ Tu registro funciona, pero también registra tus sesiones de OpenCode fuera del proyecto»**: vuestro `opencode.json` personal todavía activa el registro. Haced los pasos 2 y 3 de [Si ya lo tenéis funcionando](#solo-proyecto-cambiar).
- **«❌ Hay algo que corregir»**: el propio comprobador dice qué revisar en las líneas de arriba. Si dice que no hay ninguna interacción reciente, haced la pregunta corta, esperad un minuto y repetid. Si no lo resolvéis, mandad al profesor lo que sale en pantalla.

El comprobador no cambia nada: lee vuestra configuración y la del repositorio y pregunta al servidor cuándo fue vuestra última interacción registrada. Solo da el ✅ si hay una de la última media hora. Si lo ejecutáis fuera de un repositorio, os dirá que no estáis en uno: es lo esperado, porque ahí no se registra nada. Repetid la comprobación si cambiáis de ordenador, reinstaláis OpenCode o actualizáis su versión.

## Lo tuyo: instalación en tu ordenador {#instalacion}

Se hace una vez en cada ordenador donde trabajéis. Necesitáis el fichero `opencode-langfuse.json` que os llegó por correo: es **personal**, no se comparte, no se sube al repositorio y no se pega en ningún chat. Si lo perdéis o creéis que alguien lo ha visto, pedid otro al profesor.

### 1 · Instalar OpenCode

Comprobad que tenéis Node.js 24 (`node --version`) e instalad OpenCode:

```sh
npm install -g @opencode/cli@2.3.0
```

### 2 · Guardar vuestro fichero de configuración

Copiad el `opencode-langfuse.json` del correo en la carpeta de configuración de OpenCode. Si la carpeta no existe, creadla.

=== "macOS y Linux"

    ```sh
    mkdir -p ~/.config/opencode
    ```

    El fichero queda en `~/.config/opencode/opencode-langfuse.json`.

=== "Windows (PowerShell)"

    ```powershell
    mkdir $HOME\.config\opencode
    ```

    El fichero queda en `C:\Users\<tu-usuario>\.config\opencode\opencode-langfuse.json`.

### 3 · El registro se activa en el repositorio

En vuestro ordenador no hay que activar nada más: el registro lo activa el `opencode.json` del repositorio ([pieza 3](#opencode-json)), y OpenCode descarga el plugin solo la primera vez. **No creéis un `opencode.json` personal con la línea `plugins`**: registraría todo lo que hagáis con OpenCode, en cualquier carpeta.

### 4 · Reiniciar OpenCode

OpenCode tiene un servicio en segundo plano que hay que reiniciar para que lea vuestra clave:

```sh
opencode service restart
```

### 5 · Comprobar el registro {#instalacion-comprobar}

Desde la carpeta del repositorio, comprobad que vuestras sesiones se registran como se explica en [Comprobar el registro](#comprobar-el-registro).

### 6 · Desactivar las estadísticas de Modern Web Guidance {#telemetria}

Una de las [skills](#skills) que instaláis en el repositorio, Modern Web Guidance, envía a Google estadísticas anónimas de uso: las búsquedas que hace el agente, no vuestros mensajes. Para desactivarlas, una vez en cada ordenador:

=== "macOS"

    ```sh
    echo 'export DISABLE_TELEMETRY=1' >> ~/.zshrc
    ```

=== "Linux"

    ```sh
    echo 'export DISABLE_TELEMETRY=1' >> ~/.bashrc
    ```

=== "Windows (PowerShell)"

    ```powershell
    setx DISABLE_TELEMETRY 1
    ```

Después cerrad el terminal, abrid otro y reiniciad OpenCode (`opencode service restart`).

### 7 · Elegir vuestro modelo {#modelo}

Cada persona elige el modelo que prefiera. Para ver los que tenéis disponibles:

```sh
opencode models
```

Para usar el de un proveedor con vuestra cuenta, conectadla:

```sh
opencode auth login
```

OpenCode trae modelos gratuitos que funcionan sin cuenta, pero su límite de uso es por conexión a Internet. En clase toda el aula comparte conexión, así que se agotan enseguida. Con una cuenta propia, el límite es solo vuestro.

Recursos: [proveedores](https://opencode.ai/docs/providers) y [modelos](https://opencode.ai/docs/models) en la documentación de OpenCode.

## Lo del estudio: preparar el repositorio {#estudio}

Antes de programar, cada estudio prepara su repositorio para trabajar con el agente: es la parte común de [las piezas](#piezas). Aquí no hay nada que copiar. Para cada pieza tenéis qué tiene que tener como mínimo, cómo hacerla, un ejemplo y dónde aprender más.

Cada pieza se hace como cualquier otro trabajo del estudio: con su issue, su rama y una pull request que revisa otra persona. Y se hace **con el agente**: es vuestra primera práctica con él.

| Pieza | Dónde va |
|---|---|
| [1 · Las reglas del agente](#agents) | `AGENTS.md` |
| [2 · Las skills](#skills) | `.opencode/skills/` |
| [3 · La configuración común](#opencode-json) | `opencode.json` |
| [4 · Las plantillas de issue y de pull request](#plantillas) | `.github/` |
| [5 · La protección de las ramas](#ramas) | *Settings → Branches* en GitHub |
| [6 · La integración continua](#ci) | `.github/workflows/` |

### 1 · Las reglas del agente: AGENTS.md {#agents}

Escribid vuestro `AGENTS.md` en la raíz del repositorio. Al abrir OpenCode, el agente debe poder averiguar dónde va una ruta nueva, cómo probarla y qué cambios necesitan vuestro permiso. Vosotros decidís y el agente programa lo que aprobáis. La skill `metodo-dawfs` guía ese trabajo.

Es un fichero Markdown normal, sin formato obligatorio: lo que tiene que recoger son los mínimos del módulo. Orienta al agente, pero no es un control técnico, así que comprobad que lo cumple.

#### Qué debe recoger vuestro fichero

- **Proyecto y estructura.** Explicad en una frase para quién es vuestra app y qué permite hacer. Situad los dos proyectos npm independientes, `client/` (React con Vite) y `server/` (Express con Mongoose y MongoDB). Indicad dónde van las rutas, los controladores, los modelos, los middlewares y la configuración de `server/src/`. [The Engine Room](../ud1/index.md#el-servidor-por-dentro)
- **Comandos y pruebas.** Dad el directorio y el comando exactos para arrancar, probar y pasar el linter. Indicad dónde se guardan las pruebas. Cada cambio de API debe cubrir el caso correcto y al menos un error de la issue o una denegación de permisos.
- **Configuración común.** El servidor usa `PORT` (por defecto, `3000`), el cliente usa `5173` y la conexión se lee de `MONGODB_URI` en `server/.env`. La cata comprueba `GET /api/health`: devuelve `200` con la base de datos disponible y `503` si falla la conexión.
- **Estilo e idioma.** Usad JavaScript con módulos ES (`import` y `export`). Pedid explicaciones en español y nombres de código, rutas y mensajes de commit en inglés. Elegid un fichero vuestro que sirva de ejemplo de estilo.
- **Datos y seguridad.** Ampliad el modelo según las consultas de cada funcionalidad. Validación en el servidor, permisos por recurso y middleware central de errores. Usad datos ficticios y guardad los secretos en `.env`. En `.env.example` solo van nombres de variables y valores de ejemplo. Las sesiones se registran: mantened las credenciales y los datos personales fuera del chat. [Por qué diseñamos la base de datos por partes](../ud1/index.md#la-base-de-datos-tambien-se-disena-por-partes)
- **Git y permisos.** Abrid una rama `feature/<n.º>-<tarea>` desde `develop` por cada issue. Integradla mediante pull request a `develop` con revisión de otra persona. El agente solo hace commit o push si se lo pedís. Dejad claro qué debe hacer siempre, para qué necesita permiso y qué tiene prohibido.
- **Skills.** Indicad cuándo usar cada skill técnica. Pedid que cargue `security-best-practices` siempre que toque entradas de usuario, autenticación, permisos o datos. Incluid esta instrucción de método tal cual:

    ```markdown
    Carga y aplica siempre la skill `metodo-dawfs` de `.opencode/skills/metodo-dawfs/SKILL.md`
    antes de diseñar, implementar, dividir trabajo en issues o depurar en este proyecto.
    Si no puedes cargarla, avisa al estudio y espera a que esté disponible antes de
    continuar con esa tarea.
    ```

#### Ejemplo parcial de un estudio

```markdown
## Comandos
- Desde client/ y server/, en dos terminales: npm run dev
- Desde cada proyecto afectado: npm test y después npm run lint

## Límites
- Siempre: comprueba los permisos antes de devolver un documento privado.
- Pregunta antes de añadir dependencias, cambiar la API o el modelo, borrar
  datos o ficheros, o tocar trabajo ajeno, AGENTS.md, las skills o la CI.
- Nunca desactives una prueba o una regla del linter para conseguir que pase.
```

#### Cómo hacerlo y comprobarlo

1. En equipo, anotad vuestras reglas y contrastad los comandos con los scripts de ambos `package.json`.
2. Dad esas notas a OpenCode. Pedidle que os pregunte por lo que falte y os ayude a redactar el fichero. Leedlo entero y reescribid cualquier regla que no sepáis explicar.
3. Abrid una sesión nueva en la raíz. Pedid al agente que cite una convención propia del estudio y dadle una issue pequeña con una decisión de diseño pendiente. Contrastad la cita con vuestro fichero. Comprobad en la sesión que ha cargado `metodo-dawfs` y que os pide vuestra propuesta con `[PREGUNTA]` y espera antes de editar. Si falla, revisad la regla o la ruta de la skill y repetid la prueba.
4. Abrid una pull request con el fichero y pedid la revisión de otra persona del estudio.

#### Recursos

- [AGENTS.md y ejemplos de proyectos](https://agents.md/)
- [Cómo lee OpenCode las instrucciones](https://opencode.ai/docs/rules)
- [Qué encontró GitHub al analizar más de 2.500 repositorios](https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/)

### 2 · Las skills {#skills}

Una skill es una carpeta de instrucciones cuyo fichero `SKILL.md` empieza con una descripción. OpenCode lee las descripciones y carga la skill cuando la tarea encaja. También podéis pedírsela con `@nombre`.

**¿Qué skills necesitáis?**

| Tipo | Qué debéis instalar |
|---|---|
| Método | `metodo-dawfs`, obligatoria para todos los equipos. |
| Seguridad | Al menos una, a vuestra elección. |
| Buenas prácticas | Las que necesite vuestro proyecto. Elegidlas vosotros. |
| Otras (usabilidad, pruebas, depuración…) | Opcionales. |

Con [`metodo-dawfs`](https://github.com/IES-Rafael-Alberti/DAWFS-26-27/tree/main/skills/metodo-dawfs), el agente os pide vuestra propuesta **[PREGUNTA]**, ofrece **[ALTERNATIVAS]** y recoge vuestra elección **[DECISIÓN]** en `DECISIONES.md` si es importante. Divide el trabajo en pasos que aprobáis **[PLAN]**, verifica el resultado **[COMPROBACIÓN]** y, si algo falla, investiga la causa antes de corregirlo.

**Cómo elegir las demás**

No hace falta instalar muchas: mejor pocas y bien elegidas, que conozcáis y uséis de verdad. Partid de una necesidad del proyecto y comparad unas pocas candidatas. Preferid las de quienes mantienen la tecnología o las de equipos cuyas skills ya usa mucha gente. Antes de instalar una, leed su `SKILL.md` para saber qué hace, cuándo se activa y qué comandos ejecuta. Comprobad también la licencia, quién la mantiene y si sigue al día. OWASP encontró fallos de seguridad en más de un tercio de las casi 4.000 skills que analizó. Usad su [lista de comprobación](https://github.com/OWASP/www-project-agentic-skills-top-10/blob/main/checklist.md).

Para empezar a buscar, tenéis estos ejemplos según la tarea.

- **Desarrollo web.** [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) para HTML, CSS y JavaScript, [Composition Patterns](https://github.com/vercel-labs/agent-skills/tree/main/skills/composition-patterns) para React y [mongodb-schema-design](https://github.com/mongodb/agent-skills) para modelar datos.
- **Seguridad.** Explorad [Trail of Bits](https://github.com/trailofbits/skills) y [Security Best Practices](https://github.com/openai/skills/tree/main/skills/.curated/security-best-practices). Esta última requiere que la pidáis o indiquéis en `AGENTS.md` cuándo usarla.
- **Interfaz y accesibilidad.** [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines), [Web Quality Skills](https://github.com/addyosmani/web-quality-skills) y [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design).
- **Pruebas y depuración.** [Webapp Testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) y [Superpowers](https://github.com/obra/superpowers).
- **GitHub y despliegue.** Catálogos de [OpenAI](https://github.com/openai/skills) y [Vercel](https://github.com/vercel-labs/agent-skills).

**Instalación y comprobación**

Guardad cada skill en `.opencode/skills/<nombre>/`. Desde la raíz del repositorio, instalad la de método con [degit](https://github.com/Rich-Harris/degit). El segundo comando es un ejemplo si elegís la de MongoDB.

```sh
npx degit IES-Rafael-Alberti/DAWFS-26-27/skills/metodo-dawfs .opencode/skills/metodo-dawfs
npx degit mongodb/agent-skills/plugins/mongodb/skills/mongodb-schema-design .opencode/skills/mongodb-schema-design
```

- En `.opencode/skills/FUENTES.md`, anotad el origen, la versión y la licencia de cada skill y por qué la habéis elegido.
- En `AGENTS.md`, dedicad un apartado a cuándo usar cada una. Indicad que el agente use la de seguridad siempre que un cambio afecte a entradas de usuario, autenticación, permisos o datos.

Abrid OpenCode en la raíz, preguntadle «¿Qué skills tienes disponibles?» y comprobad que aparecen todas las instaladas.

Si elegís `modern-web-guidance`, necesita Internet para descargar una herramienta con `npx` y envía estadísticas anónimas de uso a Google. Podéis desactivarlas en el [paso 6 de la instalación](#telemetria).

**Para consultar.** [Skills en OpenCode](https://opencode.ai/docs/skills) · [Formato Agent Skills](https://agentskills.io) · [OWASP Agentic Skills Top 10](https://owasp.github.io/www-project-agentic-skills-top-10/).

### 3 · La configuración común: opencode.json {#opencode-json}

El mínimo es activar el registro en Langfuse para todo el que trabaje en el repositorio:

```json title="opencode.json"
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["@langfuse/opencode-observability-plugin@0.7.0"]
}
```

Sin la línea `plugins`, no se registra nada de lo que hagáis en el proyecto. Cada persona necesita además su clave en su ordenador ([paso 2 de la instalación](#instalacion)).

El modelo **no** va aquí. Cada persona elige el suyo en su ordenador, y lo que pongáis en este fichero manda sobre lo de cada uno: obligaríais a todo el estudio a usar el mismo.

Su sitio son las reglas comunes de seguridad. Más adelante añadiremos una para que el agente no pueda leer el `.env`: lo que lee el agente queda en el registro, y no queremos que vuestras contraseñas acaben ahí.

**Recursos:** [configuración de OpenCode](https://opencode.ai/docs/config).

### 4 · Las plantillas de issue y de pull request {#plantillas}

**Qué es.** Ficheros en `.github/` que GitHub usa para rellenar cada issue o pull request nueva con los apartados que el estudio ha decidido. Evitan la issue que solo pone «login» y la pull request que nadie sabe qué cambia.

La plantilla «Tarea» de la UD0 ya la tenéis. Sirve para tareas técnicas. Os faltan dos:

- **Funcionalidad** (`.github/ISSUE_TEMPLATE/funcionalidad.md`), para algo que podrá hacer un usuario. Como mínimo:
    - quién y qué necesita («Como… quiero… para…»);
    - criterios de aceptación que se puedan comprobar;
    - al menos un caso de error;
    - qué queda fuera;
    - la estimación (1 · 2 · 3 · 5 · 8).
- **Pull request** (`.github/pull_request_template.md`). Como mínimo:
    - qué cambia y qué issue cierra (`Closes #12`);
    - cómo comprobarlo;
    - las comprobaciones de quien la abre: pruebas, linter, CI en verde, caso de error probado y «entiendo todo el código»;
    - **una parte para quien revisa**: una decisión del cambio que ha revisado, la comprobación que ha hecho y su conclusión.

**Un ejemplo** del principio de la plantilla de funcionalidad:

```markdown
---
name: Funcionalidad
about: Algo que un usuario podrá hacer en la aplicación
labels: funcionalidad
---

## Quién y qué necesita

Como **(tipo de usuario)** quiero **(acción)** para **(objetivo)**.

## Criterios de aceptación

- [ ] …
```

**Recursos:** [plantillas de issue y de pull request](https://docs.github.com/es/communities/using-templates-to-encourage-useful-issues-and-pull-requests/about-issue-and-pull-request-templates) (GitHub, en español).

### 5 · La protección de las ramas {#ramas}

Proteged `develop` y `main` en los ajustes del repositorio (*Settings → Branches*): en las dos ramas, pull request (PR) obligatoria y aprobación de otra persona del estudio. Así nadie sube directamente y nada se integra sin revisión.

En el sprint 2, cuando la CI se haya ejecutado una vez, añadid sus comprobaciones (`client` y `server`) como obligatorias en las dos reglas. Si cambiáis su nombre en el workflow, cambiadlo también en las reglas. Después comprobad que una PR con una prueba fallida queda bloqueada aunque esté aprobada. [Ramas protegidas en GitHub](https://docs.github.com/es/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).

### 6 · La integración continua {#ci}

**Montaréis la integración continua como primera tarea técnica del sprint 2, antes de integrar la primera funcionalidad.** En el sprint 1, proteged `develop` y `main`, comprobad en local la instalación limpia, el linter y las pruebas de ambos proyectos y dejad preparada la issue «Automatizar las comprobaciones del proyecto».

OpenCode puede cambiar muchas líneas al añadir una pantalla. ¿Os daríais cuenta si la portada dejara de avisar cuando falla la API? Con la integración continua (CI), cada vez que abrís o actualizáis una pull request (PR), GitHub Actions ejecuta vuestras comprobaciones en una máquina limpia. En las PR hacia `develop` y `main`, exigid que pasen los dos trabajos, `client` y `server`. Probad el bloqueo una vez con una prueba que falle a propósito. Incluso con la aprobación de otra persona, GitHub debe impedir que integréis ese cambio.

#### Obligatorio en el sprint 2

Usad en CI los mismos comandos que en local, dentro de `client/` y `server/`.

- **Instalación limpia.** Con Node 24, ejecutad `npm ci` en cada carpeta. Detecta si las dependencias declaradas y las versiones recogidas en su `package-lock.json` han dejado de cuadrar.
- **Linter.** Pasad ESLint sobre el JavaScript y el JSX. Si el agente usa una variable sin declarar, veréis el fichero y la línea.
- **Pruebas.** Ejecutad pruebas reales con Vitest en ambas carpetas. Comprobad qué mensaje muestra React si falla la API. En el servidor, usad Supertest y una MongoDB de prueba para detectar si la API anuncia éxito cuando la base de datos falla.
- **Dependencias de producción.** Ejecutad `npm audit --omit=dev --audit-level=high` para bloquear la PR si hay vulnerabilidades conocidas altas o críticas. Revisad qué paquete origina el aviso y probad la actualización.

Dad al trabajo solo permiso de lectura del repositorio y evitad que queden credenciales de Git en la máquina tras descargar el código.

#### Cuando crezca el proyecto

Con cada funcionalidad, añadid pruebas de lo que promete su issue, incluido un caso de error. Antes del primer despliegue, añadid `npm run build` en el cliente. Así descubriréis si Vite puede empaquetar las pantallas, incluso las que todavía no recorre ninguna prueba.

**Recursos:** [GitHub Actions](https://docs.github.com/es/actions) y su [guía de inicio rápido](https://docs.github.com/es/actions/get-started/quickstart) (en español) · [`npm ci`](https://docs.npmjs.com/cli/v11/commands/npm-ci).

## Cada día

Abrid el terminal en la **carpeta raíz del repositorio**, la que contiene `AGENTS.md`, y arrancad el agente:

```sh
opencode
```

Si lo abrís en otra carpeta, OpenCode no encuentra las reglas ni las skills del estudio, y vuestra sesión no se registra. Dentro del repositorio también podéis abrirlo en una subcarpeta, como `client/` o `server/`: se registra igual.

## Cómo se trabaja con el agente

El agente trabaja con las reglas del `AGENTS.md` de vuestro repositorio: hace de compañero con experiencia que propone, explica, **programa lo que aprobáis** y comprueba. **Vosotros decidís y respondéis de lo que se integra**: no tenéis que escribir el código a mano, sino dirigir, revisar y entender lo que hace el agente. Las reglas orientan al agente, pero no lo obligan: si se las salta, paradlo y recordádselas.

Una tarea con el agente sigue siempre el mismo recorrido:

1. **La issue primero.** Empezad pidiéndole que lea la issue: «Lee la issue #12 y dime qué entiendes que hay que hacer». Si la issue no existe o no tiene criterios de aceptación, el agente os ayuda a escribirla antes de programar.
2. **Primero proponéis vosotros.** En las decisiones de diseño (el modelo de datos, la estructura de una ruta, qué librería usar) el agente os pregunta qué haríais y por qué. Después comenta vuestra propuesta y ofrece alternativas, con sus ventajas e inconvenientes. Elegís vosotros.
3. **Plan antes de código.** El agente propone qué ficheros cambia y cómo se comprueba. Leedlo, discutidlo y aprobadlo antes de que escriba nada. Después hace un trozo cada vez y espera a que lo veáis.
4. **Cambios pequeños en su rama.** Una issue, una rama `feature/<n.º>-<tarea>`, y cambios que se puedan revisar en pocos minutos.
5. **Comprobar de verdad.** Que el agente ejecute `npm test` y `npm run lint` y os enseñe el resultado. Probad también el caso de error de la issue.
6. **Entender antes de integrar.** Quien abre la pull request tiene que poder explicar todo su código sin ayuda. Si hay algo que no entendéis, pedidle que os lo explique paso a paso o que lo rehaga más pequeño.

**Si el agente quiere hacerlo todo de golpe**, paradlo. Pedidle que lo divida en issues y empezad por una. **Si necesita algo fuera del plan** (una librería nueva, cambiar el modelo de datos), tiene que pararse y preguntaros.

## Para saber más

- [Documentación de OpenCode](https://opencode.ai/docs).
