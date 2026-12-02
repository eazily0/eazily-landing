# Homepage UI review

## Starting issues

- The previous page used low-resolution screenshot crops instead of supplied artwork.
- Two overlapping stylesheets accumulated many one-off overrides.
- Heavy headings and pill-like navigation competed with the hero.
- Category and supporting sections repeated the same visual treatment.
- Browser verification had not been completed; it must not be reported as passing.

## Unslop direction

Practical local help, rooted in Bhopal. The scene and service characters provide
the personality; navigation, forms, and catalogue rows stay quiet and direct.
Violet is a supplied brand constraint, not a randomly chosen accent.

## Passes applied

1. Spacing: shared 4px-based spacing tokens, a single container, consistent section
   separation, 44px interaction targets, and explicit responsive compositions.
2. Colour: neutral supporting sections, one violet action colour, and a quieter
   reassurance strip. Pastel category colours stay because they come from the
   reference and identify service groups.
3. Icons: one line-sprite system, shared stroke, explicit names for icon-only links.
4. Copy: direct enquiry and availability language; no unsupported ratings,
   fabricated testimonials, fake store links, or loan approval promises.
5. Type: one self-hosted family. Major headings use weight 600 instead of 750–800.
   Small interface labels have no negative letter spacing or tracked capitals.
6. Layout: asymmetric supporting-service grid at desktop size, compact catalogue
   rows, and different compositions for steps, partner, support, FAQ, and signup.
7. Details: visible focus, selected filter states, real empty-state recovery,
   server-confirmed waitlist responses, and native FAQ controls.
8. Visuals: supplied PNGs, WebP derivatives, a dedicated phone-and-face mobile
   crop, descriptive filenames, reserved dimensions, and deferred below-fold loading.
9. Motion: no scroll reveals, floating effects, looping ornaments, or animations
   that hide content. Reduced motion removes transitions.

## Verification scope

Automated tests cover source assembly, IDs, anchors, assets, image markup,
colour contrast, search behavior, filter state, navigation, and waitlist recovery.
These are not substitutes for layout screenshots.

Remaining release checks: a real browser at 375, 768, 1024, and 1440 CSS pixels;
keyboard traversal; email client behavior; deployed CSP; and mailbox availability.
No live waitlist writes were made in tests.

Unslop by Damir Sokolovsky, [@heydamir](https://x.com/heydamir),
[CC BY 4.0 source](https://github.com/heydamir/unslop). Adapted to the user's
reference and supplied Eazily image pack.
