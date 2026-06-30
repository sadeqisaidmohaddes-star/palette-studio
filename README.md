# Palette Studio

**[Open Palette Studio](https://sadeqisaidmohaddes-star.github.io/palette-studio/)**

Generate a color palette, preview it on a live mockup, and **apply it to any real
website** with a one-click bookmarklet — then export it as code.

![next](https://img.shields.io/badge/Next.js-App%20Router-black) ![ts](https://img.shields.io/badge/TypeScript-strict-blue)

## What it does

1. **Generate.** Pick a seed/accent color and a harmony (analogous, complementary,
   triadic, tetradic, split, mono, shades). Lock swatches, shuffle the rest
   (<kbd>Space</kbd>), change the count.
2. **Preview.** A live mockup recolors instantly from the palette (light + dark),
   with full neutral and accent ramps generated for you.
3. **Apply to any website.** Drag the **🎨 Apply Palette** button to your bookmarks
   bar, then click it on *any* site. It recolors the real, fully-rendered page in
   your palette and keeps recoloring dynamically-added content. (No bookmarks bar?
   Copy the console snippet and paste it into DevTools.)
4. **Export.** CSS variables, semantica tokens, Tailwind, SCSS, JSON, or an SVG
   swatch sheet — copy or download.

## Why a bookmarklet (and not a proxy/iframe)?

Recoloring a *live* website reliably has to happen **inside the real browser on
the real page** — that's how Dark Reader works. Earlier proxy/iframe attempts
broke complex sites (CSS/assets/JS don't survive proxying). The bookmarklet runs
in the page's own context, so:

- ✅ It works on **every** site — including JS-heavy apps like YouTube — because
  the page is the real, already-rendered one.
- ✅ Nothing breaks: it only overrides colors (reads each element's *computed*
  color, re-applies it with the nearest palette hue, keeping lightness so the
  page stays readable).
- ✅ **Perfect for hosting.** The web app is pure client-side (no API routes, no
  server browser, no proxying user URLs) → cheap, secure, and scales infinitely.

🖼️ Images (logos, photos) keep their own colors — only CSS colors change.
Reload the page to undo (or run `__rcStop()` first to stop the observer).

## Run it

```bash
cd palette-studio
npm install
npm run dev      # http://localhost:3000
```

## Deploy (it's a static/SSR web app)

There are **no server routes** — it's safe and trivial to host.

- **Vercel:** `vercel` (or push to GitHub and import). Zero config.
- **Any static host** (Netlify, GitHub Pages, S3): add `output: "export"` to
  `next.config.mjs` and `next build` to emit a fully static `out/`.

## Project layout

```
app/
  page.tsx       generate → preview → bookmarklet → export
  layout.tsx, globals.css, icon.svg
lib/
  color.ts       hex/rgb/hsl, WCAG contrast, harmony, semantica ramps
  export.ts      CSS vars / semantica / Tailwind / SCSS / JSON / SVG
  bookmarklet.ts the recolor engine packaged for any page
```
