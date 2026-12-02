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
        privacy = next(attrs for _, attrs in self.page.tags if attrs.get("id") == "waitlist-privacy")
        self.assertIn("hidden", privacy)
        unavailable = next(attrs for _, attrs in self.page.tags if attrs.get("id") == "waitlist-unavailable")
        self.assertIn("hidden", unavailable)
        policy = next(attrs for _, attrs in self.page.tags if attrs.get("id") == "waitlist-policy")
        self.assertIn("hidden", policy)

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
        self.assertIn('class="menu-toggle__lines"', self.text)
        self.assertIn('class="no-script-navigation"', self.text)
        self.assertNotIn("—", self.text)

    def test_css_layers_and_reduced_motion(self):
        css_files = list((ROOT / "assets/css").glob("*.css"))
        self.assertEqual(len(css_files), 6)
        for file in css_files:
            css = file.read_text()
            self.assertEqual(css.count("{"), css.count("}"), file.name)
            self.assertNotIn("transition:all", css)
            if file.name not in ("tokens.css", "eazily-unslop.css", "first-screen.css"):
                self.assertNotRegex(css, r"#[0-9a-fA-F]{3,8}\b")
        self.assertIn("prefers-reduced-motion", (ROOT / "assets/css/base.css").read_text())

    def test_reference_layer_loads_last_and_keeps_mobile_spans_explicit(self):
        styles = [attrs["href"] for tag, attrs in self.page.tags if tag == "link" and attrs.get("rel") == "stylesheet"]
        self.assertEqual(styles[-1], "assets/css/first-screen.css")
        self.assertLess(styles.index("assets/css/eazily-unslop.css"), len(styles) - 1)
        reference = (ROOT / styles[-1]).read_text(encoding="utf-8")
        self.assertIn(".section--categories .category-card:nth-last-child(-n+2)", reference)
        self.assertIn("grid-column: 1 / -1", reference)
        self.assertIn(".app-banner :focus-visible", (ROOT / "assets/css/eazily-unslop.css").read_text())

    def test_colourful_refresh_text_and_form_contrast(self):
        css = (ROOT / "assets/css/eazily-unslop.css").read_text()
        palette = dict(re.findall(r"(--ez-[a-z0-9-]+):\s*(#[0-9a-fA-F]{6})", css))
        surfaces = ("paper", "raised", "tint", "violet", "mint", "peach", "sky", "rose", "butter")
        for surface in surfaces:
            for ink in ("text", "text-2", "text-3", "accent", "accent-ink"):
                self.assertGreaterEqual(contrast(palette["--ez-" + ink], palette["--ez-" + surface]), 4.5, f"{ink} on {surface}")
        for ink, surface in (("green-ink", "mint"), ("orange-ink", "peach"), ("blue-ink", "sky"), ("pink-ink", "rose"), ("gold-ink", "butter")):
            self.assertGreaterEqual(contrast(palette["--ez-" + ink], palette["--ez-" + surface]), 4.5)
        for ink in ("raised", "panel-muted"):
            self.assertGreaterEqual(contrast(palette["--ez-" + ink], palette["--ez-panel"]), 4.5)
        self.assertGreaterEqual(contrast(palette["--ez-control"], palette["--ez-raised"]), 3)

    def test_colourful_feedback_remains_optional_motion(self):
        css = (ROOT / "assets/css/eazily-unslop.css").read_text()
        self.assertIn("(hover: hover) and (pointer: fine)", css)
        self.assertIn(".category-card:hover picture, .spotlight-card:hover picture { transform: none; }", css)
        self.assertNotIn("animation: infinite", css)

    def test_brand_and_body_contrast(self):
        surfaces = ["#ffffff", "#f8f6fa", "#f0e6f9", "#eaf6ef", "#fff0e6", "#fff7dc", "#fcebf3"]
        for surface in surfaces:
            self.assertGreaterEqual(contrast("#20152e", surface), 4.5)
            self.assertGreaterEqual(contrast("#62576d", surface), 4.5)
            self.assertGreaterEqual(contrast("#7517b8", surface), 4.5)
        self.assertGreaterEqual(contrast("#ffffff", "#7517b8"), 4.5)
        self.assertGreaterEqual(contrast("#efe0fa", "#7517b8"), 4.5)
        self.assertGreaterEqual(contrast("#8a7a95", "#ffffff"), 3)

    def test_reference_statistics_remain_hidden_and_unsourced_claims_absent(self):
        stats = next(attrs for _, attrs in self.page.tags if attrs.get("id") == "platform-stats")
        self.assertIn("hidden", stats)
        self.assertEqual(self.text.count("<!-- REAL DATA -->"), 4)
        for claim in ("50,000+", "10,000+", "25+", "4.8/5", "Verified Experts", "Safe &amp; Reliable", "Verified Professionals", "Quick &amp; Easy Booking", "India's All-in-One"):
            self.assertNotIn(claim, self.text)
        self.assertIn("Starting in Bhopal", self.text)
        self.assertIn("Quote before work starts", self.text)

    def test_reference_header_controls_have_real_destinations(self):
        header = (ROOT / "src/sections/site-header.html").read_text()
        self.assertNotIn('class="services-dropdown"', header)
        self.assertIn('href="#service-query" data-focus-search', header)
        self.assertIn("Customer app", header)
        self.assertIn("coming soon", header)
        self.assertIn("Get launch updates", header)
        self.assertNotIn("admin.eazily.online", header)
        self.assertNotIn("icon-bell", header)
        self.assertNotIn("Login / Sign Up", header)
        self.assertNotIn("Download App", header)

    def test_hero_polish_keeps_actions_without_artwork_badges(self):
        hero = (ROOT / "src/sections/hero-search.html").read_text()
        self.assertNotIn('class="hero__chips"', hero)
        self.assertIn('id="service-search"', hero)
        self.assertIn('id="service-query"', hero)
        self.assertIn('type="submit"', hero)
        self.assertIn("Starting in Bhopal", hero)
        self.assertIn("Quote before work starts", hero)
        css = (ROOT / "assets/css/first-screen.css").read_text()
        self.assertIn("mask-image: linear-gradient", css)
        self.assertIn("mask-image: none", css)

    def test_navigation_does_not_repeat_destinations(self):
        header = (ROOT / "src/sections/site-header.html").read_text()
        for label in ("Main navigation", "Mobile navigation"):
            navigation = re.search(r'<nav[^>]*aria-label="' + label + r'"[^>]*>(.*?)</nav>', header, re.S).group(1)
            destinations = re.findall(r'href="([^"]+)"', navigation)
            self.assertEqual(len(destinations), len(set(destinations)), label)
            for destination in ("#top", "#services", "#loans", "#transportation", "#consultation", "#influencers", "#professionals"):
                self.assertIn(destination, destinations)
        actions = header.split('<div class="site-header__actions">')[1].split('</div>')[0]
        self.assertEqual(actions.count('href="#app"'), 1)

    def test_reference_media_priority(self):
        images = [attrs for tag, attrs in self.page.tags if tag == "img"]
        priority = [attrs for attrs in images if attrs.get("fetchpriority") == "high"]
        self.assertEqual(len(priority), 1)
        self.assertIn("hero", priority[0]["src"])
        self.assertNotEqual(priority[0].get("loading"), "lazy")
        for attrs in images:
            if attrs not in priority:
                self.assertEqual(attrs.get("loading"), "lazy")

    def test_reference_gradient_and_card_contrast(self):
        css = (ROOT / "assets/css/first-screen.css").read_text()
        palette = dict(re.findall(r"(--mock-[a-z-]+):\s*(#[0-9a-fA-F]{6})", css))
        for name in ("purple", "purple-light", "purple-deep"):
            self.assertGreaterEqual(contrast(palette["--mock-white"], palette["--mock-" + name]), 4.5)
        for surface in ("lavender", "lavender-light", "mint", "peach", "yellow", "pink", "white"):
            self.assertGreaterEqual(contrast(palette["--mock-navy"], palette["--mock-" + surface]), 4.5)
            self.assertGreaterEqual(contrast(palette["--mock-secondary"], palette["--mock-" + surface]), 4.5)

if __name__ == "__main__":
    unittest.main(verbosity=2)
