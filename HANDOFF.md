# Current technical handoff — MKT Visibility

Date: 2026-12-19

- Initialized shared technical project-memory files: `AGENTS.md`, `PROJECT.md`, `DECISIONS.md`, `TODO.md`, `CHANGELOG.md`, `HANDOFF.md` and `CLAUDE.md`.
- Preserved the existing external-link instructions; documented currently observed site paths and safe collaboration rules.
- Scope: documentation only; no runtime files or website behavior intentionally changed. No new service or paid dependency added.
- Next session: read the instructions, check the latest branch state and specific authorized request, then update the relevant memory files after meaningful work. No confidential plans are stored here.

Replace this short handoff after meaningful work with date, scope, affected paths, validation performed/not performed, remaining checks, and any authorized non-confidential next step.

2026-12-19 — Load the browser exclusion check before GA4 and assets/contact-clicks.js on public pages. Use analytics-preferences.html per browser. Verify website_click, phone_click, email_click and directions_click in GA4 after rollout.

2026-12-26 — Author hero: `author-book.css` and `author-mini-dramas.html` now size the open book to the desktop viewport, allowing its content to expand normally if space is limited. Mobile rules, video, pricing and links remain unchanged. Source review complete; rendered layout/deployment verification pending.

2026-12-27 — Homepage redesign: `index.html`, `mkt-home.css`, and eleven WebP assets under `assets/mkt-home/`. Kept contact form, author page, analytics and pricing files untouched. Services and monthly support cards link to existing sections/contact pending finalized service and pricing page. Source checked for duplicate IDs, anchors and external-link attributes; live rendering pending.

2026-12-27 — Traveling Cameras: approved standalone page, existing assets, Tally quote and creator application forms, sitewide shared navigation and footer link updates, and sitemap entries. Forms published; no paid features added. Source verified; verify public page, responsive layouts and actual inquiry delivery after deployment.

2026-12-27 — Careers page and dedicated published application form; restored The Traveling Camera business services and removed the shortcut cards. Updated footer navigation and sitemaps. Source reviewed; verify live rendering and form embed after deployment. No application test submitted.

2026-12-27 — Claim profile CTA now appears next to the homepage Colorado network introduction, stacking on narrow screens. Main navigation no longer includes the claim link; existing claim page, forms and footer links are unchanged. Verify live deployment and mobile layout.

2026-12-27 — Approved horizontal navigation logo on the 42 active pages: assets/mkt-home/approved-horizontal-logo.png and assets/banner-shadow.css. Source diff confirms other page content/anchors/forms/analytics unchanged, including the Traveling Camera forms. Original artwork size 1752 × 897; CSS crop verified against logo ink bounds. Local browser binary unavailable; check deployed desktop and mobile rendering.

2026-12-27 — New Contact and Claim forms passed public submission and notification tests; updated respective embeds and Traveling Camera quote, fallback links, shared attribution and legacy blog links. No historical forms closed or deleted. New Careers form has the approved branding and fields but the synthetic resume upload returned a server error, so existing career/creator embeds were intentionally retained. Claim upload controls rendered but actual image upload still needs verification. Check deployed pages and attribution after deployment.

2026-12-27 — Homepage spacing, author-service link and footer order adjusted in index.html only. Book mockup and author service page retained; verify rendered desktop and mobile layout after deployment.

2026-12-27 — Added branded form-confirmation.html, preserving the existing coffee thank-you page, using shared homepage styles/navigation/footer. Claim upload verified in Tally based on completed submission with attachment. Verify public thank-you URL before enabling claim redirect, then perform a labeled submission test. Contact/career variants are available; career form switch remains contingent on successful upload test.

2026-12-27 — Audited active website HTML and JavaScript for the singular brand name; corrected matching public copy and shared navigation, keeping all page routes and embed IDs. Verify deployment.

2026-12-27 — Owner tested Claim and Careers uploads; both stored attachments and notifications. Careers and Traveling Cameras now use shared dblqlq application; all master forms have branded completion redirects. Prior forms remain published. Verify deployment and embedded rendering.

2026-12-27 — Contact form 5XLK26 styling: removed the duplicate cropped logo (site header retains approved branding). Contact page panel and heading spacing tightened; verify live layout and embed height.

