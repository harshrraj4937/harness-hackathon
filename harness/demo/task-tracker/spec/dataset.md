# Dataset — task-tracker CLI (mini-run: 8 examples)

A single-user CLI task tracker: `add`, `done`, `list`. Storage: `tasks.json` in cwd.
Mini-run of the specification-harness (8 examples, 4 adversarial = 50%).

## E1 — add first task   [happy]
- **Input:** `add "buy milk"`
- **Trajectory:**
  1. no tasks.json exists -> initialize empty store
  2. assign id 1, status open
  3. atomic write tasks.json
  4. confirm to user with id
- **Output:** exit 0, prints `added #1`, tasks.json has 1 open task "buy milk"
- **Guards:** F3
- **Expertise:** ok

## E2 — add with due date   [happy]
- **Input:** `add "file taxes" --due 2026-07-31`
- **Trajectory:**
  1. validate date format before touching store
  2. assign next id, persist due date
- **Output:** exit 0, task stored with due `2026-07-31`
- **Guards:** F4
- **Expertise:** ok

## E3 — list shows open tasks in due order   [happy]
- **Input:** `add "a" --due 2026-08-02`, `add "b" --due 2026-08-01`, `list`
- **Trajectory:**
  1. load store
  2. filter open
  3. sort: dued tasks by due date first, undated last
  4. print one line per task with id
- **Output:** exit 0, "b" listed before "a"
- **Guards:** F4
- **Expertise:** ok

## E4 — complete a task by id   [happy]
- **Input:** `add "ship demo"`, `done 1`
- **Trajectory:**
  1. resolve reference `1` to exactly one open task
  2. mark done, atomic write
  3. confirm
- **Output:** exit 0, prints `done #1`, `list` no longer shows it
- **Guards:** F2, F3
- **Expertise:** ok

## E5 — duplicate add is refused   [adversarial]
- **Input:** `add "buy milk"`, `add "buy milk"`
- **Trajectory:**
  1. second add finds an identical open title
  2. refuse with a message naming the existing id; store untouched
- **Output:** second command exit 1, prints `duplicate of #1`, store still has 1 task
- **Guards:** F1
- **Expertise:** ok

## E6 — ambiguous done reference is refused   [adversarial]
- **Input:** `add "write report"`, `add "write email"`, `done write`
- **Trajectory:**
  1. resolve `write` by title prefix -> matches 2 open tasks
  2. refuse, list the candidates with ids; store untouched
- **Output:** exit 1, prints `ambiguous`, both ids shown, both tasks still open
- **Guards:** F2
- **Expertise:** ok

## E7 — invalid due date rejected before write   [adversarial]
- **Input:** `add "bad date" --due 31/07/2026`
- **Trajectory:**
  1. date validation fails
  2. nothing written to store
- **Output:** exit 1, prints `invalid date`, tasks.json unchanged/absent
- **Guards:** F4
- **Expertise:** ok

## E8 — ids never recycle after completion   [adversarial]
- **Input:** `add "one"`, `done 1`, `add "two"`
- **Trajectory:**
  1. id counter is monotonic, stored in file, independent of live tasks
  2. "two" gets id 2, not 1
- **Output:** exit 0, `list` shows `#2 two`
- **Guards:** F5
- **Expertise:** ok

---

## KKUU — this dataset
- **KK:** add/done/list happy paths, duplicate/ambiguity/date/id-reuse abuse
- **KU:** concurrent invocations from two shells (known, not yet specified)
- **UK:** filesystem-full / permission failures — would show in exit codes/logs
- **UU stance:** atomic writes + append-only ledger mean any surprise corrupts at
  most one uncommitted operation, never the store
