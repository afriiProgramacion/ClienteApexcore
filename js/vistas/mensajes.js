import { obtenerTodos, borrar } from '../almacen.js';

function esc(t) { return String(t ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'); }

export function vistaMensajes() {
  return {
    html: `
      <section class="page-intro"><span class="eyebrow">ZONA PROTEGIDA</span><h1>Mensajes <span>recibidos</span></h1><p>Mensajes enviados desde el formulario de contacto.</p></section>
      <section class="vista activa" id="vista-mensajes">
        <div id="estado-mensajes" aria-live="polite"></div>
        <ul id="lista-mensajes"></ul>
        <p id="sin-mensajes" hidden>Todavía no hay mensajes.</p>
      </section>`,
    async mount() {
      const lista = document.getElementById('lista-mensajes');
      const estado = document.getElementById('estado-mensajes');
      const sin = document.getElementById('sin-mensajes');
      async function cargar() {
        try {
          const mensajes = await obtenerTodos('mensajes');
          lista.innerHTML = '';
          sin.hidden = mensajes.length > 0;
          mensajes.forEach((m) => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${esc(m.nombre)}</strong> (${esc(m.email)}) — ${esc(m.motivo || '')}<p>${esc(m.mensaje)}</p>
              <button type="button" class="borrar" data-id="${esc(m.id)}">Borrar</button>`;
            lista.appendChild(li);
          });
        } catch (e) { estado.textContent = `Error al cargar mensajes: ${e.message}`; }
      }
      lista.addEventListener('click', async (e) => {
        const btn = e.target.closest('button.borrar'); if (!btn) return;
        if (!confirm('¿Eliminar este mensaje?')) return;
        try { await borrar('mensajes', btn.dataset.id); await cargar(); }
        catch (err) { estado.textContent = `No se pudo borrar: ${err.message}`; }
      });
      await cargar();
    }
  };
}
