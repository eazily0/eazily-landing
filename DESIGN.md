# Eazily homepage design

## Direction

- Product: help Bhopal customers find the right everyday service and next step.
- Character: approachable, practical, confident.
- World: local service professionals and the Bhopal lakeside.
- Moments: the supplied lakeside hero; people and concrete service objects in
  category and service sections.
- Signature: the supplied lakeside scene and service-specific character artwork
  make the page recognisably Eazily. Arrows identify compact catalogue enquiry
  controls and category navigation; labelled buttons do not need repeated arrows.

The supplied reference is visual authority for violet branding, character-led
cards, and broad service discovery. Do not replace it with a generic SaaS theme.

## System and architecture

`assets/css/tokens.css` declares colours, font, spacing, radii, layout widths,
and motion. `base.css` owns semantics, global reset, page containers, and
accessible focus. `components.css` owns reusable controls, navigation, cards,
forms, FAQs, and footer. `home.css` owns page-specific section compositions.

Manrope is self-hosted with its licence. Neutral copy uses ink and muted ink;
violet is reserved for the brand and action. Category surfaces are lavender,
mint, peach, butter, and rose, consistent across discovery and detail sections.
No gradient text, invented proof, looping motion, or decorative glass surfaces.

Source HTML lives in `src/sections/`. Class names follow block/element/modifier
conventions, such as `solution-card__copy` and `button--primary`.
Native `<details>` controls FAQ disclosure. Static email links work without scripts.

Energy 2: the supplied hero and category imagery carry the colour.
Rhythm 2: predictable navigation and catalogue, with distinct partner, support,
FAQ, and app compositions. Motion 1: interaction feedback only, no scroll choreography.
The two-step process reflects actual website behavior: choose a service, then
email the team to confirm availability and pricing.

## Quality gates

- One H1; every section references a real heading.
- All supplied illustrations use real image files and retain their PNG originals.
- Image dimensions reserve layout space; below-fold images load lazily.
- WebP is preferred, PNG is the fallback, and mobile receives a portrait hero crop.
- Body ink, muted ink, and violet pass 4.5:1 against every declared light surface;
  white and muted-white pass 4.5:1 on violet.
- Control boundary ink passes 3:1 on white. Focus rings are explicit.
- Web controls target at least 44 CSS pixels; do not disable zoom.
- Search/filter state is announced and exposed with aria-pressed.
- Dynamic text uses textContent, not untrusted HTML.
- Reduced motion is respected. Content is not hidden behind entrance animations.
- The waitlist does not send an email through the URL with JavaScript disabled.

Automated checks cover HTML, assets, contrast, search and controller behavior.
Real-browser layout, keyboard, and screen-reader verification remain a separate
release gate at 375, 768, 1024, and 1440 CSS pixels.

## Design guidance and attribution

Reference-led decisions draw on the design-system, product-copy-style, icon-library,
and SVG Builder skills, and the Hallmark / Impeccable guidance reviewed in this session.
Hallmark and Impeccable were not found as installed skills in the searched folders;
do not claim their CLI audits ran.

Unslop guidance by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)),
[unslop](https://github.com/heydamir/unslop), CC BY 4.0. Adapted for the explicitly
requested Eazily palette and supplied visual assets. No endorsement is implied.
