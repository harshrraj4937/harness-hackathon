# Loss = Information: the state.md ledger

Machine learning improves because every data point's loss updates the weights.
A harness improves the same way: **every failure updates the harness**. The update
medium is `state.md` — an append-only ledger at the project root.

## Rules

1. **Append before you fix.** The moment a loss is observed (test red, vision
   mismatch, deploy regression, scrapped attempt), write the entry. Fixing first
   and "documenting later" is how information evaporates.
2. **Read at session start.** Every agent session begins by reading `state.md`.
   An agent that repeats a ledgered mistake is a harness bug (the ledger entry
   was not generalizable enough) — fix the entry, not just the code.
3. **Generalize every entry.** The instance fix is an if-else; if-elses overfit.
   The generalization is the mechanism that kills the failure *class*
   (new invariant, new eval, new loop check, new stage rule).

## Entry schema

```markdown
## L<n> — <one-line title>            <date>
- **Loop/stage:** which loop or harness stage caught it
- **Symptom:** what was observed
- **Root cause:** which *component of the harness* actually failed (blame order:
  spec > plan > loop > context > agent)
- **Fix:** the instance-level change
- **Generalization:** the class-level mechanism added (invariant / eval / rule)
- **KKUU promotion:** e.g. "UU -> KK" — what quadrant this moved from/to
```

## Why append-only

The ledger doubles as the project's organizational memory. Infosys-scale process
maturity is nothing but thirty years of ledgered losses turned into mechanisms;
`state.md` is that, compressed to per-project and machine-readable. Deleting
entries deletes the only proof the mechanism is load-bearing.
