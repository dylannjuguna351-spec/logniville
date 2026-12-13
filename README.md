# Logniville public website

Modern static product site, a screenshot-based operator guide, SEO metadata and review-ready legal drafts. No analytics, third-party fonts or tracking scripts.

## Build and test
Use Node 24: `npm run build` then `npm test`. Run `npm run test:deploy` to check GitHub Pages, Vercel and custom-domain builds. Set `SITE_URL=https://logniville.com/` only after that domain has been configured for hosting.

Vercel uses `vercel.json` to serve the generated `dist/` directory. Asset paths start at `/` there. Its production hostname is detected from `VERCEL_PROJECT_PRODUCTION_URL`, falling back to `VERCEL_URL`. `SITE_URL` overrides either value for a confirmed canonical domain. Outside Vercel, the default remains the GitHub Pages URL and `/logniville/` asset prefix.

## Publication
The `docs/` directory is the published build, including downloads. Rebuild `dist/`, copy its contents to `docs/`, and push. GitHub Pages serves main:/docs. Preserve `.nojekyll`.

## Content responsibilities
Policy pages are explicitly drafts and excluded from indexing. Confirm legal entity/contact details, deployment/data practices and legal review before activating them as contracts. No ODPC registration, telecom licence or certification is claimed. Screenshots are from the genuine application with seeded training observations. No customer records or credentials are included.

To move to the apex domain, configure DNS/hosting, change SITE_URL, rebuild, verify redirects/canonicals and submit the sitemap in the domain owner's Search Console. A sitemap supports discovery; it does not guarantee indexing.

Copyright 2026 Logniville. All rights reserved.
