const economyWeeks = [
  {
    "number": 1,
    "title": "Scarcity and survival",
    "branch": "Foundations",
    "standard": "12.1",
    "case": "Mesopotamian grain accounts",
    "inquiry": "Who should receive grain when the harvest falls short?",
    "read": [
      [
        "A clay tablet from Mesopotamia around 3100–2900 BCE survives with marks associated with barley and emmer wheat. The Metropolitan Museum interprets it as probably recording deliveries and distributions. An account makes obligations visible to an administrator. A surviving account seldom gives us a household's full story. We can ask who learned to read the marks, who controlled the storehouse, and how requests from households were recorded, if they were recorded at all.",
        [
          1
        ]
      ],
      [
        "Scarcity means that available resources cannot satisfy every competing use. A storehouse that keeps grain for next year reduces the risk of a future shortage, while a hungry household may need grain now. Opportunity cost is the value of the best alternative forgone. Marginal cost is the additional cost of choosing one more unit. With the total supply and seed allocation fixed, moving one more sack into the reserve costs households the value of one sack of food now. Marginal analysis weighs that cost against the added protection from a future shortage.",
        []
      ]
    ],
    "sources": [
      [
        "Metropolitan Museum of Art. Cuneiform tablet, administrative account concerning the distribution of barley and emmer.",
        "https://www.metmuseum.org/art/collection/search/327384",
        "Artifact record. Use the description to distinguish a likely interpretation from a directly visible mark."
      ],
      [
        "Smithsonian National Museum of American History. Cuneiform Tablet.",
        "https://www.si.edu/object/cuneiform-tablet%3Anmah_1848668",
        "Object record. Use as a comparison for what ancient transaction records preserved."
      ],
      [
        "USDA National Agricultural Statistics Service. Crop Production 2024 Summary, January 2025.",
        "https://esmis.nal.usda.gov/sites/default/release-files/k3569432s/nk324887m/qn59s0097/cropan25.pdf#page=9",
        "Pages 9–10, United States row for corn harvested for grain, 2022–24. Area and production are reported in thousands."
      ]
    ],
    "people": "Administrators could allocate a reserve, while households depended on access to it. A farmer with seed and a household whose crop failed face different consequences from the same rule. The tablet documents administration more directly than consent.",
    "lab": "A class model has 120 sacks. The plan gives 65 to households, 25 to seed, and 30 to reserves. A storage leak destroys 15 sacks. Keep household food and seed fixed. How large is the remaining reserve? If the only alternative is to shift one sack from food to the reserve, what benefit do you give up by keeping the food allocation fixed?",
    "figure": [
      "Food 65",
      "Seed 25",
      "Reserve 30 → 15"
    ],
    "key": "The reserve falls to 15 sacks (120 − 15 − 65 − 25). Keeping the food allocation fixed gives up the protection that one additional reserve sack would offer against a later shortage.",
    "marginalCheck": {
      "prompt": "After the loss, the class considers raising the reserve from 15 to 16 sacks. Seed and the remaining total stay fixed. What is the marginal cost of adding that sack?",
      "answer": "Households receive 64 sacks instead of 65. The marginal cost is the value to households of the one sack of food they give up now."
    },
    "quiz": {
      "prompt": "Which is the opportunity cost of putting one more sack in the reserve?",
      "choices": [
        "The number of sacks already stored",
        "Every possible use added together",
        "The value of its best alternative use"
      ],
      "answer": 2
    },
    "write": "Is the tablet enough to determine whether grain was allocated fairly? Cite one detail from the source account and name another record you would seek.",
    "rubric": "Recognizes the tablet's administrative purpose and interpretive uncertainty, distinguishes allocations from fairness, and proposes evidence such as household testimony or distribution totals.",
    "ext": "Create a two-period plan with separate constraints for food and seed. Compare the effect of a shortage if reserve grain is partly lost. Explain which conclusion depends on your assumptions about next year's harvest.",
    "goals": [
      "Define scarcity, opportunity cost, and marginal cost.",
      "Distinguish an administrative record from a household perspective."
    ],
    "exp": {
      "num": "01",
      "title": "How a reserve changes who bears risk",
      "reading1": "A grain reserve is a claim on the future. Imagine a farmer worried about seed and a parent worried about tonight’s meal. Both concerns are rational because the two households face different time horizons and have different ways to absorb a shortfall. If administrators allocate supplies in equal shares, equal treatment can still leave households with unequal reserves because their starting stocks differ. A rule based on household size or urgent need produces a different outcome and requires better information.",
      "reading2": "A written account also changes bargaining. A household can point to a recorded delivery, while an administrator can compare current stock with promises already made. The surviving tablet establishes that some movements of grain mattered enough to record. It gives much less direct evidence about exceptions, gifts, informal transfers, or the views of people receiving grain. Historical judgment starts by respecting the difference between recordkeeping and lived experience.",
      "source_task": "Open the Met tablet record [1]. Look at the photograph and read the object description. Write one response for each prompt.",
      "source_prompts": [
        "Observation: Describe one feature you can see on the clay.",
        "Interpretation: What does the museum think the tablet probably recorded, and why is it uncertain?",
        "More evidence: Name a record you would seek to learn which households received enough grain. Explain what it would need to show."
      ],
      "source_key": "The photograph shows marks and round impressions. The museum thinks they probably record grain deliveries and distributions, but early texts lack verbs. A household-level distribution list would help if it recorded who received how much and enough about household size or needs to judge adequacy.",
      "activity": "Use 40 paper counters to represent grain. Start with 20 for food, 10 for seed, and 10 for reserves. Remove 6 counters. One group divides the remaining 34 freely. The other must keep exactly 20 for food and 10 for seed and put the rest in reserve. Compare the allocations and explain who bears the loss under each rule.",
      "activity_key": "The fixed-allocation group has 4 in reserve (40 − 6 − 20 − 10). The open group could choose 18 for food, 10 for seed, and 6 for reserves. In that example, households give up 2 for food and the reserve loses 4 relative to the original plan.",
      "problem": "A household will receive 12, 9, or 6 sacks under three proposed rules. Find each shortfall if it needs 10 sacks. Which rules meet its need?",
      "answer": "The first rule has no shortfall and leaves two sacks above need. The second leaves a shortfall of one and the third a shortfall of four. This comparison says nothing about the other households.",
      "fig_title": "Allocation rules · sacks delivered in the model",
      "series": [
        [
          "Rule A",
          12.0
        ],
        [
          "Rule B",
          9.0
        ],
        [
          "Rule C",
          6.0
        ]
      ],
      "takeaway": "Opportunity cost is the value of the best alternative forgone. A goal, such as meeting minimum needs, gives the class a basis for comparing allocations."
    },
    "data": {
      "title": "U.S. corn for grain",
      "kind": "Official estimate",
      "unit": "bushels per acre",
      "values": [
        [
          "2022",
          "173.4"
        ],
        [
          "2023",
          "177.3"
        ],
        [
          "2024",
          "179.3"
        ]
      ],
      "areaAndOutput": [
        [78705, 13650531],
        [86506, 15340520],
        [82896, 14866744]
      ],
      "reading": "The USDA table describes modern U.S. corn harvested for grain. Harvested area can differ from planted area. These data do not tell us what ancient farms yielded.",
      "prompt": "Calculate the percentage changes in harvested area, yield, and output from 2023 to 2024. Use the area and yield columns to explain why output fell as yield rose.",
      "answer": "Divide each change by its 2023 value and multiply by 100. Harvested area: −4.2%; yield: +1.1%; output: −3.1%. For example, (82,896 − 86,506) ÷ 86,506 × 100 ≈ −4.2%. Output ≈ yield × harvested area. The drop in harvested area outweighed the rise in yield.",
      "source": [
        "USDA National Agricultural Statistics Service. Crop Production 2024 Summary, January 2025.",
        "https://esmis.nal.usda.gov/sites/default/release-files/k3569432s/nk324887m/qn59s0097/cropan25.pdf#page=9",
        "Pages 9–10, United States row for corn harvested for grain, 2022–24. Area and production are reported in thousands."
      ],
      "note": 3
    }
  },
  {
    "number": 2,
    "title": "Money, credit, and trust",
    "branch": "Foundations",
    "standard": "12.1, 12.2",
    "case": "Ancient ledgers and paper money in China",
    "inquiry": "What makes a promise acceptable in exchange?",
    "read": [
      [
        "Mesopotamian tablets record transactions involving commodities. Across a different time and place, paper notes in Song China show how an issuer could make a lighter instrument useful in exchange. The existence of a written record tells us that obligations were recorded. By itself it does not tell us whether a particular obligation could circulate between strangers. That distinction matters when comparing an account with a banknote.",
        [
          1,
          2
        ]
      ],
      [
        "Economists distinguish three functions of money: a medium of exchange used in transactions, a unit of account used to state prices, and a store of value used to carry purchasing power forward. An instrument can perform one function better than another. A note can carry a price denomination even when merchants start accepting it at a discount because they doubt its redemption.",
        []
      ]
    ],
    "sources": [
      [
        "Smithsonian National Museum of American History. Cuneiform Tablet.",
        "https://www.si.edu/object/cuneiform-tablet%3Anmah_1848668",
        "Artifact description of recorded exchange."
      ],
      [
        "University of Oxford, Cabinet. Printing and the state: the first paper money.",
        "https://www.cabinet.ox.ac.uk/printing-and-state-first-paper-money",
        "Historical interpretation and artifact context. Distinguish Song paper currency from the later Yuan account included there."
      ],
      [
        "Federal Reserve Board. Currency in Circulation: Value.",
        "https://www.federalreserve.gov/paymentsystems/coin_currcircvalue.htm",
        "Year-end face value by denomination, 2024 row. Selected denominations are shown."
      ]
    ],
    "people": "A buyer values convenience, a merchant needs confidence that suppliers will accept payment, and an issuer needs a way to sustain trust. A household holding its savings in notes bears a loss if purchasing power falls.",
    "lab": "A merchant owes a miller 12 units. The merchant pays 7 with notes and records the rest as credit. What remains due? If the miller can buy only 80 percent of the usual goods with the notes, how many units of usual purchasing power did the 7 notes provide?",
    "figure": [
      "Debt 12",
      "Paid 7",
      "Balance 5"
    ],
    "key": "5 units remain due. The notes buy 5.6 units of goods at the usual valuation. The obligation and purchasing power measure different things.",
    "quiz": {
      "prompt": "Which money function is used when a seller lists a price in units?",
      "choices": [
        "Store of value",
        "Medium of exchange",
        "Unit of account"
      ],
      "answer": 2
    },
    "write": "Compare a private ledger entry and a paper note. Explain how each could depend on a different kind of trust.",
    "rubric": "Distinguishes trust in a named debtor or recordkeeper from wider confidence in an issuer and future acceptance. Uses at least one detail from the assigned source accounts.",
    "ext": "Design a three-person exchange where transferable notes make trade possible in fewer transactions. Then add a redemption risk and explain which trader faces the largest exposure.",
    "goals": [
      "Identify the three functions of money.",
      "Explain why an issuer’s credibility affects acceptance."
    ],
    "exp": {
      "num": "02",
      "title": "A note can be useful for payment and weak as savings",
      "reading1": "An account can tell a miller that a specific farmer owes five units. A paper note can be passed to a person who never met either of them, provided that recipient expects to spend or redeem it. A record of personal debt therefore raises questions about the borrower and enforcement, while a note raises questions about who issues it, how easy it is to verify, and whether others will accept it.",
      "reading2": "Our three functions of money also help describe partial failures. A shop may keep a common unit for posted prices while imposing a larger charge for payment in a distrusted form. Another shop may accept the same form routinely but hold very little overnight. Separate the fact of acceptance in one transaction from the ability to preserve purchasing power over time.",
      "source_task": "Compare the Smithsonian artifact [1] with Oxford’s paper-money account [2]. Explain why the existence of an accounting record does not establish that the debt could circulate widely.",
      "source_key": "The artifact documents recordkeeping. Transferability requires additional evidence. Paper currency is a distinct payment instrument, and who accepts a note can depend on the issuer and the rules of redemption.",
      "activity": "Give each pair a ledger and four tokens. Let pairs trade twice with known partners. Next require one trade with an unfamiliar pair. Introduce two issuers with different promises about redemption. Record which tokens trade at face value and which trade at a discount.",
      "activity_key": "Token acceptance may vary because participants evaluate credibility and future use. Avoid assuming any classroom pattern is evidence about the real purchasing power of Song currency.",
      "problem": "A merchant accepts 20 notes at 75% of face value. How much usual purchasing power do they receive? What function is being tested?",
      "answer": "15 units of usual purchasing power. The decline bears on the store-of-value function. Whether the notes still work as a medium depends on actual acceptance.",
      "fig_title": "Value of 20 notes · classroom units",
      "series": [
        [
          "Face value",
          20.0
        ],
        [
          "Accepted value",
          15.0
        ]
      ],
      "takeaway": "An instrument can be usable in exchange while losing purchasing power."
    },
    "data": {
      "title": "U.S. banknotes outstanding by selected denomination",
      "kind": "Official statistic",
      "unit": "billions of dollars, December 31, 2024",
      "values": [
        [
          "$1 notes",
          "14.9"
        ],
        [
          "$20 notes",
          "221.3"
        ],
        [
          "$100 notes",
          "1915.5"
        ]
      ],
      "reading": "Read the Federal Reserve dollar-value table. These bars show the face value of notes in circulation. They do not count transactions or identify where the notes are held.",
      "prompt": "What share of all U.S. currency value in the table was in $100 notes? Use the reported total of $2,322.9 billion. Can the table tell which denomination buyers used most often?",
      "answer": "1,915.5 ÷ 2,322.9 ≈ 82.5%. The stock of face value cannot reveal transaction frequency.",
      "source": [
        "Federal Reserve Board. Currency in Circulation: Value.",
        "https://www.federalreserve.gov/paymentsystems/coin_currcircvalue.htm",
        "Year-end face value by denomination, 2024 row. Selected denominations are shown."
      ],
      "note": 3
    }
  },
  {
    "number": 3,
    "title": "Markets, prices, and trade",
    "branch": "Foundations",
    "standard": "12.1, 12.2, 12.6",
    "case": "Kilwa and Indian Ocean trade",
    "inquiry": "What changes when access to a market becomes more expensive?",
    "read": [
      [
        "Kilwa Kisiwani and Songo Mnara were trading ports off present-day Tanzania. UNESCO describes Kilwa merchants trading goods including gold, pearls, imported pottery, and porcelain between the thirteenth and sixteenth centuries. Finds and surviving structures establish links across regions. A cargo list alone does not reveal the price a producer received or how much of a merchant's revenue became profit.",
        [
          1
        ]
      ],
      [
        "A supply curve describes how much sellers offer at different prices. A demand curve describes how much buyers want at those prices. Equilibrium occurs when quantity supplied equals quantity demanded. More expensive transport raises sellers' costs and can shift supply left. A move caused by a change in the good's own price occurs along a given curve. Comparative advantage is a separate question: which producer gives up less of another good to make one more unit?",
        []
      ]
    ],
    "sources": [
      [
        "UNESCO World Heritage Centre. Ruins of Kilwa Kisiwani and Ruins of Songo Mnara.",
        "https://whc.unesco.org/en/list/144",
        "Historical setting and trading connections."
      ],
      [
        "Federal Reserve Education. Economic Fundamentals: High School Curriculum.",
        "https://www.federalreserveeducation.org/teaching-resources/economics/curriculum/fref-high-school",
        "Teacher reference for decision-making and market instruction."
      ],
      [
        "Port of Los Angeles. Annual Container Statistics.",
        "https://portoflosangeles.org/business/statistics/container-statistics",
        "Calendar-year counts in TEU, divided by one million for display. Measurements describe Los Angeles, not Kilwa."
      ]
    ],
    "people": "A port merchant may change suppliers, while a small producer has fewer buyers. A port authority may collect revenue or maintain facilities. Keep the classroom price schedule distinct from evidence about the actual port.",
    "lab": "At prices 2, 4, and 6, quantity demanded is 10, 8, and 6. Initial supply is 4, 8, and 10. After a freight shock supply is 2, 4, and 6. Find both equilibria. Then compare specialization: A makes 8 units of grain or 4 cloth per day, while B makes 6 grain or 6 cloth. Who has comparative advantage in cloth?",
    "figure": [
      "Initial: price 4 / quantity 8",
      "Freight rises",
      "New: price 6 / quantity 6"
    ],
    "key": "Initial equilibrium is price 4, quantity 8. The new equilibrium is price 6, quantity 6. A gives up 2 grain per cloth, while B gives up 1. B has comparative advantage in cloth.",
    "quiz": {
      "prompt": "Higher freight costs with demand unchanged typically cause which initial change?",
      "choices": [
        "A leftward shift of supply",
        "A movement along the original supply curve only",
        "A rightward shift of demand"
      ],
      "answer": 0
    },
    "write": "Explain how an imported artifact and a classroom equilibrium diagram answer different questions about Kilwa.",
    "rubric": "Cites the source account as evidence of traded goods or connections; explains that the values in the graph are a model; correctly describes both price and quantity effects.",
    "ext": "Write linear supply and demand equations consistent with the initial and new equilibria. Test whether different slopes change the size of the price response.",
    "goals": [
      "Graph supply, demand, and equilibrium before and after a shift.",
      "Compute comparative advantage using opportunity cost."
    ],
    "exp": {
      "num": "03",
      "title": "Two models for one port",
      "reading1": "A port connects buyers and sellers who otherwise would have fewer options. In a supply-and-demand model, increased freight costs raise the delivered marginal cost of a typical unit. If demand holds steady, fewer units change hands at the new market price. Merchants can change routes or suppliers, which may take time and can alter the shape of supply.",
      "reading2": "Comparative advantage explains why two producers can gain from specializing even if one is more productive in every good. It compares what each producer gives up. The supply-and-demand schedule asks a different question: the price and quantity at which units trade in a particular market. Combining the models requires an explicit assumption about the freight charge and whether the potential gains from trade cover it.",
      "source_task": "Use UNESCO’s description of Kilwa [1] to identify an actual trade connection. Explain why neither the classroom equilibrium nor the two-producer example can be read as a measured historical price.",
      "source_key": "Kilwa’s trade in imported ceramics or other goods supports a historical connection. The model values were chosen to demonstrate mechanisms and are not estimates from excavation or port records.",
      "activity": "On graph paper, have teams plot the original weekly market schedule and the higher-cost schedule. Add a ceiling at price 4 after the shift. Ask teams to explain the resulting shortfall using the graph, then switch roles between buyers and sellers.",
      "activity_key": "At price 4 after the shock, quantity demanded is 8 and supplied is 4. The shortage is 4. The ceiling can affect access in ways the graph does not specify, such as waiting time or rationing.",
      "problem": "At prices 5, 7, and 9, demand is 18, 14, and 10. Supply is 8, 14, and 20. A higher freight charge changes supply to 4, 8, and 10. Find both equilibria.",
      "answer": "The initial equilibrium is price 7, quantity 14; the later equilibrium is price 9, quantity 10.",
      "fig_title": "Market outcomes · classroom equilibrium quantities",
      "series": [
        [
          "Before freight shock",
          14.0
        ],
        [
          "After freight shock",
          10.0
        ]
      ],
      "takeaway": "A supply shift changes equilibrium price and quantity. A price ceiling below that equilibrium prevents the price from clearing the market."
    },
    "data": {
      "title": "Container traffic at the Port of Los Angeles",
      "kind": "Official port count",
      "unit": "millions of twenty-foot equivalent units (TEU)",
      "values": [
        [
          "2004",
          "7.321440"
        ],
        [
          "2014",
          "8.340066"
        ],
        [
          "2024",
          "10.297352"
        ]
      ],
      "reading": "Read the port’s annual totals, which count throughput in standard container-size equivalents. Use Kilwa’s UNESCO record for historical connections and this port dataset for a modern example of measured shipping volumes.",
      "prompt": "By what percentage did throughput change from 2004 to 2024? What extra data would you need to test whether the change was associated with lower freight prices?",
      "answer": "About 40.6%. Use matched freight rates, route and goods mix, capacity, and demand. Throughput is neither freight price nor the dollar value of cargo.",
      "source": [
        "Port of Los Angeles. Annual Container Statistics.",
        "https://portoflosangeles.org/business/statistics/container-statistics",
        "Calendar-year counts in TEU, divided by one million for display. Measurements describe Los Angeles, not Kilwa."
      ],
      "note": 3
    }
  },
  {
    "number": 4,
    "title": "Government, taxes, and public goods",
    "branch": "Foundations",
    "standard": "12.1, 12.3",
    "case": "Rome, Ostia, and a city budget",
    "inquiry": "Who pays when a government promises a service?",
    "read": [
      [
        "Ostia connected Rome to Mediterranean trade. At the archaeological site, warehouses and evidence of port administration help explain how imported grain could be unloaded, stored, and transferred. Some grain was destined for public distributions. The facilities and rules supporting that system suggest that provisioning a large city required logistics as well as production.",
        [
          1
        ]
      ],
      [
        "Taxes transfer resources to government. Borrowing moves some financing into the future. A pure public good is both difficult to exclude people from using and nonrival in consumption. A food ration is rival even when a government provides it. A streetlight is closer to a local public good. The distinction helps us ask who might otherwise pay, who can be served, and where congestion or eligibility changes the analysis.",
        []
      ]
    ],
    "sources": [
      [
        "Parco archeologico di Ostia antica. Grain and Bread.",
        "https://ostiaantica.cultura.gov.it/en/trails/grain-and-bread/",
        "Evidence about harbor logistics and Roman grain distribution."
      ],
      [
        "California Department of Education. History–Social Science Content Standards, Grade 12.",
        "https://www.cde.ca.gov/be/st/ss/documents/histsocscistnd.pdf",
        "Teaching reference for the role and costs of government."
      ],
      [
        "U.S. Treasury. Combined Statement of Receipts, Outlays, and Balances, FY 2024, Financial Highlights.",
        "https://fiscal.treasury.gov/system/files/files/reports-statements/combined-statement/cs2024/2024-cs-final.pdf",
        "Official cash-budget totals. The signed balance was minus $1,832.4 billion."
      ]
    ],
    "people": "Residents may want dependable access to food, merchants reliable transport, and officials a stable budget. Ask whether a beneficiary is the same person who bears a tax, and whether an official rule produces the intended result.",
    "lab": "A city has 120 budget units. It plans 45 for roads, 50 for food support, and 20 for water access. Revenue falls by 12. How large is the funding gap? Propose one cut or financing change and say who bears the cost.",
    "figure": [
      "Revenue 120 → 108",
      "Planned spending 115",
      "Gap 7"
    ],
    "key": "The initial surplus is 5. After the revenue decline there is a gap of 7. A justified answer identifies a service or tax affected and explains who would bear the adjustment.",
    "quiz": {
      "prompt": "Which item is closest to a pure public good for nearby households?",
      "choices": [
        "A sack of grain delivered to one family",
        "A rented storage locker",
        "Light provided by a streetlamp"
      ],
      "answer": 2
    },
    "write": "How would the evidence needed to judge grain access in Ostia differ from the evidence needed to balance a city budget?",
    "rubric": "Distinguishes logistics and distribution from a simulated budget and includes one appropriate observation about who is eligible, taxed, or excluded.",
    "ext": "Compare a fee, a general tax, and borrowing for a port improvement. Describe who pays in each case and when, and whether the financing choice would change usage.",
    "goals": [
      "Distinguish public provision from a public good.",
      "Evaluate who pays for and benefits from a government service."
    ],
    "exp": {
      "num": "04",
      "title": "Rules, budgets, and who benefits",
      "reading1": "Romans moving grain through Ostia and city officials planning a modern public budget operate in different institutions. Both provide ways to ask who pays for infrastructure and who can use what it supplies. A warehouse can be publicly operated while each sack remains rival: grain delivered to one person cannot also be delivered to another.",
      "reading2": "One way to evaluate spending is to compare the next unit of public benefit with the next unit of public cost. Another is to ask which residents receive the benefit. A road repair and direct food support can have beneficiaries who differ by location or eligibility. Financing through debt also changes the timing of payments, a question absent from lists that show spending alone.",
      "source_task": "Use the Ostia archaeological account [1]. Identify physical evidence of logistics, then propose a separate document needed to investigate eligibility for distribution.",
      "source_key": "Storage or port facilities show the capacity to handle grain. Records of eligibility, distributions, or recipients could help investigate access.",
      "activity": "Hold a short budget hearing. Assign groups to road users, food recipients, and taxpayers. Each submits one proposal and identifies its revenue source. Introduce a revenue shortfall halfway through and ask groups to revise.",
      "activity_key": "Require the arithmetic to balance and the proposal to identify a specific burden. An argument about equity can earn full credit with more than one feasible budget.",
      "problem": "Public spending is 115. Current tax revenue is 103. Show two ways to close the gap and name a group bearing costs in each case.",
      "answer": "The gap is 12. A 12-unit tax increase, cut, or borrowing issue balances the immediate statement. Borrowing implies future repayment or refinancing; cuts and taxes change burdens through specific programs and taxpayers.",
      "fig_title": "Budget adjustment · classroom units",
      "series": [
        [
          "Planned spending",
          115.0
        ],
        [
          "Tax revenue",
          103.0
        ],
        [
          "Gap",
          12.0
        ]
      ],
      "takeaway": "Separate who benefits, who pays, and when payment is due."
    },
    "data": {
      "title": "U.S. federal receipts and outlays, FY 2024",
      "kind": "Official fiscal statistic",
      "unit": "billions of current U.S. dollars",
      "values": [
        [
          "Receipts",
          "4918.1"
        ],
        [
          "Outlays",
          "6750.5"
        ],
        [
          "Deficit magnitude",
          "1832.4"
        ]
      ],
      "reading": "Read the Treasury summary table. The third bar is the positive magnitude of a deficit, not another expense to add to the outlay total. It covers government cash operations in the fiscal year ended September 30.",
      "prompt": "Verify the deficit and express it as a percent of receipts. Why can this table alone not tell which group benefited most?",
      "answer": "The deficit was $1,832.4 billion, about 37.3% of receipts. To compare benefits, examine program allocations, eligibility, and evidence on actual recipients.",
      "source": [
        "U.S. Treasury. Combined Statement of Receipts, Outlays, and Balances, FY 2024, Financial Highlights.",
        "https://fiscal.treasury.gov/system/files/files/reports-statements/combined-statement/cs2024/2024-cs-final.pdf",
        "Official cash-budget totals. The signed balance was minus $1,832.4 billion."
      ],
      "note": 3
    }
  },
  {
    "number": 5,
    "title": "Wages and bargaining power",
    "branch": "Work and opportunity",
    "standard": "12.4",
    "case": "Black Death and the Flint strike",
    "inquiry": "What makes a worker able to refuse an offer?",
    "read": [
      [
        "England's Statute of Labourers of 1351 followed the initial shock of the Black Death. The law regulated wages and the movement of workers. Its text shows what lawmakers tried to control. To judge whether employers actually paid those wages we would also need evidence of wages, enforcement, and alternative work in specific places.",
        [
          1
        ]
      ],
      [
        "The Flint sit-down strike of 1936–37 took a different path to changing leverage. Coordinated workers occupied facilities and interrupted production at General Motors. One can compare the cost of lost wages to workers with the cost of a production stoppage to managers, while allowing for differences in legal power, income, organization, and available alternatives.",
        [
          2
        ]
      ]
    ],
    "sources": [
      [
        "The National Archives (UK). Plague, with the Statute of Labourers.",
        "https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-time-period/early-modern/plague/",
        "Archival context for the 1351 law."
      ],
      [
        "University of Michigan–Flint Library. Labor History and UAW.",
        "https://libguides.umflint.edu/LocalHistory/labor",
        "Guide to Flint labor sources and the 1936–37 strike."
      ],
      [
        "Bureau of Labor Statistics. Union Members, 2024.",
        "https://www.bls.gov/news.release/archives/union2_01282025.htm",
        "BLS release identifies 1983 and 2024 national membership rates and population."
      ]
    ],
    "people": "Labor scarcity can improve a worker's outside option when other employers are hiring. A worker unable to go elsewhere may have much less bargaining power. Unions, minimum wages, and unemployment insurance affect choices or rules through distinct mechanisms.",
    "lab": "With labor demand fixed, illustrate the effect of fewer available workers. Now consider a strike fund holding 900 units and paying 150 units per day. How many full days can the fund pay? Name a nonfinancial factor it does not capture.",
    "figure": [
      "Labor supply falls",
      "Wages face upward pressure",
      "Laws and collective action affect outcomes"
    ],
    "key": "The simple competitive model predicts a higher equilibrium wage and lower employment. The fund lasts 6 full days. Laws, access to replacement workers, and community support are examples of omitted factors.",
    "quiz": {
      "prompt": "Which change directly improves an individual worker's outside option?",
      "choices": [
        "A record of the old wage only",
        "A credible offer from another employer",
        "A longer commute to every alternative employer"
      ],
      "answer": 1
    },
    "write": "Compare what an English wage law and a Flint strike source can establish about employers' and workers' bargaining power.",
    "rubric": "Uses both sources, distinguishes attempted regulation from observed outcomes, and identifies a constraint specific to each case.",
    "ext": "Compare a competitive labor market with a single dominant employer. Explain why the simple effect of a wage floor can depend on market structure and enforcement.",
    "goals": [
      "Explain labor supply and workers’ outside options.",
      "Compare statutory wage rules and collective bargaining."
    ],
    "exp": {
      "num": "05",
      "title": "Outside options and equal wages",
      "reading1": "Workers with several possible employers have a stronger fallback position than workers who cannot move or whose skills are tied to a single plant. A cut in labor supply can raise pay in a simple competitive model. Rules that limit movement, or a dominant employer able to set terms, can change how much of that pressure reaches any particular worker.",
      "reading2": "A collective stoppage changes the bargaining calculation by coordinating workers who might have little leverage individually. It can also impose immediate costs on households with little savings. Evidence from demands, letters, and strike accounts can show these rival pressures. Wage totals alone cannot show how long a worker can wait or how reliably promises will be enforced.",
      "source_task": "Compare the Statute of Labourers account [1] and Flint archive guide [2]. Write one sentence identifying what would count as evidence of employer conduct under each case.",
      "source_key": "For England, pay or court records could reveal enforcement or evasion. For Flint, production logs, negotiation records, and contemporary testimony can show the costs and actions on both sides.",
      "activity": "Run a negotiation in which workers have a small fund and managers have a cost per day of interrupted production. Let students negotiate once with isolated workers, then with a trusted common fund. Debrief what the model leaves out.",
      "activity_key": "Pooling support can extend feasible action, while legal and political factors remain outside the model. Outcomes may vary with assumptions about replacement workers and the reliability of commitments.",
      "problem": "A common fund holds 1,200 and supports 24 households at 10 each per day. What is the duration? If contributions raise the fund to 1,440, how many additional days are feasible?",
      "answer": "The daily cost is 240. The fund lasts five days and then six days, one more day.",
      "fig_title": "Bargaining runway · modeled days",
      "series": [
        [
          "Original fund",
          5.0
        ],
        [
          "With extra contributions",
          6.0
        ]
      ],
      "takeaway": "An outside option is a credible alternative; being able to wait can make that option more credible."
    },
    "data": {
      "title": "U.S. union membership among wage and salary workers",
      "kind": "Official survey estimate",
      "unit": "percent of wage and salary workers",
      "values": [
        [
          "1983",
          "20.1"
        ],
        [
          "2024",
          "9.9"
        ]
      ],
      "reading": "Read the BLS release and identify the denominator. The comparison does not measure union membership in medieval England or the Flint plant, and it cannot identify causes of wage changes by itself.",
      "prompt": "Find the change in percentage points and the relative percent change. Why are they different quantities?",
      "answer": "A decline of 10.2 percentage points and about 50.7% relative to the 1983 rate. One subtracts rates and the other divides the difference by the initial rate.",
      "source": [
        "Bureau of Labor Statistics. Union Members, 2024.",
        "https://www.bls.gov/news.release/archives/union2_01282025.htm",
        "BLS release identifies 1983 and 2024 national membership rates and population."
      ],
      "note": 3
    }
  },
  {
    "number": 6,
    "title": "Silver and global exchange",
    "branch": "Money and policy",
    "standard": "12.2, 12.6",
    "case": "Potosí and the Manila–Acapulco trade",
    "inquiry": "How can demand in one market affect labor far away?",
    "read": [
      [
        "At Potosí in present-day Bolivia, silver extraction encouraged the development of mills and an extensive mining city. That material record shows the scale of production. It does not by itself show how work was recruited or how income was distributed. A history of the silver economy should examine both the traders who could choose routes and the labor obligations imposed under colonial rule.",
        [
          1
        ]
      ],
      [
        "Across the Pacific, the Manila galleons connected Acapulco and Manila. Asian goods and American silver moved through networks involving many traders. Potosí is a production center and Acapulco–Manila is a shipping leg. A documented cargo is needed before attributing a particular shipment to a particular mine. Silver served commerce because it could be weighed, priced, transported, and accepted in multiple markets.",
        [
          2
        ]
      ]
    ],
    "sources": [
      [
        "UNESCO World Heritage Centre. City of Potosí.",
        "https://whc.unesco.org/en/list/420/",
        "Mining landscape and production context."
      ],
      [
        "Metropolitan Museum of Art. The Manila Galleon Trade, 1565–1815.",
        "https://www.metmuseum.org/essays/the-manila-galleon-trade-1565-1815",
        "Trade route and goods exchanged across the Pacific."
      ],
      [
        "U.S. Geological Survey. Mineral Commodity Summaries 2025, Silver.",
        "https://pubs.usgs.gov/periodicals/mcs2025/mcs2025.pdf#page=167",
        "2025 report vintage; world mine-production estimates and rounded totals."
      ]
    ],
    "people": "Miners, officials, shipowners, and artisans had different control over production, taxes, transport, and prices. The same silver trade could provide one group with a new market and another with a heavier obligation.",
    "lab": "An illustrative cargo contains 90 silver units. A duty takes 10 units, transport costs 12, and loss consumes 3. How much remains? If a broker takes 5 additional units, calculate what remains to trade.",
    "figure": [
      "Extraction",
      "Transport and duty",
      "Exchange for goods"
    ],
    "key": "65 units remain after duty, transport, and loss. After the broker takes 5, 60 remain. The model accounts for transactions, not working conditions.",
    "quiz": {
      "prompt": "What evidence most directly connects a specific shipment with a specific mine?",
      "choices": [
        "A global estimate of silver output",
        "A reliable manifest and linked production records",
        "A general map of the Pacific"
      ],
      "answer": 1
    },
    "write": "Use both sources to explain how a production center and a trading route can belong to the same system even when the path of individual shipments is uncertain.",
    "rubric": "Differentiates production from exchange, discusses a labor or sovereignty question, and explains the evidentiary limit.",
    "ext": "Model the local demand for silver when a foreign buyer enters the market. Discuss how changes in market price could affect the mine owner and miners under different labor arrangements.",
    "goals": [
      "Trace silver from production to international trade.",
      "Distinguish evidence about a network from evidence about one cargo."
    ],
    "exp": {
      "num": "06",
      "title": "A trade route is not a shipment record",
      "reading1": "Potosí and the Manila galleons are useful parts of a connected world economy, but a city and a route are different kinds of evidence. A mining landscape shows that people and infrastructure were organized around extracting silver. A Pacific trade record can show the goods a vessel moved. Claiming that a named shipment contained silver from a named mine requires an evidentiary link such as matching records of purchase, refining, or shipment.",
      "reading2": "Costs along the route affected the eventual terms of exchange. Metal could be taxed, lost, or sold through an intermediary. A miner under compulsory obligations and a trader choosing among ports did not exercise comparable choice. A full explanation should treat profits, prices, rights, and exposure to loss as separate questions rather than using the movement of goods alone to infer who gained.",
      "source_task": "Compare the UNESCO Potosí account [1] and the Met account of the galleons [2]. Label each statement about origin, destination, or production as documented, inferred, or unknown.",
      "source_key": "The sources establish a mining center and a Pacific link between named ports. They do not on their own trace any particular lot of silver from its mine to its destination.",
      "activity": "Assign teams to mines, state authorities, brokers, and merchants. Have each group describe one rule or price under its control and one risk handled by someone else. Assemble a schematic with two distinct parts: production and shipping.",
      "activity_key": "Require students to mark the link between the two with a question if they lack cargo-level provenance. Ask whether participants could refuse their role.",
      "problem": "From 150 cargo units, deduct 18 in duty, 15 in shipping, and 12 lost or delayed. What quantity is available to exchange immediately? What fraction of the original cargo is that?",
      "answer": "105 units, or 70 percent of the original shipment.",
      "fig_title": "Illustrative cargo account · silver units",
      "series": [
        [
          "Original cargo",
          150.0
        ],
        [
          "After duty",
          132.0
        ],
        [
          "After shipping",
          117.0
        ],
        [
          "Available now",
          105.0
        ]
      ],
      "takeaway": "A developed source argument distinguishes a documented route from the unverified path of a particular object."
    },
    "data": {
      "title": "Estimated world silver mine production",
      "kind": "Official estimate",
      "unit": "metric tons, rounded",
      "values": [
        [
          "2023",
          "25500"
        ],
        [
          "2024",
          "25000"
        ]
      ],
      "reading": "Read the USGS silver summary and its dates. This measures modern mine production, not silver shipped, silver prices, or colonial production at Potosí.",
      "prompt": "Find the change in metric tons and percent. Explain why it does not establish a change in silver exports.",
      "answer": "About 500 metric tons lower, or 2.0%. Production and exports can differ because of domestic use, stock changes, recycling, and timing.",
      "source": [
        "U.S. Geological Survey. Mineral Commodity Summaries 2025, Silver.",
        "https://pubs.usgs.gov/periodicals/mcs2025/mcs2025.pdf#page=167",
        "2025 report vintage; world mine-production estimates and rounded totals."
      ],
      "note": 3
    }
  },
  {
    "number": 7,
    "title": "How businesses earn and finance growth",
    "branch": "Business and markets",
    "standard": "12.1, 12.2",
    "case": "The Dutch East India Company and a neighborhood business",
    "inquiry": "How can a business show a profit and still lack cash?",
    "read": [
      [
        "The Dutch East India Company, founded in 1602, coordinated investment and trade across great distances. Its archives include records made by company officials and records of interactions with trading partners and other authorities. The company also operated through state-backed privileges and coercion. Its scale is useful for studying investment and power, while its institutional setting differs sharply from a neighborhood firm.",
        [
          1,
          2
        ]
      ],
      [
        "For a simple business, revenue equals units sold times price. Fixed costs do not change over the relevant output range. Variable costs rise as output increases. Break-even units equal fixed costs divided by the contribution per unit, rounded up to an achievable quantity. Profit counts expenses and sales for the period. Cash flow depends on when customers pay, when suppliers must be paid, and how purchases are financed.",
        []
      ]
    ],
    "sources": [
      [
        "UNESCO Memory of the World. Nomination of the Dutch East India Company archives.",
        "https://media.unesco.org/sites/default/files/webform/mow001/netherlands_voc_archives.pdf",
        "Collection context and perspectives documented in the archives."
      ],
      [
        "Rijksmuseum. The Dutch East India Company.",
        "https://www.rijksmuseum.nl/en/collection/node/The-Dutch-East-India-Company-VOC--45d4a3daf93e41baae6017768c3d93df",
        "Museum context for the chartered company and its activities."
      ],
      [
        "Apple Inc. Form 10-K, fiscal year ended September 28, 2024, consolidated statements.",
        "https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm",
        "Primary filing in SEC EDGAR. Company figures are given in millions of dollars."
      ]
    ],
    "people": "An owner needs enough cash now to keep operating. A lender looks for repayment, while a shareholder takes ownership risk. Suppliers, employees, and customers care about the timing of payments and the dependability of the business.",
    "lab": "Sell 100 meals at $12 each, with variable cost $7 per meal and fixed costs of $250. All costs are paid now. Customers pay $600 now and the balance next month. Calculate profit, current cash change, and break-even units.",
    "figure": [
      "Sales $1,200",
      "Costs $950",
      "Profit $250"
    ],
    "key": "Profit is $250. Current cash falls $350 because only $600 was received against $950 paid. Break-even is 50 meals at $5 contribution each.",
    "quiz": {
      "prompt": "Which transaction directly sells an ownership stake?",
      "choices": [
        "Issuing shares",
        "Issuing a bond",
        "Taking a bank loan"
      ],
      "answer": 0
    },
    "write": "Explain why a small business may need financing even when its sales cover its expenses over time. Compare a loan with selling an ownership share.",
    "rubric": "Correctly distinguishes the timing of cash receipts from profit and discusses repayment obligations and ownership dilution.",
    "ext": "Build a two-month cash-flow spreadsheet. Add a capacity constraint and estimate how late payments affect a financing decision even with steady profit.",
    "goals": [
      "Calculate profit, cash flow, and break-even output.",
      "Compare debt with selling equity."
    ],
    "exp": {
      "num": "07",
      "title": "Profit, cash, and the decision to expand",
      "reading1": "A restaurant can record revenue in a period when some customers still owe money. If suppliers and wages must be paid first, a profitable operation can still face a cash shortage. Profit helps assess whether activity generates value under an accounting convention. Cash flow helps assess whether the business can make payments today. A loan can bridge timing, but repayment creates another future claim on cash.",
      "reading2": "A company’s ability to raise funds also affects who bears risk. A lender normally receives promised payments under a contract. A shareholder purchases a residual stake and can gain or lose when the firm does well or fails. Historical chartered companies add a further question: which commercial rights depended on public authority or coercion? Those privileges should not be treated as a mere example of ordinary small-business competition.",
      "source_task": "Use the VOC archive descriptions [1–2]. List two groups whose actions appear in the surviving documents and one group whose experience may need corroboration elsewhere.",
      "source_key": "Company officials, traders, shippers, or authorities are visible in the archive descriptions. Compare papers made by commercial elites with evidence from people affected by their decisions.",
      "activity": "Provide a one-month ledger. Give students a fixed cost, sales price, variable cost, and an unexpected late payment. Have one student make a profit statement and another make a cash schedule. Swap and reconcile.",
      "activity_key": "A shareholder and a lender have different claims. Students should include the cost and repayment date of borrowing in their second-month plan.",
      "problem": "Sell 120 meals at $13, with a variable cost of $8 and fixed costs of $300. Only $900 is collected now. Find profit, present cash change if all costs are paid now, and break-even sales.",
      "answer": "Profit $300; costs $1,260; current cash change −$360; break-even 60 meals.",
      "fig_title": "One month · model dollars",
      "series": [
        [
          "Sales earned",
          1560.0
        ],
        [
          "Costs paid",
          1260.0
        ],
        [
          "Cash collected",
          900.0
        ]
      ],
      "takeaway": "Revenue is recognized when earned under the model; collection determines the cash received."
    },
    "data": {
      "title": "Apple FY 2024: profit and operating cash flow",
      "kind": "Company filing",
      "unit": "millions of U.S. dollars",
      "values": [
        [
          "Net income",
          "93736"
        ],
        [
          "Cash from operations",
          "118254"
        ]
      ],
      "reading": "Read Apple’s audited consolidated cash-flow statement. The reconciliation starts at net income and adjusts for items such as depreciation and changes in assets and liabilities. The bars are for a real corporation in one fiscal year.",
      "prompt": "Find the difference between operating cash flow and net income. Name one line that can contribute to the difference.",
      "answer": "$24,518 million. Depreciation and amortization, working-capital changes, or another correctly identified reconciliation item can contribute.",
      "source": [
        "Apple Inc. Form 10-K, fiscal year ended September 28, 2024, consolidated statements.",
        "https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm",
        "Primary filing in SEC EDGAR. Company figures are given in millions of dollars."
      ],
      "note": 3
    }
  },
  {
    "number": 8,
    "title": "Forced labor and commodity prices",
    "branch": "Work and opportunity",
    "standard": "12.2, 12.6",
    "case": "Atlantic slavery and sugar",
    "inquiry": "What can a commodity price tell us about the people who produced it?",
    "read": [
      [
        "Sugar plantations in the Caribbean operated within Atlantic systems of enslavement, shipping, finance, and trade. Enslaved people were subjected to violence and denied control over their labor. Records made by traders can show routes and the scale of commerce; their accounting categories reflect the purposes and power of those who created them.",
        [
          1,
          2
        ]
      ],
      [
        "Olaudah Equiano's published narrative describes his experiences on a slave ship and offers observations unavailable in a trader's ledger. His account is an authored work with a perspective, a readership, and a purpose. Students can compare what a witness describes with what a shipping record measures, and examine how each can corroborate or complicate the other.",
        [
          1
        ]
      ]
    ],
    "sources": [
      [
        "Smithsonian National Museum of American History. Olaudah Equiano.",
        "https://americanhistory.si.edu/explore/exhibitions/on-the-water/education/life-sea/equiano",
        "Primary narrative context. The account includes descriptions of enslavement and violence."
      ],
      [
        "SlaveVoyages. Trans-Atlantic Slave Trade Database.",
        "https://www.slavevoyages.org/voyage/database/",
        "Documentary database. Compare variable definitions and dated voyage records with testimony. For offline work, the NEH summary and rounded estimates are included on the real-data page."
      ],
      [
        "National Endowment for the Humanities. The Transatlantic Slave Trade Database.",
        "https://www.neh.gov/project/transatlantic-slave-trade-database",
        "Institutional summary of voyage-based research estimates. Treat every figure as an estimate of people, not a commodity quantity."
      ]
    ],
    "people": "Use testimony to study agency and the constraints imposed by slavery. Keep the agency of an enslaved person distinct from a merchant's freedom to enter a contract. Read for actions, choices under coercion, and what the sources record or obscure.",
    "lab": "A model factory sells 80 units at 4 units of money each. Recorded costs total 240. Calculate accounting profit. Then name two experiences or costs for which the resulting number offers no evidence.",
    "figure": [
      "Commercial records",
      "Testimony",
      "Historical interpretation"
    ],
    "key": "Revenue is 320 and recorded profit is 80. A correct answer distinguishes this accounting result from physical injury, loss of freedom, family separation, or costs imposed outside the producer's accounts.",
    "quiz": {
      "prompt": "Which source best addresses how a captive experienced a voyage?",
      "choices": [
        "A total of sugar shipped next year",
        "First-person testimony about the voyage",
        "A wholesale price list"
      ],
      "answer": 1
    },
    "write": "Explain what a voyage database and Equiano's narrative can establish. Use both to discuss why a low price cannot establish that production was harmless.",
    "rubric": "Accurately distinguishes quantitative voyage records and testimony; identifies coercion; avoids treating an individual account as evidence of every case.",
    "ext": "Review the variables and missing-value conventions in a voyage dataset. Explain how incomplete records could bias a conclusion and choose one way to report uncertainty.",
    "goals": [
      "Explain how coercion shaped commercial production.",
      "Compare the evidence in testimony and transaction records."
    ],
    "exp": {
      "num": "08",
      "title": "Commercial records and testimony",
      "reading1": "A voyage database allows researchers to count movements recorded in surviving documents. Its variables are useful for estimating scale and linking routes. Those same categories can erase the experiences they describe: a trader’s count of captives records people in commercial terms and reflects the power the trader exercised.",
      "reading2": "A published first-person account can give evidence of terror, resistance, and judgment under coercion. It has a narrator, audience, and purpose. This calls for careful attribution and comparison with other sources, rather than using one witness to describe every forced voyage. In the classroom, analyze institutions and evidence with care and avoid simulations that place students in roles as enslavers or captives.",
      "source_task": "Using the Equiano resource [1] and SlaveVoyages database description [2], identify two questions the sources can answer and one they answer better together.",
      "source_key": "A first-person narrative helps explain experience and choice under coercion. Database records help investigate the movement and scale of voyages. Together they widen the analysis, while gaps in coverage remain.",
      "activity": "Put a sample shipment count, a description of one kind of commercial record, and the linked testimony summary on separate cards. Ask groups to identify who produced each record, whose interests it reflects, and what question it cannot answer.",
      "activity_key": "A source written for trade administration is not neutral in how it categorizes people. A worksheet should distinguish a documented harm from an inferred claim about all similar cases.",
      "problem": "A classroom file contains 32 recorded voyages, of which 8 lack a departure year. What fraction lacks a year? Why would excluding those records change counts by decade?",
      "answer": "One-quarter or 25%. Exclusion lowers documented totals and could distort decade comparisons if missing dates are clustered rather than evenly distributed.",
      "fig_title": "Illustrative archive · modeled records",
      "series": [
        [
          "All known voyages",
          32.0
        ],
        [
          "Year identified",
          24.0
        ],
        [
          "Year missing",
          8.0
        ]
      ],
      "takeaway": "Always describe the population represented by the available records and what is missing."
    },
    "data": {
      "title": "People forced aboard and surviving the Middle Passage",
      "kind": "Historical research estimate",
      "unit": "millions of people, rounded",
      "values": [
        [
          "Forced aboard",
          "12.5"
        ],
        [
          "Survived Atlantic passage",
          "10.7"
        ]
      ],
      "reading": "Read the NEH summary of the Transatlantic Slave Trade Database and juxtapose it with Equiano’s account. These are reconstructed estimates for the transatlantic trade over 1526–1866, not complete individual counts or measures of all deaths and harms associated with enslavement.",
      "prompt": "Find the difference between the rounded estimates and express it as a share of those forced aboard. Explain what this figure leaves out.",
      "answer": "About 1.8 million, roughly 14.4%. This approximate difference applies to this passage and denominator; it does not count losses before embarkation or after arrival.",
      "source": [
        "National Endowment for the Humanities. The Transatlantic Slave Trade Database.",
        "https://www.neh.gov/project/transatlantic-slave-trade-database",
        "Institutional summary of voyage-based research estimates. Treat every figure as an estimate of people, not a commodity quantity."
      ],
      "note": 3
    }
  },
  {
    "number": 9,
    "title": "Technology, productivity, and working life",
    "branch": "Business and markets",
    "standard": "12.2, 12.4, 12.5",
    "case": "British textile factories and the 1833 Factory Act",
    "inquiry": "How do we tell whether higher production improved life?",
    "read": [
      [
        "The British textile factory concentrated machinery, labor, and scheduling in one workplace. Britain's 1833 Factory Act regulated conditions for children and required factory inspectors. UK Parliament describes four initial inspectors responsible for roughly 4,000 mills. A law can tell us which practices policymakers targeted and which enforcement mechanism they created. Its passage does not measure compliance nationwide.",
        [
          1
        ]
      ],
      [
        "Labor productivity measures output per unit of labor input, such as yards per hour. Higher output per hour can allow wages to rise, but wages, hours, safety, and purchasing power are separate measures. The effects of new technology depend in part on whether machinery works alongside a worker's abilities or performs tasks previously done by that worker.",
        []
      ]
    ],
    "sources": [
      [
        "UK Parliament. The 1833 Factory Act.",
        "https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact/",
        "Legislative overview, scope, and enforcement."
      ],
      [
        "Bureau of Labor Statistics. Handbook of Methods Glossary.",
        "https://www.bls.gov/opub/hom/glossary.htm",
        "Definitions for productivity and labor measures."
      ],
      [
        "Bureau of Labor Statistics. Productivity up 2.3 percent in 2024.",
        "https://www.bls.gov/opub/ted/2025/productivity-up-2-3-percent-in-2024.htm",
        "2025 release vintage; annual change in U.S. nonfarm business productivity. A value below zero is a decline."
      ]
    ],
    "people": "An owner cares about unit cost and sales. A worker and a household may care about income, lost time, dangerous conditions, and schooling. An inspector needs staffing and reliable access to know what a factory actually does.",
    "lab": "Factory A makes 480 yards in 120 labor hours. Factory B makes 600 yards in 100 hours. Calculate both productivity levels and the percent increase. Name two data series you would need to evaluate workers' living standards.",
    "figure": [
      "4 yards/hour",
      "6 yards/hour",
      "50% higher"
    ],
    "key": "A produces 4 yards/hour and B produces 6. The increase is 50 percent. Wages, prices, hours, injuries, and school attendance are possible additional measures.",
    "quiz": {
      "prompt": "Which claim follows from output per labor hour increasing?",
      "choices": [
        "Every worker earned more",
        "Labor productivity increased",
        "Every household purchased more goods"
      ],
      "answer": 1
    },
    "write": "Explain how the 1833 law and an output record could give different answers about whether industrialization improved children's lives.",
    "rubric": "Links legislation to an intended change, describes productivity accurately, and identifies evidence of implementation or welfare.",
    "ext": "Separate growth in output into growth in hours and growth in output per hour. Discuss how changes in the composition of the workforce can complicate the interpretation.",
    "goals": [
      "Calculate output per labor hour and its growth.",
      "Distinguish productivity measures from worker well-being."
    ],
    "exp": {
      "num": "09",
      "title": "Productivity is a ratio, and welfare is a question",
      "reading1": "A factory can produce a larger amount while using more hours, fewer hours, or the same hours. Total production does not tell us which has happened. Output per worker or hour measures productivity more directly. Even then, a rise can reflect better machines, learning, healthier inputs, or a changed mix of products.",
      "reading2": "Welfare requires a wider collection of sources. The Factory Act gives evidence of policy and intended enforcement. Inspection reports would help assess compliance. Wages, prices, hours, working conditions, and opportunities for schooling would help judge how particular people experienced industrial change. If production rises while injury increases, the two findings can coexist.",
      "source_task": "Read the parliamentary summary of the 1833 Factory Act [1]. Identify what an age rule or inspection requirement shows, and find one outcome that would need actual factory records.",
      "source_key": "The law and its summary show the regulatory goal and an enforcement mechanism. They do not prove that specific factories complied or how much children’s circumstances changed.",
      "activity": "Give teams different combinations of hours and output. Have them rank factories by total output, then by productivity. Give each a hypothetical wage, safety, or hour measure and ask them to recommend which statement about welfare is defensible.",
      "activity_key": "A high-productivity factory need not offer higher pay or safer work. Ask teams to use the units and timeframe when making each comparison.",
      "problem": "Factory X produces 525 units in 105 hours. Factory Y produces 648 in 108 hours. Calculate productivity and its percent increase from X to Y.",
      "answer": "X produces 5 units/hour; Y produces 6 units/hour. Relative productivity is 20% higher.",
      "fig_title": "Illustrative productivity · units per hour",
      "series": [
        [
          "Factory X",
          5.0
        ],
        [
          "Factory Y",
          6.0
        ]
      ],
      "takeaway": "An output ratio measures production efficiency. An assessment of living standards requires additional measures."
    },
    "data": {
      "title": "U.S. nonfarm business labor productivity",
      "kind": "Official statistic",
      "unit": "annual percent change, release vintage",
      "values": [
        [
          "2022",
          "-1.5"
        ],
        [
          "2023",
          "1.6"
        ],
        [
          "2024",
          "2.3"
        ]
      ],
      "reading": "Read the BLS productivity release to identify output per hour and the nonfarm business sector. Compare it with the 1833 Act reading, which concerns regulation and working conditions in a different era.",
      "prompt": "How many percentage points separate the 2022 and 2024 growth rates? What additional measures would you need before drawing conclusions about workers’ living standards?",
      "answer": "3.8 percentage points. Use wages, prices, work hours, job availability and safety or distribution data; aggregate productivity alone does not show who benefitted.",
      "source": [
        "Bureau of Labor Statistics. Productivity up 2.3 percent in 2024.",
        "https://www.bls.gov/opub/ted/2025/productivity-up-2-3-percent-in-2024.htm",
        "2025 release vintage; annual change in U.S. nonfarm business productivity. A value below zero is a decline."
      ],
      "note": 3
    }
  },
  {
    "number": 10,
    "title": "Competition and market power",
    "branch": "Business and markets",
    "standard": "12.2, 12.3",
    "case": "Standard Oil and a digital marketplace",
    "inquiry": "When can scale lower costs and weaken competition?",
    "read": [
      [
        "The U.S. Supreme Court's Standard Oil case is a legal record about conduct, structure, and the reach of antitrust law. The Supreme Court decided the case in 1911. A court decision helps trace what the government challenged and how judges treated the combination. To learn whether consumers gained in a particular market, a researcher would also need prices, quality, and evidence about entry and alternatives.",
        [
          1
        ]
      ],
      [
        "Economies of scale occur when average cost falls as output expands over a relevant range. Market power allows a firm to influence prices or other terms. A platform may be convenient because many buyers and sellers already use it, while rivals may find it hard to attract either side. Growth, efficiency, and barriers to entry can coexist. Evaluating a policy requires evidence about each.",
        []
      ]
    ],
    "sources": [
      [
        "United States Reports. Standard Oil Co. of New Jersey v. United States, 221 U.S. 1.",
        "https://www.govinfo.gov/app/details/USREPORTS-221/USREPORTS-221-1",
        "Primary court record."
      ],
      [
        "California Department of Education. History–Social Science Content Standards, Grade 12.",
        "https://www.cde.ca.gov/be/st/ss/documents/histsocscistnd.pdf",
        "Teacher reference for competition, price, and market institutions."
      ],
      [
        "U.S. District Court for the District of Columbia. United States v. Google LLC, memorandum opinion, August 5, 2024, ¶¶23–24.",
        "https://www.adexchanger.com/wp-content/uploads/2024/08/DOJ-Google-search-antitrust-Judge-Amit_Mehta-ruling.pdf",
        "Public federal court opinion hosted by a third party. Values describe the specified historical period and market."
      ]
    ],
    "people": "Consumers may value low prices or convenience. Suppliers may worry about fees and dependence on one buyer. A new rival may face a distribution barrier that an incumbent did not face.",
    "lab": "A firm has fixed costs of 800 and variable cost of 2 per unit. Calculate average cost at output of 100 and 400. Then name an observation that would help distinguish a technology advantage from control over distribution.",
    "figure": [
      "Output 100: average cost 10",
      "Output 400: average cost 4",
      "Ask who controls distribution"
    ],
    "key": "At 100 units total cost is 1,000, so average cost is 10. At 400 units total cost is 1,600, so average cost is 4. Evidence such as exclusive distribution contracts could help distinguish the mechanisms.",
    "quiz": {
      "prompt": "Which directly illustrates a barrier to entry?",
      "choices": [
        "A firm lowers cost by spreading fixed expenses",
        "Competitors cannot access an essential distribution channel",
        "A buyer compares the prices of several sellers"
      ],
      "answer": 1
    },
    "write": "Explain how you would assess a rule requiring a dominant marketplace to let sellers use competing services.",
    "rubric": "Identifies an expected benefit and cost, a plausible trade-off affecting a specific group, and evidence needed to assess entry or consumer outcomes.",
    "ext": "Compare perfect competition and a single seller using an inverse demand curve and constant marginal cost. Explain how assumptions about entry and substitution constrain your model.",
    "goals": [
      "Calculate average cost and identify a barrier to entry.",
      "Distinguish lower cost from market power using evidence."
    ],
    "exp": {
      "num": "10",
      "title": "The evidence needed to diagnose market power",
      "reading1": "Low prices can be a result of lower costs, vigorous competition, or a business strategy that changes after rivals leave. A single observation rarely identifies which mechanism matters. Compare prices over time, whether buyers can switch, the terms suppliers face, and the costs a rival confronts when trying to enter.",
      "reading2": "Consider two markets with identical prices. In one, customers can move any time and a rival can access distribution on similar terms. In the other, switching is costly and distributors face exclusive arrangements. Current prices match, yet the conditions for future competition differ. A policy response should specify which barrier it addresses and how it might affect customers and producers over time.",
      "source_task": "Inspect the Standard Oil court-record entry [1]. Identify one question on legal conduct and one question on consumer welfare that would need additional data.",
      "source_key": "A ruling can identify contested conduct and legal findings. Evaluating consumer welfare calls for price, quality, access, or entry evidence relevant to a specific market and period.",
      "activity": "Split teams into merchant, shopper, and platform operator. Give each team a proposed rule that allows merchants to list on more than one platform. Have students identify the behavior they expect to change and a measure of whether it did.",
      "activity_key": "A strong argument can defend different remedies if it specifies a market mechanism and recognizes costs and benefits. Avoid inferring harm from market share alone.",
      "problem": "Fixed cost is $600 and variable cost is $3 per unit. Find average cost at 100, 200, and 400 units. Does the pattern establish abuse of market power?",
      "answer": "Average costs are $9, $6, and $4.50. The pattern shows a scale economy under the model; it does not show exclusion, conduct, or consumer harm.",
      "fig_title": "Modeled average cost · dollars per unit",
      "series": [
        [
          "100 units",
          9.0
        ],
        [
          "200 units",
          6.0
        ],
        [
          "400 units",
          4.5
        ]
      ],
      "takeaway": "Economies of scale change cost. Market power concerns the ability to set terms or deter entry."
    },
    "data": {
      "title": "Google share of U.S. general search queries",
      "kind": "Court finding based on trial evidence",
      "unit": "percent of query volume",
      "values": [
        [
          "2009 all devices",
          "80"
        ],
        [
          "2020 all devices",
          "89.2"
        ],
        [
          "2020 mobile only",
          "94.9"
        ]
      ],
      "reading": "Read paragraphs 23–24 of the court’s 2024 memorandum opinion. Separate the time comparison for all devices from the same-year mobile subset. Do not use these shares as current observations.",
      "prompt": "How much did the all-device share rise, in percentage points? Why should you not add the 2020 mobile and all-device shares? What evidence, besides share, bears on market power?",
      "answer": "9.2 percentage points. Mobile queries are a subset with a different denominator. Look at entry barriers, distribution arrangements, substitution, and durability of the share.",
      "source": [
        "U.S. District Court for the District of Columbia. United States v. Google LLC, memorandum opinion, August 5, 2024, ¶¶23–24.",
        "https://www.adexchanger.com/wp-content/uploads/2024/08/DOJ-Google-search-antitrust-Judge-Amit_Mehta-ruling.pdf",
        "Public federal court opinion hosted by a third party. Values describe the specified historical period and market."
      ],
      "note": 3
    }
  },
  {
    "number": 11,
    "title": "Banking, interest, and financial panic",
    "branch": "Money and policy",
    "standard": "12.2, 12.3, 12.5",
    "case": "1930s bank runs and the 2007–09 crisis",
    "inquiry": "Can a bank be solvent but unable to meet today's withdrawals?",
    "read": [
      [
        "During the early 1930s, U.S. banking panics disrupted depositors' access to funds and the flow of credit. The financial crisis of 2007–09 involved stress in a different set of institutions and funding markets as well as banks. Comparing the two sharpens the distinction between a shared mechanism such as a rush for cash and a detail specific to one episode.",
        [
          1,
          2
        ]
      ],
      [
        "Cash and loans are examples of bank assets. Deposits are a liability because the bank owes funds to depositors. A bank is illiquid when it cannot make payments when due. It is insolvent when the value of assets falls below liabilities. An otherwise solvent bank may struggle to sell long-term loans quickly without accepting large losses.",
        []
      ]
    ],
    "sources": [
      [
        "Federal Reserve History. The Great Depression.",
        "https://www.federalreservehistory.org/time-period/great-depression",
        "Banking panic and policy chronology."
      ],
      [
        "Federal Reserve History. The Great Recession and Its Aftermath.",
        "https://www.federalreservehistory.org/essays/great-recession-and-its-aftermath",
        "Comparison of institutions, funding, and responses."
      ],
      [
        "Federal Deposit Insurance Corporation. 2020 Annual Report, Bank and Thrift Failures.",
        "https://archive.fdic.gov/view/fdic/13714/fdic_13714_DS1.pdf#page=147",
        "Annual FDIC counts, historical table. Counts differ from measures of losses or outstanding liabilities."
      ]
    ],
    "people": "A depositor wants access to funds. Businesses dependent on renewing credit may cut spending if lenders pull back. Policymakers weigh the costs of disruption against the incentives created by intervention.",
    "lab": "A bank has cash of 10, loans worth 100, and deposits of 100. Customers demand 18 now. Calculate equity, the immediate cash gap, and equity if loan values fall to 85 before any payments.",
    "figure": [
      "Cash 10",
      "Loans 100 → 85",
      "Deposits 100"
    ],
    "key": "Initial equity is 10. The cash gap is 8. If loan values fall to 85, assets are 95 and equity is minus 5. The cash gap and insolvency are different calculations.",
    "quiz": {
      "prompt": "What indicates insolvency in the balance sheet model?",
      "choices": [
        "Cash is below today's withdrawal request",
        "A loan is due next year",
        "The value of assets is below liabilities"
      ],
      "answer": 2
    },
    "write": "Compare a bank run in the 1930s with one mechanism of financial stress in 2007–09. Explain what short-term funding has to do with each.",
    "rubric": "Uses two case accounts, distinguishes the institutional details, and explains how payment timing can cause financial stress.",
    "ext": "Stress-test a bank funded by short-term borrowing and deposits. Model an asset sale discount and identify the point where an initial liquidity problem turns into insolvency.",
    "goals": [
      "Read a balance sheet and distinguish liquidity from solvency.",
      "Explain why a rush for cash can disrupt lending."
    ],
    "exp": {
      "num": "11",
      "title": "How funding stress travels",
      "reading1": "A bank uses assets of different maturities to meet liabilities that vary in how soon customers can claim them. A sufficient cushion of cash can meet normal withdrawals. If many customers demand payment at once and a bank must sell loans below their prior valuation, an initial shortage of cash can generate losses that cut into equity.",
      "reading2": "A useful comparison between crises separates timing, asset values, and funding structure. Depositors in an early bank panic and institutions pulling short-term funding in another crisis can both rush for safety, but the legal protections and instruments differ. A liquidity backstop addresses payment timing. A remedy for depleted capital addresses a different balance-sheet problem.",
      "source_task": "Read the Federal Reserve accounts of the Great Depression [1] and Great Recession [2]. State a feature the episodes share and one difference grounded in the accounts.",
      "source_key": "Stress on institutions and credit transmission are shared mechanisms. Funding sources, policy tools, and asset exposures differ; students should name a specific example from a reading.",
      "activity": "In pairs, one student runs a bank and the other runs a sequence of withdrawals. After round one, make an asset sale available at a discount. Change the discount for a second round and track cash, assets, liabilities, and equity in separate columns.",
      "activity_key": "For a withdrawal, reduce cash and deposit liabilities by the same amount. For asset losses, reduce assets and equity. This distinction is important in both rounds.",
      "problem": "A bank has 12 cash, 96 loans, and 100 deposits. Withdrawals of 15 are due. A second scenario values loans at 86. Compute initial equity, the cash gap, and revised equity before payment.",
      "answer": "Initial equity is 8, the cash gap is 3, and revised equity is −2. The bank is initially illiquid for these withdrawals and becomes insolvent under the lower valuation.",
      "fig_title": "Bank assets · classroom values",
      "series": [
        [
          "Assets initially",
          108.0
        ],
        [
          "Liabilities",
          100.0
        ],
        [
          "Assets after loss",
          98.0
        ]
      ],
      "takeaway": "Insolvency depends on asset values relative to liabilities; liquidity depends on payments due when assets cannot be converted to cash."
    },
    "data": {
      "title": "U.S. bank and thrift failures during the financial crisis",
      "kind": "Official administrative count",
      "unit": "institutions",
      "values": [
        [
          "2008",
          "25"
        ],
        [
          "2009",
          "140"
        ],
        [
          "2010",
          "157"
        ]
      ],
      "reading": "Read the FDIC failures table alongside the two Fed history readings. These counts are failures reported by the FDIC; they do not classify each failure as a run or measure the scale of its losses.",
      "prompt": "Find the 2008–2010 total and compare the 2009 count with 2008 as a multiple.",
      "answer": "322 failures across the three years. The 2009 count was 5.6 times the 2008 count. A count weights large and small institutions equally.",
      "source": [
        "Federal Deposit Insurance Corporation. 2020 Annual Report, Bank and Thrift Failures.",
        "https://archive.fdic.gov/view/fdic/13714/fdic_13714_DS1.pdf#page=147",
        "Annual FDIC counts, historical table. Counts differ from measures of losses or outstanding liabilities."
      ],
      "note": 3
    }
  },
  {
    "number": 12,
    "title": "Recession, jobs, and public policy",
    "branch": "Money and policy",
    "standard": "12.3, 12.5",
    "case": "The Great Depression and New Deal",
    "inquiry": "How do we measure a downturn and judge a response?",
    "read": [
      [
        "The Great Depression was a sharp, prolonged fall in economic activity accompanied by high unemployment and banking distress. Recovery efforts included changes in public spending and financial institutions. The timing of a policy and subsequent recovery can suggest a mechanism, but timing alone cannot show how much of the recovery the policy caused. Comparisons should track what was happening elsewhere at the same time.",
        [
          1
        ]
      ],
      [
        "Real GDP adjusts for price changes; nominal GDP is measured at current prices. The unemployment rate divides the unemployed by the labor force, which includes the employed and unemployed. People entering or leaving that denominator can change the rate even when the number of job holders moves in the opposite direction. Fiscal policy includes government taxation and spending.",
        []
      ]
    ],
    "sources": [
      [
        "Federal Reserve History. The Great Depression.",
        "https://www.federalreservehistory.org/essays/great-depression",
        "Historical indicators and policy context."
      ],
      [
        "Bureau of Labor Statistics. Handbook of Methods Glossary.",
        "https://www.bls.gov/opub/hom/glossary.htm",
        "Labor force and unemployment definitions."
      ],
      [
        "U.S. National Archives. Franklin D. Roosevelt’s First Inaugural Address, March 4, 1933.",
        "https://www.archives.gov/education/lessons/fdr-inaugural",
        "Public address. Distinguish claims and announced aims from later evidence of outcomes."
      ],
      [
        "Bureau of Labor Statistics. Current Population Survey, historical annual table A-1.",
        "https://www.bls.gov/cps/cpsaat01.htm",
        "Annual averages of the civilian unemployment rate, 2007–2010."
      ]
    ],
    "people": "A job seeker and a household with a steady paycheck can experience the same downturn differently. Policy eligibility affects whom a program reaches. An evaluator should compare intended beneficiaries with actual take-up and outcomes.",
    "lab": "Real GDP falls from 500 to 480. In year 1, 90 are employed and 10 unemployed. In year 2, 92 are employed and 12 unemployed. Calculate GDP growth and both unemployment rates. Why did employment and the unemployment rate both rise across the example years?",
    "figure": [
      "Real GDP −4%",
      "Unemployment 10.0%",
      "Unemployment about 11.5%"
    ],
    "key": "Real GDP growth is minus 4 percent. Unemployment rates are 10/100 = 10 percent and 12/104 ≈ 11.5 percent. The labor force and number unemployed grew while employment also rose.",
    "quiz": {
      "prompt": "Which denominator is used for the unemployment rate?",
      "choices": [
        "Only people currently employed",
        "The labor force",
        "Everyone in the country"
      ],
      "answer": 1
    },
    "write": "Choose a response to a recession. Specify whom it reaches, what result you would measure, and what comparison would make the result more informative.",
    "rubric": "States the policy mechanism, gives a measurable outcome and an appropriate population, and recognizes that a comparison is needed to assess causality.",
    "ext": "Use a real GDP series and an unemployment series to compare two downturns. Define dates before inspecting outcomes and explain at least one reason differently timed peaks can affect the result.",
    "goals": [
      "Calculate economic growth and unemployment.",
      "Evaluate a fiscal policy with a defined outcome and comparison."
    ],
    "exp": {
      "num": "12",
      "title": "What changes when the denominator changes?",
      "reading1": "GDP, employment, and unemployment answer different questions. Real GDP tracks inflation-adjusted production. Employment counts people working within the definition applied. The unemployment rate uses the labor force as its denominator. A person who stops looking for work may leave that denominator even while a household remains in financial difficulty.",
      "reading2": "Policy evaluation also needs a well-defined outcome. A public employment program can produce paychecks for its participants, while a separate question asks whether it raises total employment. To answer the latter, researchers need to know what would have happened without the program. A downturn followed by a recovery is descriptive evidence and a starting point for evaluation.",
      "source_task": "Use the Fed’s Depression essay [1] and FDR’s 1933 inaugural material [3]. Identify what historians can verify from the speech and what an economic series would add.",
      "source_key": "The address establishes how the president described the crisis and proposed to act. Economic data can estimate changes in output or jobs, but cannot attribute the changes to the speech.",
      "activity": "Project two periods of labor data. One group writes a headline based on employment, one uses the unemployment rate, and one checks participation. Require all groups to reconcile their headlines using the same numbers.",
      "activity_key": "Employment and the unemployment rate can both rise if entry into the labor force increases and more people remain unemployed while some find work.",
      "problem": "Employment rises from 130 to 135; unemployment rises from 10 to 15. Find both unemployment rates. Is the jobs headline consistent with the unemployment headline?",
      "answer": "The rate rises from 10/140 ≈ 7.14% to 15/150 = 10%. Jobs and unemployment both increased because the labor force grew.",
      "fig_title": "Labor market model · unemployment rate percent",
      "series": [
        [
          "Period 1",
          7.14
        ],
        [
          "Period 2",
          10.0
        ]
      ],
      "takeaway": "State the numerator, denominator, period, and inflation adjustment before interpreting a chart."
    },
    "data": {
      "title": "U.S. unemployment around the Great Recession",
      "kind": "Official survey estimate",
      "unit": "percent of civilian labor force, annual average",
      "values": [
        [
          "2007",
          "4.6"
        ],
        [
          "2008",
          "5.8"
        ],
        [
          "2009",
          "9.3"
        ],
        [
          "2010",
          "9.6"
        ]
      ],
      "reading": "Read BLS household-survey annual table A-1. Use Roosevelt’s address for policy intent and this series for measured labor outcomes in the later recession. Neither identifies a policy effect by itself.",
      "prompt": "How many percentage points higher was 2010 than 2007? Does a 9.6% unemployment rate imply that 9.6% of the full population was unemployed?",
      "answer": "5.0 percentage points. The denominator is the civilian labor force, not the full population.",
      "source": [
        "Bureau of Labor Statistics. Current Population Survey, historical annual table A-1.",
        "https://www.bls.gov/cps/cpsaat01.htm",
        "Annual averages of the civilian unemployment rate, 2007–2010."
      ],
      "note": 4
    }
  },
  {
    "number": 13,
    "title": "Housing, credit, and wealth",
    "branch": "Work and opportunity",
    "standard": "12.2, 12.4",
    "case": "Neighborhood grading and mortgage access",
    "inquiry": "How can access to the same asset differ between households?",
    "read": [
      [
        "Home Owners' Loan Corporation maps and neighborhood descriptions from the 1930s preserve officials' judgments about lending risk. Their records include racial and ethnic discrimination. A map helps identify how institutions described a neighborhood at a moment in time. To determine what happened to particular borrowers, historians would also need loan records, property transactions, and evidence about other lenders and rules.",
        [
          1
        ]
      ],
      [
        "Equity is the value of the home minus the remaining mortgage balance. A down payment is an initial equity contribution. Home values and debt both change over time. Similar household earnings can lead to different outcomes when interest rates, eligibility, geography, or down payment requirements differ.",
        []
      ]
    ],
    "sources": [
      [
        "University of Richmond Digital Scholarship Lab. Mapping Inequality: Redlining in New Deal America.",
        "https://dsl.richmond.edu/panorama/redlining/",
        "Digitized neighborhood maps and area descriptions."
      ],
      [
        "University of Richmond Digital Scholarship Lab. Mapping Inequality Download the Data.",
        "https://dsl.richmond.edu/panorama/redlining/data",
        "Teacher reference for provenance and geographic units."
      ],
      [
        "Federal Reserve Board. Changes in U.S. Family Finances from 2019 to 2022, Survey of Consumer Finances.",
        "https://www.federalreserve.gov/publications/files/scf23.pdf#page=20",
        "Housing-status comparison of 2022-dollar median net worth. Group differences do not isolate causal effects."
      ]
    ],
    "people": "A lender makes decisions about credit on specified terms. A potential buyer may encounter a barrier regardless of ability to meet a monthly payment. A mapmaker's categories and the daily experiences of residents should be analyzed as distinct sources.",
    "lab": "Two buyers each pay 200,000 for a home. Later both homes are worth 220,000. A owes 160,000 and B owes 190,000. Calculate both equity positions. If values fall by 30,000, calculate equity again.",
    "figure": [
      "Home value",
      "Less mortgage balance",
      "Equals home equity"
    ],
    "key": "A starts with 60,000 and B with 30,000 in equity at a value of 220,000. At 190,000 the equity positions are 30,000 and zero. The comparison is a model, not a statement about historical lending terms.",
    "quiz": {
      "prompt": "What can a neighborhood grading map most directly establish?",
      "choices": [
        "Every loan decision made by every lender",
        "How the agency classified a neighborhood",
        "How much each household earned"
      ],
      "answer": 1
    },
    "write": "Explain how historical lending access could influence wealth over time. Identify one additional source needed to evaluate a specific causal claim.",
    "rubric": "Connects credit access to ownership and equity, attributes the map to an institution and date, and names a plausible additional source.",
    "ext": "Design a comparison between nearby areas with different historical grades. Discuss how sorting, earlier neighborhood differences, or later policies could make causal interpretation difficult.",
    "goals": [
      "Calculate home equity at different prices.",
      "Compare historical lending classifications with evidence of loan outcomes."
    ],
    "exp": {
      "num": "13",
      "title": "An institutional map and an individual household",
      "reading1": "A neighborhood classification can affect how officials understand a place, while actual lending decisions can depend on other institutions, policies, and conditions. A study comparing neighborhoods should ask what differences predated the classification. If areas already differed sharply in income, segregation, or housing prices, later differences cannot be attributed to one institutional action without further evidence.",
      "reading2": "Equity arithmetic helps explain the size of potential effects. The value of a home and the unpaid principal both matter. A family excluded from an early opportunity to buy may miss later appreciation, while an owner can also face losses, repair expenses, or foreclosure. A complete account distinguishes the opportunity to obtain credit from the returns to the asset itself.",
      "source_task": "Inspect an HOLC area description or map in Mapping Inequality [1]. Identify the maker, audience, and at least one kind of individual evidence the map cannot supply.",
      "source_key": "It reflects institutional grading and assumptions. Individual loan terms and approval outcomes require transaction or lending records and a comparison across applicants.",
      "activity": "Give pairs two fictional financing offers for the same property. Have them track equity under a higher and lower house price without changing the loan balances in the first round. In a second round allow one loan balance to decline.",
      "activity_key": "Students should distinguish a rise in the property value from repayment of the principal. Both can increase equity through different mechanisms.",
      "problem": "A home is worth $260,000. Owner A owes $190,000 and B owes $225,000. House value falls 10%. Calculate their new equity.",
      "answer": "The new value is $234,000. A has $44,000 equity and B has $9,000.",
      "fig_title": "Equity after price decline · modeled thousands of dollars",
      "series": [
        [
          "Owner A",
          44.0
        ],
        [
          "Owner B",
          9.0
        ]
      ],
      "takeaway": "A one-time map identifies institutional classification; a credible comparison needs evidence on actual decisions and alternative explanations."
    },
    "data": {
      "title": "Median U.S. family net worth by housing tenure",
      "kind": "Official survey estimate",
      "unit": "2022 dollars, median by group",
      "values": [
        [
          "Homeowners",
          "396200"
        ],
        [
          "Renters and other nonowners",
          "10400"
        ]
      ],
      "reading": "Read the 2022 Survey of Consumer Finances discussion of net worth and housing status. This comparison is descriptive and shows a median for each group; it is not an estimate of the wealth created by buying a home.",
      "prompt": "Find the difference in group medians. Give two other differences between the groups that could affect wealth independently of homeownership.",
      "answer": "$385,800. Plausible factors include age, income history, prior wealth, access to credit, and local housing markets.",
      "source": [
        "Federal Reserve Board. Changes in U.S. Family Finances from 2019 to 2022, Survey of Consumer Finances.",
        "https://www.federalreserve.gov/publications/files/scf23.pdf#page=20",
        "Housing-status comparison of 2022-dollar median net worth. Group differences do not isolate causal effects."
      ],
      "note": 3
    }
  },
  {
    "number": 14,
    "title": "Exchange rates and modern trade",
    "branch": "Money and policy",
    "standard": "12.6",
    "case": "Bretton Woods, 1971, and North American trade",
    "inquiry": "How can a currency move change what the same shipment costs?",
    "read": [
      [
        "Delegates at Bretton Woods in 1944 planned a postwar monetary system based on exchange-rate commitments and international cooperation. The United States ended dollar-to-gold convertibility in 1971. A regime establishes rules for exchanging currencies. A nominal exchange rate tells us how many units of one currency can be exchanged for a unit of another. It does not directly tell us what goods cost in each market.",
        [
          1,
          2
        ]
      ],
      [
        "An importer paying a supplier in pesos faces a change in its dollar costs as pesos per dollar change. Contracts and bargaining help determine who eventually bears the increase. A tariff is a charge applied to covered imported goods. Importers typically pay the charge at the border, while its economic burden may be shared by buyers, sellers, and producers depending on their alternatives.",
        []
      ]
    ],
    "sources": [
      [
        "Federal Reserve History. Creation of the Bretton Woods System.",
        "https://www.federalreservehistory.org/essays/bretton-woods-created",
        "Historical monetary architecture."
      ],
      [
        "Federal Reserve History. The Great Inflation.",
        "https://www.federalreservehistory.org/time-period/great-inflation",
        "Chronology includes the end of dollar-to-gold convertibility."
      ],
      [
        "Office of the U.S. Trade Representative. United States–Mexico–Canada Agreement.",
        "https://ustr.gov/trade-agreements/free-trade-agreements/united-states-mexico-canada-agreement",
        "Official agreement and institutional context for the modern case."
      ],
      [
        "Federal Reserve Board via FRED. Mexican Pesos to U.S. Dollar Spot Exchange Rate, annual, AEXMXUS.",
        "https://fred.stlouisfed.org/data/AEXMXUS",
        "Averages of daily rates. Observed rates are used for an illustrative invoice."
      ]
    ],
    "people": "In a North American trade case, distinguish an importer paying a bill, a local producer competing with imports, a customer comparing prices, and a worker whose job depends on either trade flow. Consult original agreement materials for institutional context.",
    "lab": "A supplier invoices 18,000 pesos. Compute the dollar cost at 20 and 18 pesos per dollar. If a model 10 percent tariff applies to the second dollar value, compute the new before-freight total.",
    "figure": [
      "20 pesos/USD → $900",
      "18 pesos/USD → $1,000",
      "Model tariff → $1,100"
    ],
    "key": "Dollar cost rises from $900 to $1,000. The illustrative tariff adds $100. The simplified invoice ignores real customs valuation rules, and final consumer prices depend on market responses.",
    "quiz": {
      "prompt": "If the quote changes from 20 to 18 pesos per dollar, what happens to the dollar in this comparison?",
      "choices": [
        "It buys fewer pesos",
        "It buys the same number of pesos",
        "It buys more pesos"
      ],
      "answer": 0
    },
    "write": "Explain how a currency change and a tariff could raise the dollar cost of an import through different mechanisms. Identify who might absorb some of the increase.",
    "rubric": "Uses the unit convention correctly, distinguishes an exchange-rate movement from a policy charge, and discusses incidence rather than assuming complete pass-through.",
    "ext": "Compare invoice currency and pass-through over two time horizons. Sketch an empirical strategy that could distinguish exchange-rate exposure from tariff exposure.",
    "goals": [
      "Convert invoice values at different exchange rates.",
      "Explain how a tariff differs from a currency change."
    ],
    "exp": {
      "num": "14",
      "title": "Currency units and shared burdens",
      "reading1": "Suppose a business owes a supplier in pesos. A change in the number of pesos per dollar changes how many dollars it must exchange. If the business instead has a dollar invoice, the same currency movement does not directly change its side of that invoice, but it can affect renegotiation, competitive alternatives, or its supplier’s costs.",
      "reading2": "A tariff has a different mechanism. The party responsible for paying at the border can try to pass the cost forward to customers or negotiate it backward with suppliers. Who bears the cost depends on alternatives and timing. Historical and modern trade policies can be compared through these mechanisms while keeping their exact rules and contexts visible.",
      "source_task": "Compare the Bretton Woods account [1] and the official North American agreement link [3]. Decide whether each mainly concerns an exchange-rate arrangement or a trade rule.",
      "source_key": "Bretton Woods concerns international monetary arrangements and exchange-rate commitments. The USMCA source concerns trade rules. A particular transaction may be affected by both.",
      "activity": "Students play importer and supplier across two currency quotes. First hold the peso price fixed; then negotiate a new peso price. Add a simplified tariff and discuss whether the final price change should be attributed to currency, tariff, or negotiation.",
      "activity_key": "A decomposition needs an explicit baseline. Changes in the peso invoice are separate from changes in the quote and statutory tariff.",
      "problem": "A fixed invoice is 24,000 pesos. Convert at 20 and 16 pesos per dollar. Apply an illustrative 8% tariff to the second value.",
      "answer": "$1,200 then $1,500. The 8% adds $120, for $1,620 before freight.",
      "fig_title": "Same invoice · modeled dollar costs",
      "series": [
        [
          "At 20 pesos per dollar",
          1200.0
        ],
        [
          "At 16 pesos per dollar",
          1500.0
        ],
        [
          "With model tariff",
          1620.0
        ]
      ],
      "takeaway": "Read the unit convention before multiplying or dividing; keep statutory payment and economic burden separate."
    },
    "data": {
      "title": "Annual Mexican pesos per U.S. dollar",
      "kind": "Official exchange-rate series",
      "unit": "Mexican pesos per U.S. dollar, annual mean",
      "values": [
        [
          "2022",
          "20.1208"
        ],
        [
          "2023",
          "17.7334"
        ],
        [
          "2024",
          "18.3062"
        ]
      ],
      "reading": "Read Federal Reserve series AEXMXUS and record the quote direction. Annual averages summarize daily quotes; a business’s actual invoice uses its contractual rate and timing.",
      "prompt": "At each of the 2022 and 2023 averages, convert an invoice for 18,000 pesos to dollars. Which rate makes the peso invoice cost more in dollars?",
      "answer": "About $894.60 in 2022 and $1,015.03 in 2023. The dollar bought fewer pesos at the 2023 average. Actual settlement rates vary.",
      "source": [
        "Federal Reserve Board via FRED. Mexican Pesos to U.S. Dollar Spot Exchange Rate, annual, AEXMXUS.",
        "https://fred.stlouisfed.org/data/AEXMXUS",
        "Averages of daily rates. Observed rates are used for an illustrative invoice."
      ],
      "note": 4
    }
  },
  {
    "number": 15,
    "title": "Inflation, price controls, and monetary policy",
    "branch": "Money and policy",
    "standard": "12.2, 12.3, 12.5",
    "case": "The 1973–74 oil shock and the 1979 policy turn",
    "inquiry": "Why can a raise leave a worker with less purchasing power?",
    "read": [
      [
        "Arab oil producers used production limits and restrictions on shipments in the context of the 1973 Arab–Israeli war. A contemporaneous U.S. intelligence memorandum reports the producers' stated objectives; it provides a U.S. institutional perspective. President Nixon's November address presents policy choices to the American public. Rising energy costs reached different sectors through fuel, freight, and heating. The oil shock interacted with broader inflationary pressures.",
        [
          1,
          2,
          3
        ]
      ],
      [
        "In October 1973, the CPI series used here was 45.6 and manufacturing production and nonsupervisory employees' average hourly earnings were $4.05. In October 1974 they were 51.0 and $4.48. The nominal wage increased, while the purchasing power of that hourly wage fell slightly using this price index. A change in financing conditions is a separate channel through which central bank policy can influence economic activity.",
        [
          3,
          4,
          5
        ]
      ],
      [
        "Two short primary-source excerpts establish different starting points. The internal U.S. memorandum reports, “On 17 October the Organization of Arab Petroleum Exporting Countries (OAPEC) decided to cut oil production.” Nixon’s public address begins its policy update, “Tonight I want to talk with you again to report on our progress and to announce further steps we must take to carry out our energy policy.” The memorandum can establish what U.S. analysts reported at the time. Nixon’s statement can establish what the president chose to tell his public audience.",
        [
          1,
          2
        ]
      ]
    ],
    "sources": [
      [
        "Office of the Historian, U.S. Department of State. Memorandum of October 19, 1973, document 223.",
        "https://history.state.gov/historicaldocuments/frus1969-76v36/d223",
        "Declassified U.S. primary source reporting producer decisions and objectives."
      ],
      [
        "Richard Nixon, Address to the Nation about National Energy Policy, November 25, 1973.",
        "https://www.nixonlibrary.gov/sites/default/files/2018-08/energycrisisspeech_transcript.pdf",
        "Official address. Compare audience and purpose with the internal memorandum."
      ],
      [
        "Federal Reserve History. The Great Inflation.",
        "https://www.federalreservehistory.org/time-period/great-inflation",
        "Historical context for oil supply shocks and monetary policy."
      ],
      [
        "Bureau of Labor Statistics via FRED. CPIAUCSL, October 1973 and October 1974.",
        "https://fred.stlouisfed.org/data/CPIAUCSL",
        "Seasonally adjusted CPI series, values 45.6 and 51.0."
      ],
      [
        "Bureau of Labor Statistics via FRED. CES3000000008, October 1973 and October 1974.",
        "https://fred.stlouisfed.org/data/CES3000000008",
        "Manufacturing production and nonsupervisory hourly earnings, values 4.05 and 4.48."
      ]
    ],
    "people": "Compare the leverage of oil exporters, the trade-offs facing officials, the limited budget of a household, and the margin a restaurant owner can absorb. Neither a national price index nor a presidential address directly records one family's experience.",
    "lab": "Calculate nominal wage growth, inflation, and the exact real wage change using the ratio of the two growth factors. Then reuse Week 7: 100 meals at $12, variable cost now $8.40, fixed cost $250. Show how a binding price ceiling below equilibrium creates a shortage in the Week 3 market model.",
    "figure": [
      "CPI +11.8%",
      "Hourly earnings +10.6%",
      "Real hourly earnings −1.1%"
    ],
    "key": "Nominal growth ≈10.6%, inflation ≈11.8%, and real change ≈−1.1%. Restaurant profit is $110. A binding price ceiling leaves quantity demanded above quantity supplied.",
    "quiz": {
      "prompt": "When prices rise faster than nominal wages, what happens to purchasing power on this measure?",
      "choices": [
        "It stays constant",
        "It falls",
        "It rises"
      ],
      "answer": 1
    },
    "write": "Using the U.S. memorandum and Nixon's address, compare what each source can establish about the choices faced by oil exporters and American officials.",
    "rubric": "Attributes claims accurately, distinguishes a reported objective from firsthand testimony, and cites evidence for how each institution framed its decisions.",
    "ext": "Model the oil shock using aggregate supply and demand. For upper-division work, design an industry-level comparison using pre-shock energy exposure and specify what could threaten a causal interpretation.",
    "goals": [
      "Calculate inflation and the change in real wages.",
      "Use supply and demand to explain an input shock and a price ceiling."
    ],
    "exp": {
      "num": "15",
      "title": "Several shocks can reach the same bill",
      "reading1": "An increase in petroleum costs can affect a small business through transportation charges, food inputs, heating, and customer budgets. The owner may absorb the cost, raise prices, change staffing, or negotiate with suppliers. A family that spends a large share of income on fuel can experience a different burden from a national average. A worker with a nominal raise can still afford less if the relevant price level rises faster.",
      "reading2": "Central banks influence demand and financing through policy rates and other tools. Higher interest rates can reduce rate-sensitive spending, but they do not directly create more oil supply. In a classroom model, separate a rise in the cost of producing goods from a policy response that changes borrowing and demand. That separation makes it possible to explain why groups disagree about the desired response.",
      "source_task": "Compare the 1973 CIA memorandum [1], Nixon’s public statement [2], and the wage and CPI datasets [4–5]. Assign one question each is equipped to answer and identify a gap.",
      "source_key": "The memo records a U.S. internal report, the address communicates national policy to the public, and the series quantify broad price and earnings changes. None directly records a particular household budget or restaurant’s costs.",
      "activity": "Return to the Week 7 ledger. After computing the input-cost shock, let teams choose between a price increase and accepting a smaller margin. Have them explain the likely effects on sales and labor hours before revisiting the real wage graph.",
      "activity_key": "Student recommendations can differ. Credit accurate arithmetic, an explicit quantity assumption, and attention to the effect on a household or worker.",
      "problem": "A nominal wage rises by 8% and prices by 12%. Find exact real change. If 90 meals sell at $13 with $8.40 variable cost and $250 fixed cost, find profit.",
      "answer": "Real change is 1.08/1.12 − 1 ≈ −3.57%. Restaurant profit is $164.",
      "fig_title": "Restaurant responses · modeled dollars of profit",
      "series": [
        [
          "Before shock",
          250.0
        ],
        [
          "Keep price, sell 100",
          110.0
        ],
        [
          "Raise price, sell 90",
          164.0
        ]
      ],
      "takeaway": "Use growth-factor ratios for real wages; a price decision changes profitability through both margin and quantity."
    },
    "data": {
      "title": "Prices and manufacturing earnings during the oil shock",
      "kind": "Calculated from official data",
      "unit": "percentage change, October 1973 to October 1974",
      "values": [
        [
          "Consumer prices",
          "11.84"
        ],
        [
          "Nominal hourly earnings",
          "10.62"
        ],
        [
          "Real hourly earnings",
          "-1.10"
        ]
      ],
      "reading": "Compare the October dates in BLS CPIAUCSL and CES3000000008. CPI was 45.6 and 51.0. Manufacturing production and nonsupervisory hourly earnings averaged $4.05 and $4.48. The real change divides the wage growth factor by the price growth factor.",
      "prompt": "Reproduce all three bars with growth factors. Explain why this is neither the experience of every worker nor a measure of oil’s isolated contribution to inflation.",
      "answer": "Price change 51.0/45.6−1 ≈ 11.84%; nominal change 4.48/4.05−1 ≈ 10.62%; real change (4.48/4.05)/(51.0/45.6)−1 ≈ −1.10%.",
      "source": [
        "Bureau of Labor Statistics via FRED. CPIAUCSL and CES3000000008, October observations.",
        "https://fred.stlouisfed.org/data/CPIAUCSL",
        "Both source tables are already linked in this lesson. The derived real measure is hourly earnings for the stated group."
      ],
      "note": 4
    }
  },
  {
    "number": 16,
    "title": "Growth and financial vulnerability",
    "branch": "Business and markets",
    "standard": "12.5, 12.6",
    "case": "South Korean industrialization and the 1997 crisis",
    "inquiry": "How can fast growth coexist with financial exposure?",
    "read": [
      [
        "South Korea developed major export industries over several decades. Government policy, firms, workers, lenders, access to foreign markets, and technological change all matter in explaining that transformation. The 1997 crisis drew attention to how financial exposures can accumulate alongside investment and growth. Strong exports by themselves do not establish that short-term borrowing is sustainable.",
        [
          1,
          2
        ]
      ],
      [
        "An exporter that earns in dollars has a source of dollars to service dollar debt. A firm with domestic-currency revenue and dollar debt faces currency mismatch when the domestic currency depreciates. A borrower also faces rollover risk if debt comes due before the investment produces cash. Currency and maturity risks are two questions that can compound one another.",
        []
      ]
    ],
    "sources": [
      [
        "International Monetary Fund. Recovery from the Asian Crisis and the Role of the IMF.",
        "https://www.imf.org/external/np/exr/ib/2000/062300.htm",
        "Retrospective IMF account and comparison across countries."
      ],
      [
        "International Monetary Fund. Article IV Consultation with Korea, 1998.",
        "https://www.imf.org/en/news/articles/2015/09/28/04/53/pn9839",
        "Historical data and contemporaneous institutional perspective."
      ],
      [
        "IMF Independent Evaluation Office. The Three Crisis Cases, Table 2.2.",
        "https://ieo.imf.org/-/media/ieo/files/evaluations/completed/07-28-2003-imf-and-recent-capital-account-crises-indonesia-korea-brazil/capital-account-crises-chapter-2.pdf#page=7",
        "Korea key indicators; real GDP growth, published evaluation vintage."
      ]
    ],
    "people": "A worker risks layoffs, a firm needs financing, and a regulator weighs the costs of stabilizing markets against the consequences of delaying adjustment. An IMF report gives important contemporaneous analysis, with an institutional perspective worth examining.",
    "lab": "A firm owes $100,000. Its cash is in won. Revalue its debt as the exchange rate changes from 900 to 1,500 won per dollar. Calculate the increase in won and the percent increase. Name one way an exporter could be less exposed.",
    "figure": [
      "90 million won",
      "150 million won",
      "Increase 60 million won"
    ],
    "key": "Debt rises from 90 million to 150 million won, about 66.7 percent. Dollar export revenue can provide a natural hedge if amounts and timing match.",
    "quiz": {
      "prompt": "Which firm has the clearest currency mismatch?",
      "choices": [
        "It earns won and owes dollars",
        "It earns dollars and owes the same amount in dollars",
        "It earns won and owes won"
      ],
      "answer": 0
    },
    "write": "Use the sources to explain the difference between evidence of industrial growth and evidence of financial vulnerability. Identify one additional measure you would seek.",
    "rubric": "Distinguishes long-run growth from funding and currency exposure, uses source evidence, and proposes a relevant debt maturity, currency, or repayment measure.",
    "ext": "Create a two-currency balance sheet and run a stress test under alternative export revenue and exchange-rate paths. Evaluate sensitivity to the share of debt coming due in one year.",
    "goals": [
      "Revalue a foreign-currency debt after depreciation.",
      "Distinguish industrial growth from financial resilience."
    ],
    "exp": {
      "num": "16",
      "title": "Growth can coexist with fragile financing",
      "reading1": "Factories and exports can increase for years while balance sheets become more exposed to a sudden tightening of credit. If banks and firms finance long-lived investments by renewing short-term obligations, they depend on lenders continuing to roll over funding. An otherwise valuable investment may not generate enough cash before payments are due.",
      "reading2": "A currency mismatch makes the timing problem harder when the exchange rate moves. A firm with domestic revenue and foreign debt needs more domestic currency to service the same contractual foreign debt after depreciation. An exporter with foreign-currency earnings may have a natural hedge, but amounts and timing must match. A national growth rate alone does not show those institution-level exposures.",
      "source_task": "Use the IMF 1998 consultation [2] and retrospective [1]. Compare the sort of claim each can support and note how an institution involved in recovery could frame its evaluation.",
      "source_key": "The consultation is closer to the crisis and documents contemporary indicators and concerns. The retrospective considers later results; seek additional perspectives and disaggregated data to examine its conclusions.",
      "activity": "Give each group one of three companies: domestic sales and dollar debt, dollar sales and dollar debt, or domestic sales and domestic debt. Apply the same exchange-rate change and a requirement to repay early. Compare who faces currency risk and who faces rollover risk.",
      "activity_key": "All companies may face repayment timing; the domestic-earner with dollar debt is especially exposed to depreciation. Matching revenue reduces exchange exposure only if payment amounts and dates align.",
      "problem": "Foreign debt is $200,000. Reprice it at 1,000 and 1,400 won per dollar. If $50,000 is actually due this month, calculate the immediate increase in won needed.",
      "answer": "Total debt moves from 200m to 280m won. The month’s repayment moves from 50m to 70m won, an increase of 20m.",
      "fig_title": "Example firm · debt in millions of won",
      "series": [
        [
          "Before depreciation",
          200.0
        ],
        [
          "After depreciation",
          280.0
        ],
        [
          "Next payment after depreciation",
          70.0
        ]
      ],
      "takeaway": "Distinguish the outstanding stock of debt from the amount falling due."
    },
    "data": {
      "title": "South Korea’s real GDP growth through the crisis",
      "kind": "Official historical estimates",
      "unit": "annual percent change in real GDP",
      "values": [
        [
          "1997",
          "5"
        ],
        [
          "1998",
          "-6.7"
        ],
        [
          "1999",
          "10.9"
        ]
      ],
      "reading": "Read IMF Independent Evaluation Office Table 2.2. This is the data vintage in that report. The sharp movement shows the pattern of aggregate output, and does not by itself identify the effect of one policy.",
      "prompt": "Starting with real GDP indexed to 100 in 1997, calculate the index for 1998 and 1999. Why is the two-year change not the sum of growth rates?",
      "answer": "1998 = 93.3; 1999 ≈ 103.47. Annual growth rates compound on different levels.",
      "source": [
        "IMF Independent Evaluation Office. The Three Crisis Cases, Table 2.2.",
        "https://ieo.imf.org/-/media/ieo/files/evaluations/completed/07-28-2003-imf-and-recent-capital-account-crises-indonesia-korea-brazil/capital-account-crises-chapter-2.pdf#page=7",
        "Korea key indicators; real GDP growth, published evaluation vintage."
      ],
      "note": 3
    }
  },
  {
    "number": 17,
    "title": "Power in global supply chains",
    "branch": "Work and opportunity",
    "standard": "12.3, 12.4, 12.6",
    "case": "Rana Plaza and garment production",
    "inquiry": "Who can change safety conditions, and who can walk away?",
    "read": [
      [
        "The collapse of Rana Plaza in Bangladesh in 2013 prompted international discussion about safety and responsibility in garment supply chains. The International Labour Organization reported on an action plan involving employers, workers, and government. A proposed inspection or labor reform establishes an intended response; outcomes require evidence of implementation and enforcement.",
        [
          1
        ]
      ],
      [
        "A retailer, a contractor, a factory, and workers can face different incentives under one production schedule. An outside option is the alternative available if a deal fails. A brand might switch suppliers more easily than a worker can replace a job. An external cost occurs when an activity imposes costs on others that are not fully borne by the decision-maker; safety analysis should identify the rule, the decision-maker, and the actual bearer of the cost.",
        []
      ]
    ],
    "sources": [
      [
        "International Labour Organization. ILO mission to Bangladesh results in action plan for reforming garment industry.",
        "https://www.ilo.org/resource/news/ilo-mission-bangladesh-results-action-plan-reforming-garment-industry",
        "Contemporaneous institutional account of proposed reforms."
      ],
      [
        "International Labour Organization. Towards safer working conditions in the Bangladesh ready-made garment sector.",
        "https://www.ilo.org/sites/default/files/wcmsp5/groups/public/%40asia/%40ro-bangkok/%40ilo-dhaka/documents/publication/wcms_614088.pdf",
        "Program documentation to use when comparing announced reforms and reported implementation."
      ]
    ],
    "people": "Trace who signs the contract, who sets the delivery date, who can stop production, who can inspect the building, and who risks losing income. Use the reform record to identify which organizations were able to negotiate publicly.",
    "lab": "Inspection and repair cost a model factory 24,000 units. It produces 12,000 garments during the period. Compute cost per garment, then compare a buyer paying half with a factory paying all. How much does each party pay per garment under the split?",
    "figure": [
      "Brand and buyer",
      "Factory and contractor",
      "Workers and regulators"
    ],
    "key": "The total is 2 per garment. If buyer and factory split this cost equally, each pays 1 per garment before other changes. The arithmetic does not establish who can enforce compliance.",
    "quiz": {
      "prompt": "If a brand can switch factories easily but workers cannot switch jobs, which difference is illustrated?",
      "choices": [
        "Different outside options",
        "Identical bargaining power",
        "Identical access to credit"
      ],
      "answer": 0
    },
    "write": "Compare independent inspections and buyer-funded repairs. Who can enforce each arrangement, and what evidence would show it worked?",
    "rubric": "Identifies the parties paying and enforcing each proposal, explains one limitation, and cites the ILO account or a related source.",
    "ext": "Design a comparison of factories exposed to a safety intervention and those least exposed. Discuss selection into the intervention and which outcome measures are comparable.",
    "goals": [
      "Identify outside options, external costs, and enforcement power.",
      "Evaluate who pays for safety improvements."
    ],
    "exp": {
      "num": "17",
      "title": "Safety promises and enforceable rules",
      "reading1": "Retail buyers can set requirements for factories, and governments can establish safety standards. The effectiveness of either depends on the people who inspect a site, publish findings, finance repairs, and enforce corrections. A contract clause tells us what was promised. It takes records of compliance or credible evaluation to know what happened afterward.",
      "reading2": "The cost per garment of an improvement helps put the total cost into perspective. It does not decide who should pay or how the actual burden is divided. A worker with few alternative jobs and a large buyer able to change suppliers face different constraints. Students can map decision power and responsibility separately from how money flows through the supply chain.",
      "source_task": "Compare the ILO mission’s action plan [1] with later program documentation [2]. Identify a promise and the kind of observation that could show it was carried out.",
      "source_key": "A promised inspection or change in policy should be checked against inspection coverage, remediation dates, follow-up, or workers’ reported ability to raise concerns.",
      "activity": "Hold a procurement meeting. One group represents workers, another factory managers, and another a buying firm. The observer checks whether proposed remedies specify inspection, payment, deadlines, and enforcement. Students argue from the case and model rather than performing a tragedy.",
      "activity_key": "A credible policy identifies who verifies compliance and what happens if deadlines are missed. Compare possible unintended effects on workers and smaller suppliers.",
      "problem": "A training and repair program costs 36,000 for 24,000 garments. What is the cost per garment? If a buyer pays 60%, find the buyer’s and the factory’s share per garment.",
      "answer": "Total cost is 1.50 per garment. Buyer share 0.90 and factory share 0.60 before other effects.",
      "fig_title": "Safety program · modeled cost per garment",
      "series": [
        [
          "Total",
          1.5
        ],
        [
          "Buyer",
          0.9
        ],
        [
          "Factory",
          0.6
        ]
      ],
      "takeaway": "Cost allocation and enforcement are distinct decisions."
    },
    "data": {
      "title": "Bangladesh garment-safety program inspections and closures",
      "kind": "Institutional program counts",
      "unit": "factories in the reported program",
      "values": [
        [
          "Inspected",
          "1549"
        ],
        [
          "Reported closed for immediate danger",
          "39"
        ]
      ],
      "reading": "Read the ILO program’s achievements section. Its inspection number describes the group covered by this program, outside the named Accord or Alliance programs. The report counts inspection and closure, which are distinct from industry-wide injury rates.",
      "prompt": "What share of the inspected factories is represented by the reported closures? What evidence would be needed to evaluate improved safety?",
      "answer": "39 ÷ 1,549 ≈ 2.5% for this comparison. Examine coverage, remediation, repeat inspections, and comparable incident or injury data.",
      "source": [
        "International Labour Organization. Towards Safer Working Conditions in the Bangladesh Ready-Made Garment Sector, achievements.",
        "https://www.ilo.org/sites/default/files/wcmsp5/groups/public/%40asia/%40ro-bangkok/%40ilo-dhaka/documents/publication/wcms_614088.pdf",
        "Program-reported inspections and closures; the ratio is not an industry-wide safety or compliance rate."
      ],
      "note": 2
    }
  },
  {
    "number": 18,
    "title": "Capstone: one question across two eras",
    "branch": "Capstone",
    "standard": "12.1–12.6",
    "case": "A historical comparison chosen by the student",
    "inquiry": "When does a comparison help explain an outcome?",
    "read": [
      [
        "An argument begins with a question small enough to investigate. Compare the same economic mechanism in two defined cases: workers' outside options, access to credit, price shocks, or control over distribution. A good comparison makes the relevant similarity explicit and identifies an important difference that limits the inference.",
        []
      ],
      [
        "Source types serve different roles. A statute records a rule, a balance sheet records positions at a date, a chart shows a defined measure, and testimony records a situated experience. The work is to connect each piece of evidence to a bounded claim and explain what could change that claim.",
        []
      ]
    ],
    "sources": [
      [
        "California Department of Education. History–Social Science Content Standards, Grade 12.",
        "https://www.cde.ca.gov/be/st/ss/documents/histsocscistnd.pdf",
        "Use to select and describe the economic skill being assessed."
      ],
      [
        "UCLA Economics. Undergraduate Course Information.",
        "https://economics.ucla.edu/undergraduate/course-information/",
        "Optional bridge from historical explanation to models and empirical work."
      ],
      [
        "Library of Congress. Primary Source Analysis Tool and Teacher’s Guides.",
        "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/guides/?reload=no",
        "A source-analysis method for separating observation, interpretation, and further questions."
      ],
      [
        "Bureau of Labor Statistics. Current Population Survey, historical annual table A-1.",
        "https://www.bls.gov/cps/cpsaat01.htm",
        "Use the 2007, 2010, and 2013 rows; same published measure. This is an example for planning an original capstone."
      ]
    ],
    "people": "Select at least two groups in each case. State their goals, available alternatives, constraints, and leverage. When a person’s perspective is absent, explain which record might provide it and adjust your claim accordingly.",
    "lab": "Build a 3-source evidence table. Assign one source to each case and use a third source to test or complicate the explanation. Produce a chart or an original calculation, one counterargument, and a limitation.",
    "figure": [
      "Question and mechanism",
      "Evidence and calculation",
      "Conclusion and limits"
    ],
    "key": "A complete project compares two defined cases, attributes at least three sources, checks the chart or math, answers a plausible counterargument, and states where the comparison stops being reliable.",
    "quiz": {
      "prompt": "Which example gives the strongest basis for a comparison?",
      "choices": [
        "Two similar conclusions with unrelated measures",
        "Two cases with a shared mechanism, documented differences, and comparable evidence",
        "Two events in the same century and no cited sources"
      ],
      "answer": 1
    },
    "write": "Submit a 700–1,000 word argument or deliver a five-minute defense supported by a written evidence table. Include a bibliography and answer a follow-up question.",
    "rubric": "Score 5 points each for economic reasoning, evidence and citations, accuracy of quantitative work, and the response to a counterargument or limitation.",
    "ext": "Write a pre-analysis note specifying cases, measures, hypotheses, and limitations. Supply a reproducible spreadsheet or code with the data and a brief discussion of robustness.",
    "goals": [
      "Compare a shared economic mechanism in two cases.",
      "Defend a bounded claim with evidence, data, and a counterargument."
    ],
    "exp": {
      "num": "18",
      "title": "How to make a comparison that can survive a question",
      "reading1": "The capstone starts by naming a mechanism: access to alternative buyers, ability to finance a purchase, exposure to rising inputs, or liquidity under stress. Students then choose case evidence that supports a comparison of that mechanism. Starting with two famous events and searching for similarity often produces a weak explanation because the similarities may not be the ones that matter.",
      "reading2": "Use a row for each claim in an evidence table. One column gives the source, another says what it establishes, and a third notes limitations. If the cases use different definitions, regions, or eras, say how that affects the conclusion. A serious counterargument can propose another explanation, another group whose experience complicates the claim, or a question the data cannot answer.",
      "source_task": "Take any two primary or institutional sources in the Reader. For each, label an observation, an interpretation, and a question. Use the Library of Congress resource [3] as a model for the practice.",
      "source_key": "Keep source observation distinct from what the analyst infers. A good question can be answered with additional specified evidence rather than a broad request for more information.",
      "activity": "Run a short peer-review conference. One student states the mechanism and names supporting evidence. A second asks for a limit, and a third checks the chart or equation. Revise the claim before the oral or written defense.",
      "activity_key": "A defensible revision may narrow the claim. Award credit for a stronger match between the conclusion and the evidence, even if it makes the argument less sweeping.",
      "problem": "An argument has three cited sources but only one case has direct observations. Name one revision that makes it a stronger comparison and one way to acknowledge the limitation if more evidence is unavailable.",
      "answer": "Find a comparable record for the second case, or narrow the claim to a comparison of institutions rather than measured outcomes. Explain why causal or quantitative comparison is provisional.",
      "fig_title": "Example evidence plan · number of sources",
      "series": [
        [
          "Case A direct evidence",
          2.0
        ],
        [
          "Case B direct evidence",
          1.0
        ],
        [
          "Shared reference",
          1.0
        ]
      ],
      "takeaway": "The number of sources matters less than whether they support the claim and represent both cases."
    },
    "data": {
      "title": "Capstone example: comparable unemployment measures",
      "kind": "Official survey estimate",
      "unit": "percent of civilian labor force, annual average",
      "values": [
        [
          "2007",
          "4.6"
        ],
        [
          "2010",
          "9.6"
        ],
        [
          "2013",
          "7.4"
        ]
      ],
      "reading": "Use the same BLS definition and unit for all three observations. A capstone may compare two periods, but it needs matched measures or a clear explanation of why their definitions differ. Pair the chart with a historical document and an alternative explanation.",
      "prompt": "Compute the 2007-to-2010 rise and the 2010-to-2013 change. Write one descriptive claim and name an extra source needed before making a causal claim.",
      "answer": "Rise of 5.0 percentage points, then a fall of 2.2 points. The pattern can be described; testing a cause needs policy timing, a comparison group, or evidence against alternative explanations.",
      "source": [
        "Bureau of Labor Statistics. Current Population Survey, historical annual table A-1.",
        "https://www.bls.gov/cps/cpsaat01.htm",
        "Use the 2007, 2010, and 2013 rows; same published measure. This is an example for planning an original capstone."
      ],
      "note": 4
    }
  }
];
const economyCheckpoints = {
  4: ['A city faces a poor harvest, and grain transportation costs rise. Draw the price and quantity effects. The city can spend 8 units on storage or 8 units on road repair. Choose one and explain its opportunity cost.', 'Score graph labels and an upward/leftward supply shift, higher equilibrium price and lower quantity, and a clearly explained alternative use of the budget.'],
  10: ['A new firm sells 80 meals for $10 each. Variable cost is $6 per meal and fixed cost is $240. Find profit and break-even output. Explain how an exclusive delivery contract could affect competitors.', 'Profit $80; break-even 60 meals. A strong answer explains that access to delivery can affect entry independent of production efficiency.'],
  17: ['Employment moves from 94 to 96, while unemployment moves from 6 to 7. Calculate both unemployment rates. Then explain how a fuel-price shock and a change in interest rates affect two different groups.', 'Rates are 6% and approximately 6.8%. The labor force grows; distinguish a cost shock from financing effects and identify two groups and their constraints.']
};
const economyConnections = [
  ['3 → 17','From trade routes to bargaining power in modern supply chains.'],
  ['5 → 9 → 17','From labor scarcity to the options a worker has in a factory or a global market.'],
  ['7 → 15','Use the same small-business ledger to measure how an oil shock squeezes profit.'],
  ['11 → 13 → 16','Follow access to credit from banks to households and firms.'],
  ['14 → 16','Use exchange rates to explain foreign-currency borrowing risk.']
];
