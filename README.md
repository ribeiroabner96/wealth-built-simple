# Wealth Built Simple — Affiliate Site

Static affiliate website for the United States only, for now.
No build step, no server, no secrets, no tracking scripts, no external dependencies.
Hosting: Cloudflare Workers Static Assets (project `wealth-built-simple`).
Source: this GitHub repository.

## Structure

- `index.html` — home page
- `us/index.html` — United States store home
- `us/<category>/index.html` — one page per category
- `us/<category>/<product-slug>/index.html` — one page per product (added later)
- `about.html`, `contact.html`, `privacy-policy.html`, `affiliate-disclosure.html`, `terms-of-use.html`
- `css/style.css` — all styling
- `products.json` — list of products (empty `[]` for now)
- `wrangler.toml` — Cloudflare Workers Static Assets config

## Categories (US)

Home & Living, Kitchen, Furniture, Home Organization, Beauty, Fashion,
Electronics, Garden, Pet Supplies, Baby & Kids.

## How to add a product

1. Create the product page:
   `us/<category>/<product-slug>/index.html`
   - Use the same header, navigation, footer, and affiliate disclosure as the other pages.
   - Use the product's own illustrative image (never the Amazon photo).
   - Write the description in English, with the same product shown in the image.
   - Add a clear, prominent button with the exact text `Check Current Price on Amazon` linking to the US Amazon affiliate link.
   - Do not invent prices, features, or reviews. Do not put a price in the image.
2. Add one entry to `products.json` for that product:
   ```json
   {
     "slug": "example-product",
     "name": "Example Product",
     "category": "home-living",
     "country": "us",
     "url": "/us/home-living/example-product/",
     "amazon_url": "https://www.amazon.com/dp/EXAMPLE"
   }
   ```
3. Push the new files. Cloudflare publishes automatically from the repository.

## Rules

- **Never delete old product pages.** Old pages and old Pins can still generate sales.
  Only remove a page if the product is discontinued or its Amazon link is broken.
- **Never use the Amazon product photo.** Use a new illustrative image that keeps the product recognizable.
- **Never show a fixed price, discount, or stock level on a product page.** Prices, discounts, and stock change often on Amazon. Do not write a price, a discount percentage, or "in stock / out of stock" on the page or in the image.
- **Amazon button text (always the same):** `Check Current Price on Amazon` — a prominent button linking to the product on Amazon with the affiliate link. The reader checks the current price on Amazon at purchase time; that is the real price.
- Keep every page in English for the US store. Other countries/languages get their own folder later (for example `ca/`, `uk/`), reusing the same structure — do not rebuild the site.
- No passwords, tokens, or keys in this repository, ever.

## Expanding later

- New country: add a folder like `ca/` with the same `index.html` + category structure.
- New language: add translated pages under that country's folder.
- Custom domain: connect it in Cloudflare Pages/Workers settings; keep old URLs working or add redirects.
