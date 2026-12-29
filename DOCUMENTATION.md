# Everyone Is Waiting: documentation

## The idea

Four conditions create a deadlock in an operating system. The one that matters here is circular wait: A holds what B needs, B holds what C needs, C holds what A needs. Nobody is doing anything wrong and nothing will ever finish.

In a company each part of the circle is visible to one manager, and looks reasonable. The circle itself is in nobody's report.

## How it works

1. **Parse.** `parse` splits the file at `##` headings. Names in brackets are other names for the same team.
2. **Read.** `read` replaces every team name with a marker, and "we", "us" and "our" with the author's marker. Patterns then look for waiting ("until X", "need ... from X", "X still has our ...", "in X's court"). Sentences saying the wait is over are skipped.
3. **Solve.** `stuck` lets everyone who can finish do so, again and again. Whoever is left is deadlocked. If a team needs A *or* B, either is enough.
4. **Find circles.** `circles` groups people who are all waiting, directly or not, for each other. The rest of the stuck people are listed as behind a circle.
5. **Try every decision.** `analyse` removes one wait at a time, solves again and counts who gets free.
6. **Who doesn't know?** A wait is "unsaid" if the team being waited for never mentions the team waiting.

## The files

| File | What it does |
|---|---|
| `deadlock/read.py` | `Update`, `Wait`, `parse`, `read` and the patterns |
| `deadlock/solve.py` | `stuck`, `circles`, `analyse`, `Move`, `Report` |
| `deadlock/web.py` | Entry point for the browser page |
| `deadlock/__main__.py` | Command line |
| `evals/cases.py`, `evals/run.py` | Labelled updates and scoring |
| `build_docs.py` | Copies the engine and the levels into `docs/`, and holds the price of each decision in the game. Tests fail if the copy is out of date |
| `docs/index.html` | The game, and the form for your own updates |

## Use it from Python

```python
from deadlock import Update, analyse

report = analyse([
    Update("Legal", "We can't sign until Finance confirms the cap."),
    Update("Finance", "Waiting for Legal."),
])
print(report.circles, [m.wait.waiter for m in report.best])
```

## Design decisions

- **Patterns, not a language model.** A false wait blames a team in front of its CEO. The patterns miss things, but each result comes with the sentence it was read from. On the held-out updates it invented none.
- **All equal options, never one "best".** Cutting any wait in a simple circle frees everybody, so the count can't choose. A person has to.
- **A chain is not a deadlock.** If the last team in line can finish, everyone will. The program stays quiet.
- **It runs locally.** Status updates are private.

## Limits

See "Where it fails" in the README. Also, it checks single decisions only: when two are needed, it shows the best first one. The page repeats the small `stuck` rule in JavaScript to run the game; everything else on the page comes from the Python code.

## What I would add next

1. Real updates, labelled by someone else.
2. A language model as a second reader, used only to suggest waits the patterns missed, each one confirmed by a person.
3. How long each wait has lasted, by comparing this week's updates with last week's.
