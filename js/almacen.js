
const API_URL = 'http://localhost:3000';

// Obtener todos los elementos de una colección
export async function obtenerTodos(coleccion, parametros = null) {
  let url = `${API_URL}/${coleccion}`;

  if (parametros) {
    url += `?${parametros.toString()}`;
  }

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error('Error al obtener los datos');
  }

  return await respuesta.json();
}

// Obtener un elemento por su ID
export async function obtenerPorId(coleccion, id) {
  const respuesta = await fetch(`${API_URL}/${coleccion}/${id}`);

  if (!respuesta.ok) {
    throw new Error('Error al obtener el elemento');
  }

  return await respuesta.json();
}

// Crear un elemento
export async function crear(coleccion, dato) {
  const respuesta = await fetch(`${API_URL}/${coleccion}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dato)
  });

  if (!respuesta.ok) {
    throw new Error('Error al crear el elemento');
  }

  return await respuesta.json();
}

// Actualizar un elemento
export async function actualizar(coleccion, id, dato) {
  const respuesta = await fetch(`${API_URL}/${coleccion}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dato)
  });

  if (!respuesta.ok) {
    throw new Error('Error al actualizar el elemento');
  }

  return await respuesta.json();
}

// Borrar un elemento
export async function borrar(coleccion, id) {
  const respuesta = await fetch(`${API_URL}/${coleccion}/${id}`, {
    method: 'DELETE'
  });

  if (!respuesta.ok) {
    throw new Error('Error al borrar el elemento');
  }
}
