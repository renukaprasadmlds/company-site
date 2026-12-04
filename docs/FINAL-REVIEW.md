# Final refinement review

**Local approval candidate · 4 December 2026 · branch `redesign/final-refinement`**

The preview at [localhost](http://127.0.0.1:57426/) serves the repository files and returns the custom error page with HTTP 404 for missing addresses. To restart this exact preview from the website repository, run `python ../final-refinement-review/preview.py`. Full-page desktop and mobile boards, eighteen individual screenshots, browser results and repeatable checks are in the adjacent `final-refinement-review` directory.

## Content and credibility

| Verification | Result |
| --- | --- |
| Commercial scope and maturity | Home leads with Manufacturing Systems and AI Engineering, each with three examples of work. Technology and Physical AI are described as exploration. The checklist and camera example are expressly illustrative. Model adaptation, model training and vendor partnership claims are omitted. |
| Experience attribution | Company identifies earlier professional work by team members. None of the examples is attributed to Dhiphos as a corporate delivery or to the founder individually. |
| SAP lifecycle | SAP identifies 15.5 as the final release of both ME and MII, with mainstream maintenance ending in 2027. The 2030 horizon is conditional on extended maintenance. The page points customers to the Product Availability Matrix and their agreement. [SAP product FAQ](https://www.sap.com/products/scm/digital-manufacturing.html) · [SAP lifecycle guidance](https://community.sap.com/t5/enterprise-architecture-knowledge-base/solution-options-for-manufacturing-engineering/ta-p/13642091) · [SAP guidance on the release matrix](https://userapps.support.sap.com/sap/support/knowledge/en/3652692) |
| Architecture | Five primary navigation destinations, eight canonical sitemap entries and a custom error page. Three retired page URLs and historical homepage links resolve to their replacement content. Visitor-facing copy has no asset-format references. |

## Visual and accessibility checks

| Verification | Result |
| --- | --- |
| Brand | Logo files, fonts, favicons and root colour tokens match the previous branch. The compact footer retains Dhiphos identity, legal name, location, email, LinkedIn, privacy and cookie preferences. |
| Imagery | All six expected subjects verified against the rendered pages at every viewport. The only prominent robot scene is on Home. All three replacement images retain their original proportions and display within native width. The approved source files matched by SHA-256. [Image register](FINAL-IMAGES.md) |
| Responsive layout | All nine pages passed at 360, 390, 768, 1024, 1440 and 1920 CSS pixels in Chromium (54 layouts). Checks covered overflow, one main heading, image decoding and font loading. Final desktop and mobile full-page captures were checked visually. Each board contains the nine complete page images at capture resolution. |
| Other browsers | Firefox 143 and Edge 158 rendered all nine routes at 390 and 1440 pixels without horizontal overflow, image decoding errors or menu/form visibility failures. |
| Contrast and keyboard | Computed contrast in the blue home feature was 7.97:1 for headings, link and keyboard focus ring, and 5.80:1 for supporting text. Skip navigation, menu dismissal, cookie choices and focus restoration passed keyboard checks. |
| Accessibility scans | Eighteen automated axe scans (desktop and mobile) reported zero violations for the configured WCAG A/AA through 2.2 and best-practice rules. Programmatic checks covered headings, field labels, alt attributes and intrinsic sizes. Full WCAG conformance and screen-reader use have not been independently audited. |

## Function and data handling

| Verification | Result |
| --- | --- |
| Links, metadata and 404 | Internal targets, fragments, unique titles/descriptions, canonicals, metadata, sitemap and root/index alignment passed. A nested missing address returned HTTP 404 with the expected page and working homepage link. Five of seven external URLs returned 200 to the link checker. Two SAP pages returned 403 to that client. SAP’s product FAQ was available through the web reader and its release guidance was cross-checked in SAP’s indexed article. |
| Contact | All three engagement topics created the expected addressed draft with encoded form fields. Former topic links still select the appropriate option. Required field validation and script-free direct email worked. The visitor sends the message from their own mail app. No message was sent during testing. |
| Privacy | The public production analytics and consent scripts matched the reviewed local scripts. The production tag defaults analytics storage to denied, can send cookieless measurement, and keeps advertising signals denied. The consent code implements choice persistence for up to 365 days and honors GPC/DNT when no choice is stored. Public MX records point to Zoho. The owner previously confirmed the 24-month inquiry-email retention period. |
| Runtime | No local browser console errors, failed page resources or outbound requests in the Chromium route run. No new runtime dependencies. The site remains static. |

**Approval outstanding.** The website owner should approve the final service descriptions, attribution and generated-image usage terms before release. Legal review of the privacy notice and an independent accessibility audit are outside these implementation checks. This revision is local.
