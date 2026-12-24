# PUI89 Six-Product Realistic 4D Build — v1.0

**Status:** IMPLEMENTED — interactive procedural 3D concept studio and scope record committed on a feature branch.  
**Evidence class:** PUI89 concept geometry / illustrative animation.  
**Not established:** physical prototypes, manufacturing CAD, supplier-selected components, validated dimensions, safety, performance, regulatory compliance or production readiness.

## Purpose

Provide one public-facing, browser-based product studio for the six existing PUI89 products. “4D” means a 3D product concept with a time-based illustrative motion sequence. It does not mean a fourth spatial dimension or a validated digital twin.

## Six-product coverage

| ID | Product | Geometry and visible mechanisms | Illustrative motion | Engineering boundary |
|---|---|---|---|---|
| 01 | Coconut Harvest AI | Ground-based twin rubber crawler chassis, low-mounted body, stabiliser outriggers, articulated boom and proposed bunch-handling end-effector | Stabiliser deployment and boom articulation | No tree climbing. No validated reach, payload, load chart, stability or harvesting cycle. |
| 02 | PUI89 Sentinel — All-Terrain Inspection Robot Dog | Four articulated legs, central protected chassis, sensor head and modular payload bay | Leg joint cycling and sensor-head pan | Human-supervised inspection. No validated gait, terrain performance or payload. Narcotics detection and X-ray screening excluded. |
| 03 | PUI89 AI HOME | Compact low-profile four-wheel indoor body, sensor mast and protected service zones | Wheel rotation and sensor mast pan | No face ID. Existing dimensions and mass are design targets only. Not a replacement for certified alarms. |
| 04 | PUI89 AI NOMAD — Series 01 | Upright suitcase body, exactly four integrated wheels, retractable telescopic handle | Handle extension and wheel rotation | Existing suitcase assistant only; no “AI NOMAD 2027”. No autonomous-following, airline or cabin-baggage approval claim. |
| 05 | PUI89 AI Global SUV | Global-market SUV body, cabin glazing, four wheels, lighting and sensor integration zones | Wheel rotation and sensor awareness sweep | Advisory AI only; driver retains control. Full HEV direction is conceptual. No roadworthiness, crash rating or ADAS validation. |
| 06 | PUI89 AI Step-Through Scooter | Two-wheel step-through frame, floorboard, seat, steering assembly, wheels and powertrain packaging zones | Wheel rotation and illustrative suspension/steering motion | Petrol-primary non-plug-in mild hybrid with electric assist. AI is advisory/read-only; rider controls steering, throttle and braking. |

## Shared presentation features

- Six selectable product models in one responsive WebGL scene.
- Orbit/zoom controls, reset view, motion play/pause, 0–100% timeline and exploded-view toggle.
- Procedural geometry generated locally in the browser; no paid API or paid asset dependency.
- Product-specific motion and engineering boundaries displayed beside each model.
- CDN dependency: Three.js and OrbitControls from jsDelivr; an internet connection is required to load the 3D engine. The HTML itself is static and can be hosted as a GitHub Pages file.
- The model is illustrative and deliberately avoids unsupported numeric performance claims.

## Evidence and engineering gates

1. **Requirements freeze:** confirm mission, use environment, operator roles, legal product class and design envelope for each product.
2. **Reference intake:** collect genuine product/component references only after per-file provenance and commercial/derivative/redistribution rights review.
3. **Parametric CAD:** replace illustrative meshes with dimensioned native CAD assemblies and controlled part identifiers.
4. **Engineering analysis:** load paths, kinematics, stability, thermal/electrical design, ingress, serviceability, human factors and hazard analysis as applicable.
5. **Simulation:** physics-based motion, collision, sensor forward models and relevant fault/OOD cases; record model assumptions and versions.
6. **Prototype and test:** build only after design reviews; instrument tests, record raw data, calibration, uncertainty and acceptance criteria.
7. **Manufacturing transfer:** drawings, GD&T, BOM, materials, tolerances, supplier qualification, process plan, inspection plan, service and end-of-life documentation.

## Safety and governance

- Safety-by-Design and Cybersecurity-by-Design apply to all six products.
- Human authority remains explicit wherever the product operates around people or vehicles.
- AI HOME does not replace certified life-safety equipment.
- SUV and scooter AI are advisory; they do not take control of vehicle dynamics.
- Sentinel is for authorised inspection, not enforcement or prohibited screening.
- Unknown, stale, missing or conflicting observations must remain UNKNOWN and trigger human review.
- Every claim must map to evidence. No test evidence means NOT YET VERIFIED.

## File and deployment

- Interactive studio: `showcase-4d.html`
- This record: `docs/PUI89_SIX_PRODUCT_REALISTIC_4D_BUILD_V1.md`
- Feature branch: `feat/pui89-six-product-realistic-4d-showcase-20261224`
- Publication is pending PR review/merge and GitHub Pages deployment. No live website change is claimed by this commit.
