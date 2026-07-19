---
name: deployment-harness
description: Stage 7. Use when evals are green and the artifact ships - wires monitoring, defines the human checkpoints, and routes every production regression back into failure-discovery as a new failure mode.
---

# Deployment Harness

Deployment is not the end of the pipeline; it is the **sensor** of the pipeline.
Production is the only environment where certain regressions are observable at all
(cross-pipeline staleness, real-user behavior, real data). The deploy harness turns
that exposure into information instead of embarrassment.

## Procedure

1. **Ship through the loop-3 discipline** of the engineering-harness (full-surface
   check, not touched-files check).
2. **Wire observability to the failure definition.** Monitor the business metrics
   from `spec/failure-modes.md`, not just uptime. If "user asked twice for a stored
   preference" is a failure, it must be detectable.
3. **Define human checkpoints deliberately.** Decide, per your business, where a
   human must verify before merge/ship — and record it. "Move fast, no review" is a
   valid recorded choice for an experiment; an *unrecorded* one is just a UU
   waiting to fire.
4. **Regression protocol.** When production misbehaves:
   - Reproduce via the environment + checkpoints kept by the engineering harness.
   - Append to `state.md` (loss = information).
   - **Register it as a new failure mode** in `spec/failure-modes.md` — this is the
     red feedback arrow; it re-enters the pipeline at stage 2, flows through
     research/architecture if needed, and lands as a new eval.
   - The mistake, and its similarity class, can now never ship again.

## Gate

- [ ] Monitoring maps 1:1 to business failure definitions
- [ ] Human checkpoint policy recorded (even if the policy is "none, experiment")
- [ ] At least one full regression drill executed: prod failure -> state.md ->
      new failure mode -> new eval
- [ ] Rollback path tested, not just written down

## Anti-patterns

- Treating a prod incident as shame to bury instead of a dataset example to keep.
- Monitoring only errors while the failure definition includes dissatisfaction/cost.
- Scoped post-deploy checks ("only what I changed") — the classic cross-pipeline trap.
