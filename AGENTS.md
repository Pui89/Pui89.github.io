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


## Agent Skills, Agents, MCP and Plugins reuse rule

Before creating any new Agent Skill, AI Agent, MCP server, plugin, agent workflow or multi-agent orchestrator, search the nine designated upstream repositories and follow the [PUI89 Agent Skills, Agents, MCP & Plugins Reuse Policy](https://github.com/Pui89/Pui89/blob/main/docs/PUI89_AGENT_SKILLS_REUSE_POLICY_V1.0.md).

Verify provenance, exact version/commit, licence and commercial rights, dependencies, security, permissions, data handling, privacy, compatibility, maintenance and total cost. Record whether to reuse, adapt, reference only or reject. Build only when a documented gap remains.

Do not install, download, execute, connect, deploy, create accounts, enable services, purchase or incur metered usage without explicit user approval. Do not use tools/models/dependencies of Chinese or unclear origin under PUI89's current sourcing constraint. Use read-only inspection, least privilege, human approval for consequential actions, and branch-plus-PR workflow. Never edit the default branch directly or auto-merge.
