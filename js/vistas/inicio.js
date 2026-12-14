export function vistaInicio() {
  return {
    html: `
      <section class="page-intro">
        <span class="eyebrow">TEMPORADA 2026</span>
        <h1>Lo mejor para los fans de la <span>Fórmula 1</span></h1>
        <p>Explora pilotos y escuderías desde una sola página, sin recargas.</p>
      </section>
      <section class="pilotos-section">
        <div class="section-heading"><h2>Explora la app</h2><span>SPA</span></div>
        <div class="pilotos-grid">
          <a class="piloto" href="#/pilotos"><h2>Pilotos</h2><p>Parrilla, búsqueda y ficha.</p></a>
          <a class="piloto" href="#/escuderias"><h2>Escuderías</h2><p>Equipos y sus pilotos.</p></a>
        </div>
      </section>
    `
  };
}
