# Dhiphos website

The public website for Dhiphos Private Limited, a manufacturing systems and AI engineering studio in Bengaluru.

## Run locally

From the repository root, serve the static files with Python.

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:4173/). The site uses plain HTML, CSS, and browser JavaScript. Fonts and editorial images are served from this repository.

## Visual identity

The site uses a single light theme. The boxed Dhiphos logo anchors white surfaces and the original unboxed mark sits on the graphite footer. Muted steel blue sets apart actions, links, and focus indicators. Headlines use the locally hosted Barlow Semi Condensed SemiBold, body copy uses Geist, technical labels use Geist Mono, and the mixed-case Dhiphos wordmark uses Space Grotesk. Barlow’s distribution license is included in `assets/fonts/barlow-OFL.txt`.

## Site structure

The homepage introduces the two practices and the aerospace project. The dedicated pages are `sap-dm-migration.html`, `ai-adoption.html`, `work.html`, and `contact.html`. Shared navigation and footer markup is present in each HTML file so navigation also works without JavaScript.

The contact form reads the optional `interest` query parameter and prepares a local email draft addressed to `info@dhiphos.com`. The user reviews and sends the message in their mail app. A direct email link is always available. Analytics runs on the production domain with consent preferences managed by `assets/js/consent.js`.

## Hosting

GitHub Pages serves the repository root at [dhiphos.com](https://dhiphos.com/). The publishing branch at the time of this redesign is `cursor/dhiphos-discovery-spec-2a80` in [company-site](https://github.com/renukaprasadmlds/company-site). The custom domain and static hosting configuration live in `CNAME` and `.nojekyll`.

Each page uses locally hosted, AI-generated editorial imagery. The industrial scenes illustrate activities and settings. The case studies describe the studio’s work independently of the images. The work-instruction walkthrough uses an illustrative document and revision.

Copyright © Dhiphos. All rights reserved.
