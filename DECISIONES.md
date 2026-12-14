# Decisiones del Hito 4

## 1. Punto de partida

2026-12-14 · Hito 4 · Punto de partida  
Afri eligió no hacer `git reset` y restaurar el árbol de trabajo al estado exacto que tenía antes de la intervención del agente, para no perder su sesión de Marea de hoy y del otro día. Consideró partir de `origin/main` o reiniciar `main`, pero descartó ambas opciones porque no conservaban su trabajo sin commitear.  
Ayuda de la IA: comprobó con `git log` y `git stash list` que no había stash y que el punto de partida era `dd2c440` + cambios en el árbol de trabajo; propuso restaurar archivos y borrar únicamente los creados por ella, sin mover `HEAD`.

## 2. Primer resultado

2026-12-14 · Hito 4 · Primer resultado  
Afri eligió implementar en el primer trozo el router hash con un único `index.html` y migrar ya las vistas reales de pilotos y escuderías (listado, filtro/búsqueda y detalle) dentro de la SPA. Consideró empezar con vistas de prueba o usar History API. Descartó las vistas de prueba porque quería ver valor real pronto y descartó History API porque al recargar/pegar rutas en servidor estático necesita configuración extra.  
Ayuda de la IA: comparó ventaja y coste de las tres opciones y señaló el riesgo de mezclar errores de router y de datos en un mismo trozo.

## 3. Vistas públicas y API

2026-12-14 · Hito 4 · Vistas públicas y API  
Afri eligió la opción 3: integrar `circuitos` y `academy` en la SPA y corregir el desajuste de la API antes de integrar formularios y sesión, para completar la navegación pública y dejar el arranque reproducible. Para `circuitos`, decidió añadir una colección en `json/db.json` servida por la API, con la misma estructura que pilotos y escuderías, para mantener coherencia y reutilizar `almacen.js`. Consideró integrar antes formularios/sesión o no tocar la API.  
Ayuda de la IA: señaló el bloqueo de `npm run api` (apuntaba a `db.json` raíz) y propuso la opción combinada.

## 4. Sesión y guards

2026-12-14 · Hito 4 · Sesión y guards  
Afri eligió la opción 2: implementar primero login, cierre de sesión y guards en la SPA (sin migrar aún registro/contacto/usuarios/mensajes completos), para comprobar con un trozo pequeño que el acceso depende del estado de sesión.  
Ayuda de la IA: propuso dividir el área de usuarios en dos trozos para reducir riesgo.

## 5. Cierre SPA

2026-12-14 · Hito 4 · Cierre SPA  
Afri eligió cerrar el Hito 4 en un solo trozo: migrar registro/contacto/usuarios/mensajes a la SPA, proteger usuarios/mensajes con guards, completar README/DECISIONES y dejar lint pasando.  
Ayuda de la IA: agrupó el trabajo restante para reducir turnos manteniendo la aprobación previa.

## 6. Paso con el agente y OOP

2026-12-14 · Hito 4 · Uso del agente y clase  
Afri pidió rehacer el Hito 4 desde su estado previo y seguir metodo-dawfs (decisiones por turno, plan aprobado antes de editar). La IA propuso la arquitectura (router hash, vistas por módulo, guards) y generó código de cada trozo aprobado; Afri revisó, corrigió el rumbo (restaurar su estado sin tocar git) y aprobó cada plan. Se cambió: restauración del punto de partida, router hash real, migración de vistas, sesión/guards y cierre de docs/lint. Motivo: cumplir el hito con trazabilidad y poder defenderlo.

Características de POO reconocidas en `js/router.js` (`class ApexRouter`):
- **Clase/instancia**: `new ApexRouter(...)` crea el router de la app.
- **Encapsulación/estado**: propiedades (`rutas`, `outlet`, `sesion`, `vistaActual`) guardan estado interno.
- **Constructor**: inicializa dependencias y registra rutas.
- **Métodos de instancia**: `registrarRutas`, `start`, `navegar`, `parsear`, `resolver` definen comportamiento.
- **Abstracción/polimorfismo por contrato**: cada vista expone `{ html, mount, destroy }`; el router las trata igual sin conocer su detalle.
