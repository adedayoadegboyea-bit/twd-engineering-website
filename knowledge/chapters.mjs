/* TW&D educational handbook: curated, original instructional content. */
export const chapters = [
  {
    "id": "setting-out",
    "title": "Setting out and site preparation",
    "pages": [
      [
        "From drawings to the ground",
        "grid",
        [
          [
            "Read before measuring",
            "Use the latest approved site, architectural and structural drawings. Identify grid intersections, boundary offsets, datum, finished-floor levels and the survey coordinate system. Resolve drawing conflicts before pegging."
          ],
          [
            "Establish control",
            "A surveyor confirms legal boundaries and sets durable horizontal control points and a benchmark outside the excavation zone. Record coordinates, reduced levels, instrument setup and reference ties. Protect the points from vehicles and earthworks."
          ],
          [
            "Transfer the layout",
            "Set primary axes using total station, tape and right-angle checks as appropriate. Put offset profiles or batter boards beyond the trench; transfer grid lines with strings or a laser and mark wall/column centrelines, edges and excavation limits separately."
          ]
        ],
        [
          "Check the approved revision and legal setbacks.",
          "Compare measured side lengths, diagonals and grid coordinates.",
          "Obtain survey/set-out approval before excavation."
        ]
      ],
      [
        "Right angles, levels and tolerances",
        "triangle",
        [
          [
            "A worked geometry example",
            "A rectangle 6 m by 8 m has theoretical diagonal sqrt(6 squared + 8 squared) = 10 m. Matching both diagonals is useful only when the sides and intended grid positions are also correct. This is a geometry exercise, not a layout approval."
          ],
          [
            "Level transfer",
            "If a benchmark RL is 100.000 m and backsight is 1.425 m, height of instrument is 101.425 m. A foresight of 2.115 m gives RL 99.310 m. The same principle transfers founding, DPC and slab levels."
          ],
          [
            "Control accuracy",
            "Avoid stretching tape over slopes without correction. Check instrument calibration, plumb points, temperature effects and repeat readings. Record as-set coordinates, levels and deviations against the project tolerance."
          ]
        ],
        [
          "Use independent check measurements.",
          "Do not measure from an unverified fence.",
          "Recheck after excavation and before starter bars."
        ]
      ],
      [
        "Site clearance and excavation",
        "excavation",
        [
          [
            "Prepare the site",
            "Survey existing utilities and nearby foundations; arrange permits, access, drainage and temporary works. Strip organic topsoil separately from approved structural fill. Document existing defects of adjacent property."
          ],
          [
            "Excavate to the design",
            "Mark excavation edges, not just wall axes. Choose plant, excavation sequence, safe side slopes or engineered support based on soil, depth, groundwater and adjacent loads. Provide safe access, barriers and spoil setbacks determined by the site safety plan."
          ],
          [
            "Formation inspection",
            "Keep the bearing surface undisturbed and free from standing water. Soft pockets, uncontrolled fill, unexpected rock or seepage require geotechnical review. Do not cover the formation before inspection."
          ]
        ],
        [
          "Locate underground services before digging.",
          "Keep people out of unsupported excavations.",
          "Stop for unexpected ground conditions or movement."
        ]
      ]
    ]
  },
  {
    "id": "foundation",
    "title": "Foundation types and selection",
    "pages": [
      [
        "How a foundation works",
        "load",
        [
          [
            "Load path",
            "Roof and floor actions travel through slabs, beams, walls and columns into foundations, then into soil or rock. Foundation design must address gravity, wind, uplift, overturning, sliding, earthquake where relevant, and construction actions."
          ],
          [
            "Two governing checks",
            "Bearing failure and unacceptable total or differential settlement are separate risks. A soil can have adequate strength yet settle excessively. Assess seasonal water changes, expansive or collapsible soils, slope stability, adjacent foundations and aggressiveness."
          ],
          [
            "Decision sequence",
            "Commission a site-specific ground investigation, determine structural actions and serviceability limits, compare options, assess construction constraints and whole-life cost, then obtain engineered drawings and inspection criteria."
          ]
        ],
        [
          "No foundation is chosen from storey count alone.",
          "Do not assume a bearing pressure from appearance.",
          "Use the geotechnical report and structural design together."
        ]
      ],
      [
        "Ground investigation and interpretation",
        "soil",
        [
          [
            "What the investigation should establish",
            "A qualified geotechnical professional plans boreholes, trial pits and/or in-situ tests suitable for the site. Establish soil layering, thickness of fill, groundwater, strength, compressibility and chemical exposure; sample and test where needed."
          ],
          [
            "Read the report",
            "Check the recommended founding strata, allowable or design resistance basis, settlement predictions, groundwater assumptions and any excavation/dewatering restrictions. Clarify whether reported pressure is net or gross and which load combination applies."
          ],
          [
            "Red flags",
            "Peat, organic soil, variable uncontrolled fill, soft clay, expansive clay, loose saturated sand, mining voids and slopes may require ground improvement, deeper foundations, special drainage or a redesigned structure. A report from the next plot is not a substitute."
          ]
        ],
        [
          "Confirm investigation covers the footprint.",
          "Verify actual ground against the log at excavation.",
          "Escalate changed conditions before pouring."
        ]
      ],
      [
        "Strip and trench-fill foundations",
        "strip",
        [
          [
            "When considered",
            "Continuous strip footings spread loads from bearing walls on suitable shallow ground. A wider, reinforced strip may be appropriate where loads or ground variability demand bending resistance. Trench fill uses a deeper concrete section and less below-ground masonry, where appropriate."
          ],
          [
            "How they are built",
            "Set out wall lines, excavate to inspected formation, place blinding if specified, provide formwork or stable trench sides, fix designed reinforcement if required, cast and cure. Build foundation walls or stem walls and coordinate damp protection."
          ],
          [
            "What can go wrong",
            "Offset walls, variable depth, poor formation, trench collapse, groundwater, honeycombing and incorrect cover compromise performance. Stepped strips on slopes require designed step details; never improvise a step or reinforcement discontinuity."
          ]
        ],
        [
          "Confirm wall load and founding level.",
          "Check width, steps, centrelines and cover.",
          "Record concrete quality and hold-point inspection."
        ]
      ],
      [
        "Isolated pad foundations",
        "pad",
        [
          [
            "When considered",
            "A pad supports one column or concentrated reaction where competent shallow ground and settlement compatibility permit separate footings. Square, rectangular or sloped geometry depends on forces, soil pressure, punching shear, bending and construction constraints."
          ],
          [
            "Typical reinforcement concept",
            "A bottom mesh commonly resists tension from upward soil pressure under a downward column reaction; top steel, local reinforcement or different arrangements may be needed for other actions. Column starters must be designed for anchorage and continuity."
          ],
          [
            "Illustrative sizing only",
            "For a hypothetical concentric service reaction of 300 kN and compatible gross allowable pressure of 150 kPa, a first trial area is 2.0 square metres before footing weight, soil cover and other effects. It is not a final size; design checks may require major changes."
          ]
        ],
        [
          "Check eccentricity and boundary constraints.",
          "Check flexure, one-way shear and punching.",
          "Confirm starter bar and cover inspection."
        ]
      ],
      [
        "Combined and strap foundations",
        "combined",
        [
          [
            "When considered",
            "Two columns close together or near a boundary may make individual pads overlap or create eccentric bearing. A combined footing supports both reactions on one footprint. A strap footing uses a designed beam between pads to manage eccentricity."
          ],
          [
            "Mechanics",
            "For the appropriate load combination, the resultant of column and foundation actions should be assessed relative to the foundation area. Unequal reactions may lead to rectangular or trapezoidal forms. A strap beam is designed for its force transfer, not assumed to act as a simple ground beam."
          ],
          [
            "Construction",
            "Survey column coordinates and boundary offsets; check the full excavation and reinforcement cage against the design. Sequence placements and construction joints as specified. Do not assume contact under a strap beam unless the design allows it."
          ]
        ],
        [
          "Resolve property boundary constraints legally.",
          "Verify reactions and eccentric bearing.",
          "Inspect continuity and bar anchorage."
        ]
      ],
      [
        "Raft and stiffened slab foundations",
        "raft",
        [
          [
            "When considered",
            "A raft distributes multiple column or wall loads across much of the building footprint. It may suit overlapping pads or the need to manage differential settlement, but is not a universal solution for weak ground."
          ],
          [
            "Design considerations",
            "The engineer evaluates soil-structure interaction, differential movement, overall settlement, bending in both directions, punching, shear, edge conditions, uplift and waterproofing. Some rafts use ribs, thickened regions or piles."
          ],
          [
            "Construction sequence",
            "Prepare and inspect the formation; install any specified sub-base, blinding and membranes. Fix coordinated bottom and top steel on stable supports, sleeves and waterstops. Plan the pour, vibration, heat and shrinkage controls, curing and inspection."
          ]
        ],
        [
          "Verify design model and soil assumptions.",
          "Check both mats, chairs and penetrations.",
          "Control groundwater and concrete pour sequence."
        ]
      ],
      [
        "Deep foundations: piles and piers",
        "pile",
        [
          [
            "When considered",
            "Piles or drilled shafts may transfer load through weak or unsuitable near-surface layers to stronger strata by shaft resistance, base resistance or both. They can also be used for uplift, lateral resistance or settlement control."
          ],
          [
            "Types and constraints",
            "Driven precast concrete or steel piles, bored cast-in-place piles, CFA piles and micropiles have different noise, vibration, access, spoil, groundwater and quality-control implications. Selection requires specialist design and equipment."
          ],
          [
            "Execution and verification",
            "Set out pile centres; record installation parameters and depths; manage bore stability and concrete placement where applicable. Use specified integrity and load testing. Design the pile cap, connections and group behaviour separately."
          ]
        ],
        [
          "Do not select pile length by guesswork.",
          "Review effects on neighbouring structures.",
          "Accept piles only against specified test criteria."
        ]
      ],
      [
        "Foundation selection workshop",
        "decision",
        [
          [
            "Compare alternatives",
            "Competent uniform shallow soil plus moderate wall loads may justify a strip option. Separate concentrated column loads may favour pads. Overlap or eccentricity may lead to combined/strap solutions. Rafts may reduce differential settlement; poor deep strata or uplift may justify specialist deep foundations."
          ],
          [
            "Make a decision record",
            "For each candidate compare bearing and settlement, lateral and uplift resistance, excavation risk, water control, accessibility, programme, material quantities, maintenance, neighbours and approval requirements. Record reasons for rejection as well as selection."
          ],
          [
            "Example scenarios",
            "A building on uncontrolled fill needs investigation, not an automatic raft. A boundary column might require a combined solution. A wet site needs a groundwater and temporary works plan; groundwater alone does not dictate pile foundations."
          ]
        ],
        [
          "Select only after engineering review.",
          "Confirm safe temporary works and drainage.",
          "Keep a signed foundation decision record."
        ]
      ]
    ]
  },
  {
    "id": "reinforcement",
    "title": "Foundation and structural reinforcement",
    "pages": [
      [
        "Steel types, grades and schedules",
        "bars",
        [
          [
            "Choose specified material",
            "Use certified reinforcing bars with the grade, ductility, diameter, surface profile and standard specified by the structural engineer. Ribbed high-yield bars are common in reinforced concrete; plain bars, welded fabric, stainless or coated steel may be specified for particular applications."
          ],
          [
            "Common nominal sizes",
            "Examples commonly encountered include 8, 10, 12, 16, 20, 25 and 32 mm. Availability and certification vary. The nominal diameter alone does not establish grade, strength or suitability. Never substitute smaller bars or different grade on the basis of visual similarity."
          ],
          [
            "Read the bar bending schedule",
            "Match bar marks, diameter, shape, quantity, cut length and location to the approved drawings. Check certificates and labels on delivery. Store off the ground and separate grades; reject damaged or contaminated steel per specification."
          ]
        ],
        [
          "Check mill certificates and traceability.",
          "Confirm bends, hooks and shape codes.",
          "Obtain written approval for any substitution."
        ]
      ],
      [
        "Pads, strips and ground beams",
        "rebar",
        [
          [
            "Steel follows tension",
            "Concrete is relatively weak in tension. Reinforcement is positioned to resist calculated tension, control cracking and transfer forces. Pad and strip bottom bars, local top bars, longitudinal ground-beam bars and links perform different functions; their locations depend on the actual load case."
          ],
          [
            "Anchorage and shear",
            "Effective depth, bar spacing, development length, lap location, punching and shear reinforcement all influence performance. The engineer specifies reinforcement around columns, edges, steps, beam intersections and openings. Do not copy a typical detail from another job."
          ],
          [
            "Fixing sequence",
            "Set spacers and support the cage; tie bars securely enough to resist construction movement. Check starters against grid and plumb. Use designated cover blocks of suitable quality and maintain clear access for concrete placement and compaction."
          ]
        ],
        [
          "Measure actual cover, not nominal estimates.",
          "Inspect lap and anchorage zones.",
          "Do not bend, weld or cut steel without approval."
        ]
      ],
      [
        "Raft mats, pile cages and caps",
        "cage",
        [
          [
            "Raft reinforcement",
            "Top and bottom mats may be required in both directions, with local strengthening at walls, columns and edges. Chairs must be designed or selected to support loads and maintain separation. Coordinate penetrations early."
          ],
          [
            "Pile cages",
            "Longitudinal bars, transverse ties or spirals and centralisers maintain cage shape and cover. Lifting, lowering, splicing and concreting methods must follow the specialist design and method statement."
          ],
          [
            "Pile caps",
            "Pile caps transfer reactions between columns and piles, often through strut-and-tie behaviour or other design models. Main reinforcement, anchorage and connection details depend on pile geometry, load paths and cap depth."
          ]
        ],
        [
          "Check cage lifting and stability.",
          "Verify pile head preparation and connection.",
          "Inspect all steel before concrete placement."
        ]
      ],
      [
        "Cover, durability and inspection",
        "cover",
        [
          [
            "Concrete cover",
            "Cover protects steel against corrosion, fire and exposure and permits bond. The required nominal cover depends on durability exposure, member, casting against soil, tolerances and adopted design code. No single number fits all foundations."
          ],
          [
            "Spacing and congestion",
            "Ensure specified clear spacing allows aggregate and compaction equipment to pass. Avoid bar clashes, misplaced laps and extra steel that prevents proper concrete flow. Check corrosion, oil, mud and standing water against the specification."
          ],
          [
            "Pre-pour release",
            "Compare installed steel with the latest bar schedule. Record diameters, spacing, cover, lap lengths, anchorage, cage levels, starters and openings. Photograph critical zones and obtain inspection release before pouring."
          ]
        ],
        [
          "No stones or loose timber as cover blocks.",
          "Check spacers remain in place under workers.",
          "Stop if reinforcement differs from the design."
        ]
      ]
    ]
  },
  {
    "id": "formwork",
    "title": "Formwork and carpentry",
    "pages": [
      [
        "Formwork materials and timber selection",
        "timber",
        [
          [
            "What formwork must do",
            "Formwork is the entire mould and temporary support system. Facing sheets shape the concrete; studs, walers, joists, bearers, ties, braces and props transfer wet concrete and construction loads to safe supports."
          ],
          [
            "Selecting wood",
            "Use sound structural-grade timber or engineered formwork products with known strength, stiffness and moisture condition. Form-grade plywood provides a smooth reusable face; sawn timber can form framing and small shutters. Select thickness and support spacing by design, not by a universal plank dimension."
          ],
          [
            "Reject and protect",
            "Reject decayed, split, badly warped, excessively knotted or damaged members where capacity is compromised. Check panel edge condition, fastener holding, deflection, water resistance and reuse history. Steel or aluminium systems may be more economical for repetitive work."
          ]
        ],
        [
          "Do not assume local species or colour proves strength.",
          "Use rated props and compatible fittings.",
          "Apply suitable release agent without contaminating steel."
        ]
      ],
      [
        "Foundation and ground-beam shutters",
        "shutter",
        [
          [
            "Prepare",
            "Set foundation edges from control lines, check the formation and place specified blinding. Cut panels to the approved size. Install studs, walers, ties and external bracing to the temporary works design."
          ],
          [
            "Maintain geometry",
            "Check internal width, level, verticality, alignment, squareness and joint tightness. Seal gaps to avoid paste loss. Provide cleanout and access for fixing steel and placing concrete."
          ],
          [
            "During and after pouring",
            "Monitor for movement, leakage and displacement. Stop placing if stability is in doubt. Strip only when the specified strength and temporary works release conditions are met. Clean and store panels for inspection before reuse."
          ]
        ],
        [
          "Inspect ties, bracing and supports.",
          "Ensure safe access around trenches.",
          "Recheck cover and starter positions."
        ]
      ],
      [
        "Columns, beams and suspended slabs",
        "slabform",
        [
          [
            "Vertical and horizontal formwork",
            "Column shutters must resist fresh concrete pressure; beam and slab systems must carry wet concrete, reinforcement, personnel, equipment and placing effects. Formwork pressure depends on placement rate, temperature, consistency and vibration."
          ],
          [
            "Erection sequence",
            "Provide approved base support and sole plates, install props and bracing, then bearers, joists and facing. Set levels and any specified camber. Install edge protection, safe access and beam/column joints. Coordinate openings and services."
          ],
          [
            "Striking and reshoring",
            "Remove forms and props only under the approved sequence and after adequate concrete strength has been demonstrated. Early-age concrete and lower slabs must carry construction loads safely. Keep reshores where required; elapsed days alone do not prove strength."
          ]
        ],
        [
          "Temporary works design is essential.",
          "Never support props on loose blocks or unstable fill.",
          "Check the loading route through lower floors."
        ]
      ],
      [
        "Carpentry measurement and quantities",
        "quantity",
        [
          [
            "Measure contact area",
            "For an illustrative beam 0.30 m wide, 0.50 m deep and 4 m long, the soffit area is 1.20 square metres and two full sides total 4.00 square metres, giving 5.20 square metres before deductions or overlaps. Actual beam sides may be reduced by slab thickness."
          ],
          [
            "Material planning",
            "Prepare a cutting list by member, account for panel joints and reuse, and distinguish contact area from purchased sheet area. Estimate studs, bearers, braces, fasteners, ties, props, access and labour from the approved formwork layout."
          ],
          [
            "Quality and economy",
            "Standardise repeated panel sizes where possible. Seal edges, protect plywood from water damage, remove nails safely and sort materials after striking. Reuse only after condition assessment. Do not reduce supports to save timber."
          ]
        ],
        [
          "Measure against current drawings.",
          "Include waste and reuse assumptions transparently.",
          "Do not treat quantity calculations as support design."
        ]
      ]
    ]
  },
  {
    "id": "concrete",
    "title": "Concrete materials, mixing and casting",
    "pages": [
      [
        "Concrete ingredients and selection",
        "mix",
        [
          [
            "Ingredients",
            "Concrete combines cementitious binder, water, fine aggregate (sand), coarse aggregate and any specified admixtures. Binder type, aggregate grading, moisture and cleanliness affect strength, workability and durability."
          ],
          [
            "Specified grade",
            "The engineer specifies strength class, exposure requirements, maximum water/binder ratio, workability, aggregate size and other properties. A common site label such as M25 or C25/30 must be interpreted under the applicable specification; the labels are not automatically interchangeable."
          ],
          [
            "Materials control",
            "Use approved cementitious materials stored dry, clean graded aggregates and suitable water. Measure aggregate moisture; account for absorbed and surface water. Never add water or admixture by guesswork."
          ]
        ],
        [
          "Verify supplier certificates and batch records.",
          "Prevent contamination by soil or organic matter.",
          "Use trial mixes and approved mix design."
        ]
      ],
      [
        "Nominal ratios versus designed mixes",
        "ratio",
        [
          [
            "Understand the notation",
            "A traditional nominal volumetric 1:2:4 means one volume of cement, two of sand and four of coarse aggregate. A 1:3:6 mix is leaner; 1:1.5:3 is richer. These examples teach proportion notation, not guaranteed strength grades or approved structural recipes."
          ],
          [
            "Water/binder example",
            "If an approved trial mix contains 50 kg cementitious binder at water/binder ratio 0.45, its target effective mixing water is 22.5 kg, approximately 22.5 litres. Correct batch water for aggregate moisture/absorption and other liquid contributions."
          ],
          [
            "Specify by performance",
            "For structural concrete use a qualified mix design with trial results and production control. Volume batching can vary because of sand bulking, inconsistent containers and moisture. Strength cannot be inferred solely from a nominal ratio or number of cement bags."
          ]
        ],
        [
          "Prefer controlled mass batching.",
          "Do not increase water to make placement easier.",
          "Confirm acceptance criteria before batching."
        ]
      ],
      [
        "Batching and mixing procedure",
        "mixer",
        [
          [
            "Plan the pour",
            "Check approved mix, required volume, placing rate, weather, access, mixer capacity, vibration equipment, testing personnel and contingency plan. Estimate volume from drawings and reasonable allowances; avoid uncontrolled changes in proportions."
          ],
          [
            "Mix consistently",
            "Measure ingredients by the approved method. Follow mixer manufacturer and mix-producer charging and mixing instructions. Keep batches uniform; record batch time and materials. Ready-mix deliveries need ticket checks and site acceptance under specification."
          ],
          [
            "Workability control",
            "Use specified slump or other workability test, observe segregation and temperature where required, and take strength specimens per the agreed sampling plan. Adjustments are allowed only within approved procedures and mix limits; document all changes."
          ]
        ],
        [
          "Do not use shovel counts as accurate batching.",
          "Do not retemper stiffening concrete without approval.",
          "Record batch and test information."
        ]
      ],
      [
        "Placing, vibrating and finishing",
        "pour",
        [
          [
            "Before placement",
            "Obtain inspection release for formwork, reinforcement, embedments, cover, cleanliness, access and safe support. Plan pour sequence, construction joints and placing rate. Do not place into water unless the designed underwater method permits it."
          ],
          [
            "Placement and compaction",
            "Deposit concrete close to its final position without uncontrolled free fall or segregation. Use appropriate vibration and overlap successive placements while workable; avoid excessive vibration, displacement of steel and using vibrators to drag concrete long distances."
          ],
          [
            "Finish and protect",
            "Strike off to specified levels and finish appropriate to use. Protect edges, joints and newly placed surfaces from rain, drying, impact and early loading. Address interruptions and defects with the engineer."
          ]
        ],
        [
          "Monitor formwork during placement.",
          "Provide safe access and fall protection.",
          "Stop if forms shift, leak severely or fail."
        ]
      ],
      [
        "Curing, testing and defects",
        "cure",
        [
          [
            "Curing",
            "Maintain suitable moisture and temperature after placement. Wet coverings, water curing, sealed sheeting or compatible curing compounds may be used according to the specification. Begin protection promptly and continue for the required period based on mix, conditions and design requirements."
          ],
          [
            "Strength and acceptance",
            "Prepare and cure samples using the specified standard; test at required ages. A common reference age is 28 days, but acceptance, early strength and striking criteria are project-specific. Slump is a workability indicator, not a direct strength test."
          ],
          [
            "Defect management",
            "Honeycombing, cracks, voids, poor cover and low strength require recording and engineering assessment. Do not hide defects under plaster or patch without a reviewed repair method. Determine cause, extent and structural significance."
          ]
        ],
        [
          "Keep a curing and test log.",
          "Use test evidence for loading and stripping.",
          "Obtain approval of defect repairs."
        ]
      ]
    ]
  },
  {
    "id": "substructure",
    "title": "Substructure, drainage and ground slab",
    "pages": [
      [
        "Foundation walls, backfill and DPC",
        "dpc",
        [
          [
            "Build from inspected foundations",
            "Use specified masonry or reinforced concrete walls, starters and ground beams. Maintain alignment, levels and bond. Coordinate drainage, service entries and waterproofing with drawings; avoid cutting structural members later."
          ],
          [
            "Backfill",
            "Use approved material; compact in controlled layers with suitable moisture and equipment. Protect walls, services and waterproofing from compaction pressure or damage. The engineer specifies sequencing and required density tests."
          ],
          [
            "Damp control",
            "A damp-proof course (DPC) helps prevent rising moisture in walls. A damp-proof membrane (DPM) below or within the ground floor system must be coordinated with the DPC, penetrations and waterproofing details. Site drainage manages surface water and groundwater risks."
          ]
        ],
        [
          "Inspect waterproofing before covering.",
          "Test buried plumbing before backfill.",
          "Record compaction results."
        ]
      ],
      [
        "Ground-bearing slab and floor build-up",
        "groundslab",
        [
          [
            "Understand layers",
            "A typical ground-bearing floor may include compacted prepared ground, specified granular sub-base, blinding, DPM, insulation where required, reinforcement and concrete slab. The exact sequence varies by design and exposure."
          ],
          [
            "Before casting",
            "Confirm finished-floor datum, slab thickness, service sleeves, joint layout, membrane continuity, reinforcement type and support. Ensure the formation and sub-base are tested and acceptable. Coordinate termite measures where specified and permitted."
          ],
          [
            "After casting",
            "Use approved finish, curing and protection. Install movement joints as designed. Do not treat a ground-bearing slab as a structural suspended slab, or assume all slabs can be supported on recently placed fill."
          ]
        ],
        [
          "Check compaction and membrane laps.",
          "Ensure services are tested and recorded.",
          "Check level and joint locations."
        ]
      ],
      [
        "Drainage and moisture management",
        "drain",
        [
          [
            "Coordinate falls and discharge",
            "Plan surface grading, stormwater collection and foul drainage to approved outlets. Verify invert levels, gradients and inspection access against drainage design. Prevent ponding near foundation walls."
          ],
          [
            "Below ground",
            "Select pipe bedding, backfill, protection and waterproofing details according to the specified system. Keep penetrations sealed and protect foundation bearing strata from uncontrolled flows or erosion."
          ],
          [
            "Inspection",
            "Test drains before covering, record as-built levels and locations, confirm cleanouts and chambers remain accessible. Coordinate roof runoff, external paving and landscaping with drainage capacity and discharge requirements."
          ]
        ],
        [
          "Do not discharge to an unapproved location.",
          "Protect foundations against washout.",
          "Keep drainage records for maintenance."
        ]
      ]
    ]
  },
  {
    "id": "superstructure",
    "title": "Superstructure, roof and finishes",
    "pages": [
      [
        "Columns, beams and suspended slabs",
        "frame",
        [
          [
            "Structural sequence",
            "Confirm column starters, grid and level before erecting columns. Fix reinforcement, embedments and formwork to approved details. Proceed with beams and slabs in the planned temporary works sequence; maintain stability at each stage."
          ],
          [
            "Coordination",
            "Reserve service openings and sleeves in approved positions. Structural elements must not be drilled, chased or cut without engineering approval. Check reinforcement continuity and joint details, including construction joints."
          ],
          [
            "Inspection",
            "Track concrete batches, samples, pour dates, curing and formwork releases. Survey member dimensions and levels. Do not apply blockwork, material stacks or equipment loads before the engineer confirms capacity."
          ]
        ],
        [
          "Check member alignment and cover.",
          "Follow temporary stability plan.",
          "Record concrete and survey results."
        ]
      ],
      [
        "Blockwork, lintels and openings",
        "wall",
        [
          [
            "Masonry",
            "Use specified blocks, bricks and mortar; verify dimensions, strength, water absorption and condition. Establish wall lines, corners and course levels. Lay units with proper bond, joints and verticality."
          ],
          [
            "Openings and support",
            "Install designed lintels, bearings, ties, movement joints and reinforcement where specified. Load-bearing walls and infill walls have different structural requirements. Coordinate door and window dimensions before constructing reveals."
          ],
          [
            "Services and quality",
            "Plan conduit and pipe routes; avoid excessive chasing, especially in load-bearing masonry. Protect fresh work from weather and impact. Check alignment, plumb and openings before plastering."
          ]
        ],
        [
          "Use approved mortar specification.",
          "Do not remove load-bearing walls casually.",
          "Confirm lintels and ties before covering."
        ]
      ],
      [
        "Roof structure and weather protection",
        "roof",
        [
          [
            "Design and material choice",
            "Roof geometry, spans, wind uplift, drainage and imposed loads determine framing and connections. Timber, steel or other approved systems must use certified materials and designed supports, bracing and connections."
          ],
          [
            "Installation",
            "Check wall plates, bearings and holding-down details. Erect trusses or rafters in the planned sequence with temporary bracing and fall protection. Install underlay, roofing, flashings, gutters and ventilation to the specified system."
          ],
          [
            "Quality checks",
            "Verify alignment, fasteners, uplift connections, waterproof junctions and drainage. Check safe access for maintenance. Roof coverings do not replace structural bracing."
          ]
        ],
        [
          "Use designed truss and connection details.",
          "Provide fall protection.",
          "Check flashings and drainage after installation."
        ]
      ],
      [
        "Electrical, plumbing and mechanical services",
        "mep",
        [
          [
            "Coordinate early",
            "Use coordinated layouts showing routes, equipment, shafts, sleeves and access. Confirm supply capacity, drainage, ventilation, earthing, protection and maintenance space with qualified service designers."
          ],
          [
            "First and second fix",
            "Install concealed conduit, pipes, supports and boxes before finishes as planned. Pressure-test pipework and inspect electrical work before covering. Fit fixtures, equipment, controls and final connections after appropriate finishes."
          ],
          [
            "Commissioning",
            "Qualified personnel perform required electrical safety tests, plumbing leak and flow tests, ventilation checks and equipment commissioning. Record circuits, isolation points, warranties and as-built layouts."
          ]
        ],
        [
          "No unauthorised structural penetrations.",
          "Isolate energy sources during work.",
          "Obtain relevant service test certificates."
        ]
      ],
      [
        "Plastering, screeding and finishes",
        "finish",
        [
          [
            "Prepare surfaces",
            "Check substrates are sound, clean, suitably dry or damp as required and sufficiently cured. Repair defects through approved methods. Confirm flatness, levels, moisture conditions and compatibility of primers, mortars, adhesives and coatings."
          ],
          [
            "Sequence finishes",
            "Coordinate wet trades, waterproofing, screeds, plastering, ceilings, tiles, painting, doors, joinery and fixtures. Protect completed work and allow specified drying times. Wet areas require tested waterproofing before finishes."
          ],
          [
            "Inspect",
            "Use approved samples and specifications for appearance and performance. Check adhesion, joints, gradients, finish quality, alignment, sealants and accessibility. Investigate moisture before repainting or covering defects."
          ]
        ],
        [
          "Check waterproofing and moisture.",
          "Protect finished surfaces.",
          "Resolve defects before handover."
        ]
      ],
      [
        "External works, testing and handover",
        "handover",
        [
          [
            "External works",
            "Coordinate grading, paving, fences, gates, access, drainage, landscaping and service connections. Avoid directing water against buildings. Check accessibility and safe maintenance access."
          ],
          [
            "Handover records",
            "Compile approved drawings, as-built surveys, concrete and service test results, inspection releases, material certificates, equipment manuals, warranties, operating instructions and statutory approvals."
          ],
          [
            "Completion",
            "Inspect the entire building with the client and responsible professionals. Record defects, corrective actions and acceptance. Explain operation, maintenance and inspection intervals. Final occupation is subject to required approvals."
          ]
        ],
        [
          "Complete tests before concealment or handover.",
          "Keep a signed snagging register.",
          "Provide maintenance and emergency information."
        ]
      ]
    ]
  },
  {
    "id": "quality",
    "title": "Quality assurance and practical site records",
    "pages": [
      [
        "Inspection and test plan",
        "decision",
        [
          [
            "Hold points",
            "Define who checks and releases setting out, excavation formation, reinforcement, formwork, concrete, waterproofing, compaction, service tests and structural completion. A hold point prevents the next activity until approval is documented."
          ],
          [
            "Example record",
            "Include project, location/grid, date, drawing revision, item inspected, design requirement, measured result, deviations, corrective action, inspector and release signature. Attach photographs and test references without substituting pictures for measurements."
          ],
          [
            "Nonconformance",
            "When work differs from approved design, stop the affected operation, protect the site and record the issue. Obtain an approved disposition: correction, repair, redesign or rejection. Reinspect before covering."
          ]
        ],
        [
          "Maintain a current drawing register.",
          "Ensure inspections are traceable.",
          "Never conceal defects."
        ]
      ],
      [
        "Quantity take-off exercises",
        "quantity",
        [
          [
            "Concrete volume",
            "An illustrative rectangular footing 2.0 m by 2.0 m by 0.40 m contains 1.60 cubic metres. Four identical units contain 6.40 cubic metres before waste and variations. Dimensions are for arithmetic only and are not a foundation recommendation."
          ],
          [
            "Reinforcement mass",
            "A nominal circular steel bar mass per metre can be estimated as d squared / 162 kg/m for diameter d in mm and typical steel density. A 16 mm bar is about 1.58 kg/m. Multiply by scheduled total length; allow for specified bends, laps and procurement."
          ],
          [
            "Separate quantities from design",
            "Take measurements from approved drawings and bar schedules. Document assumptions, deductions, wastage, unit rates and measurement conventions. Quantities do not establish structural safety or material grade."
          ]
        ],
        [
          "Use actual schedules and drawing revisions.",
          "Check units and arithmetic independently.",
          "Reconcile quantities with site deliveries."
        ]
      ],
      [
        "Pre-pour and completion checklist",
        "handover",
        [
          [
            "Pre-pour checklist",
            "Latest approved drawings; inspection release; formation; formwork supports; dimensions and levels; reinforcement certificate, grade, spacing, cover and anchorage; starters; service penetrations; cleanout; concrete supply; testing; curing; safe access and emergency plan."
          ],
          [
            "Site diary",
            "Record weather, workforce, equipment, deliveries, activities, inspections, delays, changes, photographs, safety observations and instructions. Keep a dated record of who approved deviations and what actions were taken."
          ],
          [
            "Learning and practice",
            "Use the figures and exercises in this handbook to understand methods and terminology. Before executing structural work, consult project-specific geotechnical and structural designs, temporary works calculations, local rules and competent professionals."
          ]
        ],
        [
          "Review each hold point before work proceeds.",
          "Communicate changes to every relevant trade.",
          "Retain the final quality file."
        ]
      ]
    ]
  }
];
export const references = [
  [
    "FHWA Structural Foundations",
    "https://www.fhwa.dot.gov/engineering/geotech/foundations/",
    "Foundation types, investigation, testing and selection concepts; transport-sector guidance, not a Nigerian building design code."
  ],
  [
    "FHWA Construction Program Management and Inspection Guide",
    "https://www.fhwa.dot.gov/construction/cpmi04d2.cfm",
    "Foundation formation and inspection principles."
  ],
  [
    "OSHA 1926.703",
    "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.703",
    "Formwork and shoring safety reference; U.S. rule, not asserted to apply in Nigeria."
  ],
  [
    "ACI concrete FAQ 756",
    "https://www.concrete.org/frequentlyaskedquestions/faqid/756.aspx",
    "Water-cementitious ratio by mass."
  ],
  [
    "ACI concrete FAQ 789 and 793",
    "https://www.concrete.org/frequentlyaskedquestions/faqid/789.aspx",
    "Curing purpose and moisture control; also see FAQ 793."
  ],
  [
    "Approved Document A (England)",
    "https://www.gov.uk/government/publications/structure-approved-document-a",
    "Structural regulatory guidance for England only. Apply the actual project jurisdiction's rules."
  ]
];
