# Dhiphos website

Dhiphos Private Limited is a founder-led industrial technology company in Bengaluru. The website presents Manufacturing Systems and AI Engineering as current engineering capabilities. Technology describes the company’s exploration of industrial intelligence.

## Local review

From the repository root, run `python -m http.server 57342 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:57342/). The website serves static HTML, CSS, JavaScript, images and fonts without a build step.

## Pages and incoming links

The primary navigation contains Manufacturing Systems, AI Engineering, Technology, Company and Contact. SAP modernization retains its dedicated service page. AI Engineering retains `ai-adoption.html`. The homepage and `index.html` share the root canonical URL.

| Former page | Current destination |
| --- | --- |
| `physical-ai.html` | `technology.html#physical-ai` |
| `work.html` | `company.html#experience` |
| `design-partners.html` | `contact.html?interest=collaboration#collaboration` |

These three HTML documents use immediate redirects and fallback links for static GitHub Pages hosting. The sitemap lists the eight canonical content pages. The contact form supports old interest values and opens a draft in the visitor’s email app. The email address is visible for visitors using webmail or browsing without JavaScript.

## Implementation and provenance

The shared navigation and footer are included in each content page for script-free access. Shared styles are in `assets/css/`. Technology explains the proposed inspection workflow in text. The logo variants, typography, palette and image sources are documented in the [asset manifest](docs/ASSET-MANIFEST.md) and [current image register](docs/FINAL-IMAGES.md).

The [final refinement review](docs/FINAL-REVIEW.md) records this branch’s checks and approval items. The [technical source audit](docs/TECHNICAL-SOURCES.md) documents vendor references. The [previous redesign and deployment notes](docs/INDUSTRIAL-REDESIGN.md) and [earlier QA record](docs/REVIEW-QA.md) describe the December redesign before this positioning revision.

GitHub Pages serves the repository root at dhiphos.com. Preserve `CNAME`, `.nojekyll` and the production-domain restriction in the analytics script. The publishing repository is `renukaprasadmlds/company-site`. Verify its Pages branch before releasing an approved revision.
