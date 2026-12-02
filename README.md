# SALT Electrical — website

Single-page static site: plain HTML, Tailwind CSS v3 (compiled and committed) and a little vanilla JS. No frameworks, no runtime CDNs.

```
index.html              the page; sections separated by big comment banners
thanks.html             shown after the quote form is sent (the lamp is lit)
404.html                not-found page
assets/css/styles.css   compiled Tailwind (rebuild with npm run build)
assets/js/main.js       menu, header, hero entrance, circuit explorer, rocker switch, steps, progress rail, form
assets/fonts/           Chivo + Chivo Mono (variable woff2) and their OFL licences
images/brand/           logo and fuse mark, redrawn as SVG
images/                 favicons, og-image.jpg (1200×630), site.webmanifest
src/input.css           Tailwind source: @font-face, components, keyframes, reduced-motion rules
tailwind.config.js      brand colours by role (with where each came from) and fonts
sitemap.xml, robots.txt
_shots/                 desktop + mobile screenshots for the team (not published)
_fb-pack/               the Facebook source pack (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| ink | `#171512` | Text, the hero panel, services and footer grounds. From the logo's black slanted panel |
| surface | `#fef5ec` | Page ground. From the logo and banner background |
| surface-deep / paper | `#f6e8d6` / `#fffaf4` | Contact section ground / form panel |
| action | `#fc9606` | Call / Quote buttons, links, live current in the drawings. From the orange "ELECTRICAL" bar |
| steel | `#949492` | Secondary line-art and footer labels. From the grey fuse caps |
| fuse | `#fbecd2` | Fuse body, sticker. From the 5A fuse in the logo |

Fonts: **Chivo** (900 italic for display, regular for body) and **Chivo Mono** for the drawing labels. Self-hosted, OFL.
The logo was redrawn as a clean SVG (same lettering, layout and colours as the Facebook logo).

## The idea

The hero is a plain headline next to a photo cut to the logo's slanted panel shape, with the orange bar from the logo across its foot. The 5A fuse from the logo leads into a circuit: services are a wiring drawing where you close a switch to see each job, and the quote form closes the last switch and lights the lamp.

## Editing

- **Text:** edit `index.html`.
- **Colours / fonts:** `tailwind.config.js`, then `npm install && npm run build`.
- **Services explorer:** each service has a branch in the circuit SVG (`<g class="branch" data-tab="…">` in the services section) and a matching panel (`<div data-svc="…">`). To add one, copy a branch (move its `y` values down 100 and grow the SVG `viewBox` height) and copy a panel with the same key. Add the service to the form's `<select>` too.
- **Placeholder photos (swap before going live):** the pack had no job photos, so `images/work/` holds stock placeholders:
  - `electrician-meter`, `commercial`: Unsplash (photo-1621905251189 and photo-1621905252507), Unsplash licence
  - `consumer-unit`: Unsplash (photo-1544724569), Unsplash licence
  - `new-lights`: Wikimedia Commons, "Shane Henning, electrician, installing new LED bulbs" (NPS / Jacob W. Frank), public domain
  - `sockets`: Wikimedia Commons, "Electrician installing socket 20160817" by Santeri Viinamäki, CC BY-SA 4.0 (needs a credit if it stays; better replaced)
  Replace each with the client's own photo at the same file names (1600px `name.webp` + 800px `name-sm.webp`).
- **Adding work photos:** there's no gallery yet. When the client sends some, export each as `images/work/name.webp` (~1600px) and `name-sm.webp` (~800px) and we'll add a gallery section between "How a job runs" and "Get a quote".
- **December band:** time-limited. Swap the copy in the `#december` section (or delete the section and the sticker in the hero) after Christmas.

## Going live — checklist

- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap, `_next`
- [ ] Switch the form from the team's email to the client's (`saltelectrical@outlook.com`?) and activate FormSubmit
- [ ] Confirm phone/email; get the client to sign off the services wording
- [ ] Assumptions to check: the "what's included" lists under each service are written from the client's December post ("a new light, extra sockets or another job around the house") and the "domestic and commercial" bio, not from a full service list. Ask what else they do (rewires, fault finding, testing, EV chargers, outdoor lighting…) and whether they hold any accreditations or insurance worth stating. Ask who answers each of the two phone numbers (the buttons could say "Call <name>")
- [ ] Ask for photos of real jobs, the team and the van, so a gallery can go in
- [ ] Left out of the pack: the image-only placeholder "S" tile; the December post is used but is time-limited
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
