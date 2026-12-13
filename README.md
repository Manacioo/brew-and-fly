# Brew & Fly redesign
Run `npm run dev` in this folder, then open http://localhost:5173. No npm install is necessary. Node.js is required. `npm run build` copies the deployable site into dist. `npm run preview` serves that folder. Stop the dev server first.
React 16 browser bundles are included for offline operation. app.jsx is the editable source; app.js is the compiled runtime. To recompile after JSX edits with internet access: `npx --yes --package typescript tsc app.jsx --allowJs --jsx react --target es2018 --outDir compiled` then copy compiled/app.js to app.js. CSS edits work immediately after refresh.
Known limitations: original internal page copy was inaccessible; descriptions are replacement drafts, testimonials link to the original site, and local illustrations replace external photos. Contact prepares a mailto draft, not a server submission. Browser rendering was checked using injected HTML and route paths because Chromium navigation was blocked by the environment; HTTP deep-link fallback was separately checked using curl. No production hosting or email delivery was tested.

## Version 3: themes and Color Flow
Use the navigation theme button to switch themes. The preference is saved in localStorage when available. Color Flow appears after the homepage hero and at /color-flow/. All controls are local; no network dependencies. The React 16 runtime requires class components rather than hooks. The canvas pauses offscreen and when the tab is hidden. The supplied wave algorithm is retained with theme-specific backgrounds and speed zero stopping time progression.

Validation: JavaScript syntax and production copy build passed. Chromium rendered all 37 linked routes using injected local HTML/scripts, tested theme switching, pause/play, palette changes and mobile Color Flow width. Direct localhost browser navigation was blocked by the environment; persistent storage across reload was not browser-verified. Original content and live enquiry backend limitations remain.

V4: Color Flow studio replaced with fixed, decorative, pointer-reactive ambient canvas on all pages. Theme-aware colors, reduced-motion support and hidden-tab suspension. Old /color-flow/ URL displays home. No new dependencies.

V5: Coffee intro plays once per tab session, with skip and reduced-motion support. Uses a local SVG renderer tailored to the supplied JSON; not a general Lottie player.

V6: Intro automatically fades after all 420 frames (7 seconds); no skip button or scroll trigger. Scrolling is locked until fade completes. Reduced-motion and failure watchdog retained.

V7: Replaced intro with PlaneToCoffee (300 frames, 5 seconds); expanded local SVG renderer for nested groups and ellipses. Automatic fade retained.

V8: Intro plays on every Home navigation (including the brand and footer Home links) and Home reload; other pages do not play it. Reduced-motion preference is respected.
