export function vistaInicio() {
  return {
    html: `
      <main class="main-content" id="contenido">
        <section class="page-intro">
          <span class="eyebrow">TEMPORADA 2026</span>
          <h1>Lo mejor para los fans de la <span>Fórmula 1</span></h1>
          <p>Pilotos, escuderías, circuitos y mucho más. ApexCore es tu punto de encuentro con el mundial.</p>
        </section>
        <section class="academy-grid">
          <article class="academy-card"><div class="academy-card-header"><h2>Pilotos</h2></div>
            <div class="academy-card-body"><p>Descubre la parrilla completa y la ficha de cada piloto.</p>
              <a href="#/pilotos" class="btn btn-secondary">Ver pilotos</a></div></article>
          <article class="academy-card"><div class="academy-card-header"><h2>Escuderías</h2></div>
            <div class="academy-card-body"><p>Los equipos, sus colores y sus pilotos.</p>
              <a href="#/escuderias" class="btn btn-secondary">Ver escuderías</a></div></article>
          <article class="academy-card"><div class="academy-card-header"><h2>Circuitos</h2></div>
            <div class="academy-card-body"><p>Recorre el calendario de la temporada.</p>
              <a href="#/circuitos" class="btn btn-secondary">Ver circuitos</a></div></article>
        </section>
      </main>
    `,
    mount() {},
    destroy() {}
  };
}
