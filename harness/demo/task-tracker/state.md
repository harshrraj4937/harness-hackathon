# state.md — loss ledger for task-tracker

Append-only. Read me at every session start. Schema: harness/references/loss-equals-information.md

## L1 — first dataset draft was happy-path only            2026-07-19
- **Loop/stage:** specification-harness gate (25% adversarial minimum)
- **Symptom:** initial example sketch covered add/done/list success paths; zero
  trouble-seeking examples, so failure-discovery would have had nothing to mine
- **Root cause:** spec stage, not agent — the gate existed and fired
- **Fix:** E5-E8 added (duplicate, ambiguity, bad date, id reuse); 50% adversarial
- **Generalization:** gate already general; kept. Adversarial examples produced 4 of
  the 5 failure modes — evidence the 25% floor is load-bearing
- **KKUU promotion:** KU ("what abuse haven't we imagined") -> KK for 4 classes

## L2 — regression drill: H2 fuzzy-match completes the wrong task            2026-07-19
- **Loop/stage:** evaluation-harness regression drill (deployment gate requirement)
- **Symptom:** with resolve() switched to pick-first-match (the rejected H2),
  `done write` exited 0 and closed "write report" while the user could have meant
  "write email" — a quiet wrong success, the exact failure definition
- **Root cause:** would have been research stage accepting H2; drill proves eval E6
  catches it (step 3 named: `exit 0 != 1`)
- **Fix:** none needed — refuse-over-guess (H1/ADR-001) already shipped
- **Generalization:** INV2 (no mutation on non-zero exit) + E6 trajectory check now
  demonstrably guard the whole guess-instead-of-refuse class
- **KKUU promotion:** UK ("would we notice a wrong quiet success?") -> KK (E6 notices)

## L3 — regression drill: naive max+1 id derivation recycles ids            2026-07-19
- **Loop/stage:** evaluation-harness regression drill
- **Symptom:** with persisted next_id replaced by max(open ids)+1, completing #1 and
  adding a task reissued id #1; E8 failed at step 3 (`stdout missing 'added #2'`)
- **Root cause:** the tempting-but-wrong derivation any future refactor might
  reintroduce (it passes E1-E7!)
- **Fix:** restored persisted next_id counter (INV3)
- **Generalization:** E8 is the only guard for this class — scoreboard showed
  F5: 0/1 during the drill, proving no other example covers it. Coverage gap known
  and closed by exactly one eval; do not delete E8
- **KKUU promotion:** UU (silent id collision in future refactor) -> KK
