import { obtenerTodos } from '../almacen.js';
import { guardarSesion, obtenerSesion } from '../sesion.js';

function escapar(texto) {
  return String(texto ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

export function vistaLogin({ router, query }) {
  return {
    html: `
      <section class="page-intro">
        <span class="eyebrow">ACCESO</span>
        <h1>Iniciar <span>sesión</span></h1>
        <p>Accede con un usuario registrado para ver las zonas protegidas.</p>
      </section>
      <section class="vista activa" id="vista-login">
        <div id="estado-login" aria-live="polite"></div>
        <form id="form-login" novalidate>
          <div class="campo">
            <label for="login-usuario">Nombre de usuario *</label>
            <input id="login-usuario" name="usuario" type="text" required autocomplete="username">
            <span class="error" id="err-login-usuario" aria-live="polite"></span>
          </div>
          <div class="campo">
            <label for="login-email">Correo electrónico *</label>
            <input id="login-email" name="email" type="email" required autocomplete="email">
            <span class="error" id="err-login-email" aria-live="polite"></span>
          </div>
          <span class="error" id="login-error" aria-live="polite"></span>
          <div class="acciones"><button type="submit">Entrar</button></div>
        </form>
      </section>
    `,
    async mount() {
      if (obtenerSesion()) {
        router.navegar(query.next || '/perfil', { reemplazar: true });
        return;
      }

      const form = document.getElementById('form-login');
      const estado = document.getElementById('estado-login');
      const error = document.getElementById('login-error');

      form.addEventListener('submit', async (evento) => {
        evento.preventDefault();
        error.textContent = '';
        estado.textContent = '';

        const usuario = form.usuario.value.trim();
        const email = form.email.value.trim();
        if (!usuario) { document.getElementById('err-login-usuario').textContent = 'Este campo es obligatorio'; return; }
        if (!email) { document.getElementById('err-login-email').textContent = 'Este campo es obligatorio'; return; }
        document.getElementById('err-login-usuario').textContent = '';
        document.getElementById('err-login-email').textContent = '';

        try {
          estado.textContent = 'Comprobando usuario...';
          const usuarios = await obtenerTodos('usuarios');
          const encontrado = usuarios.find((u) => u.usuario === usuario && u.email === email);
          if (!encontrado) {
            estado.textContent = '';
            error.textContent = 'No existe ningún usuario con esos datos.';
            return;
          }
          guardarSesion({ id: encontrado.id, usuario: encontrado.usuario, email: encontrado.email });
          router.navegar(query.next || '/perfil', { reemplazar: true });
        } catch (e) {
          estado.textContent = '';
          error.textContent = `No se ha podido iniciar sesión: ${escapar(e.message)}`;
        }
      });
    }
  };
}
