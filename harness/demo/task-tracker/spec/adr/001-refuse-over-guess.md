# ADR 001 — Refuse-over-guess as a system invariant

**Status:** accepted

## Context
Two approaches touched the same nerve: H1 (refuse ambiguous `done` refs) and the F1
mitigation (refuse duplicate open titles). Both trade user convenience for trust.
A fuzzy/forgiving alternative (H2) was on the table.

## Decision
Elevate refusal to a system invariant: **when input is ambiguous or conflicting, the
tracker exits non-zero with actionable candidates and touches nothing.** Applies to
`done` resolution, duplicate `add`, and date validation (reject at boundary).

## Sacrifice (recorded, business-signed)
Users retype occasionally. We sacrifice keystrokes for the guarantee that the store
never mutates on a guess. For a trust-product, wrong-quiet-success costs more than
any retype (see failure definition).

## Consequences
- Invariants for the engineering harness: INV1 atomic writes only; INV2 no mutation
  on non-zero exit; INV3 monotonic ids; INV4 validate at boundary.
- Architecture: single-module CLI (modular monolith in miniature) — store, resolver,
  commands as functions; no service split warranted by any approach.
- Every invariant gets an eval assertion (trajectory checks in evals/).
