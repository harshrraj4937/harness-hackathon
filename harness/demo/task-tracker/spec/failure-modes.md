# Failure Modes — task-tracker

## Failure definition (business terms)
The tracker exists to be trusted with someone's obligations. Failure = anything that
erodes that trust: silently losing a task, completing the wrong task, corrupting the
store, or accepting input it will later choke on. An error message is fine; a wrong
quiet success is the failure.

## F1 — duplicate task silently created
- **Emerged from:** E5
- **Business impact:** user sees double obligations, stops trusting the list
- **KKUU quadrant:** KK -> invariant (no two identical open titles)
- **Priority:** P1
- **Status:** mitigated (state.md#L1)

## F2 — wrong task completed on ambiguous reference
- **Emerged from:** E4, E6
- **Business impact:** worst trust failure — an obligation vanishes while undone
- **KKUU quadrant:** KU at discovery (resolution strategy unknown) -> researched -> KK
- **Priority:** P0
- **Status:** approach-chosen (spec/approaches.md#H1), mitigated (state.md#L2)

## F3 — store corrupted by interrupted write
- **Emerged from:** E1, E4
- **Business impact:** total data loss, unrecoverable trust loss
- **KKUU quadrant:** UK -> detection insufficient; promoted to invariant (atomic writes)
- **Priority:** P0
- **Status:** mitigated (state.md#L1)

## F4 — invalid date accepted, breaks list later
- **Emerged from:** E2, E3, E7
- **Business impact:** deferred crash: failure surfaces far from its cause
- **KKUU quadrant:** KK -> invariant (validate at boundary, never at read)
- **Priority:** P1
- **Status:** mitigated

## F5 — id recycled after completion
- **Emerged from:** E8
- **Business impact:** user's muscle memory (`done 1`) silently hits a new task -> F2 by another road
- **KKUU quadrant:** UK (would only be seen after the collision) -> invariant (monotonic counter)
- **Priority:** P1
- **Status:** mitigated (state.md#L3)

---

## UU stance
Atomic replace on every write + refusal-over-guess on every ambiguous input: an
unlisted surprise can abort an operation but cannot corrupt state or act on a guess.
