window.LEVELS = [
 {
  "title": "The launch",
  "allowed": 1,
  "price": {
   "Legal": "Legal signs with a temporary liability cap. Finance has to live with it.",
   "Finance": "Finance sets the cap from a price range instead of a final price. A cheap way out.",
   "Product": "The price goes public before the refund terms are approved. You may have to take it back.",
   "Marketing": "The campaign announces a date nobody has agreed.",
   "Support": "Help pages go out with draft wording."
  },
  "real": null,
  "updates": [
   {
    "who": "Legal",
    "text": "Contract review is nearly there. We can't sign off until Finance confirms the liability cap.",
    "aliases": [
     "Maya"
    ]
   },
   {
    "who": "Finance",
    "text": "Q3 books are closed. The liability cap depends on the final price, so we are waiting for Product.",
    "aliases": [
     "Omar"
    ]
   },
   {
    "who": "Product",
    "text": "Launch deck is beautiful. We can't set the price until Legal approves the refund terms.",
    "aliases": [
     "Lena"
    ]
   },
   {
    "who": "Marketing",
    "text": "Campaign is ready to go. Just need the launch date from Product.",
    "aliases": [
     "Theo"
    ]
   },
   {
    "who": "Support",
    "text": "Help pages are drafted. We need the final wording from Marketing.",
    "aliases": [
     "Ines"
    ]
   }
  ],
  "waits": [
   {
    "waiter": "Legal",
    "on": [
     "Finance"
    ],
    "said_by": "Legal",
    "quote": "We can't sign off until Finance confirms the liability cap."
   },
   {
    "waiter": "Finance",
    "on": [
     "Product"
    ],
    "said_by": "Finance",
    "quote": "The liability cap depends on the final price, so we are waiting for Product."
   },
   {
    "waiter": "Product",
    "on": [
     "Legal"
    ],
    "said_by": "Product",
    "quote": "We can't set the price until Legal approves the refund terms."
   },
   {
    "waiter": "Marketing",
    "on": [
     "Product"
    ],
    "said_by": "Marketing",
    "quote": "Just need the launch date from Product."
   },
   {
    "waiter": "Support",
    "on": [
     "Marketing"
    ],
    "said_by": "Support",
    "quote": "We need the final wording from Marketing."
   }
  ],
  "stuck": [
   "Legal",
   "Finance",
   "Product",
   "Marketing",
   "Support"
  ],
  "circles": [
   [
    "Legal",
    "Finance",
    "Product"
   ]
  ],
  "behind": [
   "Marketing",
   "Support"
  ],
  "unaware": [
   {
    "waiter": "Legal",
    "on": [
     "Finance"
    ],
    "said_by": "Legal",
    "quote": "We can't sign off until Finance confirms the liability cap."
   },
   {
    "waiter": "Finance",
    "on": [
     "Product"
    ],
    "said_by": "Finance",
    "quote": "The liability cap depends on the final price, so we are waiting for Product."
   },
   {
    "waiter": "Product",
    "on": [
     "Legal"
    ],
    "said_by": "Product",
    "quote": "We can't set the price until Legal approves the refund terms."
   },
   {
    "waiter": "Marketing",
    "on": [
     "Product"
    ],
    "said_by": "Marketing",
    "quote": "Just need the launch date from Product."
   },
   {
    "waiter": "Support",
    "on": [
     "Marketing"
    ],
    "said_by": "Support",
    "quote": "We need the final wording from Marketing."
   }
  ],
  "moves": [
   {
    "wait": {
     "waiter": "Legal",
     "on": [
      "Finance"
     ],
     "said_by": "Legal",
     "quote": "We can't sign off until Finance confirms the liability cap."
    },
    "frees": [
     "Legal",
     "Finance",
     "Product",
     "Marketing",
     "Support"
    ]
   },
   {
    "wait": {
     "waiter": "Finance",
     "on": [
      "Product"
     ],
     "said_by": "Finance",
     "quote": "The liability cap depends on the final price, so we are waiting for Product."
    },
    "frees": [
     "Legal",
     "Finance",
     "Product",
     "Marketing",
     "Support"
    ]
   },
   {
    "wait": {
     "waiter": "Product",
     "on": [
      "Legal"
     ],
     "said_by": "Product",
     "quote": "We can't set the price until Legal approves the refund terms."
    },
    "frees": [
     "Legal",
     "Finance",
     "Product",
     "Marketing",
     "Support"
    ]
   },
   {
    "wait": {
     "waiter": "Marketing",
     "on": [
      "Product"
     ],
     "said_by": "Marketing",
     "quote": "Just need the launch date from Product."
    },
    "frees": [
     "Marketing",
     "Support"
    ]
   },
   {
    "wait": {
     "waiter": "Support",
     "on": [
      "Marketing"
     ],
     "said_by": "Support",
     "quote": "We need the final wording from Marketing."
    },
    "frees": [
     "Support"
    ]
   }
  ]
 },
 {
  "title": "The hire",
  "allowed": 1,
  "price": {
   "Engineering": "Payments goes live without a security review. Fast, and a bad idea.",
   "Security": "Security does this one review with the people it has. Others wait a bit longer.",
   "HR": "Offers go out before the money is approved. You had better win Acme.",
   "Finance": "Finance releases two salaries before the deal closes. A small, known cost.",
   "Sales": "Acme is asked to sign on a promise. They may say no.",
   "Support": "Support closes 400 tickets without fixing the cause."
  },
  "real": null,
  "updates": [
   {
    "who": "Engineering",
    "text": "Payments work is on hold because Security still has our review.",
    "aliases": [
     "Ravi"
    ]
   },
   {
    "who": "Security",
    "text": "Reviews are backed up. We need two more people from HR.",
    "aliases": [
     "Noor"
    ]
   },
   {
    "who": "HR",
    "text": "Two great candidates are waiting. Offers are stuck with Finance.",
    "aliases": [
     "Jo"
    ]
   },
   {
    "who": "Finance",
    "text": "Happy to release the headcount once Sales closes the Acme deal.",
    "aliases": [
     "Omar"
    ]
   },
   {
    "who": "Sales",
    "text": "Acme is keen. They won't sign without the new payments page from Engineering.",
    "aliases": [
     "Bea"
    ]
   },
   {
    "who": "Design",
    "text": "New payments page is designed and shared with Engineering. Nothing outstanding.",
    "aliases": [
     "Kai"
    ]
   },
   {
    "who": "Support",
    "text": "We need the new payments page from Engineering to close 400 tickets.",
    "aliases": [
     "Ines"
    ]
   }
  ],
  "waits": [
   {
    "waiter": "Engineering",
    "on": [
     "Security"
    ],
    "said_by": "Engineering",
    "quote": "Payments work is on hold because Security still has our review."
   },
   {
    "waiter": "Security",
    "on": [
     "HR"
    ],
    "said_by": "Security",
    "quote": "We need two more people from HR."
   },
   {
    "waiter": "HR",
    "on": [
     "Finance"
    ],
    "said_by": "HR",
    "quote": "Offers are stuck with Finance."
   },
   {
    "waiter": "Finance",
    "on": [
     "Sales"
    ],
    "said_by": "Finance",
    "quote": "Happy to release the headcount once Sales closes the Acme deal."
   },
   {
    "waiter": "Sales",
    "on": [
     "Engineering"
    ],
    "said_by": "Sales",
    "quote": "They won't sign without the new payments page from Engineering."
   },
   {
    "waiter": "Support",
    "on": [
     "Engineering"
    ],
    "said_by": "Support",
    "quote": "We need the new payments page from Engineering to close 400 tickets."
   }
  ],
  "stuck": [
   "Engineering",
   "Security",
   "HR",
   "Finance",
   "Sales",
   "Support"
  ],
  "circles": [
   [
    "Engineering",
    "Security",
    "HR",
    "Finance",
    "Sales"
   ]
  ],
  "behind": [
   "Support"
  ],
  "unaware": [
   {
    "waiter": "Engineering",
    "on": [
     "Security"
    ],
    "said_by": "Engineering",
    "quote": "Payments work is on hold because Security still has our review."
   },
   {
    "waiter": "Security",
    "on": [
     "HR"
    ],
    "said_by": "Security",
    "quote": "We need two more people from HR."
   },
   {
    "waiter": "HR",
    "on": [
     "Finance"
    ],
    "said_by": "HR",
    "quote": "Offers are stuck with Finance."
   },
   {
    "waiter": "Finance",
    "on": [
     "Sales"
    ],
    "said_by": "Finance",
    "quote": "Happy to release the headcount once Sales closes the Acme deal."
   },
   {
    "waiter": "Sales",
    "on": [
     "Engineering"
    ],
    "said_by": "Sales",
    "quote": "They won't sign without the new payments page from Engineering."
   },
   {
    "waiter": "Support",
    "on": [
     "Engineering"
    ],
    "said_by": "Support",
    "quote": "We need the new payments page from Engineering to close 400 tickets."
   }
  ],
  "moves": [
   {
    "wait": {
     "waiter": "Engineering",
     "on": [
      "Security"
     ],
     "said_by": "Engineering",
     "quote": "Payments work is on hold because Security still has our review."
    },
    "frees": [
     "Engineering",
     "Security",
     "HR",
     "Finance",
     "Sales",
     "Support"
    ]
   },
   {
    "wait": {
     "waiter": "Security",
     "on": [
      "HR"
     ],
     "said_by": "Security",
     "quote": "We need two more people from HR."
    },
    "frees": [
     "Engineering",
     "Security",
     "HR",
     "Finance",
     "Sales",
     "Support"
    ]
   },
   {
    "wait": {
     "waiter": "HR",
     "on": [
      "Finance"
     ],
     "said_by": "HR",
     "quote": "Offers are stuck with Finance."
    },
    "frees": [
     "Engineering",
     "Security",
     "HR",
     "Finance",
     "Sales",
     "Support"
    ]
   },
   {
    "wait": {
     "waiter": "Finance",
     "on": [
      "Sales"
     ],
     "said_by": "Finance",
     "quote": "Happy to release the headcount once Sales closes the Acme deal."
    },
    "frees": [
     "Engineering",
     "Security",
     "HR",
     "Finance",
     "Sales",
     "Support"
    ]
   },
   {
    "wait": {
     "waiter": "Sales",
     "on": [
      "Engineering"
     ],
     "said_by": "Sales",
     "quote": "They won't sign without the new payments page from Engineering."
    },
    "frees": [
     "Engineering",
     "Security",
     "HR",
     "Finance",
     "Sales",
     "Support"
    ]
   },
   {
    "wait": {
     "waiter": "Support",
     "on": [
      "Engineering"
     ],
     "said_by": "Support",
     "quote": "We need the new payments page from Engineering to close 400 tickets."
    },
    "frees": [
     "Support"
    ]
   }
  ]
 },
 {
  "title": "The big release",
  "allowed": 2,
  "price": {
   "Research": "The model ships before its safety evaluation. It works on this chart and nowhere else.",
   "Safety": "The evaluation runs on the machines you already have. Slower, but it happens.",
   "Infrastructure": "Machines are ordered before Finance approves. Someone will have to explain the bill.",
   "Finance": "Finance approves without a release date. Money spent on trust.",
   "Legal": "Legal sends its privacy terms first. Somebody had to go first.",
   "Partnerships": "Partnerships accepts the partner without agreed privacy terms. That could hurt later.",
   "Product": "Product picks a name without asking anyone.",
   "Design": "Design names the thing without seeing it.",
   "Marketing": "The film goes out with no name in it."
  },
  "real": null,
  "updates": [
   {
    "who": "Research",
    "text": "The model is trained. We can't release it until Safety finishes the evaluation.",
    "aliases": [
     "Ada"
    ]
   },
   {
    "who": "Safety",
    "text": "The evaluation needs more machines. We are waiting for Infrastructure.",
    "aliases": [
     "Sam"
    ]
   },
   {
    "who": "Infrastructure",
    "text": "New machines are parked until Finance approves the order.",
    "aliases": [
     "Wei"
    ]
   },
   {
    "who": "Finance",
    "text": "We can approve the order as soon as Research commits to a release date.",
    "aliases": [
     "Omar"
    ]
   },
   {
    "who": "Legal",
    "text": "The data licence is blocked on Partnerships.",
    "aliases": [
     "Maya"
    ]
   },
   {
    "who": "Partnerships",
    "text": "The partner wants our privacy terms first. Waiting for Legal.",
    "aliases": [
     "Gil"
    ]
   },
   {
    "who": "Product",
    "text": "We need either Legal or Design to pick the name.",
    "aliases": [
     "Lena"
    ]
   },
   {
    "who": "Design",
    "text": "We can pick the name once Research shows us a demo.",
    "aliases": [
     "Kai"
    ]
   },
   {
    "who": "Marketing",
    "text": "Launch film is cut. We are waiting for Product to name the thing.",
    "aliases": [
     "Theo"
    ]
   }
  ],
  "waits": [
   {
    "waiter": "Research",
    "on": [
     "Safety"
    ],
    "said_by": "Research",
    "quote": "We can't release it until Safety finishes the evaluation."
   },
   {
    "waiter": "Safety",
    "on": [
     "Infrastructure"
    ],
    "said_by": "Safety",
    "quote": "We are waiting for Infrastructure."
   },
   {
    "waiter": "Infrastructure",
    "on": [
     "Finance"
    ],
    "said_by": "Infrastructure",
    "quote": "New machines are parked until Finance approves the order."
   },
   {
    "waiter": "Finance",
    "on": [
     "Research"
    ],
    "said_by": "Finance",
    "quote": "We can approve the order as soon as Research commits to a release date."
   },
   {
    "waiter": "Legal",
    "on": [
     "Partnerships"
    ],
    "said_by": "Legal",
    "quote": "The data licence is blocked on Partnerships."
   },
   {
    "waiter": "Partnerships",
    "on": [
     "Legal"
    ],
    "said_by": "Partnerships",
    "quote": "Waiting for Legal."
   },
   {
    "waiter": "Product",
    "on": [
     "Legal",
     "Design"
    ],
    "said_by": "Product",
    "quote": "We need either Legal or Design to pick the name."
   },
   {
    "waiter": "Design",
    "on": [
     "Research"
    ],
    "said_by": "Design",
    "quote": "We can pick the name once Research shows us a demo."
   },
   {
    "waiter": "Marketing",
    "on": [
     "Product"
    ],
    "said_by": "Marketing",
    "quote": "We are waiting for Product to name the thing."
   }
  ],
  "stuck": [
   "Research",
   "Safety",
   "Infrastructure",
   "Finance",
   "Legal",
   "Partnerships",
   "Product",
   "Design",
   "Marketing"
  ],
  "circles": [
   [
    "Research",
    "Safety",
    "Infrastructure",
    "Finance"
   ],
   [
    "Legal",
    "Partnerships"
   ]
  ],
  "behind": [
   "Product",
   "Design",
   "Marketing"
  ],
  "unaware": [
   {
    "waiter": "Research",
    "on": [
     "Safety"
    ],
    "said_by": "Research",
    "quote": "We can't release it until Safety finishes the evaluation."
   },
   {
    "waiter": "Safety",
    "on": [
     "Infrastructure"
    ],
    "said_by": "Safety",
    "quote": "We are waiting for Infrastructure."
   },
   {
    "waiter": "Infrastructure",
    "on": [
     "Finance"
    ],
    "said_by": "Infrastructure",
    "quote": "New machines are parked until Finance approves the order."
   },
   {
    "waiter": "Finance",
    "on": [
     "Research"
    ],
    "said_by": "Finance",
    "quote": "We can approve the order as soon as Research commits to a release date."
   },
   {
    "waiter": "Design",
    "on": [
     "Research"
    ],
    "said_by": "Design",
    "quote": "We can pick the name once Research shows us a demo."
   },
   {
    "waiter": "Marketing",
    "on": [
     "Product"
    ],
    "said_by": "Marketing",
    "quote": "We are waiting for Product to name the thing."
   }
  ],
  "moves": [
   {
    "wait": {
     "waiter": "Research",
     "on": [
      "Safety"
     ],
     "said_by": "Research",
     "quote": "We can't release it until Safety finishes the evaluation."
    },
    "frees": [
     "Research",
     "Safety",
     "Infrastructure",
     "Finance",
     "Product",
     "Design",
     "Marketing"
    ]
   },
   {
    "wait": {
     "waiter": "Safety",
     "on": [
      "Infrastructure"
     ],
     "said_by": "Safety",
     "quote": "We are waiting for Infrastructure."
    },
    "frees": [
     "Research",
     "Safety",
     "Infrastructure",
     "Finance",
     "Product",
     "Design",
     "Marketing"
    ]
   },
   {
    "wait": {
     "waiter": "Infrastructure",
     "on": [
      "Finance"
     ],
     "said_by": "Infrastructure",
     "quote": "New machines are parked until Finance approves the order."
    },
    "frees": [
     "Research",
     "Safety",
     "Infrastructure",
     "Finance",
     "Product",
     "Design",
     "Marketing"
    ]
   },
   {
    "wait": {
     "waiter": "Finance",
     "on": [
      "Research"
     ],
     "said_by": "Finance",
     "quote": "We can approve the order as soon as Research commits to a release date."
    },
    "frees": [
     "Research",
     "Safety",
     "Infrastructure",
     "Finance",
     "Product",
     "Design",
     "Marketing"
    ]
   },
   {
    "wait": {
     "waiter": "Legal",
     "on": [
      "Partnerships"
     ],
     "said_by": "Legal",
     "quote": "The data licence is blocked on Partnerships."
    },
    "frees": [
     "Legal",
     "Partnerships",
     "Product",
     "Marketing"
    ]
   },
   {
    "wait": {
     "waiter": "Partnerships",
     "on": [
      "Legal"
     ],
     "said_by": "Partnerships",
     "quote": "Waiting for Legal."
    },
    "frees": [
     "Legal",
     "Partnerships",
     "Product",
     "Marketing"
    ]
   },
   {
    "wait": {
     "waiter": "Design",
     "on": [
      "Research"
     ],
     "said_by": "Design",
     "quote": "We can pick the name once Research shows us a demo."
    },
    "frees": [
     "Product",
     "Design",
     "Marketing"
    ]
   },
   {
    "wait": {
     "waiter": "Product",
     "on": [
      "Legal",
      "Design"
     ],
     "said_by": "Product",
     "quote": "We need either Legal or Design to pick the name."
    },
    "frees": [
     "Product",
     "Marketing"
    ]
   },
   {
    "wait": {
     "waiter": "Marketing",
     "on": [
      "Product"
     ],
     "said_by": "Marketing",
     "quote": "We are waiting for Product to name the thing."
    },
    "frees": [
     "Marketing"
    ]
   }
  ]
 },
 {
  "title": "Facebook, 4 October 2021",
  "allowed": 2,
  "price": {
   "Network": "The network is asked to repair itself. It can't: somebody has to find the fault.",
   "Engineers>Tools": "Engineers work without their usual tools. Slow, but possible.",
   "Engineers>Network": "Engineers travel to the data centres and work on the machines by hand.",
   "Tools": "The tools are pointed at addresses by hand.",
   "DNS": "The name servers come back while the network behind them is still down. Nothing answers.",
   "Users": "Users go somewhere else for the day."
  },
  "real": {
   "intro": "This one happened. A maintenance command disconnected Facebook's data centres from each other, and the site disappeared.",
   "after": "What they did: they sent people to the data centres to restart the systems by hand. Getting in was slow, because the buildings were designed to be hard to get into.",
   "quote": "it was not possible to access our data centers through our normal means because their networks were down, and second, the total loss of DNS broke many of the internal tools we’d normally use to investigate and resolve outages like this.",
   "source": "Meta, More details about the October 4 outage",
   "url": "https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/"
  },
  "updates": [
   {
    "who": "Network",
    "text": "The backbone is down. It stays down until Engineers find the fault and restart it.",
    "aliases": [
     "the backbone"
    ]
   },
   {
    "who": "Engineers",
    "text": "We can't see what is wrong without our internal Tools. We can't reach the data centres remotely while the Network is down.",
    "aliases": []
   },
   {
    "who": "Tools",
    "text": "We need DNS to find anything.",
    "aliases": [
     "internal tools"
    ]
   },
   {
    "who": "DNS",
    "text": "We are still running, but we withdrew from the internet. We come back once the Network is healthy.",
    "aliases": [
     "name servers"
    ]
   },
   {
    "who": "Users",
    "text": "Waiting for DNS.",
    "aliases": []
   }
  ],
  "waits": [
   {
    "waiter": "Network",
    "on": [
     "Engineers"
    ],
    "said_by": "Network",
    "quote": "It stays down until Engineers find the fault and restart it."
   },
   {
    "waiter": "Engineers",
    "on": [
     "Tools"
    ],
    "said_by": "Engineers",
    "quote": "We can't see what is wrong without our internal Tools."
   },
   {
    "waiter": "Engineers",
    "on": [
     "Network"
    ],
    "said_by": "Engineers",
    "quote": "We can't reach the data centres remotely while the Network is down."
   },
   {
    "waiter": "Tools",
    "on": [
     "DNS"
    ],
    "said_by": "Tools",
    "quote": "We need DNS to find anything."
   },
   {
    "waiter": "DNS",
    "on": [
     "Network"
    ],
    "said_by": "DNS",
    "quote": "We come back once the Network is healthy."
   },
   {
    "waiter": "Users",
    "on": [
     "DNS"
    ],
    "said_by": "Users",
    "quote": "Waiting for DNS."
   }
  ],
  "stuck": [
   "Network",
   "Engineers",
   "Tools",
   "DNS",
   "Users"
  ],
  "circles": [
   [
    "Network",
    "Engineers",
    "Tools",
    "DNS"
   ]
  ],
  "behind": [
   "Users"
  ],
  "unaware": [
   {
    "waiter": "Engineers",
    "on": [
     "Tools"
    ],
    "said_by": "Engineers",
    "quote": "We can't see what is wrong without our internal Tools."
   },
   {
    "waiter": "Tools",
    "on": [
     "DNS"
    ],
    "said_by": "Tools",
    "quote": "We need DNS to find anything."
   },
   {
    "waiter": "DNS",
    "on": [
     "Network"
    ],
    "said_by": "DNS",
    "quote": "We come back once the Network is healthy."
   },
   {
    "waiter": "Users",
    "on": [
     "DNS"
    ],
    "said_by": "Users",
    "quote": "Waiting for DNS."
   }
  ],
  "moves": [
   {
    "wait": {
     "waiter": "Network",
     "on": [
      "Engineers"
     ],
     "said_by": "Network",
     "quote": "It stays down until Engineers find the fault and restart it."
    },
    "frees": [
     "Network",
     "Engineers",
     "Tools",
     "DNS",
     "Users"
    ]
   },
   {
    "wait": {
     "waiter": "DNS",
     "on": [
      "Network"
     ],
     "said_by": "DNS",
     "quote": "We come back once the Network is healthy."
    },
    "frees": [
     "Tools",
     "DNS",
     "Users"
    ]
   },
   {
    "wait": {
     "waiter": "Tools",
     "on": [
      "DNS"
     ],
     "said_by": "Tools",
     "quote": "We need DNS to find anything."
    },
    "frees": [
     "Tools"
    ]
   },
   {
    "wait": {
     "waiter": "Users",
     "on": [
      "DNS"
     ],
     "said_by": "Users",
     "quote": "Waiting for DNS."
    },
    "frees": [
     "Users"
    ]
   },
   {
    "wait": {
     "waiter": "Engineers",
     "on": [
      "Tools"
     ],
     "said_by": "Engineers",
     "quote": "We can't see what is wrong without our internal Tools."
    },
    "frees": []
   },
   {
    "wait": {
     "waiter": "Engineers",
     "on": [
      "Network"
     ],
     "said_by": "Engineers",
     "quote": "We can't reach the data centres remotely while the Network is down."
    },
    "frees": []
   }
  ]
 },
 {
  "title": "Google Cloud, 2 June 2019",
  "allowed": 1,
  "price": {
   "Network": "The network is asked to repair itself. It can't: somebody has to restore the configuration.",
   "Engineers": "Engineers use backup plans instead of their usual tools. Slower, but it doesn't need the broken network.",
   "Tools": "The tools get their own reserved capacity. The best answer, if you had thought of it the week before.",
   "Status page": "You publish a vague update. Customers prefer it to silence.",
   "Customers": "Customers wait somewhere else."
  },
  "real": {
   "intro": "This one happened. Google's network in parts of the US was congested for about four hours.",
   "after": "What they did: they fell back on backup plans, which included engineers travelling to secure facilities.",
   "quote": "Debugging the problem was significantly hampered by failure of tools competing over use of the now-congested network.",
   "source": "Google Cloud incident report 19009",
   "url": "https://status.cloud.google.com/incident/cloud-networking/19009"
  },
  "updates": [
   {
    "who": "Network",
    "text": "Too much traffic, too little capacity. It stays congested until Engineers restore the configuration.",
    "aliases": []
   },
   {
    "who": "Engineers",
    "text": "We were alerted two minutes in. We can't debug this without our Tools.",
    "aliases": []
   },
   {
    "who": "Tools",
    "text": "We keep failing. We need capacity from the Network.",
    "aliases": [
     "monitoring"
    ]
   },
   {
    "who": "Status page",
    "text": "We can't say precisely what is affected until Tools report.",
    "aliases": [
     "updates"
    ]
   },
   {
    "who": "Customers",
    "text": "Waiting for the Network, and for an answer from the Status page.",
    "aliases": []
   }
  ],
  "waits": [
   {
    "waiter": "Network",
    "on": [
     "Engineers"
    ],
    "said_by": "Network",
    "quote": "It stays congested until Engineers restore the configuration."
   },
   {
    "waiter": "Engineers",
    "on": [
     "Tools"
    ],
    "said_by": "Engineers",
    "quote": "We can't debug this without our Tools."
   },
   {
    "waiter": "Tools",
    "on": [
     "Network"
    ],
    "said_by": "Tools",
    "quote": "We need capacity from the Network."
   },
   {
    "waiter": "Status page",
    "on": [
     "Tools"
    ],
    "said_by": "Status page",
    "quote": "We can't say precisely what is affected until Tools report."
   },
   {
    "waiter": "Customers",
    "on": [
     "Network"
    ],
    "said_by": "Customers",
    "quote": "Waiting for the Network, and for an answer from the Status page."
   }
  ],
  "stuck": [
   "Network",
   "Engineers",
   "Tools",
   "Status page",
   "Customers"
  ],
  "circles": [
   [
    "Network",
    "Engineers",
    "Tools"
   ]
  ],
  "behind": [
   "Status page",
   "Customers"
  ],
  "unaware": [
   {
    "waiter": "Network",
    "on": [
     "Engineers"
    ],
    "said_by": "Network",
    "quote": "It stays congested until Engineers restore the configuration."
   },
   {
    "waiter": "Engineers",
    "on": [
     "Tools"
    ],
    "said_by": "Engineers",
    "quote": "We can't debug this without our Tools."
   },
   {
    "waiter": "Tools",
    "on": [
     "Network"
    ],
    "said_by": "Tools",
    "quote": "We need capacity from the Network."
   },
   {
    "waiter": "Status page",
    "on": [
     "Tools"
    ],
    "said_by": "Status page",
    "quote": "We can't say precisely what is affected until Tools report."
   },
   {
    "waiter": "Customers",
    "on": [
     "Network"
    ],
    "said_by": "Customers",
    "quote": "Waiting for the Network, and for an answer from the Status page."
   }
  ],
  "moves": [
   {
    "wait": {
     "waiter": "Network",
     "on": [
      "Engineers"
     ],
     "said_by": "Network",
     "quote": "It stays congested until Engineers restore the configuration."
    },
    "frees": [
     "Network",
     "Engineers",
     "Tools",
     "Status page",
     "Customers"
    ]
   },
   {
    "wait": {
     "waiter": "Engineers",
     "on": [
      "Tools"
     ],
     "said_by": "Engineers",
     "quote": "We can't debug this without our Tools."
    },
    "frees": [
     "Network",
     "Engineers",
     "Tools",
     "Status page",
     "Customers"
    ]
   },
   {
    "wait": {
     "waiter": "Tools",
     "on": [
      "Network"
     ],
     "said_by": "Tools",
     "quote": "We need capacity from the Network."
    },
    "frees": [
     "Network",
     "Engineers",
     "Tools",
     "Status page",
     "Customers"
    ]
   },
   {
    "wait": {
     "waiter": "Status page",
     "on": [
      "Tools"
     ],
     "said_by": "Status page",
     "quote": "We can't say precisely what is affected until Tools report."
    },
    "frees": [
     "Status page"
    ]
   },
   {
    "wait": {
     "waiter": "Customers",
     "on": [
      "Network"
     ],
     "said_by": "Customers",
     "quote": "Waiting for the Network, and for an answer from the Status page."
    },
    "frees": [
     "Customers"
    ]
   }
  ]
 }
];
