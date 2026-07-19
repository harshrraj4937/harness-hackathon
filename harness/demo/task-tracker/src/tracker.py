#!/usr/bin/env python3
"""task-tracker — proof-of-work demo for the engineering-harness.

Invariants (spec/adr/001-refuse-over-guess.md):
  INV1 atomic writes only (temp file + os.replace)
  INV2 no store mutation on non-zero exit
  INV3 monotonic ids via persisted next_id, never derived from live tasks
  INV4 validate input at the boundary, never at read time
"""
import argparse
import datetime
import json
import os
import sys
import tempfile

STORE = "tasks.json"


def load_store(path=STORE):
    if not os.path.exists(path):
        return {"next_id": 1, "tasks": []}
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def save_store(store, path=STORE):
    # INV1: crash at any instant leaves old state or new state, never a torn file
    fd, tmp = tempfile.mkstemp(dir=os.path.dirname(os.path.abspath(path)), suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(store, f, indent=1)
        os.replace(tmp, path)
    except BaseException:
        if os.path.exists(tmp):
            os.unlink(tmp)
        raise


def valid_date(s):
    try:
        datetime.date.fromisoformat(s)
        return True
    except ValueError:
        return False


def open_tasks(store):
    return [t for t in store["tasks"] if t["status"] == "open"]


def cmd_add(args):
    if args.due is not None and not valid_date(args.due):
        print(f"invalid date: {args.due} (expected YYYY-MM-DD)")
        return 1
    store = load_store()
    for t in open_tasks(store):
        if t["title"] == args.title:
            print(f"duplicate of #{t['id']}")
            return 1
    task = {"id": store["next_id"], "title": args.title, "status": "open", "due": args.due}
    store["next_id"] += 1  # INV3
    store["tasks"].append(task)
    save_store(store)
    print(f"added #{task['id']}")
    return 0


def resolve(store, ref):
    """H1: exact id first, then unique open-title prefix. >1 match -> refuse."""
    candidates = open_tasks(store)
    if ref.isdigit():
        exact = [t for t in candidates if t["id"] == int(ref)]
        if exact:
            return exact, None
    matches = [t for t in candidates if t["title"].startswith(ref)]
    if not matches:
        return [], f"no open task matches '{ref}'"
    return matches, None


def cmd_done(args):
    store = load_store()
    matches, err = resolve(store, args.ref)
    if err:
        print(err)
        return 1
    if len(matches) > 1:
        ids = ", ".join(f"#{t['id']} {t['title']}" for t in matches)
        print(f"ambiguous: '{args.ref}' matches {ids}")
        return 1  # INV2: store untouched
    matches[0]["status"] = "done"
    save_store(store)
    print(f"done #{matches[0]['id']}")
    return 0


def cmd_list(args):
    store = load_store()
    tasks = store["tasks"] if args.all else open_tasks(store)
    tasks = sorted(tasks, key=lambda t: (t["due"] is None, t["due"] or "", t["id"]))
    for t in tasks:
        due = f"  (due {t['due']})" if t["due"] else ""
        mark = "x" if t["status"] == "done" else " "
        print(f"[{mark}] #{t['id']} {t['title']}{due}")
    return 0


def main(argv=None):
    p = argparse.ArgumentParser(prog="tracker")
    sub = p.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("add")
    a.add_argument("title")
    a.add_argument("--due", default=None)
    a.set_defaults(fn=cmd_add)
    d = sub.add_parser("done")
    d.add_argument("ref")
    d.set_defaults(fn=cmd_done)
    l = sub.add_parser("list")
    l.add_argument("--all", action="store_true")
    l.set_defaults(fn=cmd_list)
    args = p.parse_args(argv)
    return args.fn(args)


if __name__ == "__main__":
    sys.exit(main())
