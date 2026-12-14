import { plantillaMensajes, plantillaDialogo } from '../plantillas.js';
import { $, limpiarEstado, mostrarEstado } from '../formularios.js';
import { borrar } from '../almacen.js';

const motivosTexto = {
  consulta: 'Consulta sobre Fórmula 1',
  incidencia: 'Problema con ApexCore',
  sugerencia: 'Sugerencia para ApexCore',
  otro: 'Otro'
};

export function vistaMensajes(router, store) {
  return {
    html: `${plantillaMensajes()}${plantillaDialogo()}`,
    async mount(ctx) {
      const lista = $('#lista-mensajes');
      const sinMensajes = $('#sin-mensajes');
      const estado = $('#estado-mensajes');
      const dialogo = $('#dialog-confirmar');
      const signal = ctx.signal;
      let idABorrar = null;

      try {
        mostrarEstado(estado, 'Cargando mensajes...');
        const mensajes = await store.cargar('mensajes');
        limpiarEstado(estado);
        lista.replaceChildren();
        sinMensajes.hidden = mensajes.length > 0;

        mensajes.forEach((mensaje) => {
          const elemento = document.createElement('li');
          const cabecera = document.createElement('div');
          cabecera.className = 'mensaje-header';

          const remitente = document.createElement('span');
          remitente.textContent = `${mensaje.nombre} <${mensaje.email}>` +
            (mensaje.telefono ? ` · ${mensaje.telefono}` : '');
          const fecha = document.createElement('span');
          fecha.textContent = mensaje.fechaCreacion
            ? new Date(mensaje.fechaCreacion).toLocaleString()
            : '';
          cabecera.append(remitente, fecha);

          const motivo = document.createElement('span');
          motivo.className = 'mensaje-motivo';
          motivo.textContent = motivosTexto[mensaje.motivo] || mensaje.motivo;

          const texto = document.createElement('p');
          texto.className = 'mensaje-texto';
          texto.textContent = mensaje.mensaje;

          elemento.append(cabecera, motivo, texto);

          const botonBorrar = document.createElement('button');
          botonBorrar.type = 'button';
          botonBorrar.className = 'borrar';
          botonBorrar.textContent = 'Borrar';
          botonBorrar.addEventListener('click', () => {
            idABorrar = mensaje.id;
            dialogo.showModal();
          }, { signal });
          elemento.append(botonBorrar);

          lista.append(elemento);
        });
      } catch (error) {
        mostrarEstado(estado, 'No se han podido cargar los mensajes. Comprueba que el servidor está activo.', 'error');
        console.error(error);
      }

      $('#btn-confirmar-si')?.addEventListener('click', async () => {
        if (!idABorrar) return;
        try {
          await borrar('mensajes', idABorrar);
          store.invalidar('mensajes');
          await router.resolve();
        } catch (error) {
          console.error('No se ha podido eliminar el mensaje:', error);
        } finally {
          dialogo.close();
          idABorrar = null;
        }
      }, { signal });

      $('#btn-confirmar-no')?.addEventListener('click', () => {
        dialogo.close();
        idABorrar = null;
      }, { signal });
    },
    destroy() {}
  };
}
