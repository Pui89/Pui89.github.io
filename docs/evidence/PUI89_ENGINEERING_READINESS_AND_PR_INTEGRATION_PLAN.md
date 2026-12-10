# PUI89 Engineering Readiness & Draft-PR Integration Plan

**Document status:** IMPLEMENTED as a documentation baseline; NOT a verification of product implementation, testing, validation, certification, manufacturing readiness, or customer acceptance.  
**Baseline:** 10 December 2026  
**Portfolio rule:** Six active products; Shared AI Core is common infrastructure, not a seventh product.

## 1. Purpose and decision rule

This document provides one cross-product readiness view and a safe integration sequence for the open website Draft PRs. It complements, and does not replace, the machine-readable Six-Product Evidence Register proposed in PR #740.

Use these evidence labels consistently:

- **PROPOSED** — an idea or candidate direction, not yet a requirement.
- **SPECIFIED** — a written requirement, architecture, interface, or test plan exists.
- **IMPLEMENTED** — the identified code or hardware change exists at a cited revision.
- **TESTED** — a reproducible test was run against stated criteria and its result is recorded.
- **VALIDATED** — evidence demonstrates the intended use under representative conditions, with limitations and reviewer sign-off.
- **CERTIFIED** — a named competent authority issued a valid certificate for the stated scope.

A label may only be promoted when its evidence ID, revision, date, protocol, result, and reviewer are recorded. A website paragraph, concept rendering, third-party benchmark, downloaded file, simulation, or successful software setup is not by itself product validation.

## 2. Portfolio readiness baseline

The following is a conservative documentation baseline. It does not infer completion from open Draft PRs. Product-specific specifications exist across the project documentation, but their current completeness and implementation status must be verified against each product repository and its evidence records before any higher status is claimed.

| Product | Product-specific evidence focus | Current public-facing baseline | Next evidence deliverable | Safety / acceptance boundary |
|---|---|---|---|---|
| Coconut Harvest AI | Bunch/fruit perception; four maturity classes; harvest readiness distinct from colour; ground-based crane-arm reachability; orchard records | SPECIFIED in product documentation; implementation and physical performance NOT VERIFIED by this matrix | Dataset specification, expert-reviewed label guide, reachability test protocol, baseline evaluation and failure analysis | Ground-based machine; no tree climbing; human authorizes harvest; AI has no direct cutter/actuator authority |
| PUI89 Sentinel | Terrain/obstacle perception, foothold and body-state estimation, recovery, inspection mission records | Product direction SPECIFIED; robot hardware and integrated autonomy NOT VERIFIED | Terrain/obstacle taxonomy, sensor and safety interface specification, repeatable simulation and supervised field-test protocol | M4 scope limited to balance, obstacle/terrain handling and recovery; no unsupported hazardous-material or X-ray claims |
| AI HOME | Indoor common-area perception, event detection, privacy controls, local alerts and sensor health | Product direction SPECIFIED; integrated hardware and real-world performance NOT VERIFIED | Privacy threat model, event taxonomy, consent/data-retention policy, false-alarm and missed-event test protocol | No face identification, enforcement, or private-room surveillance; privacy shutter and local control boundaries |
| AI NOMAD | Person/obstacle awareness, side-by-side and follow behaviour, crowd handling, manual handling and safe stop | Design direction SPECIFIED in draft documentation; physical integration and mobility testing NOT VERIFIED | Camera/LiDAR coverage and blind-spot plan, payload/stability requirements, safe-stop and crowd scenario test protocol | Human-supervised mobility; safe stop on uncertainty; no claim that six cameras provide blind-spot-free 360° coverage |
| PUI89 AI Global SUV | Road/hazard perception, advisory warnings, vehicle health and read-only interfaces | Product and AI direction SPECIFIED; vehicle platform, sensor integration and road validation NOT VERIFIED | Dataset specification, hazard taxonomy, route/site leakage-safe evaluation, calibration and abstention protocol | Driver retains all control; AI advisory only; no steering, throttle or brake command path; vehicle targets are not achieved specifications |
| PUI89 AI Step-Through Scooter | Road/obstacle and flood-risk perception, rider alerts, powertrain/vehicle health where supported | Product direction SPECIFIED; integrated scooter and road validation NOT VERIFIED | Rider/road hazard taxonomy, sensor placement and environmental test plan, alert usability and false-alarm evaluation | Petrol-primary Mild Hybrid with electric assist; advisory-only AI; flood-depth target is not verified capability |

**Global baseline for every product:** dataset rights, source provenance, origin/control, hashes, annotation quality, leakage-safe splits, training runs, evaluation reports, reproducibility and reviewer sign-off remain NOT VERIFIED here unless a specific evidence record is linked. Do not claim “ready to train” merely because a model or dataset candidate has been identified.

## 3. Cross-product engineering gates

A product may advance only through evidence-backed gates:

