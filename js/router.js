/**
 * Enrutador propio de ApexCore.
 * Usa el hash (#/ruta) para que cada vista sea pegable y recargable
 * incluso en servidores estáticos sin reglas de rewrite.
 */
export class ApexRouter {
  constructor({ outlet, rutas, sesion, notFound }) {
    this.outlet = outlet;
    this.rutas = [];
    this.sesion = sesion;
    this.notFound = notFound;
    this.actual = null;
    this.controlador = null;
    this.vista = null;
    this.onChange = null;

    this.registrarRutas(rutas);
    this.resolve = this.resolve.bind(this);
  }

  registrarRutas(rutas) {
    rutas.forEach((ruta) => {
      const partes = ruta.path.split('/').filter(Boolean);
      this.rutas.push({
        ...ruta,
        partes,
        patron: new RegExp(
          `^/${partes.map((p) => (p.startsWith(':') ? '([^/]+)' : p)).join('/')}/?$`
        )
      });
    });
  }

  start() {
    window.addEventListener('hashchange', this.resolve);
    this.resolve();
  }

  navegar(ruta, { reemplazar = false } = {}) {
    const destino = `#${ruta.startsWith('/') ? ruta : `/${ruta}`}`;

    if (window.location.hash === destino) {
      this.resolve();
      return;
    }

    if (reemplazar) {
      window.history.replaceState(null, '', destino);
      this.resolve();
    } else {
      window.location.hash = destino;
    }
  }

  parsear(hash) {
    const limpio = (hash || '').replace(/^#/, '') || '/';
    const [path, queryString = ''] = limpio.split('?');
    const query = Object.fromEntries(new URLSearchParams(queryString));
    const normalized = path.startsWith('/') ? path : `/${path}`;
    const coincidencia = this.rutas.find((ruta) => ruta.patron.test(normalized));

    if (!coincidencia) {
      return { ruta: { path: '/404', vista: this.notFound }, params: {}, query };
    }

    const valores = normalized.match(coincidencia.patron).slice(1);
    const params = {};
    const dinamicas = coincidencia.partes.filter((parte) => parte.startsWith(':'));

    dinamicas.forEach((parte, i) => {
      params[parte.slice(1)] = decodeURIComponent(valores[i]);
    });

    return { ruta: coincidencia, params, query };
  }

  async resolve() {
    const { ruta, params, query } = this.parsear(window.location.hash);

    if (ruta.guard === 'sesion' && !this.sesion.obtenerSesion()) {
      const destino = `/login?next=${encodeURIComponent(
        (window.location.hash || '#/').replace(/^#/, '')
      )}`;
      this.navegar(destino, { reemplazar: true });
      return;
    }

    this.limpiarVista();
    this.actual = { path: ruta.path, params, query };

    this.onChange?.(this.actual);

    const vista = ruta.vista(this);
    this.vista = vista;

    this.outlet.innerHTML = vista.html;
    this.outlet.setAttribute('aria-busy', 'true');

    try {
      await vista.mount?.(this.crearContexto(params, query));
      document.title = `ApexCore | ${ruta.titulo || 'ApexCore'}`;
    } catch (error) {
      console.error('Error al montar la vista:', error);
      this.outlet.innerHTML =
        '<section class="main-content"><h1>Error al cargar la vista</h1>' +
        '<p>Inténtalo de nuevo o vuelve al inicio.</p></section>';
    } finally {
      this.outlet.removeAttribute('aria-busy');
    }
  }

  crearContexto(params, query) {
    return {
      params,
      query,
      router: this,
      sesion: this.sesion,
      signal: this.controlador.signal
    };
  }

  limpiarVista() {
    this.vista?.destroy?.();
    this.controlador?.abort();
    this.vista = null;
    this.controlador = new AbortController();
    this.outlet.replaceChildren();
  }

  destroy() {
    window.removeEventListener('hashchange', this.resolve);
    this.limpiarVista();
  }
}
