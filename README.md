# PUI89 — Independent Industrial AI Initiative

**From AI Projects to AI Products. Build. Prove. Deliver.**

PUI89 is a founder-led, independent Industrial AI initiative developed in Thailand. It develops software-first AI systems, robotics and mobility product concepts, and the engineering foundations needed to progress them responsibly toward real-world products.

PUI89 is independent, not isolated: it welcomes suitable technical collaboration with companies, hardware manufacturers, startups and experienced professionals. The founder retains strategic direction; project scope, responsibilities and evidence requirements should be explicit.

> **Build what you wish existed as a user.**

Start with genuine user needs, design useful experiences, and build practical value. Technology is a means—not the goal.

<p align="center">
  <a href="https://pui89.github.io/">
    <img src="assets/images/pui89-intelligent-systems-hero.svg" alt="PUI89 — Intelligent Systems and AI Engineering" width="760">
  </a>
</p>

<p align="center">
  <a href="https://pui89.github.io/">English website</a> ·
  <a href="https://pui89.github.io/th.html">เว็บไซต์ภาษาไทย</a> ·
  <a href="https://github.com/Pui89">GitHub portfolio</a>
</p>

## Explore PUI89

- [Six-product portfolio — English](products.html) · [ภาษาไทย](products-th.html)
- [Evidence & Progress — English](evidence.html) · [ภาษาไทย](evidence-th.html)
- [Shared AI Core — English](ai-core.html) · [ภาษาไทย](ai-core-th.html)
- [AI 2030 Vision — English](ai-2030.html) · [ภาษาไทย](ai-2030-th.html)
- [Security by Design](security.html)
- [Collaboration and contact](https://pui89.github.io/)

## Six active product projects

PUI89 maintains six distinct product development tracks. Each has its own repository, requirements, risks, engineering decisions and validation gates. The Shared AI Core is reusable infrastructure supporting these projects; it is **not a seventh product**.

| Product | Purpose | Project repository | Product pages |
|---|---|---|---|
| **Coconut Harvest AI** | Coconut maturity assessment and evidence-led harvesting workflow research | [Coconut-Harvest-AI](https://github.com/Pui89/Coconut-Harvest-AI) | [EN](coconut.html) · [TH](coconut-th.html) |
| **PUI89 Sentinel** | Human-supervised, four-legged all-terrain inspection and traceable evidence capture | [All-Terrain Inspection Robot](https://github.com/Pui89/PUI89-All-Terrain-Inspection-Robot) | [EN](sentinel.html) · [TH](sentinel-th.html) |
| **PUI89 AI HOME** | Indoor home-condition awareness and evidence-led assistance | [AI-Home-Safety-Robot](https://github.com/Pui89/AI-Home-Safety-Robot) | [EN](home.html) · [TH](home-th.html) |
| **PUI89 AI NOMAD** | User-directed smart-suitcase AI companion for travel assistance | [AI-Mobile-Assistant-Robot](https://github.com/Pui89/AI-Mobile-Assistant-Robot) | [EN](nomad.html) · [TH](nomad-th.html) |
| **PUI89 AI Global SUV** | Global SUV concept with driver-supporting, advisory-only AI | [PUI89-AI-Global-SUV](https://github.com/Pui89/PUI89-AI-Global-SUV) | [EN](ai-global-suv.html) · [TH](ai-global-suv-th.html) |
| **PUI89 AI Step-Through Scooter** | Rider-centred mobility intelligence and road-awareness research | [AI-Step-Through-Scooter](https://github.com/Pui89/AI-Step-Through-Scooter) | [EN](ai-robot-motorcycle.html) · [TH](ai-robot-motorcycle-th.html) |

### Product status and progress

The website's six product cards use a shared evidence register: [data/pui89-progress.json](data/pui89-progress.json). The register supplies the current stage, progress display, update date, evidence summary and next action to the bilingual portfolio and product pages.

For current status, consult [Evidence & Progress](evidence.html) and each project's repository. A displayed percentage is a project-tracking indicator derived from the documented gate framework; it is not a probability of success, commercial-readiness score, certification, or proof of a physical product. Do not promote a gate or claim PASS without the corresponding, reviewable evidence.

## Shared AI Core

The Shared AI Core is the common software and engineering foundation intended to reduce duplicated infrastructure while preserving product-specific requirements and safety boundaries.

Its documented architecture includes:

- **Evidence and provenance:** sourced observations, timestamps, data quality, uncertainty and traceable review.
- **Shared contracts:** Observation, WorldState, ActionProposal and FailureReport.
- **Uncertainty-aware state:** explicitly represent unknown, stale, malformed and conflicting inputs.
- **Safety gates and human oversight:** a proposal is not permission to act; consequential decisions remain under appropriate human authority.
- **Offline-first and edge-aware design:** consider CPU, GPU, NPU, MCU, memory, power and connectivity constraints without assuming a specific hardware platform.

Existing modules and checks are integrated incrementally. A shared contract, reference module or passing software test does not prove that every product has a complete runtime adapter, trained model, integrated hardware or validated physical capability.

Read the [Shared AI Core overview](ai-core.html) and its [Thai version](ai-core-th.html).

## How PUI89 develops products

PUI89 follows an evidence-led engineering lifecycle:

1. **Define** the user, problem, operating context and measurable need.
2. **Specify** requirements, interfaces, hazards, privacy boundaries and acceptance criteria.
3. **Implement** small, reviewable software and engineering components.
4. **Test** normal behaviour, invalid inputs, missing/stale/conflicting data and failure paths.
5. **Simulate** only with documented scenarios, assumptions and limitations.
6. **Review** evidence, security, licensing, resource use and human-approval boundaries.
7. **Validate** against the intended real-world operating envelope before making performance or safety claims.

### Evidence maturity labels

| Label | Meaning |
|---|---|
| **Proposed** | A concept or planned capability; not implemented. |
| **Specified** | Scope, interfaces and acceptance approach are documented. |
| **Implemented** | Relevant code or a defined control exists. |
| **Tested** | A named test ran successfully under stated conditions, with a record. |
| **Simulated** | A documented scenario was executed in a simulator or synthetic environment. |
| **Validated** | Appropriate domain-specific evidence supports the stated use and operating limits. |
| **Certified** | An applicable certification has been issued by an authorised body. |
| **Unknown / Not tested** | Evidence is absent, incomplete or not yet checked. |

These labels are not interchangeable. A passing software test does not establish model accuracy, sensor calibration, simulator fidelity, physical safety, environmental resistance, regulatory compliance or commercial readiness. Synthetic results must be identified as synthetic; they are not field measurements.

## Safety, privacy and security

- Keep consequential decisions and physical operation under the required human authority.
- Treat missing, stale, malformed, low-quality or conflicting evidence conservatively.
- Separate observations, estimates, recommendations, approvals and physical actions.
- Do not imply that an AI HOME device is a certified alarm or a replacement for smoke, gas or other certified safety detectors.
- AI HOME's camera/privacy design must not rely on face recognition; privacy and physical capture-inhibit requirements remain explicit engineering constraints.
- Vehicle AI concepts are advisory-only; the driver remains in control. Do not imply autonomous-driving or vehicle-actuation capability.
- Publish only claims supported by traceable evidence and disclose material limitations.

See [Security by Design](security.html), [website content and evidence standard](docs/PUI89_WEBSITE_CONTENT_AND_EVIDENCE_STANDARD_V1.0.md), and [six-product engineering baseline](docs/PUI89_SIX_PRODUCT_CONCEPTS_AND_SHARED_ENGINEERING_BASELINE_V1.0.md).

## Engineering and manufacturing documentation

The portfolio is supported by controlled engineering references:

- [Six Product Concepts & Shared Engineering Baseline](docs/PUI89_SIX_PRODUCT_CONCEPTS_AND_SHARED_ENGINEERING_BASELINE_V1.0.md)
- [Portfolio Source of Truth](docs/PUI89_PORTFOLIO_SOURCE_OF_TRUTH_V1.3.md)
- [Product Operating Coverage Standard](docs/PUI89_PRODUCT_OPERATING_COVERAGE_STANDARD_V1.0.md)
- [Global Manufacturing Handoff System](docs/PUI89_GLOBAL_MANUFACTURING_HANDOFF_SYSTEM_V1.0.md)
- [Prototype BOM and Cost Framework — EN](https://github.com/Pui89/PUI89-Research/blob/main/docs/PROTOTYPE_BOM_AND_COST_FRAMEWORK.md) · [TH](https://github.com/Pui89/PUI89-Research/blob/main/docs/PROTOTYPE_BOM_AND_COST_FRAMEWORK.th.md)

Manufacturing handoff records are intended to define configuration, BOM/MPN, materials, origin, processes, interfaces, work instructions, inspection, test evidence and release authority. Unknown or unsupported values remain **TBD / NOT RELEASED**. Documentation alone is not a manufacturing release, supplier qualification, prototype or certification.

## Research and technical direction

PUI89's research and engineering work supports the six product tracks and the Shared AI Core. Research outputs must state their data sources, licences, labelling method, evaluation design, reproducibility and limitations.

The current automatic-label policy for the 12 research topics requires traceable sensor measurements, calibrated geometry, deterministic rules, physical constraints or metadata; insufficient evidence must remain UNKNOWN/abstain. Consult the [English standard](https://github.com/Pui89/PUI89-Research/blob/main/docs/q1-publication/PUI89_AUTOMATIC_LABEL_GENERATION_STANDARD_12_TOPICS_V1.0.md) and [Thai standard](https://github.com/Pui89/PUI89-Research/blob/main/docs/q1-publication/PUI89_AUTOMATIC_LABEL_GENERATION_STANDARD_12_TOPICS_V1.0.th.md).

The compute-intelligence direction is software integration and workload coordination across available compute resources—not semiconductor chip manufacturing. No hardware performance, energy saving or cost reduction is claimed without measurements.

## Collaboration

PUI89 welcomes suitable collaboration with technology companies, hardware manufacturers, relevant startups, AI developers, engineers and domain specialists. Potential contributions include technical review, equipment or component evaluation, engineering expertise, test access and project-specific implementation support.

Collaboration should have a clear scope, responsibilities, evidence expectations, origin/licensing checks and agreed decision authority. Partnership interest does not imply supplier approval, procurement approval or a manufacturing commitment.

## Repository and contribution principles

- Keep product-specific requirements and evidence in the corresponding project repository.
- Prefer documented, reviewable changes and reproducible tests.
- Do not commit credentials, private personal data or unauthorised third-party assets.
- Check licences and commercial-use rights before adopting software, datasets, models or media.
- Do not report PASS, validation, certification or production readiness without the required evidence and review.


## AI HOME — public engineering status

The public AI HOME status is **early software foundation / Engineering HOLD / Physical EVT not started**. The 3/10 completed-gate count is a register count, not 30% product completion. The Rev X2 exported STL remains 42 mm below the 304 mm nominal height target; ten BOM/assembly subsystem placeholders remain; exact approved MPNs and verified non-China COO/ownership-control evidence are not established. No physical prototype, integrated sensor suite, physical privacy/safety validation, manufacturing release, sales or pre-orders are claimed. See the [English capability and evidence matrix](https://pui89.github.io/ai-home-evidence.html) and [Thai matrix](https://pui89.github.io/ai-home-evidence-th.html). The 150 m² per-floor figure is an unvalidated planning target, not a coverage guarantee.

**PUI89 principle: From AI Projects to AI Products. Build. Prove. Deliver.**
