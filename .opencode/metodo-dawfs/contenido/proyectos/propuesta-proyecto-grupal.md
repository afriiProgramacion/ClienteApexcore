# Propuesta de proyecto grupal {: .sr-only }

<div class="dawfs-head" markdown>
<span class="title">Propuesta de proyecto grupal</span>
</div>

> **La pregunta de la propuesta:** *¿qué vais a construir, para quién, y podéis hacerlo de verdad?*
> Antes de escribir una línea de código, cada estudio demuestra que su idea resuelve un problema real, que se puede construir con el stack MERN en el tiempo del módulo, y que el equipo está organizado para hacerlo.

---

## Qué es la propuesta

La propuesta es el punto de partida de todo el módulo: el proyecto que defináis aquí es el que construiréis, [sprint a sprint](sprints/index.md), hasta la defensa final.

No se escribe al final y de una sentada. **Se construye por fases, una por actividad**, durante las sesiones de la UD0. Cada actividad deja un fichero en el repositorio de vuestro estudio, y la última fase consiste en unirlos en un documento final.

| Fase | Qué responde | Actividad | Fichero |
|:---:|---|---|---|
| — | ¿Dónde y cómo trabajamos? | A0.2 · Montad vuestro estudio | `README.md` · `docs/CONTRATO.md` |
| **1** | ¿Qué problema hay y a quién le pasa? | A0.3 · La detección del problema | `docs/propuesta/00-brainstorming.md` · `01-problema.md` |
| **2** | ¿Se puede construir? | A0.4 · La viabilidad técnica | `docs/propuesta/02-viabilidad-tecnica.md` |
| **3** | ¿Qué queremos conseguir y hasta dónde? | A0.5 · Objetivos, alcance y recursos | `docs/propuesta/03-objetivos-y-alcance.md` |
| **4** | ¿Con qué y con quién? | A0.5 · Objetivos, alcance y recursos | `docs/propuesta/04-recursos.md` |
| **5** | Todo junto | Propuesta final | `docs/PROPUESTA.md` |

!!! tip "Vuestra propuesta ya la estáis escribiendo"
    Todo lo que entregáis en las actividades de la UD0 **es** vuestra propuesta. La Fase 5 no consiste en escribirla de nuevo, sino en unir las partes, corregirlas con el feedback de cada entrega y darles el hilo que las une.

---

## El stack: MERN

El proyecto se desarrolla con el stack **MERN**, todo en JavaScript:

- **MongoDB**: base de datos NoSQL orientada a documentos.
- **Express**: framework para crear la API sobre Node.js.
- **React**: biblioteca para construir la interfaz.
- **Node.js**: entorno para ejecutar JavaScript en el servidor.

Y esto es lo que se le da bien, así que buscad un proyecto que lo aproveche:

- **Cosas que pasan en vivo**: avisos, chats, paneles que cambian solos sin recargar.
- **Datos que otros consumen**: una API propia que sirve a una web, y mañana a una app.
- **Interfaces que reaccionan**: la pantalla cambia al instante según lo que haces.
- **Datos con forma libre**: fichas que no caben en una tabla rígida.

---

## Qué proyecto vale

**Proyectos que encajan:**

- **Problema acotado**: específico, no «mejorar la educación».
- **Usuarios claros**: sabéis a quién se lo estáis haciendo.
- **Valor diferencial**: original, o mejor que lo que ya hay.
- **Cabe en el tiempo**: termináis lo que empezáis.
- **Encaja con el stack**: usa lo que el stack hace bien.
- **Alcance realista**: para cuatro personas que están aprendiendo.

**Proyectos que no encajan, salvo que lo arregléis:**

- Un **clon** de algo que ya existe. Salvo que resuelva algo que el original no resuelve.
- Una **tienda online genérica**. Pero una tienda para un nicho con un problema propio, sí.
- Una **red social general**. Una comunidad pequeña con un propósito concreto, sí.
- Algo **demasiado ambicioso**: varias plataformas, IA compleja, blockchain. Quedaos con la pieza que de verdad resuelve el problema.
- Algo **fuera del stack**. Si necesita otra tecnología para existir, no es para este módulo.

---

## Cómo se trabaja

