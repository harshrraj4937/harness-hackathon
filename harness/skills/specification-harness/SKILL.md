---
name: specification-harness
description: Stage 1. Use before any design or code - simulates real users to produce spec/dataset.md with input/trajectory/output examples, so you see the end product before it exists.
---

# Specification Harness

You want to **view your end product before it is built**. Not a plan — a dataset of
imagined use. Coding from a one-paragraph idea produces beautiful code that does the
wrong thing.

## Procedure

1. **Simulate users.** Write 20-200 examples (scale to project size) of a real user
   using the finished product. Each example is three parts:
   - **Input** — exactly what the user says/does.
   - **Trajectory** — the ordered steps the system should take (step 1, step 2, ...).
     Trajectory is what makes failures debuggable: when output is wrong you can point
     at the step that broke, not just the wrong final state. For non-agentic systems,
     trajectory = state transitions.
   - **Output** — the end state that counts as success.
2. **Recruit domain judgment.** You can imagine inputs for any domain; you cannot
   imagine correct trajectories outside your domain. Where the trajectory needs
   expertise you lack (medical, legal, ...), mark it `NEEDS-EXPERT` rather than
   inventing it.
3. **Deliberately include trouble.** Write examples where the user *will* cause
   problems: ambiguity, contradictions, scale, repetition. These seed stage 2.
4. **Write `spec/dataset.md`** using `templates/dataset.md`.

## Gate (must pass before failure-discovery-harness)

- [ ] >= 20 examples (or justified smaller number for a mini-run), each with all
      three parts
- [ ] At least 25% of examples are adversarial / trouble-seeking
- [ ] KKUU table filled for the dataset itself (what user behavior do we know we
      haven't imagined?)
- [ ] `NEEDS-EXPERT` markers where trajectories exceed your domain judgment

## Anti-patterns

- Asking the model "write me a spec" with no examples — output will be generic and vague.
- Only happy-path examples — the dataset's job is to make failure modes *emerge*.
- Trajectories written after the code exists — that is documentation, not specification.
