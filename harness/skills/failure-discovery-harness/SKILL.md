---
name: failure-discovery-harness
description: Stage 2. Use after dataset.md exists - extracts business-defined failure modes (not just errors) from the dataset and ranks them, producing spec/failure-modes.md.
---

# Failure Discovery Harness

A failure is **not an error**. A failure is any violation of a business metric:
wrong final state, unsatisfied user, hallucinated output, inconsistent results,
wasted tokens, re-asking for a preference already stored. Define failure in your
project's business terms first, then hunt for instances.

## Procedure

1. **Define "failure" for this project.** One paragraph. What does the business
   consider bad? (Reliability? Trust? Cost? Latency? Data loss?)
2. **Walk the dataset.** For every example in `spec/dataset.md`, ask: where in this
   trajectory can the system betray that definition? Each answer is a candidate
   failure mode F1, F2, F3...
3. **Classify each failure mode** with the KKUU 2x2:
   - KK: we know it and know the fix -> goes straight to architecture as an invariant
   - KU: we know it exists, no fix yet -> primary input to research-harness
   - UK: we'd recognize it if it fired but haven't seen it -> needs detection/observability
   - UU: unknown surprises -> demands fault tolerance, not prediction
4. **Rank by business priority**, not technical interest. An airline answers a tweet
   in minutes; a pothole complaint waits years. Same bug, different failure priority.
5. **Write `spec/failure-modes.md`** using `templates/failure-modes.md`.

## Gate

- [ ] Failure definition written in business terms
- [ ] Every failure mode cites the dataset example(s) it emerged from
- [ ] Every failure mode carries a KKUU quadrant and a priority
- [ ] At least one entry acknowledges the UU quadrant with a fault-tolerance stance

## Anti-patterns

- Failure list = exception list. Errors are a subset; dissatisfaction is a failure too.
- Failure modes invented in a vacuum instead of extracted from dataset trajectories.
- Skipping priority because "we'll fix everything" — you won't; that's why trade-offs exist.
