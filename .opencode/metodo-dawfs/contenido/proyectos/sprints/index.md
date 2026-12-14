# Sprints {: .sr-only }

<div class="dawfs-head" markdown>
<span class="title">Sprints</span>
</div>

> **Cómo construimos el proyecto:** *en sprints cortos, cada uno con algo que funciona al final.*
> Aquí tenéis el calendario completo, cómo funciona cada sprint y las reglas comunes. El detalle de lo que hay que hacer está en la página de cada sprint.

---

## Calendario

Del 27 de noviembre al 12 de febrero. Sprints de una semana: cada uno cierra la noche antes de una clase, a las 23:59.

| Sprint | Fechas |
|:---:|---|
| [**1**](sprint-1.md) | vie 27/11 → mar 1/12 |
| **2** | mié 2/12 → mar 8/12 |
| **3** | mié 9/12 → mar 15/12 |
| **4** | mié 16/12 → jue 7/1 |
| | *Vacaciones de Navidad* |
| **5** | vie 8/1 → jue 14/1 |
| **6** | vie 15/1 → jue 21/1 |
| **7** | vie 22/1 → jue 28/1 |
| **8** | vie 29/1 → jue 4/2 |
| **9** | vie 5/2 → jue 11/2 |
| | **vie 12/2 · Defensa final** |

Qué entra en cada sprint lo decide cada estudio en su **plan de sprints**, que se hace en el [sprint 1](sprint-1.md).

**Cada sprint termina con una entrega calificable**: el PR de cierre de `develop` a `main`, integrado antes del cierre (23:59) y con la etiqueta `sprint-N` (`sprint-1`, `sprint-2`…).

<!-- PENDIENTE (profesor): cotejar con el calendario escolar (festivos locales, carnaval, sesiones de evaluación). -->

---

## Cómo trabajamos, de un vistazo

