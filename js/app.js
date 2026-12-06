
import {
  obtenerTodos,
  obtenerPorId,
  crear,
  actualizar,
  borrar
} from './almacen.js';

import {
  validarRequerido,
  validarEmail,
  validarPassword,
  validarRepetirPassword,
  validarFechaNacimiento,
  validarTelefono,
  validarMotivo,
  validarMensaje,
  validarTerminos,
  validarPreferenciaLlamada
} from './validacion.js';

// ----------------------------------------
// 1. VARIABLES Y FUNCIONES AUXILIARES
// ----------------------------------------

const vistas = ['registro', 'contacto', 'usuarios', 'mensajes'];

let idEditando = null;
let idABorrar = null;
let coleccionABorrar = null;

const CLAVE_CONTACTO = 'app_contacto_recordar';
const CLAVE_SESION = 'apexcore_usuario';

function $(selector) {
  return document.querySelector(selector);
}

function $$(selector, contexto = document) {
  return contexto.querySelectorAll(selector);
}

function mostrarEstado(contenedor, mensaje, tipo = 'info') {
  if (!contenedor) return;

  let estado = contenedor.querySelector('[data-app-estado]');

  if (!estado) {
    estado = document.createElement('p');
    estado.dataset.appEstado = '';
    estado.setAttribute('role', 'status');
    contenedor.prepend(estado);
  }

  estado.textContent = mensaje;
  estado.dataset.tipo = tipo;
  estado.hidden = !mensaje;
}

function limpiarEstado(contenedor) {
  mostrarEstado(contenedor, '');
}

function obtenerContenedorEstado(selector, alternativa) {
  return $(selector) || $(alternativa);
}

// ----------------------------------------
// 2. NAVEGACIÓN
// ----------------------------------------

function mostrarVista(nombre) {
  vistas.forEach(vista => {
    const elemento = $(`#vista-${vista}`);

    if (elemento) {
      elemento.classList.toggle('activa', vista === nombre);
    }
  });
}

function inicializarNavegacion() {
  $$('nav button').forEach(boton => {
    boton.addEventListener('click', () => {
      mostrarVista(boton.dataset.vista);
    });
  });
}

// ----------------------------------------
// 3. FECHA DE NACIMIENTO
// ----------------------------------------

function setMaxFechaNacimiento() {
  const nacimiento = $('#reg-nacimiento');

  if (!nacimiento) return;

  const hoy = new Date().toISOString().split('T')[0];
  nacimiento.max = hoy;
}

// ----------------------------------------
// 4. VALIDACIÓN DEL REGISTRO
// ----------------------------------------

function obtenerErroresRegistro(form) {
  const errores = {};

  const usuario = form.usuario.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value;
  const repetir = form.repetir.value;
  const nacimiento = form.nacimiento.value;
  const terminos = form.terminos.checked;

  const errUsuario = validarRequerido(usuario);

  if (errUsuario) errores.usuario = errUsuario;

  const errEmail = validarRequerido(email) || validarEmail(email);

  if (errEmail) errores.email = errEmail;

  const errPassword = validarRequerido(password) || validarPassword(password);

  if (errPassword) errores.password = errPassword;

  const errRepetir = validarRequerido(repetir) ||
    validarRepetirPassword(repetir, password);

  if (errRepetir) errores.repetir = errRepetir;

  const errNacimiento = validarRequerido(nacimiento) ||
    validarFechaNacimiento(nacimiento);

  if (errNacimiento) errores.nacimiento = errNacimiento;

  const errTerminos = validarTerminos(terminos);

  if (errTerminos) errores.terminos = errTerminos;

  return errores;
}