**El equipo.** Estudios de **cuatro personas**, compuestos con EduTeams para que sean diversos, complementarios y equilibrados. Cuatro personas, cuatro responsabilidades: nadie sobra.

**El estudio.** Todo vive en el repositorio público de vuestro estudio (el de la A0.2), con su tablero de GitHub Projects y su contrato de equipo.

**El flujo.** Cada parte de la propuesta se escribe con el flujo de siempre:

> Issue → rama → commit → Pull Request → review de un compañero → merge

!!! warning "Nadie mergea su propio PR"
    Es la regla del estudio y se comprueba en el historial del repositorio. Y la review es de verdad: el compañero lee el cambio, comenta y **aprueba** (*approve*) antes del merge. Un PR mergeado sin aprobación no cuenta como revisado.

**El reparto.** En cada fase, los primeros pasos se deciden **en equipo**; después cada persona redacta una parte. Quien escribe un apartado pone por escrito algo ya decidido, no se lo inventa. La persona que redacta la introducción de cada fase entra **la última**, cuando las demás partes ya están mergeadas.

---

## Fase 1 · La detección del problema

*Actividad A0.3.* Demostrar que hay alguien a quien le pasa algo, que sabéis quién es, y que lo que existe hoy no se lo resuelve bien.

### La necesidad

- Cada miembro propone **al menos una idea**, primero en silencio y por escrito.
- **Brainstorming** conjunto: cada uno cuenta la suya en un minuto, sin interrupciones. Después se mezclan, se combinan y se añaden variantes, sin descartar nada.
- La **criba**: pasad las ideas por los criterios (acotada · usuarios claros · valor diferencial · cabe en el tiempo · encaja con el stack · alcance realista) y quedaos con una candidata.
- **Investigad el problema**: ¿quién lo sufre?, ¿con qué frecuencia?, ¿cuál es el impacto?
- **Evidencias**: no vale «creo que a la gente le pasa». Sirven reseñas de aplicaciones que ya existen quejándose del problema, hilos de foros, datos públicos, o vuestra propia experiencia contada con detalle.

### Los usuarios

- Al menos **dos user personas**, con **roles distintos** frente a la aplicación, no dos clientes parecidos.
- De cada una: **necesidades** (qué intenta conseguir), **frustraciones** (qué le fastidia hoy) y **objetivos** (cómo sería su vida si lo resolvierais).
- Sus **casos de uso** principales: qué hace exactamente esa persona con vuestra aplicación.

!!! warning ""
    «María, 28 años, le gusta la tecnología» no es una user persona. Lo que la hace útil son las frustraciones concretas: de ahí saldrán después las funcionalidades.

### La competencia y la propuesta de valor

- **Al menos tres soluciones** que ya existan. Siempre hay algo: si no encontráis nada, preguntaos por qué.
- De cada una, **fortalezas y debilidades**. Mirad las reseñas de una estrella: ahí está lo interesante.
- Las **oportunidades**: ¿qué podéis hacer mejor o diferente?
- **Punto de control**: con esto delante, decidid si seguís con la idea o volvéis a la lista. Cambiar ahora sale barato.
- La **propuesta de valor**, en una frase: *«a X le pasa Y. Hoy usa Z, que falla en W. Nosotros le damos V»*.

### Qué queda en el repositorio

