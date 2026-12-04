# Redesign verification

Local review on 4 December 2026, against the production baseline `8faaad3`.

## Results

| Check | Scope | Result |
| --- | --- | --- |
| Responsive layout | All 12 HTML pages in Chromium at 360, 390, 768, 1024, 1440 and 1920 CSS pixels | 72 page and viewport combinations. No horizontal overflow, off-screen elements extending the layout, failed image decodes or uncaught page errors. |
| Accessibility automation | axe-core WCAG A/AA and best-practice rules on every page at 390 and 1440 px, with the first-visit consent choice already made | All 24 scans completed with zero reported violations. A tab-panel role on an article was corrected during the review. |
| Browser compatibility | Firefox 143.0 and Edge 158.0.4370.45 on Windows at 390 and 1440 px | All 48 page and viewport combinations loaded with the expected navigation layout, forms, images and visible SVG geometry. |
| Keyboard and navigation | Mobile menu, escape and focus restoration, application tabs, ecosystem disclosures and cookie preferences | Passed. All five historical homepage bookmarks resolved to their original destinations. |
| Inquiries | Required fields, legacy interest preselection, optional fields, draft text and special characters | Both form paths built correctly addressed and encoded email drafts. Sending the draft remains a visitor action. |
| Progressive enhancement | Mobile navigation, application content and both contact routes with JavaScript disabled | Links, all five examples and direct email remain available. |
| Internal links and SEO | 12 pages, 66 unique linked local targets and fragments, 11 canonical sitemap entries | Titles and descriptions are unique. Canonical URLs, social image files, structured data, labels, SVG references and image sizes passed. The 404 page uses root-relative resources and a noindex directive. |
| External references | Vendor documentation, standards, privacy and company profile | Source-level results and automated-access restrictions are recorded in [the source audit](TECHNICAL-SOURCES.md). |
| Local privacy | Initial and subsequent navigation during interactive testing | No external HTTP requests from the review pages. Declining analytics persisted, and reopening preferences restored keyboard focus after dismissal. |

## Homepage measurements

Lighthouse 13.7.0 ran against the locally served homepage with its mobile and desktop presets, the original consent prompt and a fresh browser. Scores are on a 100-point scale.

| Profile | Performance | Accessibility | Best practices | SEO | Largest contentful paint | Cumulative layout shift |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 97 | 100 | 100 | 100 | 2.5 s | 0 |
| Desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 |

These lab results cover the homepage on loopback. Public hosting, a visitor’s device and the network will affect field performance. The accessibility checks combine automated tests with keyboard and layout checks. Screen-reader user testing and native iOS Safari testing remain outside this review.

## Review artifacts

The companion `industrial-review/screenshots/` directory contains full-page desktop and mobile views for all twelve routes, first-screen homepage captures, and two visual overviews. The screenshot sessions used a saved cookie choice so the consent dialog would leave the page content visible. The review handover also includes the image masters, five editable illustrations in the site source, the image register and the browser, static and Lighthouse JSON reports.

The static preview server returns its own error response for unknown URLs. The project’s custom error document was reviewed directly at `/404.html`. GitHub Pages error routing, hosted analytics and end-to-end email delivery are release-environment checks. Publication requires the owner’s approval.
