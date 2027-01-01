# Leorun — Football Jerseys & Boots Storefront

An elegant, high-productivity e-commerce storefront for **Leorun**, specializing in **Argentina**, **FC Barcelona**, and **Inter Miami** match jerseys and performance football boots.

## Features

- **Curated Multi-Club Catalog**: Instant filtering across Argentina, Barcelona, and Inter Miami collections, category toggle (Jerseys / Boots), live search, and price sorting.
- **Contiguous Product Detail Modal**: Clean size selection (`S–XXL` for jerseys, `EU 39–45` for boots), technical specifications, optional custom back printing (`Name` + `Number`), and direct add-to-bag workflow.
- **Live Kit Customizer Studio**: Interactive club, edition (`Home`, `Away`, `Third`), size, and player name/number configurator with a live back-of-shirt preview.
- **Persistent Bag & Checkout**: Client-side `localStorage` cart, promo code support (`LEORUN10`), free-shipping progress tracker, Card or Cash on Delivery checkout form, and saved order receipt history.
- **GitHub Pages Ready**: Configured with relative asset base (`base: './'`) and an automated GitHub Actions deployment workflow.

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Build & Preview

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Push this repository to GitHub (branch `main`).
2. The workflow in `.github/workflows/deploy.yml` builds `dist/` and pushes it to the `gh-pages` branch automatically.
3. Open **Settings → Pages** in your GitHub repository.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`gh-pages`** and **`/ (root)`**, and click **Save**.

> See `PROMPT.md` for the refined Google AI Studio development prompt.
