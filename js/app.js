import { ApexRouter } from './router.js';
import { ApexStore } from './store.js';
import * as sesion from './sesion.js';
import { vistaInicio } from './vistas/inicio.js';
import { vistaAcademy } from './vistas/academy.js';
import { vistaPilotos, vistaDetallePiloto } from './vistas/pilotos.js';
import { vistaEscuderias, vistaDetalleEscuderia } from './vistas/escuderias.js';
import { vistaCircuitos, vistaDetalleCircuito } from './vistas/circuitos.js';
import { vistaRegistro } from './vistas/registro.js';
import { vistaLogin } from './vistas/login.js';
import { vistaContacto } from './vistas/contacto.js';
import { vistaUsuarios } from './vistas/usuarios.js';
import { vistaMensajes } from './vistas/mensajes.js';
import { vistaNoEncontrado } from './vistas/noEncontrado.js';

const store = new ApexStore();

const rutas = [
  { path: '/', vista: () => vistaInicio(), titulo: 'Inicio' },
  { path: '/pilotos', vista: () => vistaPilotos(router, store), titulo: 'Pilotos' },
  { path: '/pilotos/:id', vista: () => vistaDetallePiloto(router, store), titulo: 'Piloto' },
  { path: '/escuderias', vista: () => vistaEscuderias(router, store), titulo: 'Escuderías' },
  { path: '/escuderias/:id', vista: () => vistaDetalleEscuderia(router, store), titulo: 'Escudería' },
  { path: '/circuitos', vista: () => vistaCircuitos(router, store), titulo: 'Circuitos' },
  { path: '/circuitos/:id', vista: () => vistaDetalleCircuito(router, store), titulo: 'Circuito' },
  { path: '/academy', vista: () => vistaAcademy(), titulo: 'Academy' },
  { path: '/registro', vista: () => vistaRegistro(router, store), titulo: 'Registro' },
  { path: '/login', vista: () => vistaLogin(router, store), titulo: 'Login' },
  { path: '/contacto', vista: () => vistaContacto(store), titulo: 'Contacto' },
  { path: '/usuarios', vista: () => vistaUsuarios(router, store), titulo: 'Usuarios', guard: 'sesion' },
  { path: '/mensajes', vista: () => vistaMensajes(router, store), titulo: 'Mensajes', guard: 'sesion' },
  { path: '/404', vista: () => vistaNoEncontrado(), titulo: 'No encontrado' }
];

const router = new ApexRouter({
  outlet: document.querySelector('#app'),
  rutas,
  sesion,
  notFound: vistaNoEncontrado
});

const enlaces = [
  ['/', 'Inicio'],
  ['/pilotos', 'Pilotos'],
  ['/escuderias', 'Escuderías'],
  ['/circuitos', 'Circuitos'],
  ['/academy', 'Academy'],
  ['/contacto', 'Contacto'],
  ['/registro', 'Registro']
];

function pintarNavegacion(actual) {
  document.querySelectorAll('[data-ruta]').forEach((enlace) => {
    const destino = enlace.dataset.ruta;
    const activo = destino === '/' ? actual.path === '/' : actual.path.startsWith(destino);
    enlace.classList.toggle('active', activo);
    if (activo) enlace.setAttribute('aria-current', 'page');
    else enlace.removeAttribute('aria-current');
  });
}

function crearShell() {
  const nav = enlaces
    .map(([ruta, texto]) => `<li><a href="#${ruta}" data-ruta="${ruta}">${texto}</a></li>`)
    .join('');

  document.querySelector('#app').innerHTML = `
    <header class="header">
      <nav class="navbar" aria-label="Navegación principal">
        <a href="#/" class="logo" data-ruta="/">APEX<span>CORE</span></a>
        <ul class="nav-links">${nav}</ul>
        <div class="perfil-sesion" data-perfil-sesion></div>
      </nav>
    </header>
    <div id="vista"></div>
    <footer class="footer">
      <p>La pasión por la Fórmula 1 empieza aquí.</p>
      <span class="copyright">© 2026 ApexCore. Todos los derechos reservados.</span>
    </footer>
  `;

  router.outlet = document.querySelector('#vista');
}

function iniciar() {
  crearShell();
  sesion.initSesion(router);
  router.onChange = pintarNavegacion;
  router.start();

  const compatibilidad = {
    'index.html': '/',
    'pilotos.html': '/pilotos',
    'escuderias.html': '/escuderias',
    'circuitos.html': '/circuitos',
    'academy.html': '/academy',
    'formulario.html': '/registro'
  };

  const actual = window.location.hash.replace(/^#/, '') || '';
  const [archivo] = actual.split('#');
  if (compatibilidad[archivo]) {
    router.navegar(compatibilidad[archivo], { reemplazar: true });
    return;
  }

  if (!window.location.hash) {
    router.navegar('/', { reemplazar: true });
    return;
  }

}

iniciar();
