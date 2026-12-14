import { obtenerSesion } from '../sesion.js';

function escapar(texto) {
  return String(texto ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function vistaPerfil() {
  const sesion = obtenerSesion();
  return {
    html: `
      <section class="page-intro">
        <span class="eyebrow">ZONA PROTEGIDA</span>
        <h1>Tu <span>perfil</span></h1>
        <p>Esta vista solo es accesible con sesión iniciada.</p>
      </section>
      <section class="vista activa">
        <p><strong>Usuario:</strong> ${escapar(sesion?.usuario || '')}</p>
        <p><strong>Email:</strong> ${escapar(sesion?.email || '')}</p>
      </section>
    `
  };
}
