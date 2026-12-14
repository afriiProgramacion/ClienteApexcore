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

const CLAVE_CONTACTO = 'app_contacto_recordar';

export function $(selector, contexto = document) {
  return contexto.querySelector(selector);
}

export function $$(selector, contexto = document) {
  return [...contexto.querySelectorAll(selector)];
}

export function mostrarEstado(contenedor, mensaje, tipo = 'info') {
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

export function limpiarEstado(contenedor) {
  mostrarEstado(contenedor, '');
}

export function aplicarErrores(form, errores) {
  $$('.campo', form).forEach((campo) => campo.classList.remove('invalido'));

  $$('input, select, textarea', form).forEach((input) => {
    if (errores[input.name]) return;
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    const error = input.closest('.campo')?.querySelector('.error');
    if (error) error.textContent = '';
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

export function limpiarErrores(form) {
  $$('.campo', form).forEach((campo) => campo.classList.remove('invalido'));
  $$('.error', form).forEach((error) => { error.textContent = ''; });
  $$('input, select, textarea', form).forEach((input) => {
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  });
}

export function erroresRegistro(form) {
  const errores = {};
  const { usuario, email, password, repetir, nacimiento, terminos } = form;

  const e = validarRequerido(usuario.value.trim());
  if (e) errores.usuario = e;
  const e2 = validarRequerido(email.value.trim()) || validarEmail(email.value.trim());
  if (e2) errores.email = e2;
  const e3 = validarRequerido(password.value) || validarPassword(password.value);
  if (e3) errores.password = e3;
  const e4 = validarRequerido(repetir.value) || validarRepetirPassword(repetir.value, password.value);
  if (e4) errores.repetir = e4;
  const e5 = validarRequerido(nacimiento.value) || validarFechaNacimiento(nacimiento.value);
  if (e5) errores.nacimiento = e5;
  const e6 = validarTerminos(terminos.checked);
  if (e6) errores.terminos = e6;

  return errores;
}

export function erroresContacto(form) {
  const errores = {};
  const { nombre, email, telefono, prefiereLlamada, motivo, mensaje } = form;

  const e = validarRequerido(nombre.value.trim());
  if (e) errores.nombre = e;
  const e2 = validarRequerido(email.value.trim()) || validarEmail(email.value.trim());
  if (e2) errores.email = e2;
  const e3 = validarTelefono(telefono.value.trim()) ||
    validarPreferenciaLlamada(prefiereLlamada.checked, telefono.value.trim());
  if (e3) errores.telefono = e3;
  const e4 = validarMotivo(motivo.value);
  if (e4) errores.motivo = e4;
  const e5 = validarRequerido(mensaje.value.trim()) || validarMensaje(mensaje.value.trim());
  if (e5) errores.mensaje = e5;

  return errores;
}

/** Validación en tiempo real (blur + input sobre campos tocados). */
export function inicializarValidacion(form, obtenerErrores, signal, extras = {}) {
  const validarUno = (input) => {
    const errores = obtenerErrores(form);
    const campo = input.closest('.campo');
    const destino = campo?.querySelector('.error');
    const mensaje = errores[input.name];

    if (!campo) return;

    if (mensaje) {
      campo.classList.add('invalido');
      input.setAttribute('aria-invalid', 'true');
      if (destino) {
        destino.textContent = mensaje;
        input.setAttribute('aria-describedby', destino.id);
      }
    } else {
      campo.classList.remove('invalido');
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      if (destino) destino.textContent = '';
    }
  };

  $$('input, select, textarea', form).forEach((input) => {
    input.addEventListener('blur', () => validarUno(input), { signal });
    input.addEventListener('input', () => {
      if (input.closest('.campo')?.classList.contains('invalido')) validarUno(input);
      if (input.name === 'password' && form.repetir) validarUno(form.repetir);
      if (input.name === 'prefiereLlamada') validarUno(form.telefono);
      extras.onInput?.(input);
    }, { signal });
    if (input.type === 'checkbox') {
      input.addEventListener('change', () => validarUno(input), { signal });
    }
  });

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const errores = obtenerErrores(form);
    if (Object.keys(errores).length) {
      aplicarErrores(form, errores);
      form.querySelector('.invalido input, .invalido select, .invalido textarea')?.focus();
      return;
    }
    extras.onValid?.(form);
  }, { signal });
}

export function setMaxFechaNacimiento() {
  const nacimiento = $('#reg-nacimiento');
  if (nacimiento) nacimiento.max = new Date().toISOString().split('T')[0];
}

export function cargarContactoGuardado() {
  const nombre = $('#con-nombre');
  const email = $('#con-email');
  if (!nombre || !email) return;
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_CONTACTO) || 'null');
    if (datos?.nombre) nombre.value = datos.nombre;
    if (datos?.email) email.value = datos.email;
  } catch (error) {
    console.error('Error al recuperar el contacto:', error);
  }
}

export function guardarContacto(nombre, email) {
  localStorage.setItem(CLAVE_CONTACTO, JSON.stringify({ nombre, email }));
}

export function formularioARegistro(form) {
  return {
    usuario: form.usuario.value.trim(),
    email: form.email.value.trim(),
    nacimiento: form.nacimiento.value,
    terminos: form.terminos.checked
  };
}

export function formularioAMensaje(form) {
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
