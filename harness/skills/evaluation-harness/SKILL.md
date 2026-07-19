---
name: evaluation-harness
description: Stage 6. Use after engineering loops are green - replays dataset.md trajectories against the built system and scores pass/fail per failure mode, machine-checkable, before anything ships.
---

# Evaluation Harness

The spec dataset was written before the system existed. Evaluation closes the circle:
**replay every input/trajectory/output example against the real system** and score it.
Trajectory scoring is the point — a wrong final answer with a scored trajectory tells
you *which step* broke.

## Procedure

1. **Mechanize the dataset.** Convert `spec/dataset.md` examples into a runnable
   fixture (`evals/trajectories.json` or equivalent): input command(s), expected
   trajectory checkpoints, expected output/state.
2. **Build a replay runner** (`evals/run_evals.*`). For each example it must report:
   - final-state pass/fail
   - per-step trajectory pass/fail (first divergent step named)
   - which failure mode(s) the example guards -> per-failure-mode scoreboard
3. **Score business metrics, not just correctness**, wherever the failure definition
   demands it (consistency across repeated runs, token/cost budgets, latency).
4. **Regression gate:** the runner must exit non-zero on any failure. Wire it into
   CI/pre-deploy. Every future `state.md` entry should add or strengthen an eval —
   that is how the ledger becomes enforcement instead of documentation.

## Gate

- [ ] Every dataset example replays (or is explicitly marked manual-only with reason)
- [ ] Scoreboard maps examples -> failure modes; no failure mode has zero coverage
- [ ] Runner is deterministic and exits non-zero on failure
- [ ] Evals run green on the current build

## Anti-patterns

- Testing only final states — you lose the ability to localize the broken step.
- Eval set frozen forever — it must grow with every ledgered loss.
- Human-judgment evals where a machine check exists (keep humans for taste, not diffing).
