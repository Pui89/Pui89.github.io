# PUI89 Product Detail & Engineering Evidence Platform v2.0

**Status:** Implemented on a review branch; not merged or deployed.  
**Applies to:** Six active PUI89 products, English and Thai detail pages.  
**Principle:** One reusable page renderer, one bilingual record per product, one engineering evidence vocabulary.

## Objectives

- Standardise all six product detail pages without replacing existing page URLs or removing existing content.
- Separate design intent, specified requirements, implemented software, simulation, test evidence, physical hardware and validation.
- Connect product pages to the Shared AI Core without duplicating its authoritative model, dataset or pipeline registries.
- Make missing evidence visible instead of inferring readiness or inventing performance metrics.
- Keep the website dependency-free and compatible with static GitHub Pages hosting.

## Twelve required sections

1. Product Overview & Value Proposition
2. Current Engineering Status
3. Key Hardware & Physical Specifications
4. AI & Perception Capabilities
5. Shared AI Core Integration
6. System Architecture & Interfaces
7. Safety Architecture & Human-in-the-Loop
8. Testing, Benchmarking & Validation
9. Dataset, Model & IP Governance
10. Target Use Cases & Operating Environments
11. Development Roadmap & Readiness
12. Technical Documentation & Resources

Every section has bilingual EN/TH title, summary and evidence/limitation text. Product-specific requirements are not assumed to be implemented capabilities.

## Six canonical product records

| Product ID | Product | Data record | Existing EN page | Existing TH page |
|---|---|---|---|---|
| PRODUCT-01 | Coconut Harvest AI | `data/product-details-v2/coconut.json` | `coconut.html` | `coconut-th.html` |
| PRODUCT-02 | PUI89 Sentinel | `data/product-details-v2/sentinel.json` | `sentinel.html` | `sentinel-th.html` |
| PRODUCT-03 | PUI89 AI HOME | `data/product-details-v2/home.json` | `home.html` | `home-th.html` |
| PRODUCT-04 | PUI89 AI NOMAD | `data/product-details-v2/nomad.json` | `nomad.html` | `nomad-th.html` |
| PRODUCT-05 | PUI89 AI Global SUV | `data/product-details-v2/global-suv.json` | `ai-global-suv.html` | `ai-global-suv-th.html` |
| PRODUCT-06 | PUI89 AI Step-Through Scooter | `data/product-details-v2/scooter.json` | `ai-robot-motorcycle.html` | `ai-robot-motorcycle-th.html` |

Shared AI Core remains common infrastructure, not a seventh product.

## Technical implementation

- `assets/js/pui89-product-detail-v2.js`: dependency-free local JSON loader and safe DOM renderer.
- `assets/css/pui89-product-detail-v2.css`: responsive, scoped presentation.
- `data/product-details-v2/schema.json`: JSON Schema for product records.
- `data/product-details-v2/*.json`: one bilingual record per active product.
- Each existing EN/TH page mounts the same renderer with its canonical product slug and locale.
- No third-party runtime, external API, telemetry, analytics, CDN, paid service or cloud dependency is introduced.

The renderer escapes text before inserting it into HTML. Product data is local and version-controlled. If a record is missing or malformed, the page shows a visible error rather than fabricated fallback content.

## Status and evidence rules

- `PROPOSED`: concept or planned capability.
- `SPECIFIED`: requirements, architecture or acceptance intent documented.
- `IMPLEMENTED`: code exists; link the exact repository path and version.
- `TESTED`: a named test ran; retain conditions, command, version and result.
- `SIMULATED`: a documented simulation/synthetic scenario ran; state assumptions.
- `VALIDATED`: suitable domain evidence supports the stated operating envelope.
- `CERTIFIED`: an applicable authorised body issued certification.
- `NOT YET VERIFIED`: evidence is absent, incomplete or not checked.

A software test does not establish physical safety, sensor calibration, environmental protection, field performance, homologation or certification. Preliminary dimensions, payload and operating targets must remain visibly labelled as targets.

The initial records conservatively use `SPECIFIED` for the product-level requirements baseline and `NOT YET VERIFIED` for physical hardware. This does not downgrade or replace component-level evidence already maintained in each engineering repository.

## Shared AI Core integration contract

Product pages reference the Shared AI Core as the common source for:

- Model Registry and exact checkpoint/version/licence status.
- Dataset/source registry, provenance, intended-use rights and approval gates.
- Shared pipeline families and product/task routing.
- Training, testing, benchmark and evaluation evidence.
- Safety, uncertainty, abstention, sensor-health and human-approval contracts.

The product records deliberately do not copy candidate model names or invent model counts. The Shared AI Core registry remains authoritative. A model is not described as approved, trained or validated merely because it is listed as a candidate or appears in a draft pull request.

## Product-specific boundaries

- **Coconut:** ground-based harvesting concept; no tree climbing; 0–30 m is a target; operator authorises consequential cutting; no direct AI-to-cutter command path.
- **Sentinel:** quadruped inspection; supervised operation; all-terrain is an ambition, not a guarantee; no face identification, narcotics screening or enforcement.
- **AI HOME:** privacy-first and local-first; no face identification or default remote camera activation; not a certified alarm or substitute for human care.
- **NOMAD:** upright four-wheel mobile assistant with integrated handle; user-led/supervised operation; side-by-side primary, follow secondary; storage and mass remain TBD.
- **Global SUV:** five-seat SUV concept; HEV-first study; AI advisory only; driver retains steering, braking and acceleration; 700 mm wading is an unvalidated target.
- **Step-Through Scooter:** petrol-primary Mild Hybrid direction; AI advisory only; rider retains steering, throttle and braking; 190 kg payload and 20 cm water-awareness are unvalidated targets, not permission to enter floodwater.

## Verification checklist

- [ ] All 12 page mounts use the correct product slug and locale.
- [ ] Each of six JSON records contains exactly 12 sections.
- [ ] Each record satisfies `data/product-details-v2/schema.json`.
- [ ] EN/TH pages resolve the same product ID and repository.
- [ ] Existing product URLs, navigation, content and repository links are preserved.
- [ ] No unverified capability is labelled implemented/tested/validated.
- [ ] Browser/device visual QA is performed before merge.
- [ ] GitHub Pages preview is checked only after Founder approval.

## Release control

This change is a Draft Pull Request only. No main-branch edits, merge, deployment, GitHub Actions, paid services, cloud GPU, package installation or external data download is part of this implementation. Founder review is required before release.
