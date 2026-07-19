# The KKUU Gate (2x2 unknowns framework)

Applied at **every stage boundary**, not once per project. Fill the four quadrants
for the artifact you are about to hand to the next stage.

| | Known to us | Unknown to us |
|---|---|---|
| **We know it exists** | **KK — known knowns.** In the prompt/spec. Facts, decisions, invariants already made. | **KU — known unknowns.** Named problems without answers ("caching problem exists, unsolved"). Feed research-harness. |
| **We don't know it exists** | **UK — unknown knowns.** We'd recognize it if it fired, but haven't seen it. Feed observability: detection, logging, alerts. | **UU — unknown unknowns.** The pothole at speed. Cannot be listed — only survived. Feed fault tolerance, rollback, blast-radius limits. |

## How to use, per stage

- Dataset: KK = imagined users; KU = user behaviors we know we haven't covered;
  UK = behaviors we'd spot in logs; UU = why adversarial examples exist.
- Failure modes: quadrant is a routing decision — KK -> invariant, KU -> research,
  UK -> detection, UU -> tolerance.
- Plan: KKUU the plan itself before engineering starts.
- Post-deploy: every incident is a UU or UK graduating into KK. Record the promotion
  in `state.md`.

## The objective

**Not** to move everything into KK — impossible. The objective is to *acknowledge that
UU exists* and design so that hitting a pothole is survivable: ride slower where
potholes are likely (risk-scaled checkpoints), keep the brakes working (rollback),
and log every pothole you hit so the same stretch of road is KK next ride.

Filling this table is cheap (minutes). Skipping it is how "how did we not think of
that" happens — you did think of the mechanism, you just never ran it.
