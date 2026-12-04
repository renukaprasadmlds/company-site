# Dhiphos website

Dhiphos Private Limited is an industrial technology company based in Bengaluru, India. This website introduces its Manufacturing Systems and Applied AI engineering services, Physical AI research direction and proposed Industrial Execution Fabric architecture.

## Review locally

From the repository root, start the static server.

```sh
python -m http.server 57342 --bind 127.0.0.1
```

Open [the local review site](http://127.0.0.1:57342/). All pages, fonts, images and diagrams are served from the checkout. There is no build step. The redesign is on `redesign/industrial-technology` and requires owner approval for publication.

## Site and editorial handover

- [Design decisions, route map and release instructions](docs/INDUSTRIAL-REDESIGN.md)
- [Verification results and review artifacts](docs/REVIEW-QA.md)
- [Photography and diagram manifest](docs/ASSET-MANIFEST.md)
- [Editable image asset register](docs/ASSET_REGISTER.csv)
- [Technical sources and external link checks](docs/TECHNICAL-SOURCES.md)

The homepage links to Technology, Manufacturing Systems, Applied AI, Physical AI, Selected Work, Company and Contact. SAP modernization retains its original service page. A separate Design Partner Programme invites exploratory projects. Each page contains its own semantic navigation and footer to support visitors with scripting disabled.

## Implementation

The HTML uses shared CSS tokens in `assets/css/styles.css`, layout and form rules in `assets/css/components.css`, and responsive diagram rules in `assets/css/illustrations.css`. The five editable diagrams are in `assets/img/diagrams/industrial/`. Update navigation and footer links on every HTML page when the directory changes.

The approved wordmark uses Barlow Semi Condensed capitals. Headings use the same family, body text uses Geist and technical labels use Geist Mono. The website uses one light theme with graphite and steel-blue details. The existing header mark, footer mark, favicons and font files retain their production artwork.

The commercial inquiry accepts the existing `interest` query parameter. Both inquiry routes prepare drafts addressed to `info@dhiphos.com`. Visitors review and send the message through their email app. Both routes also provide a direct email link. The existing analytics script runs on the production hostnames, and the cookie controls use the existing consent implementation.

## Hosting

GitHub Pages serves the repository root. Preserve `CNAME` and `.nojekyll` when releasing. The implementation notes identify the publishing repository and branch and explain how to verify and roll back a release. The prior discovery documents in `docs/` are historical project records.

Copyright © Dhiphos. All rights reserved.
