# Dhiphos visual asset manifest

Review baseline: `8faaad3`, 4 December 2026. The [photography register](ASSET_REGISTER.csv) uses all eleven IDs from the owner’s handoff and three additional IDs for the existing welding, privacy and 404 images. It is the file-level record of source, editorial intent, rights, credit, generation prompt, master and export dimensions, exact file sizes, editing history, and alternative text.

## Current website

See the [active image register](FINAL-IMAGES.md) for the six public photographs, their final placements and rights records. The sections below document earlier revisions.

## Earlier positioning revision

The revised homepage uses the factory panorama and component identification scanner. Manufacturing Systems uses the welding cell. AI Engineering uses the component and drawing, and Technology uses the simulated cell and the gearbox verification station. The component discussion appears on Company. Contact and the SAP pilot use the cell-side operator station. Privacy and the custom error page retain their ambient images.

The simplified architecture figure on Technology is implemented in semantic HTML and CSS, with the same reading order on desktop and mobile. Earlier SVG URLs are retained for existing bookmarks. The capability and architecture artwork at those URLs uses the revised terminology. The register and inventory below record the photographic provenance and placements for the preceding redesign.

## Photography

The seven new scenes were generated specifically for this Dhiphos website using built-in OpenAI ImageGen. The other seven photographic subjects have matching generated source PNGs from the approved December site. The prior site’s README and generated masters establish provenance; the existing artwork was reviewed visually before reuse. The register identifies the source generation filename and gives the full generation prompt for each new image. Prompt wording from earlier releases is recorded when available.

The images are representative editorial artwork. Dhiphos may use these project-generated outputs on its website under the terms applicable to its account. No separate stock-photo licence, image credit, individual likeness, customer identifier or third-party logo has been supplied for endorsement. The aerospace image illustrates the industry; identify it as representative wherever it is directly associated with the team’s project experience. The drawing review and inspection-cell images illustrate general activity.

All active photography is served locally from `assets/img/`. Original PNGs are stored in the handover’s `industrial-review/originals/` directory alongside the repository. Copy that directory with the source handover to preserve the masters. The application provenance sidecar there also records the generator’s original source filenames. Only optimized WebP exports are needed for hosting.

| Review decision | Subjects and placement |
| --- | --- |
| Generate for breadth | A single integrated factory hall introduces the homepage. The wide desktop crop includes adjacent cells and the aisle. The mobile crop moves the camera, robot and material queue together into the narrower frame. |
| Generate for Physical AI | A robot-mounted camera inspecting a clamped casting and a guarded cell beside its simulated counterpart demonstrate two distinct technical ideas. |
| Generate for applications | Controlled-light quality inspection, component scanning, assembly verification and CNC tending each show an identifiable physical operation. |
| Repurpose | The automotive welding cell illustrates production engineering and connected manufacturing. The existing work-order panel remains useful for the SAP pilot. |
| Retain | The bracket and drawing support Applied AI, the fuselage supports the aerospace example, the component discussion supports collaboration, and the archive and walkway support the privacy and error pages. |

Plant and simulation hero exports use RGB WebP, Lanczos resampling and quality 83. The four new application photographs use quality 82. Raster masters carry imagery only. Page copy, diagram labels, and program status are authored as live content. The narrow-screen homepage image is a separate 760 × 608 crop of the original master. The 1680 × 720 desktop image is approximately 180 KiB and the mobile crop is approximately 88 KiB.

## Technical illustrations

The editable source drawings were supplied in `dhiphos_website_handoff/diagrams/`. The repository versions below adapt those SVGs to the approved Dhiphos palette and typography. The owner supplied them for this project. No third-party attribution is specified. Each file contains an accessible title and description. Page components include readable, responsive equivalents.

| Production source | Intrinsic size | Subject and intended use |
| --- | --- | --- |
| [01-connect-understand-execute.svg](../assets/img/diagrams/industrial/01-connect-understand-execute.svg) | 1000 × 370 | Data from assets and systems becomes contextual intelligence, then governed action; outcomes feed back. |
| [02-three-practices.svg](../assets/img/diagrams/industrial/02-three-practices.svg) | 1000 × 410 | Manufacturing systems and applied AI remain distinct capabilities, and converge with emerging Physical AI in a proposed industrial software architecture. |
| [03-industrial-execution-fabric.svg](../assets/img/diagrams/industrial/03-industrial-execution-fabric.svg) | 1000 × 650 | Proposed architecture connecting enterprise applications, industrial intelligence, and physical equipment, while independent safety controls remain in place. |
| [04-observation-to-action.svg](../assets/img/diagrams/industrial/04-observation-to-action.svg) | 1000 × 395 | A physical observation is contextualized, evaluated, authorized, executed and verified. Missing identity, authorization or safe conditions block execution. |
| [05-industrial-evolution.svg](../assets/img/diagrams/industrial/05-industrial-evolution.svg) | 1000 × 350 | Conceptual progression from automation through connectivity and intelligence to adaptive operations. Capabilities coexist and are not strict historical stages. |

## Approved identity and earlier artwork

The approved boxed mark `logo-light.svg`, unboxed `logo-dark.svg`, favicon `favicon.svg`, `favicon-48.png` (48 × 48), `apple-touch-icon.png` (180 × 180) and root `favicon.ico` (16, 32 and 48 px) remain Dhiphos brand assets. Preserve both the white and polished-silver strokes, clear space, viewBoxes and monochrome variants. The linked logo carries its accessible name on the surrounding home link.

The audit included the following earlier assets. They remain available for existing asset URLs. The redesign selects the industrial documentary photography and the revised technical illustrations.

| Earlier asset | Stored size | Review outcome |
| --- | --- | --- |
| `machined-impeller.webp` | 1050 × 525 | Prior generated component detail; the verified aerospace story uses the approved assembly-bay illustration. |
| `offerings-light.webp`, `offerings-dark.webp` | 3910 × 1088 and 3936 × 1088 | Prior light/dark service illustrations; exclude from the new visual narrative. |
| `services-light.webp`, `services-dark.webp` | 3922 × 1088 and 3936 × 1088 | Prior service panorama pair; exclude from the new visual narrative. |
| `team-light.webp`, `team-dark.webp` | 3936 × 1088 each | Prior team-themed illustration pair; avoid using these as photographs of the team. |
| `og-image.png` | 1200 × 630 | Existing brand artwork; use page-appropriate imagery for new social cards. |
| `diagrams/software-layers.svg`, `diagrams/software-layers-dark.svg`, `diagrams/migration-coexistence.svg`, `diagrams/migration-coexistence-dark.svg` | Vector | Earlier architecture artwork remains at its original paths. The new illustration set and the SAP pilot narrative carry the redesigned explanation. |

Original licensing records and generation prompts for the six historic light/dark illustrations were not supplied. Their presence in the repository is not a new rights declaration. No external stock photography or search thumbnails were brought into the redesign. The source handoff’s preview PNGs are review aids rather than website assets.
