import { obtenerTodos } from '../almacen.js';

function escapar(texto) {
  return String(texto ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function vistaCircuitos({ router }) {
  return {
    html: `
      <section class="page-intro">
        <span class="eyebrow">CALENDARIO 2026</span>
        <h1>Circuitos del <span>mundial</span></h1>
        <p>Los trazados donde se decide el campeonato.</p>
      </section>
      <section class="pilotos-section">
        <div class="section-heading"><h2>Circuitos</h2><span>F1 / 2026</span></div>
        <div id="contenedor-circuitos" class="pilotos-grid"></div>
        <p id="estado-circuitos" class="error" aria-live="polite"></p>
      </section>
    `,
    async mount() {
      const contenedor = document.getElementById('contenedor-circuitos');
      const estado = document.getElementById('estado-circuitos');
      try {
        const circuitos = await obtenerTodos('circuitos');
        contenedor.innerHTML = '';
        circuitos.forEach((circuito) => {
          const card = document.createElement('article');
          card.className = 'piloto';
          card.tabIndex = 0;
          card.innerHTML = `
            <h2>${escapar(circuito.nombre)}</h2>
            <p>${escapar(circuito.localidad)} · ${escapar(circuito.pais)}</p>
            <p>${escapar(circuito.longitudKm)} km · ${escapar(circuito.vueltas)} vueltas</p>
          `;
          const abrir = () => router.navegar(`/circuitos/${circuito.id}`);
          card.addEventListener('click', abrir);
          card.addEventListener('keydown', (e) => { if (e.key === 'Enter') abrir(); });
          contenedor.appendChild(card);
        });
      } catch (error) {
        estado.textContent = `Error al cargar circuitos: ${error.message}. ¿Está el servidor corriendo? (npm run api)`;
      }
    }
  };
}

export function vistaDetalleCircuito({ params }) {
  return {
    html: `
      <section class="page-intro">
        <a href="#/circuitos" class="btn-volver">← Volver a circuitos</a>
        <p id="estado-detalle">Cargando circuito...</p>
      </section>
      <section id="detalle-circuito" class="detalle-piloto"></section>
    `,
    async mount() {
      const estado = document.getElementById('estado-detalle');
      const detalle = document.getElementById('detalle-circuito');
      try {
        const circuitos = await obtenerTodos('circuitos');
        const circuito = circuitos.find((c) => String(c.id) === String(params.id));
        if (!circuito) {
          estado.textContent = 'Circuito no encontrado.';
          return;
        }
        estado.textContent = '';
        detalle.innerHTML = `
          <article class="piloto piloto--detalle">
            <h2>${escapar(circuito.nombre)}</h2>
            <p><strong>País:</strong> ${escapar(circuito.pais)}</p>
            <p><strong>Localidad:</strong> ${escapar(circuito.localidad)}</p>
            <p><strong>Longitud:</strong> ${escapar(circuito.longitudKm)} km</p>
            <p><strong>Vueltas:</strong> ${escapar(circuito.vueltas)}</p>
            <p><strong>Curvas:</strong> ${escapar(circuito.curvas)}</p>
          </article>
        `;
      } catch (error) {
        estado.innerHTML = `<span class="error">Error al cargar el circuito: ${escapar(error.message)}.</span>`;
      }
    }
  };
}
