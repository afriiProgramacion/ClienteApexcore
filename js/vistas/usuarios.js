import { plantillaUsuarios, plantillaDialogo } from '../plantillas.js';
import { $, limpiarEstado, mostrarEstado } from '../formularios.js';
import { borrar, obtenerPorId } from '../almacen.js';

export function vistaUsuarios(router, store) {
  return {
    html: `${plantillaUsuarios()}${plantillaDialogo()}`,
    async mount(ctx) {
      const tbody = $('#tabla-usuarios tbody');
      const sinUsuarios = $('#sin-usuarios');
      const estado = $('#estado-usuarios');
      const dialogo = $('#dialog-confirmar');
      const signal = ctx.signal;
      let idABorrar = null;

      try {
        mostrarEstado(estado, 'Cargando usuarios...');
        const usuarios = await store.cargar('usuarios');
        limpiarEstado(estado);
        tbody.replaceChildren();
        sinUsuarios.hidden = usuarios.length > 0;

        usuarios.forEach((usuario) => {
          const fila = document.createElement('tr');
          ['usuario', 'email', 'nacimiento'].forEach((clave) => {
            const celda = document.createElement('td');
            celda.textContent = usuario[clave] ?? '';
            fila.append(celda);
          });

          const acciones = document.createElement('td');
          const editar = document.createElement('button');
          editar.type = 'button';
          editar.className = 'editar';
          editar.textContent = 'Editar';
          editar.addEventListener('click', async () => {
            try {
              const datos = await obtenerPorId('usuarios', usuario.id);
              router.navegar(`/registro?editar=${datos.id}`);
            } catch (error) {
              console.error('No se ha podido obtener el usuario:', error);
            }
          }, { signal });
          acciones.append(editar);

          const borrarBoton = document.createElement('button');
          borrarBoton.type = 'button';
          borrarBoton.className = 'borrar';
          borrarBoton.textContent = 'Borrar';
          borrarBoton.addEventListener('click', () => {
            idABorrar = usuario.id;
            dialogo.showModal();
          }, { signal });
          acciones.append(borrarBoton);

          fila.append(acciones);
          tbody.append(fila);
        });
      } catch (error) {
        mostrarEstado(estado, 'No se han podido cargar los usuarios. Comprueba que el servidor está activo.', 'error');
        console.error(error);
      }

      $('#btn-confirmar-si')?.addEventListener('click', async () => {
        if (!idABorrar) return;
        try {
          await borrar('usuarios', idABorrar);
          store.invalidar('usuarios');
          await router.resolve();
        } catch (error) {
          console.error('No se ha podido eliminar el usuario:', error);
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
