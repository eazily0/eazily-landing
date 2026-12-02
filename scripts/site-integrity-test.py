"""Dependency-free HTML, asset, architecture, and contrast regression checks."""
import json
import re
import unittest
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from build_site_import import assemble_homepage

ROOT = Path(__file__).resolve().parents[1]

class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.ids, self.anchors, self.assets, self.tags = [], [], [], []
        self.feed(text)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        self.tags.append((tag, attrs))
        if "id" in attrs:
            self.ids.append(attrs["id"])
        for attribute in ("href", "src", "srcset"):
            value = attrs.get(attribute, "")
            if value.startswith("#"):
                self.anchors.append(value[1:])
            elif value.startswith("assets/"):
                self.assets.append(value.split()[0])

def luminance(color):
    channels = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in channels]
    return sum(a * b for a, b in zip(linear, (.2126, .7152, .0722)))

def contrast(a, b):
    light, dark = sorted((luminance(a), luminance(b)), reverse=True)
    return (light + .05) / (dark + .05)

class SiteChecks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.text = (ROOT / "index.html").read_text(encoding="utf-8-sig")
        cls.page = Page(cls.text)

    def test_generated_html_matches_sources(self):
        self.assertEqual(self.text, assemble_homepage())

    def test_unique_ids_and_single_h1(self):
        self.assertFalse([key for key, count in Counter(self.page.ids).items() if count > 1])
        self.assertEqual(sum(tag == "h1" for tag, _ in self.page.tags), 1)

    def test_all_fragment_links_and_icons_exist(self):
        self.assertFalse(set(self.page.anchors) - set(self.page.ids))

    def test_local_assets_exist(self):
        self.assertFalse([asset for asset in self.page.assets if not (ROOT / asset).is_file()])

    def test_images_have_alt_and_reserved_dimensions(self):
        for tag, attrs in self.page.tags:
            if tag == "img":
                self.assertIn("alt", attrs)
                self.assertIn("width", attrs)
                self.assertIn("height", attrs)

    def test_all_main_sections_are_named(self):
        sections = [attrs for tag, attrs in self.page.tags if tag == "section"]
        self.assertGreaterEqual(len(sections), 9)
        for attrs in sections:
            self.assertIn(attrs.get("aria-labelledby"), self.page.ids)

    def test_forms_do_not_leak_email_without_javascript(self):
        waitlist = next(attrs for tag, attrs in self.page.tags if attrs.get("id") == "waitlist-form")
        self.assertIn("hidden", waitlist)
        self.assertIn("<noscript>", self.text)

    def test_source_pngs_and_webp_derivatives(self):
        manifest = json.loads((ROOT / "assets/images/image-manifest.json").read_text())
        self.assertEqual(len(manifest), 21)
        self.assertTrue(all((ROOT / item["png"]).is_file() and (ROOT / item["webp"]).is_file() for item in manifest))
        self.assertLess(sum(item["webpBytes"] for item in manifest), sum(item["pngBytes"] for item in manifest))

    def test_no_mojibake_or_unresolved_includes(self):
        self.assertNotIn("<!-- include:", self.text)
        self.assertNotRegex(self.text, r"\ufffd|â€|âŒ")

    def test_enquiry_process_is_not_app_signup(self):
        process = (ROOT / "src/sections/how-it-works.html").read_text(encoding="utf-8")
        self.assertEqual(process.count("<li>"), 2)
        self.assertNotIn('href="#app"', process)
        self.assertIn("not an instant booking system", process)

    def test_mobile_menu_is_visibly_labelled(self):
        self.assertIn('class="menu-toggle__label">Menu</span>', self.text)
        self.assertIn('class="label-narrow">App updates</span>', self.text)
        self.assertNotIn("—", self.text)

    def test_css_layers_and_reduced_motion(self):
        css_files = list((ROOT / "assets/css").glob("*.css"))
        self.assertEqual(len(css_files), 4)
        for file in css_files:
            css = file.read_text()
            self.assertEqual(css.count("{"), css.count("}"), file.name)
            self.assertNotIn("transition:all", css)
            if file.name != "tokens.css":
                self.assertNotRegex(css, r"#[0-9a-fA-F]{3,8}\b")
        self.assertIn("prefers-reduced-motion", (ROOT / "assets/css/base.css").read_text())

    def test_brand_and_body_contrast(self):
        surfaces = ["#ffffff", "#f8f6fa", "#f0e6f9", "#eaf6ef", "#fff0e6", "#fff7dc", "#fcebf3"]
        for surface in surfaces:
            self.assertGreaterEqual(contrast("#20152e", surface), 4.5)
            self.assertGreaterEqual(contrast("#62576d", surface), 4.5)
            self.assertGreaterEqual(contrast("#7517b8", surface), 4.5)
        self.assertGreaterEqual(contrast("#ffffff", "#7517b8"), 4.5)
        self.assertGreaterEqual(contrast("#efe0fa", "#7517b8"), 4.5)
        self.assertGreaterEqual(contrast("#8a7a95", "#ffffff"), 3)

if __name__ == "__main__":
    unittest.main(verbosity=2)
