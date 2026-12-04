# Industrial technology redesign

## Baseline and review boundary

The December 4 review starts from production commit `8faaad3`. The review branch is `redesign/industrial-technology`. Production is the root of the `cursor/dhiphos-discovery-spec-2a80` branch in `renukaprasadmlds/company-site`. The checkout’s default `origin` points to a different repository. Publishing requires a separate approval for this redesign.

## Audit and design decisions

| Baseline | Review decision |
| --- | --- |
| Boxed header mark, unboxed footer mark, browser and touch icons | Retain the original vector paths, silver finish, dimensions, clear space and favicon files. |
| Headings and logotype, body and technical text | Retain Barlow Semi Condensed 600, Geist and Geist Mono. The name uses DHIPHOS in the wordmark and Dhiphos in prose. |
| White page and light panel, graphite, steel blue | Reuse the exact tokens in `assets/css/styles.css`. Page #fff, panel #f1f4f5, graphite #333, ink #252728, muted #4e5a60, line #cbd2d4, control #69777d, accent #355564, hover #253f4c, dark-surface text #fff and #dbdcdc. |
| Two-practice homepage and navigation | Replace with the relationship between industrial systems, contextual intelligence and governed action. Engineering services, research direction and illustrative scenarios have distinct descriptions. |
| Photographs and old illustrations | Repurpose relevant industrial photographs and commission new scenes for the new topics. Preserve representative aerospace imagery, disclose its illustrative nature in the project narrative. See the asset manifest. |
| Static HTML, responsive CSS, local fonts | Retain buildless delivery. Navigation and footer links ship in each HTML file. Native HTML stays usable without client rendering. |
| Mobile disclosure, deep links, client-side inquiry, analytics and consent | Retain the original fallback routes, mail draft mechanism, privacy choices and production hostname checks. Extend inquiries for collaboration. |
| Initial accessibility and SEO | Baseline had alternatives, headings, skip navigation, mobile toggle and canonical metadata. Extend them to every new route, diagram and form. Legacy discovery notes describe an older design and are historical. |

## Page and route map

| Address | Change |
| --- | --- |
| `/`, `index.html` | New industrial technology narrative, application examples and three paths for engagement. |
| `technology.html` | Proposed Industrial Execution Fabric, foundational concepts and a worked inspection scenario. |
| `manufacturing-systems.html` | Current commercial manufacturing systems engineering, with a path to the SAP detail page. |
| `sap-dm-migration.html` | Preserve the indexed URL, three migration paths, pilot, sources and bookmark destinations. |
| `ai-adoption.html` | The Applied AI practice uses the existing indexed URL and service anchors. |
| `physical-ai.html` | Research direction, observation-to-action lifecycle, representative scenarios and ecosystem references. |
| `work.html` | Team experience organized around operational need, engineering and outcome. |
| `company.html` | Bengaluru company, current engineering remit and longer-term product ambition. |
| `design-partners.html` | Invitation, process and a dedicated email-draft form for bounded experiments. |
| `contact.html` | Commercial project inquiries and route to collaboration. Existing interest query values remain supported. |
| `privacy.html`, `404.html` | Existing endpoints with shared navigation. Privacy explains the additional optional inquiry fields. |

Old incoming page URLs continue to serve substantive HTML directly. Historical single-page bookmarks retain their JavaScript destinations and native fragment targets. The sitemap contains canonical public pages. The custom error document remains excluded.

## Content boundaries

Three examples represent the team's engineering experience. Named customers, deployments of a Dhiphos product, performance gains, partner status and validated Physical AI results are not established by the baseline. Industrial Execution Fabric is a working architectural concept. The design partner programme is an invitation to jointly evaluate an experiment.

## Implementation inventory

- Seven existing pages received the new directory, metadata and copy. Five new pages cover Technology, Manufacturing Systems, Physical AI, Company and design partnerships.
- The homepage uses a responsive factory panorama, three conceptual illustrations and a keyboard-operated application selector. The full Fabric architecture has its own section on Technology. The observation lifecycle is on Physical AI.
- Seven commissioned subjects add fifteen optimized WebP files, including a dedicated mobile crop. Seven earlier photographic subjects remain in use. The [asset register](ASSET_REGISTER.csv) records all 28 active photographic exports, paths, dimensions, source information and approved uses.
- Five editable SVG drawings and one shared illustration stylesheet implement the supplied visual concepts. Narrow screens use semantic lists and definitions where shrinking the wide drawing would make its labels difficult to read.
- The shared script adds application selection and a distinct design-partner mail draft. The existing menu, bookmark routing, commercial inquiry parameters, privacy preferences and hostname-restricted analytics continue to work.
- The sitemap and manifest describe the revised public site. [Review QA](REVIEW-QA.md) records the verified behavior, viewport coverage, screenshots and lab measurements.

## Local review and release

Serve this directory with `python -m http.server 57342 --bind 127.0.0.1`. No installation, build step or backend is required. The two inquiry forms open a user-reviewed draft in the visitor’s email app. Review assets and screenshots outside the static root before approving publication.

1. Obtain approval for the reviewed revision. Record its commit and the tip currently serving the production site.
2. Verify the publishing repository is `renukaprasadmlds/company-site`, and confirm its current Pages source in repository settings. This checkout's default remote uses a different repository.
3. Compare the release candidate with the latest publishing branch. Integrate any intervening changes, repeat the affected checks, and publish the approved revision through that repository’s normal branch workflow.
4. Monitor the Pages deployment. Check the homepage, canonical routes, responsive image and font requests, consent choices, both mail-draft flows and an intentionally missing URL on the public domain.
5. If the update needs to be withdrawn, revert the release change on the publishing branch and verify the previous website and custom domain after Pages redeploys.
