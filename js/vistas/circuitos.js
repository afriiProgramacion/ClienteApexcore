import { escaparHTML } from '../ui.js';

export function vistaCircuitos(router, store) {
  return {
    html: `
      <main class="main-content" id="contenido">
        <section class="page-intro">
          <span class="eyebrow">TEMPORADA 2026</span>
          <h1>Circuitos del <span>calendario</span></h1>
          <p>Recorre las sedes del mundial y consulta la ficha de cada circuito.</p>
        </section>
        <section class="pilotos-section">
          <div class="section-heading"><h2>El calendario</h2><span>F1 / 2026</span></div>
          <div id="contenedor-circuitos" class="pilotos-grid"></div>
        </section>
      </main>
    `,
    async mount(ctx) {
      const contenedor = document.querySelector('#contenedor-circuitos');
      try {
        const circuitos = await store.cargar('circuitos');

        circuitos.forEach((circuito) => {
          const tarjeta = document.createElement('div');
          tarjeta.className = 'piloto';
          tarjeta.style.borderTopColor = circuito.color || '#e63946';
          tarjeta.innerHTML = `
            <h2>${escaparHTML(circuito.nombre)}</h2>
            <p>${escaparHTML(circuito.pais)}</p>
            <p class="piloto-nac">${escaparHTML(circuito.localidad)}</p>
          `;
          tarjeta.addEventListener('click', () => {
            router.navegar(`/circuitos/${circuito.id}`);
          }, { signal: ctx.signal });
          contenedor.append(tarjeta);
        });
      } catch (error) {
        contenedor.innerHTML = `<p class="error">Error al cargar circuitos: ${escaparHTML(error.message)}. ¿Está el servidor corriendo? (npm run api)</p>`;
      }
    },
    destroy() {}
  };
}

export function vistaDetalleCircuito(router, store) {
  return {
    html: `<main class="main-content" id="contenido"><p>Cargando ficha…</p></main>`,
    async mount(ctx) {
      const outlet = document.querySelector('#contenido');
      try {
        const circuitos = await store.cargar('circuitos');
        const circuito = circuitos.find((c) => String(c.id) === ctx.params.id);

        if (!circuito) {
          outlet.innerHTML = `<section class="page-intro"><h1>Circuito no encontrado</h1><a href="#/circuitos" class="btn btn-secondary">Volver a circuitos</a></section>`;
          return;
        }

        outlet.innerHTML = `
          <section class="page-intro">
            <span class="eyebrow">FICHA DEL CIRCUITO</span>
            <h1>${escaparHTML(circuito.nombre)}</h1>
            <p><strong>País:</strong> ${escaparHTML(circuito.pais)}</p>
            <p><strong>Localidad:</strong> ${escaparHTML(circuito.localidad)}</p>
            <p><strong>Longitud:</strong> ${escaparHTML(circuito.longitud)} km</p>
            <p><strong>Vueltas:</strong> ${escaparHTML(circuito.vueltas)}</p>
            <p>${escaparHTML(circuito.descripcion)}</p>
            <a href="#/circuitos" class="btn btn-secondary">Volver a circuitos</a>
          </section>
        `;
      } catch (error) {
        outlet.innerHTML = `<p class="error">No se ha podido cargar la ficha: ${escaparHTML(error.message)}</p>`;
      }
    },
    destroy() {}
  };
}
