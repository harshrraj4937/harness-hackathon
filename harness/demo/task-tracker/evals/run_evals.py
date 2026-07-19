#!/usr/bin/env python3
"""Evaluation harness runner: replays spec dataset trajectories against tracker.py.

Per example: runs each step in a clean temp dir, checks exit code + stdout at every
trajectory checkpoint (first divergent step is named), then asserts final state.
Prints a per-failure-mode scoreboard. Exits non-zero on any failure (regression gate).
"""
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
TRACKER = os.path.join(HERE, "..", "src", "tracker.py")


def run_step(argv, cwd):
    proc = subprocess.run([sys.executable, TRACKER] + argv,
                          cwd=cwd, capture_output=True, text=True, timeout=30)
    return proc.returncode, proc.stdout


def check_step(step, code, out):
    if code != step.get("exit", 0):
        return f"exit {code} != {step.get('exit', 0)}"
    if "stdout_contains" in step and step["stdout_contains"] not in out:
        return f"stdout missing {step['stdout_contains']!r}"
    if "stdout_not_contains" in step and step["stdout_not_contains"] in out:
        return f"stdout unexpectedly contains {step['stdout_not_contains']!r}"
    if "stdout_order" in step:
        pos = -1
        for needle in step["stdout_order"]:
            i = out.find(needle)
            if i < 0:
                return f"stdout missing {needle!r}"
            if i < pos:
                return f"{needle!r} out of order"
            pos = i
    return None


def check_final(expect, cwd):
    path = os.path.join(cwd, "tasks.json")
    store = {"tasks": []}
    if os.path.exists(path):
        with open(path, encoding="utf-8") as f:
            store = json.load(f)
    opens = [t for t in store["tasks"] if t["status"] == "open"]
    if "open_count" in expect and len(opens) != expect["open_count"]:
        return f"open_count {len(opens)} != {expect['open_count']}"
    if "titles_open" in expect:
        titles = [t["title"] for t in opens]
        if titles != expect["titles_open"]:
            return f"open titles {titles} != {expect['titles_open']}"
    if "task_due" in expect:
        want = expect["task_due"]
        match = [t for t in opens if t["title"] == want["title"] and t["due"] == want["due"]]
        if not match:
            return f"no open task {want['title']!r} with due {want['due']}"
    return None


def main():
    with open(os.path.join(HERE, "trajectories.json"), encoding="utf-8") as f:
        suite = json.load(f)

    guard_results = {}
    failed = 0
    for ex in suite["examples"]:
        verdict = None
        with tempfile.TemporaryDirectory() as cwd:
            for n, step in enumerate(ex["steps"], 1):
                code, out = run_step(step["argv"], cwd)
                err = check_step(step, code, out)
                if err:
                    verdict = f"step {n} ({' '.join(step['argv'])}): {err}"
                    break
            if verdict is None:
                err = check_final(ex.get("final_state", {}), cwd)
                if err:
                    verdict = f"final state: {err}"
        status = "PASS" if verdict is None else "FAIL"
        if verdict:
            failed += 1
        print(f"{status}  {ex['id']:3} {ex['title']}" + (f"  -> {verdict}" if verdict else ""))
        for g in ex["guards"]:
            guard_results.setdefault(g, []).append(verdict is None)

    print("\nfailure-mode scoreboard:")
    for fm in sorted(guard_results):
        oks = guard_results[fm]
        print(f"  {fm}: {sum(oks)}/{len(oks)} guarding examples green")
    total = len(suite["examples"])
    print(f"\n{total - failed}/{total} examples green")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