function mostrarErrores(form, errores) {
  $$('.campo', form).forEach(campo => {
    campo.classList.remove('invalido');
  });

  $$('input, select, textarea', form).forEach(input => {
    if (!errores[input.name]) {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');

      const error = input.closest('.campo')?.querySelector('.error');

      if (error) error.textContent = '';
    }
  });

  Object.entries(errores).forEach(([campo, mensaje]) => {
    const input = form.querySelector(`[name="${campo}"]`);

    if (!input) return;

    const contenedor = input.closest('.campo');
    const error = contenedor?.querySelector('.error');

    if (error) {
      error.textContent = mensaje;
      input.setAttribute('aria-describedby', error.id);
    }

    contenedor?.classList.add('invalido');
    input.setAttribute('aria-invalid', 'true');
  });
}

function limpiarErrores(form) {
  $$('.campo', form).forEach(campo => {
    campo.classList.remove('invalido');
  });

  $$('.error', form).forEach(error => {
    error.textContent = '';
  });

  $$('input, select, textarea', form).forEach(input => {
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  });
}

function validarCampoRegistro(input, form) {
  const nombre = input.name;
  const valor = input.type === 'checkbox' ? input.checked : input.value;
  const password = form.password.value;

  let mensaje = null;

  switch (nombre) {
    case 'usuario':
      mensaje = validarRequerido(valor);
      break;

    case 'email':
      mensaje = validarRequerido(valor) || validarEmail(valor);
      break;

    case 'password':
      mensaje = validarRequerido(valor) || validarPassword(valor);
      break;

    case 'repetir':
      mensaje = validarRequerido(valor) ||
        validarRepetirPassword(valor, password);
      break;

    case 'nacimiento':
      mensaje = validarRequerido(valor) || validarFechaNacimiento(valor);
      break;

    case 'terminos':
      mensaje = validarTerminos(valor);
      break;
  }

  const contenedor = input.closest('.campo');
  const error = contenedor?.querySelector('.error');

  if (mensaje) {
    if (error) error.textContent = mensaje;

    contenedor?.classList.add('invalido');
    input.setAttribute('aria-invalid', 'true');

    if (error) input.setAttribute('aria-describedby', error.id);
  } else {
    if (error) error.textContent = '';

    contenedor?.classList.remove('invalido');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  }
}

function inicializarValidacionRegistro() {
  const form = $('#form-registro');

  if (!form) return;

  const inputs = $$('input, select, textarea', form);

  inputs.forEach(input => {
    input.addEventListener('blur', () => {
      validarCampoRegistro(input, form);
    });

    input.addEventListener('input', () => {
      if (input.closest('.campo')?.classList.contains('invalido')) {
        validarCampoRegistro(input, form);
      }

      if (input.name === 'password') {
        validarCampoRegistro(form.repetir, form);
      }
    });
  });

  form.addEventListener('submit', async evento => {
    evento.preventDefault();

    const errores = obtenerErroresRegistro(form);

    if (Object.keys(errores).length > 0) {
      mostrarErrores(form, errores);

      const primerError = form.querySelector(
        '.invalido input, .invalido select, .invalido textarea'
      );

      primerError?.focus();
      return;
    }

    await guardarUsuario(form);
  });
}

// ----------------------------------------
// 5. REGISTRO Y GESTIÓN DE USUARIOS
// ----------------------------------------

function formularioARegistro(form) {
  return {
    usuario: form.usuario.value.trim(),
    email: form.email.value.trim(),
    nacimiento: form.nacimiento.value,
    terminos: form.terminos.checked
  };
}

function rellenarFormularioRegistro(datos) {
  const form = $('#form-registro');

  if (!form) return;

  form.usuario.value = datos.usuario;
  form.email.value = datos.email;
  form.nacimiento.value = datos.nacimiento;
  form.terminos.checked = datos.terminos;

  form.password.value = '';
  form.repetir.value = '';

  $('#reg-id').value = datos.id;

  idEditando = datos.id;

  const cancelar = $('#btn-cancelar-edicion');

  if (cancelar) cancelar.hidden = false;

  limpiarErrores(form);
  mostrarVista('registro');
}

