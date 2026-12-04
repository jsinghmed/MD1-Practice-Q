// Medical Library topics: Subject > Topic > one article. Topics without "parts" group the medlib.js write-ups by section.
window.MEDTOPICS = [
 {
  "id": "carb-metabolism",
  "subj": "Biochemistry",
  "topic": "Carbohydrate & energy metabolism",
  "secs": [
   "Energy metabolism",
   "Carbohydrate metabolism",
   "Carbohydrate & energy metabolism"
  ],
  "replaced": [
   "citric-acid-cycle",
   "electron-transport"
  ],
  "overview": "Everything the body does with sugar, in one place: how it is digested and taken up, burned for ATP, stored as glycogen, remade in fasting, turned into NADPH, ribose and structural sugars, and what goes wrong at each step. Start with the map, then jump to any pathway from the contents.",
  "overviewFig": {
   "src": "figs/lib/carb-map.svg",
   "cap": "Where glucose can go."
  },
  "parts": [
   {
    "id": "basics",
    "title": "Carbohydrate basics",
    "tags": [
     "carbohydrate",
     "aldose",
     "ketose",
     "epimer",
     "anomer",
     "reducing sugar",
     "Benedict",
     "sucrose",
     "lactose",
     "starch",
     "glycogen",
     "glycoside"
    ],
    "body": "Carbohydrates are polyhydroxy aldehydes or ketones, and anything that yields them on hydrolysis. They are named twice: by carbon number (triose, pentose, hexose) and by the carbonyl group (aldose or ketose). Glyceraldehyde is the simplest aldose and dihydroxyacetone the simplest ketose.\n\n### Isomers\n- **Aldose–ketose isomers**: glucose and fructose share C6H12O6 but carry the carbonyl on C1 and C2.\n- **Epimers** differ at one carbon only: mannose is the C2 epimer of glucose, galactose the C4 epimer.\n- **Anomers** appear when the ring closes and C1 becomes a new chiral center (α and β). In solution they interconvert (mutarotation).\n- **D and L** forms are mirror images; human sugars are mostly D.\n\n### Disaccharides and polysaccharides\n| Sugar | Units and bond | Reducing? | Enzyme that splits it |\n| Maltose | glucose + glucose, α-1,4 | Yes | maltase |\n| Lactose | galactose + glucose, β-1,4 | Yes | lactase |\n| Sucrose | glucose + fructose, α-1,β-2 | No (both anomeric carbons tied up) | sucrase |\n| Starch (amylose, amylopectin) | glucose, α-1,4 with α-1,6 branches in amylopectin | Barely | amylases |\n| Glycogen | glucose, α-1,4 with frequent α-1,6 branches | Barely | phosphorylase and debranching enzyme |\n| Cellulose | glucose, β-1,4 | Barely | none in humans (dietary fiber) |\n\nA reducing sugar has a free anomeric carbon, so it reduces the copper in Benedict's reagent. A glucose oxidase strip detects glucose only. A positive Benedict test with a negative strip in urine therefore means a sugar other than glucose, such as galactose or fructose.",
    "figs": [
     {
      "src": "figs/lib/carb/glufru.jpg",
      "cap": "Glucose (aldose) and fructose (ketose)."
     },
     {
      "src": "figs/lib/carb/epimers.jpg",
      "cap": "Glucose, mannose, galactose and fructose compared carbon by carbon."
     },
     {
      "src": "figs/lib/carb/anomers.jpg",
      "cap": "Ring closure creates the α and β anomers."
     },
     {
      "src": "figs/lib/carb/deoxy.jpg",
      "cap": "Deoxyribose lacks the oxygen at C2."
     },
     {
      "src": "figs/lib/carb/glycoside.jpg",
      "cap": "O- and N-glycosidic bonds."
     },
     {
      "src": "figs/lib/carb/sucrose.jpg",
      "cap": "Sucrose: both anomeric carbons are in the bond, so it is non-reducing."
     },
     {
      "src": "figs/lib/carb/benedict.jpg",
      "cap": "Benedict's test: color tracks the amount of reducing sugar."
     },
     {
      "src": "figs/lib/carb/amylose.jpg",
      "cap": "Amylose: an unbranched α-1,4 chain."
     },
     {
      "src": "figs/lib/carb/glycogen.jpg",
      "cap": "α-1,4 chain and α-1,6 branch point."
     }
    ],
    "clin": [
     {
      "h": "Why urine testing can miss and catch sugars",
      "x": "An infant on milk whose urine is Benedict-positive but glucose-strip-negative should be assessed for galactosemia. Sucrose never turns Benedict positive because it cannot reduce copper."
     }
    ],
    "qs": [
     "fb1",
     "fb2",
     "fb3",
     "fb4",
     "fb5",
     "fb6",
     "fb7",
     "fb8",
     "fb9",
     "fb10",
     "fb11",
     "fb12",
     "fb13",
     "fb14",
     "fb15",
     "fb16",
     "fb17",
     "nfb122"
    ]
   },
   {
    "id": "digestion",
    "title": "Digestion, absorption and glucose transporters",
    "tags": [
     "amylase",
     "brush border",
     "SGLT1",
     "GLUT1",
     "GLUT2",
     "GLUT3",
     "GLUT4",
     "GLUT5",
     "lactose intolerance"
    ],
    "body": "Starch digestion starts with salivary amylase and is finished in the duodenum by pancreatic amylase, giving maltose, maltotriose and limit dextrins. Brush-border enzymes (maltase, sucrase–isomaltase, lactase) release monosaccharides, the only form that is absorbed.\n\n### Crossing the intestine\n- Glucose and galactose enter the enterocyte with sodium on **SGLT1** (secondary active transport).\n- Fructose enters by facilitated diffusion on **GLUT5**.\n- All three leave on the basolateral side through **GLUT2** into portal blood.\n\n### The glucose transporter family\n| Transporter | Main location | Km | What it is for |\n| GLUT1 | red cells, blood–brain barrier, most tissues | about 1 mM | steady basal uptake |\n| GLUT2 | liver, pancreatic β cells, basolateral gut and kidney | 15–20 mM | high capacity, both directions, glucose sensing |\n| GLUT3 | neurons, placenta, most tissues | about 1 mM | high-affinity basal uptake |\n| GLUT4 | skeletal muscle, heart, fat | about 5 mM | insulin-dependent uptake |\n| GLUT5 | small intestine, sperm | not for glucose | fructose |\n\nInsulin moves GLUT4 from intracellular vesicles to the membrane. Contracting muscle does the same without insulin, which is why exercise lowers blood glucose even in insulin resistance. Inside the cell glucose is immediately phosphorylated, which traps it and keeps the inward gradient.",
    "figs": [
     {
      "src": "figs/lib/carb/glut-table.jpg",
      "cap": "Glucose transporter family (from the glycolysis lecture)."
     }
    ],
    "clin": [
     {
      "h": "Lactose intolerance",
      "x": "Falling lactase activity leaves lactose in the lumen. It draws water (osmotic diarrhea) and is fermented by colonic bacteria (gas, cramps, acidic stool). The hydrogen breath test is positive; treatment is lactose restriction or lactase tablets."
     },
     {
      "h": "Oral rehydration",
      "x": "Glucose and sodium are carried together on SGLT1, and water follows. This is why rehydration solutions contain both."
     }
    ],
    "qs": [
     "b20",
     "b21",
     "b47",
     "b48",
     "nmb17",
     "nmb18"
    ]
   },
   {
    "id": "glycolysis",
    "title": "Glycolysis",
    "tags": [
     "glycolysis",
     "Embden-Meyerhof",
     "substrate-level phosphorylation",
     "net ATP",
     "GAPDH",
     "aldolase",
     "triose phosphate isomerase"
    ],
    "body": "Glycolysis splits one glucose into two pyruvate (or two lactate) in the **cytosol of every cell**. It is the major route of glucose oxidation, the only source of ATP in mature red cells, the main source when oxygen runs short, and a source of carbon skeletons (including glycerol 3-phosphate for triacylglycerol).\n\n### Two halves\n- **Investment**: glucose → glucose 6-phosphate → fructose 6-phosphate → fructose 1,6-bisphosphate. Two ATP are spent. Aldolase then cuts the sugar into glyceraldehyde 3-phosphate and dihydroxyacetone phosphate, and triose phosphate isomerase converts the second into the first.\n- **Payoff**, twice per glucose: glyceraldehyde 3-phosphate dehydrogenase makes 1,3-bisphosphoglycerate and NADH; phosphoglycerate kinase and pyruvate kinase make ATP by **substrate-level phosphorylation**.\n\n### Three irreversible steps\nHexokinase/glucokinase, phosphofructokinase-1 and pyruvate kinase. All control happens here, and gluconeogenesis has to go around each one.\n\n### Energy yield per glucose\n| Condition | ATP used | ATP made directly | NADH | Net, lecture values | Net, current textbook values |\n| Aerobic (to pyruvate) | 2 | 4 | 2 | 8 ATP (3 per NADH) | 7 ATP (2.5 per NADH; 5 with the glycerol phosphate shuttle) |\n| Anaerobic (to lactate) | 2 | 4 | 0 net | 2 ATP | 2 ATP |\n\n**Exam tip:** your lectures count 3 ATP per NADH and 2 per FADH2. Current textbooks and board-style items use 2.5 and 1.5. Check which set the question is using before you calculate.\n\n### Aerobic compared with anaerobic\nAerobic glycolysis ends in pyruvate, needs mitochondria to reoxidize NADH, and occurs in tissues with oxygen and mitochondria. Anaerobic glycolysis ends in lactate and supplies red cells, white cells, renal medulla, lens, cornea, testes and hard-working muscle.",
    "figs": [
     {
      "src": "figs/lib/carb/glycolysis-1.jpg",
      "cap": "Lecture figure: glucose to the triose phosphates."
     },
     {
      "src": "figs/lib/carb/glycolysis-2.jpg",
      "cap": "Lecture figure: triose phosphates to pyruvate."
     },
     {
      "src": "figs/lib/glycolysis-map.svg",
      "cap": "All ten steps with control points and inhibitors."
     }
    ],
    "clin": [
     {
      "h": "MODY-2 (glucokinase mutation)",
      "x": "Autosomal dominant. A weaker glucose sensor in the β cell raises the threshold for insulin release, giving mild, stable fasting hyperglycemia from childhood with a family history, normal weight and no ketosis. Usually no treatment is needed."
     },
     {
      "h": "Why fluoride tubes are used",
      "x": "Fluoride inhibits enolase, so cells in the sample stop consuming glucose before it is measured."
     }
    ],
    "qs": [
     "b19",
     "b22",
     "b24",
     "b25",
     "b38",
     "b39",
     "b42",
     "b43",
     "b44",
     "b46",
     "nmb126"
    ]
   },
   {
    "id": "glycolysis-control",
    "title": "Regulation of glycolysis",
    "tags": [
     "hexokinase",
     "glucokinase",
     "GKRP",
     "phosphofructokinase-1",
     "fructose 2,6-bisphosphate",
     "PFK-2",
     "pyruvate kinase",
     "insulin",
     "glucagon"
    ],
    "body": "Glycolysis is controlled in three ways: allosteric effectors (seconds), phosphorylation (minutes) and induction or repression of enzyme synthesis (hours to days).\n\n### Hexokinase and glucokinase\n| Feature | Hexokinase I–III | Glucokinase (hexokinase IV) |\n| Where | most tissues | liver, pancreatic β cells, hypothalamic neurons |\n| Km for glucose | low (works even when glucose is low) | high (works after a meal) |\n| Vmax | low | high |\n| Inhibited by glucose 6-phosphate | yes | no |\n| Inducible | no | yes, by insulin; repressed by glucagon |\n\nIn the liver, **glucokinase regulatory protein** holds glucokinase inactive in the nucleus. Fructose 6-phosphate favors this; glucose releases the enzyme.\n\n### Phosphofructokinase-1, the rate-limiting step\n- Activated by AMP and fructose 2,6-bisphosphate.\n- Inhibited by ATP and citrate (energy and building blocks are plentiful).\n\n### Fructose 2,6-bisphosphate, the hormonal switch\nOne bifunctional protein has two activities: PFK-2 makes fructose 2,6-bisphosphate and FBPase-2 destroys it. In the fed state insulin leaves the protein dephosphorylated, PFK-2 is on, the signal rises and PFK-1 runs. In fasting, glucagon raises cAMP, protein kinase A phosphorylates the protein, FBPase-2 takes over, the signal falls, glycolysis slows and gluconeogenesis is released.\n\n### Pyruvate kinase\n- Activated by fructose 1,6-bisphosphate (feed-forward).\n- Inhibited by ATP and alanine.\n- In liver, glucagon → protein kinase A phosphorylates and inactivates it, saving phosphoenolpyruvate for gluconeogenesis.\n\nInsulin induces glucokinase, PFK-1 and pyruvate kinase; glucagon represses them and does the reverse to the gluconeogenic enzymes.",
    "figs": [
     {
      "src": "figs/lib/carb/gkrp.jpg",
      "cap": "Glucokinase and its regulatory protein."
     },
     {
      "src": "figs/lib/carb/insulin-glucagon.jpg",
      "cap": "Insulin induces, and glucagon represses, the key glycolytic enzymes in liver."
     }
    ],
    "clin": [
     {
      "h": "Hypoxia and the energy charge",
      "x": "When ATP falls and AMP rises, PFK-1 speeds up at once. This is the fastest way a cell raises glycolytic flux when oxygen is cut off."
     }
    ],
    "qs": [
     "b23",
     "b40",
     "nmb19"
    ]
   },
   {
    "id": "rbc",
    "title": "Red cells: 2,3-BPG, pyruvate kinase deficiency and inhibitors",
    "tags": [
     "2,3-BPG",
     "Rapoport-Luebering shunt",
     "pyruvate kinase deficiency",
     "hemolytic anemia",
     "arsenate",
     "iodoacetamide",
     "fluoride"
    ],
    "body": "A mature red cell has no mitochondria. Each glucose gives a net 2 ATP and no net NADH, because lactate dehydrogenase spends the NADH to regenerate NAD⁺. That ATP runs the ion pumps that keep the cell flexible.\n\n### The Rapoport–Luebering shunt\nBisphosphoglycerate mutase turns 1,3-bisphosphoglycerate into **2,3-bisphosphoglycerate**, which a phosphatase returns to 3-phosphoglycerate. The detour skips phosphoglycerate kinase, so that ATP is given up. In exchange, 2,3-BPG binds deoxyhemoglobin, lowers its oxygen affinity and unloads oxygen in tissues. Levels rise with altitude, chronic hypoxia and anemia. Fetal hemoglobin binds it weakly, so it holds oxygen more tightly than adult hemoglobin.\n\n### Inhibitors\n| Inhibitor | Target | Result |\n| Iodoacetamide / iodoacetate | the SH group of glyceraldehyde 3-phosphate dehydrogenase | glycolysis stops; upstream intermediates pile up |\n| Pentavalent arsenate | competes with phosphate at the same enzyme | the unstable arseno-compound breaks down to 3-phosphoglycerate; flux continues but the net ATP from glycolysis is zero |\n| Fluoride | enolase | glycolysis stops; used in glucose collection tubes |\n\nDo not mix up **arsenate** (this effect) with **arsenite**, which binds lipoic acid in pyruvate dehydrogenase.",
    "figs": [
     {
      "src": "figs/lib/carb/bpg-shunt.jpg",
      "cap": "The Rapoport–Luebering shunt of red cells."
     }
    ],
    "clin": [
     {
      "h": "Pyruvate kinase deficiency",
      "x": "The commonest glycolytic enzyme defect causing hemolytic anemia (autosomal recessive). Too little ATP lets potassium and water leak out, red cells stiffen and the spleen removes them: normocytic anemia, jaundice and splenomegaly from childhood, with echinocytes and no Heinz bodies. 2,3-BPG builds up upstream and shifts the oxygen curve right, so the anemia is often better tolerated than the hemoglobin suggests. Severe cases need folate and transfusion."
     }
    ],
    "qs": [
     "b11",
     "b41",
     "nmb112",
     "nmb113"
    ]
   },
   {
    "id": "lactate",
    "title": "Fates of pyruvate, lactate and lactic acidosis",
    "tags": [
     "pyruvate",
     "lactate",
     "LDH",
     "lactic acidosis",
     "alanine",
     "oxaloacetate",
     "ethanol fermentation",
     "oxygen debt"
    ],
    "body": "Pyruvate is the branch point of carbohydrate metabolism.\n\n| Product | Enzyme | When |\n| Lactate | lactate dehydrogenase | oxygen short or no mitochondria; regenerates NAD⁺ |\n| Acetyl CoA | pyruvate dehydrogenase (irreversible) | aerobic oxidation or fat synthesis |\n| Oxaloacetate | pyruvate carboxylase (biotin) | gluconeogenesis and refilling the TCA cycle |\n| Alanine | alanine aminotransferase (B6) | carrying nitrogen from muscle to liver |\n| Ethanol | pyruvate decarboxylase, then alcohol dehydrogenase | yeast and some microbes, not humans |\n\n### What happens to lactate\nIn exercising muscle the NADH/NAD⁺ ratio climbs, lactate is made, intracellular pH falls (contributing to cramps and fatigue) and lactate leaves in the blood. Heart muscle takes it up, turns it back into pyruvate and burns it. Liver turns it into glucose or oxidizes it.",
    "figs": [
     {
      "src": "figs/lib/carb/pyruvate-fates.jpg",
      "cap": "The fates of pyruvate and acetyl CoA."
     }
    ],
    "clin": [
     {
      "h": "Lactic acidosis",
      "x": "Shock, myocardial infarction, pulmonary embolism or major bleeding starve tissues of oxygen. NADH cannot be reoxidized, pyruvate is pushed to lactate and a high anion gap metabolic acidosis follows. Serial lactate levels measure oxygen debt and track recovery."
     },
     {
      "h": "Using the lactate to pyruvate ratio",
      "x": "A high ratio points to a redox problem (hypoxia, respiratory chain defect, cyanide). A normal ratio with both raised points to pyruvate dehydrogenase or pyruvate carboxylase deficiency."
     }
    ],
    "qs": [
     "b45"
    ]
   },
   {
    "id": "pdh",
    "title": "Pyruvate dehydrogenase complex",
    "tags": [
     "pyruvate dehydrogenase",
     "thiamine",
     "lipoic acid",
     "FAD",
     "NAD",
     "coenzyme A",
     "PDH kinase",
     "PDH phosphatase",
     "arsenite",
     "PDH deficiency",
     "Wernicke"
    ],
    "body": "In the mitochondrial matrix pyruvate is oxidatively decarboxylated to acetyl CoA: pyruvate + CoA + NAD⁺ → acetyl CoA + CO2 + NADH (ΔG°′ about −33 kJ/mol). The step is irreversible, which is why acetyl CoA from fatty acids can never become glucose.\n\n### Three enzymes, five coenzymes\n| Component | Enzyme | Coenzymes |\n| E1 | pyruvate dehydrogenase (decarboxylase) | thiamine pyrophosphate |\n| E2 | dihydrolipoyl transacetylase | lipoic acid, coenzyme A |\n| E3 | dihydrolipoyl dehydrogenase | FAD, NAD⁺ |\n\nThe same five serve α-ketoglutarate dehydrogenase and branched-chain α-ketoacid dehydrogenase.\n\n### Regulation\n- **Product inhibition**: acetyl CoA inhibits E2; NADH inhibits E3.\n- **PDH kinase** phosphorylates and switches the complex **off**; it is stimulated by ATP, acetyl CoA and NADH and inhibited by pyruvate, ADP and NAD⁺.\n- **PDH phosphatase** switches it **on**; Ca²⁺ (contracting muscle) and insulin (fat) stimulate it.",
    "figs": [
     {
      "src": "figs/crs/tca-pdh-complex.jpg",
      "cap": "The complex and its coenzymes."
     },
     {
      "src": "figs/crs/tca-pdh-regulation.jpg",
      "cap": "Control by products and by phosphorylation."
     }
    ],
    "clin": [
     {
      "h": "PDH deficiency",
      "x": "Most often X-linked (E1α). Infants have lactic acidosis worse after carbohydrate, high pyruvate and alanine, a normal lactate to pyruvate ratio and neurologic disease. A ketogenic diet supplies acetyl CoA without pyruvate; thiamine and lipoic acid are tried, and dichloroacetate inhibits the kinase."
     },
     {
      "h": "Arsenite poisoning",
      "x": "Binds the two thiol groups of lipoic acid and blocks both pyruvate and α-ketoglutarate dehydrogenase."
     },
     {
      "h": "Thiamine before glucose",
      "x": "In a thiamine-deficient patient (alcohol use, malnutrition), a glucose load raises demand on thiamine-dependent enzymes and can precipitate Wernicke encephalopathy."
     }
    ],
    "qs": [
     "cbr309",
     "cbr310",
     "cbr311",
     "cbr312",
     "cbr313",
     "cbr314",
     "cbr315",
     "cbr316",
     "cbr331",
     "cbr332",
     "cbr333",
     "cbr334",
     "cbr335",
     "cbr336",
     "cbr337",
     "cbr338",
     "cbr350",
     "cbr351",
     "ncb182",
     "ncb183",
     "ncb184",
     "nmb110",
     "nmb111"
    ]
   },
   {
    "id": "tca",
    "title": "Citric acid (TCA, Krebs) cycle",
    "tags": [
     "citric acid cycle",
     "Krebs",
     "isocitrate dehydrogenase",
     "alpha-ketoglutarate dehydrogenase",
     "succinate dehydrogenase",
     "fluoroacetate",
     "malonate",
     "anaplerotic",
     "amphibolic"
    ],
    "body": "The cycle runs in the mitochondrial matrix and is the shared final path for carbohydrate, fat and protein. Each acetyl CoA gives **2 CO2, 3 NADH, 1 FADH2 and 1 GTP**.\n\n| Step | Enzyme | Yield or note |\n| Oxaloacetate + acetyl CoA → citrate | citrate synthase | irreversible |\n| Citrate → isocitrate | aconitase | blocked by fluorocitrate |\n| Isocitrate → α-ketoglutarate | isocitrate dehydrogenase | NADH, CO2; rate-limiting |\n| α-Ketoglutarate → succinyl CoA | α-ketoglutarate dehydrogenase | NADH, CO2; same five coenzymes as PDH |\n| Succinyl CoA → succinate | succinate thiokinase | GTP by substrate-level phosphorylation |\n| Succinate → fumarate | succinate dehydrogenase | FADH2; also complex II, in the inner membrane |\n| Fumarate → malate | fumarase | adds water |\n| Malate → oxaloacetate | malate dehydrogenase | NADH |\n\n**ATP per acetyl CoA:** 12 with lecture values (3 per NADH, 2 per FADH2), 10 with current textbook values. Complete oxidation of one glucose: 38 with lecture values, 30–32 with current ones.\n\n### Regulation\n- Citrate synthase: inhibited by citrate, NADH and succinyl CoA.\n- **Isocitrate dehydrogenase**: stimulated by ADP and Ca²⁺; inhibited by ATP and NADH.\n- α-Ketoglutarate dehydrogenase: inhibited by succinyl CoA, NADH and high energy charge; not controlled by phosphorylation.\n\n### Amphibolic: it builds as well as burns\n- Citrate leaves for fatty acid and cholesterol synthesis.\n- α-Ketoglutarate gives glutamate; oxaloacetate gives aspartate and glucose.\n- Succinyl CoA starts heme synthesis.\n\n### Anaplerosis: refilling the cycle\nPyruvate carboxylase (biotin, activated by acetyl CoA) is the key reaction. Odd-chain fatty acids, isoleucine, methionine and valine enter as succinyl CoA; glutamate as α-ketoglutarate; aspartate as oxaloacetate; phenylalanine and tyrosine as fumarate.",
    "figs": [
     {
      "src": "figs/crs/tca-cycle.jpg",
      "cap": "Reactions and stoichiometry."
     },
     {
      "src": "figs/lib/tca-wheel.svg",
      "cap": "Yield, rate-limiting enzyme and classic inhibitors."
     },
     {
      "src": "figs/crs/tca-amphibolic.jpg",
      "cap": "The amphibolic role of the cycle."
     }
    ],
    "clin": [
     {
      "h": "Poisons of the cycle",
      "x": "Fluoroacetate becomes fluorocitrate and blocks aconitase, so citrate accumulates. Malonate competes with succinate at succinate dehydrogenase (more succinate overcomes it). Arsenite blocks α-ketoglutarate dehydrogenase."
     },
     {
      "h": "Hyperammonemia",
      "x": "Excess ammonia pulls α-ketoglutarate into glutamate, draining the cycle and lowering brain ATP."
     }
    ],
    "qs": [
     "cbr317",
     "cbr318",
     "cbr319",
     "cbr320",
     "cbr321",
     "cbr322",
     "cbr323",
     "cbr324",
     "cbr325",
     "cbr326",
     "cbr339",
     "cbr340",
     "cbr341",
     "cbr342",
     "cbr343",
     "cbr344",
     "cbr345",
     "cbr346",
     "cbr347",
     "cbr352",
     "cbr353",
     "ncb185",
     "ncb186",
     "ncb187",
     "ncb188"
    ]
   },
   {
    "id": "shuttles",
    "title": "Getting cytosolic NADH into mitochondria",
    "tags": [
     "malate-aspartate shuttle",
     "glycerol 3-phosphate shuttle",
     "NADH shuttle"
    ],
    "body": "The inner mitochondrial membrane does not let NADH through, so only its electrons are carried across.\n\n| Shuttle | Where it dominates | Delivers to | ATP per NADH (lecture / current) |\n| Malate–aspartate | liver, heart, kidney | matrix NADH → complex I | 3 / 2.5 |\n| Glycerol 3-phosphate | skeletal muscle, brain | FADH2 → coenzyme Q, skipping complex I | 2 / 1.5 |\n\nIn the malate–aspartate shuttle, cytosolic oxaloacetate takes the electrons to become malate, malate crosses, and is reoxidized inside; aspartate carries the carbon back out. In the glycerol phosphate shuttle, dihydroxyacetone phosphate is reduced to glycerol 3-phosphate, which an inner-membrane FAD enzyme reoxidizes.",
    "figs": [
     {
      "src": "figs/crs/tca-mas-shuttle.jpg",
      "cap": "Malate–aspartate shuttle."
     },
     {
      "src": "figs/crs/tca-gp-shuttle.jpg",
      "cap": "Glycerol 3-phosphate shuttle."
     }
    ],
    "clin": [],
    "qs": [
     "cbr348",
     "cbr349",
     "ncb189"
    ]
   },
   {
    "id": "etc",
    "title": "Electron transport and oxidative phosphorylation",
    "tags": [
     "electron transport chain",
     "complex I",
     "complex IV",
     "coenzyme Q",
     "cytochrome c",
     "chemiosmotic",
     "ATP synthase",
     "uncoupler",
     "DNP",
     "UCP-1",
     "cyanide",
     "carbon monoxide",
     "rotenone",
     "antimycin",
     "oligomycin",
     "atractyloside",
     "Leigh syndrome"
    ],
    "body": "The chain sits in the inner mitochondrial membrane. Electrons move from the most negative reduction potential to the most positive (NAD⁺/NADH −0.32 V to ½O2/H2O +0.82 V), releasing free energy (ΔG°′ = −nFΔE0′).\n\n| Complex | Name and carriers | Protons pumped |\n| I | NADH dehydrogenase: FMN, Fe-S | yes (4) |\n| II | succinate dehydrogenase: FAD, Fe-S | none |\n| Coenzyme Q | lipid-soluble isoprenoid carrier from I and II to III | |\n| III | cytochrome b, Fe-S, cytochrome c1 | yes (4) |\n| Cytochrome c | water-soluble carrier from III to IV | |\n| IV | cytochromes a and a3 with two copper centers; reduces O2 to water | yes (2) |\n| V | ATP synthase: F0 channel, F1 catalytic head | protons flow back |\n\n### Chemiosmotic coupling\nPumping creates a proton gradient. Protons return through F0, F1 turns and ATP is made. Because the two are coupled, oxygen use rises when ADP is supplied (respiratory control). Oxidative phosphorylation makes about 90% of cellular ATP.\n\n### Inhibitors and uncouplers\n| Agent | Site | Oxygen use | ATP synthesis |\n| Rotenone, amytal | complex I (succinate still works) | falls | falls |\n| Malonate, carboxin | complex II | falls with succinate | falls |\n| Antimycin A | complex III | falls | falls |\n| Cyanide, CO, azide, H2S | complex IV | falls | falls |\n| Oligomycin | F0 of ATP synthase | falls | falls |\n| Atractyloside | ADP/ATP translocase | falls | falls |\n| 2,4-Dinitrophenol, aspirin overdose, UCP-1 | carry protons across the membrane | **rises** | falls; energy appears as heat |\n\nOn an oxygen electrode, adding an uncoupler restores oxygen use after oligomycin, but not after a chain inhibitor.",
    "figs": [
     {
      "src": "figs/crs/etc-chain.jpg",
      "cap": "Complexes and their carriers."
     },
     {
      "src": "figs/crs/etc-mitchell.jpg",
      "cap": "Mitchell hypothesis: pumping and ATP synthesis."
     },
     {
      "src": "figs/crs/etc-redox.jpg",
      "cap": "Redox potentials set the order."
     },
     {
      "src": "figs/lib/etc-oxygraph.svg",
      "cap": "Oxygen electrode traces."
     }
    ],
    "clin": [
     {
      "h": "Cyanide and carbon monoxide",
      "x": "Both block complex IV: venous blood stays oxygen-rich and lactate rises. CO also binds hemoglobin, so oxygen content falls while PO2 is normal. Treatment: hydroxocobalamin, or nitrite plus thiosulfate, for cyanide; 100% or hyperbaric oxygen for CO."
     },
     {
      "h": "Brown fat",
      "x": "UCP-1 lets protons bypass ATP synthase, giving newborns heat without shivering."
     },
     {
      "h": "Statins and coenzyme Q",
      "x": "Lower mevalonate reduces coenzyme Q synthesis, one proposed cause of statin myopathy."
     },
     {
      "h": "Leigh syndrome and apoptosis",
      "x": "Defects of oxidative phosphorylation (often maternally inherited mitochondrial DNA) cause lactic acidosis with symmetric basal ganglia and brainstem lesions. Cytochrome c released into the cytosol triggers apoptosis."
     }
    ],
    "qs": [
     "cbr327",
     "cbr328",
     "cbr329",
     "cbr330",
     "cbr354",
     "cbr355",
     "cbr356",
     "cbr357",
     "cbr358",
     "cbr359",
     "cbr360",
     "cbr361",
     "cbr362",
     "cbr363",
     "cbr364",
     "cbr365",
     "cbr366",
     "cbr367",
     "cbr368",
     "cbr369",
     "cbr370",
     "cbr371",
     "cbr372",
     "cbr373",
     "cbr374",
     "cbr375",
     "ncb190",
     "ncb191",
     "ncb192",
     "ncb193",
     "ncb194",
     "ncb195",
     "ncb196",
     "ncb197"
    ]
   },
   {
    "id": "gluconeogenesis",
    "title": "Gluconeogenesis",
    "tags": [
     "gluconeogenesis",
     "pyruvate carboxylase",
     "PEP carboxykinase",
     "fructose 1,6-bisphosphatase",
     "glucose 6-phosphatase",
     "biotin",
     "glucogenic",
     "alcohol hypoglycemia"
    ],
    "body": "Gluconeogenesis makes new glucose from non-carbohydrate carbon. It runs mainly in **liver**, and in kidney cortex (increasingly in long fasting), using mitochondria, cytosol and endoplasmic reticulum. It keeps the brain and red cells supplied once liver glycogen runs low.\n\n### Substrates\n- Lactate (red cells, working muscle).\n- Glycerol from fat breakdown (needs liver glycerol kinase).\n- Glucogenic amino acids, chiefly alanine and glutamine.\n- Propionyl CoA from odd-chain fatty acids, valine, isoleucine and methionine.\n- **Not** even-chain fatty acids: acetyl CoA gives no net glucose. Leucine and lysine are purely ketogenic.\n\n### Four enzymes bypass three irreversible steps\n| Glycolytic step bypassed | Gluconeogenic enzyme | Where | Needs |\n| Pyruvate kinase (1) | pyruvate carboxylase | mitochondria | biotin, ATP; absolutely requires acetyl CoA |\n| Pyruvate kinase (2) | PEP carboxykinase | cytosol and mitochondria | GTP |\n| Phosphofructokinase-1 | fructose 1,6-bisphosphatase (rate-limiting) | cytosol | inhibited by AMP and fructose 2,6-bisphosphate |\n| Hexokinase/glucokinase | glucose 6-phosphatase | endoplasmic reticulum of liver and kidney | absent in muscle |\n\nOxaloacetate cannot cross the inner membrane, so it leaves as malate (which also exports the NADH needed later) or as aspartate.\n\n**Cost per glucose from 2 pyruvate:** 4 ATP, 2 GTP and 2 NADH. Fatty acid oxidation pays this bill and supplies the acetyl CoA that activates pyruvate carboxylase while it inhibits pyruvate dehydrogenase.\n\n### Hormones\nGlucagon and cortisol induce PEP carboxykinase, fructose 1,6-bisphosphatase and glucose 6-phosphatase; insulin represses them. Glucagon also lowers fructose 2,6-bisphosphate and inactivates liver pyruvate kinase, so glycolysis and gluconeogenesis do not run against each other.",
    "figs": [
     {
      "src": "figs/lib/gluconeogenesis-map.svg",
      "cap": "The bypass steps, entry points and control."
     },
     {
      "src": "figs/lib/carb/fuel-timeline.jpg",
      "cap": "When gluconeogenesis takes over blood glucose supply."
     }
    ],
    "clin": [
     {
      "h": "Alcohol-induced hypoglycemia",
      "x": "Ethanol oxidation floods the liver with NADH. Pyruvate is driven to lactate and oxaloacetate to malate, so gluconeogenesis starves. Once glycogen is gone (fasting drinker), hypoglycemia follows."
     },
     {
      "h": "Fat oxidation defects",
      "x": "Without β-oxidation (MCAD or carnitine defects) there is no ATP or acetyl CoA to drive gluconeogenesis: fasting hypoketotic hypoglycemia."
     },
     {
      "h": "Biotin or pyruvate carboxylase deficiency",
      "x": "Fasting hypoglycemia with lactic acidosis."
     }
    ],
    "qs": [
     "nfb116"
    ]
   },
   {
    "id": "cycles",
    "title": "Cycles that link organs: Cori, glucose–alanine and substrate cycles",
    "tags": [
     "Cori cycle",
     "glucose-alanine cycle",
     "futile cycle",
     "substrate cycle"
    ],
    "body": "### Cori cycle (lactate)\nMuscle and red cells turn glucose into lactate and gain 2 ATP. Liver rebuilds glucose from that lactate and spends 6 ATP equivalents. The cycle moves the energy cost from muscle to liver, so the body as a whole loses 4 ATP per turn.\n\n### Glucose–alanine cycle\nMuscle transaminates pyruvate to alanine, which carries both carbon and nitrogen to the liver. The liver sends the nitrogen to the urea cycle and the carbon back out as glucose.\n\n### Substrate cycles\nPairs such as phosphofructokinase-1 and fructose 1,6-bisphosphatase would simply burn ATP if both ran freely. Reciprocal control by fructose 2,6-bisphosphate, AMP and hormones keeps one on while the other is off; a small amount of cycling sharpens the response. The same logic applies to glycogen synthase and phosphorylase.\n\n### Other cycles in this topic\nThe TCA cycle, the Rapoport–Luebering shunt, the NADH shuttles and the pentose phosphate pathway each have their own section.",
    "figs": [],
    "clin": [],
    "qs": [
     "nmb114"
    ]
   },
   {
    "id": "glycogen",
    "title": "Glycogen synthesis and breakdown",
    "tags": [
     "glycogen",
     "glycogenesis",
     "glycogenolysis",
     "glycogen synthase",
     "glycogen phosphorylase",
     "glycogenin",
     "UDP-glucose",
     "branching enzyme",
     "debranching enzyme"
    ],
    "body": "Glycogen is a large branched glucose polymer stored as cytosolic granules. Chains are α-1,4 linked with an α-1,6 branch about every 8–14 residues. Branching makes many ends, so synthesis and breakdown are fast.\n\n| Store | Amount | Purpose |\n| Liver | about 100 g (about 10% of its weight) | keeps blood glucose up |\n| Skeletal muscle | about 400 g (1–2% of its weight) | fuel for its own contraction |\n\n### Synthesis (glycogenesis)\n- Glucose 6-phosphate → glucose 1-phosphate (phosphoglucomutase).\n- Glucose 1-phosphate + UTP → **UDP-glucose**, the activated donor (UDP-glucose pyrophosphorylase).\n- **Glycogenin** primes a new chain on itself.\n- **Glycogen synthase** (rate-limiting) adds α-1,4 residues.\n- **Branching enzyme** (α-1,4 → α-1,6 transglucosidase): once a chain is about 11–12 long, it moves a block of 6–8 residues to make a branch at least 4 residues from its neighbor.\n\n### Breakdown (glycogenolysis)\n- **Glycogen phosphorylase** (rate-limiting, needs pyridoxal phosphate) releases glucose 1-phosphate from the ends until 4 residues remain before a branch.\n- **Debranching enzyme**, one protein with two activities: a transferase moves 3 residues to another chain, then α-1,6-glucosidase releases the branch residue as **free glucose**.\n- Glucose 1-phosphate and free glucose come off in a ratio of about 8 or 9 to 1.\n- Phosphoglucomutase makes glucose 6-phosphate.\n\n### The fate of glucose 6-phosphate\nLiver moves it into the endoplasmic reticulum on a translocase, where **glucose 6-phosphatase** frees glucose for the blood. Muscle lacks that enzyme and sends it into glycolysis.\n\n### Lysosomes\nA small share of glycogen is always digested in lysosomes by acid α-1,4-glucosidase (acid maltase).",
    "figs": [
     {
      "src": "figs/lib/carb/glycogen-branches.jpg",
      "cap": "A branched glycogen molecule around glycogenin."
     },
     {
      "src": "figs/lib/carb/glycogen-bonds.jpg",
      "cap": "α-1,4 and α-1,6 linkages."
     },
     {
      "src": "figs/lib/carb/branching.jpg",
      "cap": "Synthase and branching enzyme working in turn."
     },
     {
      "src": "figs/lib/carb/debranching.jpg",
      "cap": "Phosphorylase, transferase and α-1,6-glucosidase."
     },
     {
      "src": "figs/lib/carb/g6p-liver-muscle.jpg",
      "cap": "Liver releases glucose; muscle uses it."
     },
     {
      "src": "figs/lib/glycogen-map.svg",
      "cap": "Both directions, with the storage diseases placed on the map."
     }
    ],
    "clin": [],
    "qs": [
     "b6",
     "b29",
     "b33",
     "b49"
    ]
   },
   {
    "id": "glycogen-control",
    "title": "Regulation of glycogen metabolism",
    "tags": [
     "glycogen regulation",
     "protein kinase A",
     "phosphorylase kinase",
     "protein phosphatase 1",
     "calcium",
     "calmodulin",
     "AMP",
     "epinephrine",
     "glucagon",
     "insulin"
    ],
    "body": "The two rate-limiting enzymes are controlled together and in opposite directions.\n\n### Covalent modification\nGlucagon (liver) or epinephrine (liver and muscle) → adenylyl cyclase → cAMP → **protein kinase A**. PKA phosphorylates glycogen synthase (**off**) and phosphorylase kinase (**on**), which phosphorylates phosphorylase (**on**). Insulin activates **protein phosphatase 1**, which strips those phosphates and reverses everything. Phosphodiesterase removes cAMP.\n\nRule of thumb: in fasting, enzymes are phosphorylated; breakdown enzymes work that way and synthesis enzymes do not.\n\n### Allosteric control\n- Glycogen synthase: activated by glucose 6-phosphate.\n- Muscle phosphorylase: activated by AMP; inhibited by ATP and glucose 6-phosphate.\n- Liver phosphorylase: inhibited by free glucose.\n- Muscle phosphorylase kinase: Ca²⁺ binds its calmodulin subunit and activates it without phosphorylation.\n\n### Liver and muscle differ\n| Question | Liver | Muscle |\n| Responds to glucagon? | yes | no (no receptor) |\n| AMP activates phosphorylase? | no meaningful effect | yes |\n| Ca²⁺ signal | from α1-adrenergic stimulation | from the sarcoplasmic reticulum on nerve stimulation |\n| Glucose inhibits phosphorylase? | yes | not physiologically |\n| Releases free glucose? | yes | no |",
    "figs": [
     {
      "src": "figs/lib/carb/glycogen-cascade.jpg",
      "cap": "The phosphorylation cascade with the calcium and AMP effects."
     },
     {
      "src": "figs/lib/glycogen-regulation.svg",
      "cap": "One phosphate switch, two opposite results."
     }
    ],
    "clin": [
     {
      "h": "Insulin deficiency",
      "x": "Without insulin, protein phosphatase 1 stays underactive while glucagon is unopposed: liver glycogen keeps being broken down and is poorly rebuilt, adding to fasting and after-meal hyperglycemia."
     }
    ],
    "qs": [
     "b2",
     "b3",
     "b26",
     "b28",
     "b30",
     "b50",
     "b52",
     "nmb125"
    ]
   },
   {
    "id": "gsd",
    "title": "Glycogen storage diseases",
    "tags": [
     "von Gierke",
     "Pompe",
     "Cori",
     "Andersen",
     "McArdle",
     "Hers",
     "Tarui",
     "GSD",
     "second wind",
     "cornstarch"
    ],
    "body": "Inherited defects of glycogen synthesis or breakdown. Ask two questions: **liver or muscle?** and **is the glycogen structure normal?**\n\n| Type | Disease | Missing enzyme | Tissue | Glycogen | Signature |\n| Ia / Ib | von Gierke | glucose 6-phosphatase / its translocase | liver, kidney | normal, increased | severe fasting hypoglycemia, lactic acidosis, high uric acid and lipids, big liver and kidneys, doll-like face; Ib adds neutropenia |\n| II | Pompe | lysosomal acid α-glucosidase | all, mainly heart and muscle | normal, in lysosomes | cardiomegaly, hypotonia, early death; glucose normal |\n| III | Cori | debranching enzyme | liver, muscle | short outer branches (limit dextrin) | milder hypoglycemia, normal lactate and uric acid, high CK |\n| IV | Andersen | branching enzyme | liver, spleen | long chains, few branches | cirrhosis and liver failure in early childhood; hypoglycemia is not an early feature |\n| V | McArdle | muscle phosphorylase | skeletal muscle | normal, increased | exercise cramps, myoglobinuria, no rise in lactate, second wind |\n| VI | Hers | liver phosphorylase | liver | normal, increased | hepatomegaly, mild hypoglycemia |\n| VII | Tarui | muscle phosphofructokinase | muscle, red cells | increased | like McArdle, plus some hemolysis |\n\n### Why von Gierke disease looks the way it does\nGlucose 6-phosphate cannot be dephosphorylated, so neither glycogenolysis nor gluconeogenesis releases glucose. The trapped sugar spills into glycolysis (lactate), the pentose phosphate pathway (purines, then uric acid), fat synthesis (triglycerides) and glycogen. Phosphate tied up in sugar phosphates adds to purine breakdown. Treatment: frequent feeds, uncooked cornstarch, and limiting fructose and galactose.",
    "figs": [
     {
      "src": "figs/lib/carb/von-gierke.jpg",
      "cap": "Clinical picture of von Gierke disease."
     },
     {
      "src": "figs/lib/glycogen-map.svg",
      "cap": "Where each type blocks the pathway."
     }
    ],
    "clin": [
     {
      "h": "McArdle second wind",
      "x": "After a few minutes of rest or slow exercise, blood-borne glucose and fatty acids arrive and tolerance improves. A forearm exercise test raises ammonia but not lactate."
     },
     {
      "h": "Pompe treatment",
      "x": "Enzyme replacement with recombinant acid α-glucosidase."
     }
    ],
    "qs": [
     "b1",
     "b4",
     "b5",
     "b27",
     "b31",
     "b32",
     "b51",
     "nmb11",
     "nmb12",
     "nmb13",
     "nmb14"
    ]
   },
   {
    "id": "ppp",
    "title": "Pentose phosphate pathway (HMP shunt)",
    "tags": [
     "pentose phosphate pathway",
     "PPP",
     "HMP shunt",
     "G6PD deficiency",
     "NADPH",
     "ribose 5-phosphate",
     "transketolase",
     "transaldolase",
     "glutathione",
     "Heinz bodies",
     "bite cells"
    ],
    "body": "A cytosolic branch from glucose 6-phosphate that makes **NADPH** and **ribose 5-phosphate**. It neither uses nor makes ATP. It is busiest in liver, lactating breast, adipose tissue, adrenal cortex, gonads and red cells.\n\n### Oxidative phase (irreversible)\n- **Glucose 6-phosphate dehydrogenase** (rate-limiting): makes NADPH. Induced by insulin, inhibited by NADPH.\n- Lactonase opens the ring.\n- 6-Phosphogluconate dehydrogenase: second NADPH, releases CO2, gives ribulose 5-phosphate.\n\n### Non-oxidative phase (reversible)\nIsomerase and epimerase make ribose 5-phosphate and xylulose 5-phosphate. **Transketolase** (needs thiamine pyrophosphate, moves 2 carbons) and **transaldolase** (moves 3 carbons) convert surplus pentoses to fructose 6-phosphate and glyceraldehyde 3-phosphate. Run backward, this phase makes ribose without making NADPH, which dividing cells use.\n\n### Matching the pathway to the need\n| The cell needs | What runs |\n| NADPH and ribose | oxidative phase, stopping at ribose 5-phosphate |\n| mostly NADPH | oxidative phase, pentoses recycled to glucose 6-phosphate |\n| mostly ribose | non-oxidative phase from glycolytic intermediates |\n| NADPH and ATP | oxidative phase, pentoses continue down glycolysis |\n\n### What NADPH does\n- Fatty acid, cholesterol and steroid synthesis.\n- Keeps glutathione reduced (glutathione reductase), so glutathione peroxidase (selenium) can destroy hydrogen peroxide.\n- Cytochrome P450 reactions.\n- NADPH oxidase for the phagocyte respiratory burst.\n- Nitric oxide synthase.",
    "figs": [
     {
      "src": "figs/lib/hmp-shunt.svg",
      "cap": "Oxidative and non-oxidative phases."
     }
    ],
    "clin": [
     {
      "h": "G6PD deficiency",
      "x": "X-linked recessive. Red cells have no other source of NADPH, so oxidants (infection, fava beans, primaquine, dapsone, sulfonamides, nitrofurantoin, rasburicase) denature hemoglobin into Heinz bodies; the spleen takes bites out of cells (bite cells). Episodic hemolysis with jaundice and dark urine. The trait protects against falciparum malaria. Testing during an episode can look falsely normal because young cells survive."
     },
     {
      "h": "Chronic granulomatous disease",
      "x": "NADPH oxidase is defective: recurrent infections with catalase-positive organisms."
     },
     {
      "h": "Thiamine status",
      "x": "Low red cell transketolase activity that corrects with added thiamine pyrophosphate shows deficiency."
     }
    ],
    "qs": [
     "cbr31",
     "cbr26"
    ]
   },
   {
    "id": "uronic",
    "title": "Uronic acid pathway and amino sugars",
    "tags": [
     "uronic acid pathway",
     "UDP-glucuronate",
     "glucuronidation",
     "vitamin C",
     "essential pentosuria",
     "amino sugars",
     "sialic acid",
     "PAPS"
    ],
    "body": "### Uronic acid pathway\nUDP-glucose is oxidized (two NAD⁺) to **UDP-glucuronate**. It is used to:\n- conjugate bilirubin, steroids and drugs so they can be excreted (glucuronidation);\n- supply the uronic acid of glycosaminoglycans (iduronic acid is made by epimerizing glucuronic acid after it is in the chain).\n\nMany animals continue the pathway to vitamin C. Humans cannot, because they lack L-gulonolactone oxidase. A block further down causes **essential pentosuria**, a harmless excretion of L-xylulose that can give a positive Benedict test. This pathway makes no ATP.\n\n### Amino sugars\nFructose 6-phosphate takes an amino group from glutamine to give glucosamine 6-phosphate, which becomes UDP-N-acetylglucosamine and UDP-N-acetylgalactosamine. Sialic acid (NANA) comes from N-acetylmannosamine and phosphoenolpyruvate and is activated as CMP-NANA. Sulfate groups are donated by PAPS.",
    "figs": [],
    "clin": [
     {
      "h": "Neonatal jaundice and drug toxicity",
      "x": "Newborns have little glucuronyl transferase activity, so unconjugated bilirubin rises, and drugs that need glucuronidation (classically chloramphenicol) can accumulate."
     }
    ],
    "qs": []
   },
   {
    "id": "gag",
    "title": "Glycosaminoglycans, proteoglycans, glycoproteins and storage disease",
    "tags": [
     "GAG",
     "hyaluronic acid",
     "heparin",
     "heparan sulfate",
     "dermatan sulfate",
     "keratan sulfate",
     "chondroitin",
     "proteoglycan",
     "mucopolysaccharidosis",
     "Hurler",
     "Hunter",
     "Morquio",
     "I-cell disease",
     "mannose 6-phosphate",
     "glycoprotein"
    ],
    "body": "Glycosaminoglycans are long, unbranched chains of repeating disaccharides: an amino sugar plus (usually) a uronic acid. Their negative charge draws in water, giving cartilage its spring and mucus its slip.\n\n| GAG | Key fact |\n| Hyaluronic acid | unsulfated, not attached to a core protein; synovial fluid, vitreous |\n| Chondroitin sulfate | most abundant; cartilage and bone |\n| Dermatan sulfate | skin, vessels, valves |\n| Heparan sulfate | basement membranes and cell surfaces |\n| Heparin | in mast cells; anticoagulant that activates antithrombin |\n| Keratan sulfate | cornea and cartilage; galactose in place of a uronic acid |\n\n### Proteoglycans\nChains stick out from a core protein like a bottle brush, joined through a **xylose–galactose–galactose** linker to a serine. Many proteoglycans then bind one hyaluronan molecule, stabilized by link proteins. The core protein is made on the rough ER; sugars are added one at a time, then sulfated (PAPS).\n\n### Glycoproteins\n| Linkage | Attached to | First sugar | Made in |\n| O-linked | serine, threonine (hydroxylysine) | N-acetylgalactosamine (galactose on hydroxylysine) | Golgi |\n| N-linked | asparagine in Asn-X-Ser/Thr | N-acetylglucosamine | starts in the ER on **dolichol phosphate** |\n\nAll N-linked chains share a core of 2 N-acetylglucosamine and 3 mannose, then become high-mannose, hybrid or complex (with sialic acid). Lysosomal enzymes are tagged with **mannose 6-phosphate** in the Golgi.\n\n### Mucopolysaccharidoses\nLysosomal hydrolases that degrade GAGs are missing. All are autosomal recessive **except Hunter** (X-linked).\n\n| Disease | Enzyme | Stored | Clue |\n| Hurler (I) | α-L-iduronidase | dermatan, heparan | corneal clouding, coarse face, intellectual disability |\n| Hunter (II) | iduronate sulfatase | dermatan, heparan | like Hurler but no corneal clouding; boys |\n| Sanfilippo (III) | heparan-degrading enzymes (four types) | heparan | severe neurologic decline, mild body signs |\n| Morquio (IV) | galactosamine 6-sulfatase (type A) | keratan, chondroitin 6-sulfate | severe skeletal disease, normal intelligence, cloudy cornea |\n| Maroteaux–Lamy (VI) | arylsulfatase B | dermatan | Hurler-like body, normal intelligence |\n| Sly (VII) | β-glucuronidase | dermatan, heparan, chondroitin | hepatosplenomegaly, skeletal changes |",
    "figs": [
     {
      "src": "figs/lib/carb/proteoglycan.jpg",
      "cap": "A proteoglycan aggregate."
     },
     {
      "src": "figs/lib/carb/gag-linker.jpg",
      "cap": "The trisaccharide linker to serine."
     },
     {
      "src": "figs/lib/carb/o-linked.jpg",
      "cap": "O-glycosidic link to serine."
     },
     {
      "src": "figs/lib/carb/n-linked.jpg",
      "cap": "N-glycosidic link to asparagine."
     },
     {
      "src": "figs/lib/carb/mps-degradation.jpg",
      "cap": "Heparan sulfate degradation and the enzymes lost in each disease."
     }
    ],
    "clin": [
     {
      "h": "I-cell disease (mucolipidosis II)",
      "x": "The Golgi phosphotransferase that adds mannose 6-phosphate is missing. Acid hydrolases are secreted instead: high levels in blood and urine, inclusion bodies in fibroblasts, coarse features, stiff joints, severe delay and early death."
     }
    ],
    "qs": [
     "b7",
     "b8",
     "b10",
     "b34",
     "b35",
     "b36",
     "b37",
     "b53",
     "b54",
     "fb18",
     "fb19",
     "fb20",
     "fb21",
     "fb22",
     "nmb121",
     "nmb122",
     "nmb123"
    ]
   },
   {
    "id": "fructose",
    "title": "Fructose metabolism",
    "tags": [
     "fructose",
     "fructokinase",
     "aldolase B",
     "hereditary fructose intolerance",
     "essential fructosuria"
    ],
    "body": "Fructose comes from fruit, honey and sucrose and is handled mainly by the liver. **Fructokinase** makes fructose 1-phosphate; **aldolase B** splits it into dihydroxyacetone phosphate and glyceraldehyde, which triose kinase phosphorylates. Entering below phosphofructokinase-1 skips the main control point, so fructose is cleared and turned into fat quickly. Hexokinase can phosphorylate fructose, but poorly.\n\n| Disorder | Enzyme | Picture |\n| Essential fructosuria | fructokinase | harmless; reducing sugar in urine |\n| Hereditary fructose intolerance | aldolase B | after weaning onto fruit or sucrose: vomiting, hypoglycemia, jaundice, liver and kidney damage |\n\nIn hereditary fructose intolerance, fructose 1-phosphate traps phosphate. Low phosphate blocks glycogen phosphorylase, and fructose 1-phosphate inhibits gluconeogenesis, so hypoglycemia follows a fructose meal. ATP falls and uric acid rises. Treatment is removing fructose, sucrose and sorbitol. Autosomal recessive.",
    "figs": [
     {
      "src": "figs/lib/fructose-galactose.svg",
      "cap": "Fructose and galactose entry points and blocks."
     }
    ],
    "clin": [],
    "qs": [
     "nmb15"
    ]
   },
   {
    "id": "galactose",
    "title": "Galactose metabolism and lactose synthesis",
    "tags": [
     "galactose",
     "galactokinase",
     "GALT",
     "galactosemia",
     "epimerase",
     "cataract",
     "lactose synthase",
     "alpha-lactalbumin"
    ],
    "body": "Galactose comes from lactose.\n- **Galactokinase**: galactose → galactose 1-phosphate.\n- **Galactose 1-phosphate uridyltransferase (GALT)**: swaps with UDP-glucose, giving UDP-galactose and glucose 1-phosphate.\n- **UDP-galactose 4-epimerase**: returns UDP-galactose to UDP-glucose.\n\nBecause the epimerase is reversible, the body can make all the UDP-galactose it needs for glycoproteins, glycolipids and lactose from glucose.\n\n| Disorder | Enzyme | Picture |\n| Galactokinase deficiency | galactokinase | mild: early cataracts from galactitol |\n| Classic galactosemia | GALT | newborn on milk: poor feeding, vomiting, jaundice, hepatomegaly, hypoglycemia, cataracts, E. coli sepsis, later intellectual disability and ovarian failure |\n\nUrine is positive for reducing substances but negative on a glucose oxidase strip. Treatment is removing galactose and lactose at once.\n\n**Lactose synthesis** in the breast uses galactosyltransferase; the protein α-lactalbumin, induced by prolactin, changes its preference to glucose.",
    "figs": [
     {
      "src": "figs/lib/fructose-galactose.svg",
      "cap": "Fructose and galactose entry points and blocks."
     }
    ],
    "clin": [],
    "qs": [
     "nmb16"
    ]
   },
   {
    "id": "polyol",
    "title": "Polyol (sorbitol) pathway",
    "tags": [
     "aldose reductase",
     "sorbitol",
     "sorbitol dehydrogenase",
     "diabetic cataract",
     "neuropathy",
     "osmotic damage"
    ],
    "body": "**Aldose reductase** reduces glucose to sorbitol using NADPH. **Sorbitol dehydrogenase** then oxidizes sorbitol to fructose using NAD⁺. Seminal vesicles use this to give sperm their fructose.\n\nLens, retina, kidney and Schwann cells have much aldose reductase but little sorbitol dehydrogenase. Sorbitol cannot easily leave the cell.",
    "figs": [],
    "clin": [
     {
      "h": "Diabetic complications",
      "x": "High glucose drives sorbitol accumulation, drawing in water and using up NADPH needed against oxidants. This contributes to cataracts, retinopathy, neuropathy and nephropathy. Galactitol does the same in the lens in galactosemia."
     }
    ],
    "qs": []
   },
   {
    "id": "ethanol",
    "title": "Ethanol and carbohydrate metabolism",
    "tags": [
     "ethanol",
     "alcohol dehydrogenase",
     "aldehyde dehydrogenase",
     "disulfiram",
     "NADH",
     "hypoglycemia",
     "fatty liver"
    ],
    "body": "Ethanol → acetaldehyde (**alcohol dehydrogenase**, cytosol) → acetate (**aldehyde dehydrogenase**, mitochondria). Both steps make NADH. The high NADH/NAD⁺ ratio explains most of the metabolic picture:\n\n| Reaction pushed | Result |\n| pyruvate → lactate | lactic acidosis; high uric acid follows because lactate competes for excretion |\n| oxaloacetate → malate | gluconeogenesis fails; TCA cycle slows |\n| dihydroxyacetone phosphate → glycerol 3-phosphate | more triacylglycerol; fatty liver |\n| acetyl CoA diverted | ketone bodies |",
    "figs": [],
    "clin": [
     {
      "h": "Aldehyde dehydrogenase block",
      "x": "Disulfiram, or an inactive inherited variant, lets acetaldehyde build up: flushing, nausea and tachycardia."
     }
    ],
    "qs": []
   },
   {
    "id": "integration",
    "title": "Blood glucose control: fed, fasting and starvation",
    "tags": [
     "blood glucose",
     "fed state",
     "fasting",
     "starvation",
     "insulin",
     "glucagon",
     "cortisol",
     "epinephrine",
     "ketones",
     "diabetes"
    ],
    "body": "| Hormone | Source | Trigger | Main effects on carbohydrate |\n| Insulin | β cells | high glucose | uptake (GLUT4), glycolysis, glycogen and fat synthesis |\n| Glucagon | α cells | low glucose | liver glycogenolysis and gluconeogenesis |\n| Epinephrine | adrenal medulla | stress, exercise, hypoglycemia | glycogen breakdown in liver and muscle |\n| Cortisol | adrenal cortex | stress, long fasting | protein breakdown and gluconeogenesis |\n\n### Where blood glucose comes from\n| Time after a meal | Main source | Brain fuel |\n| 0–4 hours | the meal | glucose |\n| 4–16 hours | liver glycogen, with rising gluconeogenesis | glucose |\n| about 16–30 hours | gluconeogenesis takes over as glycogen runs out | glucose |\n| days | gluconeogenesis; ketones rise | glucose and increasingly ketones |\n| weeks | less gluconeogenesis, sparing muscle protein | mainly ketones |\n\nRed cells always need glucose. Muscle shifts to fatty acids early. Liver makes ketones but cannot use them (it lacks thiophorase).",
    "figs": [
     {
      "src": "figs/lib/carb/fuel-timeline.jpg",
      "cap": "Sources of blood glucose from the fed state into starvation."
     }
    ],
    "clin": [
     {
      "h": "Diabetes mellitus in one line",
      "x": "Too little insulin action means glucose is not taken up by muscle and fat while the liver keeps making it; unopposed glucagon adds glycogen breakdown, gluconeogenesis and, in severe insulin lack, ketoacidosis."
     }
    ],
    "qs": []
   }
  ],
  "summary": {
   "head": [
    "Pathway",
    "Site",
    "Rate-limiting enzyme",
    "Turns on",
    "Turns off",
    "Signature disorder"
   ],
   "rows": [
    [
     "Glycolysis",
     "cytosol, all cells",
     "phosphofructokinase-1",
     "AMP, fructose 2,6-BP, insulin",
     "ATP, citrate, glucagon",
     "pyruvate kinase deficiency"
    ],
    [
     "Pyruvate dehydrogenase",
     "matrix",
     "the complex",
     "dephosphorylation, Ca²⁺, pyruvate",
     "acetyl CoA, NADH, ATP",
     "PDH deficiency, arsenite"
    ],
    [
     "TCA cycle",
     "matrix",
     "isocitrate dehydrogenase",
     "ADP, Ca²⁺",
     "ATP, NADH",
     "fluoroacetate, malonate"
    ],
    [
     "Electron transport",
     "inner membrane",
     "set by ADP supply",
     "ADP",
     "inhibitors; uncouplers waste the gradient",
     "cyanide, CO, Leigh"
    ],
    [
     "Gluconeogenesis",
     "mitochondria, cytosol, ER; liver, kidney",
     "fructose 1,6-bisphosphatase",
     "glucagon, cortisol, acetyl CoA",
     "AMP, fructose 2,6-BP, insulin",
     "alcohol hypoglycemia"
    ],
    [
     "Glycogen synthesis",
     "cytosol; liver, muscle",
     "glycogen synthase",
     "insulin, glucose 6-P",
     "protein kinase A",
     "Andersen (branching)"
    ],
    [
     "Glycogen breakdown",
     "cytosol; liver, muscle",
     "glycogen phosphorylase",
     "glucagon, epinephrine, AMP, Ca²⁺",
     "insulin, ATP, glucose",
     "McArdle, Hers, Cori"
    ],
    [
     "Pentose phosphate",
     "cytosol",
     "glucose 6-P dehydrogenase",
     "NADP⁺, insulin",
     "NADPH",
     "G6PD deficiency"
    ],
    [
     "Uronic acid",
     "cytosol; liver",
     "UDP-glucose dehydrogenase",
     "need for conjugation and GAGs",
     "",
     "essential pentosuria"
    ],
    [
     "Fructose",
     "liver",
     "fructokinase, aldolase B",
     "dietary fructose",
     "",
     "hereditary fructose intolerance"
    ],
    [
     "Galactose",
     "liver",
     "GALT",
     "dietary lactose",
     "",
     "classic galactosemia"
    ],
    [
     "Polyol",
     "lens, nerve, retina, kidney",
     "aldose reductase",
     "high glucose",
     "",
     "diabetic cataract"
    ]
   ]
  },
  "hy": [
   "Three irreversible glycolytic steps: hexokinase/glucokinase, PFK-1, pyruvate kinase. Gluconeogenesis goes around each.",
   "PFK-1 is rate-limiting; fructose 2,6-bisphosphate is its strongest activator and falls when glucagon acts.",
   "Glucokinase: high Km, high Vmax, not inhibited by glucose 6-phosphate, inducible. A heterozygous defect is MODY-2.",
   "Red cells: 2 net ATP, no mitochondria; 2,3-BPG costs an ATP and unloads oxygen.",
   "Arsenate wastes ATP at GAPDH; arsenite attacks lipoic acid; fluoride blocks enolase.",
   "PDH and α-ketoglutarate dehydrogenase need TPP, lipoate, CoA, FAD, NAD⁺.",
   "One acetyl CoA: 3 NADH, 1 FADH2, 1 GTP, 2 CO2. 12 ATP in your lectures, 10 in current textbooks.",
   "Uncouplers raise oxygen use and heat while ATP falls; inhibitors lower both oxygen use and ATP.",
   "Pyruvate carboxylase needs biotin and acetyl CoA. Even-chain fatty acids give no net glucose.",
   "Only liver and kidney release free glucose, because muscle lacks glucose 6-phosphatase.",
   "Fasting phosphorylates: phosphorylase on, glycogen synthase off. Muscle ignores glucagon.",
   "Von Gierke: hypoglycemia with lactate, urate and lipids. Pompe: heart, lysosomes, normal glucose. McArdle: cramps, no lactate rise.",
   "G6PD deficiency: no NADPH, oxidant hemolysis, Heinz bodies and bite cells.",
   "Hereditary fructose intolerance starts with fruit or sucrose; classic galactosemia starts with milk.",
   "All mucopolysaccharidoses are autosomal recessive except Hunter; I-cell disease is a mannose 6-phosphate tagging failure."
  ]
 },
 {
  "id": "lipid-metabolism",
  "subj": "Biochemistry",
  "topic": "Lipid metabolism",
  "secs": [
   "Lipid metabolism"
  ]
 },
 {
  "id": "proteins-hemoglobin",
  "subj": "Biochemistry",
  "topic": "Proteins & hemoglobin",
  "secs": [
   "Proteins & hemoglobin"
  ]
 },
 {
  "id": "cardiac-electro",
  "subj": "Physiology",
  "topic": "Cardiac electrophysiology & ECG",
  "secs": [
   "Cardiac muscle & contraction",
   "Cardiac electrophysiology",
   "Autonomic control of the heart",
   "ECG"
  ]
 },
 {
  "id": "cardiac-cycle",
  "subj": "Physiology",
  "topic": "Cardiac cycle, output & heart sounds",
  "secs": [
   "Cardiac cycle & output",
   "Heart sounds & murmurs"
  ]
 },
 {
  "id": "circulation",
  "subj": "Physiology",
  "topic": "Circulation & blood pressure",
  "secs": [
   "Hemodynamics",
   "Blood pressure regulation",
   "Microcirculation & edema",
   "Special circulations"
  ]
 },
 {
  "id": "blood",
  "subj": "Physiology",
  "topic": "Blood & hemostasis",
  "secs": [
   "Hemostasis",
   "Blood groups & transfusion"
  ]
 },
 {
  "id": "respiratory",
  "subj": "Physiology",
  "topic": "Respiratory physiology",
  "secs": [
   "Respiratory mechanics",
   "Lung volumes & ventilation",
   "Gas exchange"
  ]
 }
];
