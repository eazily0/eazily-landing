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

## Owner-supplied warm-paper refresh

The latest direction is `assets/css/eazily-unslop.css`, loaded after `home.css`.
It supersedes the earlier pastel card surfaces: paper and warm neutral backgrounds,
white cards, neutral icons, and violet primary actions and links. The hero and
supplied character artwork retain their colour. Heading weight stays 600 with
normal tracking, controls use 8px corners, and cards use 14px corners.

Compatibility adaptations: card overlays use the same white as their new surface;
the app signup panel is white with dark text and a violet primary action; inputs
retain a visible control border; mobile category spans reset to the single-column
grid; the static Bhopal dot is not an availability or online-state indicator.
Declared warm-surface text and input-border contrast is covered by regression tests.

## Latest direction: colourful and engaging

The owner subsequently requested more colour and engagement. The same final
stylesheet now uses service-specific violet, mint, peach, sky, butter, and rose
surfaces around the supplied imagery. Navigation and catalogue rows stay quiet;
the app-launch panel is deep violet with high-contrast white text.
The signup action inverts to a white button inside that dark panel.

Category arrows make the card action apparent. Selected filters use violet plus
an underline and aria-pressed. Service-group icons receive matching tinted fields.
On fine-pointer hover, category and spotlight artwork rises by 4px to acknowledge
the link; this is disabled for reduced motion. No automatic or looping effects
were added. The category grid has explicit single-, two-, and multi-column states.
Contrast tests read the actual colour tokens instead of checking stale literals.

## Current first-screen authority: supplied client mockup

The subsequent build brief explicitly fixes the first-screen layout, type, pill
controls, lavender wash, and pastel categories. `first-screen.css` loads last
and scopes that direction to the header, hero, category cards, and optional stats.
The lower sections retain the previous colourful system and their content.

The local pill reads Starting in Bhopal. Header height targets 60px and the
desktop hero targets 330px. Manrope headings use 800 in these reference sections.
The desktop category row has five equal tiles; intermediate widths reflow and
390px uses two columns. Pill shapes and gradients here are an explicit owner
instruction, not a generic anti-slop rule to override.

The four floating hero chips are static and use factual enquiry/service wording,
not unconfirmed verification or safety claims. The stats band is authored but
hidden, with four REAL DATA source comments. It must not be enabled without
approved numbers and metric definitions.

## Quality gates

### Follow-up polish

Latest owner correction supersedes the dropdown experiment: use flat navigation
with Home, Home services, Loans, Transportation, Consultation, Influencers, and
For Professionals. Each destination appears once in each responsive navigation.
There is no Services dropdown. Customer-app status belongs inside the single
launch-updates action, not a second link to the same section. Mobile includes
the same core destinations plus FAQ, launch updates, and contact.

Navigation refinement: use a quiet lavender current-page state, consistent
44px targets and one dominant launch-update action. Services opens a compact
two-column disclosure with an all-services overview, rather than a long list.
Native details semantics remain; Escape, outside click, destination selection,
and keyboard focus leaving the disclosure close it. Mobile navigation includes
Home and retains all existing destinations. Desktop sticky offset is 72px;
the mobile header stays 64px.

The screenshot-led hero refinement blends the supplied scene into the lavender
background with a horizontal mask instead of displaying a hard rectangular edge.
The portrait fills the right side, anchored top-right to retain the face and phone.
Duplicate floating badges are removed; the location pill and two-column enquiry
reassurance remain. Search has a restrained maximum width. On mobile the image
returns to its separate, unmasked panel. No generated imagery or new claims.

Whole-row catalogue links keep their full width at tablet and phone breakpoints;
the retired fixed-size arrow rules must not shrink them. Spotlight text and artwork
use separate grid columns. Mobile solution cards place artwork below the copy,
and the partner caption sits below, rather than over, its portrait. Retain the
purple/pastel palette and all existing enquiry destinations.

Signup initialization must not move focus or scroll visitors to the footer.
The form is explicitly revealed only after the approved HTTPS policy is configured;
that policy is also linked in the footer. Browser-based visual checks remain pending
when BrowserOS tools are not connected.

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
