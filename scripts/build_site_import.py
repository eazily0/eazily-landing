"""Import the hyphen-named build command without executing its output step."""
import runpy
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BUILD = runpy.run_path(str(ROOT / "scripts/build-site.py"), run_name="site_builder")

def assemble_homepage():
    return BUILD["assemble"](ROOT / "src/index.html")
