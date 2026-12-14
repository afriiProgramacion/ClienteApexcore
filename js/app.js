import { ApexRouter } from './router.js';
import { initSesion, obtenerSesion, pintarPerfil } from './sesion.js';
import { vistaInicio } from './vistas/inicio.js';
import { vistaPilotos, vistaDetallePiloto } from './vistas/pilotos.js';
import { vistaEscuderias, vistaDetalleEscuderia } from './vistas/escuderias.js';
import { vistaCircuitos, vistaDetalleCircuito } from './vistas/circuitos.js';
import { vistaAcademy } from './vistas/academy.js';
import { vistaRegistro } from './vistas/registro.js';
import { vistaLogin } from './vistas/login.js';
import { vistaContacto } from './vistas/contacto.js';
import { vistaUsuarios } from './vistas/usuarios.js';
import { vistaMensajes } from './vistas/mensajes.js';
import { vistaPerfil } from './vistas/perfil.js';
import { vistaNoEncontrada } from './vistas/noEncontrado.js';

const outlet = document.getElementById('app');
const sesion = { obtenerSesion };

const router = new ApexRouter({
  outlet,
  sesion,
  notFound: vistaNoEncontrada,
  rutas: [
    { path: '/', titulo: 'Inicio', vista: () => vistaInicio() },
    { path: '/pilotos', titulo: 'Pilotos', vista: (ctx) => vistaPilotos(ctx) },
    { path: '/pilotos/:id', titulo: 'Detalle de piloto', vista: (ctx) => vistaDetallePiloto(ctx) },
    { path: '/escuderias', titulo: 'Escuderías', vista: (ctx) => vistaEscuderias(ctx) },
    { path: '/escuderias/:id', titulo: 'Detalle de escudería', vista: (ctx) => vistaDetalleEscuderia(ctx) },
    { path: '/circuitos', titulo: 'Circuitos', vista: (ctx) => vistaCircuitos(ctx) },
    { path: '/circuitos/:id', titulo: 'Detalle de circuito', vista: (ctx) => vistaDetalleCircuito(ctx) },
    { path: '/academy', titulo: 'Academy', vista: () => vistaAcademy() },
    { path: '/registro', titulo: 'Registro', vista: () => vistaRegistro() },
    { path: '/login', titulo: 'Login', vista: (ctx) => vistaLogin(ctx) },
    { path: '/contacto', titulo: 'Contacto', vista: () => vistaContacto() },
    { path: '/usuarios', titulo: 'Usuarios', protegida: true, vista: () => vistaUsuarios() },
    { path: '/mensajes', titulo: 'Mensajes', protegida: true, vista: () => vistaMensajes() },
    { path: '/perfil', titulo: 'Perfil', protegida: true, vista: () => vistaPerfil() }
  ]
});

router.onChange = (path) => {
  document.querySelectorAll('[data-ruta]').forEach((enlace) => {
    const ruta = enlace.dataset.ruta;
    const activa = ruta === '/' ? path === '/' : path.startsWith(ruta);
    enlace.classList.toggle('active', activa);
    if (activa) enlace.setAttribute('aria-current', 'page');
    else enlace.removeAttribute('aria-current');
  });
  pintarPerfil(router);
};

window.addEventListener('apexcore:sesion', () => pintarPerfil(router));
router.start();
initSesion(router);
