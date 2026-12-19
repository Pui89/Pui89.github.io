# PUI89 Agent Operating Rules

When asked to audit GitHub Actions or optimize workflow cost, follow
[the PUI89 Workflow Agent Guide](docs/PUI89_WORKFLOW_AGENT_GUIDE.md).

Default to read-only inspection. Do not modify workflows, run or rerun Actions,
change billing or repository settings, alter permissions, or merge PRs unless
the user gives separate, explicit approval for that specific action.

Use the dependency-free static inventory:
`python3 tools/pui89_workflow_audit.py`

Never claim cost savings from YAML alone. Correlate findings with measured
GitHub Actions job durations and billing usage. Preserve security and required
checks. Do not use paid APIs, metered services, cloud GPUs, or models/providers
with unclear or Chinese origin.

## Research topic naming and scope control

For any research, portfolio, product-page or website-content change involving research topics, use the [PUI89 Research Topic Reference Policy](docs/PUI89_RESEARCH_TOPIC_REFERENCE_POLICY.md) and its linked Canonical 12-Topic Registry as the only naming and scope authority. Do not copy topic names or scopes from historical commits, archived files, old branches or prior PRs. Verify exact topic ID, product mapping and canonical title before editing. If uncertain or inconsistent, stop and resolve against the registry; do not invent a replacement or alias. Update English and Thai content together. A source edit is not a deployment confirmation.
