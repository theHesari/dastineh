# Dastineh features

One spec per feature (spec-per-feature, see the SDD article). Each feature has a permanent ID; requirements are `F-XX.Rn`, use cases `F-XX.UCn`. Plans, tests and commits cite these IDs. Terms defined in a feature are referred to as `F-XX/term`.

The big picture stays in [PRODUCT-SPEC.md](../PRODUCT-SPEC.md); identity in [BRAND-SPEC.md](../BRAND-SPEC.md); non-functional rules in [TECHNICAL-SPEC.md](../TECHNICAL-SPEC.md). New features start from [_TEMPLATE.md](_TEMPLATE.md).

| ID | Feature | Side | Status | Phase | File |
|---|---|---|---|---|---|
| F-01 | Chooser and remembered path | both | built (redirect off for testing) | 1 | [F-01-chooser.md](F-01-chooser.md) |
| F-02 | Buyer landing | buyer | built | 1 | [F-02-buyer-landing.md](F-02-buyer-landing.md) |
| F-03 | Artist landing | artist | built | 1 | [F-03-artist-landing.md](F-03-artist-landing.md) |
| F-04 | Search | buyer | built | 2 | [F-04-search.md](F-04-search.md) |
| F-05 | Browse by occasion and type | buyer | built | 2 | [F-05-browse.md](F-05-browse.md) |
| F-06 | Product page | buyer | built (no delivery estimate until F-16) | 2 | [F-06-product-page.md](F-06-product-page.md) |
| F-07 | Artist page | buyer | built | 2 | [F-07-artist-page.md](F-07-artist-page.md) |
| F-08 | Cart | buyer | built | 2 | [F-08-cart.md](F-08-cart.md) |
| F-09 | Checkout and payment-unavailable | buyer | partly built (cart → payment-unavailable; address step waits for payments) | 1–2 | [F-09-checkout.md](F-09-checkout.md) |
| F-10 | Phone sign-in | both | built (dev-only on-screen code; SMS provider needed before launch) | 3 | [F-10-sign-in.md](F-10-sign-in.md) |
| F-11 | Artist onboarding and first work | artist | built (one photo per work) | 3 | [F-11-artist-onboarding.md](F-11-artist-onboarding.md) |
| F-12 | Artist dashboard | artist | partly built (works; orders and earnings wait for payments) | 3 | [F-12-artist-dashboard.md](F-12-artist-dashboard.md) |
| F-13 | Verified badge (sample review) | both | built (pickup arranged offline until F-16) | 4 | [F-13-verified-badge.md](F-13-verified-badge.md) |
| F-14 | Reviews | buyer | blocked until payments | later | [F-14-reviews.md](F-14-reviews.md) |
| F-15 | Report a listing | buyer | built (admin queue in F-18) | 2 | [F-15-report-listing.md](F-15-report-listing.md) |
| F-16 | Dastineh-managed shipping | both | blocked until payments | later | [F-16-managed-shipping.md](F-16-managed-shipping.md) |
| F-17 | Commission and payouts | artist | blocked until payments | later | [F-17-commission-payouts.md](F-17-commission-payouts.md) |
| F-18 | Admin and curation | admin | built (team role via npm run team:add) | 4 | [F-18-admin-curation.md](F-18-admin-curation.md) |
| F-19 | Occasion pages | buyer | built (concept line art; Nowruz verse only) | 4 | [F-19-occasion-pages.md](F-19-occasion-pages.md) |
| F-20 | System pages (404, errors) | both | built (404, error, payment notice) | 1 | [F-20-system-pages.md](F-20-system-pages.md) |