2026-12-27 — About page: removed the owner-marked introductory paragraphs so the team photo and company story begin directly below Meet the Team. Source reviewed; live desktop and mobile rendering remain to verify.

2026-12-27 — Claim and Careers forms published without duplicate logos; Tally readback confirmed all question IDs, upload settings, notifications and confirmation redirects unchanged. Matching panel spacing updated on claim-your-business.html, careers.html and traveling-cameras.html. Existing submissions preserved. Live desktop and mobile rendering pending.

2026-12-28 — For Authors banner: author-mini-dramas.html and assets/author-journey-header.webp. The full-width 3:1 image uses intrinsic dimensions and auto height; the interactive book/video and pricing remain unchanged. Verified source and asset dimensions/hash; check live desktop/mobile rendering after deployment.

2026-12-28 — For Authors masthead and introduction revised in author-mini-dramas.html only. Three angled desktop panels use the approved WebP without modifying it; the narrow layout displays the full photograph. Preserved the featured book and video, pricing and CTAs. Source checked; verify live desktop and mobile rendering.

2026-12-28 — Masthead consistency: assets/page-masthead.css, assets/ai-service-page.css, assets/town-network.css, 26 public HTML pages, and three WebP assets. AI page has new layout and image; public service pages and article headers use subject-relevant existing assets. The town stylesheet supplies one illustrative community-network panorama across town landing pages, not verified individual town photography. Source checked for asset paths, unchanged form iframes and original comparison rows; desktop/mobile visual and deployment checks follow.

2026-12-28 — Direct town masthead image URLs and stylesheet cache version updated across all 369 pages; AI introduction photo height and alignment corrected. Browser desktop review identified and prompted these fixes; recheck updated public pages after deployment.

2026-12-28 — About masthead uses two new optimized square WebP assets in assets/mkt-home/; the team portrait remains in the company story. Source and image dimensions inspected; verify deployed desktop and mobile crops.

## 2026-12-28 — canonical community links
- Updated active links to Denver and Estes Park to their direct LovingColorado.org town directories; preserved old handoff routes. Check deployment and all remaining active references.

## 2026-12-28 — direct destination links
- Updated verified legacy navigation and search aliases to the final live destinations. Preserve historical redirects for shared links.

- 2026-12-28: Point legacy town/profile and search links at confirmed direct destinations; preserve legacy redirects for previously shared URLs.

2026-12-28 — Blog temporarily unlinked from navigation and both sitemaps; 19 original blog pages unchanged. Source links and XML validated; public deployment and rendering still require verification.

2026-12-28 — Shared footer includes the green homepage CTA (assets/site-footer.js). All existing shared-footer consumers inherit it, including town pages; standalone redirects and utilities without the shared footer remain unchanged. Syntax, CTA destination and one-band/anchor initialization checked; deployed visual verification still needed.

2026-12-28 — AI & Automation: removed only the crossed-out ai-close section from ai-and-automation.html. Shared contact/footer retained. Source checked; verify after deployment.

2026-12-28 — Restored original AI closing CTA from prior commit; marked AI & Automation and For Authors as custom contact pages and updated the shared footer script to omit the generic band only for these pages. Both scripts use a fresh cache key. Verify deployed visual layout.

2026-12-30 — Claim Your Business: added Longmont Public Media as the first branded-profile example with a linked thumbnail using the original Loving Longmont header assets. Source readback matched the intended change; the seven cards, existing responsive grid, pricing and form are intact. Verify live deployment and appearance at desktop and mobile widths.

## 2026-12-30 — Public network search and showcase thumbnail
- MKT Visibility public sitemap pages participate in the centralized Loving Colorado search at `https://lovingcolorado.org/search.html`. After adding or changing a public page, update its sitemap and refresh the shared supplemental network search index in MKTvisibility/Colorado. Leave private pages, unpublished pitches, and noindex utilities out of search.
- Longmont Public Media now uses the actual 1280 × 720 desktop browser screenshot in the branded profile showcase, rather than a reconstructed hero. The live page was visually verified alongside the other example cards.

2026-12-31 — Claim Your Business: added the KKP Imaginations video upgrade example linked to the by-link preview, using a browser screenshot showing the author title below the scene. Existing grid reused. Verify live card after deployment.
