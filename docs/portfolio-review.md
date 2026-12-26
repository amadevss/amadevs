# Portfolio UI review

The landing and its public shared header/teacher layout are updated. Agenda, purchasing, authentication, course and dashboard routes, API handlers, database and storage configuration are unchanged. The old external thumbnail generator at render time is no longer used by project cards.

## Thumbnail provenance

Reviewed, signed-out public top-of-page captures on December 24, 2026 (Tijuana): eLigue, Fistor Sport, Nelson Bar, Herramientas IA Lab. The AutoCAD plan is the authored example in the public `amadevss/mcpautocad` repository (`docs/img/ejemplo-plano.png`); it is labeled project art, not a live application screenshot. WebP thumbnails are local, modest in size and have an error fallback. Remaining cards used consistent project covers when PR #16 was created; the follow-up populates the gallery. See [portfolio-thumbnails.md](portfolio-thumbnails.md) for per-card provenance. No logged-in session, private client data or photos of minors are included. Connectados and Mensajería Pro targets are retained in data but not clickable until verified from a reliable connection; the first could not be loaded, the latter gave a 200 header but timed out on body.

## Regression checks

1. Start `npm run dev` and open `/` in a phone and desktop browser. Try widths 320, 375, 390, 430, 768, 1024, 1280, 1440. In the browser console, `document.documentElement.scrollWidth === innerWidth` and `document.body.scrollWidth === innerWidth` should both be true. Before changes the 320 px viewport had a 354 px document; the compact header and hero decorations solve the observed causes rather than just clipping the page.
2. Open and close the mobile navigation. Check each destination exists; exercise the theme toggle and the Agenda CTA without creating a booking.
3. At `#proyectos`, try each filter (Todos, Productos propios, Código abierto, Proyectos web); ensure selection and count update. Scroll to the first project and verify its local image loads. With one image deliberately blocked, confirm the project-specific cover replaces it.
4. Check at 320 px that contact text, email and footer fit. Verify that project links open in a new tab with their target and label matching. Check /profe for the shared responsive header/hero behavior.

Build and lint should be run in a normal development environment with access to the existing Google Fonts setup. No migration is needed.