function vaciarFormularioRegistro() {
  const form = $('#form-registro');

  if (!form) return;

  form.reset();

  $('#reg-id').value = '';

  idEditando = null;

  const cancelar = $('#btn-cancelar-edicion');

  if (cancelar) cancelar.hidden = true;

  limpiarErrores(form);
}

async function guardarUsuario(form) {
  const datos = formularioARegistro(form);

  const estado = obtenerContenedorEstado(
    '#estado-registro',
    '#form-registro'
  );

  try {
    mostrarEstado(estado, 'Guardando usuario...');

    if (idEditando) {
      await actualizar('usuarios', idEditando, datos);
    } else {
      await crear('usuarios', datos);
    }

    vaciarFormularioRegistro();

    mostrarEstado(estado, 'Usuario guardado correctamente.', 'exito');

    await renderizarUsuarios();
  } catch (error) {
    mostrarEstado(
      estado,
      'No se ha podido guardar el usuario. Inténtalo de nuevo.',
      'error'
    );

    console.error(error);
  }
}

async function renderizarUsuarios() {
  const tbody = $('#tabla-usuarios tbody');
  const sinUsuarios = $('#sin-usuarios');

  if (!tbody) return;

  const estado = obtenerContenedorEstado(
    '#estado-usuarios',
    '#tabla-usuarios'
  );

  tbody.innerHTML = '';

  if (sinUsuarios) sinUsuarios.hidden = true;

  try {
    mostrarEstado(estado, 'Cargando usuarios...');

    const usuarios = await obtenerTodos('usuarios');

    limpiarEstado(estado);

    if (usuarios.length === 0) {
      if (sinUsuarios) sinUsuarios.hidden = false;
      else mostrarEstado(estado, 'Todavía no hay usuarios.');

      return;
    }

    const sesion = obtenerSesion();

    usuarios.forEach(usuario => {
      const fila = document.createElement('tr');

      const celdaUsuario = document.createElement('td');
      celdaUsuario.textContent = usuario.usuario;

      const celdaEmail = document.createElement('td');
      celdaEmail.textContent = usuario.email;

      const celdaNacimiento = document.createElement('td');
      celdaNacimiento.textContent = usuario.nacimiento;

      const celdaAcciones = document.createElement('td');

      const botonEditar = document.createElement('button');
      botonEditar.type = 'button';
      botonEditar.className = 'editar';
      botonEditar.dataset.id = usuario.id;
      botonEditar.textContent = 'Editar';

      celdaAcciones.appendChild(botonEditar);

      if (sesion) {
        const botonBorrar = document.createElement('button');

        botonBorrar.type = 'button';
        botonBorrar.className = 'borrar';
        botonBorrar.dataset.id = usuario.id;
        botonBorrar.dataset.coleccion = 'usuarios';
        botonBorrar.textContent = 'Borrar';

        celdaAcciones.appendChild(botonBorrar);
      }

      fila.append(
        celdaUsuario,
        celdaEmail,
        celdaNacimiento,
        celdaAcciones
      );

      tbody.appendChild(fila);
    });
  } catch (error) {
    mostrarEstado(
      estado,
      'No se han podido cargar los usuarios. Comprueba que el servidor está activo.',
      'error'
    );

    console.error(error);
  }
}

// ----------------------------------------
// 6. VALIDACIÓN DEL CONTACTO
// ----------------------------------------

function obtenerErroresContacto(form) {
  const errores = {};

  const nombre = form.nombre.value.trim();
  const email = form.email.value.trim();
  const telefono = form.telefono.value.trim();
  const prefiereLlamada = form.prefiereLlamada.checked;
  const motivo = form.motivo.value;
  const mensaje = form.mensaje.value.trim();

  const errNombre = validarRequerido(nombre);

  if (errNombre) errores.nombre = errNombre;

  const errEmail = validarRequerido(email) || validarEmail(email);

  if (errEmail) errores.email = errEmail;

  const errTelefono = validarTelefono(telefono) ||
    validarPreferenciaLlamada(prefiereLlamada, telefono);

  if (errTelefono) errores.telefono = errTelefono;

  const errMotivo = validarMotivo(motivo);

  if (errMotivo) errores.motivo = errMotivo;

  const errMensaje = validarRequerido(mensaje) || validarMensaje(mensaje);

  if (errMensaje) errores.mensaje = errMensaje;

  return errores;
}

