# Case studies

Two real outages where the people who could fix the system were waiting for the system. They are levels 4 and 5 of the game. **The updates in `examples/` are my paraphrase of each company's own report**, because the reports don't come as team updates. The quotes below are exact.

## 1. Facebook, 4 October 2021

A maintenance command disconnected Facebook's data centres from each other. Its name servers then withdrew themselves from the internet, as they were designed to do.

> "it was not possible to access our data centers through our normal means because their networks were down, and second, the total loss of DNS broke many of the internal tools we'd normally use to investigate and resolve outages like this."

The network needed engineers. The engineers needed remote access, which needed the network. They also needed their tools, which needed DNS, which needed the network.

**What broke the loop:** engineers went to the data centres. Even that was slow, because the buildings were designed to be hard to get into.

Source: [Meta, More details about the October 4 outage](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/)

**What the program says:** `python -m deadlock examples/facebook-2021.md`. It finds the loop. It suggests that one decision would be enough: let the network go ahead without the engineers. That is right on paper and impossible in life, which is why the program leaves the choice to a person. The realistic answer takes two decisions, and it is what Facebook did.

## 2. Google Cloud, 2 June 2019

Google's network in parts of the US was congested for about four hours. Engineers were alerted two minutes after it began.

> "Debugging the problem was significantly hampered by failure of tools competing over use of the now-congested network."

The network needed engineers, the engineers needed tools, and the tools needed the network.

**What broke the loop:** backup plans, which included engineers travelling to secure facilities.

Source: [Google Cloud incident report 19009](https://status.cloud.google.com/incident/cloud-networking/19009)

**What the program says:** `python -m deadlock examples/google-2019.md`. On its first try it said nobody was deadlocked. It read "without our Tools" as the engineers waiting for themselves. I fixed that, and the scores on the labelled test sets didn't change. It still misses one wait in this file: the customers waiting for "an answer from the Status page".

## What the two have in common

Neither loop was visible until the day it closed. Every link was reasonable: of course tools use the network, and of course buildings are locked. The question to ask in advance is: *if this breaks, does fixing it need the thing that broke?*
