# Refined Google AI Studio Prompt — Leorun

> Build **Leorun**, an elegant and high-productivity e-commerce storefront dedicated to selling **Argentina**, **FC Barcelona**, and **Inter Miami** match jerseys and performance football boots.
>
> **Brand & Visual Direction**
> - Aesthetic: Refined minimalist athletic boutique — airy cool-chalk canvas (`#F7F7F5`), pure white surfaces (`#FFFFFF`), uniform studio backdrop (`#EFEFED`), deep obsidian ink (`#111315`), hairline borders (`#E4E4E0`), and disciplined club-color accents used only for active swatches and kit visuals (Albiceleste Sky `#4A90D9`, Blaugrana Garnet `#7D1D3C`, Miami Rose `#D86290`).
> - Typography: Pair `Cormorant Garamond` (editorial serif for the Leorun wordmark, hero headline, and section headings) with `DM Sans` (clean geometric sans for navigation, filters, specifications, pricing, and checkout). Enforce tabular numerals (`tabular-nums`) for all prices, sizes, quantities, and totals.
> - Layout Discipline: Single-row three-zone header (`Leorun` · `Catalog`, `Jerseys`, `Boots`, `Customizer`, `Craft` · `Bag (count)`), zero pill-badge clutter on static metadata, single-level card depth, and generous whitespace.
>
> **Core User Workflows**
> 1. **Editorial Hero**: Full-width split showcase highlighting the three club collections and performance boots, quick collection links (`Argentina · Barcelona · Inter Miami`), and one primary `Shop Catalog` action.
> 2. **Productive Catalog**: Inline club filter tabs (`All Clubs`, `Argentina`, `Barcelona`, `Inter Miami`), category control (`All`, `Jerseys`, `Boots`), sort menu (`Featured`, `Price: Low–High`, `Price: High–Low`), and instant search over a uniform 3-column `4:3` product grid.
> 3. **Product Detail View**: Modal with product photography, fit and soleplate specifications, size selector (`S–XXL` jerseys, `EU 39–45` boots), optional custom name/number printing, quantity control, and `Add to Bag`.
> 4. **Interactive Kit Customizer**: Live configurator where shoppers switch clubs, toggle `Home / Away / Third` editions, enter custom name and jersey number, preview the rendered jersey back in real time, choose size, and add the customized kit to the bag in one click.
> 5. **Persistent Bag & Checkout**: `localStorage`-backed slide-over shopping bag with quantity steppers, item removal, free shipping threshold bar (`$180+`), promo code input (`LEORUN10` for 10% off), full shipping and payment checkout (`Card` or `Cash on Delivery`), and order confirmation receipts with saved order history.
>
> **GitHub & Production Hosting Configuration**
> - Build with React, TypeScript, Vite, and Tailwind CSS v4.
> - Set `base: './'` in `vite.config.ts` and import local images as ES modules so every asset resolves reliably on GitHub Pages repository subpaths.
> - Include `.github/workflows/deploy.yml` for automated GitHub Pages deployment on pushes to `main`, plus a concise `README.md` with local development and deployment instructions.
