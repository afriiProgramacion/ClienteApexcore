import { obtenerTodos, obtenerPorId, crear, actualizar, borrar } from './almacen.js';
import {
  validarRequerido, validarEmail, validarPassword, validarRepetirPassword,
  validarFechaNacimiento, validarTelefono, validarMotivo, validarMensaje,
  validarTerminos, validarPreferenciaLlamada
} from './validacion.js';

const vistas = ['registro', 'contacto', 'usuarios', 'mensajes'];
let idEditando = null;
let idABorrar = null;
let coleccionABorrar = null;

function mostrarVista(nombre) {
  vistas.forEach(v => {
    const el = document.getElementById(`vista-${v}`);
    el.classList.toggle('activa', v === nombre);
  });
}

function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function setMaxFechaNacimiento() {
  const hoy = new Date().toISOString().split('T')[0];
  $('#reg-nacimiento').max = hoy;
}

function inicializarNavegacion() {
  $$('nav button').forEach(btn => {
    btn.addEventListener('click', () => mostrarVista(btn.dataset.vista));
  });
}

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

  const errRepetir = validarRequerido(repetir) || validarRepetirPassword(repetir, password);
  if (errRepetir) errores.repetir = errRepetir;

  const errNacimiento = validarRequerido(nacimiento) || validarFechaNacimiento(nacimiento);
  if (errNacimiento) errores.nacimiento = errNacimiento;

  const errTerminos = validarTerminos(terminos);
  if (errTerminos) errores.terminos = errTerminos;

  return errores;
}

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

  const errTelefono = validarTelefono(telefono) || validarPreferenciaLlamada(prefiereLlamada, telefono);
  if (errTelefono) errores.telefono = errTelefono;

  const errMotivo = validarMotivo(motivo);
  if (errMotivo) errores.motivo = errMotivo;

  const errMensaje = validarRequerido(mensaje) || validarMensaje(mensaje);
  if (errMensaje) errores.mensaje = errMensaje;

  return errores;
}

function mostrarErrores(form, errores) {
  $$('.campo', form).forEach(c => c.classList.remove('invalido'));
  Object.entries(errores).forEach(([campo, msg]) => {
    const input = form.querySelector(`[name="${campo}"]`);
    if (!input) return;
    const contenedor = input.closest('.campo');
    const errorEl = contenedor.querySelector('.error');
    if (errorEl) errorEl.textContent = msg;
    contenedor.classList.add('invalido');
    input.setAttribute('aria-invalid', 'true');
    if (errorEl) input.setAttribute('aria-describedby', errorEl.id);
  });
  $$('input, select, textarea', form).forEach(el => {
    if (!errores[el.name]) {
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
      const err = el.closest('.campo')?.querySelector('.error');
      if (err) err.textContent = '';
    }
  });
}

function limpiarErrores(form) {
  $$('.campo', form).forEach(c => c.classList.remove('invalido'));
  $$('.error', form).forEach(e => e.textContent = '');
  $$('input, select, textarea', form).forEach(el => {
    el.removeAttribute('aria-invalid');
    el.removeAttribute('aria-describedby');
  });
}

function validarCampoRegistro(input, form) {
  const nombre = input.name;
  let msg = null;
  const valor = input.type === 'checkbox' ? input.checked : input.value;
  const password = form.password.value;

  switch (nombre) {
    case 'usuario': msg = validarRequerido(valor); break;
    case 'email': msg = validarRequerido(valor) || validarEmail(valor); break;
    case 'password': msg = validarRequerido(valor) || validarPassword(valor); break;
    case 'repetir': msg = validarRequerido(valor) || validarRepetirPassword(valor, password); break;
    case 'nacimiento': msg = validarRequerido(valor) || validarFechaNacimiento(valor); break;
    case 'terminos': msg = validarTerminos(valor); break;
  }

  const contenedor = input.closest('.campo');
  const errorEl = contenedor?.querySelector('.error');
  if (msg) {
    if (errorEl) errorEl.textContent = msg;
    contenedor?.classList.add('invalido');
    input.setAttribute('aria-invalid', 'true');
    if (errorEl) input.setAttribute('aria-describedby', errorEl.id);
  } else {
    if (errorEl) errorEl.textContent = '';
    contenedor?.classList.remove('invalido');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  }
}

