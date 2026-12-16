// Shared original introductory study units; not institution-specific syllabi.
export const commonCourses=[
  {
    "id": "general-maths",
    "department": "Mathematics",
    "title": "Calculus — differentiation",
    "note": "A derivative is a rate of change. If s(t)=t² metres, the velocity is ds/dt=2t m/s. The derivative is defined as the limit of the change in output divided by the change in input.",
    "questions": [
      {
        "q": "What is d(5x²)/dx?",
        "c": "10x",
        "w": [
          "5x",
          "10x²"
        ],
        "explanation": "Multiply the coefficient by the power, then reduce the power by one."
      }
    ]
  },
  {
    "id": "general-algebra",
    "department": "Mathematics",
    "title": "Linear algebra — simultaneous equations",
    "note": "A system of linear equations represents constraints. Substitution or elimination finds values satisfying all equations. For x+y=7 and x−y=1, adding yields 2x=8, so x=4 and y=3.",
    "questions": [
      {
        "q": "Solve x+y=10 and x−y=2.",
        "c": "x=6, y=4",
        "w": [
          "x=4, y=6",
          "x=8, y=2"
        ],
        "explanation": "Add the equations to obtain 2x=12."
      }
    ]
  },
  {
    "id": "general-stats",
    "department": "Statistics",
    "title": "Probability and descriptive statistics",
    "note": "For equally likely outcomes, probability is favourable outcomes divided by total possible outcomes. The arithmetic mean describes the centre but can be influenced by extremes.",
    "questions": [
      {
        "q": "What is the probability of an even number on a fair six-sided die?",
        "c": "1/2",
        "w": [
          "1/6",
          "2/3"
        ],
        "explanation": "Three outcomes, 2, 4 and 6, out of six are even."
      }
    ]
  },
  {
    "id": "general-physics",
    "department": "Physics",
    "title": "Electricity and energy",
    "note": "Electrical power P=VI, and energy equals power times time. A 100 W device running 2 hours uses 0.2 kWh. Power measures rate; energy measures total use.",
    "questions": [
      {
        "q": "A 200 W device runs 3 hours. Energy used?",
        "c": "0.6 kWh",
        "w": [
          "600 kWh",
          "0.067 kWh"
        ],
        "explanation": "Convert 200 W to 0.2 kW, then multiply by 3 h."
      }
    ]
  },
  {
    "id": "general-chemistry",
    "department": "Chemistry",
    "title": "Solutions and concentration",
    "note": "Molar concentration is the amount of solute in moles divided by solution volume in litres. Use the final solution volume, not simply the volume of water added.",
    "questions": [
      {
        "q": "0.5 mol solute in 2 L solution gives?",
        "c": "0.25 mol/L",
        "w": [
          "1 mol/L",
          "4 mol/L"
        ],
        "explanation": "0.5 divided by 2 equals 0.25."
      }
    ]
  },
  {
    "id": "general-writing",
    "department": "General Studies / Communication",
    "title": "Academic writing and referencing",
    "note": "State a clear claim, support it with evidence, and explain why the evidence matters. Paraphrase with attribution; copying without credit is plagiarism. Use the citation style required by your institution.",
    "questions": [
      {
        "q": "What is needed when paraphrasing another author's idea?",
        "c": "Appropriate attribution",
        "w": [
          "Quotation marks in every case",
          "No attribution"
        ],
        "explanation": "Paraphrasing changes wording, not the need to acknowledge the source."
      }
    ]
  },
  {
    "id": "general-research",
    "department": "Research methods",
    "title": "Research questions and sampling",
    "note": "A research question defines what you want to investigate. Sampling should match the target population and avoid systematic bias. Distinguish observations from causal claims.",
    "questions": [
      {
        "q": "Why select a representative sample?",
        "c": "To reduce selection bias",
        "w": [
          "To guarantee every result is true",
          "To eliminate the need for analysis"
        ],
        "explanation": "A representative sample reduces systematic differences from the target population."
      }
    ]
  },
  {
    "id": "general-cs",
    "department": "Computer Science",
    "title": "Programming — variables and loops",
    "note": "Variables store values. A loop repeats instructions while a condition holds or for a specified number of iterations. A counter incremented from 0 to 4 records five values.",
    "questions": [
      {
        "q": "How many iterations does a loop over 0,1,2,3,4 execute?",
        "c": "5",
        "w": [
          "4",
          "6"
        ],
        "explanation": "There are five distinct values."
      }
    ]
  },
  {
    "id": "general-economics",
    "department": "Economics",
    "title": "Opportunity cost",
    "note": "Opportunity cost is the value of the best alternative forgone when making a choice. It includes time and resources, not just money.",
    "questions": [
      {
        "q": "What is opportunity cost?",
        "c": "Value of the best alternative forgone",
        "w": [
          "All possible alternatives added together",
          "Only the purchase price"
        ],
        "explanation": "Choices require sacrificing the next-best option."
      }
    ]
  },
  {
    "id": "general-accounting",
    "department": "Accounting",
    "title": "Financial statements",
    "note": "The income statement reports revenue and expenses over a period. The statement of financial position reports assets, liabilities and equity at a date.",
    "questions": [
      {
        "q": "Revenue ₦80,000, expenses ₦50,000. Profit before other adjustments?",
        "c": "₦30,000",
        "w": [
          "₦130,000",
          "₦50,000"
        ],
        "explanation": "Subtract expenses from revenue."
      }
    ]
  },
  {
    "id": "general-engineering",
    "department": "Engineering",
    "title": "Engineering drawing and units",
    "note": "A drawing communicates dimensions, shape, material and requirements. At a scale of 1:100, 1 cm on paper represents 1 m in reality. Written dimensions govern over scaling drawings.",
    "questions": [
      {
        "q": "At 1:50, 4 cm on paper represents?",
        "c": "2 m",
        "w": [
          "0.08 m",
          "20 m"
        ],
        "explanation": "4 cm × 50 = 200 cm = 2 m."
      }
    ]
  },
  {
    "id": "general-ethics",
    "department": "General Studies / Communication",
    "title": "Professional ethics and safety",
    "note": "Competence, honesty, public safety and confidentiality guide professional work. Report uncertainty and hazards rather than concealing them; seek qualified supervision for tasks beyond your competence.",
    "questions": [
      {
        "q": "What should a trainee do when unsure about a hazardous task?",
        "c": "Stop and seek competent supervision",
        "w": [
          "Proceed by guesswork",
          "Hide the uncertainty"
        ],
        "explanation": "Safety and competent supervision take priority."
      }
    ]
  },
  {
    "id": "general-law",
    "department": "Law",
    "title": "Legal research and authority",
    "note": "Legal research distinguishes primary sources such as legislation and judgments from commentary. Applicable jurisdiction, date and legal authority matter. This is a study introduction, not legal advice.",
    "questions": [
      {
        "q": "Which is usually a primary legal source?",
        "c": "A statute",
        "w": [
          "A student's opinion",
          "A general news summary"
        ],
        "explanation": "Statutes are legislative texts."
      }
    ]
  },
  {
    "id": "general-education",
    "department": "Education",
    "title": "Learning objectives and assessment",
    "note": "A learning objective states what a student should be able to do. Assessment checks whether the objective has been achieved; feedback guides improvement.",
    "questions": [
      {
        "q": "Which is a measurable learning objective?",
        "c": "Calculate the area of a rectangle",
        "w": [
          "Understand everything",
          "Enjoy all lessons"
        ],
        "explanation": "A calculation is observable and can be assessed."
      }
    ]
  },
  {
    "id": "general-business",
    "department": "Business Management",
    "title": "Business planning and break-even",
    "note": "Break-even units equal fixed costs divided by contribution per unit, where contribution equals selling price minus variable cost. This simplified model assumes constant costs and price.",
    "questions": [
      {
        "q": "Fixed costs ₦60,000 and contribution ₦300/unit. Break-even quantity?",
        "c": "200 units",
        "w": [
          "20 units",
          "18,000 units"
        ],
        "explanation": "60,000 divided by 300 equals 200."
      }
    ]
  },
  {
    "id": "general-health",
    "department": "Health Sciences",
    "title": "Evidence-based practice",
    "note": "Evidence-based practice combines relevant research, professional judgement and patient preferences. Research quality and applicability matter; clinical decisions require competent supervision.",
    "questions": [
      {
        "q": "What is a key component of evidence-based practice?",
        "c": "Relevant evidence and professional judgement",
        "w": [
          "A single anecdote only",
          "Ignoring patient preferences"
        ],
        "explanation": "Evidence must be interpreted in context."
      }
    ]
  },
  {
    "id": "general-siwes",
    "department": "Industrial Training / SIWES",
    "title": "Logbook and practical reporting",
    "note": "Record the date, objective, actual tasks, equipment, safety precautions, observations and what was learned. Obtain supervisor feedback. Do not invent work or disclose private client information.",
    "questions": [
      {
        "q": "What belongs in a SIWES logbook?",
        "c": "Accurate tasks actually performed",
        "w": [
          "Invented tasks",
          "Confidential client passwords"
        ],
        "explanation": "The logbook must accurately document experience."
      }
    ]
  }
];
