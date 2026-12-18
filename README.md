# ALTMANMUSKFLIPPENING

**Two tech titans. Two relationship metrics. One extremely unserious index.**

A small, source-backed comparison of the longest publicly documented relationships and marriages associated with Elon Musk and Sam Altman.

## Metrics

1. **Longest relationship** — publicly reported dating/partnership duration, including the period before marriage when applicable.
2. **Longest marriage** — duration of the longest publicly documented marriage. A remarriage is treated as a separate marriage unless a source explicitly establishes continuity.

## Current snapshot

Reference date: **18 December 2026**.

| Metric | Elon Musk | Sam Altman |
|---|---:|---:|
| Longest relationship | Justine Wilson: approx. 12–13 years | Nick Sivo: approx. 9 years |
| Longest marriage | Justine Wilson: 8 years (2000–2008) | Oliver Mulherin: approx. 3 years (married in 2023) |

These are estimates, not precision measurements. Musk and Justine Wilson reportedly resumed dating in the mid-1990s; the exact start date is not established here. Sam Altman and Nick Sivo were reported to have dated for nine years. Altman and Oliver Mulherin met in 2015, but that is **not** treated as their relationship start date. Their wedding took place in 2023; the public announcement followed in January 2024. We do not manufacture a day-level counter from an imprecise date.

## Methodology and caveats

- Public reporting only. Private or unverified relationships are not inferred.
- “Met”, “started dating”, “married”, and “separated” are different events.
- Approximate dates stay approximate. The site intentionally avoids fake precision and countdowns based on invented start dates.
- Marriage duration is measured from the reported wedding period to the reported end date, where applicable.
- This is a playful historical comparison, not a judgment about the quality or success of anyone's relationships.
- Not affiliated with Elon Musk, Sam Altman, OpenAI, or any related company.

## Sources

- [Forbes: Elon Musk's first marriage and relationship with Justine Wilson](https://www.forbes.com/sites/kerryadolan/2025/04/18/what-elon-musks-first-wife-isnt-even-close-to-being-a-billionaire/) — reports that they resumed dating in the mid-1990s and that the marriage lasted 2000–2008.
- [Queen's Alumni Review (PDF): Musk and Wilson together 2000–2008](https://www.queensu.ca/alumnireview/sites/alumnireview/files/2022-01/2013-1-QAR.pdf#page=30).
- [EBSCO: Elon Musk biography](https://www.ebsco.com/research-starters/biography/elon-musk/) — overview of the Musk marriages, including Talulah Riley.
- [Biography.com: Sam Altman](https://www.biography.com/business-leaders/a65810455/sam-altman) — reports that Altman and Mulherin met in 2015 and married in 2024 (the public wedding announcement was in January 2024).
- [Business Insider: Sam Altman loves being married](https://www.businessinsider.com/sam-altman-shares-details-of-his-marriage-2024-3) — Altman said the wedding had occurred a couple of months before the January 2024 news.
- [Sam Altman biography (Wikipedia)](https://en.wikipedia.org/wiki/Sam_Altman) — reports the nine-year relationship with Nick Sivo. This is a secondary reference; replace with a stronger primary source if one becomes available.

## GitHub Pages deployment

The site is exported as static files and published at:

**https://danimesq.github.io/ALTMANMUSKFLIPPENING/**

Every push to `main` runs the GitHub Actions workflow in `.github/workflows/deploy.yml`, builds the site, and deploys the `out/` directory to GitHub Pages.

One-time repository setup:

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Save. The workflow handles subsequent deployments automatically.

GitHub Pages is static hosting: server-side Next.js features and API routes are not available. Keep the site compatible with static export.

## Local development

Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To test the production export locally:

```bash
npm run build
npx serve out
```

The local development server uses the domain root. The GitHub Actions production build automatically applies the repository subpath.
