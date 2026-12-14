/* Páginas de unidad en una sola página: a la izquierda solo los bloques (títulos ##)
   y a la derecha el índice del bloque en el que estás. */
document.addEventListener("DOMContentLoaded", () => {
  const toc = document.querySelector(".md-sidebar--secondary .md-nav--secondary > .md-nav__list");
  const pagina = document.querySelector(".md-sidebar--primary .md-nav__link--active");
  if (!toc || !pagina) return;
  const bloques = [...toc.children].filter((li) => li.classList.contains("md-nav__item"));
  if (bloques.length < 2) return;

  const lista = document.createElement("ul");
  lista.className = "md-nav__list dawfs-bloques";
  bloques.forEach((li) => {
    const item = document.createElement("li");
    item.className = "md-nav__item";
    const enlace = li.querySelector(":scope > a").cloneNode(true);
    enlace.classList.remove("md-nav__link--active");
    item.appendChild(enlace);
    lista.appendChild(item);
  });
  // En la página de un grupo del menú (p. ej. Sprints), los bloques van justo debajo
  // del título del grupo, antes de sus páginas hijas.
  const cabecera = pagina.closest(".md-nav__container");
  if (cabecera) cabecera.after(lista);
  else (pagina.closest("li") || pagina.parentElement).appendChild(lista);
  document.body.classList.add("dawfs-una-pagina");

  const actualizar = () => {
    const activo = toc.querySelector(".md-nav__link--active");
    const actual = activo ? bloques.find((li) => li.contains(activo)) : bloques[0];
    bloques.forEach((li, i) => {
      li.classList.toggle("dawfs-actual", li === actual);
      lista.children[i].firstChild.classList.toggle("md-nav__link--active", li === actual);
    });
  };
  new MutationObserver(actualizar).observe(toc, { subtree: true, attributes: true, attributeFilter: ["class"] });
  actualizar();
});