function validarCampoContacto(input, form) {
  const nombre = input.name;
  let msg = null;
  const valor = input.type === 'checkbox' ? input.checked : input.value.trim();
  const telefono = form.telefono.value.trim();
  const prefiereLlamada = form.prefiereLlamada.checked;

  switch (nombre) {
    case 'nombre': msg = validarRequerido(valor); break;
    case 'email': msg = validarRequerido(valor) || validarEmail(valor); break;
    case 'telefono': msg = validarTelefono(valor) || validarPreferenciaLlamada(prefiereLlamada, telefono); break;
    case 'prefiereLlamada': msg = validarPreferenciaLlamada(valor, telefono); break;
    case 'motivo': msg = validarMotivo(valor); break;
    case 'mensaje': msg = validarRequerido(valor) || validarMensaje(valor); break;
  }

  const contenedor = input.closest('.campo');
  const errorEl = contenedor?.querySelector('.error');
  if (msg) {
    if (errorEl) errorEl.textContent = msg;
    contenedor?.classList.add('invalido');
    input.setAttribute('aria-invalid', 'true');
    if (errorEl) input.setAttribute('aria-describedby', errorEl.id);
  } else {
    if (errorEl) errorEl.textContent = '';
    contenedor?.classList.remove('invalido');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  }

  if (nombre === 'prefiereLlamada') {
    validarCampoContacto(form.telefono, form);
  }
}

