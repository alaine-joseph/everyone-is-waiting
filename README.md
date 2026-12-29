# Everyone Is Waiting

**Legal is waiting for Finance. Finance is waiting for Product. Product is waiting for Legal. All three reported "on track, just waiting on another team".**

Computers have detected this kind of standstill, a deadlock, for decades. Companies mostly find out when a date slips. This reads ordinary status updates, works out who is waiting for whom, finds the circles, and lists every single decision that would free the most people.

**[Play it](https://alaine-joseph.github.io/everyone-is-waiting/)**: three stuck companies, then two [real outages at Facebook and Google](CASE-STUDIES.md) where the people who could fix the system were waiting for the system. Then paste your own updates. Nothing leaves your browser.

```
CIRCLE: Legal -> Finance -> Product -> Legal
STUCK BEHIND IT: Marketing, Support
UNSAID: Finance's update never mentions that Legal is waiting for them.

ONE DECISION FREES 5 OF 5. Any of these would do it:
  - Legal goes ahead without Finance
  - Finance goes ahead without Product
  - Product goes ahead without Legal
Which one is safe to skip is your call. This only counts who gets unstuck.
```

## Run it

```bash
git clone https://github.com/alaine-joseph/everyone-is-waiting && cd everyone-is-waiting
pip install -e ".[dev]"
python -m deadlock examples/launch.md
```

One text file, with a `## Team (Other name)` heading above each update. No dependencies, no model, no network. It exits with 1 if anyone is deadlocked.

## Does it work?

**Reading updates.** I wrote 54 short updates and labelled who waits for whom: 18 to build with, 36 held out. This is the first run on the held-out set:

| | Read exactly right | Waits found | Waits invented |
|---|---|---|---|
| This engine | 33 / 36 | 25 / 29 | 0 |
| Keyword check ("wait" or "block", plus every team named) | 10 / 36 | 5 / 29 | 6 |

I then fixed the misses, so it now scores 36/36 on that set, which proves little. Run it with `python -m evals.run`.

**Finding circles.** The solver gives the same answer as a step-by-step simulation on 1,500 random companies.

## Where it fails

- **It reads English patterns, not meaning.** I wrote the test updates, and real ones are messier. An unusual sentence is missed, and one missed wait can hide a circle.
- It only knows teams that have an update. "Waiting for the customer" is ignored.
- It takes every update at its word. A team may say it is blocked and be working on something else.
- **It doesn't know what is safe to skip.** In one level, "ship without the safety evaluation" frees as many people as any other choice. That is why it lists all the equal options and picks none.

## Has this been done before?

Partly. Several Jira apps find loops between linked tickets, and there is code for finding deadlocks between AI agents. I didn't find anything that reads what people write and finds the loops nobody logged. If you know of one, please open an issue.

More detail: [DOCUMENTATION.md](DOCUMENTATION.md). MIT licence.
