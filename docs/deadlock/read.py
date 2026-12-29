"""Read plain updates and work out who is waiting for whom."""
import re
from dataclasses import dataclass, field


@dataclass(frozen=True)
class Wait:
    waiter: str
    on: tuple[str, ...]  # more than one name means any one of them would do
    said_by: str
    quote: str


@dataclass
class Update:
    who: str
    text: str
    aliases: list[str] = field(default_factory=list)


def parse(document: str) -> list[Update]:
    """`## Finance (Omar, the CFO)` headings: the brackets hold other names people use for that team."""
    parts = re.split(r"(?m)^##\s+(.+?)\s*$", document)
    out = []
    for head, body in zip(parts[1::2], parts[2::2]):
        m = re.match(r"(.+?)\s*\((.+)\)$", head)
        out.append(Update(m[1] if m else head, body.strip(), [a.strip() for a in m[2].split(",")] if m else []))
    return out


ONE = r"(?:the |either |both |any of |one of |someone (?:in|from) )*<\d+>(?: team)?"
MANY = rf"(?P<{{0}}>{ONE}(?:(?:, {ONE})*,? (?:and|or) {ONE})?)"
T = MANY.format("on")       # who is being waited for
S = MANY.format("who")      # who is waiting
GAP = r"(?:(?!<\d+>)[^.;!?]){0,60}?"
ADV = r"(?: (?:still|now|also|just|currently|both|all))*"

STUCK = (r"(?:wait(?:ing|s)?|blocked|stuck|held up|on hold|paused|stalled|parked|frozen|pending|awaiting|chasing|depend(?:s|ent|ing)?|"
         r"hing(?:es|ing)|holding(?: off)?)")
WAITS = [re.compile(p, re.I) for p in (
    rf"(?:{S}(?: (?:is|are|has been|have been|'s|'re))?{ADV} )?\b{STUCK}\b{GAP}\b(?:on|for|by|from|with|behind|until|till)\b{GAP}{T}",
    rf"\b(?:awaiting|pending|chasing)\b{GAP}{T}",
    rf"(?:{S}{ADV} )?\b(?:needs?|requires?|missing|lacks?)\b{GAP}\bfrom {T}",
    rf"(?:{S}{ADV} )?\b(?:needs?|requires?) {T}",
    rf"(?:{S}{ADV} (?:can't|cannot|won't|can not)[^.;!?<]{{0,60}}?)?\b(?:until|till|unless|once|as soon as|when|while)\b{GAP}{T}",
    rf"(?:{S}{ADV} (?:can't|cannot|won't)[^.;!?<]{{0,60}}?)?\bwithout\b{GAP}{T}",
    rf"{T}{ADV} (?:hasn't|haven't|has not|have not|has yet|have yet|have to|has to|must|needs? to|owes?|is yet|are yet|didn't|never|"
    rf"(?:has|have) the)\b",
    rf"{T}{ADV} (?:has|have) <\d+> ",
    rf"\buntil <\d+> (?:hears?|gets?|receives?)\b{GAP}(?:from )?{T}",
    rf"(?P<on>(?:any|one|either) of {ONE}(?:(?:, | or |, or ){ONE})*) can\b.*\bneeds?\b",
    rf"\b(?:no (?:reply|answer|word|response|news)|not heard(?: back)?|nothing) from {T}",
    rf"\b(?:up to|sitting with|sits with|in) {T}(?:'s (?:court|hands|queue|inbox))?(?=[ .,;!?]|$)",
    rf"\bis with {T}.*\b(?:when|once|until|then|reply|replies)\b",
    rf"{T} promised\b.*\b(?:still|waiting)\b",
)]
IN_COURT = re.compile(r"\bin <\d+>(?!'s (?:court|hands|queue|inbox))", re.I)
OVER = re.compile(r"\b(?:no longer|not (?:waiting|blocked|stuck)|unblocked|resolved|(?:don't|do not|doesn't|didn't) (?:need|depend|require)|"
                  r"any ?more|is over|sorted|(?:was|were) (?:waiting|blocked|stuck)|used to|nothing outstanding)\b", re.I)


def _tag(text: str, names: list[tuple[str, int]], me: int) -> str:
    text = re.sub(r"[<>]", " ", text)
    for name, i in names:
        text = re.sub(rf"(?<![\w<]){re.escape(name)}(?![\w>])", f"<{i}>", text, flags=re.I)
    text = re.sub(r"\b(?:our|my) (?=(?:[\w-]+ ){0,2}<\d+>)", "the ", text, flags=re.I)  # "our internal Tools" is Tools, not us
    return re.sub(r"\b(?:us|our|ours|we|me|my|I)\b", f"<{me}>", text)


def _ids(group: str | None) -> list[int]:
    return [int(x) for x in re.findall(r"<(\d+)>", group or "")]


def read(updates: list[Update]) -> list[Wait]:
    names = sorted(((n, i) for i, u in enumerate(updates) for n in [u.who, *u.aliases]), key=lambda x: -len(x[0]))
    found: dict[tuple, Wait] = {}
    for me, u in enumerate(updates):
        for sentence in re.split(r"(?<=[.!?;])\s+|\n+", u.text.replace("\u2019", "'")):
            for clause in re.split(r",? (?:but|so|and(?= <\d+> (?:is|are|needs?|can't)(?! still waiting)))\b ?", _tag(sentence, names, me)):
                if OVER.search(clause) or OVER.search(sentence):
                    continue
                for pattern in WAITS:
                    for m in pattern.finditer(clause):
                        if IN_COURT.search(m[0]):
                            continue
                        who = _ids(m.groupdict().get("who")) or [me]
                        on = _ids(m["on"])
                        any_of = bool(re.search(r"\bor\b|any of|one of|either", m["on"]))
                        for w in who:
                            for target in [on] if any_of else [[x] for x in on]:
                                target = [x for x in target if x != w]
                                if target:
                                    key = (w, tuple(sorted(target)))
                                    found.setdefault(key, Wait(updates[w].who, tuple(updates[x].who for x in target), u.who,
                                                               sentence.strip()))
    return list(found.values())
