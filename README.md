# GEX FLOW — Landing Site

A fast, dependency-free landing page for a dealer-gamma / pre-market trading service.
Pure HTML + CSS + JS, so it hosts **100% free** on GitHub Pages, Netlify, Cloudflare Pages, or Vercel.

## Files

| File | Purpose |
|------|---------|
| `index.html` | All page content & sections |
| `styles.css` | Dark / metallic / glassmorphism theme |
| `script.js` | Mobile nav, footer year, scroll reveal, Discord link |
| `logo.svg` | Particle-sphere logo (generated) |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |

## Sections

- **Hero** — "Trade where dealers are forced to hedge."
- **Pricing** — Initiate (Free), Edge ($49/mo), Mentorship ($100/mo or $300 permanent)
- **GEX Levels** — Pine Script indicator + Chrome extension (call wall, put wall, HVL strike, gamma flip)
- **Features** — GEX & dealer levels, expected move bands, VWAP regime, AI news bias, quant bot greeks + flows, weekly playbook
- **Discord CTA** + **Footer**

## Customize

1. **Brand name** — replace `GEX FLOW` in `index.html` (nav + footer) and the `<title>`.
2. **Discord invite** — in `script.js`, set:
   ```js
   const DISCORD_INVITE = "https://discord.gg/your-invite";
   ```
   and update the in-page `href="#discord"` button targets / `#discordBtn`.
3. **Prices** — edit the `.price` blocks in `index.html`. (The "Edge" $49/mo is a starting suggestion — change freely.)
4. **Payments** — point the plan buttons at a free-to-start checkout (Stripe Payment Links, Gumroad, or a Discord paid-role bot).
5. **Logo** — `logo.svg` is generated from a seeded Python script; swap the file to rebrand.

## Deploy free on GitHub Pages

1. Push this repo to GitHub (a PR/branch is already created for you).
2. Merge to `main`.
3. Repo **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main** / **/ (root)** → **Save**
4. Your site goes live at `https://<your-username>.github.io/<repo>/` in ~1 minute.

### Custom domain (optional, still free)
Add your domain under **Settings → Pages → Custom domain**, then create a `CNAME` DNS record pointing to `<your-username>.github.io`.

## Disclaimer
Content is for educational purposes only and is not financial advice.
