const CLAVE_USUARIOS = 'app_usuarios';
const CLAVE_MENSAJES = 'app_mensajes';

function leer(coleccion) {
  const clave = coleccion === 'usuarios' ? CLAVE_USUARIOS : CLAVE_MENSAJES;
  const datos = localStorage.getItem(clave);
  return datos ? JSON.parse(datos) : [];
}

function escribir(coleccion, datos) {
  const clave = coleccion === 'usuarios' ? CLAVE_USUARIOS : CLAVE_MENSAJES;
  localStorage.setItem(clave, JSON.stringify(datos));
}

export function obtenerTodos(coleccion) {
  return leer(coleccion);
}

export function obtenerPorId(coleccion, id) {
  const datos = leer(coleccion);
  return datos.find(item => item.id === id) || null;
}

export function crear(coleccion, dato) {
  const datos = leer(coleccion);
  const nuevo = { ...dato, id: crypto.randomUUID(), fechaCreacion: new Date().toISOString() };
  datos.push(nuevo);
  escribir(coleccion, datos);
  return nuevo;
}

export function actualizar(coleccion, id, dato) {
  const datos = leer(coleccion);
  const idx = datos.findIndex(item => item.id === id);
  if (idx === -1) return null;
  datos[idx] = { ...datos[idx], ...dato };
  escribir(coleccion, datos);
  return datos[idx];
}

export function borrar(coleccion, id) {
  const datos = leer(coleccion);
  const filtrados = datos.filter(item => item.id !== id);
  if (filtrados.length === datos.length) return false;
  escribir(coleccion, filtrados);
  return true;
}