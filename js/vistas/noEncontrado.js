export function vistaNoEncontrada({ path }) {
  return {
    html: `
      <section class="page-intro">
        <span class="eyebrow">404</span>
        <h1>Ruta no encontrada</h1>
        <p>No existe ninguna vista para <code>${path || ''}</code>.</p>
        <p><a href="#/" class="btn-volver">Ir al inicio</a></p>
      </section>
    `
  };
}
