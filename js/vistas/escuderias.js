import { obtenerTodos } from '../almacen.js';

function escapar(texto) {
  return String(texto ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function vistaEscuderias({ router }) {
  return {
    html: `
      <section class="page-intro">
        <span class="eyebrow">TEMPORADA 2026</span>
        <h1>Escuderías del <span>mundial</span></h1>
        <p>Conoce a los equipos que compiten por el título.</p>
      </section>
      <section class="escuderias-section">
        <div class="section-heading"><h2>Los equipos</h2><span>F1 / 2026</span></div>
        <div id="contenedor-escuderias" class="escuderias-grid"></div>
        <p id="estado-escuderias" class="error" aria-live="polite"></p>
      </section>
    `,
    async mount() {
      const contenedor = document.getElementById('contenedor-escuderias');
      const estado = document.getElementById('estado-escuderias');
      try {
        const escuderias = await obtenerTodos('escuderias');
        contenedor.innerHTML = '';
        escuderias.forEach((escuderia) => {
          const card = document.createElement('article');
          card.className = 'escuderia';
          card.tabIndex = 0;
          if (escuderia.color) card.style.borderTopColor = escuderia.color;
          card.innerHTML = `
            <h2>${escapar(escuderia.nombre)}</h2>
            <p>Color: ${escapar(escuderia.color)}</p>
          `;
          const abrir = () => router.navegar(`/escuderias/${escuderia.id}`);
          card.addEventListener('click', abrir);
          card.addEventListener('keydown', (e) => { if (e.key === 'Enter') abrir(); });
          contenedor.appendChild(card);
        });
      } catch (error) {
        estado.textContent = `Error al cargar escuderías: ${error.message}. ¿Está el servidor corriendo? (npm run api)`;
      }
    }
  };
}

export function vistaDetalleEscuderia({ params }) {
  return {
    html: `
      <section class="page-intro">
        <a href="#/escuderias" class="btn-volver">← Volver a escuderías</a>
        <p id="estado-detalle">Cargando escudería...</p>
      </section>
      <section id="detalle-escuderia" class="detalle-escuderia"></section>
    `,
    async mount() {
      const estado = document.getElementById('estado-detalle');
      const detalle = document.getElementById('detalle-escuderia');
      try {
        const [escuderias, pilotos] = await Promise.all([
          obtenerTodos('escuderias'),
          obtenerTodos('pilotos')
        ]);
        const escuderia = escuderias.find((e) => String(e.id) === String(params.id));
        if (!escuderia) {
          estado.textContent = 'Escudería no encontrada.';
          return;
        }
        const pilotosEsc = pilotos.filter((p) => p.escuderiaId === escuderia.id);
        estado.textContent = '';
        detalle.innerHTML = `
          <article class="escuderia" style="border-top-color:${escapar(escuderia.color || '#e63946')}">
            <h2>${escapar(escuderia.nombre)}</h2>
            <p><strong>Color:</strong> ${escapar(escuderia.color)}</p>
            <p><strong>Pilotos:</strong> ${escapar(pilotosEsc.map((p) => p.nombre).join(', ') || '—')}</p>
          </article>
        `;
      } catch (error) {
        estado.innerHTML = `<span class="error">Error al cargar la escudería: ${escapar(error.message)}.</span>`;
      }
    }
  };
}
