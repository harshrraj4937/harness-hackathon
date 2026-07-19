# Hackathon Submission — Harness Engineering

Built two things. One is the harness itself. One is proof it works.

---

## Repo 1 — The Harness Plugin

**[harshrraj4937/harness-hackathon](https://github.com/harshrraj4937/harness-hackathon)**

A model-agnostic harness engineering plugin: 8 skill files (one per stage), plain markdown + file conventions, zero model API calls. Works with Claude Code, Codex, Cursor, or a human — one adapter row in `references/provider-adapter.md`, no skill edits required.

### Pipeline

**Idea → Spec → Failure Discovery → Research → Architecture → Engineering → Eval → Deploy**

With a feedback loop from Deploy back to Failure Discovery. Loss = information: every production regression is appended to `state.md`, registered as a new failure mode, and lands as a new eval. The mistake's entire similarity class becomes unshippable.

### Plugin structure

```mermaid
graph TD
    ROOT[harness/] --> PLUGIN[.claude-plugin/plugin.json]
    ROOT --> SKILLS[skills/]
    ROOT --> REFS[references/]
    ROOT --> TMPL[templates/]
    ROOT --> DEMO[demo/task-tracker/]

    SKILLS --> SK1[using-harness/SKILL.md\nentrypoint + routing]
    SKILLS --> SK2[specification-harness]
    SKILLS --> SK3[failure-discovery-harness]
    SKILLS --> SK4[research-harness]
    SKILLS --> SK5[architecture-harness]
    SKILLS --> SK6[engineering-harness\n⭐ PROOF OF WORK]
    SKILLS --> SK7[evaluation-harness]
    SKILLS --> SK8[deployment-harness]

    REFS --> R1[kkuu-framework.md\n2x2 routing gate]
    REFS --> R2[loss-equals-information.md\nstate.md schema]
    REFS --> R3[provider-adapter.md\n🔑 only vendor-specific file]

    DEMO --> D1[spec/dataset.md\n8 ex · 50% adversarial]
    DEMO --> D2[spec/failure-modes.md\n5 business-defined modes]
    DEMO --> D3[spec/approaches.md\nH2 rejected: fuzzy match]
    DEMO --> D4[spec/adr/001]
    DEMO --> D5[src/tracker.py]
    DEMO --> D6[evals/run_evals.py\n8/8 green · exit non-zero on fail]
    DEMO --> D7[state.md\nL1·L2·L3 real ledger entries\n2 regression drills caught]
```

### Two cross-cutting invariants at every stage boundary

**KKUU gate** — a 2×2 routing decision required at every stage transition:

| Known/Known | Known/Unknown |
|-------------|---------------|
| Enforce as invariant | Research first |
| **Unknown/Known** | **Unknown/Unknown** |
| Add detection | Build fault tolerance |

**Provider adapter** — `references/provider-adapter.md` is the only vendor-specific file in the entire plugin. Swap one row to change provider. Zero skill edits.

### Engineering stage: 3 nested loops

`engineering-harness` is the proof-of-work stage. Every loop failure is appended to `state.md` with a required generalization. Read `state.md` at session start — a ledgered mistake never repeats.

```mermaid
flowchart TB
    subgraph L3["LOOP 3 — Deploy loop (full surface, not just touched files)"]
        subgraph L2["LOOP 2 — Developer vision loop (replay dataset.md simulated users)"]
            subgraph L1["LOOP 1 — Agentic coding loop"]
                S1[read state.md] --> S2[plan step]
                S2 --> S3[failing test]
                S3 --> S4[write code]
                S4 --> S5{independent\nverifier}
                S5 -->|fail| S2
                S5 -->|pass| S6[✅ step green]
            end
            S6 --> V{matches\ndataset\nvision?}
            V -->|no| FIX1[fix spec/plan]
            FIX1 --> S1
        end
        V -->|yes| D{real env\nregression?}
        D -->|yes| FIX2[fix harness]
        FIX2 --> S1
    end

    D -->|no| DONE[✅ all loops green]

    DONE --> LEDGER["state.md\nappend: symptom · root cause\nfix · GENERALIZATION · KKUU promotion"]
    LEDGER -->|"read at session start\nnever repeat ledgered mistake"| S1
```

### Results

- 8/8 evals green, exit non-zero on any failure
- 5/5 failure modes covered
- 2 live regression drills: reintroduced both rejected designs on purpose — eval harness caught both, named the exact broken trajectory step, blocked the ship

---

## Repo 2 — hope-v2: The Harness Running on a Real Project

**[harshrraj4937/hope-v2-harness-agent](https://github.com/harshrraj4937/hope-v2-harness-agent)**

A self-hosted AI personal assistant — **Telegram → Hermes FastAPI → LLM fallback chain → n8n** — rebuilt end-to-end through the harness pipeline. Free. On-prem. Model-agnostic. Runs on any Debian/Ubuntu machine.

### The core bug the harness found before a line of v2 was written

v1 defines `TOOLS` and receives `tool_call` JSON from the LLM — but there is no executor. "Remind me at 14:00" silently did nothing. Every time. That's a business failure, not a code error. The dataset trajectory exposed it.

### 6 failure modes discovered and fixed

| ID | Priority | Symptom | Fix |
|----|----------|---------|-----|
| F1 | P0 | Tools never executed | `executor.py`, pydantic-validated, real DB writes |
| F2 | P1 | Stateless per request | Postgres `sessions` table, per-user history across turns |
| F3 | P0 | All providers fail → Telegram retry flood | Always-200 webhook, graceful text fallback |
| F4 | P1 | Missing tool params → crash | Pydantic boundary validation, clarification reply |
| F5 | P1 | Spurious tool calls | System prompt discipline + F4 as backstop |
| F6 | P0 | No session isolation | `user_id` partition key, `FOR UPDATE` row lock |

Every failure mode traced to a dataset example. Every fix ledgered in `state.md` with a generalization. **10/10 tests green. No live LLM or DB required.**

---

## The insight

A harness you can't run is a poster. This one runs, fails honestly when sabotaged, and learns from every loss — which is the entire point of the abstraction.

Anything new the industry invents — loops, graphs, context, memory, sub-agents — slots under a stage. The pipeline never changes. That's what "abstraction that survives model churn" actually means.
