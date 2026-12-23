# newrp

Hyperparameter marketing site

After building, open **dist/index.html** in a modern browser for a quick preview. Keep the files inside dist together. For direct links, browser history, and clipboard support, run `npm start` in this folder and open [the local preview](http://127.0.0.1:4173). The preview server needs Node.js and uses only built-in modules. Stop it with Ctrl+C.

## Editing and rebuilding

Run `npm ci` and then `npm run build` to regenerate dist from source. Use Node.js 22 or newer. To build and start the preview in one command, run `npm run dev`. Set PORT to change the local port.

| File | What to edit |
| --- | --- |
| src/main.jsx and src/router.jsx | Page selection, links and guide tools |
| src/Content.jsx and src/Rates.jsx | Text, navigation, events and sample pricing |
| src/Home.jsx and src/Layout.jsx | Homepage, setup prompt, product tabs, panels, header and footer |
| src/PixelField.jsx and src/Transition.jsx | Animated pixel field, footer and page transitions |
| src/GpuScene.js and src/PixelField.jsx | Homepage graphics card and pixel animations |
| src/Motion.jsx | Scroll triggers, smoothing and reduced motion support |
| src/guides and styles | Guide articles, typography and responsive layouts |
| public | Local graphics, fonts and downloadable text files |

## Scope

This is a local adaptation of the publicly delivered marketing frontend at [fluid.sh](https://fluid.sh/), including its public browser components, styling, artwork, fonts, and wording. The current versions of the marketing, guide, and Orb policy routes are listed in src/pages.json. Some local variable names remain shortened from the browser build. The underlying Fluid repository and backend are separate.

The animated scenes use Canvas, WebGL 2, GSAP, and Lenis. A static illustration is available when WebGL is unavailable. Browser motion preferences and the viewport affect which animations run.

The GPU reference rates are estimates. The preference banner remembers the local selection. Links in the marketing site point to its guides, Orb policy pages, and booking calendar. Demo requests use email.

Fluid branding and site materials belong to their respective owners. Dependency notices are in THIRD-PARTY.txt.
