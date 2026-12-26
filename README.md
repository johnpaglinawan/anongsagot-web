# Anong Sagot? — Promotional Website

Static promotional landing page, Privacy Policy, and Terms of Service for **Anong Sagot?** (`com.anongsagot.app`), featuring real in-game screenshots captured directly from the Flutter app in both **Banig Light** and **Gabi Dark** themes.

## Structure

- `index.html` — Promotional landing page (Hero, Real Screenshot Gallery with Lightbox, 4 Pinoy Categories, Feature Bento Grid, Playable Mini-Bugtong Demo, Download CTA)
- `privacy.html` — Privacy Policy (App Store & Google Play ready, aligned with `docs/PRIVACY_POLICY.md`)
- `terms.html` — Terms of Service
- `styles.css` — Banig Light & Gabi Dark design system matching `lib/app/theme.dart`
- `script.js` — Live theme switcher (syncs hero phone screenshots), screenshot filters, lightbox, and interactive mini-riddle teaser
- `assets/app_icon.png` — App icon & favicon
- `assets/screenshots/` — 7 real in-game screenshots (`01_home_light.png` through `07_home_dark.png`)

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Before Publishing

1. **Store Links:** Replace the App Store and Google Play `href` attributes in `index.html` with your live store URLs once published.
2. **Contact & Studio Name:** Update `support@anongsagot.app` and `Anong Sagot Studio` in `index.html`, `privacy.html`, and `terms.html` if using a different domain or studio name.
3. **AdMob `app-ads.txt`:** Add an `app-ads.txt` file at the root of this folder with your AdMob publisher line (`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`).
4. **Deploy:** Zero build step required — deploy this folder directly to Cloudflare Pages, Vercel, Netlify, or GitHub Pages.
