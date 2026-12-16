// Original TW&D instruction aligned to cited national course titles; not official past questions.
export const nationalCourses=[
  {
    "id": "ccmas-cos-101",
    "code": "COS 101",
    "title": "Introduction to Computing Sciences",
    "department": "Computer Science",
    "level": 100,
    "semester": "",
    "national": true,
    "source": "https://diaspora-bridge.education.gov.ng/bridge-p/ccmas-courses",
    "sourceLabel": "NUC CCMAS national reference via Federal Ministry of Education BRIDGE; not confirmed as your institution's registered course",
    "lessons": [
      {
        "title": "Computer systems",
        "explain": "Hardware executes instructions; software specifies what to do; data is represented digitally. A CPU processes instructions, memory holds active data, and storage retains files beyond power loss.",
        "example": "A spreadsheet is application software. RAM holds the open workbook while storage retains the saved copy.",
        "question": {
          "q": "Which component normally loses its contents when power is removed?",
          "c": "RAM",
          "w": [
            "SSD",
            "Printed output"
          ],
          "explanation": "Hardware executes instructions; software specifies what to do; data is represented digitally. A CPU processes instructions, memory holds active data, and storage retains files beyond power loss."
        }
      },
      {
        "title": "Information processing",
        "explain": "An input-process-output model describes how a system transforms data into useful information. Validation checks format and plausibility; it does not guarantee truth.",
        "example": "A grade calculator accepts marks, calculates a weighted average and displays the grade.",
        "question": {
          "q": "Which stage calculates the weighted average?",
          "c": "Processing",
          "w": [
            "Input",
            "Storage"
          ],
          "explanation": "An input-process-output model describes how a system transforms data into useful information. Validation checks format and plausibility; it does not guarantee truth."
        }
      }
    ],
    "note": "National curriculum reference; confirm local registration.",
    "questions": [
      {
        "q": "Which component normally loses its contents when power is removed?",
        "c": "RAM",
        "w": [
          "SSD",
          "Printed output"
        ],
        "explanation": "Hardware executes instructions; software specifies what to do; data is represented digitally. A CPU processes instructions, memory holds active data, and storage retains files beyond power loss."
      },
      {
        "q": "Which stage calculates the weighted average?",
        "c": "Processing",
        "w": [
          "Input",
          "Storage"
        ],
        "explanation": "An input-process-output model describes how a system transforms data into useful information. Validation checks format and plausibility; it does not guarantee truth."
      }
    ]
  },
  {
    "id": "ccmas-cos-201",
    "code": "COS 201",
    "title": "Computer Programming I",
    "department": "Computer Science",
    "level": 200,
    "semester": "",
    "national": true,
    "source": "https://diaspora-bridge.education.gov.ng/bridge-p/ccmas-courses",
    "sourceLabel": "NUC CCMAS national reference via Federal Ministry of Education BRIDGE; not confirmed as your institution's registered course",
    "lessons": [
      {
        "title": "Data types and control structures",
        "explain": "A variable stores a value of a particular type. Conditions select a branch, while loops repeat actions. Trace a program by writing down changing variable values.",
        "example": "Set total=0, then add 2, 4, 6 in a loop: the total becomes 2, 6, 12.",
        "question": {
          "q": "What is the final total?",
          "c": "12",
          "w": [
            "6",
            "24"
          ],
          "explanation": "A variable stores a value of a particular type. Conditions select a branch, while loops repeat actions. Trace a program by writing down changing variable values."
        }
      },
      {
        "title": "Functions and recursion",
        "explain": "A function groups reusable operations. A recursive function calls itself on a smaller problem and must have a base case that stops recursion.",
        "example": "factorial(3)=3×factorial(2)=3×2×1=6.",
        "question": {
          "q": "What is factorial(4)?",
          "c": "24",
          "w": [
            "12",
            "16"
          ],
          "explanation": "A function groups reusable operations. A recursive function calls itself on a smaller problem and must have a base case that stops recursion."
        }
      },
      {
        "title": "Objects and encapsulation",
        "explain": "A class defines a model of objects, including properties and methods. Encapsulation restricts direct access to internal state and provides controlled operations.",
        "example": "A BankAccount object can provide deposit(amount) instead of allowing arbitrary changes to balance.",
        "question": {
          "q": "What does encapsulation primarily support?",
          "c": "Controlled access to internal state",
          "w": [
            "Deleting all methods",
            "Removing data types"
          ],
          "explanation": "A class defines a model of objects, including properties and methods. Encapsulation restricts direct access to internal state and provides controlled operations."
        }
      }
    ],
    "note": "National curriculum reference; confirm local registration.",
    "questions": [
      {
        "q": "What is the final total?",
        "c": "12",
        "w": [
          "6",
          "24"
        ],
        "explanation": "A variable stores a value of a particular type. Conditions select a branch, while loops repeat actions. Trace a program by writing down changing variable values."
      },
      {
        "q": "What is factorial(4)?",
        "c": "24",
        "w": [
          "12",
          "16"
        ],
        "explanation": "A function groups reusable operations. A recursive function calls itself on a smaller problem and must have a base case that stops recursion."
      },
      {
        "q": "What does encapsulation primarily support?",
        "c": "Controlled access to internal state",
        "w": [
          "Deleting all methods",
          "Removing data types"
        ],
        "explanation": "A class defines a model of objects, including properties and methods. Encapsulation restricts direct access to internal state and provides controlled operations."
      }
    ]
  },
  {
    "id": "ccmas-csc-203",
    "code": "CSC 203",
    "title": "Discrete Structures",
    "department": "Computer Science",
    "level": 200,
    "semester": "",
    "national": true,
    "source": "https://diaspora-bridge.education.gov.ng/bridge-p/ccmas-courses",
    "sourceLabel": "NUC CCMAS national reference via Federal Ministry of Education BRIDGE; not confirmed as your institution's registered course",
    "lessons": [
      {
        "title": "Logic",
        "explain": "A proposition has a truth value. Conjunction is true only when both operands are true. Implication P→Q is false only if P is true and Q is false.",
        "example": "If P is true and Q false, P AND Q is false.",
        "question": {
          "q": "Which case makes P→Q false?",
          "c": "P true, Q false",
          "w": [
            "P false, Q false",
            "P true, Q true"
          ],
          "explanation": "A proposition has a truth value. Conjunction is true only when both operands are true. Implication P→Q is false only if P is true and Q is false."
        }
      },
      {
        "title": "Sets and counting",
        "explain": "A set contains distinct elements. The union contains elements in either set. Inclusion-exclusion subtracts overlaps counted twice.",
        "example": "If A has 8 members, B has 6 and their intersection has 2, the union has 12.",
        "question": {
          "q": "A has 7 elements, B has 5, intersection 3. Union size?",
          "c": "9",
          "w": [
            "12",
            "15"
          ],
          "explanation": "A set contains distinct elements. The union contains elements in either set. Inclusion-exclusion subtracts overlaps counted twice."
        }
      },
      {
        "title": "Combinations",
        "explain": "Combinations count unordered selections without repetition: C(n,r)=n!/(r!(n−r)!). Permutations count ordered arrangements.",
        "example": "Select two from five: 5×4/2=10.",
        "question": {
          "q": "How many unordered pairs from six?",
          "c": "15",
          "w": [
            "30",
            "12"
          ],
          "explanation": "Combinations count unordered selections without repetition: C(n,r)=n!/(r!(n−r)!). Permutations count ordered arrangements."
        }
      }
    ],
    "note": "National curriculum reference; confirm local registration.",
    "questions": [
      {
        "q": "Which case makes P→Q false?",
        "c": "P true, Q false",
        "w": [
          "P false, Q false",
          "P true, Q true"
        ],
        "explanation": "A proposition has a truth value. Conjunction is true only when both operands are true. Implication P→Q is false only if P is true and Q is false."
      },
      {
        "q": "A has 7 elements, B has 5, intersection 3. Union size?",
        "c": "9",
        "w": [
          "12",
          "15"
        ],
        "explanation": "A set contains distinct elements. The union contains elements in either set. Inclusion-exclusion subtracts overlaps counted twice."
      },
      {
        "q": "How many unordered pairs from six?",
        "c": "15",
        "w": [
          "30",
          "12"
        ],
        "explanation": "Combinations count unordered selections without repetition: C(n,r)=n!/(r!(n−r)!). Permutations count ordered arrangements."
      }
    ]
  },
  {
    "id": "ccmas-csc-301",
    "code": "CSC 301",
    "title": "Data Structures",
    "department": "Computer Science",
    "level": 300,
    "semester": "",
    "national": true,
    "source": "https://diaspora-bridge.education.gov.ng/bridge-p/ccmas-courses",
    "sourceLabel": "NUC CCMAS national reference via Federal Ministry of Education BRIDGE; not confirmed as your institution's registered course",
    "lessons": [
      {
        "title": "Stacks and queues",
        "explain": "A stack removes the most recently added item (LIFO). A queue normally removes the earliest added item (FIFO). These rules affect algorithm behaviour.",
        "example": "Push A then B on a stack; the first pop returns B.",
        "question": {
          "q": "Enqueue A then B; first dequeue?",
          "c": "A",
          "w": [
            "B",
            "Both simultaneously"
          ],
          "explanation": "A stack removes the most recently added item (LIFO). A queue normally removes the earliest added item (FIFO). These rules affect algorithm behaviour."
        }
      },
      {
        "title": "Trees",
        "explain": "A rooted tree organises nodes hierarchically. A binary tree has at most two children per node. A binary search tree follows ordering rules; balance affects search efficiency.",
        "example": "In an ordered tree with root 8, values below 8 belong in its left subtree.",
        "question": {
          "q": "Which traversal of a binary search tree yields ordered keys?",
          "c": "In-order",
          "w": [
            "Random",
            "Only root-first"
          ],
          "explanation": "A rooted tree organises nodes hierarchically. A binary tree has at most two children per node. A binary search tree follows ordering rules; balance affects search efficiency."
        }
      },
      {
        "title": "Complexity",
        "explain": "Big-O expresses asymptotic growth. Linear search may inspect every item; binary search halves a sorted search space at each step.",
        "example": "For an array of 1,024 sorted entries, binary search needs roughly 10 halving steps.",
        "question": {
          "q": "Binary search on sorted data has typical worst-case time growth?",
          "c": "O(log n)",
          "w": [
            "O(n²)",
            "O(2ⁿ)"
          ],
          "explanation": "Big-O expresses asymptotic growth. Linear search may inspect every item; binary search halves a sorted search space at each step."
        }
      }
    ],
    "note": "National curriculum reference; confirm local registration.",
    "questions": [
      {
        "q": "Enqueue A then B; first dequeue?",
        "c": "A",
        "w": [
          "B",
          "Both simultaneously"
        ],
        "explanation": "A stack removes the most recently added item (LIFO). A queue normally removes the earliest added item (FIFO). These rules affect algorithm behaviour."
      },
      {
        "q": "Which traversal of a binary search tree yields ordered keys?",
        "c": "In-order",
        "w": [
          "Random",
          "Only root-first"
        ],
        "explanation": "A rooted tree organises nodes hierarchically. A binary tree has at most two children per node. A binary search tree follows ordering rules; balance affects search efficiency."
      },
      {
        "q": "Binary search on sorted data has typical worst-case time growth?",
        "c": "O(log n)",
        "w": [
          "O(n²)",
          "O(2ⁿ)"
        ],
        "explanation": "Big-O expresses asymptotic growth. Linear search may inspect every item; binary search halves a sorted search space at each step."
      }
    ]
  },
  {
    "id": "ccmas-csc-309",
    "code": "CSC 309",
    "title": "Artificial Intelligence",
    "department": "Computer Science",
    "level": 300,
    "semester": "",
    "national": true,
    "source": "https://diaspora-bridge.education.gov.ng/bridge-p/ccmas-courses",
    "sourceLabel": "NUC CCMAS national reference via Federal Ministry of Education BRIDGE; not confirmed as your institution's registered course",
    "lessons": [
      {
        "title": "Intelligent agents",
        "explain": "An agent observes its environment and chooses actions based on objectives. A rational decision depends on available information, constraints and performance criteria.",
        "example": "A routing agent chooses paths according to travel time, rather than assuming every short distance is fastest.",
        "question": {
          "q": "What connects an agent to observations?",
          "c": "Sensors or input data",
          "w": [
            "Only actuators",
            "No information"
          ],
          "explanation": "An agent observes its environment and chooses actions based on objectives. A rational decision depends on available information, constraints and performance criteria."
        }
      },
      {
        "title": "Search",
        "explain": "Breadth-first search expands shallower states first; depth-first explores one branch deeply. Search quality depends on branching, cost and available memory.",
        "example": "For equal-cost edges, breadth-first search finds a path with fewest edges.",
        "question": {
          "q": "Which search visits shallow nodes first?",
          "c": "Breadth-first",
          "w": [
            "Depth-first",
            "Random guessing"
          ],
          "explanation": "Breadth-first search expands shallower states first; depth-first explores one branch deeply. Search quality depends on branching, cost and available memory."
        }
      },
      {
        "title": "Learning and evaluation",
        "explain": "Supervised learning uses labelled examples. Split training and evaluation data to estimate generalisation, and check errors across relevant groups.",
        "example": "Training a classifier on labelled messages and testing it on held-out messages measures performance on new data.",
        "question": {
          "q": "What is a major purpose of a held-out test set?",
          "c": "Estimate generalisation",
          "w": [
            "Memorise all labels",
            "Increase data leakage"
          ],
          "explanation": "Supervised learning uses labelled examples. Split training and evaluation data to estimate generalisation, and check errors across relevant groups."
        }
      }
    ],
    "note": "National curriculum reference; confirm local registration.",
    "questions": [
      {
        "q": "What connects an agent to observations?",
        "c": "Sensors or input data",
        "w": [
          "Only actuators",
          "No information"
        ],
        "explanation": "An agent observes its environment and chooses actions based on objectives. A rational decision depends on available information, constraints and performance criteria."
      },
      {
        "q": "Which search visits shallow nodes first?",
        "c": "Breadth-first",
        "w": [
          "Depth-first",
          "Random guessing"
        ],
        "explanation": "Breadth-first search expands shallower states first; depth-first explores one branch deeply. Search quality depends on branching, cost and available memory."
      },
      {
        "q": "What is a major purpose of a held-out test set?",
        "c": "Estimate generalisation",
        "w": [
          "Memorise all labels",
          "Increase data leakage"
        ],
        "explanation": "Supervised learning uses labelled examples. Split training and evaluation data to estimate generalisation, and check errors across relevant groups."
      }
    ]
  },
  {
    "id": "ccmas-bch-201",
    "code": "BCH 201",
    "title": "General Biochemistry I",
    "department": "Physiology",
    "level": 200,
    "semester": "",
    "national": true,
    "source": "https://diaspora-bridge.education.gov.ng/bridge-p/ccmas-courses",
    "sourceLabel": "NUC CCMAS national reference via Federal Ministry of Education BRIDGE; not confirmed as your institution's registered course",
    "lessons": [
      {
        "title": "Proteins",
        "explain": "Proteins are amino-acid polymers. Sequence affects folding and function. Temperature, pH and other conditions can disrupt structure.",
        "example": "A change in pH can change the charge of amino-acid side chains and alter enzyme activity.",
        "question": {
          "q": "What forms peptide bonds in proteins?",
          "c": "Amino acids",
          "w": [
            "Fatty acids",
            "Nucleotides"
          ],
          "explanation": "Proteins are amino-acid polymers. Sequence affects folding and function. Temperature, pH and other conditions can disrupt structure."
        }
      },
      {
        "title": "Enzymes",
        "explain": "An enzyme speeds reactions by reducing activation energy, without changing equilibrium. Reaction rate can depend on substrate concentration and inhibitors.",
        "example": "At sufficiently high substrate concentration, enzyme sites approach saturation and adding more substrate produces little increase in rate.",
        "question": {
          "q": "An enzyme lowers what?",
          "c": "Activation energy",
          "w": [
            "Equilibrium constant always",
            "Product mass by itself"
          ],
          "explanation": "An enzyme speeds reactions by reducing activation energy, without changing equilibrium. Reaction rate can depend on substrate concentration and inhibitors."
        }
      },
      {
        "title": "Carbohydrates and lipids",
        "explain": "Carbohydrates support energy metabolism and structural functions; lipids store energy, form membranes and contribute to signalling.",
        "example": "A phospholipid has a hydrophilic head and hydrophobic tails, allowing bilayer formation in water.",
        "question": {
          "q": "What is the main structural arrangement of membrane phospholipids?",
          "c": "Bilayer",
          "w": [
            "Single solid crystal",
            "DNA helix"
          ],
          "explanation": "Carbohydrates support energy metabolism and structural functions; lipids store energy, form membranes and contribute to signalling."
        }
      }
    ],
    "note": "National curriculum reference; confirm local registration.",
    "questions": [
      {
        "q": "What forms peptide bonds in proteins?",
        "c": "Amino acids",
        "w": [
          "Fatty acids",
          "Nucleotides"
        ],
        "explanation": "Proteins are amino-acid polymers. Sequence affects folding and function. Temperature, pH and other conditions can disrupt structure."
      },
      {
        "q": "An enzyme lowers what?",
        "c": "Activation energy",
        "w": [
          "Equilibrium constant always",
          "Product mass by itself"
        ],
        "explanation": "An enzyme speeds reactions by reducing activation energy, without changing equilibrium. Reaction rate can depend on substrate concentration and inhibitors."
      },
      {
        "q": "What is the main structural arrangement of membrane phospholipids?",
        "c": "Bilayer",
        "w": [
          "Single solid crystal",
          "DNA helix"
        ],
        "explanation": "Carbohydrates support energy metabolism and structural functions; lipids store energy, form membranes and contribute to signalling."
      }
    ]
  },
  {
    "id": "ccmas-soc-101",
    "code": "SOC 101",
    "title": "Introduction to Sociology",
    "department": "Sociology",
    "level": 100,
    "semester": "",
    "national": true,
    "source": "https://diaspora-bridge.education.gov.ng/bridge-p/ccmas-courses",
    "sourceLabel": "NUC CCMAS national reference via Federal Ministry of Education BRIDGE; not confirmed as your institution's registered course",
    "lessons": [
      {
        "title": "Social institutions",
        "explain": "Institutions organise recurring social needs through rules, roles and expectations. Families, schools and political institutions operate in changing social contexts.",
        "example": "School rules, teacher roles and assessment systems illustrate an institution.",
        "question": {
          "q": "What are norms?",
          "c": "Shared expectations for behaviour",
          "w": [
            "Inherited eye colour",
            "Chemical reaction rates"
          ],
          "explanation": "Institutions organise recurring social needs through rules, roles and expectations. Families, schools and political institutions operate in changing social contexts."
        }
      },
      {
        "title": "Socialisation",
        "explain": "Socialisation is a process of learning social expectations and practices throughout life. Family, peers, schools and media contribute in different ways.",
        "example": "An apprentice learns workplace vocabulary, norms and routines through experience.",
        "question": {
          "q": "Socialisation occurs when?",
          "c": "Throughout life",
          "w": [
            "Only before age five",
            "Only at university"
          ],
          "explanation": "Socialisation is a process of learning social expectations and practices throughout life. Family, peers, schools and media contribute in different ways."
        }
      },
      {
        "title": "Social stratification",
        "explain": "Stratification concerns structured inequalities in access to resources, power and opportunities. Sociological explanations examine institutions and historical conditions, not only individual choices.",
        "example": "Comparing education access across regions can reveal unequal opportunities.",
        "question": {
          "q": "Which is an example of a stratification indicator?",
          "c": "Unequal access to education",
          "w": [
            "A person's favourite colour",
            "Random weather variation"
          ],
          "explanation": "Stratification concerns structured inequalities in access to resources, power and opportunities. Sociological explanations examine institutions and historical conditions, not only individual choices."
        }
      }
    ],
    "note": "National curriculum reference; confirm local registration.",
    "questions": [
      {
        "q": "What are norms?",
        "c": "Shared expectations for behaviour",
        "w": [
          "Inherited eye colour",
          "Chemical reaction rates"
        ],
        "explanation": "Institutions organise recurring social needs through rules, roles and expectations. Families, schools and political institutions operate in changing social contexts."
      },
      {
        "q": "Socialisation occurs when?",
        "c": "Throughout life",
        "w": [
          "Only before age five",
          "Only at university"
        ],
        "explanation": "Socialisation is a process of learning social expectations and practices throughout life. Family, peers, schools and media contribute in different ways."
      },
      {
        "q": "Which is an example of a stratification indicator?",
        "c": "Unequal access to education",
        "w": [
          "A person's favourite colour",
          "Random weather variation"
        ],
        "explanation": "Stratification concerns structured inequalities in access to resources, power and opportunities. Sociological explanations examine institutions and historical conditions, not only individual choices."
      }
    ]
  },
  {
    "id": "ccmas-eco-113",
    "code": "ECO 113",
    "title": "Theories and Principles of Economics",
    "department": "Economics",
    "level": 100,
    "semester": "",
    "national": true,
    "source": "https://diaspora-bridge.education.gov.ng/bridge-p/ccmas-courses",
    "sourceLabel": "NUC CCMAS national reference via Federal Ministry of Education BRIDGE; not confirmed as your institution's registered course",
    "lessons": [
      {
        "title": "Scarcity and choice",
        "explain": "Resources are limited relative to wants. Choices therefore involve opportunity cost: the value of the best forgone alternative.",
        "example": "Choosing to study rather than take a paid shift sacrifices potential earnings.",
        "question": {
          "q": "What is opportunity cost?",
          "c": "Value of next-best alternative forgone",
          "w": [
            "Every expense added together",
            "An unavoidable tax"
          ],
          "explanation": "Resources are limited relative to wants. Choices therefore involve opportunity cost: the value of the best forgone alternative."
        }
      },
      {
        "title": "Markets",
        "explain": "Demand relates price to quantity demanded; supply relates price to quantity supplied. Holding other factors constant, a market equilibrium occurs at their intersection.",
        "example": "If demand rises and supply remains unchanged, equilibrium price and quantity usually rise.",
        "question": {
          "q": "What shifts demand rather than causing movement along a demand curve?",
          "c": "A change in consumer income",
          "w": [
            "A change in the good's own price",
            "Changing the graph scale"
          ],
          "explanation": "Demand relates price to quantity demanded; supply relates price to quantity supplied. Holding other factors constant, a market equilibrium occurs at their intersection."
        }
      },
      {
        "title": "Micro and macroeconomics",
        "explain": "Microeconomics studies individual markets and decisions. Macroeconomics addresses aggregate output, employment, inflation and other economy-wide variables.",
        "example": "A firm's production decision is microeconomic; national inflation is macroeconomic.",
        "question": {
          "q": "Which is a macroeconomic topic?",
          "c": "National unemployment",
          "w": [
            "One shop's inventory",
            "A household's preferred meal"
          ],
          "explanation": "Microeconomics studies individual markets and decisions. Macroeconomics addresses aggregate output, employment, inflation and other economy-wide variables."
        }
      }
    ],
    "note": "National curriculum reference; confirm local registration.",
    "questions": [
      {
        "q": "What is opportunity cost?",
        "c": "Value of next-best alternative forgone",
        "w": [
          "Every expense added together",
          "An unavoidable tax"
        ],
        "explanation": "Resources are limited relative to wants. Choices therefore involve opportunity cost: the value of the best forgone alternative."
      },
      {
        "q": "What shifts demand rather than causing movement along a demand curve?",
        "c": "A change in consumer income",
        "w": [
          "A change in the good's own price",
          "Changing the graph scale"
        ],
        "explanation": "Demand relates price to quantity demanded; supply relates price to quantity supplied. Holding other factors constant, a market equilibrium occurs at their intersection."
      },
      {
        "q": "Which is a macroeconomic topic?",
        "c": "National unemployment",
        "w": [
          "One shop's inventory",
          "A household's preferred meal"
        ],
        "explanation": "Microeconomics studies individual markets and decisions. Macroeconomics addresses aggregate output, employment, inflation and other economy-wide variables."
      }
    ]
  }
];
