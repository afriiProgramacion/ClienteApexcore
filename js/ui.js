
export function escaparHTML(texto) {
    return String(texto == null ? "" : texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export function crearElemento(tag, clases = [], contenido = "") {
    const el = document.createElement(tag);
    if (!Array.isArray(clases)) clases = clases ? [clases] : [];
    clases.forEach((c) => c && el.classList.add(c));
    if (contenido) el.innerHTML = contenido;
    return el;
}


// ===== Modal (ventanita) =====

export function abrirModal(contenidoHTML) {
    cerrarModal();

    const overlay = crearElemento("div", ["modal-overlay"]);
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

export function cerrarModal() {
    const overlay = document.querySelector(".modal-overlay");
    if (overlay) {
        overlay.remove();
        document.body.style.overflow = "";
    }
}


export function mostrarAviso(mensaje, tipo = "info") {
    const aviso = crearElemento(
        "div",
        ["toast", `toast-${tipo}`],
        escaparHTML(mensaje)
    );
    aviso.setAttribute("role", "status");
    document.body.appendChild(aviso);

    // Pequeño retardo para que la animación de entrada se dispare
    requestAnimationFrame(() => aviso.classList.add("toast-visible"));

    setTimeout(() => {
        aviso.classList.remove("toast-visible");
        setTimeout(() => aviso.remove(), 300);
    }, 3000);

    return aviso;
}
