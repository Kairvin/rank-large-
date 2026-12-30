# Rank Large Website (Local Build)

Zero-dependency static agency site for **Rank Large** (Websites & Web Apps, Business Automations, SEO).

## What's Inside

- `index.html` — Semantic HTML5 document, metadata defaults, JSON-LD service schema, header/nav, hero, scroll sequence, selected examples, services, interactive restaurant booking simulation, process, FAQ, Cal.com booking section, footer, and project detail `<dialog>`.
- `styles.css` — Light minimalist editorial design system paired with the dark immersive scroll stage, subtle pixel-matrix details, responsive layouts, `:focus-visible` outlines, and `prefers-reduced-motion` static equivalents.
- `main.js` — Smooth reversible scroll choreography (Beat 01 strip expansion → Beat 02 Off/Mode montage → Beat 03 Psychoactive curved spatial carousel → Beat 04 focus zoom), keyboard-accessible carousel, native dialog loader, interactive layout switcher, sample automation trace, SEO checklist replay, simulated booking flow, pixelated calendar perimeter generator, and conditional Cal.com embed loader.
- `config.js` — Single configuration file for connecting your verified Cal.com link.
- `rank-large-logo.png` — Original supplied white wordmark (untouched proportions and transparency, placed on dark surfaces for contrast).
- `assets/` — Optimized `16:10` JPEG screenshots (`1280w` and `760w`) captured from your two personal example sites.

## Running Locally

No package installs or build step required. From this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Connecting Cal.com (Required for Live Bookings)

1. Confirm the exact public Cal.com event slug you want visitors to book (for example: `rank-large/intro-call` or `your-handle/30min`).
2. Open `config.js` and fill in `calLink`:
   ```js
   window.RANK_LARGE_CONFIG = {
     calLink: "your-handle/30min",
     calBaseUrl: "https://cal.com",
     contactEmail: "hello@your-domain.com",
     siteUrl: "https://your-domain.com",
   };
   ```
3. Reload the site. When `calLink` is a valid path, the site replaces the honest setup-pending notice with a scrollable, titled Cal.com `<iframe>` (`https://cal.com/<calLink>?embed=true&layout=month_view`) plus a direct "Open scheduler in a new tab" fallback link.
4. Before publishing, also confirm:
   - Your Cal.com account allows embedding on your final domain (Cal.com embed settings / CSP headers).
   - Your real email/domain replaces the relative `./assets/rouge-desktop.jpg` Open Graph image and adds `<meta property="og:url">` + `<link rel="canonical">` in `index.html`.

## Notes on Proof & Placeholders

- **ROUGE Restaurant Template** (`https://luxury-restaurant-template-peach.vercel.app`) is labeled as a personal template example, not client work. Its reservation page is currently a static mockup UI.
- **Athlete Portfolio Concept** (`https://virat-kohli-portfolio-two.vercel.app`) is labeled as an unofficial personal concept (uses the clean `/career` ledger screenshot to avoid sponsor/crest prominence) and is not affiliated with or endorsed by Virat Kohli.
- **Booking → Confirmation Demo** (`#demo`) runs strictly in browser memory. Nothing is saved, emailed, or texted.
- **SEO & Automation Service Visuals** are illustrative concept visuals, not client metrics or live audits.
- **Client Case Studies Slot** — Replace the personal/template examples and the "Reserved slot" card once approved client engagements launch.
- **Social Share Image (`og:image`)** — Currently points to `./assets/rouge-desktop.jpg`; swap for a dedicated `1200×630` Rank Large OG card hosted at your live HTTPS domain before launch.