function validarCampoContacto(input, form) {
  const nombre = input.name;

  const valor = input.type === 'checkbox'
    ? input.checked
    : input.value.trim();

  const telefono = form.telefono.value.trim();
  const prefiereLlamada = form.prefiereLlamada.checked;

  let mensaje = null;

  switch (nombre) {
    case 'nombre':
      mensaje = validarRequerido(valor);
      break;

    case 'email':
      mensaje = validarRequerido(valor) || validarEmail(valor);
      break;

    case 'telefono':
      mensaje = validarTelefono(valor) ||
        validarPreferenciaLlamada(prefiereLlamada, telefono);
      break;

    case 'prefiereLlamada':
      mensaje = validarPreferenciaLlamada(valor, telefono);
      break;

    case 'motivo':
      mensaje = validarMotivo(valor);
      break;

    case 'mensaje':
      mensaje = validarRequerido(valor) || validarMensaje(valor);
      break;
  }

  const contenedor = input.closest('.campo');
  const error = contenedor?.querySelector('.error');

  if (mensaje) {
    if (error) error.textContent = mensaje;

    contenedor?.classList.add('invalido');
    input.setAttribute('aria-invalid', 'true');

    if (error) input.setAttribute('aria-describedby', error.id);
  } else {
    if (error) error.textContent = '';

    contenedor?.classList.remove('invalido');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  }

  if (nombre === 'prefiereLlamada') {
    validarCampoContacto(form.telefono, form);
  }
}

function actualizarContador(textarea) {
  const contador = $('#contador-mensaje');

  if (contador) {
    contador.textContent = textarea.value.length;
  }
}

function inicializarValidacionContacto() {
  const form = $('#form-contacto');

  if (!form) return;

  const inputs = $$('input, select, textarea', form);

  inputs.forEach(input => {
    input.addEventListener('blur', () => {
      validarCampoContacto(input, form);
    });

    input.addEventListener('input', () => {
      if (input.closest('.campo')?.classList.contains('invalido')) {
        validarCampoContacto(input, form);
      }

      if (input.id === 'con-mensaje') {
        actualizarContador(input);
      }
    });

    if (input.type === 'checkbox') {
      input.addEventListener('change', () => {
        validarCampoContacto(input, form);
      });
    }
  });

  form.addEventListener('submit', async evento => {
    evento.preventDefault();

    const errores = obtenerErroresContacto(form);

    if (Object.keys(errores).length > 0) {
      mostrarErrores(form, errores);

      const primerError = form.querySelector(
        '.invalido input, .invalido select, .invalido textarea'
      );

      primerError?.focus();
      return;
    }

    await guardarMensaje(form);
  });
}

// ----------------------------------------
// 7. CONTACTO RECORDADO
// ----------------------------------------

function cargarContactoGuardado() {
  const datos = localStorage.getItem(CLAVE_CONTACTO);

  if (!datos) return;

  try {
    const contacto = JSON.parse(datos);

    if ($('#con-nombre') && contacto.nombre) {
      $('#con-nombre').value = contacto.nombre;
    }

    if ($('#con-email') && contacto.email) {
      $('#con-email').value = contacto.email;
    }
  } catch (error) {
    console.error('Error al recuperar el contacto:', error);
  }
}

function guardarContacto(nombre, email) {
  localStorage.setItem(
    CLAVE_CONTACTO,
    JSON.stringify({ nombre, email })
  );
}

// ----------------------------------------
// 8. MENSAJES DE CONTACTO
// ----------------------------------------

