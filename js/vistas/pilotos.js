import { escaparHTML } from '../ui.js';

function fichaPiloto(piloto, escuderia) {
  return `
    <section class="page-intro">
      <span class="eyebrow">FICHA DEL PILOTO</span>
      <h1>${escaparHTML(piloto.nombre)}</h1>
      <img src="${escaparHTML(piloto.foto)}" alt="${escaparHTML(piloto.nombre)}" class="piloto-foto-detalle">
      <p><strong>Dorsal:</strong> ${escaparHTML(piloto.dorsal)}</p>
      <p><strong>Siglas:</strong> ${escaparHTML(piloto.siglas)}</p>
      <p><strong>Equipo:</strong> ${escaparHTML(escuderia?.nombre || piloto.equipo || '—')}</p>
      <p><strong>Nacionalidad:</strong> ${escaparHTML(piloto.nacionalidad || piloto.pais || '—')}</p>
      <a href="#/pilotos" class="btn btn-secondary">Volver a pilotos</a>
    </section>
  `;
}

export function vistaPilotos(router, store) {
  return {
    html: `
      <main class="main-content" id="contenido">
        <section class="page-intro">
          <span class="eyebrow">TEMPORADA 2026</span>
          <h1>Parrilla de <span>pilotos</span></h1>
          <p>Conoce a los protagonistas de la Fórmula 1. Busca por nombre, siglas o escudería.</p>
          <p id="resumen-pilotos" class="resumen-pilotos"></p>
        </section>
        <section class="filtros-section">
          <div class="controles-busqueda">
            <div class="search-box"><span class="search-icon">⌕</span>
              <input type="search" id="busqueda-pilotos" placeholder="Buscar piloto por nombre o siglas..." aria-label="Buscar piloto">
            </div>
            <select id="filtro-escuderia" aria-label="Filtrar por escudería">
              <option value="">Todas las escuderías</option>
            </select>
          </div>
        </section>
        <section class="pilotos-section">
          <div class="section-heading"><h2>Los protagonistas</h2><span>F1 / 2026</span></div>
          <div id="contenedor-pilotos" class="pilotos-grid"></div>
        </section>
      </main>
    `,
    async mount(ctx) {
      const contenedor = document.querySelector('#contenedor-pilotos');
      const resumen = document.querySelector('#resumen-pilotos');
      const busqueda = document.querySelector('#busqueda-pilotos');
      const filtro = document.querySelector('#filtro-escuderia');
      const signal = ctx.signal;

      try {
        const [pilotos, escuderias] = await Promise.all([
          store.cargar('pilotos'),
          store.cargar('escuderias')
        ]);

        const escuderiaPorId = new Map(escuderias.map((esc) => [esc.id, esc]));

        escuderias.forEach((esc) => {
          const opcion = document.createElement('option');
          opcion.value = esc.id;
          opcion.textContent = esc.nombre;
          filtro.append(opcion);
        });

        const aplicar = () => {
          const q = busqueda.value.trim().toLowerCase();
          const escuderiaId = filtro.value;
          const filtrados = pilotos.filter((p) => {
            const esc = escuderiaPorId.get(p.escuderiaId);
            const coincideTexto = !q ||
              p.nombre.toLowerCase().includes(q) ||
              (p.siglas || '').toLowerCase().includes(q) ||
              (esc?.nombre || '').toLowerCase().includes(q);
            return coincideTexto && (!escuderiaId || p.escuderiaId === escuderiaId);
          });

          contenedor.replaceChildren();
          resumen.textContent = `${filtrados.length} pilotos y ${
            new Set(filtrados.map((p) => p.escuderiaId)).size
          } escuderías distintas.`;
          store.filtroPilotos = { q, escuderia: escuderiaId };

          filtrados.forEach((piloto) => {
            const tarjeta = document.createElement('div');
            tarjeta.className = 'piloto';
            const esc = escuderiaPorId.get(piloto.escuderiaId);
            if (esc?.color) tarjeta.style.borderTopColor = esc.color;

            tarjeta.innerHTML = `
              <img src="${escaparHTML(piloto.foto)}" alt="${escaparHTML(piloto.nombre)}" class="piloto-foto" loading="lazy">
              <h2>${escaparHTML(piloto.nombre)}</h2>
              <p>Dorsal: ${escaparHTML(piloto.dorsal)} · ${escaparHTML(piloto.siglas)}</p>
              <p>${escaparHTML(esc?.nombre || piloto.equipo || '')}</p>
              <p class="piloto-nac">${escaparHTML(piloto.nacionalidad || piloto.pais || '')}</p>
            `;
            tarjeta.addEventListener('click', () => {
              router.navegar(`/pilotos/${piloto.id}`);
            }, { signal });
            contenedor.append(tarjeta);
          });
        };

        const guardarEnUrl = () => {
          const params = new URLSearchParams();
          if (busqueda.value.trim()) params.set('q', busqueda.value.trim());
          if (filtro.value) params.set('escuderia', filtro.value);
          const query = params.toString();
          const ruta = `/pilotos${query ? `?${query}` : ''}`;
          window.history.replaceState(null, '', `#${ruta}`);
          router.actual = { path: '/pilotos', params: {}, query: Object.fromEntries(params) };
        };

        busqueda.value = ctx.query.q || store.filtroPilotos.q || '';
        filtro.value = ctx.query.escuderia || store.filtroPilotos.escuderia || '';
        aplicar();
        busqueda.addEventListener('input', () => { aplicar(); guardarEnUrl(); }, { signal });
        filtro.addEventListener('change', () => { aplicar(); guardarEnUrl(); }, { signal });
      } catch (error) {
        contenedor.innerHTML = `<p class="error">Error al cargar pilotos: ${escaparHTML(error.message)}. ¿Está el servidor corriendo? (npm run api)</p>`;
      }
    },
    destroy() {}
  };
}

export function vistaDetallePiloto(router, store) {
  return {
    html: `<main class="main-content" id="contenido"><p>Cargando ficha…</p></main>`,
    async mount(ctx) {
      const outlet = document.querySelector('#contenido');
      try {
        const [pilotos, escuderias] = await Promise.all([
          store.cargar('pilotos'),
          store.cargar('escuderias')
        ]);
        const piloto = pilotos.find((p) => String(p.id) === ctx.params.id);

        if (!piloto) {
          outlet.innerHTML = `<section class="page-intro"><h1>Piloto no encontrado</h1><a href="#/pilotos" class="btn btn-secondary">Volver a pilotos</a></section>`;
          return;
        }

        const escuderia = escuderias.find((e) => e.id === piloto.escuderiaId);
        outlet.innerHTML = fichaPiloto(piloto, escuderia);
      } catch (error) {
        outlet.innerHTML = `<p class="error">No se ha podido cargar la ficha: ${escaparHTML(error.message)}</p>`;
      }
    },
    destroy() {}
  };
}
