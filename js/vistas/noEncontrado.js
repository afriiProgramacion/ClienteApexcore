export function vistaNoEncontrado() {
  return {
    html: `
      <main class="main-content" id="contenido">
        <section class="page-intro">
          <span class="eyebrow">ERROR 404</span>
          <h1>Esta página no existe</h1>
          <p>La ruta que has solicitado no está en ApexCore.</p>
          <a href="#/" class="btn btn-secondary">Volver al inicio</a>
        </section>
      </main>
    `,
    mount() {},
    destroy() {}
  };
}
