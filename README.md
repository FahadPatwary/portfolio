# fahadpatwary.com

Six static pages and a 404 page, built with [Astro](https://astro.build). Hosted on Cloudflare.

## Work on it
    npm install
    npm run dev      # http://localhost:4321
    npm run build    # makes the finished site in ./out

## Publish (Cloudflare)
- Build command: `npm run build`
- Output folder: `out`

## Where things are
- `src/pages/`: one file for each page, with its words
- `src/links.ts`: the menu and every link used more than once
- `src/styles/global.css`: colours, type sizes, buttons, menu and footer
- `src/assets/`: drawings, icons, product screens, fonts and photo
- `public/`: the CV, icons, sharing picture, redirects (`_redirects`) and headers (`_headers`)
- `scripts/make-moving-drawing.mjs`: groups the main drawing into layers so it can move once on Home
