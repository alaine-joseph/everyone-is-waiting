import re

from deadlock import Update, read
from evals.cases import DEV, HELD, TEAMS


def edges(author, text):
    waits = read([Update(t, text if t == author else "") for t in TEAMS])
    return {(w.waiter, t) for w in waits for t in w.on}


def keyword_baseline(author, text):
    """'waiting' or 'blocked' in the text, plus every team it names."""
    if not re.search(r"wait|block", text, re.I):
        return set()
    return {(author, t) for t in TEAMS if t != author and re.search(rf"\b{t}\b", text)}


def score(cases, method, show=False):
    hit = said = true = exact = 0
    for author, text, want in cases:
        got, want = method(author, text), set(want)
        hit, said, true, exact = hit + len(got & want), said + len(got), true + len(want), exact + (got == want)
        if show and got != want:
            print(f"  {author}: {text}\n     want {sorted(want)}\n     got  {sorted(got)}")
    return hit, said, true, exact


if __name__ == "__main__":
    import sys
    for name, cases in (("development", DEV), ("held out", HELD))[: 1 if "--dev" in sys.argv else 2]:
        print(name)
        for label, method in (("engine", edges), ("keyword check", keyword_baseline)):
            hit, said, true, exact = score(cases, method, show=method is edges)
            print(f"  {label}: exact {exact}/{len(cases)}, waits found {hit}/{true}, invented {said - hit}")
