# Plantillas

No se publican. Para abrir una unidad:

1. Referencias: copia `unidad.md` a `contenido/udN/index.md`. Cada tema es un apartado `##` con su mapa: qué es, cuándo se necesita, dónde se vio en el módulo y dónde profundizar. La página se va llenando con cada píldora. Las imágenes, en `contenido/udN/img/`.
2. Diapositivas: cada deck es un HTML autocontenido (reveal.js por CDN). Copia `slides/ud0.html` como base, cámbiale el nombre y pon sus imágenes en `slides/assets/`.
3. Añade la unidad a `nav` en `mkdocs.yml` como `UDn · Título` (así aparece en el desplegable «Referencias») y a `contenido/diapositivas.md`.
4. Un commit: `Abre UDn`.

Proyectos: copia `proyecto.md` a `contenido/proyectos/` y añádelo bajo `Proyectos` en el `nav`.
