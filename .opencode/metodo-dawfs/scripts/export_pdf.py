"""Exporta páginas y presentaciones construidas; los PDF se guardan en exports/."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
import argparse
import json
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("--only", default="", help="Ruta HTML relativa a site/, opcional")
args = parser.parse_args()
site = root / "site"
if not (site / "index.html").is_file():
    raise SystemExit("Ejecuta primero python scripts/build.py")
class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(site)))
Thread(target=server.serve_forever, daemon=True).start()
try:
    if args.only:
        selected = (site / args.only).resolve()
        if not selected.is_relative_to(site.resolve()) or not selected.is_file() or selected.suffix != ".html":
            raise SystemExit("--only debe ser un HTML existente dentro de site/")
        files = [selected]
    else:
        files = sorted(site.rglob("index.html")) + sorted((site / "slides").glob("*.html"))
        files = [f for f in files if "assets" not in f.parts and "plugin" not in f.parts and "dist" not in f.parts]
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width":1280,"height":960}, color_scheme="light")
        for f in files:
            rel = f.relative_to(site)
            slides = "Reveal.initialize" in f.read_text()
            url = f"http://127.0.0.1:{server.server_port}/{rel.as_posix()}"
            page.goto(url + ("?print-pdf" if slides else ""), wait_until="networkidle")
            if slides:
                page.wait_for_function("window.Reveal && Reveal.isReady()")
                page.wait_for_selector(".pdf-page")
            else:
                page.add_style_tag(content="@media print {.md-header,.md-tabs,.md-sidebar,.md-footer,.md-top {display:none!important} .md-content{margin:0!important} .md-main__inner{margin:0!important} .md-content__inner{margin:0!important} }")
            page.evaluate("document.fonts.ready")
            dest = root / "exports" / rel.with_suffix(".pdf")
            dest.parent.mkdir(parents=True, exist_ok=True)
            page.pdf(path=str(dest), print_background=True, prefer_css_page_size=slides, format="A4", margin={"top":"12mm","bottom":"12mm","left":"12mm","right":"12mm"} if not slides else {"top":"0","bottom":"0","left":"0","right":"0"})
            print(dest.relative_to(root))
        browser.close()
finally:
    server.shutdown()
