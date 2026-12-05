# Founding POS website

Live at https://foundingpos.com (hosted on Netlify, deploys automatically from `main`).

- `site/` is what gets published. `site/index.html` holds the homepage and the Pricing view (`#pricing`).
- `scripts/apps-script.gs` is the Google Apps Script behind the demo form. It lives in the
  "Website Submissions" Google Sheet (Extensions → Apps Script); this copy is for reference and is not published.
- `netlify.toml` tells Netlify to publish the `site/` folder.
