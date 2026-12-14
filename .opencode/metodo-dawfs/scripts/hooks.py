"""Copia Reveal.js y las diapositivas al sitio. Las plantillas viven en plantillas/ y no se publican."""
from pathlib import Path
import shutil


def on_post_build(config):
    root = Path(config.config_file_path).parent
    source = root / "slides"
    target = Path(config["site_dir"]) / "slides"
    target.mkdir(parents=True, exist_ok=True)
    for name in ("dist", "plugin", "assets", "demos"):
        if (source / name).is_dir():
            shutil.copytree(source / name, target / name, dirs_exist_ok=True)
    for source_file in source.iterdir():
        if source_file.is_file() and source_file.suffix in (".html", ".md", ".png") and source_file.name != "README.md":
            shutil.copy2(source_file, target / source_file.name)


def on_files(files, config):
    # Registra los HTML de las diapositivas para que los enlaces desde los apuntes se validen.
    from mkdocs.structure.files import File
    root = Path(config.config_file_path).parent
    for source in sorted((root / "slides").glob("*.html")):
        files.append(File("slides/" + source.name, str(root), config["site_dir"], config["use_directory_urls"]))
    return files
