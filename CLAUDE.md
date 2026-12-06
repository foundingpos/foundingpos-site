# Founding POS website: notes for Claude

- Netlify free plan: every production deploy (push to `main` that changes `site/`) costs 15 of 300 monthly credits. Batch changes: make several edits, then push once. Pushes that don't touch `site/` are skipped by the `ignore` rule in netlify.toml.
- Single static page: `site/index.html` (home view + `#pricing` view). No build step. Netlify publishes `site/` on every push to `main`.
- Logo: owner-supplied SVG (FOUNDING in a dashed square), inlined as the #fp-logo symbol and drawn from paths. Do not change its lettering, shape or font when restyling the site.
- Fonts: Libre Franklin everywhere (900 for headings, 400 for body). The Software/Hardware docs pages use Verdana for body text to keep the early-web feel. Colours: stone #e7e4df, ink #141210, brick #c8371e, white.
- Text not yet supplied by the owner stays lorem ipsum; images are plain placeholder boxes. Never put made-up claims, testimonials or case studies live.
- Pricing figures are PayAnywhere's published rates, marked as placeholders until the owner confirms theirs.
- Demo form posts to an Apps Script web app (SUBMIT_URL) that appends to the "Website Submissions" sheet. The form has a honeypot field (`website`) and a 3-second minimum; bots are dropped client-side.
- Address suggestions use Google Places API (New) via MAPS_KEY; the key is restricted to foundingpos.com, www.foundingpos.com and foundingpos.netlify.app.
- `<meta name="robots" content="noindex, nofollow">` stays until launch; remove it when real content is in.
