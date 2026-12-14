import { plantillaLogin } from '../plantillas.js';
import { $, inicializarValidacion, limpiarEstado } from '../formularios.js';
import { guardarSesion, obtenerSesion } from '../sesion.js';

export function vistaLogin(router, store) {
  return {
    html: plantillaLogin(),
    async mount(ctx) {
      const form = $('#form-login');
      const error = $('#login-error');
      const estado = $('#estado-login');
      const signal = ctx.signal;

      if (obtenerSesion()) {
        estado.innerHTML = '<p>Ya has iniciado sesión.</p>';
      }

      const validarLogin = (f) => {
        const errores = {};
        const usuario = f.usuario.value.trim();
        const password = f.password.value;

        if (!usuario) errores.usuario = 'Este campo es obligatorio';
        if (!password) errores.password = 'Este campo es obligatorio';

        return errores;
      };

      inicializarValidacion(form, validarLogin, signal, {
        onValid: async () => {
          const usuario = form.usuario.value.trim();
          const password = form.password.value;

          try {
            error.textContent = 'Comprobando usuario...';
            const usuarios = await store.cargar('usuarios');
            const encontrado = usuarios.find(
              (u) => u.usuario === usuario && u.password === password
            );

            if (!encontrado) {
              error.textContent = 'No existe ningún usuario con esos datos.';
              return;
            }

            guardarSesion({
              id: encontrado.id,
              usuario: encontrado.usuario,
              email: encontrado.email
            });

            form.reset();
            error.textContent = '';
            limpiarEstado(estado);
            router.navegar(ctx.query.next || '/');
          } catch (err) {
            error.textContent = 'No se ha podido iniciar sesión. Comprueba el servidor.';
            console.error(err);
          }
        }
      });

      window.addEventListener('apexcore:sesion', () => {
        if (obtenerSesion()) {
          limpiarEstado(estado);
          estado.innerHTML = '<p>Sesión iniciada correctamente.</p>';
        }
      }, { signal });

    },
    destroy() {}
  };
}
