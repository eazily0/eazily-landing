"""Copy approved PNGs and create lightweight WebP derivatives without editing originals."""
import json
from pathlib import Path
from shutil import copy2
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / "Eazily_Website_Image_Pack"
OUTPUT = ROOT / "assets" / "images"
GROUPS = {
    "01-hero": "hero",
    "02-reference-characters": "people",
    "03-more-characters": "people",
    "04-service-components": "services",
}
manifest = []
for source_group, destination_group in GROUPS.items():
    destination = OUTPUT / destination_group
    destination.mkdir(parents=True, exist_ok=True)
    for source in sorted((SOURCE / source_group).glob("*.png")):
        target = destination / source.name
        copy2(source, target)
        with Image.open(source) as image:
            image.save(target.with_suffix(".webp"), "WEBP", quality=86, method=6)
            manifest.append({
                "name": source.stem, "group": destination_group,
                "png": target.relative_to(ROOT).as_posix(),
                "webp": target.with_suffix(".webp").relative_to(ROOT).as_posix(),
                "width": image.width, "height": image.height,
                "pngBytes": target.stat().st_size,
                "webpBytes": target.with_suffix(".webp").stat().st_size,
            })

with Image.open(SOURCE / "01-hero" / "eazily-bhopal-hero-banner.png") as image:
    # Portrait crop retains both the phone and the ambassador on small screens.
    mobile = image.crop((760, 0, image.width, image.height))
    mobile.save(OUTPUT / "hero" / "eazily-bhopal-hero-mobile.webp", "WEBP", quality=88, method=6)
(OUTPUT / "image-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
print(f"Prepared {len(manifest)} approved PNGs with WebP derivatives.")
print(f"PNG total: {sum(item['pngBytes'] for item in manifest):,} bytes")
print(f"WebP total: {sum(item['webpBytes'] for item in manifest):,} bytes")
