// Course metadata grounded in the cited LAUTECH sources. Explanations and revision questions are original, not official past papers.
export const schoolCourses=[
  {
    "id": "pds-maths-full",
    "code": "PDS Mathematics",
    "title": "Mathematics",
    "department": "Pre-Degree Science",
    "level": 0,
    "semester": "",
    "lessons": [
      {
        "title": "Algebra and equations",
        "explain": "An equation states that two expressions have equal value. Preserve equality by adding, subtracting, multiplying or dividing both sides by the same nonzero quantity. Expand brackets before collecting like terms.",
        "example": "Solve 3(x−2)+5=14: 3x−6+5=14; 3x−1=14; 3x=15; x=5. Substitute to check.",
        "question": {
          "q": "Solve 4x−7=13.",
          "c": "5",
          "w": [
            "3",
            "6",
            "−5"
          ],
          "explanation": "Add 7 to both sides, then divide by 4."
        }
      },
      {
        "title": "Quadratic equations",
        "explain": "A quadratic is ax²+bx+c=0 with a≠0. Factor when possible, or use x=(-b±√(b²−4ac))/(2a). The discriminant determines the nature of the roots.",
        "example": "x²−5x+6=(x−2)(x−3)=0, so x=2 or 3.",
        "question": {
          "q": "Roots of x²−7x+12=0?",
          "c": "3 and 4",
          "w": [
            "2 and 6",
            "−3 and −4",
            "1 and 12"
          ],
          "explanation": "The factors are (x−3)(x−4)."
        }
      },
      {
        "title": "Trigonometry",
        "explain": "For a right triangle, sin θ=opposite/hypotenuse, cos θ=adjacent/hypotenuse and tan θ=opposite/adjacent. Use degrees or radians consistently.",
        "example": "A ladder 5 m long has a vertical rise of 3 m. sin θ=3/5=0.6, θ≈36.87°.",
        "question": {
          "q": "If opposite=6 and adjacent=8, tan θ=?",
          "c": "0.75",
          "w": [
            "1.33",
            "0.6",
            "14"
          ],
          "explanation": "Divide opposite by adjacent."
        }
      },
      {
        "title": "Introduction to differentiation",
        "explain": "A derivative describes the instantaneous rate of change. The power rule gives d(xⁿ)/dx=nxⁿ⁻¹. A constant has derivative zero.",
        "example": "For y=3x²+2x−7, dy/dx=6x+2. At x=2 the slope is 14.",
        "question": {
          "q": "Derivative of 4x³?",
          "c": "12x²",
          "w": [
            "4x²",
            "12x³",
            "x⁴"
          ],
          "explanation": "Multiply 4 by 3, reduce exponent by one."
        }
      }
    ],
    "source": "https://lautech.edu.ng/pre-degree-science-pds",
    "sourceLabel": "Official LAUTECH PDS subject listing; topic sequence authored by TW&D",
    "currentSource": null,
    "questions": [
      {
        "q": "Solve 4x−7=13.",
        "c": "5",
        "w": [
          "3",
          "6",
          "−5"
        ],
        "explanation": "Add 7 to both sides, then divide by 4."
      },
      {
        "q": "Roots of x²−7x+12=0?",
        "c": "3 and 4",
        "w": [
          "2 and 6",
          "−3 and −4",
          "1 and 12"
        ],
        "explanation": "The factors are (x−3)(x−4)."
      },
      {
        "q": "If opposite=6 and adjacent=8, tan θ=?",
        "c": "0.75",
        "w": [
          "1.33",
          "0.6",
          "14"
        ],
        "explanation": "Divide opposite by adjacent."
      },
      {
        "q": "Derivative of 4x³?",
        "c": "12x²",
        "w": [
          "4x²",
          "12x³",
          "x⁴"
        ],
        "explanation": "Multiply 4 by 3, reduce exponent by one."
      }
    ],
    "note": "An equation states that two expressions have equal value. Preserve equality by adding, subtracting, multiplying or dividing both sides by the same nonzero quantity. Expand brackets before collecting like terms.\n\nA quadratic is ax²+bx+c=0 with a≠0. Factor when possible, or use x=(-b±√(b²−4ac))/(2a). The discriminant determines the nature of the roots.\n\nFor a right triangle, sin θ=opposite/hypotenuse, cos θ=adjacent/hypotenuse and tan θ=opposite/adjacent. Use degrees or radians consistently.\n\nA derivative describes the instantaneous rate of change. The power rule gives d(xⁿ)/dx=nxⁿ⁻¹. A constant has derivative zero."
  },
  {
    "id": "pds-physics-full",
    "code": "PDS Physics",
    "title": "Physics",
    "department": "Pre-Degree Science",
    "level": 0,
    "semester": "",
    "lessons": [
      {
        "title": "Measurements and units",
        "explain": "SI base units include metre, kilogram, second and ampere. Derived quantities combine them: force is kg·m/s², energy is kg·m²/s². Record significant figures consistent with measurement precision.",
        "example": "Convert 72 km/h: 72 × 1000/3600=20 m/s.",
        "question": {
          "q": "Convert 36 km/h to m/s.",
          "c": "10",
          "w": [
            "36",
            "100",
            "12.96"
          ],
          "explanation": "Divide km/h by 3.6."
        }
      },
      {
        "title": "Motion and acceleration",
        "explain": "Velocity is displacement per time; acceleration is change of velocity per time. For constant acceleration, v=u+at and s=ut+½at².",
        "example": "From rest, a=2 m/s² for 5 s gives v=10 m/s and displacement=25 m.",
        "question": {
          "q": "A body starts at 3 m/s and accelerates at 2 m/s² for 4 s. Final velocity?",
          "c": "11 m/s",
          "w": [
            "8 m/s",
            "5 m/s",
            "24 m/s"
          ],
          "explanation": "v=3+2×4."
        }
      },
      {
        "title": "Forces, work and energy",
        "explain": "Newton's second law relates net force to acceleration: F=ma. Work by a constant force is Fs cos θ. Kinetic energy is ½mv².",
        "example": "A 2 kg body moving at 3 m/s has kinetic energy ½×2×9=9 J.",
        "question": {
          "q": "A net force of 12 N acts on 4 kg. Acceleration?",
          "c": "3 m/s²",
          "w": [
            "48 m/s²",
            "8 m/s²",
            "0.33 m/s²"
          ],
          "explanation": "a=F/m."
        }
      },
      {
        "title": "Electric circuits",
        "explain": "Potential difference supplies energy per charge; current is charge per time. For an ohmic resistor V=IR. Series resistances add; parallel branches share voltage.",
        "example": "Two resistors 2 Ω and 4 Ω in series across 12 V give R=6 Ω and I=2 A.",
        "question": {
          "q": "A 6 Ω resistor carries 3 A. Voltage?",
          "c": "18 V",
          "w": [
            "2 V",
            "9 V",
            "0.5 V"
          ],
          "explanation": "V=IR."
        }
      }
    ],
    "source": "https://lautech.edu.ng/pre-degree-science-pds",
    "sourceLabel": "Official LAUTECH PDS subject listing; topic sequence authored by TW&D",
    "currentSource": null,
    "questions": [
      {
        "q": "Convert 36 km/h to m/s.",
        "c": "10",
        "w": [
          "36",
          "100",
          "12.96"
        ],
        "explanation": "Divide km/h by 3.6."
      },
      {
        "q": "A body starts at 3 m/s and accelerates at 2 m/s² for 4 s. Final velocity?",
        "c": "11 m/s",
        "w": [
          "8 m/s",
          "5 m/s",
          "24 m/s"
        ],
        "explanation": "v=3+2×4."
      },
      {
        "q": "A net force of 12 N acts on 4 kg. Acceleration?",
        "c": "3 m/s²",
        "w": [
          "48 m/s²",
          "8 m/s²",
          "0.33 m/s²"
        ],
        "explanation": "a=F/m."
      },
      {
        "q": "A 6 Ω resistor carries 3 A. Voltage?",
        "c": "18 V",
        "w": [
          "2 V",
          "9 V",
          "0.5 V"
        ],
        "explanation": "V=IR."
      }
    ],
    "note": "SI base units include metre, kilogram, second and ampere. Derived quantities combine them: force is kg·m/s², energy is kg·m²/s². Record significant figures consistent with measurement precision.\n\nVelocity is displacement per time; acceleration is change of velocity per time. For constant acceleration, v=u+at and s=ut+½at².\n\nNewton's second law relates net force to acceleration: F=ma. Work by a constant force is Fs cos θ. Kinetic energy is ½mv².\n\nPotential difference supplies energy per charge; current is charge per time. For an ohmic resistor V=IR. Series resistances add; parallel branches share voltage."
  },
  {
    "id": "pds-chem-full",
    "code": "PDS Chemistry",
    "title": "Chemistry",
    "department": "Pre-Degree Science",
    "level": 0,
    "semester": "",
    "lessons": [
      {
        "title": "Atoms and periodic structure",
        "explain": "Protons define atomic number. Neutrons change mass number; electrons determine charge and influence bonding. Isotopes have equal proton counts but different neutron counts.",
        "example": "Carbon-14 has 6 protons and 14−6=8 neutrons.",
        "question": {
          "q": "An atom has atomic number 11 and mass number 23. Neutrons?",
          "c": "12",
          "w": [
            "11",
            "23",
            "34"
          ],
          "explanation": "Mass number minus atomic number."
        }
      },
      {
        "title": "Chemical bonding",
        "explain": "Ionic bonding involves electrostatic attraction between oppositely charged ions; covalent bonding involves shared electrons. Metallic bonding involves delocalised electrons.",
        "example": "Sodium chloride contains Na⁺ and Cl⁻; methane contains covalent C–H bonds.",
        "question": {
          "q": "Which compound is mainly ionic?",
          "c": "NaCl",
          "w": [
            "CH₄",
            "O₂",
            "H₂"
          ],
          "explanation": "NaCl contains oppositely charged ions."
        }
      },
      {
        "title": "Moles and reaction calculations",
        "explain": "Amount of substance n=m/M. Balance a chemical equation before using its coefficients as mole ratios. Identify the limiting reagent when quantities differ.",
        "example": "2H₂+O₂→2H₂O: 4 mol H₂ needs 2 mol O₂ and can form 4 mol H₂O.",
        "question": {
          "q": "How many moles are in 44 g CO₂ (M=44 g/mol)?",
          "c": "1 mol",
          "w": [
            "2 mol",
            "44 mol",
            "0.5 mol"
          ],
          "explanation": "n=44/44."
        }
      },
      {
        "title": "Acids and bases",
        "explain": "For dilute aqueous solutions, pH≈−log₁₀[H⁺]. At 25 °C neutral water has pH near 7. Neutralisation combines acid and base to form products such as salt and water.",
        "example": "[H⁺]=10⁻³ mol/L corresponds to pH 3.",
        "question": {
          "q": "Which solution has higher H⁺ concentration?",
          "c": "pH 2",
          "w": [
            "pH 7",
            "pH 9",
            "pH 12"
          ],
          "explanation": "Lower pH corresponds to greater hydrogen ion activity."
        }
      }
    ],
    "source": "https://lautech.edu.ng/pre-degree-science-pds",
    "sourceLabel": "Official LAUTECH PDS subject listing; topic sequence authored by TW&D",
    "currentSource": null,
    "questions": [
      {
        "q": "An atom has atomic number 11 and mass number 23. Neutrons?",
        "c": "12",
        "w": [
          "11",
          "23",
          "34"
        ],
        "explanation": "Mass number minus atomic number."
      },
      {
        "q": "Which compound is mainly ionic?",
        "c": "NaCl",
        "w": [
          "CH₄",
          "O₂",
          "H₂"
        ],
        "explanation": "NaCl contains oppositely charged ions."
      },
      {
        "q": "How many moles are in 44 g CO₂ (M=44 g/mol)?",
        "c": "1 mol",
        "w": [
          "2 mol",
          "44 mol",
          "0.5 mol"
        ],
        "explanation": "n=44/44."
      },
      {
        "q": "Which solution has higher H⁺ concentration?",
        "c": "pH 2",
        "w": [
          "pH 7",
          "pH 9",
          "pH 12"
        ],
        "explanation": "Lower pH corresponds to greater hydrogen ion activity."
      }
    ],
    "note": "Protons define atomic number. Neutrons change mass number; electrons determine charge and influence bonding. Isotopes have equal proton counts but different neutron counts.\n\nIonic bonding involves electrostatic attraction between oppositely charged ions; covalent bonding involves shared electrons. Metallic bonding involves delocalised electrons.\n\nAmount of substance n=m/M. Balance a chemical equation before using its coefficients as mole ratios. Identify the limiting reagent when quantities differ.\n\nFor dilute aqueous solutions, pH≈−log₁₀[H⁺]. At 25 °C neutral water has pH near 7. Neutralisation combines acid and base to form products such as salt and water."
  },
  {
    "id": "pds-bio-full",
    "code": "PDS Biology",
    "title": "Biology",
    "department": "Pre-Degree Science",
    "level": 0,
    "semester": "",
    "lessons": [
      {
        "title": "Cells and organelles",
        "explain": "Cells are basic living units. The membrane regulates exchange, the nucleus contains most genetic material in eukaryotes and mitochondria help generate ATP by aerobic respiration.",
        "example": "Plant cells commonly have cell walls, chloroplasts and large central vacuoles in addition to shared eukaryotic structures.",
        "question": {
          "q": "Which organelle is closely associated with aerobic ATP production?",
          "c": "Mitochondrion",
          "w": [
            "Cell wall",
            "Nucleus",
            "Golgi apparatus"
          ],
          "explanation": "Mitochondria carry out major stages of aerobic respiration."
        }
      },
      {
        "title": "Photosynthesis and respiration",
        "explain": "Photosynthesis stores light energy in organic molecules using carbon dioxide and water. Respiration releases usable chemical energy from organic molecules. Both plants and animals respire.",
        "example": "A green leaf in light may produce oxygen through photosynthesis while respiration continues.",
        "question": {
          "q": "Which gas is consumed during aerobic respiration?",
          "c": "Oxygen",
          "w": [
            "Nitrogen",
            "Helium",
            "Argon"
          ],
          "explanation": "Oxygen is the final electron acceptor in aerobic respiration."
        }
      },
      {
        "title": "Genetics and inheritance",
        "explain": "Genes are inherited DNA sequences. Alleles are alternative versions. In simple complete dominance, a heterozygote displays the dominant phenotype; this is not a universal inheritance pattern.",
        "example": "Cross Aa×Aa: AA, Aa, Aa, aa; expected genotypic ratio 1:2:1.",
        "question": {
          "q": "Expected fraction aa in Aa×Aa?",
          "c": "1/4",
          "w": [
            "1/2",
            "3/4",
            "1"
          ],
          "explanation": "One of four equally likely combinations is aa."
        }
      },
      {
        "title": "Ecology",
        "explain": "A population is individuals of one species in an area. Communities include interacting populations; ecosystems include living organisms and physical conditions. Energy flows through trophic levels.",
        "example": "Grass → grasshopper → frog is a simplified food chain. The grass is a producer.",
        "question": {
          "q": "What is a producer in this chain?",
          "c": "Grass",
          "w": [
            "Frog",
            "Grasshopper",
            "All are consumers"
          ],
          "explanation": "Grass makes organic molecules using light energy."
        }
      }
    ],
    "source": "https://lautech.edu.ng/pre-degree-science-pds",
    "sourceLabel": "Official LAUTECH PDS subject listing; topic sequence authored by TW&D",
    "currentSource": null,
    "questions": [
      {
        "q": "Which organelle is closely associated with aerobic ATP production?",
        "c": "Mitochondrion",
        "w": [
          "Cell wall",
          "Nucleus",
          "Golgi apparatus"
        ],
        "explanation": "Mitochondria carry out major stages of aerobic respiration."
      },
      {
        "q": "Which gas is consumed during aerobic respiration?",
        "c": "Oxygen",
        "w": [
          "Nitrogen",
          "Helium",
          "Argon"
        ],
        "explanation": "Oxygen is the final electron acceptor in aerobic respiration."
      },
      {
        "q": "Expected fraction aa in Aa×Aa?",
        "c": "1/4",
        "w": [
          "1/2",
          "3/4",
          "1"
        ],
        "explanation": "One of four equally likely combinations is aa."
      },
      {
        "q": "What is a producer in this chain?",
        "c": "Grass",
        "w": [
          "Frog",
          "Grasshopper",
          "All are consumers"
        ],
        "explanation": "Grass makes organic molecules using light energy."
      }
    ],
    "note": "Cells are basic living units. The membrane regulates exchange, the nucleus contains most genetic material in eukaryotes and mitochondria help generate ATP by aerobic respiration.\n\nPhotosynthesis stores light energy in organic molecules using carbon dioxide and water. Respiration releases usable chemical energy from organic molecules. Both plants and animals respire.\n\nGenes are inherited DNA sequences. Alleles are alternative versions. In simple complete dominance, a heterozygote displays the dominant phenotype; this is not a universal inheritance pattern.\n\nA population is individuals of one species in an area. Communities include interacting populations; ecosystems include living organisms and physical conditions. Energy flows through trophic levels."
  },
  {
    "id": "pds-eng-full",
    "code": "PDS English",
    "title": "English Language",
    "department": "Pre-Degree Science",
    "level": 0,
    "semester": "",
    "lessons": [
      {
        "title": "Grammar and concord",
        "explain": "A finite verb agrees with its subject in person and number. Locate the subject rather than the nearest noun. Tense indicates the time and aspect of an action.",
        "example": "The list of books is on the desk. The subject is list, not books.",
        "question": {
          "q": "Choose the correct sentence.",
          "c": "Each student has a notebook.",
          "w": [
            "Each student have a notebook.",
            "Each student having a notebook.",
            "Each student are a notebook."
          ],
          "explanation": "Each student is singular."
        }
      },
      {
        "title": "Comprehension",
        "explain": "Identify the main claim, supporting evidence, author's tone and implied meaning. Distinguish what the passage states from your own assumptions.",
        "example": "If a passage states that rainfall delayed planting, it supports a delay due to rainfall, not a claim that all farmers lost their crops.",
        "question": {
          "q": "An inference should be based on what?",
          "c": "Evidence in the passage",
          "w": [
            "Personal preference only",
            "Unrelated news",
            "The longest sentence"
          ],
          "explanation": "Inference connects evidence to a reasonable conclusion."
        }
      },
      {
        "title": "Vocabulary in context",
        "explain": "A word may have several meanings. Nearby words, contrast markers and examples help establish the intended sense. Synonyms are context dependent.",
        "example": "In 'the results were tentative because the sample was small', tentative means provisional.",
        "question": {
          "q": "Closest meaning of tentative here?",
          "c": "Provisional",
          "w": [
            "Permanent",
            "Certain",
            "Aggressive"
          ],
          "explanation": "The results are not final."
        }
      },
      {
        "title": "Academic writing",
        "explain": "An effective paragraph has a topic sentence, evidence and explanation. A clear introduction states purpose; the conclusion draws together the argument. Cite borrowed ideas.",
        "example": "Claim: regular revision improves recall. Evidence: a relevant study or example. Explanation: spaced repetition reduces forgetting.",
        "question": {
          "q": "What is the purpose of a topic sentence?",
          "c": "Introduce the paragraph's main idea",
          "w": [
            "List every reference",
            "Repeat the conclusion",
            "Change topic randomly"
          ],
          "explanation": "The topic sentence guides the reader."
        }
      }
    ],
    "source": "https://lautech.edu.ng/pre-degree-science-pds",
    "sourceLabel": "Official LAUTECH PDS subject listing; topic sequence authored by TW&D",
    "currentSource": null,
    "questions": [
      {
        "q": "Choose the correct sentence.",
        "c": "Each student has a notebook.",
        "w": [
          "Each student have a notebook.",
          "Each student having a notebook.",
          "Each student are a notebook."
        ],
        "explanation": "Each student is singular."
      },
      {
        "q": "An inference should be based on what?",
        "c": "Evidence in the passage",
        "w": [
          "Personal preference only",
          "Unrelated news",
          "The longest sentence"
        ],
        "explanation": "Inference connects evidence to a reasonable conclusion."
      },
      {
        "q": "Closest meaning of tentative here?",
        "c": "Provisional",
        "w": [
          "Permanent",
          "Certain",
          "Aggressive"
        ],
        "explanation": "The results are not final."
      },
      {
        "q": "What is the purpose of a topic sentence?",
        "c": "Introduce the paragraph's main idea",
        "w": [
          "List every reference",
          "Repeat the conclusion",
          "Change topic randomly"
        ],
        "explanation": "The topic sentence guides the reader."
      }
    ],
    "note": "A finite verb agrees with its subject in person and number. Locate the subject rather than the nearest noun. Tense indicates the time and aspect of an action.\n\nIdentify the main claim, supporting evidence, author's tone and implied meaning. Distinguish what the passage states from your own assumptions.\n\nA word may have several meanings. Nearby words, contrast markers and examples help establish the intended sense. Synonyms are context dependent.\n\nAn effective paragraph has a topic sentence, evidence and explanation. A clear introduction states purpose; the conclusion draws together the argument. Cite borrowed ideas."
  },
  {
    "id": "lau-mth101",
    "code": "MTH 101",
    "title": "Elementary Mathematics I (Algebra and Trigonometry)",
    "department": "Electrical/Electronic Engineering",
    "level": 100,
    "semester": "First semester",
    "lessons": [
      {
        "title": "Sets and Venn diagrams",
        "explain": "A set is a collection of distinct objects. The union A ∪ B includes everything in either set; the intersection A ∩ B includes only shared items. Count the overlap once.",
        "example": "In a class, 24 students take mathematics, 18 take physics, and 10 take both. Number taking either = 24 + 18 − 10 = 32.",
        "question": {
          "q": "A class has 20 students studying A, 15 studying B and 5 studying both. How many study at least one?",
          "c": "30",
          "w": [
            "35",
            "40",
            "10"
          ],
          "explanation": "Use inclusion–exclusion: 20 + 15 − 5 = 30."
        }
      },
      {
        "title": "Number systems and inequalities",
        "explain": "Natural numbers count objects; integers include negatives and zero; rational numbers can be written as a fraction of integers. Irrational numbers cannot. Multiplying an inequality by a negative number reverses its sign.",
        "example": "Solve −2x < 8. Divide by −2 and reverse the inequality: x > −4.",
        "question": {
          "q": "Solve −3x ≥ 12.",
          "c": "x ≤ −4",
          "w": [
            "x ≥ −4",
            "x ≤ 4",
            "x ≥ 4"
          ],
          "explanation": "Division by a negative reverses ≥ to ≤."
        }
      },
      {
        "title": "Sequences, series and induction",
        "explain": "An arithmetic sequence adds a fixed difference d; its nth term is a + (n−1)d. A geometric sequence multiplies by a fixed ratio r. Mathematical induction proves a statement by proving its first case and then showing that case k implies case k+1.",
        "example": "For the sequence 3, 7, 11, …, d=4, so term 10 = 3 + 9×4 = 39.",
        "question": {
          "q": "Find the 8th term of 2, 5, 8, …",
          "c": "23",
          "w": [
            "24",
            "26",
            "21"
          ],
          "explanation": "a₈=2+7×3=23."
        }
      },
      {
        "title": "Quadratic equations",
        "explain": "A quadratic equation has the form ax²+bx+c=0 with a≠0. Use factorisation, completing the square or the formula x=(−b ± √(b²−4ac))/(2a). The discriminant determines the nature of the roots.",
        "example": "Solve x²−5x+6=0. Find two numbers with product 6 and sum −5: −2, −3. Thus (x−2)(x−3)=0 and x=2 or 3.",
        "question": {
          "q": "Solve x²−9=0.",
          "c": "x=−3 or 3",
          "w": [
            "x=3 only",
            "x=9",
            "x=±9"
          ],
          "explanation": "x²=9 has two real solutions."
        }
      },
      {
        "title": "Binomial theorem",
        "explain": "For a positive integer n, (a+b)ⁿ is expanded using coefficients C(n,k). For n=3 the coefficients are 1,3,3,1. Each term has total degree n.",
        "example": "(x+2)³=x³+6x²+12x+8.",
        "question": {
          "q": "What is the coefficient of x² in (x+1)³?",
          "c": "3",
          "w": [
            "1",
            "2",
            "6"
          ],
          "explanation": "The coefficient is C(3,1)=3."
        }
      },
      {
        "title": "Complex numbers and Argand diagrams",
        "explain": "A complex number z=a+bi uses i²=−1. Its horizontal coordinate is a and its vertical coordinate is b. Its modulus is √(a²+b²). To multiply, expand brackets and replace i² with −1.",
        "example": "(2+3i)(1−i)=2−2i+3i−3i²=5+i. The modulus of 3+4i is 5.",
        "question": {
          "q": "Find |5+12i|.",
          "c": "13",
          "w": [
            "17",
            "7",
            "169"
          ],
          "explanation": "√(25+144)=13."
        }
      },
      {
        "title": "De Moivre’s theorem",
        "explain": "Write a nonzero complex number as r(cos θ+i sin θ). For integer n, raise the magnitude to n and multiply the argument by n: zⁿ=rⁿ(cos nθ+i sin nθ). Roots have equally spaced arguments.",
        "example": "For z=2(cos 30°+i sin 30°), z²=4(cos 60°+i sin 60°)=2+2√3 i.",
        "question": {
          "q": "What is the modulus of z³ when |z|=2?",
          "c": "8",
          "w": [
            "6",
            "4",
            "2"
          ],
          "explanation": "|z³|=|z|³=8."
        }
      },
      {
        "title": "Trigonometry and circular measure",
        "explain": "An angle of π radians equals 180°. Sine and cosine describe coordinates on a unit circle. The identity sin²θ+cos²θ=1 follows from Pythagoras. Use addition identities to evaluate compound angles.",
        "example": "Convert 150° to radians: 150×π/180=5π/6. sin 150°=1/2.",
        "question": {
          "q": "Convert 90° to radians.",
          "c": "π/2",
          "w": [
            "π",
            "2π",
            "π/4"
          ],
          "explanation": "90×π/180=π/2."
        }
      }
    ],
    "source": "https://studylib.net/doc/27828890/faculty-handbook-for-cyber-security-",
    "sourceLabel": "LAUTECH cyber security handbook copy (session unverified); MTH 101 code confirmed in 2025/2026 final timetable",
    "currentSource": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "questions": [
      {
        "q": "A class has 20 students studying A, 15 studying B and 5 studying both. How many study at least one?",
        "c": "30",
        "w": [
          "35",
          "40",
          "10"
        ],
        "explanation": "Use inclusion–exclusion: 20 + 15 − 5 = 30."
      },
      {
        "q": "Solve −3x ≥ 12.",
        "c": "x ≤ −4",
        "w": [
          "x ≥ −4",
          "x ≤ 4",
          "x ≥ 4"
        ],
        "explanation": "Division by a negative reverses ≥ to ≤."
      },
      {
        "q": "Find the 8th term of 2, 5, 8, …",
        "c": "23",
        "w": [
          "24",
          "26",
          "21"
        ],
        "explanation": "a₈=2+7×3=23."
      },
      {
        "q": "Solve x²−9=0.",
        "c": "x=−3 or 3",
        "w": [
          "x=3 only",
          "x=9",
          "x=±9"
        ],
        "explanation": "x²=9 has two real solutions."
      },
      {
        "q": "What is the coefficient of x² in (x+1)³?",
        "c": "3",
        "w": [
          "1",
          "2",
          "6"
        ],
        "explanation": "The coefficient is C(3,1)=3."
      },
      {
        "q": "Find |5+12i|.",
        "c": "13",
        "w": [
          "17",
          "7",
          "169"
        ],
        "explanation": "√(25+144)=13."
      },
      {
        "q": "What is the modulus of z³ when |z|=2?",
        "c": "8",
        "w": [
          "6",
          "4",
          "2"
        ],
        "explanation": "|z³|=|z|³=8."
      },
      {
        "q": "Convert 90° to radians.",
        "c": "π/2",
        "w": [
          "π",
          "2π",
          "π/4"
        ],
        "explanation": "90×π/180=π/2."
      }
    ],
    "note": "A set is a collection of distinct objects. The union A ∪ B includes everything in either set; the intersection A ∩ B includes only shared items. Count the overlap once.\n\nNatural numbers count objects; integers include negatives and zero; rational numbers can be written as a fraction of integers. Irrational numbers cannot. Multiplying an inequality by a negative number reverses its sign.\n\nAn arithmetic sequence adds a fixed difference d; its nth term is a + (n−1)d. A geometric sequence multiplies by a fixed ratio r. Mathematical induction proves a statement by proving its first case and then showing that case k implies case k+1.\n\nA quadratic equation has the form ax²+bx+c=0 with a≠0. Use factorisation, completing the square or the formula x=(−b ± √(b²−4ac))/(2a). The discriminant determines the nature of the roots.\n\nFor a positive integer n, (a+b)ⁿ is expanded using coefficients C(n,k). For n=3 the coefficients are 1,3,3,1. Each term has total degree n.\n\nA complex number z=a+bi uses i²=−1. Its horizontal coordinate is a and its vertical coordinate is b. Its modulus is √(a²+b²). To multiply, expand brackets and replace i² with −1.\n\nWrite a nonzero complex number as r(cos θ+i sin θ). For integer n, raise the magnitude to n and multiply the argument by n: zⁿ=rⁿ(cos nθ+i sin nθ). Roots have equally spaced arguments.\n\nAn angle of π radians equals 180°. Sine and cosine describe coordinates on a unit circle. The identity sin²θ+cos²θ=1 follows from Pythagoras. Use addition identities to evaluate compound angles.",
    "confirmedCode": true
  },
  {
    "id": "lau-eee201",
    "code": "EEE 201",
    "title": "Basic Electrical Engineering I",
    "department": "Electrical/Electronic Engineering",
    "level": 200,
    "semester": "First semester",
    "lessons": [
      {
        "title": "Circuit quantities",
        "explain": "Charge Q is measured in coulombs, current I=dQ/dt in amperes and voltage in joules per coulomb. Resistance opposes current. For an ideal linear resistor V=IR.",
        "example": "A 24 V source feeds 8 Ω: I=3 A and P=VI=72 W.",
        "question": {
          "q": "A 10 Ω resistor carries 2 A. Power?",
          "c": "40 W",
          "w": [
            "20 W",
            "5 W",
            "200 W"
          ],
          "explanation": "P=I²R=4×10."
        }
      },
      {
        "title": "Kirchhoff's laws",
        "explain": "KCL expresses charge conservation at a node; KVL expresses energy conservation around a lumped circuit loop. Choose signs and current directions consistently.",
        "example": "A node receives 5 A and has outgoing currents 2 A and i. KCL: 5=2+i, so i=3 A.",
        "question": {
          "q": "A node receives 7 A; 4 A leaves through one branch. Remaining outgoing current?",
          "c": "3 A",
          "w": [
            "11 A",
            "−11 A",
            "28 A"
          ],
          "explanation": "Incoming equals outgoing."
        }
      },
      {
        "title": "Equivalent resistance",
        "explain": "Series components share current; parallel components share voltage. For parallel resistors 1/Req=Σ1/R. Simplify one grouping at a time.",
        "example": "6 Ω in parallel with 3 Ω gives Req=18/9=2 Ω; adding 4 Ω in series gives 6 Ω.",
        "question": {
          "q": "4 Ω and 4 Ω in parallel give?",
          "c": "2 Ω",
          "w": [
            "8 Ω",
            "4 Ω",
            "16 Ω"
          ],
          "explanation": "Equal parallel resistors halve resistance."
        }
      }
    ],
    "source": "https://studylib.net/doc/27460476/dokumen.tips-handbook-inner-11-lautech",
    "sourceLabel": "Historical LAUTECH engineering handbook (2014/2015); confirm current course registration",
    "currentSource": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "questions": [
      {
        "q": "A 10 Ω resistor carries 2 A. Power?",
        "c": "40 W",
        "w": [
          "20 W",
          "5 W",
          "200 W"
        ],
        "explanation": "P=I²R=4×10."
      },
      {
        "q": "A node receives 7 A; 4 A leaves through one branch. Remaining outgoing current?",
        "c": "3 A",
        "w": [
          "11 A",
          "−11 A",
          "28 A"
        ],
        "explanation": "Incoming equals outgoing."
      },
      {
        "q": "4 Ω and 4 Ω in parallel give?",
        "c": "2 Ω",
        "w": [
          "8 Ω",
          "4 Ω",
          "16 Ω"
        ],
        "explanation": "Equal parallel resistors halve resistance."
      }
    ],
    "note": "Charge Q is measured in coulombs, current I=dQ/dt in amperes and voltage in joules per coulomb. Resistance opposes current. For an ideal linear resistor V=IR.\n\nKCL expresses charge conservation at a node; KVL expresses energy conservation around a lumped circuit loop. Choose signs and current directions consistently.\n\nSeries components share current; parallel components share voltage. For parallel resistors 1/Req=Σ1/R. Simplify one grouping at a time."
  },
  {
    "id": "lau-eee303",
    "code": "EEE 303",
    "title": "Electric Circuit Theory I",
    "department": "Electrical/Electronic Engineering",
    "level": 300,
    "semester": "First semester",
    "lessons": [
      {
        "title": "Nodal analysis",
        "explain": "Choose a reference node, assign voltages to other nodes, and write KCL using branch current (Va−Vb)/R. Solve simultaneous equations. A voltage source between unknown nodes can require a supernode.",
        "example": "A node connects to 12 V through 2 Ω and ground through 4 Ω. (V−12)/2+V/4=0; 3V=24; V=8 V.",
        "question": {
          "q": "A node connects to 10 V via 2 Ω and ground via 2 Ω. Node voltage?",
          "c": "5 V",
          "w": [
            "10 V",
            "0 V",
            "20 V"
          ],
          "explanation": "Equal resistance divider gives half the source voltage."
        }
      },
      {
        "title": "Mesh analysis",
        "explain": "For planar circuits assign mesh currents, write KVL around each independent mesh and account for shared resistors using current differences. Solve the resulting simultaneous equations.",
        "example": "For a single 12 V loop with 2 Ω and 4 Ω, −12+2I+4I=0; I=2 A.",
        "question": {
          "q": "Shared 5 Ω resistor with mesh currents 3 A and 1 A in opposite directions. Net current magnitude?",
          "c": "2 A",
          "w": [
            "4 A",
            "15 A",
            "0.4 A"
          ],
          "explanation": "Subtract the opposing mesh currents."
        }
      },
      {
        "title": "Thévenin and Norton equivalents",
        "explain": "A linear two-terminal network may be represented by open-circuit voltage Vth and series resistance Rth. Norton current is Vth/Rth. Retain dependent sources when determining resistance.",
        "example": "A 12 V divider has 2 Ω top and 4 Ω bottom: Vth=8 V; Rth=2∥4=4/3 Ω; attaching 4 Ω gives current 8/(4+4/3)=1.5 A.",
        "question": {
          "q": "Vth=10 V and Rth=2 Ω. Norton current?",
          "c": "5 A",
          "w": [
            "20 A",
            "0.2 A",
            "12 A"
          ],
          "explanation": "In=Vth/Rth."
        }
      },
      {
        "title": "Maximum power transfer",
        "explain": "For a resistive source and load, maximum load power occurs when RL=Rth. This criterion maximises delivered power, not efficiency. AC matching requires conjugate impedance.",
        "example": "Vth=12 V and Rth=3 Ω; matched current=12/6=2 A, load power=I²RL=12 W.",
        "question": {
          "q": "For Rth=6 Ω, which resistive load gives maximum power?",
          "c": "6 Ω",
          "w": [
            "0 Ω",
            "12 Ω",
            "Infinity"
          ],
          "explanation": "Set RL=Rth."
        }
      }
    ],
    "source": "https://studylib.net/doc/27460476/dokumen.tips-handbook-inner-11-lautech",
    "sourceLabel": "Historical LAUTECH engineering handbook (2014/2015); confirm current course registration",
    "currentSource": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "questions": [
      {
        "q": "A node connects to 10 V via 2 Ω and ground via 2 Ω. Node voltage?",
        "c": "5 V",
        "w": [
          "10 V",
          "0 V",
          "20 V"
        ],
        "explanation": "Equal resistance divider gives half the source voltage."
      },
      {
        "q": "Shared 5 Ω resistor with mesh currents 3 A and 1 A in opposite directions. Net current magnitude?",
        "c": "2 A",
        "w": [
          "4 A",
          "15 A",
          "0.4 A"
        ],
        "explanation": "Subtract the opposing mesh currents."
      },
      {
        "q": "Vth=10 V and Rth=2 Ω. Norton current?",
        "c": "5 A",
        "w": [
          "20 A",
          "0.2 A",
          "12 A"
        ],
        "explanation": "In=Vth/Rth."
      },
      {
        "q": "For Rth=6 Ω, which resistive load gives maximum power?",
        "c": "6 Ω",
        "w": [
          "0 Ω",
          "12 Ω",
          "Infinity"
        ],
        "explanation": "Set RL=Rth."
      }
    ],
    "note": "Choose a reference node, assign voltages to other nodes, and write KCL using branch current (Va−Vb)/R. Solve simultaneous equations. A voltage source between unknown nodes can require a supernode.\n\nFor planar circuits assign mesh currents, write KVL around each independent mesh and account for shared resistors using current differences. Solve the resulting simultaneous equations.\n\nA linear two-terminal network may be represented by open-circuit voltage Vth and series resistance Rth. Norton current is Vth/Rth. Retain dependent sources when determining resistance.\n\nFor a resistive source and load, maximum load power occurs when RL=Rth. This criterion maximises delivered power, not efficiency. AC matching requires conjugate impedance."
  },
  {
    "id": "lau-eee302",
    "code": "EEE 302",
    "title": "Digital Electronics",
    "department": "Electrical/Electronic Engineering",
    "level": 300,
    "semester": "Second semester",
    "lessons": [
      {
        "title": "Number systems",
        "explain": "Binary represents values using powers of two. Hexadecimal groups four binary digits per digit. Signed representations require attention to word length.",
        "example": "10110₂=16+4+2=22₁₀.",
        "question": {
          "q": "Convert 1101₂ to decimal.",
          "c": "13",
          "w": [
            "11",
            "15",
            "7"
          ],
          "explanation": "8+4+1=13."
        }
      },
      {
        "title": "Boolean logic",
        "explain": "AND is true when both inputs are true; OR is true when at least one input is true. NOT inverts. De Morgan's laws relate complements of AND and OR.",
        "example": "NOT(A AND B) = (NOT A) OR (NOT B). If A=1 and B=0, output=1.",
        "question": {
          "q": "For A=1 and B=1, NAND output?",
          "c": "0",
          "w": [
            "1",
            "2",
            "Undefined"
          ],
          "explanation": "NAND negates AND."
        }
      },
      {
        "title": "Sequential logic",
        "explain": "Combinational outputs depend on present inputs; sequential circuits also depend on stored state. A D flip-flop stores D at its active clock edge, subject to timing constraints.",
        "example": "A two-bit counter cycles 00, 01, 10, 11 and repeats.",
        "question": {
          "q": "How many distinct states does a 3-bit counter have?",
          "c": "8",
          "w": [
            "3",
            "6",
            "9"
          ],
          "explanation": "2³=8."
        }
      }
    ],
    "source": "https://studylib.net/doc/27460476/dokumen.tips-handbook-inner-11-lautech",
    "sourceLabel": "Historical LAUTECH engineering handbook (2014/2015); confirm current course registration",
    "currentSource": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "questions": [
      {
        "q": "Convert 1101₂ to decimal.",
        "c": "13",
        "w": [
          "11",
          "15",
          "7"
        ],
        "explanation": "8+4+1=13."
      },
      {
        "q": "For A=1 and B=1, NAND output?",
        "c": "0",
        "w": [
          "1",
          "2",
          "Undefined"
        ],
        "explanation": "NAND negates AND."
      },
      {
        "q": "How many distinct states does a 3-bit counter have?",
        "c": "8",
        "w": [
          "3",
          "6",
          "9"
        ],
        "explanation": "2³=8."
      }
    ],
    "note": "Binary represents values using powers of two. Hexadecimal groups four binary digits per digit. Signed representations require attention to word length.\n\nAND is true when both inputs are true; OR is true when at least one input is true. NOT inverts. De Morgan's laws relate complements of AND and OR.\n\nCombinational outputs depend on present inputs; sequential circuits also depend on stored state. A D flip-flop stores D at its active clock edge, subject to timing constraints."
  },
  {
    "id": "lau-eee407",
    "code": "EEE 407",
    "title": "Electrical Power Principles",
    "department": "Electrical/Electronic Engineering",
    "level": 400,
    "semester": "First semester",
    "lessons": [
      {
        "title": "Three-phase power",
        "explain": "For a balanced three-phase system, active power P=√3 VL IL cosφ, reactive power Q=√3 VL IL sinφ, apparent power S=√3 VL IL. Use line-to-line voltage with line current.",
        "example": "400 V, 10 A, power factor 0.8: P≈5.54 kW, S≈6.93 kVA.",
        "question": {
          "q": "400 V, 10 A, unity PF. Active power approximately?",
          "c": "6.93 kW",
          "w": [
            "4 kW",
            "12 kW",
            "0.693 kW"
          ],
          "explanation": "√3×400×10/1000≈6.93."
        }
      },
      {
        "title": "Transformers",
        "explain": "An ideal transformer relates voltage ratio to turns ratio; current ratio is inverse. Power is approximately conserved, while real transformers have losses.",
        "example": "Primary 1000 turns, secondary 100 turns, primary 230 V gives secondary 23 V ideally.",
        "question": {
          "q": "A 5:1 step-down transformer with 250 V input gives?",
          "c": "50 V",
          "w": [
            "1250 V",
            "5 V",
            "250 V"
          ],
          "explanation": "Divide by five."
        }
      },
      {
        "title": "Per-unit quantities",
        "explain": "Per-unit quantities divide actual values by chosen base values, simplifying multi-voltage power system calculations. All quantities being combined must use compatible bases.",
        "example": "On a 100 MVA base, 25 MVA is 0.25 pu. On a 10 kV base, 9.5 kV is 0.95 pu.",
        "question": {
          "q": "On a 50 MVA base, 10 MVA equals?",
          "c": "0.2 pu",
          "w": [
            "5 pu",
            "40 pu",
            "500 pu"
          ],
          "explanation": "10/50=0.2."
        }
      }
    ],
    "source": "https://studylib.net/doc/27460476/dokumen.tips-handbook-inner-11-lautech",
    "sourceLabel": "Historical LAUTECH engineering handbook (2014/2015); confirm current course registration",
    "currentSource": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "questions": [
      {
        "q": "400 V, 10 A, unity PF. Active power approximately?",
        "c": "6.93 kW",
        "w": [
          "4 kW",
          "12 kW",
          "0.693 kW"
        ],
        "explanation": "√3×400×10/1000≈6.93."
      },
      {
        "q": "A 5:1 step-down transformer with 250 V input gives?",
        "c": "50 V",
        "w": [
          "1250 V",
          "5 V",
          "250 V"
        ],
        "explanation": "Divide by five."
      },
      {
        "q": "On a 50 MVA base, 10 MVA equals?",
        "c": "0.2 pu",
        "w": [
          "5 pu",
          "40 pu",
          "500 pu"
        ],
        "explanation": "10/50=0.2."
      }
    ],
    "note": "For a balanced three-phase system, active power P=√3 VL IL cosφ, reactive power Q=√3 VL IL sinφ, apparent power S=√3 VL IL. Use line-to-line voltage with line current.\n\nAn ideal transformer relates voltage ratio to turns ratio; current ratio is inverse. Power is approximately conserved, while real transformers have losses.\n\nPer-unit quantities divide actual values by chosen base values, simplifying multi-voltage power system calculations. All quantities being combined must use compatible bases."
  },
  {
    "id": "lau-eee507",
    "code": "EEE 507",
    "title": "Electronic/Electrical Instrumentation",
    "department": "Electrical/Electronic Engineering",
    "level": 500,
    "semester": "First semester",
    "lessons": [
      {
        "title": "Measurement and error",
        "explain": "Accuracy concerns closeness to a reference; precision concerns repeatability. Calibration establishes the relationship between instrument indication and reference. Uncertainty describes reasonable dispersion.",
        "example": "A meter indicates 10.2 V against a 10.0 V reference. Error=+0.2 V or +2% of reference.",
        "question": {
          "q": "A meter reads 98 when reference is 100. Signed error?",
          "c": "−2",
          "w": [
            "+2",
            "98",
            "−98"
          ],
          "explanation": "Indication minus reference."
        }
      },
      {
        "title": "Sensors and transducers",
        "explain": "A transducer converts a physical quantity into a measurable signal. Sensitivity is output change per input change. Conditioning may amplify, filter or linearise a signal.",
        "example": "A pressure sensor gives 1 V at 0 kPa and 5 V at 100 kPa. Sensitivity=0.04 V/kPa. At 50 kPa output=3 V.",
        "question": {
          "q": "Sensor output changes 2 V for 100 °C. Sensitivity?",
          "c": "0.02 V/°C",
          "w": [
            "50 V/°C",
            "200 V/°C",
            "2 V/°C"
          ],
          "explanation": "Divide output change by input change."
        }
      },
      {
        "title": "Digital conversion",
        "explain": "An ideal n-bit ADC has 2ⁿ discrete codes. For a 0–Vref unipolar range, the usual ideal step is Vref/2ⁿ. Sampling and quantisation introduce constraints.",
        "example": "A 10-bit ADC over 0–5 V has ideal step 5/1024≈4.88 mV.",
        "question": {
          "q": "How many codes does an 8-bit ADC have?",
          "c": "256",
          "w": [
            "8",
            "64",
            "128"
          ],
          "explanation": "2⁸=256."
        }
      }
    ],
    "source": "https://studylib.net/doc/27460476/dokumen.tips-handbook-inner-11-lautech",
    "sourceLabel": "Historical LAUTECH engineering handbook (2014/2015); confirm current course registration",
    "currentSource": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "questions": [
      {
        "q": "A meter reads 98 when reference is 100. Signed error?",
        "c": "−2",
        "w": [
          "+2",
          "98",
          "−98"
        ],
        "explanation": "Indication minus reference."
      },
      {
        "q": "Sensor output changes 2 V for 100 °C. Sensitivity?",
        "c": "0.02 V/°C",
        "w": [
          "50 V/°C",
          "200 V/°C",
          "2 V/°C"
        ],
        "explanation": "Divide output change by input change."
      },
      {
        "q": "How many codes does an 8-bit ADC have?",
        "c": "256",
        "w": [
          "8",
          "64",
          "128"
        ],
        "explanation": "2⁸=256."
      }
    ],
    "note": "Accuracy concerns closeness to a reference; precision concerns repeatability. Calibration establishes the relationship between instrument indication and reference. Uncertainty describes reasonable dispersion.\n\nA transducer converts a physical quantity into a measurable signal. Sensitivity is output change per input change. Conditioning may amplify, filter or linearise a signal.\n\nAn ideal n-bit ADC has 2ⁿ discrete codes. For a 0–Vref unipolar range, the usual ideal step is Vref/2ⁿ. Sampling and quantisation introduce constraints."
  },
  {
    "id": "lau-cve301",
    "code": "CVE 301",
    "title": "Engineering Geology",
    "department": "Civil Engineering",
    "level": 300,
    "semester": "First semester",
    "lessons": [
      {
        "title": "Rocks and minerals",
        "explain": "Igneous rocks form by solidification of melt, sedimentary rocks by deposition or precipitation, metamorphic rocks by transformation under changed temperature and pressure. Rock mass behaviour also depends on joints and weathering.",
        "example": "Granite is an igneous rock; limestone is commonly sedimentary; marble is metamorphic. Their suitability depends on measured properties and site conditions.",
        "question": {
          "q": "Which rock forms from solidified magma?",
          "c": "Igneous",
          "w": [
            "Sedimentary",
            "Metamorphic",
            "Organic soil"
          ],
          "explanation": "Igneous rocks originate from magma or lava."
        }
      },
      {
        "title": "Geological site investigation",
        "explain": "Desk studies, reconnaissance, boreholes, sampling and laboratory tests reduce uncertainty. Investigations must address project loads, groundwater, geology and variability; one sample cannot represent an entire site.",
        "example": "A proposed structure on variable fill needs an investigation plan developed by a qualified geotechnical professional rather than an assumed allowable bearing pressure.",
        "question": {
          "q": "What should precede a site-specific foundation recommendation?",
          "c": "Appropriate site investigation",
          "w": [
            "Guessing from nearby buildings",
            "Choosing the cheapest footing",
            "Ignoring groundwater"
          ],
          "explanation": "Foundation decisions depend on site-specific evidence."
        }
      },
      {
        "title": "Groundwater and rock discontinuities",
        "explain": "Water pressure and discontinuity orientation can influence effective stress and stability. Effective stress in saturated soil is total stress minus pore-water pressure. Actual slopes require qualified analysis.",
        "example": "If total vertical stress is 150 kPa and pore pressure 50 kPa, effective vertical stress=100 kPa.",
        "question": {
          "q": "Total stress 200 kPa, pore pressure 80 kPa. Effective stress?",
          "c": "120 kPa",
          "w": [
            "280 kPa",
            "80 kPa",
            "200 kPa"
          ],
          "explanation": "σ′=σ−u."
        }
      }
    ],
    "source": "https://studylib.net/doc/27460476/dokumen.tips-handbook-inner-11-lautech",
    "sourceLabel": "Historical LAUTECH engineering handbook (2014/2015); confirm current course registration",
    "currentSource": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "questions": [
      {
        "q": "Which rock forms from solidified magma?",
        "c": "Igneous",
        "w": [
          "Sedimentary",
          "Metamorphic",
          "Organic soil"
        ],
        "explanation": "Igneous rocks originate from magma or lava."
      },
      {
        "q": "What should precede a site-specific foundation recommendation?",
        "c": "Appropriate site investigation",
        "w": [
          "Guessing from nearby buildings",
          "Choosing the cheapest footing",
          "Ignoring groundwater"
        ],
        "explanation": "Foundation decisions depend on site-specific evidence."
      },
      {
        "q": "Total stress 200 kPa, pore pressure 80 kPa. Effective stress?",
        "c": "120 kPa",
        "w": [
          "280 kPa",
          "80 kPa",
          "200 kPa"
        ],
        "explanation": "σ′=σ−u."
      }
    ],
    "note": "Igneous rocks form by solidification of melt, sedimentary rocks by deposition or precipitation, metamorphic rocks by transformation under changed temperature and pressure. Rock mass behaviour also depends on joints and weathering.\n\nDesk studies, reconnaissance, boreholes, sampling and laboratory tests reduce uncertainty. Investigations must address project loads, groundwater, geology and variability; one sample cannot represent an entire site.\n\nWater pressure and discontinuity orientation can influence effective stress and stability. Effective stress in saturated soil is total stress minus pore-water pressure. Actual slopes require qualified analysis."
  },
  {
    "id": "lau-cve501",
    "code": "CVE 501",
    "title": "Hydraulics and Hydrology II",
    "department": "Civil Engineering",
    "level": 500,
    "semester": "First semester",
    "lessons": [
      {
        "title": "Continuity and pipe flow",
        "explain": "For steady incompressible flow, Q=Av. At a junction the algebraic sum of flows is zero. Pipe-network solutions must satisfy continuity and energy balance.",
        "example": "Pipe area 0.02 m² with flow 0.04 m³/s gives v=2 m/s.",
        "question": {
          "q": "Q=0.03 m³/s and A=0.01 m². Velocity?",
          "c": "3 m/s",
          "w": [
            "0.0003 m/s",
            "0.33 m/s",
            "30 m/s"
          ],
          "explanation": "v=Q/A."
        }
      },
      {
        "title": "Energy and head loss",
        "explain": "Bernoulli's equation relates elevation, pressure head and velocity head in ideal flow. Real piping adds losses, commonly modelled by Darcy–Weisbach hf=f(L/D)v²/(2g).",
        "example": "For f=0.02, L=50 m, D=0.1 m, v=2 m/s, hf≈2.04 m using g=9.81 m/s².",
        "question": {
          "q": "If velocity doubles and f is constant, friction head loss changes by?",
          "c": "Fourfold",
          "w": [
            "Twofold",
            "Half",
            "Unchanged"
          ],
          "explanation": "Loss varies with velocity squared."
        }
      },
      {
        "title": "Catchment runoff",
        "explain": "Hydrology concerns rainfall, infiltration, evaporation, storage and runoff. The rational method estimates peak flow in appropriate small catchments using Q=CiA with consistent units.",
        "example": "C=0.5, i=0.00002 m/s, A=10,000 m²: Q=0.1 m³/s. Real drainage design requires local rainfall data and professional checks.",
        "question": {
          "q": "For the simplified method, doubling area at fixed C and i does what?",
          "c": "Doubles peak flow",
          "w": [
            "Halves it",
            "Quadruples it",
            "No effect"
          ],
          "explanation": "Q is proportional to A."
        }
      }
    ],
    "source": "https://studylib.net/doc/27460476/dokumen.tips-handbook-inner-11-lautech",
    "sourceLabel": "Historical LAUTECH engineering handbook (2014/2015); confirm current course registration",
    "currentSource": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "questions": [
      {
        "q": "Q=0.03 m³/s and A=0.01 m². Velocity?",
        "c": "3 m/s",
        "w": [
          "0.0003 m/s",
          "0.33 m/s",
          "30 m/s"
        ],
        "explanation": "v=Q/A."
      },
      {
        "q": "If velocity doubles and f is constant, friction head loss changes by?",
        "c": "Fourfold",
        "w": [
          "Twofold",
          "Half",
          "Unchanged"
        ],
        "explanation": "Loss varies with velocity squared."
      },
      {
        "q": "For the simplified method, doubling area at fixed C and i does what?",
        "c": "Doubles peak flow",
        "w": [
          "Halves it",
          "Quadruples it",
          "No effect"
        ],
        "explanation": "Q is proportional to A."
      }
    ],
    "note": "For steady incompressible flow, Q=Av. At a junction the algebraic sum of flows is zero. Pipe-network solutions must satisfy continuity and energy balance.\n\nBernoulli's equation relates elevation, pressure head and velocity head in ideal flow. Real piping adds losses, commonly modelled by Darcy–Weisbach hf=f(L/D)v²/(2g).\n\nHydrology concerns rainfall, infiltration, evaporation, storage and runoff. The rational method estimates peak flow in appropriate small catchments using Q=CiA with consistent units."
  }
];

