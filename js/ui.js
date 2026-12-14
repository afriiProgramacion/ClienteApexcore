/** Utilidades de interfaz compartidas por todas las vistas. */

export function escaparHTML(texto) {
  return String(texto == null ? '' : texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function crearElemento(tag, clases = [], contenido = '') {
  const el = document.createElement(tag);
  const lista = Array.isArray(clases) ? clases : clases ? [clases] : [];
  lista.forEach((clase) => clase && el.classList.add(clase));
  if (contenido) el.innerHTML = contenido;
  return el;
}

export function abrirModal(contenidoHTML, { signal } = {}) {
  cerrarModal();

  const overlay = crearElemento('div', ['modal-overlay']);
  overlay.innerHTML = `
    <div class="modal-contenido" role="dialog" aria-modal="true">
      <button type="button" class="modal-cerrar" aria-label="Cerrar">&times;</button>
      <div class="modal-cuerpo">${contenidoHTML}</div>
    </div>
  `;
  document.body.append(overlay);
  document.body.style.overflow = 'hidden';

  const cerrar = () => cerrarModal();
  overlay.querySelector('.modal-cerrar').addEventListener('click', cerrar, { signal });
  overlay.addEventListener(
    'click',
    (evento) => {
      if (evento.target === overlay) cerrar();
    },
    { signal }
  );
  window.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') cerrar();
  }, { signal });

  return overlay;
}

export function cerrarModal() {
  const overlay = document.querySelector('.modal-overlay');
  if (overlay) {
    overlay.remove();
    document.body.style.overflow = '';
  }
}

export function mostrarAviso(mensaje, tipo = 'info') {
  const aviso = crearElemento(
    'div',
    ['toast', `toast-${tipo}`],
    escaparHTML(mensaje)
  );
  aviso.setAttribute('role', 'status');
  document.body.append(aviso);
  requestAnimationFrame(() => aviso.classList.add('toast-visible'));
  setTimeout(() => {
    aviso.classList.remove('toast-visible');
    setTimeout(() => aviso.remove(), 300);
  }, 3000);
  return aviso;
}
