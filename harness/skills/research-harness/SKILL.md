---
name: research-harness
description: Stage 3. Use after failure-modes.md exists - literature review plus cross-domain first-principles thinking to produce hypothesis-shaped approaches per failure mode in spec/approaches.md.
---

# Research Harness

For every known-unknown failure mode, the world has probably already attacked the
underlying problem — often in a different field. Your job: find those attacks, cross
domains, and shape them into testable hypotheses. Think research engineer *and*
business owner at once.

## Procedure

1. **Per KU failure mode, do a literature pass.** Papers, engineering blogs,
   postmortems. Question: "how has the world solved <underlying problem>?" — not
   "what do AI-agent people do."
2. **Cross domains deliberately.** Memory-storage failure? Ask cognitive science how
   humans store memories. Caching failure? Ask what caused caching to be invented.
   The interaction (multiplication, not addition) of fields produces the non-obvious
   approaches. Go first-principles: what is the *fundamental* problem beneath this
   failure mode?
3. **Shape approaches as hypotheses** — clinical-trial style:
   `H<n>: if we do <approach>, failure mode F<m> stops appearing in dataset examples
   <list>, measured by <metric>.` A hypothesis you cannot reject is not a hypothesis.
   One failure mode may spawn many hypotheses (1-to-N); that's healthy.
4. **Write `spec/approaches.md`**: per failure mode, sources consulted, candidate
   approaches, and each approach's KKUU (what don't we know about this fix?).

## Gate

- [ ] Every KU failure mode has >= 1 hypothesis-shaped approach
- [ ] At least one approach cites a domain outside your project's home field
- [ ] Every hypothesis names its accept/reject measurement
- [ ] Approaches that could collide with each other are flagged for architecture-harness

## Anti-patterns

- "Ask the model to design a hypothesis" with no failure modes or dataset as context —
  guaranteed vague.
- Literature review limited to your own subfield.
- Approaches without a rejection condition — those are opinions, not experiments.
