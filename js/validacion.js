const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TELEFONO_REGEX = /^\+?(?:\d[\s-]*){9,}$/;

export function validarRequerido(valor) {
  return valor.trim() ? null : 'Este campo es obligatorio';
}

export function validarEmail(valor) {
  if (!valor.trim()) return null;
  return EMAIL_REGEX.test(valor.trim()) ? null : 'Correo electrónico no válido';
}

export function validarPassword(valor) {
  if (!valor) return null;
  const errores = [];
  if (valor.length < 8) errores.push('mínimo 8 caracteres');
  if (!/[A-Z]/.test(valor)) errores.push('una mayúscula');
  if (!/\d/.test(valor)) errores.push('un número');
  return errores.length ? `La contraseña debe tener: ${errores.join(', ')}` : null;
}

export function validarRepetirPassword(valor, passwordOriginal) {
  if (!valor) return null;
  return valor === passwordOriginal ? null : 'Las contraseñas no coinciden';
}

export function validarFechaNacimiento(valor) {
  if (!valor) return null;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const fecha = new Date(valor);
  if (fecha > hoy) return 'La fecha no puede ser futura';
  const edad = hoy.getFullYear() - fecha.getFullYear();
  const mes = hoy.getMonth() - fecha.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < fecha.getDate())) {
    if (edad - 1 < 13) return 'Debes tener al menos 13 años';
  } else if (edad < 13) {
    return 'Debes tener al menos 13 años';
  }
  return null;
}

export function validarTelefono(valor) {
  if (!valor.trim()) return null;
  return TELEFONO_REGEX.test(valor.trim()) ? null : 'Teléfono no válido (mínimo 9 dígitos)';
}

export function validarMotivo(valor) {
  return valor ? null : 'Selecciona un motivo';
}

export function validarMensaje(valor) {
  if (!valor.trim()) return null;
  const len = valor.trim().length;
  if (len < 10) return 'El mensaje debe tener al menos 10 caracteres';
  if (len > 500) return 'El mensaje no puede superar 500 caracteres';
  return null;
}

export function validarTerminos(valor) {
  return valor ? null : 'Debes aceptar las condiciones';
}

export function validarPreferenciaLlamada(prefiereLlamada, telefono) {
  if (!prefiereLlamada) return null;
  return telefono.trim() ? null : 'El teléfono es obligatorio si prefieres que te llamen';
}