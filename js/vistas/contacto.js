import { plantillaContacto } from '../plantillas.js';
import {
  $, cargarContactoGuardado, erroresContacto, formularioAMensaje,
  inicializarValidacion, limpiarErrores, mostrarEstado, limpiarEstado
} from '../formularios.js';
import { crear } from '../almacen.js';
import { guardarContacto } from '../formularios.js';

export function vistaContacto(store) {
  return {
    html: plantillaContacto(),
    mount(ctx) {
      const form = $('#form-contacto');
      const estado = $('#estado-contacto');
      const contador = $('#contador-mensaje');
      const signal = ctx.signal;

      cargarContactoGuardado();
      contador.textContent = form.mensaje.value.length;

      inicializarValidacion(form, erroresContacto, signal, {
        onInput: (input) => {
          if (input.name === 'mensaje') contador.textContent = input.value.length;
        },
        onValid: async () => {
          const datos = formularioAMensaje(form);
          try {
            mostrarEstado(estado, 'Enviando mensaje...');
            await crear('mensajes', datos);
            guardarContacto(datos.nombre, datos.email);
            store.invalidar('mensajes');
            form.reset();
            contador.textContent = '0';
            limpiarErrores(form);
            limpiarEstado(estado);
            mostrarEstado(estado, 'Mensaje enviado correctamente.', 'exito');
          } catch (error) {
            console.error(error);
            mostrarEstado(estado, 'No se ha podido enviar el mensaje. Inténtalo de nuevo.', 'error');
          }
        }
      });
    },
    destroy() {}
  };
}