function formularioAMensaje(form) {
  return {
    nombre: form.nombre.value.trim(),
    email: form.email.value.trim(),
    telefono: form.telefono.value.trim(),
    prefiereLlamada: form.prefiereLlamada.checked,
    motivo: form.motivo.value,
    mensaje: form.mensaje.value.trim(),
    fechaCreacion: new Date().toISOString()
  };
}

function vaciarFormularioContacto() {
  const form = $('#form-contacto');

  if (!form) return;

  form.reset();

  actualizarContador(form.mensaje);
  limpiarErrores(form);
}

async function guardarMensaje(form) {
  const datos = formularioAMensaje(form);

  const estado = obtenerContenedorEstado(
    '#estado-contacto',
    '#form-contacto'
  );

  try {
    mostrarEstado(estado, 'Enviando mensaje...');

    await crear('mensajes', datos);

    guardarContacto(datos.nombre, datos.email);

    vaciarFormularioContacto();

    mostrarEstado(estado, 'Mensaje enviado correctamente.', 'exito');

    await renderizarMensajes();
  } catch (error) {
    mostrarEstado(
      estado,
      'No se ha podido enviar el mensaje. Inténtalo de nuevo.',
      'error'
    );

    console.error(error);
  }
}

async function renderizarMensajes() {
  const lista = $('#lista-mensajes');
  const sinMensajes = $('#sin-mensajes');

  if (!lista) return;

  const estado = obtenerContenedorEstado(
    '#estado-mensajes',
    '#lista-mensajes'
  );

  lista.innerHTML = '';

  if (sinMensajes) sinMensajes.hidden = true;

  try {
    mostrarEstado(estado, 'Cargando mensajes...');

    const mensajes = await obtenerTodos('mensajes');

    limpiarEstado(estado);

    if (mensajes.length === 0) {
      if (sinMensajes) sinMensajes.hidden = false;
      else mostrarEstado(estado, 'Todavía no hay mensajes.');

      return;
    }

    const motivosTexto = {
      reserva: 'Reservar mesa',
      incidencia: 'Incidencia con un pedido',
      ruta: 'Proponer una ruta',
      otro: 'Otro'
    };

    const sesion = obtenerSesion();

    mensajes.forEach(mensaje => {
      const elemento = document.createElement('li');

      const cabecera = document.createElement('div');
      cabecera.className = 'mensaje-header';

      const remitente = document.createElement('span');

      remitente.textContent =
        `${mensaje.nombre} <${mensaje.email}>` +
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

      if (sesion) {
        const botonBorrar = document.createElement('button');

        botonBorrar.type = 'button';
        botonBorrar.className = 'borrar';
        botonBorrar.dataset.id = mensaje.id;
        botonBorrar.dataset.coleccion = 'mensajes';
        botonBorrar.textContent = 'Borrar';

        elemento.appendChild(botonBorrar);
      }

      lista.appendChild(elemento);
    });
  } catch (error) {
    mostrarEstado(
      estado,
      'No se han podido cargar los mensajes. Comprueba que el servidor está activo.',
      'error'
    );

    console.error(error);
  }
}

// ----------------------------------------
// 9. EDICIÓN Y ELIMINACIÓN
// ----------------------------------------

function inicializarDelegacion() {
  document.addEventListener('click', async evento => {
    const botonEditar = evento.target.closest('button.editar');

    if (botonEditar) {
      try {
        const usuario = await obtenerPorId(
          'usuarios',
          botonEditar.dataset.id
        );

        if (usuario) {
          rellenarFormularioRegistro(usuario);
        }
      } catch (error) {
        console.error('No se ha podido obtener el usuario:', error);
      }

      return;
    }

    const botonBorrar = evento.target.closest('button.borrar');

    if (botonBorrar) {
      if (!obtenerSesion()) return;

      idABorrar = botonBorrar.dataset.id;
      coleccionABorrar = botonBorrar.dataset.coleccion;

      $('#dialog-confirmar')?.showModal();

      return;
    }

    if (evento.target.id === 'btn-cancelar-edicion') {
      vaciarFormularioRegistro();
    }
  });

  $('#btn-confirmar-si')?.addEventListener('click', async () => {
    if (!idABorrar || !coleccionABorrar) return;

    try {
      await borrar(coleccionABorrar, idABorrar);

      if (coleccionABorrar === 'usuarios') {
        await renderizarUsuarios();
      } else {
        await renderizarMensajes();
      }
    } catch (error) {
      console.error('No se ha podido eliminar el registro:', error);
    } finally {
      $('#dialog-confirmar')?.close();

      idABorrar = null;
      coleccionABorrar = null;
    }
  });

  $('#btn-confirmar-no')?.addEventListener('click', () => {
    $('#dialog-confirmar')?.close();

    idABorrar = null;
    coleccionABorrar = null;
  });
}

