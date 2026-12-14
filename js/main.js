import { obtenerTodos } from './almacen.js';

// ===== Estado global (en módulo) =====
let pilotos = [];
let escuderias = [];

// ===== Helpers =====
function obtenerEscuderia(id) {
  return escuderias.find((e) => e.id === id);
}

// ===== Modal (ventanita) =====
function abrirModal(contenidoHTML) {
  cerrarModal();
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal-contenido" role="dialog" aria-modal="true">
      <button type="button" class="modal-cerrar" aria-label="Cerrar">&times;</button>
      <div class="modal-cuerpo">${contenidoHTML}</div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.style.overflow = "hidden";

  const cerrar = () => cerrarModal();
  overlay.querySelector(".modal-cerrar").addEventListener("click", cerrar);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) cerrar();
  });
  const onKey = (e) => {
    if (e.key === "Escape") {
      cerrar();
      document.removeEventListener("keydown", onKey);
    }
  };
  document.addEventListener("keydown", onKey);
}

function cerrarModal() {
  const overlay = document.querySelector(".modal-overlay");
  if (overlay) {
    overlay.remove();
    document.body.style.overflow = "";
  }
}

// ===== Render Pilotos =====
const contenedorPilotos = document.getElementById("contenedor-pilotos");
const inputBusqueda = document.getElementById("busqueda-pilotos");
const selectEscuderia = document.getElementById("filtro-escuderia");
const resumenPilotos = document.getElementById("resumen-pilotos");

function renderPilotos(lista) {
  if (!contenedorPilotos) return;
  contenedorPilotos.innerHTML = "";
  if (!lista || lista.length === 0) {
    contenedorPilotos.innerHTML = "<p>No se encontraron pilotos.</p>";
    return;
  }
  lista.forEach((piloto) => {
    const escuderia = obtenerEscuderia(piloto.escuderiaId);
    const pilotoDiv = document.createElement("div");
    pilotoDiv.classList.add("piloto");
    if (escuderia) {
      pilotoDiv.style.borderTopColor = escuderia.color;
    }
    pilotoDiv.innerHTML = `
      <img src="${piloto.foto}" alt="${piloto.nombre}" class="piloto-foto" loading="lazy">
      <h2>${piloto.nombre}</h2>
      <p>Dorsal: ${piloto.dorsal} · ${piloto.siglas}</p>
      <p>${escuderia ? escuderia.nombre : (piloto.equipo || "")}</p>
      <p class="piloto-nac">${piloto.nacionalidad || piloto.pais || ""}</p>
    `;
    pilotoDiv.addEventListener("click", () => {
      const esc = obtenerEscuderia(piloto.escuderiaId);
      const fichaHTML = `
        <h2>${piloto.nombre}</h2>
        <img src="${piloto.foto}" alt="${piloto.nombre}" class="piloto-foto-detalle">
        <p><strong>Dorsal:</strong> ${piloto.dorsal}</p>
        <p><strong>Siglas:</strong> ${piloto.siglas}</p>
        <p><strong>Equipo (Escudería):</strong> ${esc ? esc.nombre : (piloto.equipo || "—")}</p>
        <p><strong>Nacionalidad (País):</strong> ${piloto.nacionalidad || piloto.pais || "—"}</p>
      `;
      abrirModal(fichaHTML);
    });
    contenedorPilotos.appendChild(pilotoDiv);
  });
}

// ===== Render Escuderías =====
const contenedorEscuderias = document.getElementById("contenedor-escuderias");

function renderEscuderias(lista) {
  if (!contenedorEscuderias) return;
  contenedorEscuderias.innerHTML = "";
  if (!lista || lista.length === 0) {
    contenedorEscuderias.innerHTML = "<p>No se encontraron Escuderías.</p>";
    return;
  }
  for (const escuderia of lista) {
    const escuderiaDiv = document.createElement("div");
    escuderiaDiv.classList.add("escuderia");

    if (escuderia.color) {
      escuderiaDiv.style.borderTopColor = escuderia.color;
    }
    escuderiaDiv.innerHTML = `<h2>${escuderia.nombre}</h2>
      <p>Color: ${escuderia.color}</p>`;

    escuderiaDiv.addEventListener("click", () => {
      const pilotosEsc = pilotos.filter((p) => p.escuderiaId === escuderia.id);
      const fichaHTML = `
        <h2>${escuderia.nombre}</h2>
        <p><strong>Color:</strong> ${escuderia.color}</p>
        <p><strong>Pilotos:</strong> ${pilotosEsc.length ? pilotosEsc.map((p) => p.nombre).join(", ") : "—"}</p>
      `;
      abrirModal(fichaHTML);
    });
    contenedorEscuderias.appendChild(escuderiaDiv);
  }
}

function actualizarResumen(lista) {
  if (!resumenPilotos) return;
  const vistos = [];
  let totalEscuderias = 0;

  for (const piloto of lista) {
    if (piloto.escuderiaId && !vistos.includes(piloto.escuderiaId)) {
      vistos.push(piloto.escuderiaId);
      totalEscuderias++;
    }
  }

  resumenPilotos.textContent =
    `${lista.length} pilotos y ${totalEscuderias} escuderías distintas.`;
}


function aplicarFiltros() {
  if (!inputBusqueda || !selectEscuderia) return;
  
  const texto = inputBusqueda.value.trim().toLowerCase();
  const escId = selectEscuderia.value;
  const filtrados = pilotos.filter((p) => {
    const esc = obtenerEscuderia(p.escuderiaId);
    const coincideTexto =
      !texto ||
      p.nombre.toLowerCase().includes(texto) ||
      (p.siglas || "").toLowerCase().includes(texto) ||
      (esc && esc.nombre.toLowerCase().includes(texto));
    const coincideEsc = !escId || p.escuderiaId === escId;
    return coincideTexto && coincideEsc;
  });
  renderPilotos(filtrados);
  actualizarResumen(filtrados);
}

function inicializarFiltros() {
  if (selectEscuderia) {
    selectEscuderia.innerHTML = '<option value="">Todas las escuderías</option>';
    escuderias.forEach((esc) => {
      const opt = document.createElement("option");
      opt.value = esc.id;
      opt.textContent = esc.nombre;
      selectEscuderia.appendChild(opt);
    });
  }

  if (inputBusqueda) inputBusqueda.addEventListener("input", aplicarFiltros);
  if (selectEscuderia) selectEscuderia.addEventListener("change", aplicarFiltros);
}

async function iniciarApexCore() {
  try {

    pilotos = await obtenerTodos('pilotos');
    escuderias = await obtenerTodos('escuderias');
    console.log('Pilotos:', pilotos);
    console.log('Escuderías:', escuderias);

    renderPilotos(pilotos);
    renderEscuderias(escuderias);
    actualizarResumen(pilotos);
    inicializarFiltros();

  } catch (error) {
    console.error('Error al cargar ApexCore:', error);

    if (contenedorPilotos) {
      contenedorPilotos.innerHTML = `<p class="error">Error al cargar pilotos: ${error.message}. ¿Está el servidor corriendo? (npm run api)</p>`;
    }
    if (contenedorEscuderias) {
      contenedorEscuderias.innerHTML = `<p class="error">Error al cargar escuderías: ${error.message}. ¿Está el servidor corriendo? (npm run api)</p>`;
    }
  }
}

document.addEventListener('DOMContentLoaded', iniciarApexCore);
