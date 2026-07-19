---
name: using-harness
description: Entrypoint for the harness pipeline. Use when starting any project or feature - routes work through the 8 harness stages, enforces the KKUU gate at every stage boundary, and enforces the state.md loss=information ledger.
---

# Using the Harness

A harness is not a workflow. It is an **abstraction that survives change**: anything new
the industry invents (loops, graphs, context, memory, sub-agents) slots *under* a harness
stage, never *beside* the pipeline. You never redesign the pipeline; you extend a stage.

## The pipeline

```
Idea -> Specification -> Failure Discovery -> Research -> Architecture
     -> Engineering -> Evaluation -> Deployment
                            ^                      |
                            +---- loss = information (regressions become
                                  new failure modes, ledgered in state.md)
```

Each stage is its own skill. Invoke them in order. A stage may loop internally as many
times as needed, but it may only hand off to the next stage through its **gate**.

| Stage | Skill | Produces | Gate to pass |
|---|---|---|---|
| 1 | specification-harness | `spec/dataset.md` | >= 20 input/trajectory/output examples + KKUU table |
| 2 | failure-discovery-harness | `spec/failure-modes.md` | every failure mode traced to a dataset example, business-defined |
| 3 | research-harness | `spec/approaches.md` | >= 1 hypothesis-shaped approach per failure mode, cross-domain sources |
| 4 | architecture-harness | `spec/adr/` | collisions between approaches resolved as recorded trade-offs; invariants listed |
| 5 | engineering-harness | code + `state.md` | 3 loops green, every loss ledgered |
| 6 | evaluation-harness | `evals/` | dataset trajectories replay green; per-failure-mode scores |
| 7 | deployment-harness | shipped artifact | monitoring wired; regression path back to stage 2 documented |

## Two hard rules (non-negotiable invariants)

1. **KKUU gate.** Before leaving any stage, fill the 2x2 for that stage's output:
   known-knowns, known-unknowns, unknown-knowns, unknown-unknowns. See
   `references/kkuu-framework.md`. The goal is never to empty the UU quadrant —
   it is to *ride slower where the potholes might be*: name where surprises can
   still come from and what the fault-tolerant behavior is when they do.

2. **Loss = information.** Any failure, regression, or scrapped attempt MUST be
   appended to `state.md` before you continue. See
   `references/loss-equals-information.md`. An agent reading `state.md` must never
   repeat a mistake that ledger already contains a fix for. Read `state.md` at the
   start of every session.

## Model agnosticism

Nothing in this plugin calls a model API. Every skill is plain markdown consumed by
whatever coding agent you run (Claude Code, Codex, Cursor, opencode, a human).
Provider-specific glue lives in exactly one place: `references/provider-adapter.md`.
New agent comes out tomorrow -> write one adapter table row, zero skill changes.

## Red flags

| Thought | Reality |
|---|---|
| "Small feature, skip spec" | Small features regress big systems. Run stages 1-2 in miniature (even 5 examples). |
| "The agent is bad at this" | The harness is bad at this. Fix the harness stage, ledger it, retry. |
| "I'll remember this failure" | You won't; the next session's agent definitely won't. Write state.md NOW. |
| "New technique X changes everything" | X goes *under* a stage. Which stage? Put it there. |
