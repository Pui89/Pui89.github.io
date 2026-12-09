# PUI89 Website Content & Evidence Standard v1.0

**Status:** Proposed public-content standard  
**Applies to:** Home, Products, six project detail pages, Shared AI Core, Evidence & Progress, English/Thai website and repository READMEs.

## 1. Information architecture
- **Home:** company positioning, concise portfolio preview, shared foundation, evidence transparency and contact.
- **Products:** six scannable cards. Each card includes project number/name, 1–2 sentence concept, 3–5 key capabilities, preliminary target dimensions, evidence maturity and a detail-page link.
- **Project details 01–06:** problem and intended user; concept; design envelope; operating environment; Input → perception/processing → uncertainty → human-reviewed output/safe state; technology architecture; limitations/non-goals; research and evaluation; evidence status; technical repository.
- **Shared AI Core:** common reusable infrastructure across six products, not product 07. Explain offline-first operation, perception, spatial reasoning, sensor fusion, uncertainty, safety contracts, model governance and evaluation.
- **Research & Evidence:** datasets, provenance/licence status, tests, metrics, validation records, limitations and next evidence gates.
- **About:** founder-led independent initiative, Thailand-founded, global collaboration.

## 2. Public product-card minimum
1. Official project number and name.
2. Short, plain-language concept statement.
3. Three to five differentiating capabilities, labelled as proposed where not evidenced.
4. Preliminary target dimensions with axis order and configuration.
5. One explicit maturity label and detail-page link.

## 3. Required transparency
Use a visible notice on the portfolio page and a shorter note on each project page:
> Product concepts, illustrations, capabilities and dimensions may represent proposed designs or preliminary engineering targets. They do not establish manufactured hardware, measured prototype data, certification, field readiness or validated performance.

Never convert a target into a measured specification. Never infer that software implementation proves physical capability.

## 4. Shared evidence vocabulary
- **PROPOSED:** concept or planned capability.
- **SPECIFIED:** requirements, interfaces, constraints and acceptance method documented.
- **IMPLEMENTED:** code or a defined software/control component exists in the repository.
- **TESTED:** a named test ran under stated conditions and a result was retained.
- **SIMULATED:** a documented scenario ran in a simulator or synthetic environment.
- **VALIDATED:** appropriate domain evidence supports the stated use and operating envelope.
- **CERTIFIED:** an applicable authorized certification has been issued.
- **NOT YET VERIFIED:** evidence is absent, incomplete or not checked.

Use the same status and meaning on the website and the corresponding GitHub README. Do not imply that a higher status follows automatically from a lower one.

## 5. Technical and safety boundaries
- Offline-first essential functions; cloud is optional, never required for essential stop/recovery.
- Explicit uncertainty and conservative safe states; human authorization for consequential actions.
- Driver/rider retain steering, braking and acceleration control.
- Privacy by design, data minimisation, visible sensor state and no remote camera activation by default.
- Commercial-use-only evidence and resource intake; exact licences/provenance must be reviewed.
- Do not claim production readiness, certification, guaranteed hazard detection or field performance without supporting evidence.

## 6. Synchronisation
The canonical portfolio baseline is `docs/PUI89_SIX_PRODUCT_CONCEPTS_AND_SHARED_ENGINEERING_BASELINE_V1.0.md`. Update the website, English/Thai website README and product repository README files from the same approved facts. If a project-specific source of truth changes, record the revision and update all public surfaces in one reviewable PR.

## 7. Release control
Website changes are proposed through a Draft PR. No main-branch edits, merge, GitHub Actions run or deployment is authorized by this document.
