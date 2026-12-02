# Anti-slop and Unslop follow-up

Sources reviewed: [anti-slop](https://github.com/miqdadbadjuber/anti-slop)
and [unslop](https://github.com/heydamir/unslop). This applies relevant guidance
to the established Eazily direction; no skill installer, global configuration,
or agent instruction file was changed.

## Changes

- R-03 / R-39: 44px minimum touch height on popular-search links, FAQ summaries,
  and footer navigation. Compact service enquiry links retain a 44px minimum width.
- R-03: the mobile menu now has a visible Menu label, not just two unexplained bars.
  The app-update CTA shortens at narrow widths to leave room for navigation.
- R-05: replaced the artificial three-step journey with two real website actions.
  App launch signup remains in its own section instead of masquerading as a
  completed-service step.
- R-08: removed repeated arrows from header, partner, and signup buttons.
  Compact icon-only enquiry controls keep their arrow and accessible name.
- R-39: selected filters have an underline as well as colour and aria-pressed.
  Press feedback and pointer affordances are declared in the base layer.
- R-02: document titles use a colon rather than an em dash.

## Purpose checks

- Violet and pastel categories: explicitly supplied brand/reference direction,
  not a replacement theme. Category tint groups service families.
- People imagery: user-supplied campaign material tied to each service, not
  invented employee identities, testimonials, or customer proof.
- Manrope: retains the established Eazily face and supports readable compact labels.
- Search shadow: separates the actionable white form from the photographic hero.
- Section variation: catalogue rows support scanning; supporting service panels
  describe different enquiry types; the FAQ explains launch and coverage limits.

## Delivery evidence

PASS: source build, fragment/asset integrity, contrast token checks, search rules,
controller behavior tests, and honest missing-configuration signup state.

NOT VERIFIED: real-browser console, visual layout across breakpoints,
keyboard-only traversal in a browser, deployed email delivery and backend permissions.
DOM-fixture tests do not count as browser click-through evidence.

RELEASE BLOCKER: obtain and publish an owner-approved privacy notice for collecting
launch emails. Do not invent retention terms, legal identity, or policy text.
No full anti-slop delivery pass is claimed until browser and privacy checks are complete.

Unslop attribution: Damir Sokolovsky, [@heydamir](https://x.com/heydamir),
CC BY 4.0. Anti-slop is MIT-licensed; guidance was reviewed, not vendored.