// ----------------------------------------
// 10. INICIO DE SESIÓN SIMULADO
// ----------------------------------------

function obtenerSesion() {
  const usuario = sessionStorage.getItem(CLAVE_SESION);

  if (!usuario) return null;

  try {
    return JSON.parse(usuario);
  } catch {
    sessionStorage.removeItem(CLAVE_SESION);
    return null;
  }
}

function actualizarInterfazSesion() {
  const sesion = obtenerSesion();

  const nombreUsuario = $('#nombre-usuario');
  const botonCerrar = $('#btn-cerrar-sesion');

  if (nombreUsuario) {
    nombreUsuario.textContent = sesion
      ? `Hola, ${sesion.usuario}`
      : '';
  }

  if (botonCerrar) {
    botonCerrar.hidden = !sesion;
  }

  const formularioLogin = $('#form-login');

  if (formularioLogin) {
    formularioLogin.hidden = Boolean(sesion);
  }

  renderizarUsuarios();
  renderizarMensajes();
}

function inicializarLogin() {
  const form = $('#form-login');

  if (!form) return;

  form.addEventListener('submit', async evento => {
    evento.preventDefault();

    const usuario = form.usuario.value.trim();
    const email = form.email.value.trim();

    const error = $('#login-error');

    if (error) error.textContent = '';

    const errorUsuario = validarRequerido(usuario);
    const errorEmail = validarRequerido(email) || validarEmail(email);

    if (errorUsuario || errorEmail) {
      if (error) {
        error.textContent = errorUsuario || errorEmail;
      }

      return;
    }

    const parametros = new URLSearchParams();

    parametros.set('usuario', usuario);
    parametros.set('email', email);

    try {
      if (error) error.textContent = 'Comprobando usuario...';

      const usuarios = await obtenerTodos('usuarios', parametros);

      if (usuarios.length === 0) {
        if (error) {
          error.textContent = 'No existe ningún usuario con esos datos.';
        }

        return;
      }

      sessionStorage.setItem(
        CLAVE_SESION,
        JSON.stringify({
          id: usuarios[0].id,
          usuario: usuarios[0].usuario,
          email: usuarios[0].email
        })
      );

      form.reset();

      if (error) error.textContent = '';

      actualizarInterfazSesion();
    } catch (err) {
      if (error) {
        error.textContent = 'No se ha podido iniciar sesión. Comprueba el servidor.';
      }

      console.error(err);
    }
  });

  $('#btn-cerrar-sesion')?.addEventListener('click', () => {
    sessionStorage.removeItem(CLAVE_SESION);
    actualizarInterfazSesion();
  });

  actualizarInterfazSesion();
}

// ----------------------------------------
// 11. INICIALIZACIÓN
// ----------------------------------------

async function init() {
  setMaxFechaNacimiento();

  inicializarNavegacion();
  inicializarValidacionRegistro();
  inicializarValidacionContacto();
  inicializarDelegacion();
  inicializarLogin();

  cargarContactoGuardado();

  await renderizarUsuarios();
  await renderizarMensajes();

  mostrarVista('registro');
}

document.addEventListener('DOMContentLoaded', init);
