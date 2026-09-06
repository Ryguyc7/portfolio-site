# Ryan — Developer & Designer

A colorful, responsive portfolio built with plain HTML, CSS, and JavaScript. Includes eight project previews, mobile navigation, scroll reveals, floating hero previews, and a motion preference control. The contact form uses the existing Formspree endpoint.

## Local preview

Run `python -m http.server 5173 --bind 127.0.0.1` from this folder, then visit `http://127.0.0.1:5173`.

## Build

Run `node scripts/build.mjs` (Node.js 22+). The dependency-free build validates internal anchors and copies only the public page, styles, script, and referenced project images to `dist/`.

The root files remain compatible with GitHub Pages. `.openai/hosting.json` configures the separate Sites preview.

## Design references

- [Godly](https://godly.website/): portfolio and editorial design inspiration.
- [21st.dev animated heroes](https://21st.dev/community/components/s/animated-hero): motion and hero composition inspiration.
- [21st.dev cards](https://21st.dev/community/components/s/card): interactive project presentation inspiration.

The implementation is original, using the portfolio’s existing project images and links; no component framework is required.
