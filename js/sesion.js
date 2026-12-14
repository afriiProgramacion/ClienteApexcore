/**
 * Módulo único de sesión de ApexCore.
 * Unifica la sesión antigua (sessionStorage) con la nueva (localStorage)
 * para que la SPA, las guardas de ruta y las vistas compartan un solo estado.
 */
export const CLAVE_SESION = 'apexcore_usuario';

const CLAVE_VIEJA = CLAVE_SESION;

export function obtenerSesion() {
  try {
    const datos = localStorage.getItem(CLAVE_SESION);
    return datos ? JSON.parse(datos) : null;
  } catch {
    localStorage.removeItem(CLAVE_SESION);
    return null;
  }
}

export function guardarSesion({ id, usuario, email }) {
  localStorage.setItem(
    CLAVE_SESION,
    JSON.stringify({ id, usuario, email })
  );
  window.dispatchEvent(new CustomEvent('apexcore:sesion'));
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  window.dispatchEvent(new CustomEvent('apexcore:sesion'));
}

/** Migración única desde la sesión antigua de app.js (sessionStorage). */
export function migrarSesion() {
  const vieja = sessionStorage.getItem(CLAVE_VIEJA);

  if (!vieja || localStorage.getItem(CLAVE_SESION)) return;

  try {
    const datos = JSON.parse(vieja);
    guardarSesion(datos);
  } catch {
    sessionStorage.removeItem(CLAVE_VIEJA);
  }

  sessionStorage.removeItem(CLAVE_VIEJA);
}

/** Pinta el resumen de sesión del shell (avatar o enlace a login). */
export function pintarPerfil(router) {
  document.querySelectorAll('[data-perfil-sesion]').forEach((panel) => {
    const sesion = obtenerSesion();
    panel.replaceChildren();

    if (!sesion) {
      const enlace = document.createElement('a');
      enlace.href = '#/login';
      enlace.textContent = 'Iniciar sesión / Registro';
      enlace.addEventListener('click', (evento) => {
        evento.preventDefault();
        router.navegar('/login');
      });
      panel.append(enlace);
      return;
    }

    const avatar = document.createElement('span');
    avatar.className = 'user-avatar';
    avatar.textContent = sesion.usuario.charAt(0).toUpperCase();

    const nombre = document.createElement('span');
    nombre.textContent = sesion.usuario;

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = 'Cerrar sesión';
    boton.addEventListener('click', () => {
      cerrarSesion();
      pintarPerfil(router);
      if (['/usuarios', '/mensajes', '/perfil'].some((ruta) =>
        (window.location.hash || '').startsWith(`#${ruta}`)
      )) {
        router.navegar('/login');
      } else {
        router.resolve();
      }
    });

    panel.append(avatar, nombre, boton);
  });
}

export function initSesion(router) {
  migrarSesion();
  pintarPerfil(router);
  window.addEventListener('storage', () => pintarPerfil(router));
  window.addEventListener('apexcore:sesion', () => pintarPerfil(router));
}
