"""Find who can never move, why, and which single decision frees the most people."""
from dataclasses import dataclass

from .read import Update, Wait, read


@dataclass
class Move:
    wait: Wait
    frees: list[str]


@dataclass
class Report:
    waits: list[Wait]
    stuck: list[str]        # nobody here can move, however long they wait
    circles: list[list[str]]
    behind: list[str]       # not in a circle, but waiting for someone who is
    unaware: list[Wait]     # the person being waited for never mentions it
    moves: list[Move]       # best first

    @property
    def best(self) -> list[Move]:
        """All the moves that free the most people. They are equal here and rarely equal in real life."""
        return [m for m in self.moves if m.frees and len(m.frees) == len(self.moves[0].frees)]


def stuck(people: list[str], waits: list[Wait]) -> list[str]:
    """Everyone who can finish eventually does. Whoever is left is deadlocked. 'A or B' needs only one of them."""
    free: set[str] = set()
    while True:
        now = {p for p in people if all(any(t in free for t in w.on) for w in waits if w.waiter == p)}
        if now == free:
            return [p for p in people if p not in free]
        free = now


def circles(people: list[str], waits: list[Wait]) -> list[list[str]]:
    """Groups in which everyone is waiting, directly or not, for everyone else."""
    held = set(stuck(people, waits))
    ahead = {p: {t for w in waits if w.waiter == p for t in w.on if t in held} for p in held}

    def reach(start: str) -> set[str]:
        seen, todo = set(), [start]
        while todo:
            for t in ahead[todo.pop()] - seen:
                seen.add(t)
                todo.append(t)
        return seen

    far = {p: reach(p) for p in held}
    out, done = [], set()
    for p in people:
        if p in held and p not in done and p in far[p]:
            group = {q for q in held if q in far[p] and p in far[q]}
            done |= group
            out.append(_in_order(p, group, ahead))
    return out


def _in_order(start: str, group: set[str], ahead: dict[str, set[str]]) -> list[str]:
    order, here = [start], start
    while len(order) < len(group):
        nexts = sorted((ahead[here] & group) - set(order)) or sorted(group - set(order))
        here = nexts[0]
        order.append(here)
    return order


def analyse(updates: list[Update]) -> Report:
    people, waits = [u.who for u in updates], read(updates)
    held = stuck(people, waits)
    loops = circles(people, waits)
    inside = {p for c in loops for p in c}
    moves = []
    for w in waits:
        if w.waiter in held:
            after = set(stuck(people, [x for x in waits if x is not w]))
            moves.append(Move(w, [p for p in held if p not in after]))
    moves.sort(key=lambda m: -len(m.frees))
    text = {u.who: u for u in updates}
    unaware = [w for w in waits if len(w.on) == 1 and w.said_by == w.waiter and not _mentions(text[w.on[0]], text[w.waiter])]
    return Report(waits, held, loops, [p for p in held if p not in inside], unaware, moves)


def _mentions(update: Update, other: Update) -> bool:
    return any(n.lower() in update.text.lower() for n in [other.who, *other.aliases])
