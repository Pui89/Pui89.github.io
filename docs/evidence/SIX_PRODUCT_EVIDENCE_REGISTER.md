# PUI89 Six-Product Evidence Register

Purpose: a machine-readable, auditable register for the six active PUI89 products. This is a blank control template, not evidence that any dataset, model, experiment, or product has been completed or validated.

## Use rules

- One row represents one product at one pipeline stage. Keep the original rows; add a new dated row or versioned register when an audit history is needed rather than silently overwriting prior evidence.
- Allowed status values: `NOT_STARTED`, `IN_PROGRESS`, `BLOCKED`, `PASS`, `FAIL`, `NOT_APPLICABLE`.
- `PASS` requires a durable evidence ID and a reviewer. For `NOT_APPLICABLE`, explain the technical reason in `notes` and obtain review.
- Commercial-use rights must be explicitly verified for every data, model, tool, image, video, and other resource. Unclear, non-commercial, research-only, or personal-use terms are a block; do not acquire, train on, publish, or merge that resource.
- Record provenance and SHA-256 hashes or an immutable manifest for every acquired file or dataset version. Do not store private, restricted, or very large source files in this CSV.
- Screen origin/control relationships against PUI89's restrictions. If origin or control cannot be established, mark the gate unverified and block use pending review.
- Labels must be human-reviewed where labels are required. A label schema, reviewer, and review date are mandatory before a label stage can pass.
- Dataset splits must prevent leakage across related images, videos, sites, sessions, devices, or subjects as applicable. Preserve the split manifest.
- Training and evaluation rows must identify exact code/model versions, configurations, datasets, protocols, and run artifacts. Never report a metric without its test-set and protocol reference.
- A workflow target is not a completed result. Do not change status based on plans, model availability, downloaded files without rights review, or unverified claims.

## Pipeline stages

1. **approved_data_rights** — Verify source, ownership, licence and explicit commercial-use permission.
2. **source_provenance** — Record original URL/provider, acquisition date, source identity and file hashes.
3. **label_review** — Record label schema, annotator/reviewer and adjudication; mark N/A only with rationale.
4. **leakage_safe_split** — Record grouping logic and train/validation/test manifest; prevent source/scene leakage.
5. **training** — Record code commit, model/version, configuration, compute environment and run ID.
6. **evaluation** — Record frozen test set, protocol, metrics, baselines and failure analysis.
7. **documented_results** — Link reproducible report, artifacts, limitations and reviewer sign-off.

## Initial state

All 42 product-stage rows are deliberately initialized as `NOT_STARTED`; rights and origin checks are `NOT_VERIFIED` / `NOT_REVIEWED`. This records the absence of verified evidence in this register, not a claim that no work exists elsewhere.

## Register

