"""Produce one offline, dependency-free HTML preview. No video render."""
import base64
from pathlib import Path
project = Path(__file__).resolve().parents[1]
def data(path, mime):
    return f"data:{mime};base64," + base64.b64encode((project / path).read_bytes()).decode("ascii")
html = (project / "index.html").read_text()
html = html.replace("assets/oswald-bold.ttf", data("assets/oswald-bold.ttf", "font/ttf"))
assets = "window.MOTION_ASSETS={atlas:" + repr(data("assets/sprite-atlas.webp", "image/webp")) + ",hand:" + repr(data("assets/marker-hand.webp","image/webp")) + "};"
source = (project / "source/timeline.js").read_text()
html = html.replace('<script src="source/timeline.js"></script>', "<script>" + assets + "\n" + source + "</script>")
license_text = (project / "assets/OFL.txt").read_text()
html += "\n<!-- Bundled font license:\n" + license_text.replace("--","- -") + "\n-->\n"
output = project.parent / "motion-preview.html"
output.write_text(html)
print(output, output.stat().st_size)
