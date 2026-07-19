# The Harness — Hackathon Report

**Submission:** a model-agnostic harness-engineering plugin + working proof-of-work
**Author:** Harshraj · 2026-07-19
**Repo contents:** `harness/` (the plugin) · `tldraw-app/` (system design board) · `artifact.html` (interactive demo) · this report

---

## 0. TL;DR

One sentence: **a pipeline where loss = information — every failure is ledgered into
`state.md`, generalized into an invariant or eval, and can therefore never ship twice.**

It is not a document about harnesses. It is a harness. It runs. We sabotaged it twice
on purpose and it caught both attempts, naming the exact broken trajectory step.

```
evals: 8/8 examples green · 5/5 failure modes covered
drill 1 (rejected H2 fuzzy-match reintroduced)  -> E6 FAIL step 3: exit 0 != 1  -> BLOCKED
drill 2 (naive max+1 id derivation reintroduced) -> E8 FAIL step 3: missing 'added #2' -> BLOCKED
```

## 1. HLD

```
Idea -> Specification -> Failure Discovery -> Research -> Architecture
     -> Engineering -> Evaluation -> Deployment
              ^                                   |
              +--- loss = information ------------+
                   (every regression re-enters as a new failure mode)

cross-cutting, at EVERY stage boundary:
  KKUU GATE          KK->invariant  KU->research  UK->detection  UU->fault tolerance
  PROVIDER ADAPTER   the single model-specific seam
```

Seven stages plus the idea. The defining feature is the red arrow: deployment is the
pipeline's *sensor*, not its end. A production regression is reproduced, ledgered,
registered as a new failure mode, and lands as a new eval — the mistake's whole
similarity class becomes unshippable.

