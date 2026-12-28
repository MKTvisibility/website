# Technical decisions — MKT Visibility

Public, durable technical decisions only. For each new entry record date, decision, reason and affected files. Do not include confidential plans or business strategy.

## 2026-12-19 — shared lightweight project memory
- Keep instructions in `AGENTS.md` and reference files in the root so authorized collaborators can share the same versioned technical context; no third-party memory service is required.
- Preserve the existing external-link rule and enforcement workflow. Approved explicit same-tab exceptions must stay intact; preserve existing rel values.
- Keep edits scoped, preserve approved layouts and shared behavior, and review relevant diffs before publishing. Use Git history for rollback and review rather than replacing files blindly.
- Existing wolf-theme shared styles and navigation are the starting point for changes.
- Keep individual service and location landing pages consistent without replacing their distinct useful content.

2026-12-19 — Load the browser exclusion check before GA4 and assets/contact-clicks.js on public pages. Use analytics-preferences.html per browser. Verify website_click, phone_click, email_click and directions_click in GA4 after rollout.

2026-12-27 — Traveling Cameras has its own landing page with separate project quote and creator application embeds in the existing Tally workspace. Existing homepage section remains as an introduction; internal navigation and calls to action use the new page and its section anchors.

2026-12-27 — Use the approved horizontal MKT Visibility identity (navy MKT monogram with integrated green rising arrow, teal separator, serif Visibility with green underline) in active navigation. Keep the compact navigation proportions; preserve the original approved artwork and display only the logo via a responsive CSS crop in assets/banner-shadow.css.

2026-12-27 — Contact and Claim Your Business each use one shared Tally form. The Traveling Camera project quote uses the Contact form on its own page. Keep all historical forms/submissions intact. Continue using existing career/creator forms until the consolidated replacement passes an upload and submission test. Record only source page and CTA label for new forms.

2026-12-27 — Use the website's approved branded confirmation page for Tally completion redirects. Only pass a fixed form-type identifier; never pass submission details or uploaded-file links in URLs. Keep all existing forms/submissions intact.

2026-12-27 — The official brand name is The Traveling Cameras (plural). Preserve existing traveling-cameras.html routes and use the corrected name in public copy and form labels.

2026-12-27 — Use three master Tally forms across the four public form-bearing pages: general contact, business claim and careers/creator application. The Traveling Cameras page embeds the shared contact and career forms. Keep earlier forms and submissions intact.

2026-12-28 — Use the approved homepage-style navy headline and angled photographic masthead for For Authors, with a distinct white introduction before the full-width open-book feature. Page banners retain the shared bottom-edge drop shadow.

2026-12-28 — Standard public marketing mastheads use the approved deep navy headline panel, teal sweep, angled topic-relevant photos, and soft lower drop shadow; mobile shows an uncropped triptych. Town template uses a dedicated illustrative statewide community-network photo, not individual verified location photographs. Keep full-page confirmation, redirects, admin/utility and personal noindex pages focused on their original purpose.

## 2026-12-28 — canonical community links
- New public navigation goes directly to verified final Loving Colorado town pages instead of legacy GitHub towns or redirect routes. Preserve legacy redirects for shared links.

## 2026-12-28 — direct destination links
- Updated verified legacy navigation and search aliases to the final live destinations. Preserve historical redirects for shared links.

- 2026-12-28: Point legacy town/profile and search links at confirmed direct destinations; preserve legacy redirects for previously shared URLs.

2026-12-28 — Temporarily keep blog.html and blog/ articles unlinked from main-site navigation and both sitemaps; preserve all files, paths and content until explicitly restored.

2026-12-28 — Standardize the public marketing footer through assets/site-footer.js, including the approved green contact band above the navy link/footer area. Retain the homepage contact anchor and avoid duplicate bands. Standalone redirects and utility pages without the shared footer remain focused on their purpose.

2026-12-28 — A page with an approved tailored closing contact section can set data-mkt-custom-contact="true" on the shared footer to retain its own CTA instead of the generic green contact band. AI & Automation and For Authors use this exception; the navy footer stays shared.
