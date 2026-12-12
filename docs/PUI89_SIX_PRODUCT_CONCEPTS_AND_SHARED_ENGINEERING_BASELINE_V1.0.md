# PUI89 AI Robotics — Six Product Concepts & Shared Engineering Baseline v1.0

**Status:** Proposed / Specified baseline  
**Portfolio:** Six active product concepts  
**Foundation:** Shared AI Core · Offline-First · Evidence-Led Engineering

## 1. Development transparency

All six PUI89 projects are currently at the concept, software-architecture and engineering-requirements stage under a shared Offline-First & Evidence-Led Engineering foundation. Physical hardware prototypes and hardware-validated performance are not yet established across the portfolio.

Preliminary dimensions are engineering targets only. Concept illustrations do not establish manufactured hardware, certified performance, field readiness, or autonomous control.

## 2. Six product concepts and preliminary target envelopes

| # | Product | Domain | Preliminary target dimensions | Core focus |
|---|---|---|---|---|
| 01 | Coconut Harvest AI | Agriculture robotics | 2,400–2,800 × 1,350–1,600 × 1,650–1,950 mm (L × W × H; boom stowed) | Coconut maturity assessment and safety-constrained harvesting workflow |
| 02 | PUI89 Sentinel | Quadruped inspection robotics | 850–1,000 × 450–550 × 550–700 mm (L × W × H; neutral standing) | Supervised all-terrain inspection and traceable evidence capture |
| 03 | PUI89 AI HOME | Indoor home safety | 250–280 × 300–330 × 300–350 mm (W × D × H) | Indoor condition awareness, change detection and privacy |
| 04 | PUI89 AI NOMAD | Smart-suitcase AI companion | 550 × 350 × 250 mm (H × W × D; including wheels) | Upright smart-suitcase companion with practical storage, four wheels, retractable handle, user-directed mobility and human oversight |
| 05 | PUI89 AI Global SUV | Intelligent mobility | 4,800–4,950 × 1,900–1,980 × 1,750–1,850 mm (L × W × H; mirrors excluded) | HEV-first medium SUV with road-risk awareness and driver support |
| 06 | PUI89 AI Step-Through Scooter | Two-wheel mobility | 1,950–2,050 × 700–760 × 1,150–1,250 mm (L × handlebar W × H) | Continuous floorboard ergonomics and rider road-context alerts |

All dimensions are preliminary target envelopes. They are not final CAD releases, manufacturing tolerances, homologation dimensions or measured prototype data.

## 3. Product concept summaries

### 01 — Coconut Harvest AI
AI-assisted coconut maturity assessment and a proposed robotic harvesting workflow for tall palms. The software concept perceives coconut targets and maturity cues, estimates detection and spatial uncertainty, and proposes harvesting actions bounded by deterministic safety rules. Candidate technologies include deep-learning perception, RGB-D localization, uncertainty estimation and safety-constrained planning.

### 02 — PUI89 Sentinel
A proposed quadruped all-terrain inspection robot for supervised industrial and infrastructure inspection. It prioritizes situational awareness, traceable evidence logging and human-in-the-loop decisions. Locomotion, multimodal sensing and evidence pipelines remain subject to engineering and verification.

### 03 — PUI89 AI HOME
An indoor AI assistant concept for home-condition awareness, environment change detection and timely alerts. The design emphasizes privacy-conscious local processing, offline-first operation and confidence-aware alerting.

### 04 — PUI89 AI NOMAD
An upright smart-suitcase AI companion and personal-safety assistant with practical personal-item storage, four integrated wheels and a retractable handle. It is user-directed and intended for supervised mobility, obstacle awareness and personal assistance. It is distinct from AI HOME and the quadruped Sentinel. Preliminary overall envelope: 550 mm H × 350 mm W × 250 mm D (55 × 35 × 25 cm), including wheels; usable-storage target 35–40 L; empty-mass target 8–9 kg; preliminary complete-mass ceiling 10 kg. Exact payload and camera/sensor configuration remain subject to engineering definition. These are unvalidated design targets.

### 05 — PUI89 AI Global SUV
A medium-size five-door SUV concept with an HEV-first powertrain direction and AI-assisted road awareness and driver support. The AI scope is advisory; the driver retains control. No autonomous vehicle control or certified vehicle performance is claimed.

