import { obtenerTodos } from '../almacen.js';

function escapar(texto) {
  return String(texto ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function obtenerEscuderia(escuderias, id) {
  return escuderias.find((e) => e.id === id);
}

export function vistaPilotos({ router }) {
  let pilotos = [];
  let escuderias = [];
  let abortar = null;

  return {
    html: `
      <section class="page-intro">
        <span class="eyebrow">TEMPORADA 2026</span>
        <h1>Parrilla de <span>pilotos</span></h1>
        <p>Conoce a los protagonistas de la Fórmula 1.</p>
        <p id="resumen-pilotos" class="resumen-pilotos"></p>
      </section>

      <section class="filtros-section">
        <div class="controles-busqueda">
          <div class="search-box">
            <span class="search-icon">⌕</span>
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
    `,
    async mount() {
      const contenedor = document.getElementById('contenedor-pilotos');
      const input = document.getElementById('busqueda-pilotos');
      const select = document.getElementById('filtro-escuderia');
      const resumen = document.getElementById('resumen-pilotos');

      try {
        [pilotos, escuderias] = await Promise.all([
          obtenerTodos('pilotos'),
          obtenerTodos('escuderias')
        ]);
      } catch (error) {
        contenedor.innerHTML = `<p class="error">Error al cargar pilotos: ${escapar(error.message)}. ¿Está el servidor corriendo? (npm run api)</p>`;
        return;
      }

      select.innerHTML = '<option value="">Todas las escuderías</option>';
      escuderias.forEach((esc) => {
        const opt = document.createElement('option');
        opt.value = esc.id;
        opt.textContent = esc.nombre;
        select.appendChild(opt);
      });

      const render = (lista) => {
        contenedor.innerHTML = '';
        if (!lista.length) {
          contenedor.innerHTML = '<p>No se encontraron pilotos.</p>';
        }
        lista.forEach((piloto) => {
          const esc = obtenerEscuderia(escuderias, piloto.escuderiaId);
          const card = document.createElement('article');
          card.className = 'piloto';
          card.tabIndex = 0;
          if (esc?.color) card.style.borderTopColor = esc.color;
          card.innerHTML = `
            <img src="${escapar(piloto.foto)}" alt="${escapar(piloto.nombre)}" class="piloto-foto" loading="lazy">
            <h2>${escapar(piloto.nombre)}</h2>
            <p>Dorsal: ${escapar(piloto.dorsal)} · ${escapar(piloto.siglas)}</p>
            <p>${escapar(esc?.nombre || piloto.equipo || '')}</p>
            <p class="piloto-nac">${escapar(piloto.nacionalidad || piloto.pais || '')}</p>
          `;
          const abrir = () => router.navegar(`/pilotos/${piloto.id}`);
          card.addEventListener('click', abrir);
          card.addEventListener('keydown', (e) => { if (e.key === 'Enter') abrir(); });
          contenedor.appendChild(card);
        });

        const vistos = new Set(lista.map((p) => p.escuderiaId).filter(Boolean));
        resumen.textContent = `${lista.length} pilotos y ${vistos.size} escuderías distintas.`;
      };

      const aplicarFiltros = () => {
        const texto = input.value.trim().toLowerCase();
        const escId = select.value;
        const filtrados = pilotos.filter((p) => {
          const esc = obtenerEscuderia(escuderias, p.escuderiaId);
          const coincideTexto = !texto ||
            p.nombre.toLowerCase().includes(texto) ||
            (p.siglas || '').toLowerCase().includes(texto) ||
            (esc?.nombre || '').toLowerCase().includes(texto);
          const coincideEsc = !escId || p.escuderiaId === escId;
          return coincideTexto && coincideEsc;
        });
        render(filtrados);
      };

      input.addEventListener('input', aplicarFiltros);
      select.addEventListener('change', aplicarFiltros);
      abortar = () => {
        input.removeEventListener('input', aplicarFiltros);
        select.removeEventListener('change', aplicarFiltros);
      };

      aplicarFiltros();
    },
    destroy() {
      if (abortar) abortar();
    }
  };
}

export function vistaDetallePiloto({ params }) {
  return {
    html: `
      <section class="page-intro">
        <a href="#/pilotos" class="btn-volver">← Volver a pilotos</a>
        <p id="estado-detalle">Cargando piloto...</p>
      </section>
      <section id="detalle-piloto" class="detalle-piloto"></section>
    `,
    async mount() {
      const estado = document.getElementById('estado-detalle');
      const detalle = document.getElementById('detalle-piloto');
      try {
        const [pilotos, escuderias] = await Promise.all([
          obtenerTodos('pilotos'),
          obtenerTodos('escuderias')
        ]);
        const piloto = pilotos.find((p) => String(p.id) === String(params.id));
        if (!piloto) {
          estado.textContent = 'Piloto no encontrado.';
          return;
        }
        const esc = obtenerEscuderia(escuderias, piloto.escuderiaId);
        estado.textContent = '';
        detalle.innerHTML = `
          <article class="piloto piloto--detalle" style="border-top-color:${escapar(esc?.color || '#e63946')}">
            <img src="${escapar(piloto.foto)}" alt="${escapar(piloto.nombre)}" class="piloto-foto" loading="lazy">
            <h2>${escapar(piloto.nombre)}</h2>
            <p>Dorsal: ${escapar(piloto.dorsal)} · ${escapar(piloto.siglas)}</p>
            <p>Equipo: ${escapar(esc?.nombre || piloto.equipo || '—')}</p>
            <p>Nacionalidad: ${escapar(piloto.nacionalidad || piloto.pais || '—')}</p>
          </article>
        `;
      } catch (error) {
        estado.innerHTML = `<span class="error">Error al cargar el piloto: ${escapar(error.message)}.</span>`;
      }
    }
  };
}
