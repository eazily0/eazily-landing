# Client mockup implementation

## Scope

The first screen now follows the supplied reference while retaining the static
`index.html`, `assets/css/*`, and `assets/js/main.js` architecture.
Source sections continue to assemble with `scripts/build-site.py`.
The approved PNG and WebP image pack is reused; no new paid generation was requested.

The original assurance strip was moved below the service catalogue, not deleted.
All lower page sections and service enquiry destinations remain. The duplicate
partner-area staff link was removed so staff access appears only in the footer.

## Controls wired

| Control | Behavior |
| --- | --- |
| Home | Scrolls to the top; filled purple active pill |
| Services | Native details dropdown with real category anchors |
| Services dropdown Escape | Closes and restores focus to the summary |
| Services outside click / destination | Closes the dropdown |
| Loans / Transportation / Consultation / Influencers / For Professionals | Existing section anchors |
| Header search | Reveals and focuses the real service search input |
| Bhopal location select | Native select, only Bhopal is offered |
| Search form | Existing tested service matching and category routing |
| Login / Sign Up | Scrolls to the app launch list; visible Coming soon label |
| Download App | Scrolls to the coming-soon launch list, not a fake store/download |
| Mobile Menu | Opens the full navigation; Escape restores toggle focus |
| No-JavaScript navigation | Ordinary fallback links; desktop Services remains native |
| Five category cards | Link to existing service sections |
| Launch signup | Server-confirmed form only when an approved HTTPS Privacy Policy URL is configured; otherwise a clear email contact state is shown |

## Signup privacy gating

Online email capture is disabled until an owner-approved HTTPS Privacy Policy URL is
published in `assets/config.js` (`waitlistPrivacyUrl`). Without it, the form stays
hidden and the signup section shows a clear email fallback. This prevents collecting
addresses without an approved privacy notice. The privacy note and Privacy Policy
link appear only once the URL is configured. This change was added in the approved
implementation pass and does not invent policy terms.

## Removed or corrected

- No notification bell, since no notifications backend exists.
- No customer authentication form or misleading app-store URL.
- No Pan-India assertion. The hero says Starting in Bhopal.
- No Verified Experts, Verified Professionals, or Safe & Reliable claims.
- The trust row uses Reviewed partner profiles, Send an enquiry,
  Quote before work starts, and Talk to the team.
- Staff login is confined to the footer.
- The no-script state shows email fallback, not an orphan privacy/signup note.

## Statistics awaiting approval

`#platform-stats` is hidden in the HTML. Its full capsule, icons, dividers, and
mobile 2x2 styling exist, but it contains no numerical figures.

| Data key | Status |
| --- | --- |
| happy-customers | `<!-- REAL DATA -->`, no customer count supplied |
| partner-profiles | `<!-- REAL DATA -->`, no count or verification evidence supplied |
| cities | `<!-- REAL DATA -->`, only Bhopal is currently stated |
| customer-rating | `<!-- REAL DATA -->`, no rating source supplied |

The second label is Partner Profiles rather than Verified Professionals.
Keep the whole band hidden until the owner supplies data and approves each claim.

## Verification

20 static integrity/contrast tests, 27 controller behavior checks, and 17 search
checks pass. These include dropdown Escape/destination/outside-click handling,
search focus, CSS load order, honest claims, image priority, hidden metrics, and
signup privacy gating.

Real-browser screenshots and interaction review at desktop and 390px remain
outstanding because a browser tool is not connected. This report does not claim
pixel-identical rendering or a browser click-through pass.
The existing owner-approved privacy notice requirement also remains open.
