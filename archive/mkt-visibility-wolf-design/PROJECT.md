# MKT Visibility — technical project map

Public website: https://mktvisibility.com/
Repository: `MKTvisibility/website` · default branch: `main`.

Small-business marketing, website support and AI consulting website.

## Key paths (not exhaustive)

- `index.html`, `about.html`, `contact.html`: main pages.
- `blog.html`, `blog/`: editorial content; `ai-and-automation.html`: service page.
- `wolf-theme/`: shared styles, media and navigation (`theme.css`, `home-backdrop.css`, `navigation.js`).
- `*-digital-marketing/`: town-specific service landing pages; `assets/`: media.
- `sitemap.html`, `sitemap.xml`: discovery; `visibility-audit-template.md`: existing public audit template.
- `CNAME`: custom domain; preserve unless explicitly changing hosting.
- `.github/workflows/external-link-policy.yml`: existing external-link enforcement; check relevant workflow triggers before changes.
- Root `AGENTS.md`: instructions; `DECISIONS.md`, `TODO.md`, `HANDOFF.md`, `CHANGELOG.md`: public-safe technical project memory.

## Working with the site

This is a static HTML/CSS/JavaScript website. Start from the actual current source; paths and workflows can evolve. Verify case-sensitive paths, internal and external links, metadata, responsive layout and affected behavior. Review relevant site workflows before deploying. Do not assume build or preview commands without checking the current repo. Update this map only when verified changes make it stale.

Last verified structure: 2026-12-19.