Con la estructura obligatoria de [Formato y entrega](#los-ficheros-y-su-estructura).

- `docs/propuesta/00-brainstorming.md`: todas las ideas; de cada una, qué problema resuelve, para quién y por qué ganó o se quedó fuera.
- `docs/propuesta/01-problema.md`:

| Persona | Redacta |
|:---:|---|
| 1 | La necesidad: problema, a quién afecta, frecuencia, impacto y evidencias |
| 2 | Las dos user personas y sus casos de uso |
| 3 | El análisis de los tres competidores |
| 4 | La propuesta de valor y la introducción que une todo |

---

## Fase 2 · La viabilidad técnica

*Actividad A0.4.* Responder a otra pregunta: **¿podéis construirlo?** No se trata de saberlo todo del stack, que todavía no conocéis, sino de haceros las preguntas correctas y dar una primera respuesta razonada.

### Requisitos funcionales y MVP

- Entre **10 y 20 funcionalidades**, sacadas de los casos de uso de vuestras user personas. Concretas y empezando por un verbo: «el monitor **puede** registrar un préstamo», no «gestionar préstamos».
- **Priorizadas con MoSCoW**: *Must* (sin esto no sirve), *Should* (importante, pero sobrevive sin ello), *Could* (si sobra tiempo) y *Won't* (esta vez no, y queda escrito). **Como mucho, la mitad** pueden ser Must.
- **El MVP**: escribid el recorrido mínimo de vuestra user persona, desde que entra hasta que resuelve su problema. Los requisitos sin los que ese recorrido no funciona son el MVP; todo lo demás queda fuera.

!!! warning "El MVP no es una versión pobre de todo"
    Son pocas cosas, pero completas. Si el MVP no cabe en el tiempo del módulo, se recorta más; nunca se deja el recorrido a medias.

### Requisitos técnicos

- **Frontend (React)**: qué bibliotecas adicionales necesitaréis (navegación, estado, componentes de interfaz, peticiones al backend). De cada una, **para qué y por qué**.
- **Backend (Node.js + Express)**: si hay autenticación y de qué tipo, si hay roles distintos, y qué APIs o servicios externos integraréis. De cada servicio externo, **su límite gratuito**.
- **Base de datos (MongoDB)**: un esquema preliminar de las colecciones principales, con sus campos y cómo se relacionan.
- **Infraestructura**: dónde desplegaréis cada parte (Vercel, Netlify, Render, Railway, un VPS…) y qué servicios cloud necesitáis, comprobando las condiciones de su plan gratuito.

### Capacidades del equipo y riesgos

- **Inventario** de habilidades: quién tiene experiencia en qué (una tabla persona × tecnología).
- **Lagunas**: qué necesitaréis aprender.
- **Tiempo**: ¿es realista con el tiempo del módulo? Si no lo es, se recorta el MVP.
- **Al menos cinco riesgos** técnicos, de tiempo o de recursos, cada uno con su **mitigación**: algo que se hace **antes** de que pase, no «ya veremos».

### Qué queda en el repositorio

Con la estructura obligatoria de [Formato y entrega](#los-ficheros-y-su-estructura).

`docs/propuesta/02-viabilidad-tecnica.md`. Antes de empezar, una persona crea en `main` el esqueleto con las cabeceras de las cuatro partes.

| Persona | Redacta |
|:---:|---|
| 1 | Requisitos funcionales, priorización MoSCoW y MVP |
| 2 | Requisitos técnicos: frontend e infraestructura |
| 3 | Requisitos técnicos: backend y base de datos |
| 4 | Capacidades del equipo, riesgos y la introducción que une todo |

---

## Fase 3 · Objetivos y alcance

*Actividad A0.5.* Hasta ahora habéis dicho qué problema resolvéis y con qué lo construís. Ahora toca decir **qué queréis conseguir** y **hasta dónde** vais a llegar.

### Objetivos

- **Un objetivo general**: el gran *para qué* del proyecto, en una frase.
- **Entre 3 y 5 objetivos específicos**, todos **SMART**:
    - **Específico**: una cosa concreta, no «mejorar la gestión».
    - **Medible**: con un número o una prueba.
    - **Alcanzable**: con vuestro equipo y vuestro tiempo.
    - **Relevante**: resuelve el problema de vuestra user persona.
    - **Temporal**: con fecha; la vuestra es la defensa final.

!!! info "Un objetivo no es una funcionalidad"
    El requisito dice **qué puede hacer** el usuario («la monitora puede registrar un préstamo»). El objetivo dice **qué cambia** para él, y se comprueba con un número: «la monitora registra un préstamo en menos de 30 segundos desde el móvil, comprobado con cinco monitores antes de la defensa final».

### Cómo mediréis el éxito

Para cada objetivo específico: **qué** vais a medir (el indicador), **cuánto** consideráis éxito (el valor) y **cómo** lo comprobaréis (con quién y cuándo). La prueba tiene que estar a vuestro alcance: una demo cronometrada, una prueba con unas pocas personas reales, un registro de errores. «Que les guste a los usuarios» no se mide.

### El alcance: los límites del proyecto

Lo funcional **no se repite**: el MVP y el MoSCoW ya están en la Fase 2; enlazadlos. Si al escribir el alcance el recorrido del MVP no cuadra con vuestros *Must*, corregidlo aquí.

El alcance marca los **límites del proyecto**, que casi nunca son funcionalidades y no salen en el MoSCoW:

- **Plataforma**: ¿web, móvil, las dos?
- **Usuarios y datos**: ¿cuántos usuarios, de dónde, con datos reales o de prueba?
- **Lo que no haréis, y por qué**: integraciones, servicios o funciones que quedan fuera, cada una con su motivo.
- **Después**: las ampliaciones futuras, ordenadas como una hoja de ruta. Lo primero que haríais si tuvierais más tiempo.

!!! example "Ejemplo · préstamos del taller"
    Solo web adaptada al móvil, no app nativa. Un solo taller, no varios centros, y con datos de prueba, no datos reales del alumnado. Sin pagos ni conexión con Séneca, porque no hacen falta para el MVP y no caben en el tiempo. Después: primero, los avisos de préstamos vencidos; luego, varios talleres.

### Qué queda en el repositorio

Con la estructura obligatoria de [Formato y entrega](#los-ficheros-y-su-estructura).

`docs/propuesta/03-objetivos-y-alcance.md`.

---

## Fase 4 · Los recursos

*Actividad A0.5.* Con qué y con quién vais a construirlo. Una parte ya la tenéis de fases anteriores: no la copiéis; enlazadla o resumidla y comprobad que sigue siendo verdad.

### Las personas

- **Roles técnicos**, uno por persona, a partir del inventario de la Fase 2: *Frontend Lead*, *Backend Lead*, *Database Manager* y *QA y despliegue* (o los que vuestro proyecto necesite). Un *Lead* no lo hace todo: **revisa los PR de su capa** y responde por ella.
- **Responsables por módulo**: agrupad los requisitos del MVP en módulos y dadle a cada uno un dueño, que lo lleva de principio a fin (de la base de datos a la pantalla), y una persona de apoyo.
- **Comunicación**: el canal y las normas ya están en vuestro contrato (A0.2). Revisadlos.

### La tecnología

- **Librerías, servicios de hosting y bases de datos, y APIs externas con sus límites**: ya están en la Fase 2. Enlazadlos y corregid lo que os señaló el feedback.
- **Herramientas de desarrollo**, lo nuevo:
    - **Editor**: VS Code con ESLint y Prettier, para que todo el equipo escriba con el mismo estilo.
    - **Node**: la misma versión (LTS) para todo el equipo.
    - **Probar la API** sin frontend: Postman, Thunder Client o Bruno.
    - **Tests**: Vitest en el frontend y Vitest con Supertest en el backend.

### La gestión del proyecto

- **GitHub Projects**: el tablero que montasteis en la A0.2.
- **Ramas**:
    - `main`: solo lo que funciona; se publica.
    - `develop`: aquí se integra el trabajo.
    - `feature/<n.º de issue>-<tarea>`: una por issue, sale de `develop` y vuelve a ella con PR y review.

    Nadie hace push directo a `main` ni a `develop`: todo entra por PR. Al cerrar cada sprint, un PR de `develop` a `main`. Proteged las dos ramas (*Settings → Branches*) para que exijan un PR con una aprobación: así la regla deja de ser un acuerdo y pasa a ser técnica.

- **Estructura de carpetas** del repositorio:

    ```text
    client/      React
    server/      Node + Express
    docs/
      CONTRATO.md
      propuesta/
    README.md
    .gitignore
    ```

    `client/` y `server/` pueden estar vacías por ahora, con un `README.md` que diga qué irá dentro. El `.gitignore`, desde el principio, con `node_modules/` y `.env`.

- **El README** de la raíz es la portada del proyecto: nombre del estudio, una frase sobre qué es y para quién, el problema, el equipo con sus roles, el stack, cómo arrancarlo (se completa en la UD1) y los enlaces al tablero y a la propuesta.

### Qué queda en el repositorio

Con la estructura obligatoria de [Formato y entrega](#los-ficheros-y-su-estructura).

`docs/propuesta/04-recursos.md`, la rama `develop`, la estructura de carpetas y el `README.md` completo.

---

## Fase 5 · La propuesta final

Las cuatro fases anteriores, unidas en **un único documento**: `docs/PROPUESTA.md`.

1. **Unid** las partes en el orden de las fases.
2. **Corregidlas** con el feedback de cada actividad. Es lo primero que se revisa.
3. Escribid una **introducción** que lo cuente todo en una página: el problema y para quién, la propuesta de valor, el MVP, el stack, los objetivos y el equipo. Quien solo lea la introducción tiene que entender el proyecto.
4. Dejad el **README** enlazando la propuesta final.

El documento final tiene que poder leerse de corrido, sin saltos ni repeticiones: un único estilo, sin apartados duplicados entre fases y con las referencias cruzadas resueltas.

### El repositorio al terminar la UD0

```text
client/
server/
docs/
  CONTRATO.md
  PROPUESTA.md                 ← la propuesta final
  propuesta/
    00-brainstorming.md
    01-problema.md
    02-viabilidad-tecnica.md
    03-objetivos-y-alcance.md
    04-recursos.md
README.md
.gitignore
```

---

## Formato y entrega

Cada equipo entrega la **URL de su repositorio público** de GitHub (el de vuestro estudio) en la tarea del aula virtual. Una sola entrega por equipo: la sube cualquiera de los cuatro y vale para todos. Las fechas de cada fase y de la propuesta final están en el aula virtual.

Con esa URL se revisa todo. El repositorio tiene que contener lo siguiente.

### Los ficheros y su estructura

Cada fichero tiene una **estructura obligatoria**: las cabeceras de cada pestaña, **con esos nombres y en ese orden**. Copiad el esqueleto, rellenad cada apartado y comprobad la lista de abajo antes de entregar. Los textos entre `<>` son los que sustituís vosotros.

!!! info "Si un fichero de una fase anterior no sigue esta estructura"
    Ajustadlo al preparar la propuesta final (Fase 5): se mueven los apartados, no se reescriben.

=== "README.md"

    La portada del proyecto, en la raíz del repositorio.

    ```markdown
    # <Nombre del estudio>

    <Una frase: qué es y para quién.>

    ## El problema
    <Un párrafo: qué problema resolvéis y a quién.>

    ## El equipo
    | Persona | GitHub | Rol técnico |
    |---|---|---|
    | <nombre> | @<usuario> | <Frontend Lead, Backend Lead…> |

    ## Stack
    <MongoDB, Express, React, Node.js y las bibliotecas principales.>

    ## Cómo arrancarlo
    Próximamente (UD1).

    ## Enlaces
    - Tablero: <enlace al GitHub Project>
    - Contrato de equipo: docs/CONTRATO.md
    - Propuesta: docs/PROPUESTA.md
    ```

    - [ ] Están los seis apartados.
    - [ ] Las cuatro personas aparecen con su usuario de GitHub y su rol.
    - [ ] Los tres enlaces funcionan.

=== "00-brainstorming.md"

    `docs/propuesta/00-brainstorming.md` · Fase 1. Todas las ideas, también las descartadas.

    ```markdown
    # Brainstorming · <estudio>

    ## Idea 1 · <título de la idea> (<quién la propuso>)
    - **Problema:** <qué problema resuelve>
    - **Para quién:** <a quién le pasa>
    - **Resultado:** elegida / descartada, porque <una línea>

    ## Idea 2 · …
    (una sección por idea, al menos una por persona)

    ## La idea elegida
    <Cuál y por qué, según los criterios: acotada · usuarios claros ·
    valor diferencial · cabe en el tiempo · encaja con el stack · alcance realista.>
    ```

    - [ ] Hay al menos una idea por persona.
    - [ ] Cada idea dice por qué ganó o se quedó fuera.

=== "01-problema.md"

    `docs/propuesta/01-problema.md` · Fase 1 · A0.3.

    ```markdown
    # Fase 1 · El problema · <estudio>

    ## Introducción
    <Unas líneas que unen las cuatro partes: el problema, para quién,
    qué existe hoy y en qué sois distintos.>

    ## 1. La necesidad
    ### El problema
    ### Quién lo sufre
    ### Frecuencia e impacto
    ### Evidencias
    <Reseñas, hilos de foros, datos públicos o experiencia propia
    contada con detalle. Con enlace a cada fuente.>

    ## 2. Los usuarios
    ### <Nombre>, <rol frente a la aplicación>
    - **Quién es:**
    - **Necesidades:** qué intenta conseguir
    - **Frustraciones:** qué le fastidia hoy
    - **Objetivos:** cómo sería su vida si lo resolvierais
    - **Casos de uso:** qué hace exactamente con vuestra aplicación
    ### <Nombre>, <otro rol>
    (la misma estructura)

    ## 3. La competencia
    | Solución | Qué hace bien | Qué hace mal |
    |---|---|---|
    ### Oportunidades
    <Qué podéis hacer mejor o diferente.>

    ## 4. Propuesta de valor
    > A <X> le pasa <Y>. Hoy usa <Z>, que falla en <W>. Nosotros le damos <V>.
    ```

    - [ ] Las evidencias tienen fuentes, no «creemos que».
    - [ ] Hay al menos **2 user personas** con **roles distintos**, y cada una con sus cinco puntos.
    - [ ] Hay al menos **3 competidores**, con fortalezas y debilidades.
    - [ ] La propuesta de valor sigue la frase «A X le pasa Y…».

=== "02-viabilidad-tecnica.md"

    `docs/propuesta/02-viabilidad-tecnica.md` · Fase 2 · A0.4.

    ```markdown
    # Fase 2 · Viabilidad técnica · <estudio>

    ## Introducción
    <Unas líneas que unen las cuatro partes: qué MVP, con qué stack,
    si es viable y cuál es el riesgo principal.>

    ## 1. Requisitos funcionales
    | ID | Requisito | MoSCoW |
    |---|---|---|
    | RF-01 | El <usuario> puede <acción> | Must |

    ### El MVP
    #### Recorrido
    1. <Primer paso de vuestra user persona, desde que entra…>
    2. …hasta que resuelve su problema.
    #### Requisitos del MVP
    <Los RF sin los que el recorrido no funciona. Son vuestros Must.>

    ## 2. Requisitos técnicos
    ### Frontend
    | Biblioteca | Para qué | Por qué esta |
    |---|---|---|
    ### Backend
    #### Autenticación y roles
    #### Servicios externos
    | Servicio | Para qué | Límite gratuito |
    |---|---|---|
    ### Base de datos
    <Por cada colección: sus campos principales y con qué otras se relaciona.>
    ### Infraestructura
    | Parte | Dónde se despliega | Condiciones del plan gratuito |
    |---|---|---|

    ## 3. Capacidades del equipo
    ### Inventario
    | Persona | React | Node + Express | MongoDB | Git |
    |---|---|---|---|---|
    ### Lagunas
    ### ¿Es realista?

    ## 4. Riesgos técnicos
    | Riesgo | Tipo | Mitigación |
    |---|---|---|
    ```

    - [ ] Hay entre **10 y 20 requisitos**, cada uno empieza por «el `<usuario>` puede…».
    - [ ] Como mucho **la mitad** son Must.
    - [ ] Hay **un solo recorrido**, y todo lo que usa es Must.
    - [ ] Cada biblioteca dice **por qué**, y cada servicio externo su **límite gratuito**.
    - [ ] Hay al menos **5 riesgos**, cada uno con una mitigación que se hace **antes** de que pase.

=== "03-objetivos-y-alcance.md"

    `docs/propuesta/03-objetivos-y-alcance.md` · Fase 3 · A0.5.

    ```markdown
    # Fase 3 · Objetivos y alcance · <estudio>

    ## Introducción
    <Unas líneas: qué queréis conseguir y hasta dónde vais a llegar.>

    ## 1. Objetivos
    ### Objetivo general
    <Una frase: el gran para qué del proyecto.>

    ### Objetivos específicos
    | ID | Objetivo SMART | Qué se mide | Valor de éxito | Cómo se comprueba |
    |---|---|---|---|---|
    | OE-01 | | | | |

    ## 2. Alcance
    ### El MVP
    Ver [Fase 2 · El MVP](02-viabilidad-tecnica.md#el-mvp).
    ### Plataforma
    ### Usuarios y datos
    ### Lo que no haremos
    | Qué | Por qué |
    |---|---|
    ### Ampliaciones futuras
    1. <Lo primero que haríais con más tiempo>
    2. …
    ```

    - [ ] Hay **un** objetivo general y entre **3 y 5** específicos.
    - [ ] Cada objetivo específico es SMART y tiene su **qué, cuánto y cómo**.
    - [ ] Ningún objetivo es un requisito disfrazado («que la app tenga…»).
    - [ ] El MVP **no se repite**: se enlaza.
    - [ ] Cada cosa que no haréis tiene su **por qué**, y las ampliaciones están **en orden**.

=== "04-recursos.md"

    `docs/propuesta/04-recursos.md` · Fase 4 · A0.5.

    ```markdown
    # Fase 4 · Recursos · <estudio>

    ## Introducción
    <Unas líneas: quién hace qué y con qué herramientas.>

    ## 1. Las personas
    ### Roles técnicos
    | Persona | Rol | De qué responde |
    |---|---|---|
    ### Responsables por módulo
    | Módulo | Requisitos (RF) | Responsable | Apoyo |
    |---|---|---|---|
    ### Comunicación
    Ver [Contrato de equipo](../CONTRATO.md). <Canal y normas, en una línea.>

    ## 2. La tecnología
    ### Stack, servicios y APIs
    Ver [Fase 2 · Requisitos técnicos](02-viabilidad-tecnica.md#2-requisitos-técnicos).
    ### Herramientas de desarrollo
    | Para qué | Herramienta |
    |---|---|
    | Editor y estilo | |
    | Versión de Node | |
    | Probar la API | |
    | Tests | |

    ## 3. La gestión
    ### Tablero
    <Enlace al GitHub Project y cómo lo usáis.>
    ### Ramas
    <main, develop y feature/*: qué va en cada una y cómo se protegen.>
    ### Estructura de carpetas
    ```

    - [ ] Cada persona tiene **un rol**, y los cuatro roles están cubiertos.
    - [ ] **Cada módulo del MVP** tiene responsable y apoyo.
    - [ ] Lo de fases anteriores **se enlaza**, no se copia.
    - [ ] Las cuatro herramientas de desarrollo están elegidas.
    - [ ] Las ramas y las carpetas descritas **existen** en el repositorio.

=== "PROPUESTA.md"

    `docs/PROPUESTA.md` · Fase 5. La propuesta final, en un único documento.

    ```markdown
    # Propuesta de proyecto · <estudio>

    <Integrantes y fecha.>

    ## Índice

    ## Introducción
    <Una página: el problema y para quién, la propuesta de valor,
    el MVP, el stack, los objetivos y el equipo.>

    ## 1. El problema
    ## 2. Viabilidad técnica
    ## 3. Objetivos y alcance
    ## 4. Recursos
    ```

    Cada fase conserva la estructura de su fichero, una cabecera por debajo (el `#` pasa a `##`, el `##` a `###`…). Las introducciones de cada fase desaparecen: su contenido pasa a la introducción general.

    - [ ] La introducción, sola, explica el proyecto.
    - [ ] Están las cuatro fases, **corregidas con el feedback** de cada actividad.
    - [ ] No hay contradicciones: la misma biblioteca, el mismo MVP y los mismos nombres en todas las partes.
    - [ ] Los enlaces internos funcionan.

### El estudio en marcha

- `docs/CONTRATO.md` con sus cuatro apartados (A0.2).
- El **tablero** de GitHub Projects en uso.
- Las ramas **`main` y `develop`**, protegidas.
- La **estructura de carpetas**: `client/`, `server/` y `docs/`, y un `.gitignore` con `node_modules/` y `.env`.

### El historial

El historial del repositorio forma parte de la entrega: demuestra cómo habéis trabajado.

- Cada parte de la propuesta entró por su **issue y su PR**, con `Closes #N`.
- **Ningún PR** está mergeado por su autor, y todos tienen una **review aprobada**.
- **Las cuatro personas** tienen commits propios y reviews hechas.

!!! warning "Lo que no se revisa"
    Lo que no esté en el repositorio no existe: ni documentos compartidos aparte ni ficheros en un portátil. Y nada de credenciales: el `.env` nunca se sube.
