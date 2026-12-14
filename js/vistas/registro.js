import { obtenerTodos, crear } from '../almacen.js';
import { validarRequerido, validarEmail, validarPassword, validarRepetirPassword, validarFechaNacimiento, validarTerminos } from '../validacion.js';

const campo = (id, label, type, attrs = '', extra = '') => `
  <div class="campo"><label for="${id}">${label}</label>
  <input id="${id}" name="${id.replace('reg-','')}" type="${type}" ${attrs}>
  <span class="error" id="err-${id}" aria-live="polite"></span>${extra}</div>`;

export function vistaRegistro() {
  return {
    html: `
      <section class="page-intro"><span class="eyebrow">COMUNIDAD</span><h1>Crear <span>cuenta</span></h1><p>Regístrate para acceder a las zonas privadas.</p></section>
      <section class="vista activa" id="vista-registro">
        <div id="estado-registro" aria-live="polite"></div>
        <form id="form-registro" novalidate>
          ${campo('reg-usuario','Nombre de usuario *','text','required minlength="2" maxlength="30" autocomplete="username"')}
          ${campo('reg-email','Correo electrónico *','email','required maxlength="100" autocomplete="email"')}
          ${campo('reg-password','Contraseña *','password','required minlength="8" maxlength="50" autocomplete="new-password"')}
          ${campo('reg-repetir','Repetir contraseña *','password','required autocomplete="new-password"')}
          ${campo('reg-nacimiento','Fecha de nacimiento *','date','required autocomplete="bday"')}
          <div class="campo checkbox"><input id="reg-terminos" name="terminos" type="checkbox" required>
            <label for="reg-terminos">Acepto las condiciones de uso de ApexCore *</label>
            <span class="error" id="err-reg-terminos" aria-live="polite"></span></div>
          <div class="acciones"><button type="submit">Crear cuenta</button></div>
        </form>
      </section>`,
    mount() {
      const form = document.getElementById('form-registro');
      const estado = document.getElementById('estado-registro');
      const nac = form.querySelector('#reg-nacimiento');
      nac.max = new Date().toISOString().split('T')[0];

      const err = (id, msg) => { document.getElementById(id).textContent = msg || ''; };
      const validar = () => {
        const v = {
          usuario: form.usuario.value.trim(), email: form.email.value.trim(),
          password: form.password.value, repetir: form.repetir.value,
          nacimiento: form.nacimiento.value, terminos: form.terminos.checked
        };
        const errores = {
          'err-reg-usuario': validarRequerido(v.usuario),
          'err-reg-email': validarRequerido(v.email) || validarEmail(v.email),
          'err-reg-password': validarRequerido(v.password) || validarPassword(v.password),
          'err-reg-repetir': validarRequerido(v.repetir) || validarRepetirPassword(v.repetir, v.password),
          'err-reg-nacimiento': validarRequerido(v.nacimiento) || validarFechaNacimiento(v.nacimiento),
          'err-reg-terminos': validarTerminos(v.terminos)
        };
        Object.entries(errores).forEach(([k, m]) => err(k, m));
        return { ok: Object.values(errores).every((m) => !m), v };
      };

      form.addEventListener('input', validar);
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const { ok, v } = validar();
        if (!ok) return;
        try {
          estado.textContent = 'Guardando usuario...';
          const usuarios = await obtenerTodos('usuarios');
          if (usuarios.some((u) => u.email === v.email)) { estado.textContent = ''; err('err-reg-email', 'Ya existe un usuario con ese correo'); return; }
          await crear('usuarios', { usuario: v.usuario, email: v.email, password: v.password, nacimiento: v.nacimiento, terminos: v.terminos });
          form.reset();
          estado.textContent = 'Cuenta creada correctamente. Ya puedes iniciar sesión.';
        } catch (error) {
          estado.textContent = `No se ha podido guardar: ${error.message}`;
        }
      });
    }
  };
}