Todo esto ya lo vimos en la UD0: Scrum, sus roles y la Definition of Done en la sesión 4; el flujo y la regla del estudio en [Cómo se trabaja](../propuesta-proyecto-grupal.md#como-se-trabaja); las ramas y los roles técnicos en [Fase 4 · Los recursos](../propuesta-proyecto-grupal.md#fase-4-los-recursos). En las [diapositivas de la UD0](../../slides/ud0.html) los tenéis en los bloques «04 El estudio» y «10 Recursos». Aquí va el resumen.

### El sprint

<div class="dawfs-ciclo">
<svg viewBox="0 13 680 468" role="img" aria-labelledby="ciclo-t ciclo-d" xmlns="http://www.w3.org/2000/svg">
<title id="ciclo-t">El ciclo de un sprint</title>
<desc id="ciclo-d">Ciclo de cinco pasos que se repite cada semana: planning, trabajo, cierre a las 23:59 con el PR de develop a main, revisión del profesor, y review y retro, que da paso al planning del siguiente sprint.</desc>
<defs><marker id="ciclo-flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="c-punta"/></marker></defs>
<path d="M441.7,92.0 A205,205 0 0 1 515.7,164.4" class="c-arco" marker-end="url(#ciclo-flecha)"/>
<path d="M545.0,269.1 A205,205 0 0 1 516.2,374.8" class="c-arco" marker-end="url(#ciclo-flecha)"/>
<path d="M370.3,472.7 A205,205 0 0 1 309.7,472.7" class="c-arco" marker-end="url(#ciclo-flecha)"/>
<path d="M163.8,374.8 A205,205 0 0 1 135.0,269.1" class="c-arco" marker-end="url(#ciclo-flecha)"/>
<path d="M164.3,164.4 A205,205 0 0 1 238.3,92.0" class="c-arco" marker-end="url(#ciclo-flecha)"/>
<text x="340" y="274" class="c-centro">Sprint</text>
<text x="340" y="300" class="c-centro-sub">una semana</text>
<rect x="249.0" y="23.0" width="182" height="84" rx="14" class="c-caja"/>
<text x="340.0" y="49.0" class="c-titulo">Planning</text>
<text x="340.0" y="70.0" class="c-sub">el PO presenta las issues</text>
<text x="340.0" y="87.0" class="c-sub">y el estudio las reparte</text>
<rect x="447.0" y="174.9" width="182" height="84" rx="14" class="c-caja"/>
<text x="538.0" y="200.9" class="c-titulo">Trabajo</text>
<text x="538.0" y="221.9" class="c-sub">en clase y en casa</text>
<text x="538.0" y="238.9" class="c-sub">con el flujo del estudio</text>
<rect x="380.8" y="385.0" width="182" height="84" rx="14" class="c-caja c-destacada"/>
<text x="471.8" y="419.5" class="c-titulo">Cierre · 23:59</text>
<text x="471.8" y="440.5" class="c-sub">PR de develop a main</text>
<rect x="117.2" y="385.0" width="182" height="84" rx="14" class="c-caja"/>
<text x="208.2" y="419.5" class="c-titulo">Revisión</text>
<text x="208.2" y="440.5" class="c-sub">del profesor</text>
<rect x="51.0" y="174.9" width="182" height="84" rx="14" class="c-caja"/>
<text x="142.0" y="200.9" class="c-titulo">Review y retro</text>
<text x="142.0" y="221.9" class="c-sub">enseñáis lo que funciona</text>
<text x="142.0" y="238.9" class="c-sub">y decidís qué cambiar</text>
</svg>
</div>

Lo que no llega al cierre pasa al siguiente sprint como primera tarea, salvo al empezar el sprint 2, cuando primero se monta la CI. No se acumula: se reduce el alcance.

### Las ramas

<div class="dawfs-ciclo dawfs-ramas">
<svg viewBox="-2 0 732 96" role="img" aria-labelledby="ramas-t ramas-d" xmlns="http://www.w3.org/2000/svg">
<title id="ramas-t">Las ramas del estudio</title>
<desc id="ramas-d">Cada issue tiene su rama feature, que vuelve a develop con un pull request revisado por otra persona. Al cerrar el sprint, develop pasa a main con otro pull request.</desc>
<defs><marker id="ramas-flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="c-punta"/></marker></defs>
<path d="M170,58.0 L276,58.0" class="c-arco" marker-end="url(#ramas-flecha)"/>
<text x="223.0" y="30.0" class="c-etiqueta">PR + review</text>
<text x="223.0" y="47.0" class="c-etiqueta">de otra persona</text>
<path d="M452,58.0 L558,58.0" class="c-arco" marker-end="url(#ramas-flecha)"/>
<text x="505.0" y="30.0" class="c-etiqueta">PR al cerrar</text>
<text x="505.0" y="47.0" class="c-etiqueta">el sprint</text>
<rect x="0" y="4" width="164" height="88" rx="14" class="c-caja"/>
<text x="82.0" y="43" class="c-rama">feature/12-login</text>
<text x="82.0" y="66" class="c-sub">una rama por issue</text>
<rect x="282" y="4" width="164" height="88" rx="14" class="c-caja"/>
<text x="364.0" y="43" class="c-rama">develop</text>
<text x="364.0" y="66" class="c-sub">aquí se integra</text>
<rect x="564" y="4" width="164" height="88" rx="14" class="c-caja c-destacada"/>
<text x="646.0" y="43" class="c-rama">main</text>
<text x="646.0" y="66" class="c-sub">solo lo que funciona</text>
</svg>
</div>

Nadie hace *push* directo a `main` ni a `develop`, las dos están protegidas, y **nadie mergea su propio PR**. El revisor lee el cambio, comenta y **aprueba**. A partir del sprint 2, la integración continua tiene que estar en verde.

### Los roles

| | Rol | Qué hace |
|---|---|---|
| **Técnicos**<br>uno por persona,<br>todo el proyecto | *Frontend Lead* · *Backend Lead* · *Database Manager* · *QA y despliegue* | Revisa los PR de su capa y responde por ella. No la programa en solitario |
| **Scrum**<br>rotan cada sprint,<br>además del técnico | **Product Owner** | Escribe y prioriza las issues del siguiente sprint, con sus criterios de aceptación |
| | **Scrum Master** | Mantiene el tablero al día, busca revisor para cada PR y avisa si alguien está bloqueado |

Cada issue tiene **una persona responsable**, que la lleva de principio a fin (base de datos, API y pantalla).
