#!/usr/bin/env python3
"""Build a single self-contained HTML file from the project.

Everything (styles, scripts, images, fonts) is inlined, so the result works
offline, from Google Drive, by email or opened straight from disk.

    python3 tools/bundle.py            ->  dist/razbor-na-izi.html
"""
import base64
import mimetypes
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "dist" / "razbor-na-izi.html"
mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("font/woff2", ".woff2")


def data_uri(path: pathlib.Path) -> str:
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return f"data:{mime};base64,{base64.b64encode(path.read_bytes()).decode()}"


def inline_css_urls(css: str, base: pathlib.Path) -> str:
    def repl(m):
        ref = m.group(2)
        if not re.fullmatch(r"[\w./-]+\.(webp|woff2|jpg|png)", ref):
            return m.group(0)  # data URIs, links and inline-SVG fragments stay as they are
        return f"url({m.group(1)}{data_uri((base / ref).resolve())}{m.group(1)})"
    return re.sub(r"url\((['\"]?)([^'\")]+)\1\)", repl, css)


def inline_js_images(js: str) -> str:
    return re.sub(r"(['\"])(img/[^'\"]+\.webp)\1", lambda m: m.group(1) + data_uri(ROOT / m.group(2)) + m.group(1), js)


html = (ROOT / "index.html").read_text(encoding="utf-8")

# stylesheets -> <style>
def style_tag(m):
    path = ROOT / m.group(1)
    return "<style>\n" + inline_css_urls(path.read_text(encoding="utf-8"), path.parent) + "\n</style>"
html = re.sub(r'<link rel="stylesheet" href="([^"]+)"\s*/?>', style_tag, html)

# scripts -> inline <script>
def script_tag(m):
    code = inline_js_images((ROOT / m.group(1)).read_text(encoding="utf-8"))
    return "<script>\n" + code.replace("</script", "<\\/script") + "\n</script>"
html = re.sub(r'<script src="([^"]+)"></script>', script_tag, html)

# <img src="img/..."> and the favicon
html = re.sub(r'(src|href)="(img/[^"]+\.webp)"', lambda m: f'{m.group(1)}="{data_uri(ROOT / m.group(2))}"', html)

OUT.parent.mkdir(exist_ok=True)
OUT.write_text(html, encoding="utf-8")
print(f"{OUT.relative_to(ROOT)}  {OUT.stat().st_size // 1024} KB")
