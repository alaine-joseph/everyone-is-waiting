import argparse
import sys
from pathlib import Path

from . import analyse, parse


def main() -> int:
    p = argparse.ArgumentParser(prog="deadlock", description="Find the people who are all waiting for each other.")
    p.add_argument("file", type=Path, help="status updates, each under a '## Team (Other name)' heading")
    updates = parse(p.parse_args().file.read_text(encoding="utf-8"))
    if len(updates) < 2:
        print("Need at least two updates, each under a '## Team' heading.", file=sys.stderr)
        return 2
    r = analyse(updates)
    for w in r.waits:
        print(f"  {w.waiter} -> {' or '.join(w.on)}   \"{w.quote}\"")
    if not r.stuck:
        print(f"\nNobody is deadlocked. {len(r.waits)} waits, and all of them can end.")
        return 0
    for c in r.circles:
        print(f"\nCIRCLE: {' -> '.join([*c, c[0]])}")
    if r.behind:
        print(f"STUCK BEHIND IT: {', '.join(r.behind)}")
    for w in r.unaware:
        if w.waiter in r.stuck:
            print(f"UNSAID: {w.on[0]}'s update never mentions that {w.waiter} is waiting for them.")
    best = r.best
    if best:
        print(f"\nONE DECISION FREES {len(best[0].frees)} OF {len(r.stuck)}. Any of these would do it:")
        for m in best:
            print(f"  - {m.wait.waiter} goes ahead without {' or '.join(m.wait.on)}")
        print("Which one is safe to skip is your call. This only counts who gets unstuck.")
    else:
        print("\nNo single decision frees anyone. It takes at least two.")
    return 1


if __name__ == "__main__":
    sys.exit(main())
