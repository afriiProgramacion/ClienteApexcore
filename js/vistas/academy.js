export function vistaAcademy() {
  return {
    html: `
      <main class="main-content" id="contenido">
        <section class="page-header">
          <h1 class="page-title">ApexCore <span>Academy</span></h1>
          <p class="page-description">Aprende los fundamentos de la Fórmula 1.</p>
        </section>
        <section class="academy-grid">
          <article class="academy-card"><div class="academy-card-header"><h2>Reglamento</h2></div>
            <div class="academy-card-body"><p>Conoce las reglas básicas de las carreras: clasificación, salida, paradas y banderas.</p></div></article>
          <article class="academy-card"><div class="academy-card-header"><h2>Monoplazas</h2></div>
            <div class="academy-card-body"><p>Descubre cómo funcionan los coches de Fórmula 1 y qué papel juega cada parte.</p></div></article>
          <article class="academy-card"><div class="academy-card-header"><h2>Estrategia</h2></div>
            <div class="academy-card-body"><p>Aprende sobre neumáticos, paradas y gestión de carrera.</p></div></article>
        </section>
      </main>
    `,
    mount() {},
    destroy() {}
  };
}
