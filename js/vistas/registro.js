import { plantillaRegistro } from '../plantillas.js';
import {
  $, erroresRegistro, formularioARegistro, inicializarValidacion,
  limpiarErrores, mostrarEstado, limpiarEstado, setMaxFechaNacimiento
} from '../formularios.js';

export function vistaRegistro(router, store) {
  return {
    html: plantillaRegistro(),
    mount(ctx) {
      const form = $('#form-registro');
      const estado = $('#estado-registro');
      const id = $('#reg-id');
      const cancelar = $('#btn-cancelar-edicion');
      const signal = ctx.signal;

      setMaxFechaNacimiento();

      const vaciar = () => {
        form.reset();
        id.value = '';
        cancelar.hidden = true;
        limpiarErrores(form);
      };

      cancelar.addEventListener('click', () => {
        vaciar();
        router.navegar('/registro');
      }, { signal });

      const editarId = ctx.query.editar;

      if (editarId) {
        store.cargar('usuarios').then((usuarios) => {
          const usuario = usuarios.find((u) => String(u.id) === editarId);
          if (!usuario) return;
          form.usuario.value = usuario.usuario;
          form.email.value = usuario.email;
          form.nacimiento.value = usuario.nacimiento;
          form.terminos.checked = Boolean(usuario.terminos);
          id.value = usuario.id;
          cancelar.hidden = false;
          limpiarErrores(form);
        }).catch((error) => console.error('No se ha podido cargar el usuario:', error));
      }

      inicializarValidacion(form, erroresRegistro, signal, {
        onInput: (input) => {
          if (input.name === 'mensaje') {
            const contador = $('#contador-mensaje');
            if (contador) contador.textContent = input.value.length;
          }
        },
        onValid: async () => {
          const datos = formularioARegistro(form);
          const modoEdicion = Boolean(id.value);

          try {
            mostrarEstado(estado, 'Guardando usuario...');

            if (modoEdicion) {
              const { actualizar } = await import('../almacen.js');
              await actualizar('usuarios', id.value, datos);
            } else {
              const { crear } = await import('../almacen.js');
              await crear('usuarios', datos);
            }

            store.invalidar('usuarios');
            vaciar();
            limpiarEstado(estado);
            mostrarEstado(estado, 'Usuario guardado correctamente.', 'exito');
          } catch (error) {
            console.error(error);
            mostrarEstado(estado, 'No se ha podido guardar el usuario. Inténtalo de nuevo.', 'error');
          }
        }
      });
    },
    destroy() {}
  };
}