### 06 — PUI89 AI Step-Through Scooter
A practical two-wheel step-through scooter concept with a continuous floorboard, accessible mounting and AI-assisted road-context awareness. Steering, braking and acceleration remain rider-controlled.

## 4. Shared engineering principles

### 4.1 Human-in-the-loop and safe states
Critical decisions and physical controls remain bounded by deterministic safety rules and human oversight. Examples:
- Drivers and riders retain control of vehicle steering, braking and acceleration.
- Inspection evidence is presented for human review; AI observations are not enforcement decisions.
- Mobile assistants require deliberate user direction, accessible physical stop controls and manual recovery paths.
- Faults, unreliable sensor data, localization uncertainty, obstruction, power faults and connectivity loss must trigger defined conservative safe states.
- No hazardous automatic resume after a fault; restart requires deliberate human action.

### 4.2 Offline-first
Essential local behaviour and safe-state behaviour must not depend on continuous cloud, Wi-Fi, internet or smartphone-app connectivity. Remote services may be optional supplements, never the sole means of essential operation, stop or recovery.

### 4.3 Privacy and security
Use data minimization, explicit sensor-state indication, local processing where practical, controlled retention and documented access. No remote camera activation is permitted by default. Product-specific privacy, cybersecurity and retention requirements must be defined before implementation.

### 4.4 Explicit non-goals
Concept illustrations and preliminary targets do not represent:
- Manufactured or integrated physical hardware.
- Certified, homologated or validated performance.
- Field readiness or production readiness.
- Autonomous control where human control is specified.
- Guaranteed hazard detection, crime prevention or safe operation outside a verified operating envelope.

## 5. Evidence-led development roadmap

1. **Concept & Architecture:** define the problem, intended users, operating context, preliminary dimensions, data contracts, interfaces, hazards, privacy needs and measurable requirements.
2. **Software & Simulation:** prototype perception, uncertainty handling and decision/alerting logic in repeatable test environments. Label synthetic data, simulation assumptions and results explicitly.
3. **Verification & Hardware Planning:** run structured software checks, define acceptance criteria and test protocols, and plan hardware acquisition, integration and physical validation before claiming field readiness.

## 6. Evidence maturity vocabulary

| Label | Meaning |
|---|---|
| Proposed | Concept or planned capability; not implemented. |
| Specified | Scope, interface, constraints and acceptance method documented. |
| Implemented | Code or a defined control exists in the repository. |
| Tested | A named test ran under stated conditions and produced a retained result. |
| Simulated | A documented scenario was executed in a simulator or synthetic environment. |
| Validated | Appropriate domain-specific evidence supports the stated use and operating limits. |
| Certified | Applicable certification issued by an authorized body. |
| Unknown / Not tested | Evidence is absent, incomplete or not yet checked. |

A software test does not prove model accuracy, sensor calibration, simulator fidelity, physical safety, environmental protection, regulatory compliance or commercial readiness.

## 7. Repository structure (suggested)

```text
README.md
docs/
  PUI89_SIX_PRODUCT_CONCEPTS_AND_SHARED_ENGINEERING_BASELINE_V1.0.md
  shared-ai-core.md
  safety-and-offline.md
  maturity-standard.md
products/
  01-coconut-harvest-ai/
  02-pui89-sentinel/
  03-pui89-ai-home/
  04-pui89-ai-nomad/
  05-pui89-ai-global-suv/
  06-pui89-ai-step-through-scooter/
```

## 8. Release and claims control

This baseline documents product concepts and engineering requirements. It does not approve hardware procurement, supplier selection, production, deployment, certification or public performance claims. Each product must maintain its own requirements traceability, risk analysis, test evidence and validation boundary. The Shared AI Core is common infrastructure, not a seventh product.


## 9. Public portfolio presentation

- English product overview: [products.html](../products.html)
- Thai product overview: [products-th.html](../products-th.html)
- Website content and evidence consistency standard: [PUI89_WEBSITE_CONTENT_AND_EVIDENCE_STANDARD_V1.0.md](PUI89_WEBSITE_CONTENT_AND_EVIDENCE_STANDARD_V1.0.md)
- The overview pages show all six product summaries, differentiating capabilities, preliminary dimensions and concept/evidence notices. Detailed technical content remains on the existing individual project pages.
