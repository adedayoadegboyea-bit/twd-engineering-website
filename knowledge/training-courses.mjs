// Original TW&D training curriculum; examples are hypothetical and not design instructions.
export const courses = [
  {
    "id": "intro",
    "title": "Introduction to building construction",
    "level": "Beginner",
    "figure": "load",
    "photo": "home/engineering-site-visit.webp",
    "meaning": "A building project is the organised process of turning an approved idea into a safe, usable building. It is more than buying cement and hiring labour. It involves planning, design, finance, construction, inspection and handover.",
    "why": "A well-organised site reduces waste, prevents expensive mistakes and helps each trade know when to start. A building must have a continuous load path from roof and floors through walls or columns into foundations and then the soil.",
    "objectives": [
      "Identify the people responsible for a building project.",
      "Explain the difference between substructure, superstructure and finishes.",
      "Understand why inspection and approval come before covering work."
    ],
    "tools": "Approved drawings, survey information, project programme, site diary, measuring tape, protective boots, helmets, reflective clothing, first-aid kit and material delivery records.",
    "steps": [
      [
        "Plan before buying",
        "Confirm land boundaries, the client's needs, budget, approvals, site access and professional responsibilities. A survey and ground investigation may be required before design."
      ],
      [
        "Read the drawings",
        "Architectural drawings explain layout and appearance. Structural drawings explain load-bearing elements. Electrical and plumbing drawings explain services. Check that the revisions match."
      ],
      [
        "Organise the site",
        "Provide safe access, a material storage area, temporary water and power, sanitation and a protected place for records. Agree who checks deliveries and authorises work."
      ],
      [
        "Build in sequence",
        "Setting out comes before excavation. Foundations and underground services precede the ground floor. The structural frame, walls and roof precede most finishes. Coordinate trades rather than allowing each to work independently."
      ],
      [
        "Inspect and hand over",
        "Record checks before concrete is placed or pipes are concealed. Test services, correct defects, collect as-built records and agree final handover."
      ]
    ],
    "example": "Imagine a two-storey home in Ibadan. The architect plans the rooms; the structural engineer designs the foundation and frame; the quantity surveyor measures costs; the builder organises the work; the site supervisor keeps inspection and daily records. A client should not ask an artisan to remove a column simply because it obstructs a room.",
    "worked": "A delivery note records 50 bags of cement, but a physical count finds 48. Record the shortage of 2 bags and resolve it before signing the full delivery. This simple control protects the project budget.",
    "terms": [
      [
        "Substructure",
        "Parts below or at ground level that transfer loads into the ground."
      ],
      [
        "Superstructure",
        "Parts above the substructure, such as columns, walls, beams and roof."
      ],
      [
        "Load path",
        "The route by which forces travel to the ground."
      ],
      [
        "Inspection hold point",
        "A stage that must be checked before work proceeds."
      ]
    ],
    "mistakes": [
      "Starting work from an unapproved sketch.",
      "Using the site supervisor as a substitute for every licensed professional.",
      "Covering work before inspection; changing structure without approval."
    ],
    "safety": "Hold a site induction. Keep visitors out of active work areas and use task-specific PPE. Stop work if a dangerous condition is observed.",
    "quiz": [
      [
        "Who designs structural members?",
        "A qualified structural engineer."
      ],
      [
        "Why keep a site diary?",
        "To document work, deliveries, weather, instructions and inspections."
      ],
      [
        "What comes before excavation?",
        "Approved set-out, utility checks and safe excavation planning."
      ]
    ]
  },
  {
    "id": "setting-out-class",
    "title": "Setting out a building",
    "level": "Beginner",
    "figure": "triangle",
    "photo": "home/construction-site.webp",
    "meaning": "Setting out means transferring the positions and levels shown on approved drawings onto the land. It tells the excavator and bricklayer exactly where the building belongs.",
    "why": "An error at this stage can put a foundation in the wrong place, reduce a room size or cross a boundary. It is much cheaper to correct a string line than to demolish a completed wall.",
    "objectives": [
      "Identify pegs, profiles, grid lines and benchmarks.",
      "Check a rectangular layout using dimensions and diagonals.",
      "Explain how a level is transferred to the site."
    ],
    "tools": "Approved drawings, survey equipment, tape, pegs, profile boards, hammer, string line, plumb bob, spirit level or laser level, marker, field notebook and PPE.",
    "steps": [
      [
        "Confirm the land",
        "Use the surveyor's verified boundaries and approved setbacks. Do not assume a neighbour's fence is the legal boundary."
      ],
      [
        "Establish reference points",
        "Have the surveyor establish protected control points and a benchmark. Record its position and elevation. Keep them outside excavation and traffic routes."
      ],
      [
        "Mark the axes",
        "Transfer the grid lines from the drawing. Fix offset profiles or batter boards where they will not be disturbed. Use string to show the required centre lines."
      ],
      [
        "Check geometry",
        "Measure each side and both diagonals. On irregular plans, check the specified grid coordinates and offsets instead of forcing a rectangle. Record independent checks."
      ],
      [
        "Transfer levels and approve",
        "Use a level instrument to check excavation and finished-floor levels. Mark trench edges separately from centre lines and have the setting-out record approved before digging."
      ]
    ],
    "example": "On a lateritic residential plot in Ibadan, workers use pegs and strings to make the building footprint visible. The surveyor checks the boundary and levels while the supervisor keeps the offset profiles protected from wheelbarrows and excavation.",
    "worked": "A rectangular training layout measures 6 m by 8 m. Its theoretical diagonal is sqrt(6² + 8²) = 10 m. Both diagonals should agree with the approved geometry, but equal diagonals alone do not prove the location and side dimensions are correct. Level example: benchmark 100.000 m + backsight 1.425 m - foresight 2.115 m = 99.310 m.",
    "terms": [
      [
        "Grid line",
        "Reference line used to position walls and columns."
      ],
      [
        "Profile board",
        "Temporary board outside a trench that holds setting-out lines."
      ],
      [
        "Benchmark",
        "A known elevation used for level measurements."
      ],
      [
        "Diagonal",
        "Distance between opposite corners."
      ]
    ],
    "mistakes": [
      "Measuring from an unverified fence.",
      "Confusing wall centre line with trench edge.",
      "Removing control pegs before rechecking."
    ],
    "safety": "Locate buried utilities before marking excavation. Keep people away from moving plant; do not place profiles where they cause trips.",
    "quiz": [
      [
        "What is the diagonal of a 3 m by 4 m rectangle?",
        "5 m."
      ],
      [
        "Why put profiles outside trenches?",
        "To preserve the layout when excavation removes the original pegs."
      ],
      [
        "Can the fence replace the survey boundary?",
        "No; use verified survey control."
      ]
    ]
  },
  {
    "id": "foundations",
    "title": "Foundation types and selection",
    "level": "Intermediate",
    "figure": "load",
    "photo": "home/construction-site.webp",
    "meaning": "A foundation is the part of a building that spreads its loads into soil or rock. It is like the base of a chair: a stable base supports the structure without unacceptable movement.",
    "why": "The wrong foundation can cause excessive settlement, uneven movement and cracking. The colour of the soil, the number of storeys or what a neighbour used cannot establish a safe foundation design.",
    "objectives": [
      "Explain bearing capacity and settlement in simple words.",
      "Distinguish strip, pad, combined, raft and pile foundations.",
      "Identify information an engineer needs to choose a foundation."
    ],
    "tools": "Ground investigation report, approved structural drawings, survey levels, excavation plant, inspection record, approved fill, blinding materials, reinforcement and formwork as specified.",
    "steps": [
      [
        "Investigate the ground",
        "A geotechnical professional checks soil layers, groundwater, previous fill, strength and expected settlement. Review nearby buildings and drainage."
      ],
      [
        "Understand the loads",
        "The structural engineer determines loads from the building, including columns, walls and other actions. The foundation needs adequate strength and acceptable movement."
      ],
      [
        "Compare foundation types",
        "Strip footings support continuous walls where suitable. Isolated pads spread individual column loads. Combined or strap foundations may address closely spaced or eccentric columns. A raft spreads loads over a wider footprint. Piles transfer loads through weak layers by shaft resistance and/or end bearing."
      ],
      [
        "Prepare and inspect",
        "Excavate only to the approved founding level using a safe method. Stop if soft pockets, water or unexpected ground appear. Have the formation inspected before placing blinding or reinforcement."
      ],
      [
        "Build to approved details",
        "Check dimensions, steel, cover, concrete specification and starter bars. Record inspection, pour and curing. Backfill only with approved materials and after authorisation."
      ]
    ],
    "example": "A house on firm natural soil may use a different solution from a similar house built on uncontrolled fill or a waterlogged plot. A geotechnical report and structural design are the basis for choosing, not the price of a truck of laterite.",
    "worked": "Learning example only: an assumed vertical service load of 200 kN spread uniformly over 2 m² gives an average pressure of 100 kN/m² (100 kPa). This arithmetic does not determine a footing size: eccentricity, settlement, foundation self-weight, groundwater, combinations and the ground report still matter.",
    "terms": [
      [
        "Bearing capacity",
        "Ground resistance to bearing failure."
      ],
      [
        "Settlement",
        "Downward movement of the foundation."
      ],
      [
        "Formation",
        "Prepared ground surface on which foundation construction begins."
      ],
      [
        "Blinding",
        "Thin preparatory layer of concrete where specified."
      ],
      [
        "Raft",
        "Large foundation slab supporting multiple load points."
      ]
    ],
    "mistakes": [
      "Choosing depth and width from a rule of thumb.",
      "Building on loose fill without assessment.",
      "Pouring over standing water or disturbed ground without approval."
    ],
    "safety": "Do not enter unsupported excavations. Use a competent person's excavation plan, safe access, barriers and inspections after rainfall. Keep spoil and equipment where the plan permits.",
    "quiz": [
      [
        "Does a two-storey building always need a raft?",
        "No. Loads and ground conditions determine the design."
      ],
      [
        "What is differential settlement?",
        "Unequal movement at different points of a structure."
      ],
      [
        "Who approves a change in foundation type?",
        "The responsible qualified designers following investigation and review."
      ]
    ]
  },
  {
    "id": "reinforcement-class",
    "title": "Reinforcement and binding",
    "level": "Intermediate",
    "figure": "rebar",
    "photo": "home/construction-site.webp",
    "meaning": "Reinforcement is steel placed inside concrete to resist forces the concrete alone cannot safely resist. Concrete is strong in compression, while steel helps resist tension and other designed actions.",
    "why": "A cage that looks strong may still be wrong if the bar size, grade, spacing, anchorage or cover differs from the drawing. Steel must be in the correct position when concrete hardens.",
    "objectives": [
      "Identify main bars, links, spacers and bar marks.",
      "Read a simple bar bending schedule.",
      "Explain cover, lap and inspection before casting."
    ],
    "tools": "Approved structural drawings and bar schedule, verified steel, measuring tape, cutting and bending equipment, binding wire, tying tools, approved cover blocks and chairs, gloves, eye protection and boots.",
    "steps": [
      [
        "Check the steel",
        "Verify grade, diameter, delivery documents and condition. Separate steel by bar mark and keep it off muddy ground."
      ],
      [
        "Read the schedule",
        "Identify each bar mark, shape, quantity and cutting length. Do not use an apparent diameter alone to identify grade."
      ],
      [
        "Cut, bend and assemble",
        "Use the approved schedule and suitable equipment. Fix main bars and links at specified positions; do not heat, weld or change bends unless approved."
      ],
      [
        "Maintain cover and stability",
        "Use specified cover blocks and chairs. Tie the cage so it remains in position during placement. Check laps, anchorage, openings and starter bars."
      ],
      [
        "Inspect before casting",
        "Measure the steel against drawings, record the inspection and obtain release before concrete covers it. Check that reinforcement is not displaced during the pour."
      ]
    ],
    "example": "On a Nigerian site, an iron bender assembles a beam cage while a supervisor checks the bar marks and spacing. Binding wire holds bars in position; it does not replace a designed structural connection.",
    "worked": "If a schedule calls for 12 identical bars with a cutting length of 2.4 m each, the total scheduled length is 12 × 2.4 = 28.8 m. Procurement must separately consider available stock lengths, cutting waste and approved details; never infer lap length from this example.",
    "terms": [
      [
        "Main bar",
        "Designed longitudinal reinforcement."
      ],
      [
        "Link or stirrup",
        "Transverse reinforcement that helps resist shear or confine concrete as designed."
      ],
      [
        "Cover",
        "Distance from concrete surface to the nearest reinforcement surface."
      ],
      [
        "Lap",
        "Designed overlap used to transfer force between bars."
      ],
      [
        "Chair",
        "Support holding upper reinforcement in position."
      ]
    ],
    "mistakes": [
      "Replacing bars with a different diameter without design approval.",
      "Using stones or scrap wood as unapproved spacers.",
      "Allowing bars to move or touch formwork."
    ],
    "safety": "Guard cutting/bending equipment, protect exposed bar ends where needed, use safe lifting methods and keep hands clear of pinch points.",
    "quiz": [
      [
        "Does binding wire carry the design tension?",
        "No; it holds reinforcement in position."
      ],
      [
        "Can you decide lap length from bar diameter alone?",
        "No; use approved design details."
      ],
      [
        "Why inspect before pouring?",
        "Concrete hides the steel, making corrections difficult."
      ]
    ]
  },
  {
    "id": "concrete-class",
    "title": "Concrete mixing, casting and curing",
    "level": "Beginner / Intermediate",
    "figure": "mixer",
    "photo": "home/construction-site.webp",
    "meaning": "Concrete is a mixture of cementitious binder, fine aggregate (sand), coarse aggregate (such as granite), water and sometimes approved admixtures. It hardens because the binder reacts with water.",
    "why": "The strength and durability of concrete depend on the specified mix, material quality, water control, placing, compaction and curing. More water can make mixing easier but may reduce strength and durability.",
    "objectives": [
      "Distinguish cement, mortar and concrete.",
      "Understand batching, water control, compaction and curing.",
      "Calculate simple geometric concrete volume without treating it as a mix design."
    ],
    "tools": "Approved mix specification, clean materials, calibrated scales or approved batching equipment, mixer, controlled water supply, slump equipment, vibrator where specified, specimen moulds, curing materials, gloves and boots.",
    "steps": [
      [
        "Prepare the pour",
        "Check the approved mix and planned volume. Inspect forms, reinforcement, cover, inserts and safe access. Arrange materials, workers, equipment and contingency for interruption."
      ],
      [
        "Measure materials",
        "Batch according to the approved mix design. Consider aggregate moisture when measuring water. Do not treat a head pan or shovel as a calibrated measure without an approved procedure."
      ],
      [
        "Mix and test",
        "Use the approved mixing method and duration. Check workability as specified and record batch information. Take test samples where required; do not add water without authorisation."
      ],
      [
        "Place and compact",
        "Place in the planned sequence without segregation. Compact appropriately, avoid over-vibration and watch formwork and reinforcement for movement. Stop if temporary works become unsafe."
      ],
      [
        "Protect and cure",
        "Finish the surface as required, then protect fresh concrete from sun, wind, heavy rain and damage. Maintain curing for the specified conditions and duration. Release forms or supports only after approval based on strength and design."
      ]
    ],
    "example": "During a hot afternoon in Ibadan, concrete can lose moisture quickly. A prepared crew plans water control, shade or other protective measures and curing before casting starts. A rainy-day pour needs equally careful protection and drainage.",
    "worked": "A simple rectangular slab 6 m × 4 m × 0.15 m has a geometric volume of 3.6 m³. This is a quantity exercise, not a slab design or final order. Openings, beams, wastage and the approved mix must be considered separately. A nominal 1:2:4 ratio describes parts by volume, not a guaranteed strength grade.",
    "terms": [
      [
        "Batching",
        "Measuring the ingredients of a concrete mix."
      ],
      [
        "Workability",
        "How easily fresh concrete can be placed and compacted."
      ],
      [
        "Segregation",
        "Separation of ingredients, especially coarse aggregate."
      ],
      [
        "Curing",
        "Maintaining suitable moisture and temperature for hydration."
      ],
      [
        "Slump test",
        "A fresh-concrete consistency test, not a direct strength test."
      ]
    ],
    "mistakes": [
      "Adding water by guesswork.",
      "Mixing on contaminated ground or using dirty aggregates.",
      "Removing props because the concrete surface feels hard."
    ],
    "safety": "Wet cement can burn skin. Wear appropriate gloves and boots, use electrical equipment with suitable protection and keep people clear of unstable forms and moving mixers.",
    "quiz": [
      [
        "What is the volume of a 2 m × 3 m × 0.1 m training slab?",
        "0.6 m³."
      ],
      [
        "Does slump prove compressive strength?",
        "No."
      ],
      [
        "Why cure concrete?",
        "To support hydration and reduce premature moisture loss."
      ]
    ]
  },
  {
    "id": "earthworks",
    "title": "Excavation and earthworks",
    "level": "Beginner",
    "figure": "excavation",
    "photo": "home/construction-site.webp",
    "meaning": "Earthworks involve clearing, cutting, moving and compacting soil to form the approved building levels.",
    "why": "Uncontrolled fill, water or unstable excavation sides may cause settlement or serious injury.",
    "objectives": [
      "Recognise formation and approved fill.",
      "Explain why layers are compacted.",
      "Identify when work must stop."
    ],
    "tools": "Survey levels, service plans, approved plant, compaction equipment, barriers and inspection records.",
    "steps": [
      [
        "Plan",
        "Locate services, assess ground and neighbouring structures, and obtain a safe excavation plan."
      ],
      [
        "Excavate",
        "Follow designed levels and support or slope arrangements. Keep plant and spoil within approved areas."
      ],
      [
        "Inspect",
        "Stop for soft spots, seepage or unexpected services; obtain professional review."
      ],
      [
        "Backfill",
        "Use specified material, moisture and compaction procedures; check density where required."
      ]
    ],
    "example": "After heavy rain on a lateritic plot, do not assume the trench bottom remains suitable. Arrange an inspection before covering it.",
    "worked": "A rectangular excavation 5 m long × 1 m wide × 0.8 m deep has a geometric volume of 4 m³, excluding bulking and safe working-space allowances. These dimensions are illustrative only.",
    "terms": [
      [
        "Formation",
        "Inspected prepared surface."
      ],
      [
        "Compaction",
        "Densifying soil using suitable equipment."
      ],
      [
        "Bulking",
        "Volume increase after soil is excavated."
      ]
    ],
    "mistakes": [
      "Backfilling with organic rubbish.",
      "Ignoring water and ground movement."
    ],
    "safety": "Never enter an unsupported trench. Provide designed support, access and barriers.",
    "quiz": [
      [
        "Why inspect after rain?",
        "Ground conditions and stability may have changed."
      ],
      [
        "Can excavated topsoil serve automatically as structural fill?",
        "No."
      ]
    ]
  },
  {
    "id": "formwork-class",
    "title": "Formwork and carpentry",
    "level": "Intermediate",
    "figure": "slabform",
    "photo": "home/construction-site.webp",
    "meaning": "Formwork is the temporary mould that holds wet concrete. Falsework is the temporary support system that carries the mould and loads.",
    "why": "Wet concrete is heavy. A poorly supported slab mould can collapse during casting.",
    "objectives": [
      "Identify facing, joists, props and bracing.",
      "Understand temporary works inspection.",
      "Recognise safe release requirements."
    ],
    "tools": "Designed formwork/falsework plan, rated props, approved timber or panels, fasteners, bracing, levels and inspection records.",
    "steps": [
      [
        "Plan",
        "Use the designed support system for loads, stability and access."
      ],
      [
        "Select materials",
        "Inspect timber for defects and check panel suitability. Use rated supports and stable bearing."
      ],
      [
        "Assemble",
        "Follow the design for ties, bracing, joints and dimensions. Coordinate openings and edge protection."
      ],
      [
        "Inspect and release",
        "Check before pouring and monitor safely. Remove forms and props only when authorised by the responsible person."
      ]
    ],
    "example": "A carpenter may call panels marine board and supports bamboo. These names alone do not establish capacity; the temporary works design must specify suitable materials and spacing.",
    "worked": "A 4 m × 3 m flat soffit has a geometric area of 12 m². Beam sides, edges and waste are separate quantities; this does not establish prop spacing.",
    "terms": [
      [
        "Soffit",
        "Underside of a slab or beam."
      ],
      [
        "Prop",
        "Temporary vertical support."
      ],
      [
        "Bracing",
        "Members that resist sideways movement."
      ]
    ],
    "mistakes": [
      "Improvised props on loose blocks.",
      "Removing support by calendar alone."
    ],
    "safety": "No unauthorised access below or above unstable falsework. Use planned inspections and fall protection.",
    "quiz": [
      [
        "What carries wet-concrete loads?",
        "Designed formwork and falsework."
      ],
      [
        "Who authorises striking?",
        "The responsible competent person under the design and verified strength requirements."
      ]
    ]
  },
  {
    "id": "blockwork",
    "title": "Blockwork and masonry",
    "level": "Beginner",
    "figure": "wall",
    "photo": "home/construction-site.webp",
    "meaning": "Blockwork is the construction of walls by laying blocks with mortar in a planned arrangement.",
    "why": "Walls must be straight, correctly bonded, suitable for their function and coordinated with structural supports and openings.",
    "objectives": [
      "Explain plumb, level and bond.",
      "Identify lintels and openings.",
      "Check blocks and mortar against specifications."
    ],
    "tools": "Specified sandcrete or other blocks, approved mortar, trowel, line, tape, spirit level and safe access equipment.",
    "steps": [
      [
        "Check the layout",
        "Confirm wall positions, thickness, openings and whether walls are structural or infill."
      ],
      [
        "Lay the first course",
        "Use a verified level base and line. Check corners and dimensions."
      ],
      [
        "Build consistently",
        "Follow specified bond, joints, ties and reinforcement. Coordinate services without cutting structural elements."
      ],
      [
        "Protect and inspect",
        "Check line, plumb and openings; protect fresh masonry and follow the approved curing/protection procedure."
      ]
    ],
    "example": "A bricklayer uses a string line between corners while the supervisor checks door opening dimensions against the latest drawing.",
    "worked": "A 4 m × 3 m wall has gross area 12 m². A 0.9 m × 2.1 m doorway removes 1.89 m², leaving 10.11 m² before other deductions. Use the actual block module to estimate quantities.",
    "terms": [
      [
        "Bond",
        "Arrangement of units and joints."
      ],
      [
        "Plumb",
        "Vertical alignment."
      ],
      [
        "Lintel",
        "Designed member spanning an opening."
      ]
    ],
    "mistakes": [
      "Assuming all sandcrete blocks have the same strength.",
      "Building unsupported tall walls without temporary stability."
    ],
    "safety": "Use stable access equipment, safe material handling and designed temporary restraint.",
    "quiz": [
      [
        "Why check plumb?",
        "To confirm vertical alignment."
      ],
      [
        "Can you remove a load-bearing wall without approval?",
        "No."
      ]
    ]
  },
  {
    "id": "frame",
    "title": "Lintels, columns, beams and slabs",
    "level": "Technical",
    "figure": "frame",
    "photo": "home/construction-site.webp",
    "meaning": "The structural frame carries loads through slabs, beams and columns to the foundation. A lintel supports loads over an opening.",
    "why": "Changes to a structural member can interrupt the load path and affect the entire building.",
    "objectives": [
      "Trace a load path.",
      "Identify inspections before casting.",
      "Understand why openings need coordination."
    ],
    "tools": "Approved structural drawings, temporary works design, reinforcement schedule, concrete specification, inspection records.",
    "steps": [
      [
        "Coordinate",
        "Check grids, dimensions, levels and service openings."
      ],
      [
        "Prepare",
        "Install and inspect formwork, reinforcement, cover and inserts."
      ],
      [
        "Cast",
        "Follow the approved pour sequence and concrete quality controls."
      ],
      [
        "Release",
        "Cure, test and remove temporary supports only on approval; record defects and review."
      ]
    ],
    "example": "A plumber needs a pipe through a beam. The team must obtain a coordinated structural detail before creating an opening, rather than chiselling the beam after casting.",
    "worked": "A 5 m × 0.25 m × 0.45 m rectangular beam has geometric volume 0.5625 m³. Actual measurement must avoid double counting intersections. These are not recommended beam sizes.",
    "terms": [
      [
        "Beam",
        "Member carrying loads across a span."
      ],
      [
        "Column",
        "Generally vertical load-bearing member."
      ],
      [
        "Slab",
        "Plate-like floor or roof element."
      ]
    ],
    "mistakes": [
      "Moving columns to suit room layout.",
      "Cutting reinforcement for services."
    ],
    "safety": "Maintain designed temporary stability and exclusion zones during lifting and casting.",
    "quiz": [
      [
        "Who approves structural openings?",
        "The responsible structural designer."
      ],
      [
        "Can a hard surface prove props can be removed?",
        "No."
      ]
    ]
  },
  {
    "id": "roofing",
    "title": "Roofing and weather protection",
    "level": "Intermediate",
    "figure": "roof",
    "photo": "home/building-finish.webp",
    "meaning": "A roof protects the building from weather and transfers wind and other loads safely into the structure.",
    "why": "Poor fastening, drainage or flashing can cause leaks or dangerous wind damage.",
    "objectives": [
      "Recognise roof framing and coverings.",
      "Understand drainage and flashing.",
      "Identify inspection stages."
    ],
    "tools": "Approved roof drawings, specified timber or steel, connections, coverings, flashings, gutters and fall protection.",
    "steps": [
      [
        "Design",
        "Confirm geometry, wind resistance, spans, connections and drainage."
      ],
      [
        "Inspect materials",
        "Check timber treatment/grade or steel specification and condition."
      ],
      [
        "Install",
        "Follow the designed framing and bracing; fix coverings and flashings as specified."
      ],
      [
        "Test and inspect",
        "Check gutters, outlets, penetrations and weatherproofing; rectify defects safely."
      ]
    ],
    "example": "During the rainy season, water should discharge to an approved drainage point rather than flow against foundations or a neighbour's property.",
    "worked": "A sloping roof plane 5 m long along its slope and 8 m wide has surface area 40 m². Laps, ridges, waste and openings need separate assessment.",
    "terms": [
      [
        "Truss",
        "Designed framed roof support."
      ],
      [
        "Flashing",
        "Weatherproof detail at an edge or penetration."
      ],
      [
        "Pitch",
        "Roof slope angle."
      ]
    ],
    "mistakes": [
      "Selecting truss spacing by guesswork.",
      "Omitting designed connections or bracing."
    ],
    "safety": "Roof work needs planned fall prevention and weather limits; never work on fragile or unstable surfaces.",
    "quiz": [
      [
        "Why use flashing?",
        "To manage water at joints and penetrations."
      ],
      [
        "What governs roof framing?",
        "Approved structural design."
      ]
    ]
  },
  {
    "id": "drainage-class",
    "title": "Plumbing, drainage and moisture",
    "level": "Beginner / Intermediate",
    "figure": "drain",
    "photo": "home/construction-site.webp",
    "meaning": "Plumbing supplies water and removes wastewater. Drainage carries stormwater or wastewater to an approved destination.",
    "why": "Leaks, blocked pipes and poor surface drainage damage finishes and can affect ground conditions.",
    "objectives": [
      "Distinguish water supply, foul drainage and stormwater.",
      "Explain pipe falls and inspection chambers.",
      "Understand testing before concealment."
    ],
    "tools": "Approved service drawings, specified pipes and fittings, level, test equipment, inspection records and protective equipment.",
    "steps": [
      [
        "Plan",
        "Confirm routes, gradients, outlets, access points and coordination with structure."
      ],
      [
        "Install",
        "Follow approved pipe bedding, joints, support and protection details."
      ],
      [
        "Test",
        "Perform specified leak, pressure or flow tests before covering."
      ],
      [
        "Maintain",
        "Provide accessible inspection points and handover records; keep stormwater and sewage routes correct."
      ]
    ],
    "example": "A blocked yard drain should be investigated at accessible chambers rather than by cutting a foundation or directing water to an unapproved outlet.",
    "worked": "A training pipe run of 10 m with an assumed 1% fall drops 0.10 m (100 mm). Actual gradient and pipe size must follow the plumbing design.",
    "terms": [
      [
        "DPC",
        "Damp-proof course in a wall."
      ],
      [
        "DPM",
        "Damp-proof membrane in a floor build-up."
      ],
      [
        "Inspection chamber",
        "Access point for inspecting and maintaining drainage."
      ]
    ],
    "mistakes": [
      "Covering pipes before tests.",
      "Confusing stormwater with sewage."
    ],
    "safety": "Do not enter septic tanks or chambers without a specialist confined-space procedure. Never improvise rescue.",
    "quiz": [
      [
        "Why test before covering?",
        "Leaks and defects can be corrected while accessible."
      ],
      [
        "Is the example gradient a design instruction?",
        "No."
      ]
    ]
  },
  {
    "id": "electrical",
    "title": "Electrical services in buildings",
    "level": "Technical",
    "figure": "mep",
    "photo": "electrical-project-01.jpeg",
    "meaning": "Building electrical services distribute electricity safely to lighting, outlets and equipment through designed circuits and protection.",
    "why": "Incorrect wiring can cause shock, fire or equipment damage. Electrical installation and testing require competent professionals.",
    "objectives": [
      "Identify distribution boards and circuits.",
      "Explain earthing and protective devices in simple terms.",
      "Understand safe coordination and testing."
    ],
    "tools": "Approved electrical drawings, specified cables and conduits, rated distribution equipment and appropriate test instruments used by competent personnel.",
    "steps": [
      [
        "Design",
        "Confirm loads, circuit protection, earthing and service requirements."
      ],
      [
        "Coordinate routes",
        "Plan conduits and openings before concrete; obtain structural approval where needed."
      ],
      [
        "Install safely",
        "Competent electricians follow the design, safe isolation and equipment specifications."
      ],
      [
        "Test and hand over",
        "Complete required inspection, electrical tests, labelling and records before energisation."
      ]
    ],
    "example": "A client requests a large air conditioner after construction. The electrician checks the supply and circuit design rather than connecting it to any convenient socket.",
    "worked": "An appliance rated 1,000 W used for 2 hours consumes 2 kWh of energy. This does not determine cable size or protective-device rating.",
    "terms": [
      [
        "Circuit",
        "Electrical path supplying a load."
      ],
      [
        "Earthing",
        "Protective connection to earth as designed."
      ],
      [
        "Isolation",
        "Making equipment safe from electrical energy before work."
      ]
    ],
    "mistakes": [
      "Working on live circuits without approved specialist controls.",
      "Guessing cable sizes or bypassing protective devices."
    ],
    "safety": "Do not perform live electrical work from this guide. Use competent electricians, safe isolation and verification.",
    "quiz": [
      [
        "Who should install and test building circuits?",
        "A competent authorised electrical professional."
      ],
      [
        "What is 1 kW for 2 hours?",
        "2 kWh."
      ]
    ]
  },
  {
    "id": "finishes",
    "title": "Plastering, screeding, tiling and painting",
    "level": "Beginner",
    "figure": "finish",
    "photo": "home/building-finish.webp",
    "meaning": "Finishes protect surfaces and give rooms their final appearance. Plaster levels walls; screed provides a floor surface or base; tiles and paint finish the surface.",
    "why": "Even expensive finishes fail if the substrate is damp, dirty, weak or incompatible.",
    "objectives": [
      "Distinguish plaster, screed and finish.",
      "Understand preparation and moisture checks.",
      "Identify basic snagging criteria."
    ],
    "tools": "Approved finish specification, surface preparation tools, levels, trowels, compatible primer/adhesive, PPE and product instructions.",
    "steps": [
      [
        "Assess",
        "Check substrate strength, dryness, cracks, levels and service completion."
      ],
      [
        "Prepare",
        "Clean and repair surfaces using compatible methods; address moisture sources."
      ],
      [
        "Apply",
        "Follow specified thicknesses, mixing, curing/drying and product instructions."
      ],
      [
        "Inspect",
        "Check adhesion, appearance, joints and levels; protect completed work and correct snags."
      ]
    ],
    "example": "If exterior paint peels after rain, investigate dampness, substrate and product compatibility before simply applying another coat.",
    "worked": "A wall 5 m × 3 m has 15 m² gross surface. Deduct openings and use the product's actual coverage and number of coats to estimate paint.",
    "terms": [
      [
        "Substrate",
        "Surface receiving a finish."
      ],
      [
        "Screed",
        "Specified levelling or wearing layer on a floor."
      ],
      [
        "Primer",
        "Compatible preparatory coating."
      ]
    ],
    "mistakes": [
      "Painting over damp plaster.",
      "Using unsuitable adhesive or ignoring movement joints."
    ],
    "safety": "Control dust, use ventilation and safe access, and follow product safety information.",
    "quiz": [
      [
        "Why assess moisture?",
        "It can prevent adhesion and cause defects."
      ],
      [
        "Does one coat fix a leaking wall?",
        "No; repair the cause first."
      ]
    ]
  },
  {
    "id": "safety",
    "title": "Site safety and supervision",
    "level": "Beginner",
    "figure": "handover",
    "photo": "home/engineering-site-visit.webp",
    "meaning": "Site safety means planning work so workers, visitors and neighbours are protected from injury or ill health. Supervision checks that planned controls are used.",
    "why": "Falls, excavations, lifting, electricity and moving machinery can cause severe injury. PPE is only one part of protection.",
    "objectives": [
      "Identify common site hazards.",
      "Understand stop-work and inspection records.",
      "Recognise hierarchy of controls."
    ],
    "tools": "Risk assessment, method statements, emergency contacts, barriers, safe access equipment, inspection checklist and appropriate PPE.",
    "steps": [
      [
        "Identify hazards",
        "Review the day's tasks, workers, equipment and changing conditions."
      ],
      [
        "Control risks",
        "Eliminate hazards where practicable, use safer methods and physical controls before relying on PPE."
      ],
      [
        "Brief workers",
        "Explain tasks in language workers understand, assign responsibilities and emergency arrangements."
      ],
      [
        "Inspect and record",
        "Stop unsafe work, correct issues and record near misses and inspections."
      ]
    ],
    "example": "If heavy rain undermines a temporary access platform, stop work and have it inspected rather than asking labourers to proceed carefully.",
    "worked": "A site checklist has 12 items; 2 are not satisfactory. Record both defects, assign correction and recheck. A high checklist score does not make a serious unresolved hazard acceptable.",
    "terms": [
      [
        "Hazard",
        "Something that can cause harm."
      ],
      [
        "Risk",
        "Likelihood and severity of harm."
      ],
      [
        "Near miss",
        "Incident that could have caused harm."
      ]
    ],
    "mistakes": [
      "Treating helmets as the only safety control.",
      "Ignoring unsafe work to meet deadlines."
    ],
    "safety": "Establish emergency response and stop-work authority. Never enter a dangerous area to rescue someone without proper capability.",
    "quiz": [
      [
        "What comes before PPE in the hierarchy?",
        "Elimination, substitution and engineering/administrative controls."
      ],
      [
        "Can a serious hazard be ignored because other checks passed?",
        "No."
      ]
    ]
  },
  {
    "id": "ndt-class",
    "title": "NDT and building condition tests",
    "level": "Technical",
    "figure": "cover",
    "photo": "home/engineering-site-visit.webp",
    "meaning": "Non-destructive testing (NDT) examines a structure without causing significant damage. Rebound hammer and ultrasonic pulse velocity (UPV) provide different types of information about concrete.",
    "why": "Testing helps identify areas requiring investigation, but no single rebound value or pulse velocity certifies a building as safe.",
    "objectives": [
      "Distinguish rebound number from strength.",
      "Calculate UPV from path and transit time.",
      "Understand calibration, sampling and professional interpretation."
    ],
    "tools": "Calibrated rebound hammer or UPV instrument, couplant as appropriate, test location plan, field record and relevant method requirements.",
    "steps": [
      [
        "Plan",
        "Define the question, locations, instrument, calibration and applicable test method."
      ],
      [
        "Collect",
        "Record actual readings with member IDs, conditions, orientation and geometry; do not invent readings."
      ],
      [
        "Calculate",
        "Process rebound sets according to the applicable procedure; calculate direct UPV from measured path and time."
      ],
      [
        "Interpret",
        "Compare compatible measurements, identify limitations and obtain qualified structural assessment where necessary."
      ]
    ],
    "example": "A two-storey building in Ibadan has suspected cracking. The engineer records crack locations and selects tests to investigate; a low rebound result alone does not establish the cause.",
    "worked": "Direct UPV: measured path 300 mm divided by transit time 75 microseconds = 4.0 km/s. A reported median rebound of 36 is a rebound number, not automatically 36 MPa.",
    "terms": [
      [
        "Rebound number",
        "Instrument response related to surface hardness."
      ],
      [
        "UPV",
        "Speed of an ultrasonic pulse through material."
      ],
      [
        "Calibration",
        "Documented relationship or instrument verification."
      ],
      [
        "Core test",
        "Destructive sampling for laboratory testing, where justified."
      ]
    ],
    "mistakes": [
      "Converting every rebound number directly to MPa.",
      "Mixing different transmission geometries as equivalent."
    ],
    "safety": "Obtain a safe inspection plan. Do not enter a visibly unstable structure without professional clearance.",
    "quiz": [
      [
        "What is 300 mm / 75 microseconds?",
        "4.0 km/s."
      ],
      [
        "Can NDT alone certify structural safety?",
        "No."
      ]
    ]
  }
];
