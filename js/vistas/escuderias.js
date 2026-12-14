import { escaparHTML } from '../ui.js';

export function vistaEscuderias(router, store) {
  return {
    html: `
      <main class="main-content" id="contenido">
        <section class="page-intro">
          <span class="eyebrow">TEMPORADA 2026</span>
          <h1>Escuderías del <span>mundial</span></h1>
          <p>Los equipos que compiten por el título, sus colores y sus pilotos.</p>
        </section>
        <section class="escuderias-section">
          <div class="section-heading"><h2>Los equipos</h2><span>F1 / 2026</span></div>
          <div id="contenedor-escuderias" class="escuderias-grid"></div>
        </section>
      </main>
    `,
    async mount(ctx) {
      const contenedor = document.querySelector('#contenedor-escuderias');
      try {
        const escuderias = await store.cargar('escuderias');

        escuderias.forEach((escuderia) => {
          const tarjeta = document.createElement('div');
          tarjeta.className = 'escuderia';
          if (escuderia.color) tarjeta.style.borderTopColor = escuderia.color;
          tarjeta.innerHTML = `<h2>${escaparHTML(escuderia.nombre)}</h2><p>Color: ${escaparHTML(escuderia.color)}</p>`;
          tarjeta.addEventListener('click', () => {
            router.navegar(`/escuderias/${escuderia.id}`);
          }, { signal: ctx.signal });
          contenedor.append(tarjeta);
        });
      } catch (error) {
        contenedor.innerHTML = `<p class="error">Error al cargar escuderías: ${escaparHTML(error.message)}. ¿Está el servidor corriendo? (npm run api)</p>`;
      }
    },
    destroy() {}
  };
}

export function vistaDetalleEscuderia(router, store) {
  return {
    html: `<main class="main-content" id="contenido"><p>Cargando ficha…</p></main>`,
    async mount(ctx) {
      const outlet = document.querySelector('#contenido');
      try {
        const escuderias = await store.cargar('escuderias');
        const pilotos = await store.cargar('pilotos');
        const escuderia = escuderias.find((e) => e.id === ctx.params.id);

        if (!escuderia) {
          outlet.innerHTML = `<section class="page-intro"><h1>Escudería no encontrada</h1><a href="#/escuderias" class="btn btn-secondary">Volver a escuderías</a></section>`;
          return;
        }

        const nombres = pilotos
          .filter((p) => p.escuderiaId === escuderia.id)
          .map((p) => p.nombre);

        outlet.innerHTML = `
          <section class="page-intro">
            <span class="eyebrow">FICHA DEL EQUIPO</span>
            <h1>${escaparHTML(escuderia.nombre)}</h1>
            <p><strong>Color:</strong> ${escaparHTML(escuderia.color)}</p>
            <p><strong>Pilotos:</strong> ${escaparHTML(nombres.join(', ') || '—')}</p>
            <a href="#/escuderias" class="btn btn-secondary">Volver a escuderías</a>
          </section>
        `;
      } catch (error) {
        outlet.innerHTML = `<p class="error">No se ha podido cargar la ficha: ${escaparHTML(error.message)}</p>`;
      }
    },
    destroy() {}
  };
}
