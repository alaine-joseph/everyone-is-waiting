"""Copy the engine into docs/ and store its reading of the three levels, so the page can never drift from the code."""
import json
import shutil
from pathlib import Path

from deadlock.web import run

ROOT = Path(__file__).parent
FILES = ["__init__.py", "read.py", "solve.py", "web.py"]
LEVELS = [("launch", "The launch", 1), ("hiring", "The hire", 1), ("two-circles", "The big release", 2),
          ("facebook-2021", "Facebook, 4 October 2021", 2), ("google-2019", "Google Cloud, 2 June 2019", 1)]

# The last two levels really happened. The updates are my paraphrase of the companies' own reports. The quotes are exact.
REAL = {
    "facebook-2021": {
        "intro": "This one happened. A maintenance command disconnected Facebook's data centres from each other, and the site disappeared.",
        "after": "What they did: they sent people to the data centres to restart the systems by hand. Getting in was slow, because the buildings were "
                 "designed to be hard to get into.",
        "quote": "it was not possible to access our data centers through our normal means because their networks were down, and second, the total loss "
                 "of DNS broke many of the internal tools we’d normally use to investigate and resolve outages like this.",
        "source": "Meta, More details about the October 4 outage", "url": "https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/"},
    "google-2019": {
        "intro": "This one happened. Google's network in parts of the US was congested for about four hours.",
        "after": "What they did: they fell back on backup plans, which included engineers travelling to secure facilities.",
        "quote": "Debugging the problem was significantly hampered by failure of tools competing over use of the now-congested network.",
        "source": "Google Cloud incident report 19009", "url": "https://status.cloud.google.com/incident/cloud-networking/19009"},
}

# What it costs, in the story, to let each team go ahead without what they were waiting for.
PRICE = {
    "launch": {
        "Legal": "Legal signs with a temporary liability cap. Finance has to live with it.",
        "Finance": "Finance sets the cap from a price range instead of a final price. A cheap way out.",
        "Product": "The price goes public before the refund terms are approved. You may have to take it back.",
        "Marketing": "The campaign announces a date nobody has agreed.",
        "Support": "Help pages go out with draft wording.",
    },
    "hiring": {
        "Engineering": "Payments goes live without a security review. Fast, and a bad idea.",
        "Security": "Security does this one review with the people it has. Others wait a bit longer.",
        "HR": "Offers go out before the money is approved. You had better win Acme.",
        "Finance": "Finance releases two salaries before the deal closes. A small, known cost.",
        "Sales": "Acme is asked to sign on a promise. They may say no.",
        "Support": "Support closes 400 tickets without fixing the cause.",
    },
    "two-circles": {
        "Research": "The model ships before its safety evaluation. It works on this chart and nowhere else.",
        "Safety": "The evaluation runs on the machines you already have. Slower, but it happens.",
        "Infrastructure": "Machines are ordered before Finance approves. Someone will have to explain the bill.",
        "Finance": "Finance approves without a release date. Money spent on trust.",
        "Legal": "Legal sends its privacy terms first. Somebody had to go first.",
        "Partnerships": "Partnerships accepts the partner without agreed privacy terms. That could hurt later.",
        "Product": "Product picks a name without asking anyone.",
        "Design": "Design names the thing without seeing it.",
        "Marketing": "The film goes out with no name in it.",
    },
    "facebook-2021": {
        "Network": "The network is asked to repair itself. It can't: somebody has to find the fault.",
        "Engineers>Tools": "Engineers work without their usual tools. Slow, but possible.",
        "Engineers>Network": "Engineers travel to the data centres and work on the machines by hand.",
        "Tools": "The tools are pointed at addresses by hand.",
        "DNS": "The name servers come back while the network behind them is still down. Nothing answers.",
        "Users": "Users go somewhere else for the day.",
    },
    "google-2019": {
        "Network": "The network is asked to repair itself. It can't: somebody has to restore the configuration.",
        "Engineers": "Engineers use backup plans instead of their usual tools. Slower, but it doesn't need the broken network.",
        "Tools": "The tools get their own reserved capacity. The best answer, if you had thought of it the week before.",
        "Status page": "You publish a vague update. Customers prefer it to silence.",
        "Customers": "Customers wait somewhere else.",
    },
}


def levels() -> str:
    data = [{"title": title, "allowed": moves, "price": PRICE[name], "real": REAL.get(name), **json.loads(run((ROOT / f"examples/{name}.md").read_text(encoding="utf-8")))}
            for name, title, moves in LEVELS]
    return "window.LEVELS = " + json.dumps(data, indent=1, ensure_ascii=False) + ";\n"


if __name__ == "__main__":
    (ROOT / "docs/deadlock").mkdir(exist_ok=True)
    for f in FILES:
        shutil.copy(ROOT / "deadlock" / f, ROOT / "docs/deadlock" / f)
    (ROOT / "docs/levels.js").write_text(levels(), encoding="utf-8")