**Why this abstraction survives change** (the session's core demand): anything new the
industry invents — loops, graphs, context, memory, sub-agents — slots *under* a stage,
never beside the pipeline. Graphs? Under engineering. Context engineering? Under
architecture + engineering. New eval technique? Under evaluation. You extend a stage;
you never redesign the pipeline.

## 2. LLD

A superpowers-style plugin: 8 skill files + 3 references + 3 templates. Plain
markdown and file conventions — zero model API calls anywhere.

```
harness/
  .claude-plugin/plugin.json
  skills/
    using-harness/            entrypoint: routing, the two invariant rules
    specification-harness/    -> spec/dataset.md      (input/trajectory/output, >=25% adversarial)
    failure-discovery-harness/-> spec/failure-modes.md (business-defined, KKUU-routed, ranked)
    research-harness/         -> spec/approaches.md    (cross-domain, hypothesis-shaped, rejectable)
    architecture-harness/     -> spec/adr/             (collision matrix, recorded sacrifices, invariants)
    engineering-harness/      -> code + state.md       (3 nested loops — PROOF-OF-WORK STAGE)
    evaluation-harness/       -> evals/                (trajectory replay, per-failure-mode scoreboard)
    deployment-harness/       -> ship + monitor        (regressions routed back to stage 2)
  references/
    kkuu-framework.md         the 2x2 as a routing gate, not a slide
    loss-equals-information.md state.md schema: symptom/root-cause/fix/GENERALIZATION/KKUU-promotion
    provider-adapter.md       capability->feature table per agent (Claude Code/Codex/Cursor/human)
  templates/                  dataset.md · failure-modes.md · state.md
  demo/task-tracker/          the proof of work (below)
```

Every stage has a **gate** — a checklist the *next* stage can verify mechanically.
Two non-negotiable invariants span all stages:

1. **KKUU gate at every boundary.** Not a one-time classification — a routing
   decision per quadrant. The objective is never emptying UU (impossible); it is
   riding slower where potholes might be, with brakes (rollback, atomic writes,
   refuse-over-guess) that make surprises survivable.
2. **Ledger before fix.** Any loss appends to `state.md` first. Each entry must end
   with a *generalization* — the mechanism that kills the failure class, because
   instance fixes are if-elses and if-elses overfit. Agents read `state.md` at
   session start; a repeated ledgered mistake is by definition a harness bug.

**Engineering harness = 3 nested loops** (hundreds of sub-loops allowed, three majors):
Loop 1 agentic coding (state.md -> failing test -> code -> *independent* verifier);
Loop 2 developer vision (replay the simulated users: does it match the envisioned
input/trajectory/output?); Loop 3 deploy (full user surface, never just touched
files — the cross-pipeline stale-frontend regression is exactly what scoped checks
cannot catch). Blame order everywhere: **harness first, agent last.**

## 3. Model agnosticism — engineered, not claimed

The skills reference *capabilities* ("an independent context must verify"), never
vendors. `references/provider-adapter.md` maps each capability to each agent's
feature (sub-agent / second session / new chat / teammate). Supporting a new agent
is one table row and zero skill edits. That single seam is the whole vendor surface.

## 4. Proof of work — task-tracker built through the harness

Full artifact chain in `harness/demo/task-tracker/`:

| Stage | Artifact | Result |
|---|---|---|
| Specification | `spec/dataset.md` | 8 examples, 50% adversarial, KKUU'd |
| Failure discovery | `spec/failure-modes.md` | 5 modes from a *trust* failure definition (quiet wrong success > loud error) |
| Research | `spec/approaches.md` | cross-domain (databases, HCI, git refs, aviation); H2 fuzzy-match **rejected** with a reason |
| Architecture | `spec/adr/001-refuse-over-guess.md` | recorded sacrifice: keystrokes for trust; 4 invariants |
| Engineering | `src/tracker.py` + `state.md` | atomic writes, monotonic ids, refusal on ambiguity |
| Evaluation | `evals/run_evals.py` + `trajectories.json` | replays all 8 trajectories, names first divergent step, per-failure-mode scoreboard, exit non-zero |
| Deployment | regression drills | 2 executed (below) |

**The drills are the demonstration.** We deliberately re-introduced both rejected
designs:

- Drill 1: persisted `next_id` replaced with naive `max+1` → E8 failed at step 3,
  scoreboard showed F5 0/1 — proving E8 is the *only* guard for that class
  (a coverage fact we now know, ledgered in `state.md#L3`).
- Drill 2: refuse-on-ambiguity replaced with fuzzy pick-first (rejected H2) →
  E6 failed at step 3 with `exit 0 != 1` — the quiet-wrong-success caught at the
  exact trajectory step, ledgered in `state.md#L2`.

Both times the regression gate blocked shipping. Loss became information. Run it:

```
cd harness/demo/task-tracker && python3 evals/run_evals.py   # 8/8 green, exit 0
```

## 5. System design board & artifact

- `tldraw-app/` (`npm run dev`): three frames — HIGH-LEVEL pipeline with KKUU +
  adapter strips, ZOOM on the three engineering loops writing `state.md`, LOW-LEVEL
  repo tree. Everything in the low-level frame exists and runs.
- `artifact.html`: interactive — clickable stages with gates, the loop diagram, a
  terminal that replays the real captured eval run and the real drill failure.

## 6. Positioning against "philosophy-document" harnesses

A common failure mode of harness submissions (we reviewed one) is a single file of
imperatives: "never skip verification", "capture knowledge", "reduce uncertainty".
Correct values, zero mechanism — no schema for the knowledge, no owner for the
verification, no way to *fail*, and a thing that cannot fail cannot be trusted.

| property | values-document | this harness |
|---|---|---|
| KKUU | listed once | routing gate at every boundary |
| memory | "capture knowledge" | `state.md` schema + read-at-start rule + required generalization |
| verification | "mandatory" | deterministic runner, exits non-zero, names the divergent step |
| proof | none | 8/8 green + 2 caught sabotage drills |
| model-agnostic | claimed | single adapter seam, capability-mapped |

**A harness you can't run is a poster.** This one runs, fails honestly, and learns
from every loss — which is the entire point of the abstraction.
