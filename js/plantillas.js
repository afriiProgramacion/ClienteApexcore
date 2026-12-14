export function plantillaRegistro() {
  return `
    <section class="vista activa" id="vista-registro">
      <h2>Únete a ApexCore</h2>
      <p>Crea tu cuenta y forma parte de nuestra comunidad de Fórmula 1.</p>
      <div id="estado-registro"></div>
      <form id="form-registro" novalidate>
        <div class="campo"><label for="reg-usuario">Nombre de usuario *</label>
          <input autocomplete="username" id="reg-usuario" maxlength="30" minlength="2" name="usuario" required type="text">
          <span aria-live="polite" class="error" id="err-reg-usuario"></span></div>
        <div class="campo"><label for="reg-email">Correo electrónico *</label>
          <input autocomplete="email" id="reg-email" maxlength="100" name="email" required type="email">
          <span aria-live="polite" class="error" id="err-reg-email"></span></div>
        <div class="campo"><label for="reg-password">Contraseña *</label>
          <input autocomplete="new-password" id="reg-password" maxlength="50" minlength="8" name="password" required type="password">
          <span aria-live="polite" class="error" id="err-reg-password"></span></div>
        <div class="campo"><label for="reg-repetir">Repetir contraseña *</label>
          <input autocomplete="new-password" id="reg-repetir" name="repetir" required type="password">
          <span aria-live="polite" class="error" id="err-reg-repetir"></span></div>
        <div class="campo"><label for="reg-nacimiento">Fecha de nacimiento *</label>
          <input autocomplete="bday" id="reg-nacimiento" name="nacimiento" required type="date">
          <span aria-live="polite" class="error" id="err-reg-nacimiento"></span></div>
        <div class="campo checkbox"><input id="reg-terminos" name="terminos" required type="checkbox">
          <label for="reg-terminos">Acepto las condiciones de uso de ApexCore *</label>
          <span aria-live="polite" class="error" id="err-reg-terminos"></span></div>
        <input id="reg-id" name="id" type="hidden">
        <div class="acciones">
          <button type="submit">Crear cuenta</button>
          <button hidden id="btn-cancelar-edicion" type="button">Cancelar</button>
        </div>
      </form>
    </section>
  `;
}

export function plantillaLogin() {
  return `
    <section class="vista activa" id="vista-login">
      <h2>Iniciar sesión</h2>
      <p>Accede con el usuario y la contraseña de tu cuenta ApexCore.</p>
      <div id="estado-login"></div>
      <form id="form-login" novalidate>
        <div class="campo"><label for="login-usuario">Nombre de usuario *</label>
          <input autocomplete="username" id="login-usuario" name="usuario" required type="text">
          <span aria-live="polite" class="error" id="err-login-usuario"></span></div>
        <div class="campo"><label for="login-password">Contraseña *</label>
          <input autocomplete="current-password" id="login-password" name="password" required type="password">
          <span aria-live="polite" class="error" id="err-login-password"></span></div>
        <span aria-live="polite" class="error" id="login-error"></span>
        <div class="acciones"><button type="submit">Iniciar sesión</button></div>
      </form>
    </section>
  `;
}

export function plantillaContacto() {
  return `
    <section class="vista" id="vista-contacto">
      <h2>Contacta con ApexCore</h2>
      <p>Envíanos tus dudas, sugerencias o problemas con la plataforma.</p>
      <div id="estado-contacto"></div>
      <form id="form-contacto" novalidate>
        <div class="campo"><label for="con-nombre">Nombre *</label>
          <input autocomplete="name" id="con-nombre" maxlength="50" minlength="2" name="nombre" required type="text">
          <span aria-live="polite" class="error" id="err-con-nombre"></span></div>
        <div class="campo"><label for="con-email">Correo electrónico *</label>
          <input autocomplete="email" id="con-email" maxlength="100" name="email" required type="email">
          <span aria-live="polite" class="error" id="err-con-email"></span></div>
        <div class="campo"><label for="con-telefono">Teléfono</label>
          <input autocomplete="tel" id="con-telefono" maxlength="20" name="telefono" type="tel">
          <span aria-live="polite" class="error" id="err-con-telefono"></span></div>
        <div class="campo checkbox"><input id="con-llamar" name="prefiereLlamada" type="checkbox">
          <label for="con-llamar">Prefiero que contactéis conmigo por teléfono</label>
          <span aria-live="polite" class="error" id="err-con-llamar"></span></div>
        <div class="campo"><label for="con-motivo">Motivo *</label>
          <select id="con-motivo" name="motivo" required>
            <option value="">Selecciona un motivo</option>
            <option value="consulta">Consulta sobre Fórmula 1</option>
            <option value="incidencia">Problema con ApexCore</option>
            <option value="sugerencia">Sugerencia para ApexCore</option>
            <option value="otro">Otro</option>
          </select>
          <span aria-live="polite" class="error" id="err-con-motivo"></span></div>
        <div class="campo"><label for="con-mensaje">Mensaje *</label>
          <textarea id="con-mensaje" maxlength="500" minlength="10" name="mensaje" required rows="5"></textarea>
          <div class="contador"><span id="contador-mensaje">0</span> /500 caracteres</div>
          <span aria-live="polite" class="error" id="err-con-mensaje"></span></div>
        <div class="acciones"><button type="submit">Enviar mensaje</button></div>
      </form>
    </section>
  `;
}

export function plantillaUsuarios() {
  return `
    <section class="vista activa" id="vista-usuarios">
      <h2>Usuarios de ApexCore</h2>
      <p>Gestiona los usuarios registrados en la plataforma.</p>
      <div id="estado-usuarios"></div>
      <table id="tabla-usuarios">
        <thead><tr><th scope="col">Usuario</th><th scope="col">Correo electrónico</th>
          <th scope="col">Fecha de nacimiento</th><th scope="col">Acciones</th></tr></thead>
        <tbody></tbody>
      </table>
      <p hidden id="sin-usuarios">Todavía no hay usuarios registrados en ApexCore.</p>
    </section>
  `;
}

export function plantillaMensajes() {
  return `
    <section class="vista activa" id="vista-mensajes">
      <h2>Mensajes recibidos</h2>
      <div id="estado-mensajes"></div>
      <ul id="lista-mensajes"></ul>
      <p hidden id="sin-mensajes">Todavía no hay mensajes.</p>
    </section>
  `;
}

export function plantillaDialogo() {
  return `
    <dialog id="dialog-confirmar">
      <h2>Confirmar eliminación</h2>
      <p>¿Estás seguro de que quieres eliminar este registro?</p>
      <menu><button id="btn-confirmar-si" type="button">Eliminar</button>
        <button id="btn-confirmar-no" type="button">Cancelar</button></menu>
    </dialog>
  `;
}
