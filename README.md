# Featured Product Section

A responsive fashion e-commerce "Featured Product" section built with plain
HTML, CSS and vanilla JavaScript — no frameworks or libraries.

## How to run / preview

No build step is needed. Either:

- Open `index.html` directly in a browser, or
- Serve the folder locally, e.g. `npx serve .` or `python3 -m http.server`,
  then visit the printed local URL.

For the live preview, this folder can be deployed as-is to Netlify, Vercel
or GitHub Pages (static hosting, no configuration needed).

## What it does

- **Colour selector** — swatches and thumbnails swap the main product image,
  the colour label and the size stock together.
- **Size selector with real stock** — each colour has its own hardcoded stock
  per size. Out-of-stock sizes are disabled and crossed out; switching colour
  re-renders which sizes are available, and clears a previously selected size
  if it is sold out in the new colour.
- **Add to Cart** — updates the visible bag counter in the sticky header
  (real UI state, with a confirmation message). Quantity can be adjusted
  before adding. Adding without a size prompts the user to pick one.
- **"You may also like"** — four product cards in a grid on desktop that
  becomes a horizontally scrollable, snap-scrolling row on mobile. Each card's
  Add to Cart button updates the same header counter.
- **Size guide** — opens in a native `<dialog>`.

## Decisions

- One hardcoded `VARIANTS` data set in `script.js` drives image, colour and
  stock, mirroring how variant data would arrive from Shopify — so the same
  structure maps cleanly onto a Liquid section later.
- Semantic HTML (`header`, `main`, `section`, `figure`, `article`, `footer`)
  and accessible controls: `aria-pressed` on selectors, `aria-live` for the
  cart count and stock notes, visible focus states, and disabled states for
  sold-out sizes.
- Responsive with two breakpoints: tablet (recommendations go 2-up) and
  mobile (product stacks, recommendations scroll sideways, buy row stacks).
- Product images are free-to-use Unsplash photos, preloaded on colour change
  so the swap never flashes a broken frame.

## What I would improve with more time

- A slide-out cart drawer listing added items with remove/quantity controls.
- Keyboard arrow-key navigation between colour swatches.
- Convert the section to a Shopify Liquid section with schema settings for
  the product, colours and recommendation list.
- Image zoom on hover and a swipeable gallery on mobile.
