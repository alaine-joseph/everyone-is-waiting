import itertools
import random
from pathlib import Path

import pytest

import build_docs
from deadlock import Update, Wait, analyse, circles, parse, read, stuck
from evals.cases import DEV, HELD
from evals.run import edges, score

ROOT = Path(__file__).parent.parent


def load(name):
    return analyse(parse((ROOT / f"examples/{name}.md").read_text(encoding="utf-8")))


def test_launch():
    r = load("launch")
    assert r.circles == [["Legal", "Finance", "Product"]] and r.behind == ["Marketing", "Support"]
    assert len(r.moves[0].frees) == 5


def test_hiring_leaves_the_free_team_out():
    r = load("hiring")
    assert r.circles == [["Engineering", "Security", "HR", "Finance", "Sales"]]
    assert r.behind == ["Support"] and "Design" not in r.stuck


def test_two_circles_and_an_either_or():
    r = load("two-circles")
    assert [set(c) for c in r.circles] == [{"Research", "Safety", "Infrastructure", "Finance"}, {"Legal", "Partnerships"}]
    assert len(r.stuck) == 9
    assert next(w for w in r.waits if w.waiter == "Product").on == ("Legal", "Design")
    assert set(r.moves[0].frees) == set(r.stuck) - {"Legal", "Partnerships"}


def simulate(people, waits, rng):
    """Let people finish one at a time in random order until nobody can."""
    done = set()
    while True:
        ready = [p for p in people if p not in done and all(set(w.on) & done for w in waits if w.waiter == p)]
        if not ready:
            return set(people) - done
        done.add(rng.choice(ready))


def test_solver_agrees_with_a_simulation():
    rng = random.Random(7)
    for _ in range(1500):
        people = list("ABCDEF")[: rng.randint(2, 6)]
        waits = [Wait(p, tuple(rng.sample([q for q in people if q != p], rng.randint(1, min(2, len(people) - 1)))), p, "")
                 for p in people for _ in range(rng.choice([0, 1, 1, 2]))]
        held = set(stuck(people, waits))
        assert held == simulate(people, waits, rng)
        inside = [p for c in circles(people, waits) for p in c]
        assert len(inside) == len(set(inside)) and set(inside) <= held and bool(inside) == bool(held)


def test_an_open_chain_is_not_a_deadlock():
    r = analyse([Update("A", "Waiting for B."), Update("B", "Waiting for C."), Update("C", "All good.")])
    assert len(r.waits) == 2 and r.stuck == [] and r.moves == []


def test_the_other_side_does_not_know():
    r = analyse([Update("Legal", "Waiting for Finance."), Update("Finance", "Books are closed.")])
    assert [(w.waiter, w.on) for w in r.unaware] == [("Legal", ("Finance",))]


def test_other_names_for_a_team():
    (w,) = read(parse("## Legal\nWaiting for Omar to reply.\n\n## Finance (Omar, the CFO)\nBusy."))
    assert w.on == ("Finance",)


@pytest.mark.parametrize("text", ["", "All good.", "Waiting for the weather.", "Waiting for Legal.", "We <1> need <2>."])
def test_nothing_to_find(text):
    assert read([Update("Legal", text), Update("Finance", "")]) == []


def test_invents_nothing_on_the_labelled_updates():
    for cases in (DEV, HELD):
        hit, said, _, _ = score(cases, edges)
        assert said == hit


def test_page_runs_the_same_code():
    for f in build_docs.FILES:
        assert (ROOT / "docs/deadlock" / f).read_bytes() == (ROOT / "deadlock" / f).read_bytes(), "run python build_docs.py"
    assert (ROOT / "docs/levels.js").read_text(encoding="utf-8") == build_docs.levels(), "run python build_docs.py"


def test_every_level_can_be_won():
    for name, _, moves in build_docs.LEVELS:
        updates = parse((ROOT / f"examples/{name}.md").read_text(encoding="utf-8"))
        people, waits = [u.who for u in updates], read(updates)
        wins = [c for c in itertools.combinations(waits, moves) if not stuck(people, [w for w in waits if w not in c])]
        assert wins and stuck(people, waits)


def test_equal_moves_are_all_offered():
    assert [m.wait.waiter for m in load("launch").best] == ["Legal", "Finance", "Product"]


def test_every_wait_in_a_level_has_a_price():
    for name, _, _ in build_docs.LEVELS:
        waits = read(parse((ROOT / f"examples/{name}.md").read_text(encoding="utf-8")))
        price = build_docs.PRICE[name]
        assert all(f"{w.waiter}>{w.on[0]}" in price or w.waiter in price for w in waits)
        assert {k.split(">")[0] for k in price} == {w.waiter for w in waits}


def test_the_real_outages_are_loops():
    assert [set(c) for c in load("google-2019").circles] == [{"Network", "Engineers", "Tools"}]
    assert set(load("facebook-2021").stuck) == {"Network", "Engineers", "Tools", "DNS", "Users"}


def test_our_tools_means_the_tools_team():
    (w,) = read(parse("## Engineers\nWe can't debug this without our internal Tools.\n## Tools\nFine."))
    assert (w.waiter, w.on) == ("Engineers", ("Tools",))
