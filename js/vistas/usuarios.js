import { obtenerTodos, borrar } from '../almacen.js';

function esc(t) { return String(t ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'); }

export function vistaUsuarios() {
  return {
    html: `
      <section class="page-intro"><span class="eyebrow">ZONA PROTEGIDA</span><h1>Usuarios <span>registrados</span></h1><p>Listado de usuarios de la comunidad.</p></section>
      <section class="vista activa" id="vista-usuarios">
        <div id="estado-usuarios" aria-live="polite"></div>
        <table id="tabla-usuarios"><thead><tr><th>Usuario</th><th>Email</th><th>Nacimiento</th><th>Acciones</th></tr></thead><tbody></tbody></table>
        <p id="sin-usuarios" hidden>Todavía no hay usuarios registrados en ApexCore.</p>
      </section>`,
    async mount() {
      const tbody = document.querySelector('#tabla-usuarios tbody');
      const estado = document.getElementById('estado-usuarios');
      const sin = document.getElementById('sin-usuarios');
      async function cargar() {
        try {
          const usuarios = await obtenerTodos('usuarios');
          tbody.innerHTML = '';
          sin.hidden = usuarios.length > 0;
          usuarios.forEach((u) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${esc(u.usuario)}</td><td>${esc(u.email)}</td><td>${esc(u.nacimiento || '-')}</td>
              <td><button type="button" class="borrar" data-id="${esc(u.id)}">Borrar</button></td>`;
            tbody.appendChild(tr);
          });
        } catch (e) { estado.textContent = `Error al cargar usuarios: ${e.message}`; }
      }
      tbody.addEventListener('click', async (e) => {
        const btn = e.target.closest('button.borrar');
        if (!btn) return;
        if (!confirm('¿Eliminar este usuario?')) return;
        try { await borrar('usuarios', btn.dataset.id); await cargar(); }
        catch (err) { estado.textContent = `No se pudo borrar: ${err.message}`; }
      });
      await cargar();
    }
  };
}
