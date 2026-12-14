import { obtenerTodos } from './almacen.js';

/** Estado en memoria de la SPA: caché de colecciones y filtros. */
export class ApexStore {
  constructor() {
    this.colecciones = new Map();
    this.suscriptores = new Set();
    this.filtroPilotos = { q: '', escuderia: '' };
  }

  async cargar(coleccion, parametros = null) {
    const clave = parametros ? `${coleccion}?${parametros}` : coleccion;

    if (this.colecciones.has(clave)) {
      return this.colecciones.get(clave);
    }

    const datos = await obtenerTodos(coleccion, parametros);
    this.colecciones.set(clave, datos);
    this.notificar();
    return datos;
  }

  invalidar(coleccion) {
    for (const clave of this.colecciones.keys()) {
      if (clave === coleccion || clave.startsWith(`${coleccion}?`)) {
        this.colecciones.delete(clave);
      }
    }
    this.notificar();
  }

  suscribir(callback) {
    this.suscriptores.add(callback);
    return () => this.suscriptores.delete(callback);
  }

  notificar() {
    this.suscriptores.forEach((callback) => callback(this));
  }
}