// Timetable references: official published codes, not verified full course outlines.
schoolCourses.push(...[
  {
    "id": "timetable-lau-acc-101",
    "code": "LAU-ACC 101",
    "title": "Course title pending handbook confirmation",
    "department": "Accounting",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lau-acc-103",
    "code": "LAU-ACC 103",
    "title": "Course title pending handbook confirmation",
    "department": "Accounting",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lau-acc-105",
    "code": "LAU-ACC 105",
    "title": "Course title pending handbook confirmation",
    "department": "Accounting",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lau-mkt-101",
    "code": "LAU-MKT 101",
    "title": "Course title pending handbook confirmation",
    "department": "Marketing",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mkt-111",
    "code": "MKT 111",
    "title": "Course title pending handbook confirmation",
    "department": "Marketing",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mkt-121",
    "code": "MKT 121",
    "title": "Course title pending handbook confirmation",
    "department": "Marketing",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lau-mkt-201",
    "code": "LAU-MKT 201",
    "title": "Course title pending handbook confirmation",
    "department": "Marketing",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mkt-203",
    "code": "MKT 203",
    "title": "Course title pending handbook confirmation",
    "department": "Marketing",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mkt-211",
    "code": "MKT 211",
    "title": "Course title pending handbook confirmation",
    "department": "Marketing",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mkt-213",
    "code": "MKT 213",
    "title": "Course title pending handbook confirmation",
    "department": "Marketing",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mkt-221",
    "code": "MKT 221",
    "title": "Course title pending handbook confirmation",
    "department": "Marketing",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lau-mkt-233",
    "code": "LAU-MKT 233",
    "title": "Course title pending handbook confirmation",
    "department": "Marketing",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-csc-101",
    "code": "CSC 101",
    "title": "Course title pending handbook confirmation",
    "department": "Computer Science",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-csc-211",
    "code": "CSC 211",
    "title": "Course title pending handbook confirmation",
    "department": "Computer Science",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-cos-101",
    "code": "COS 101",
    "title": "Course title pending handbook confirmation",
    "department": "Computer Science",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-cos-201",
    "code": "COS 201",
    "title": "Course title pending handbook confirmation",
    "department": "Computer Science",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-cyb-101",
    "code": "CYB 101",
    "title": "Course title pending handbook confirmation",
    "department": "Cyber Security",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-cyb-103",
    "code": "CYB 103",
    "title": "Course title pending handbook confirmation",
    "department": "Cyber Security",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-cyb-201",
    "code": "CYB 201",
    "title": "Course title pending handbook confirmation",
    "department": "Cyber Security",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-arc-101",
    "code": "ARC 101",
    "title": "Course title pending handbook confirmation",
    "department": "Architecture",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-arc-203",
    "code": "ARC 203",
    "title": "Course title pending handbook confirmation",
    "department": "Architecture",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-arc-211",
    "code": "ARC 211",
    "title": "Course title pending handbook confirmation",
    "department": "Architecture",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-urp-203",
    "code": "URP 203",
    "title": "Course title pending handbook confirmation",
    "department": "Urban and Regional Planning",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-urp-205",
    "code": "URP 205",
    "title": "Course title pending handbook confirmation",
    "department": "Urban and Regional Planning",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-urp-211",
    "code": "URP 211",
    "title": "Course title pending handbook confirmation",
    "department": "Urban and Regional Planning",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-nsg-201",
    "code": "NSG 201",
    "title": "Course title pending handbook confirmation",
    "department": "Nursing",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-nsg-205",
    "code": "NSG 205",
    "title": "Course title pending handbook confirmation",
    "department": "Nursing",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-nsg-207",
    "code": "NSG 207",
    "title": "Course title pending handbook confirmation",
    "department": "Nursing",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-bch-201",
    "code": "BCH 201",
    "title": "Course title pending handbook confirmation",
    "department": "Biochemistry",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-bch-203",
    "code": "BCH 203",
    "title": "Course title pending handbook confirmation",
    "department": "Biochemistry",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eco-107",
    "code": "ECO 107",
    "title": "Course title pending handbook confirmation",
    "department": "Economics",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eco-201",
    "code": "ECO 201",
    "title": "Course title pending handbook confirmation",
    "department": "Economics",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eco-215",
    "code": "ECO 215",
    "title": "Course title pending handbook confirmation",
    "department": "Economics",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-pol-207",
    "code": "POL 207",
    "title": "Course title pending handbook confirmation",
    "department": "Political Science",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-soc-107",
    "code": "SOC 107",
    "title": "Course title pending handbook confirmation",
    "department": "Sociology",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-soc-111",
    "code": "SOC 111",
    "title": "Course title pending handbook confirmation",
    "department": "Sociology",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-soc-211",
    "code": "SOC 211",
    "title": "Course title pending handbook confirmation",
    "department": "Sociology",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lau-mcm-111",
    "code": "LAU-MCM 111",
    "title": "Course title pending handbook confirmation",
    "department": "Mass Communication",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mcm-219",
    "code": "MCM 219",
    "title": "Course title pending handbook confirmation",
    "department": "Mass Communication",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lau-lis-103",
    "code": "LAU-LIS 103",
    "title": "Course title pending handbook confirmation",
    "department": "Library and Information Science",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lis-107",
    "code": "LIS 107",
    "title": "Course title pending handbook confirmation",
    "department": "Library and Information Science",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lis-109",
    "code": "LIS 109",
    "title": "Course title pending handbook confirmation",
    "department": "Library and Information Science",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lis-111",
    "code": "LIS 111",
    "title": "Course title pending handbook confirmation",
    "department": "Library and Information Science",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lis-115",
    "code": "LIS 115",
    "title": "Course title pending handbook confirmation",
    "department": "Library and Information Science",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lis-121",
    "code": "LIS 121",
    "title": "Course title pending handbook confirmation",
    "department": "Library and Information Science",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lis-125",
    "code": "LIS 125",
    "title": "Course title pending handbook confirmation",
    "department": "Library and Information Science",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-htm-101",
    "code": "HTM 101",
    "title": "Course title pending handbook confirmation",
    "department": "Hospitality and Tourism Management",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-htm-105",
    "code": "HTM 105",
    "title": "Course title pending handbook confirmation",
    "department": "Hospitality and Tourism Management",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lau-htm-121",
    "code": "LAU-HTM 121",
    "title": "Course title pending handbook confirmation",
    "department": "Hospitality and Tourism Management",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lau-htm-123",
    "code": "LAU-HTM 123",
    "title": "Course title pending handbook confirmation",
    "department": "Hospitality and Tourism Management",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-101",
    "code": "TPM 101",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-103",
    "code": "TPM 103",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-105",
    "code": "TPM 105",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-107",
    "code": "TPM 107",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-109",
    "code": "TPM 109",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-113",
    "code": "TPM 113",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-201",
    "code": "TPM 201",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-205",
    "code": "TPM 205",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-207",
    "code": "TPM 207",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-209",
    "code": "TPM 209",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-211",
    "code": "TPM 211",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-213",
    "code": "TPM 213",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-215",
    "code": "TPM 215",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-217",
    "code": "TPM 217",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-tpm-219",
    "code": "TPM 219",
    "title": "Course title pending handbook confirmation",
    "department": "Transport Management",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-bud-101",
    "code": "BUD 101",
    "title": "Course title pending handbook confirmation",
    "department": "Building",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-bud-221",
    "code": "BUD 221",
    "title": "Course title pending handbook confirmation",
    "department": "Building",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-bud-251",
    "code": "BUD 251",
    "title": "Course title pending handbook confirmation",
    "department": "Building",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-chm-203",
    "code": "CHM 203",
    "title": "Course title pending handbook confirmation",
    "department": "Pure and Applied Chemistry",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-chm-211",
    "code": "CHM 211",
    "title": "Course title pending handbook confirmation",
    "department": "Pure and Applied Chemistry",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-chm-213",
    "code": "CHM 213",
    "title": "Course title pending handbook confirmation",
    "department": "Pure and Applied Chemistry",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-bio-201",
    "code": "BIO 201",
    "title": "Course title pending handbook confirmation",
    "department": "Pure and Applied Biology",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-bio-203",
    "code": "BIO 203",
    "title": "Course title pending handbook confirmation",
    "department": "Pure and Applied Biology",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-bio-205",
    "code": "BIO 205",
    "title": "Course title pending handbook confirmation",
    "department": "Pure and Applied Biology",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-sta-111",
    "code": "STA 111",
    "title": "Course title pending handbook confirmation",
    "department": "Statistics",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-sta-121",
    "code": "STA 121",
    "title": "Course title pending handbook confirmation",
    "department": "Statistics",
    "level": 100,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-sta-201",
    "code": "STA 201",
    "title": "Course title pending handbook confirmation",
    "department": "Statistics",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-sta-207",
    "code": "STA 207",
    "title": "Course title pending handbook confirmation",
    "department": "Statistics",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lautech-aer201",
    "code": "LAUTECH-AER201",
    "title": "Course title pending handbook confirmation",
    "department": "Agricultural Extension and Rural Development",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lautech-aph201",
    "code": "LAUTECH-APH201",
    "title": "Course title pending handbook confirmation",
    "department": "Animal Production and Health",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lautech-anb201",
    "code": "LAUTECH-ANB201",
    "title": "Course title pending handbook confirmation",
    "department": "Animal Nutrition and Biotechnology",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-lautech-cep201",
    "code": "LAUTECH-CEP201",
    "title": "Course title pending handbook confirmation",
    "department": "Crop and Environmental Protection",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-faq-215",
    "code": "FAQ 215",
    "title": "Course title pending handbook confirmation",
    "department": "Fisheries and Aquaculture",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-wem-219",
    "code": "WEM 219",
    "title": "Course title pending handbook confirmation",
    "department": "Wildlife and Ecotourism Management",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-frm-203",
    "code": "FRM 203",
    "title": "Course title pending handbook confirmation",
    "department": "Forest Resources Management",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/final-20252026-cbt-mid-semester-test-timetable-100-and-200-level-students",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-303",
    "code": "MEE 303",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-361",
    "code": "MEE 361",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-391",
    "code": "MEE 391",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-423",
    "code": "MEE 423",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-431",
    "code": "MEE 431",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-461",
    "code": "MEE 461",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-471",
    "code": "MEE 471",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-481",
    "code": "MEE 481",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-521",
    "code": "MEE 521",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-541",
    "code": "MEE 541",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-551",
    "code": "MEE 551",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-mee-583",
    "code": "MEE 583",
    "title": "Course title pending handbook confirmation",
    "department": "Mechanical Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-che-403",
    "code": "CHE 403",
    "title": "Course title pending handbook confirmation",
    "department": "Chemical Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-che-409",
    "code": "CHE 409",
    "title": "Course title pending handbook confirmation",
    "department": "Chemical Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-che-413",
    "code": "CHE 413",
    "title": "Course title pending handbook confirmation",
    "department": "Chemical Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-che-503",
    "code": "CHE 503",
    "title": "Course title pending handbook confirmation",
    "department": "Chemical Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-che-505",
    "code": "CHE 505",
    "title": "Course title pending handbook confirmation",
    "department": "Chemical Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-che-511",
    "code": "CHE 511",
    "title": "Course title pending handbook confirmation",
    "department": "Chemical Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-cpe-405p",
    "code": "CPE 405P",
    "title": "Course title pending handbook confirmation",
    "department": "Computer Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-cpe-501",
    "code": "CPE 501",
    "title": "Course title pending handbook confirmation",
    "department": "Computer Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-cve-411",
    "code": "CVE 411",
    "title": "Course title pending handbook confirmation",
    "department": "Civil Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-cve-413",
    "code": "CVE 413",
    "title": "Course title pending handbook confirmation",
    "department": "Civil Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-cve-503",
    "code": "CVE 503",
    "title": "Course title pending handbook confirmation",
    "department": "Civil Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-cve-509",
    "code": "CVE 509",
    "title": "Course title pending handbook confirmation",
    "department": "Civil Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eee-203",
    "code": "EEE 203",
    "title": "Course title pending handbook confirmation",
    "department": "Electrical/Electronic Engineering",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eee-305",
    "code": "EEE 305",
    "title": "Course title pending handbook confirmation",
    "department": "Electrical/Electronic Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eee-307",
    "code": "EEE 307",
    "title": "Course title pending handbook confirmation",
    "department": "Electrical/Electronic Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eee-311",
    "code": "EEE 311",
    "title": "Course title pending handbook confirmation",
    "department": "Electrical/Electronic Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eee-321",
    "code": "EEE 321",
    "title": "Course title pending handbook confirmation",
    "department": "Electrical/Electronic Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eee-403",
    "code": "EEE 403",
    "title": "Course title pending handbook confirmation",
    "department": "Electrical/Electronic Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eee-405",
    "code": "EEE 405",
    "title": "Course title pending handbook confirmation",
    "department": "Electrical/Electronic Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eee-413",
    "code": "EEE 413",
    "title": "Course title pending handbook confirmation",
    "department": "Electrical/Electronic Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eee-415",
    "code": "EEE 415",
    "title": "Course title pending handbook confirmation",
    "department": "Electrical/Electronic Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eee-509",
    "code": "EEE 509",
    "title": "Course title pending handbook confirmation",
    "department": "Electrical/Electronic Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-eee-532",
    "code": "EEE 532",
    "title": "Course title pending handbook confirmation",
    "department": "Electrical/Electronic Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-201",
    "code": "FDE 201",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 200,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-301",
    "code": "FDE 301",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-303",
    "code": "FDE 303",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-305",
    "code": "FDE 305",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-307",
    "code": "FDE 307",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-309",
    "code": "FDE 309",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 300,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-401",
    "code": "FDE 401",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-403p",
    "code": "FDE 403P",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-411",
    "code": "FDE 411",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-417",
    "code": "FDE 417",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 400,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-503p",
    "code": "FDE 503P",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-507",
    "code": "FDE 507",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  },
  {
    "id": "timetable-fde-517",
    "code": "FDE 517",
    "title": "Course title pending handbook confirmation",
    "department": "Food Engineering",
    "level": 500,
    "semester": "First semester",
    "source": "https://flash.lautech.edu.ng/20252026-harmattan-semester-final-lecture-time-table-100-500-levels",
    "sourceLabel": "Official LAUTECH 2025/2026 Harmattan timetable — code verified; department grouping is by subject prefix, not confirmed registration requirements",
    "note": "This exact course code appears in the published LAUTECH timetable. Its title, detailed syllabus and past papers have not been independently confirmed. Check your course registration and the linked timetable. No lesson or examination questions have been invented for this code.",
    "questions": [],
    "lessons": [],
    "codeOnly": true
  }
]);