```csv
product_id,product_name,pipeline_stage,stage_requirement,status,evidence_id,source_or_artifact_url,source_owner,acquired_or_run_date,licence_name,licence_url,commercial_use_verified,china_origin_screen,sha256_or_manifest,label_schema_or_protocol,reviewer,review_date,notes
"COCONUT","Coconut Harvest AI","approved_data_rights","Verify source, ownership, licence and explicit commercial-use permission","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"COCONUT","Coconut Harvest AI","source_provenance","Record original URL/provider, acquisition date, source identity and file hashes","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"COCONUT","Coconut Harvest AI","label_review","Record label schema, annotator/reviewer and adjudication; mark N/A only with rationale","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"COCONUT","Coconut Harvest AI","leakage_safe_split","Record grouping logic and train/validation/test manifest; prevent source/scene leakage","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"COCONUT","Coconut Harvest AI","training","Record code commit, model/version, configuration, compute environment and run ID","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"COCONUT","Coconut Harvest AI","evaluation","Record frozen test set, protocol, metrics, baselines and failure analysis","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"COCONUT","Coconut Harvest AI","documented_results","Link reproducible report, artifacts, limitations and reviewer sign-off","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SENTINEL","PUI89 All-Terrain Inspection Robot (Sentinel)","approved_data_rights","Verify source, ownership, licence and explicit commercial-use permission","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SENTINEL","PUI89 All-Terrain Inspection Robot (Sentinel)","source_provenance","Record original URL/provider, acquisition date, source identity and file hashes","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SENTINEL","PUI89 All-Terrain Inspection Robot (Sentinel)","label_review","Record label schema, annotator/reviewer and adjudication; mark N/A only with rationale","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SENTINEL","PUI89 All-Terrain Inspection Robot (Sentinel)","leakage_safe_split","Record grouping logic and train/validation/test manifest; prevent source/scene leakage","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SENTINEL","PUI89 All-Terrain Inspection Robot (Sentinel)","training","Record code commit, model/version, configuration, compute environment and run ID","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SENTINEL","PUI89 All-Terrain Inspection Robot (Sentinel)","evaluation","Record frozen test set, protocol, metrics, baselines and failure analysis","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SENTINEL","PUI89 All-Terrain Inspection Robot (Sentinel)","documented_results","Link reproducible report, artifacts, limitations and reviewer sign-off","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"HOME","AI Home Safety Robot","approved_data_rights","Verify source, ownership, licence and explicit commercial-use permission","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"HOME","AI Home Safety Robot","source_provenance","Record original URL/provider, acquisition date, source identity and file hashes","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"HOME","AI Home Safety Robot","label_review","Record label schema, annotator/reviewer and adjudication; mark N/A only with rationale","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"HOME","AI Home Safety Robot","leakage_safe_split","Record grouping logic and train/validation/test manifest; prevent source/scene leakage","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"HOME","AI Home Safety Robot","training","Record code commit, model/version, configuration, compute environment and run ID","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"HOME","AI Home Safety Robot","evaluation","Record frozen test set, protocol, metrics, baselines and failure analysis","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"HOME","AI Home Safety Robot","documented_results","Link reproducible report, artifacts, limitations and reviewer sign-off","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"NOMAD","AI Mobile Assistant Robot (NOMAD)","approved_data_rights","Verify source, ownership, licence and explicit commercial-use permission","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"NOMAD","AI Mobile Assistant Robot (NOMAD)","source_provenance","Record original URL/provider, acquisition date, source identity and file hashes","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"NOMAD","AI Mobile Assistant Robot (NOMAD)","label_review","Record label schema, annotator/reviewer and adjudication; mark N/A only with rationale","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"NOMAD","AI Mobile Assistant Robot (NOMAD)","leakage_safe_split","Record grouping logic and train/validation/test manifest; prevent source/scene leakage","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"NOMAD","AI Mobile Assistant Robot (NOMAD)","training","Record code commit, model/version, configuration, compute environment and run ID","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"NOMAD","AI Mobile Assistant Robot (NOMAD)","evaluation","Record frozen test set, protocol, metrics, baselines and failure analysis","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"NOMAD","AI Mobile Assistant Robot (NOMAD)","documented_results","Link reproducible report, artifacts, limitations and reviewer sign-off","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SUV","PUI89 AI Global SUV","approved_data_rights","Verify source, ownership, licence and explicit commercial-use permission","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SUV","PUI89 AI Global SUV","source_provenance","Record original URL/provider, acquisition date, source identity and file hashes","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SUV","PUI89 AI Global SUV","label_review","Record label schema, annotator/reviewer and adjudication; mark N/A only with rationale","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SUV","PUI89 AI Global SUV","leakage_safe_split","Record grouping logic and train/validation/test manifest; prevent source/scene leakage","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SUV","PUI89 AI Global SUV","training","Record code commit, model/version, configuration, compute environment and run ID","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SUV","PUI89 AI Global SUV","evaluation","Record frozen test set, protocol, metrics, baselines and failure analysis","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SUV","PUI89 AI Global SUV","documented_results","Link reproducible report, artifacts, limitations and reviewer sign-off","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SCOOTER","AI Step-Through Scooter","approved_data_rights","Verify source, ownership, licence and explicit commercial-use permission","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SCOOTER","AI Step-Through Scooter","source_provenance","Record original URL/provider, acquisition date, source identity and file hashes","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SCOOTER","AI Step-Through Scooter","label_review","Record label schema, annotator/reviewer and adjudication; mark N/A only with rationale","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SCOOTER","AI Step-Through Scooter","leakage_safe_split","Record grouping logic and train/validation/test manifest; prevent source/scene leakage","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SCOOTER","AI Step-Through Scooter","training","Record code commit, model/version, configuration, compute environment and run ID","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SCOOTER","AI Step-Through Scooter","evaluation","Record frozen test set, protocol, metrics, baselines and failure analysis","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
"SCOOTER","AI Step-Through Scooter","documented_results","Link reproducible report, artifacts, limitations and reviewer sign-off","NOT_STARTED","","","","","","","NOT_VERIFIED","NOT_REVIEWED","","","","",""
```