1. **Requirements** — approved use cases, out-of-scope behaviours, measurable acceptance criteria and hazard analysis.
2. **Architecture** — sensor/data flow, compute assumptions, interfaces, privacy/security boundaries, failure handling and human authority.
3. **Resource rights and provenance** — commercial-use permission, source ownership, exact revision, origin/control review, privacy review and immutable manifest/hash.
4. **Data quality** — label schema, qualified human review, class coverage, ambiguity handling, representative conditions and leakage-safe splits.
5. **Baseline implementation** — pinned code/model/configuration, environment record and repeatable run instructions.
6. **Software testing** — unit/integration tests, edge cases, performance and regression results.
7. **Simulation** — scenario coverage, simulator limitations and sim-to-real gap explicitly recorded; simulation is not physical validation.
8. **Hardware integration** — interface checks, sensor calibration, thermal/power/environmental constraints and independent safety mechanisms.
9. **Controlled physical testing** — risk assessment, test site, supervision, stop conditions, raw logs and incident/failure records.
10. **Representative validation** — independent or qualified review, representative operating conditions, statistical limits and known failure modes.
11. **Certification / production readiness** — applicable standards, authority, manufacturing controls, serviceability and quality system evidence.
12. **Release approval** — Founder approval for public claims, release, deployment, procurement or external commitments.

## 4. Evidence package required for every PASS

Every PASS must point to a durable record containing, as applicable:

- Evidence ID; product; requirement and acceptance criterion.
- Source URL/provider, owner, licence and explicit commercial-use determination.
- Origin/control and privacy/security screening.
- Acquisition date, exact revision, SHA-256 or immutable manifest.
- Label schema, annotator/reviewer, adjudication and review date.
- Grouping/split manifest preventing leakage across scenes, sites, routes, sessions, devices or subjects.
- Code commit, model identifier/revision, configuration, environment and run ID.
- Frozen test set, protocol, baselines, metrics, uncertainty/calibration, class-wise errors and failure analysis.
- Raw logs/artifact links, limitations, reviewer and sign-off date.

A missing rights, provenance, origin, privacy or safety record is a HOLD. Unclear commercial rights or prohibited origin/control is not eligible for training or release.

## 5. Draft PR overlap audit (website repository)

Filename overlap was checked from GitHub's changed-file lists on 10 December 2026. Overlap is not automatically a defect, but these PRs must not be merged independently without a fresh base comparison and content-level conflict review.

| Draft PR | Scope | Overlap / integration finding | Recommended handling |
|---|---|---|---|
| #740 | Machine-readable 42-row evidence register | Adds the register as a standalone file; no filename overlap with the other listed PRs | Keep as the canonical row-level evidence control; align this overview with it |
| #745 | Bilingual portfolio / six-product and 12-system website update | Shares all product pages and both homepages with #752; shares Coconut pages and README files with #755 | Integrate after #752/#767/#771/#755 content is reconciled; do not merge blindly |
| #752 | Bilingual evidence roadmap and NOMAD identity alignment | Overlaps the product-page set in #745; overlaps NOMAD files in #767 and SUV files in #771 | Treat as broad integration layer; compare carefully with the more focused product PRs |
| #755 | Coconut Harvest AI v3 architecture and README links | Overlaps README files and Coconut pages with #745 | Preserve the detailed architecture and link; reconcile shared-page edits before integration |
| #767 | NOMAD suitcase form, six cameras and Walk Together | Overlaps the two NOMAD pages in #752 | Prefer this focused NOMAD design content after checking it against the latest Founder-approved NOMAD form and dimensions |
| #771 | SUV Deep Emerald Blue signature-colour direction | Overlaps the two SUV pages in #745 and #752 | Keep colour explicitly proposed until Founder approval and physical sample testing; reconcile page changes before merge |

### Safe integration sequence

1. Freeze the intended content and product requirements; do not merge any PR as-is solely because it is marked Draft.
2. Compare each branch with the current main and rebase/rebuild integration branches from the latest main where required.
3. Resolve overlapping page edits in focused product order: Coconut (#755), NOMAD (#767), SUV (#771), then the broad portfolio/evidence alignment (#752 and #745).
4. Keep #740 as the independent evidence-register proposal; ensure its status vocabulary and fields remain consistent with this document.
5. Run link, HTML structure, bilingual parity, metadata, navigation, and prohibited-claim checks on the final integrated tree.
6. Open one or more reviewable Draft PRs with explicit file scope and test results. No automatic merge, main-branch write, or deployment.

This sequence is a proposed integration plan, not a statement that these PRs have been rebased, merged, or deployed.

## 6. Release and operating constraints

- Six active products only. Shared AI Core is shared infrastructure, not an extra product.
- Preserve product-specific safety boundaries and Founder ownership of brand, product direction and IP.
- Commercial-use-only resources; screen origin/control and provenance before use. No Kaggle.
- No paid APIs, subscriptions, cloud GPUs, procurement, or deployment without explicit approval.
- No unapproved GitHub Actions or workflow changes.
- Draft PRs only until the Founder separately approves merge or deployment.
- Keep all claims honest: Proposed, Specified, Implemented, Tested, Validated and Certified are not interchangeable.

## 7. Immediate next actions

- [ ] Review and approve the six product acceptance criteria and safety boundaries.
- [ ] Link each product's authoritative requirements and architecture documents.
- [ ] Populate evidence IDs and reviewers in the 42-row register; do not convert blank rows to PASS.
- [ ] Audit commercial rights and provenance for every candidate dataset/model/tool before acquisition or training.
- [ ] Produce product-specific baseline protocols and test reports.
- [ ] Reconcile overlapping Draft PRs using the sequence above.
- [ ] Obtain Founder approval before merge, release, procurement or deployment.

**Current conclusion:** PUI89 has a documented six-product engineering programme and an actionable evidence/integration framework. This document does not establish trained PUI89 models, approved training datasets, completed annotation, integrated hardware, test results, field validation, certification, manufacturing readiness or customer acceptance.
