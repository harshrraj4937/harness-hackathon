# Provider Adapter — the model-agnostic seam

The entire harness is markdown + file conventions. No skill references a model,
an API, or a vendor feature. Everything provider-specific is confined to this one
file. Supporting a new agent = adding one row + one thin mapping. Zero skill edits.

## Capability mapping

| Harness concept | Claude Code | Codex CLI | Cursor | opencode / other | Bare human |
|---|---|---|---|---|---|
| Skill discovery | plugin skills / SKILL.md | AGENTS.md links to skills/ | .cursor/rules pointer | system prompt include | read the file |
| Independent verifier (loop 1) | sub-agent / Agent tool | second session, clean context | new chat, no history | second model via CLI | teammate review |
| Session-start ledger read | CLAUDE.md: "read state.md first" | AGENTS.md same line | rules file same line | prompt preamble | habit |
| Checkpointing | conversation resume + git | git + state.md | git + state.md | git + state.md | git |
| Eval regression gate | hook / CI | CI | CI | CI | CI |

## Installation per provider

- **Claude Code:** install `harness/` as a plugin; skills auto-discovered.
- **Any AGENTS.md-style agent:** add to AGENTS.md:
  `Before any work read state.md, then follow harness/skills/using-harness/SKILL.md.`
- **No-tooling fallback:** the skills are human-readable procedures; run them by hand.

## Design rule

If you are tempted to use a provider-exclusive feature inside a skill, don't.
Express the *capability* in the skill ("an independent context must verify"), and
map the capability to the feature here. That is what makes new-model-Tuesday a
one-row change instead of a rewrite — the abstraction survives the churn.
