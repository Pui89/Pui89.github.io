# PUI89 Global Product Dimension & Duty-Class Baseline v0.1

**Status:** Preliminary product-design targets for Founder review. Not released production specifications, CAD-controlled dimensions, certified ratings, or validated performance.
**Purpose:** Establish proportionate product envelopes for the six-product PUI89 portfolio based on mission, human factors, operating environment, transport, serviceability and global-market adaptability.
**Units:** SI. Ranges are design-study envelopes; final dimensions require CAD, load cases, safety analysis, supplier feasibility, prototype testing and market-specific regulatory review.

## 1. Portfolio sizing baseline

| Product | Preliminary envelope | Related mass / geometry targets | Main sizing logic |
|---|---|---|---|
| Coconut Harvest AI | 2,400–2,800 L × 1,350–1,600 W × 1,650–1,950 H mm, boom stowed | Tracks 250–350 mm contact width each; stabiliser footprint 2,800–3,600 mm; ground clearance study 350–500 mm | Crawler access in orchard rows, low centre of gravity, soft/wet soil, ditch clearance and safe boom stabilisation |
| PUI89 Sentinel | 850–1,000 L × 450–550 W × 550–700 H mm, neutral standing | Complete mass target 18–22 kg; ground clearance study 120–180 mm; payload study 2–4 kg | Compact quadruped footprint, protected joints, serviceable feet and stable sensor payload |
| PUI89 AI HOME | 250–280 W × 300–330 D × 300–350 H mm | Complete mass target 4–6 kg; 10 kg maximum design ceiling | Low-profile indoor access, turning clearance, docking, impact protection and privacy-aware sensing |
| PUI89 AI NOMAD | 600–680 H × 380–420 W × 250–300 D mm, handle retracted | Handle extended height study 950–1,100 mm; volume target 45–65 L; mass target 8–9 kg, 10 kg ceiling | Upright tall suitcase form, low-mounted battery/compute, four replaceable casters and separated storage/electronics |
| PUI89 AI Global SUV | 4,800–4,950 L × 1,900–1,980 W × 1,750–1,850 H mm, mirrors excluded | Wheelbase study 2,850–2,950 mm; ground clearance study 220–250 mm; 5 seats; 2,700 kg GVWR / 500 kg payload remain targets only | Five-seat cabin and cargo volume, all-weather road use, serviceability, underbody protection and global homologation |
| PUI89 AI Step-Through Scooter | 1,950–2,050 L × 700–760 handlebar W × 1,150–1,250 H mm | Wheelbase study 1,350–1,420 mm; seat height 760–800 mm; ground clearance 150–180 mm; 150 kg payload engineering target only | Easy step-through access, rider fit, durable suspension, stable low-speed handling and serviceability |

**Coconut boom reach:** 8–12 m is the first practical reach-sizing study. 0–20 m is a later engineering target; 20–30 m remains a long-term research challenge. Reach must be separated from machine transport dimensions and validated against load charts, stability and outrigger reactions.

**Water exposure:** the SUV 700 mm wading objective and scooter 200 mm flood discussion are research topics only—not approved or safe wading ratings. Do not imply water-crossing capability from body dimensions or enclosure IP ratings.

## 2. Global quality and difficult-environment design principles

1. **Mission-first packaging:** size around real users, access widths, load cases, reach, payload, service clearances, turning space, transport and storage—not appearance alone.
2. **Heavy-duty where the mission requires it:** strengthen frames, joints, mounts, wheels/tracks, suspension, bearings, connectors and protective enclosures according to measured load cases. Do not make indoor or luggage products unnecessarily oversized.
3. **Environmental envelope by product and market:** evaluate heat, cold, humidity, condensation, heavy rain, dust, mud, UV, salt corrosion, vibration, shock and cleaning chemicals. A single universal environmental rating is not assumed.
4. **Ingress protection is component-specific:** specify and test the enclosure, connector, sensor, motor, battery and cable interfaces separately. An IP rating on one component does not make the whole product waterproof or submersible.
5. **Serviceability:** use modular replaceable assemblies, accessible fasteners, standardised connectors where suitable, diagnostics, repair instructions, spare-parts strategy and field-replaceable wear components.
6. **Thermal and energy margin:** validate battery, compute, motors, actuators and power electronics at worst-case duty cycles and ambient temperatures; include safe thermal derating and recovery.
7. **Human factors and accessibility:** test users across relevant body sizes, clothing, gloves, handedness, languages, strength and mobility. Check reach, handle height, step-through access, controls, service access and manual recovery.
8. **Transport and market adaptation:** check shipping dimensions, lifting points, packaging, vehicle/airline rules, road homologation, electrical requirements, local languages and service infrastructure in each destination market.
9. **Safety independent of AI:** deterministic mechanical/electrical safety limits, emergency stops, braking/holding, stability margins and safe states must not depend on an AI model or network connection.
10. **Lifecycle quality:** design for corrosion control, fatigue, wear, repair, software updates, parts availability and end-of-life handling.

## 3. Required verification before dimension freeze

- Create a product-specific CAD envelope and datum scheme with tolerance stack-up.
- Build mass, centre-of-gravity, payload and structural load budgets.
- Check transport envelope, access routes, human reach, turning radius and service clearances.
- Run structural, fatigue, vibration, impact, thermal and ingress analyses as applicable.
- Conduct FMEA / hazard analysis and define safe-state behaviour.
- Test prototypes in representative hot, cold, wet, dusty, muddy, corrosive and high-vibration conditions relevant to each product.
- Verify repair time, replaceable modules, maintenance access and spare-part logistics.
- Review destination-market regulatory requirements before claiming compliance.

## 4. Status control

- **PROPOSED / TARGET:** design direction or preliminary range only.
- **SPECIFIED:** documented requirement with rationale and acceptance criteria.
- **IMPLEMENTED:** present in an actual design, CAD, hardware or software revision.
- **TESTED:** test executed with recorded method, equipment, conditions and results.
- **VALIDATED:** evidence demonstrates the intended use and acceptance criteria in representative conditions.
- **NOT YET VERIFIED:** no adequate evidence exists.

No dimension in this document is a released manufacturing specification. Do not publish a certified load, wading, ingress, environmental, transport or performance claim without the relevant evidence and approval.

## 5. Product engineering briefs

Each product repository contains its own Global Manufacturing Design Brief v1.0 and bilingual README. Product-specific drawings, tolerances, BOMs, test plans and release decisions remain controlled in those repositories.
