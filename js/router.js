/**
 * Router hash para la SPA de ApexCore.
 * Usa #/ruta para que la vista sea pegable y recargable en servidor estático.
 */
export class ApexRouter {
  constructor({ outlet, rutas, notFound, sesion = null }) {
    this.outlet = outlet;
    this.rutas = [];
    this.notFound = notFound;
    this.sesion = sesion;
    this.vistaActual = null;
    this.onChange = null;

    this.registrarRutas(rutas);
    this.resolver = this.resolver.bind(this);
  }

  registrarRutas(rutas) {
    rutas.forEach((ruta) => {
      const partes = ruta.path.split('/').filter(Boolean);
      const patron = new RegExp(
        `^/${partes.map((p) => (p.startsWith(':') ? '([^/]+)' : p)).join('/')}/?$`
      );
      this.rutas.push({ ...ruta, partes, patron });
    });
  }

  start() {
    window.addEventListener('hashchange', this.resolver);
    if (!window.location.hash) {
      this.navegar('/', { reemplazar: true });
    } else {
      this.resolver();
    }
  }

  navegar(ruta, { reemplazar = false } = {}) {
    const hash = `#${ruta.startsWith('/') ? ruta : `/${ruta}`}`;
    if (reemplazar) {
      window.history.replaceState(null, '', hash);
      this.resolver();
      return;
    }
    window.location.hash = hash;
  }

  parsear(hash) {
    const limpio = (hash || '').replace(/^#/, '') || '/';
    const [camino, cadenaQuery = ''] = limpio.split('?');
    const path = camino.startsWith('/') ? camino : `/${camino}`;
    const query = Object.fromEntries(new URLSearchParams(cadenaQuery));
    const ruta = this.rutas.find((r) => r.patron.test(path));

    if (!ruta) {
      return { ruta: { vista: this.notFound, titulo: 'No encontrado' }, params: {}, query, path };
    }

    const valores = path.match(ruta.patron).slice(1);
    const params = {};
    ruta.partes
      .filter((p) => p.startsWith(':'))
      .forEach((p, i) => {
        params[p.slice(1)] = decodeURIComponent(valores[i] ?? '');
      });

    return { ruta, params, query, path };
  }

  async resolver() {
    const { ruta, params, query, path } = this.parsear(window.location.hash);

    if (ruta.protegida && this.sesion && !this.sesion.obtenerSesion()) {
      this.navegar(`/login?next=${encodeURIComponent(path)}`, { reemplazar: true });
      return;
    }

    if (this.vistaActual?.destroy) {
      this.vistaActual.destroy();
    }

    const vista = ruta.vista({ router: this, params, query, path });
    this.vistaActual = vista;
    this.outlet.innerHTML = vista.html;

    if (vista.mount) {
      await vista.mount({ router: this, params, query, path });
    }

    document.title = `ApexCore | ${ruta.titulo || 'ApexCore'}`;
    if (this.onChange) this.onChange(path);
  }
}