function inicializarValidacionRegistro() {
  const form = $('#form-registro');
  const inputs = $$('input, select, textarea', form);

  inputs.forEach(input => {
    input.addEventListener('blur', () => validarCampoRegistro(input, form));
    input.addEventListener('input', () => {
      if (input.closest('.campo').classList.contains('invalido')) {
        validarCampoRegistro(input, form);
      }
      if (input.name === 'password') {
        validarCampoContacto(form.repetir, form);
      }
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const errores = obtenerErroresRegistro(form);
    if (Object.keys(errores).length) {
      mostrarErrores(form, errores);
      const primerError = form.querySelector('.invalido input, .invalido select, .invalido textarea');
      primerError?.focus();
      return;
    }
    guardarUsuario(form);
  });
}

function inicializarValidacionContacto() {
  const form = $('#form-contacto');
  const inputs = $$('input, select, textarea', form);

  inputs.forEach(input => {
    input.addEventListener('blur', () => validarCampoContacto(input, form));
    input.addEventListener('input', () => {
      if (input.closest('.campo').classList.contains('invalido')) {
        validarCampoContacto(input, form);
      }
      if (input.id === 'con-mensaje') {
        actualizarContador(input);
      }
    });
    if (input.type === 'checkbox') {
      input.addEventListener('change', () => validarCampoContacto(input, form));
    }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const errores = obtenerErroresContacto(form);
    if (Object.keys(errores).length) {
      mostrarErrores(form, errores);
      const primerError = form.querySelector('.invalido input, .invalido select, .invalido textarea');
      primerError?.focus();
      return;
    }
    guardarMensaje(form);
  });
}

function actualizarContador(textarea) {
  const contador = $('#contador-mensaje');
  if (contador) contador.textContent = textarea.value.length;
}

const CLAVE_CONTACTO = 'app_contacto_recordar';

function cargarContactoGuardado() {
  const datos = localStorage.getItem(CLAVE_CONTACTO);
  if (datos) {
    const { nombre, email } = JSON.parse(datos);
    if (nombre) $('#con-nombre').value = nombre;
    if (email) $('#con-email').value = email;
  }
}

function guardarContacto(nombre, email) {
  localStorage.setItem(CLAVE_CONTACTO, JSON.stringify({ nombre, email }));
}

function formularioARegistro(form) {
  return {
    usuario: form.usuario.value.trim(),
    email: form.email.value.trim(),
    nacimiento: form.nacimiento.value,
    terminos: form.terminos.checked
  };
}

function rellenarFormularioRegistro(dato) {
  const form = $('#form-registro');
  form.usuario.value = dato.usuario;
  form.email.value = dato.email;
  form.nacimiento.value = dato.nacimiento;
  form.terminos.checked = dato.terminos;
  form.password.value = '';
  form.repetir.value = '';
  $('#reg-id').value = dato.id;
  idEditando = dato.id;
  $('#btn-cancelar-edicion').hidden = false;
  limpiarErrores(form);
  mostrarVista('registro');
}

function vaciarFormularioRegistro() {
  const form = $('#form-registro');
  form.reset();
  $('#reg-id').value = '';
  idEditando = null;
  $('#btn-cancelar-edicion').hidden = true;
  limpiarErrores(form);
}

function guardarUsuario(form) {
  const datos = formularioARegistro(form);
  if (idEditando) {
    actualizar('usuarios', idEditando, datos);
  } else {
    crear('usuarios', datos);
  }
  vaciarFormularioRegistro();
  renderizarUsuarios();
}

function renderizarUsuarios() {
  const tbody = $('#tabla-usuarios tbody');
  const sinUsuarios = $('#sin-usuarios');
  const usuarios = obtenerTodos('usuarios');
  tbody.innerHTML = '';
  if (usuarios.length === 0) {
    sinUsuarios.hidden = false;
    return;
  }
  sinUsuarios.hidden = true;
  usuarios.forEach(u => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${u.usuario}</td>
      <td>${u.email}</td>
      <td>${u.nacimiento}</td>
      <td>
        <button type="button" class="editar" data-id="${u.id}">Editar</button>
        <button type="button" class="borrar" data-id="${u.id}" data-coleccion="usuarios">Borrar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function formularioAMensaje(form) {
  return {
    nombre: form.nombre.value.trim(),
    email: form.email.value.trim(),
    telefono: form.telefono.value.trim(),
    prefiereLlamada: form.prefiereLlamada.checked,
    motivo: form.motivo.value,
    mensaje: form.mensaje.value.trim()
  };
}

function vaciarFormularioContacto() {
  const form = $('#form-contacto');
  form.reset();
  actualizarContador(form.mensaje);
  limpiarErrores(form);
}

function guardarMensaje(form) {
  const datos = formularioAMensaje(form);
  crear('mensajes', datos);
  guardarContacto(datos.nombre, datos.email);
  vaciarFormularioContacto();
  renderizarMensajes();
}

function renderizarMensajes() {
  const lista = $('#lista-mensajes');
  const sinMensajes = $('#sin-mensajes');
  const mensajes = obtenerTodos('mensajes');
  lista.innerHTML = '';
  if (mensajes.length === 0) {
    sinMensajes.hidden = false;
    return;
  }
  sinMensajes.hidden = true;
  const motivosTexto = { reserva: 'Reservar mesa', incidencia: 'Incidencia con un pedido', ruta: 'Proponer una ruta', otro: 'Otro' };
  mensajes.forEach(m => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="mensaje-header">
        <span>${m.nombre} <${m.email}>${m.telefono ? ` · ${m.telefono}` : ''}</span>
        <span>${new Date(m.fechaCreacion).toLocaleString()}</span>
      </div>
      <span class="mensaje-motivo">${motivosTexto[m.motivo] || m.motivo}</span>
      <p class="mensaje-texto">${m.mensaje}</p>
      <button type="button" class="borrar" data-id="${m.id}" data-coleccion="mensajes">Borrar</button>
    `;
    lista.appendChild(li);
  });
}

function inicializarDelegacion() {
  document.addEventListener('click', e => {
    const btnEditar = e.target.closest('button.editar');
    if (btnEditar) {
      const usuario = obtenerPorId('usuarios', btnEditar.dataset.id);
      if (usuario) rellenarFormularioRegistro(usuario);
      return;
    }
    const btnBorrar = e.target.closest('button.borrar');
    if (btnBorrar) {
      idABorrar = btnBorrar.dataset.id;
      coleccionABorrar = btnBorrar.dataset.coleccion;
      $('#dialog-confirmar').showModal();
      return;
    }
    if (e.target.id === 'btn-cancelar-edicion') {
      vaciarFormularioRegistro();
    }
  });

  $('#btn-confirmar-si').addEventListener('click', () => {
    if (idABorrar && coleccionABorrar) {
      borrar(coleccionABorrar, idABorrar);
      if (coleccionABorrar === 'usuarios') renderizarUsuarios();
      else renderizarMensajes();
    }
    $('#dialog-confirmar').close();
    idABorrar = null;
    coleccionABorrar = null;
  });

  $('#btn-confirmar-no').addEventListener('click', () => {
    $('#dialog-confirmar').close();
    idABorrar = null;
    coleccionABorrar = null;
  });
}

function init() {
  setMaxFechaNacimiento();
  inicializarNavegacion();
  inicializarValidacionRegistro();
  inicializarValidacionContacto();
  inicializarDelegacion();
  cargarContactoGuardado();
  renderizarUsuarios();
  renderizarMensajes();
  mostrarVista('registro');
}

document.addEventListener('DOMContentLoaded', init);