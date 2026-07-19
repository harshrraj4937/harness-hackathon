---
name: architecture-harness
description: Stage 4. Use after approaches.md exists - resolves collisions between approaches as recorded trade-offs (ADRs), derives components, invariants, and edge cases, and produces the build plan.
---

# Architecture Harness

Approaches are independent; systems are not. Fixing caching can regress memory.
Architecture is where collisions become **recorded business trade-offs** — cost,
gain, sacrifice — and where approaches crystallize into components, invariants,
and a plan.

## Procedure

1. **Collision matrix.** For every pair of accepted approaches: independent,
   synergistic, or colliding? Colliding pairs need a decision.
2. **Resolve collisions as ADRs** (`spec/adr/NNN-title.md`): context, options,
   the trade-off taken (what was sacrificed and why — this is a business decision;
   if it needs the business owner, ask, don't guess), consequences.
3. **Derive from the surviving approach set:**
   - **Components/services** — the units of the system
   - **Invariants** — non-negotiables the system must always obey (these become
     eval assertions in stage 6 and loop checks in stage 5)
   - **Edge cases** — carried into the dataset as new examples if missing
   - **Continuous checks** — what CI must re-verify forever
4. **Choose the architecture style** (modular monolith, microservices, ...) only
   now — with dataset + failures + approaches as context the choice is nearly
   forced, not fashionable.
5. **Write the plan** the engineering-harness will execute. KKUU the plan itself.

## Gate

- [ ] Collision matrix covers all approach pairs
- [ ] Every collision has an ADR with an explicit sacrifice
- [ ] Invariants list exists and is referenced by the plan
- [ ] Plan steps map to components; components map back to approaches; approaches
      map back to failure modes (full traceability chain)

## Anti-patterns

- Picking the architecture first and back-filling justification.
- Resolving a trade-off silently — an unrecorded sacrifice resurfaces as a UU failure.
- Plans that mention components no approach called for (gold-plating).
