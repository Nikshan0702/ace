# Ace Power Shutter website

Fast static website: plain HTML and CSS, no framework. `node build.mjs` writes the site to `dist/`.

## Run locally
    node build.mjs
    python3 -m http.server 3010 --directory dist

## Deploy on Vercel
`vercel.json` already sets the build command (`node build.mjs`) and output folder (`dist`).

Environment variables (all optional):
- `LEAD_OS_ENDPOINT`: `https://YOUR-LEAD-OS-ADDRESS/api/capture/FORM_KEY`. Quote forms then send every enquiry into Lead OS.
- `GA_ID`: Google Analytics 4 ID (`G-XXXXXXX`). Turns on tracking, including `phone_call_click` and `generate_lead` conversion events.
- `GSC_VERIFICATION`: Google Search Console verification code.
- `REVIEWS_URL`: link to the business's Google reviews.
- `SITE_URL`: final address, e.g. `https://www.acepowershutter.com.au`.
- `DEMO`: set to `false` only when the client approves. Until then pages are hidden from Google and "to confirm" markers are shown.

## Fill in before launch (top of build.mjs)
- `FACTS`: years in business, licence, warranty, insurance.
- `PRICES`: "from" price per service.
- `REVIEWS`: real Google reviews `[name, suburb, text]`.
- `SUBURBS`: suburbs they really service. Each gets its own page at `/areas/<suburb>/`, plus an `/areas/` index.
- Owner's story on the About page.

Empty facts, prices and reviews show as "To confirm" or "Sample" in the demo and are hidden on the live site.

## Photos
Service photos are free-licence placeholders from Unsplash. Replace them with real job photos by adding files to `src/images/` named after the key in `UNSPLASH` in `build.mjs`, for example `hero.jpg`, `about.jpg` or `roller-shutter-repairs.jpg`.
# ace
