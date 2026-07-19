---
name: engineering-harness
description: Stage 5, the proof-of-work stage. Use when the plan exists and code must be written - runs three nested loops (agentic-coding, developer-vision, deploy) and ledgers every loss into state.md so no fixed mistake is ever repeated.
---

# Engineering Harness

There can be hundreds of sub-loops, but only **three major loops**. Each inner loop
must be green before the outer one runs. Every loop failure is a *loss*, and
**loss = information**: it gets appended to `state.md` before anything else happens.

```
+---------------------------------------------------------+
| LOOP 3: deploy loop                                      |
|   +---------------------------------------------------+  |
|   | LOOP 2: developer-vision loop                     |  |
|   |   +---------------------------------------------+ |  |
|   |   | LOOP 1: agentic-coding loop                 | |  |
|   |   |  plan step -> code -> test -> independent   | |  |
|   |   |  verify -> repeat until green               | |  |
|   |   +---------------------------------------------+ |  |
|   |  does it match the input/trajectory/output vision?| |  |
|   +---------------------------------------------------+  |
|  full-surface regression check, not just touched files   |
+---------------------------------------------------------+
        any loop fails -> append state.md -> fix harness -> re-run
```

## Loop 1 — Agentic coding

- Load `state.md` FIRST. Never re-attempt anything the ledger marks fixed-differently.
- Take one plan step. Write the failing test (from the dataset trajectory or an
  invariant), write code, run tests.
- **Independent verification**: a fresh context (sub-agent, second model, or the
  eval runner) checks the diff against the plan step. Author-context "looks good"
  does not count.
- Checkpoint state so the next session resumes instead of restarting.

## Loop 2 — Developer vision

- Run the feature end-to-end as the simulated user from `spec/dataset.md` examples.
- Question is not "do tests pass" but "does this match what I envisioned" — input,
  trajectory, output, feel.
- Mismatch = loss. Ledger it, then fix the *stage that caused it* (often the spec,
  not the code).

## Loop 3 — Deploy

- Deploy to the real environment (dev/staging/prod per your risk appetite).
- **Check the whole user surface, not just touched files.** The classic loss: your
  loop validated M1 perfectly, and M1's deploy broke an untouched pipeline
  (stale frontend calling a changed backend). Scoped checks cannot catch
  cross-pipeline regressions.
- Loop ends only when the real environment shows no regression.

## The ledger rule (invariant)

On ANY loss, append to `state.md` (schema in `references/loss-equals-information.md`):
what failed, which loop caught it, root cause, the fix, and the **generalization** —
the harness change that prevents the whole class, not just the instance
(specific fixes overfit; general mechanisms transfer).

**Blame order:** harness first, agent last. If the agent underperforms, your context/
spec/loop is missing something. Find which component failed and fix *that*.

## Gate

- [ ] All three loops green
- [ ] Every loss during the run exists in `state.md` with a generalization
- [ ] Invariants from architecture-harness are asserted in tests
- [ ] An independent verifier (not the authoring context) signed off each step
