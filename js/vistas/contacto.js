import { crear } from '../almacen.js';
import { validarRequerido, validarEmail, validarTelefono, validarMotivo, validarMensaje, validarPreferenciaLlamada } from '../validacion.js';

const CLAVE = 'apexcore_contacto';

export function vistaContacto() {
  return {
    html: `
      <section class="page-intro"><span class="eyebrow">CONTACTO</span><h1>Contacta con <span>ApexCore</span></h1><p>Envíanos tus dudas o sugerencias.</p></section>
      <section class="vista activa" id="vista-contacto">
        <div id="estado-contacto" aria-live="polite"></div>
        <form id="form-contacto" novalidate>
          <div class="campo"><label for="con-nombre">Nombre *</label><input id="con-nombre" name="nombre" required maxlength="50"><span class="error" id="err-con-nombre"></span></div>
          <div class="campo"><label for="con-email">Correo electrónico *</label><input id="con-email" name="email" type="email" required><span class="error" id="err-con-email"></span></div>
          <div class="campo"><label for="con-telefono">Teléfono</label><input id="con-telefono" name="telefono" type="tel"><span class="error" id="err-con-telefono"></span></div>
          <div class="campo checkbox"><input id="con-llamar" name="prefiereLlamada" type="checkbox"><label for="con-llamar">Prefiero que contactéis por teléfono</label></div>
          <div class="campo"><label for="con-motivo">Motivo *</label>
            <select id="con-motivo" name="motivo" required>
              <option value="">Selecciona un motivo</option>
              <option value="consulta">Consulta</option><option value="incidencia">Incidencia</option>
              <option value="sugerencia">Sugerencia</option><option value="otro">Otro</option>
            </select><span class="error" id="err-con-motivo"></span></div>
          <div class="campo"><label for="con-mensaje">Mensaje *</label>
            <textarea id="con-mensaje" name="mensaje" rows="5" maxlength="500" required></textarea>
            <div class="contador"><span id="contador-mensaje">0</span>/500 caracteres</div>
            <span class="error" id="err-con-mensaje"></span></div>
          <div class="acciones"><button type="submit">Enviar mensaje</button></div>
        </form>
      </section>`,
    mount() {
      const form = document.getElementById('form-contacto');
      const estado = document.getElementById('estado-contacto');
      const contador = document.getElementById('contador-mensaje');
      try { const g = JSON.parse(localStorage.getItem(CLAVE) || 'null'); if (g) { form.nombre.value = g.nombre || ''; form.email.value = g.email || ''; } } catch { /* sin cookie */ }

      const err = (id, msg) => { const el = form.querySelector('#' + id); if (el) el.textContent = msg || ''; };
      const validar = () => {
        const v = { nombre: form.nombre.value.trim(), email: form.email.value.trim(), telefono: form.telefono.value.trim(), prefiere: form.prefiereLlamada.checked, motivo: form.motivo.value, mensaje: form.mensaje.value.trim() };
        const errores = {
          'err-con-nombre': validarRequerido(v.nombre),
          'err-con-email': validarRequerido(v.email) || validarEmail(v.email),
          'err-con-telefono': validarTelefono(v.telefono) || validarPreferenciaLlamada(v.prefiere, v.telefono),
          'err-con-motivo': validarMotivo(v.motivo),
          'err-con-mensaje': validarRequerido(v.mensaje) || validarMensaje(v.mensaje)
        };
        Object.entries(errores).forEach(([k, m]) => err(k, m));
        contador.textContent = String(form.mensaje.value.length);
        return { ok: Object.values(errores).every((m) => !m), v };
      };
      form.addEventListener('input', validar);
      form.addEventListener('change', validar);
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const { ok, v } = validar(); if (!ok) return;
        try {
          estado.textContent = 'Enviando...';
          await crear('mensajes', { nombre: v.nombre, email: v.email, telefono: v.telefono, prefiereLlamada: v.prefiere, motivo: v.motivo, mensaje: v.mensaje, fecha: new Date().toISOString() });
          localStorage.setItem(CLAVE, JSON.stringify({ nombre: v.nombre, email: v.email }));
          form.reset(); contador.textContent = '0';
          estado.textContent = 'Mensaje enviado correctamente.';
        } catch (error) { estado.textContent = `No se ha podido enviar: ${error.message}`; }
      });
    }
  };
}
