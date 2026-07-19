# Approaches — task-tracker

## F2 — wrong task completed on ambiguous reference (P0, was KU)

**Literature pass (cross-domain, first principles):** the underlying problem is
*reference resolution under ambiguity* — older than software.
- Databases: primary keys exist because natural keys collide.
- HCI (Norman, error design): confirmation beats undo; refusal beats confirmation
  when cost of wrong action is high and retry is cheap.
- Unix `git checkout <prefix>`: refuses ambiguous refs and lists candidates —
  battle-tested for two decades.
- Aviation checklists: on ambiguous instrument reading, cross-check, never guess.

**H1:** if `done <ref>` resolves by exact-id first, then unique-title-prefix, and
**refuses** (exit 1, candidates listed) when >1 match, F2 stops appearing in E4/E6,
measured by eval trajectory checks. *(accepted — evals green)*

**H2 (rejected):** fuzzy-match and pick highest score. Rejected: silent wrong pick is
exactly the failure definition; score thresholds overfit.

**Collision flag:** H1 (refuse ambiguity) vs F1 fix (refuse duplicate titles) —
synergistic: unique open titles make title-prefix resolution *more* decisive.
Recorded in adr/001.

## F3 — interrupted write (P0)

**Sources:** databases again — WAL and rename-based commits; POSIX `rename(2)`
atomicity guarantee.

**H3:** if every store write goes temp-file + `os.replace` (atomic on POSIX), then
a kill at any instant leaves either old state or new state, never a torn file.
Measured by: E1/E4 state checks + code inspection invariant. *(accepted)*

## F5 — id recycling (P1)

**H4:** if the id counter is persisted (`next_id`) and never derived from
`len(tasks)` or `max(id)+1` of *live* tasks, ids are monotonic across completions.
Measured by E8. *(accepted; the naive `max+1` variant was deliberately introduced in
a regression drill and caught by E8 — see state.md#L3)*
