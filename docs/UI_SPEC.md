# UI spec

**Status:** Wilgen keeps the current UI (decided 2026-12-23). A new look was previewed and rejected: a plain type-led page with Archivo headlines, an edge-to-edge portrait and system diagrams. Do not bring it back.

## Rule
- The current look is the approved design. Fix bugs, accessibility and missing states only.
- Any visual change is shown to Wilgen first and built only after he says yes.

## Current look
- **Fonts:** Space Grotesk for headlines, Manrope for text.
- **Colors:** the tokens at the top of `src/styles/site.css` (light and dark). Use the tokens, not new hex values.
- **Styles:** `src/styles/site.css` and `tailwind.config.js`.
- **Keep:** the WILGEN.DEV logo, both portraits, the ambient background, cards, light and dark mode.
- **Homepage order:** Home, Skills, Projects, Contact.
- **Skills:** two rows of gray logos under the hero, with space between them and no lines. Only the 13 logos Wilgen chose. The rows drift in opposite directions, 40 seconds a loop, and their edges line up with the heading above. No play/pause button (removed by Wilgen, 2026-12-24). They stand still when reduced motion is on. Logos live in `public/stack-logos.svg`, names in `src/data/skills.js`.
- **Project coverflow:** all projects in one row of covers (asked for by Wilgen, 2026-12-24). The center cover faces forward and the side covers turn 58 degrees toward it. The first project in `src/data/projects.js` opens in the middle, and the next ones sit beside it. Move with a finger swipe, a cursor drag, a two-finger side swipe on a trackpad, the buttons, arrow keys, or a click on a side cover. A short swipe moves one project. Up and down scrolling must keep working over the covers. No autoplay. Its edges line up with the heading above. No glide when reduced motion is on.
- **Icons:** Lucide.

## Quality rules
- WCAG 2.2 AA in both themes: text at least 4.5:1, controls at least 3:1.
- One `h1` per page, a skip link, visible focus, useful alt text.
- Touch targets are at least 44 by 44 px.
- Respect reduced motion.
- Check at 375, 768, 1024 and 1440 px, in light and dark.
- Images are WebP with width and height set.
