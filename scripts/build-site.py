"""Assemble semantic HTML sections. The generated index.html deploys without a runtime."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src"
INCLUDE = re.compile(r"<!-- include:([a-zA-Z0-9/_\-.]+) -->")

def assemble(path, parents=()):
    resolved = path.resolve()
    if not resolved.is_relative_to(SOURCE.resolve()) or resolved in parents:
        raise ValueError(f"Invalid or circular include: {path}")
    text = resolved.read_text(encoding="utf-8")
    return INCLUDE.sub(lambda match: assemble(SOURCE / match.group(1), parents + (resolved,)), text)

if __name__ == "__main__":
    html = assemble(SOURCE / "index.html")
    (ROOT / "index.html").write_text(html, encoding="utf-8")
    print("Built index.html from named homepage sections.")
