// Medical Library: every figure and topic write-up JJ QBank generates (admin-only view for now)
window.MEDLIB = [
{
"id": "fatty-acid-oxidation",
"subj": "Biochemistry",
"sec": "Lipid metabolism",
"topic": "Fatty acid oxidation and its disorders",
"tags": [
"β-oxidation",
"carnitine",
"OCTN2",
"CPT I",
"CPT II",
"malonyl CoA",
"MCAD deficiency",
"hypoketotic hypoglycemia",
"ackee",
"hypoglycin",
"valproate",
"dicarboxylic acids",
"acylcarnitines",
"peroxisome",
"VLCFA",
"adrenoleukodystrophy",
"Zellweger",
"Refsum",
"phytanic acid",
"α-oxidation",
"propionyl CoA",
"methylmalonic acid",
"vitamin B12"
],
"body": "Long-chain fatty acids are activated to acyl CoA in the cytosol, then cross into mitochondria by the carnitine shuttle: CPT I (outer membrane, inhibited by malonyl CoA, and by sulfonylureas per the lecture) makes acyl-carnitine, the translocase moves it across the inner membrane, and CPT II regenerates acyl CoA. Carnitine enters cells through OCTN2, which also reabsorbs it in the kidney. Medium-chain fatty acids enter without carnitine.\n\nEach turn of β-oxidation: acyl CoA dehydrogenase (FADH₂; VLCAD, LCAD, MCAD, SCAD), hydratase, dehydrogenase (NADH), thiolase (acetyl CoA). In the liver, acetyl CoA feeds ketogenesis and powers gluconeogenesis, and it supplies N-acetylglutamate to activate the urea cycle.\n\nDefects cause fasting hypoketotic hypoglycemia. MCAD deficiency (most common): low glucose, low ketones, high ammonia, dicarboxylic aciduria from ω-oxidation, and high medium-chain (C8) acylcarnitines on newborn screening; hypoglycin from unripe ackee mimics it. Primary carnitine deficiency (OCTN2): low plasma carnitine, urinary wasting, cardiomyopathy. Secondary carnitine deficiency: valproate, organic acidemias, dialysis. Liver CPT I deficiency: hypoglycemia and hepatomegaly without muscle or heart disease. CPT II deficiency (adult): exercise-induced rhabdomyolysis after fasting; avoid fasting, high carbohydrate, MCFA as fat.\n\nPeroxisomes shorten VLCFA (their acyl CoA oxidase passes electrons straight to O₂, making H₂O₂ and no ATP) and perform α-oxidation of phytanic acid. X-linked adrenoleukodystrophy: ABCD1/ALDP, high VLCFA only. Adult Refsum: phytanoyl CoA hydroxylase, high phytanic acid only. Zellweger spectrum (PEX): no peroxisomes, so VLCFA and phytanic acid rise and plasmalogens fall.\n\nOdd-chain fatty acids end as propionyl CoA → (biotin) methylmalonyl CoA → (B12) succinyl CoA. Valine, isoleucine, methionine and threonine feed the same path. B12 deficiency raises methylmalonic acid and homocysteine; methylmalonic acidemia causes acidosis, ketosis and hyperammonemia.",
"figs": [
{
"src": "figs/lib/carnitine-shuttle.svg",
"cap": "The carnitine shuttle drawn across the mitochondrial membranes, with the four steps of β-oxidation."
},
{
"src": "figs/lib/propionate-pathway.svg",
"cap": "Odd-chain fatty acids and VOMIT amino acids enter the TCA cycle as succinyl CoA via biotin and B12 dependent steps."
}
],
"qs": [
"ncb11",
"ncb12",
"ncb13",
"ncb14",
"ncb15",
"ncb16",
"ncb17",
"ncb18",
"ncb19",
"ncb110",
"ncb111",
"ncb112",
"ncb113",
"ncb114",
"ncb115",
"ncb137",
"ncb138",
"ncb139",
"ncb140"
]
},
{
"id": "fatty-acid-synthesis",
"subj": "Biochemistry",
"sec": "Lipid metabolism",
"topic": "Fatty acid and triacylglycerol synthesis, lipolysis",
"tags": [
"citrate shuttle",
"ATP-citrate lyase",
"acetyl CoA carboxylase",
"biotin",
"malonyl CoA",
"AMPK",
"metformin",
"SREBP-1c",
"ChREBP",
"fatty acid synthase",
"thioesterase",
"enoyl reductase",
"NADPH",
"malic enzyme",
"HMP shunt",
"essential fatty acids",
"linoleate",
"desaturase",
"cytochrome b5",
"glycerol 3-phosphate",
"hormone-sensitive lipase",
"glycerol kinase"
],
"body": "In the fed liver, mitochondrial acetyl CoA leaves as citrate; ATP-citrate lyase releases it in the cytosol. The oxaloacetate returns via malate, and malic enzyme makes NADPH.\n\nAcetyl CoA carboxylase (biotin) makes malonyl CoA, the committed step. It is activated by insulin (dephosphorylation), citrate (polymerization), and induced by SREBP-1c (insulin) and ChREBP (glucose). It is inactivated by phosphorylation from AMPK (high AMP, metformin) and PKA (glucagon, epinephrine), and inhibited by long-chain acyl CoA. Malonyl CoA blocks CPT I so the liver does not burn what it makes.\n\nFatty acid synthase runs 7 cycles for palmitate: condense (releases CO₂), reduce (NADPH), dehydrate, reduce (enoyl reductase, NADPH). Crotonyl ACP builds up if enoyl reductase is blocked. Thioesterase releases palmitate at C16. Total: 14 NADPH, about 8 from malic enzyme and 6 from the HMP shunt.\n\nHuman desaturases cannot work beyond C9, so linoleate and α-linolenate are essential; deficiency causes scaly dermatitis. ER desaturation passes NADH electrons via cytochrome b5 to O₂, making no ATP.\n\nTAG is built on glycerol 3-phosphate. Liver has glycerol kinase; adipose lacks it and makes the backbone from glucose via DHAP. In fasting, PKA phosphorylates and activates hormone-sensitive lipase (DAG → MAG; ATGL acts first); insulin dephosphorylates and inhibits it. Released glycerol goes to the liver for gluconeogenesis.",
"figs": [
{
"src": "figs/lib/fa-synthesis.svg",
"cap": "The citrate shuttle carrying acetyl CoA to the cytosol, the NADPH sources, and how acetyl CoA carboxylase is switched on and off."
}
],
"qs": [
"ncb116",
"ncb117",
"ncb118",
"ncb119",
"ncb120",
"ncb121",
"ncb122",
"ncb123",
"ncb124",
"ncb125",
"ncb126",
"ncb127",
"ncb128",
"ncb129",
"ncb130",
"ncb141"
]
},
{
"id": "ketone-bodies",
"subj": "Biochemistry",
"sec": "Lipid metabolism",
"topic": "Ketone body synthesis, use and clinical states",
"tags": [
"ketogenesis",
"HMG CoA synthase",
"HMG CoA lyase",
"acetoacetate",
"β-hydroxybutyrate",
"acetone",
"thiophorase",
"DKA",
"nitroprusside",
"alcoholic ketoacidosis",
"NADH/NAD⁺",
"starvation",
"brain fuel"
],
"body": "Ketone bodies are made in liver mitochondria from acetyl CoA: thiolase forms acetoacetyl CoA, mitochondrial HMG CoA synthase (rate-limiting; induced in fasting) forms HMG CoA, and HMG CoA lyase releases acetoacetate. Acetoacetate is reduced to β-hydroxybutyrate (NADH) or decarboxylates to acetone. Cytosolic HMG CoA reductase belongs to cholesterol synthesis.\n\nExtrahepatic tissues activate acetoacetate with succinyl CoA:acetoacetate CoA transferase (thiophorase) and split it to two acetyl CoA. The liver lacks thiophorase and exports all its ketones; red cells lack mitochondria. During starvation the brain shifts to ketones: about 25% of its energy by day 3, 50% by a week, two-thirds by 2–3 weeks, sparing muscle protein.\n\nDKA: high NADH favors β-hydroxybutyrate, which nitroprusside dipsticks miss. Alcohol: high NADH/NAD⁺ shifts oxaloacetate to malate and pyruvate to lactate, blocking gluconeogenesis, so hypoglycemia occurs with ketosis. Fatty acid oxidation defects (MCAD, carnitine) cause hypoglycemia without ketones; glycogen disorders and organic acidemias keep or raise ketones.",
"figs": [
{
"src": "figs/lib/ketone-bodies.svg",
"cap": "Ketone bodies made in the liver and burned in other tissues, with the shift in brain fuel during starvation."
}
],
"qs": [
"ncb131",
"ncb132",
"ncb133",
"ncb134",
"ncb135",
"ncb136"
]
},
{
"id": "complex-lipids",
"subj": "Biochemistry",
"sec": "Lipid metabolism",
"topic": "Phospholipids, sphingolipids and the lysosomal storage diseases",
"tags": [
"DPPC",
"surfactant",
"L/S ratio",
"PIP2",
"phospholipase C",
"IP3",
"DAG",
"phospholipase A2",
"GPI anchor",
"PNH",
"CD55",
"CD59",
"Tay-Sachs",
"Gaucher",
"Fabry",
"Krabbe",
"psychosine",
"Niemann-Pick",
"metachromatic leukodystrophy",
"cherry-red spot"
],
"body": "Glycerophospholipids have fatty acids at sn-1 and sn-2 and a head group at sn-3. Dipalmitoylphosphatidylcholine (DPPC) is the main surfactant lipid from type II pneumocytes; an L/S ratio of 2 or more signals lung maturity. PIP₂ is split by phospholipase C (Gq receptors such as α1) into IP₃ (Ca²⁺ release) and DAG (protein kinase C). Phospholipase A₂ (snake venom, inflammation) releases arachidonic acid from sn-2 and leaves detergent-like lysophospholipid. Phosphatidylinositol also forms the GPI anchor; in PNH a PIGA mutation removes GPI-anchored CD55 and CD59, so complement lyses red cells and drives thrombosis.\n\nSphingolipids are degraded stepwise in lysosomes; a missing enzyme stores the molecule before it. Tay-Sachs: hexosaminidase A, GM2, cherry-red spot without organomegaly. Niemann-Pick: sphingomyelinase, foam cells with zebra bodies, hepatosplenomegaly, cherry-red spot in type A. Gaucher: glucocerebrosidase, crumpled-paper macrophages, splenomegaly, bone crises, enzyme replacement. Fabry: α-galactosidase A, Gb3, X-linked, painful neuropathy, angiokeratomas, hypohidrosis, renal failure. Krabbe: galactocerebrosidase, psychosine kills oligodendrocytes, globoid cells. Metachromatic leukodystrophy: arylsulfatase A, sulfatide. All are autosomal recessive except Fabry (and Hunter).",
"figs": [
{
"src": "figs/lib/sphingolipidoses.svg",
"cap": "Sphingolipid breakdown in the lysosome, with the enzyme and storage disease at each step."
}
],
"qs": [
"ncb142",
"ncb143",
"ncb144",
"ncb145",
"ncb146",
"ncb147",
"ncb148",
"ncb149",
"ncb150"
]
},
{
"id": "eicosanoids",
"subj": "Biochemistry",
"sec": "Lipid metabolism",
"topic": "Eicosanoids and the drugs that act on them",
"tags": [
"arachidonic acid",
"linoleic acid",
"phospholipase A2",
"lipocortin",
"corticosteroids",
"COX-1",
"COX-2",
"PGH2 synthase",
"peroxidase",
"aspirin",
"NSAIDs",
"celecoxib",
"thromboxane A2",
"prostacyclin",
"5-lipoxygenase",
"leukotrienes",
"zileuton",
"montelukast",
"aspirin-exacerbated respiratory disease"
],
"body": "Arachidonic acid (from dietary linoleate) is released from membrane sn-2 by phospholipase A₂; corticosteroids block this via lipocortin, so they lower prostaglandins and leukotrienes together. All cells except mature red cells make eicosanoids.\n\nCyclic pathway: PGH₂ synthase has cyclooxygenase activity (arachidonate + 2 O₂ → PGG₂) and peroxidase activity (PGG₂ → PGH₂ using GSH). PGH₂ becomes TXA₂ in platelets (COX-1; aggregation, vasoconstriction), PGI₂ in endothelium (largely COX-2; anti-aggregation, vasodilation) and PGE₂/PGF₂α. Aspirin irreversibly acetylates COX; anucleate platelets cannot replace it, so the effect lasts their 7–10 day life. Selective COX-2 inhibitors spare the stomach but lower PGI₂ while sparing TXA₂, raising thrombotic risk.\n\nLinear pathway: 5-lipoxygenase makes 5-HPETE and LTA₄, then LTB₄ (neutrophil chemotaxis) and LTC₄, LTD₄, LTE₄ (bronchoconstriction, SRS-A). Zileuton blocks 5-LOX; montelukast and zafirlukast block the CysLT receptor. NSAIDs shunt arachidonate to 5-LOX, causing wheeze in aspirin-exacerbated respiratory disease (asthma with nasal polyps).",
"figs": [
{
"src": "figs/lib/eicosanoid-cascade.svg",
"cap": "The arachidonic acid cascade with the site of action of steroids, NSAIDs, zileuton and leukotriene receptor blockers."
}
],
"qs": [
"ncb151",
"ncb152",
"ncb153",
"ncb154",
"ncb155",
"ncb156",
"ncb157",
"ncb158"
]
},
{
"id": "lipoproteins",
"subj": "Biochemistry",
"sec": "Lipid metabolism",
"topic": "Lipoprotein transport and its disorders",
"tags": [
"chylomicron",
"VLDL",
"IDL",
"LDL",
"HDL",
"apo B-48",
"apo B-100",
"apo C-II",
"apo E",
"apo A-I",
"LPL",
"LDL receptor",
"SREBP",
"statin",
"CETP",
"LCAT",
"ABCA1",
"Tangier",
"fish-eye disease",
"abetalipoproteinemia",
"MTP",
"vitamin E",
"type I",
"type III",
"atherosclerosis",
"foam cell"
],
"body": "Exogenous route: the intestine packages dietary fat in chylomicrons (apo B-48); apo C-II activates capillary lipoprotein lipase; remnants are cleared by the liver via apo E. Endogenous route: the liver secretes VLDL (apo B-100), which LPL converts to IDL and LDL; LDL is taken up by the LDL receptor. Reverse transport: ABCA1 loads cholesterol onto apo A-I to form HDL, LCAT esterifies it, CETP swaps HDL esters for VLDL/LDL triglyceride, and the liver takes up HDL esters (SR-B1).\n\nType I (LPL or apo C-II): creamy chylomicron layer over clear plasma, pancreatitis, eruptive xanthomas, no added atherosclerosis. Type IIa (LDL receptor or apo B-100): high LDL, tendon xanthomas. Type III (apo E2/E2): remnants, cholesterol and TAG both high, palmar xanthomas. Type IV: VLDL overproduction. Abetalipoproteinemia (MTP): no apo B lipoproteins, steatorrhea, acanthocytes; give vitamin E. Tangier (ABCA1): HDL near zero, orange tonsils, neuropathy. LCAT deficiency: corneal clouding, anemia and renal disease; fish-eye disease is partial, without renal disease. CETP inhibitors raise HDL ester and lower LDL.\n\nStatins lower hepatocyte cholesterol, activating SREBP-2 and raising LDL receptors. Atherosclerosis begins as the fatty streak: macrophages take up oxidized LDL through unregulated scavenger receptors and become foam cells.",
"figs": [
{
"src": "figs/lib/lipoprotein-map.svg",
"cap": "Lipoprotein transport drawn as three transit lines, with each disorder marked where it breaks the route."
}
],
"qs": [
"ncb159",
"ncb160",
"ncb161",
"ncb162",
"ncb163",
"ncb164",
"ncb165",
"ncb166"
]
},
{
"id": "cholesterol-synthesis",
"subj": "Biochemistry",
"sec": "Lipid metabolism",
"topic": "Cholesterol synthesis and its regulation",
"tags": [
"HMG CoA reductase",
"mevalonate",
"IPP",
"farnesyl-PP",
"squalene",
"lanosterol",
"7-dehydrocholesterol",
"Smith-Lemli-Opitz",
"DHCR7",
"SREBP-2",
"SCAP",
"Insig",
"AMPK",
"insulin",
"statins",
"ubiquinone",
"CoQ10",
"myopathy"
],
"body": "Acetyl CoA → HMG CoA → (HMG CoA reductase, rate-limiting, NADPH) mevalonate → IPP → farnesyl-PP → squalene → lanosterol → 7-dehydrocholesterol → (DHCR7) cholesterol. Farnesyl-PP also supplies ubiquinone (CoQ10), dolichol and protein prenyl groups. Mitochondrial HMG CoA instead goes to ketone bodies via HMG CoA lyase, so blocking the reductase does not stop ketogenesis.\n\nRegulation of HMG CoA reductase: low ER cholesterol lets SCAP carry SREBP-2 to the Golgi for cleavage, so transcription of the reductase and LDL receptor rises; high sterols make Insig retain SREBP and promote ubiquitination and degradation of the reductase; AMPK and glucagon phosphorylate and inactivate it, and insulin dephosphorylates and activates it and increases its synthesis.\n\nSmith-Lemli-Opitz: DHCR7 deficiency, high 7-DHC, low cholesterol, 2–3 toe syndactyly, ptosis, hypotonia. Statins lower mevalonate; less farnesyl-PP means less ubiquinone, a proposed cause of statin myopathy.",
"figs": [
{
"src": "figs/lib/cholesterol-feedback.svg",
"cap": "The SREBP-2 sensing loop and the three controls on HMG CoA reductase."
}
],
"qs": [
"ncb167",
"ncb168",
"ncb169",
"ncb170",
"ncb171"
]
},
{
"id": "hemoglobin-myoglobin",
"subj": "Biochemistry",
"sec": "Proteins & hemoglobin",
"topic": "Hemoglobin, myoglobin, oxygen binding and hemoglobinopathies",
"tags": [
"myoglobin",
"P50",
"cooperativity",
"T form",
"R form",
"2,3-BPG",
"altitude",
"Bohr effect",
"His-146",
"HbF",
"hemoglobin switching",
"methemoglobin",
"methylene blue",
"sickle cell",
"β6 valine",
"functional asplenia",
"α-thalassemia",
"HbH",
"β-thalassemia",
"HbA2"
],
"body": "Myoglobin has one heme and a hyperbolic curve (P₅₀ about 1 mmHg); hemoglobin has four cooperating subunits and a sigmoid curve (HbA P₅₀ about 26 mmHg). 2,3-BPG binds the β-chain cavity of the T form, lowering affinity; it rises at altitude, shifting the curve right and improving unloading. In the Bohr effect, H⁺ binds mainly His-146 of β, stabilizing the T form. HbF (α₂γ₂) binds 2,3-BPG poorly, is left-shifted, and is the main hemoglobin at birth.\n\nMethemoglobin (Fe³⁺) cannot carry oxygen: chocolate-brown blood and cyanosis unresponsive to oxygen, from nitrites (well water), dapsone or benzocaine; methylene blue restores Fe²⁺ (not in G6PD deficiency).\n\nSickle cell: β6 Glu → Val creates a hydrophobic patch that binds a pocket exposed only on deoxy-Hb, so HbS polymerizes at low oxygen, dehydration and acidosis; repeated splenic infarction causes functional asplenia and infections with encapsulated bacteria. α-Thalassemia: 3 genes deleted gives HbH (β₄, high affinity, no cooperativity, precipitates); 4 deleted gives Hb Barts (γ₄) and hydrops. β-Thalassemia major: spare α chains precipitate and pair with δ and γ, raising HbA₂ and HbF.",
"figs": [
{
"src": "figs/lib/o2-curves.svg",
"cap": "Oxygen binding curves for myoglobin, HbF and HbA, with the factors that shift the curve."
}
],
"qs": [
"ncb172",
"ncb173",
"ncb174",
"ncb175",
"ncb176",
"ncb177",
"ncb178",
"ncb179",
"ncb180",
"ncb181"
]
},
{
"id": "citric-acid-cycle",
"subj": "Biochemistry",
"sec": "Energy metabolism",
"topic": "Pyruvate dehydrogenase and the citric acid cycle",
"tags": [
"pyruvate dehydrogenase",
"thiamine",
"lipoic acid",
"PDH kinase",
"PDH phosphatase",
"lactate pyruvate ratio",
"citric acid cycle",
"isocitrate dehydrogenase",
"aconitase",
"fluoroacetate",
"arsenite",
"anaplerotic",
"pyruvate carboxylase",
"biotin",
"malate-aspartate shuttle",
"glycerol 3-phosphate shuttle"
],
"body": "The PDH complex converts pyruvate to acetyl CoA and needs five cofactors: thiamine pyrophosphate, lipoic acid, coenzyme A, FAD and NAD⁺. PDH deficiency gives lactic acidosis with a normal lactate-to-pyruvate ratio, worse after carbohydrate; a ketogenic diet bypasses the block. PDH kinase (activated by high ATP, NADH and acetyl CoA) phosphorylates and inactivates the complex; PDH phosphatase (insulin, Ca²⁺) activates it. Arsenite binds the two thiol groups of lipoic acid, inhibiting both PDH and α-ketoglutarate dehydrogenase.\n\nOne turn of the cycle from one acetyl CoA yields 2 CO₂, 3 NADH, 1 FADH₂ and 1 GTP, about 10 ATP. Isocitrate dehydrogenase is rate-limiting: activated by ADP and Ca²⁺, inhibited by ATP and NADH. Succinate dehydrogenase is also complex II of the respiratory chain. Fluoroacetate is converted to fluorocitrate, which inhibits aconitase so citrate accumulates; malonate inhibits succinate dehydrogenase.\n\nAnaplerosis: pyruvate carboxylase (biotin, activated by acetyl CoA) replaces oxaloacetate withdrawn for gluconeogenesis. Cytosolic NADH enters by the malate-aspartate shuttle (complex I, about 2.5 ATP) or the glycerol 3-phosphate shuttle (FAD, bypasses complex I, about 1.5 ATP).",
"figs": [
{
"src": "figs/lib/tca-wheel.svg",
"cap": "The citric acid cycle with the yield of each step, the rate-limiting enzyme and the classic inhibitors."
}
],
"qs": [
"ncb182",
"ncb183",
"ncb184",
"ncb185",
"ncb186",
"ncb187",
"ncb188",
"ncb189"
]
},
{
"id": "electron-transport",
"subj": "Biochemistry",
"sec": "Energy metabolism",
"topic": "Electron transport, oxidative phosphorylation and its inhibitors",
"tags": [
"complex I",
"complex II",
"complex III",
"complex IV",
"coenzyme Q",
"cytochrome c",
"cytochrome c oxidase",
"carbon monoxide",
"cyanide",
"rotenone",
"antimycin A",
"oligomycin",
"uncoupler",
"2,4-dinitrophenol",
"UCP-1",
"brown fat",
"atractyloside",
"redox potential",
"Leigh syndrome",
"statin myopathy"
],
"body": "Electrons pass down the chain in order of increasing reduction potential (NAD⁺/NADH −0.32 V to ½O₂/H₂O +0.82 V), releasing free energy (ΔG°′ = −nFΔE₀′) that pumps protons at complexes I, III and IV. Coenzyme Q is the mobile carrier from complexes I and II to complex III; cytochrome c carries electrons from III to IV. Statins lower mevalonate and therefore farnesyl-PP, reducing coenzyme Q synthesis, one proposed cause of statin myopathy.\n\nInhibitors: rotenone and amytal (complex I), malonate and carboxin (complex II), antimycin A (complex III), cyanide, carbon monoxide, azide and hydrogen sulfide (complex IV), oligomycin (F₀ of ATP synthase), atractyloside (ADP/ATP translocase). Carbon monoxide also binds hemoglobin, so PO₂ is normal while lactate rises.\n\nUncouplers (2,4-dinitrophenol, aspirin in overdose, UCP-1 in brown fat) carry protons across the inner membrane: oxygen consumption rises, ATP synthesis falls and the energy appears as heat. On an oxygen electrode, an uncoupler restores oxygen use after oligomycin but not after a chain inhibitor. Leigh syndrome results from defects in oxidative phosphorylation (often mitochondrial DNA, maternally inherited, heteroplasmic), with raised lactate and symmetric basal ganglia and brainstem lesions.",
"figs": [
{
"src": "figs/lib/etc-oxygraph.svg",
"cap": "Oxygen electrode traces separating chain inhibitors, ATP synthase inhibitors and uncouplers."
}
],
"qs": [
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
"id": "ec-coupling-cardiac",
"subj": "Physiology",
"sec": "Cardiac muscle & contraction",
"topic": "Cardiac excitation–contraction coupling",
"tags": [
"calcium-induced calcium release",
"RyR2",
"L-type calcium channel",
"troponin",
"SERCA",
"phospholamban"
],
"body": "Excitation–contraction coupling is the chain that turns a heart muscle cell's action potential into force. The electrical part happens at the cell membrane; the mechanical part happens inside, at the myofilaments. Calcium is the messenger that carries the signal from one to the other.\n\nDuring the plateau (Phase 2) of the ventricular action potential, L-type Ca²⁺ channels in the T-tubules open and a small amount of calcium enters from the extracellular fluid. That trigger calcium binds ryanodine receptors (RyR2) on the sarcoplasmic reticulum and opens them, releasing a much larger store of calcium into the cytosol. This amplification is called calcium-induced calcium release. Cytosolic calcium binds troponin C, tropomyosin shifts off the myosin-binding sites on actin, and cross-bridges cycle.\n\nRelaxation reverses the process: SERCA pumps calcium back into the SR (sped up when PKA phosphorylates phospholamban), and the Na⁺/Ca²⁺ exchanger moves calcium out of the cell.\n\nThe classic exam contrast is with skeletal muscle. There, the voltage sensor (DHP receptor) is mechanically linked to RyR1 and opens it directly, so skeletal muscle keeps contracting in a calcium-free bath. Cardiac muscle cannot: with no outside calcium there is no trigger, so the cells still fire action potentials but do not contract. The same logic explains why L-type calcium channel blockers (verapamil, diltiazem) weaken contraction, and why anything that raises intracellular calcium, such as digoxin or β1 stimulation, strengthens it.",
"figs": [
{
"src": "figs/lib/ec-coupling-cardiac.svg",
"cap": "Cardiac excitation–contraction coupling: a small extracellular Ca²⁺ trigger opens RyR2 and releases the SR store."
}
],
"qs": [
"ncp11"
]
},
{
"id": "ventricular-ap",
"subj": "Physiology",
"sec": "Cardiac electrophysiology",
"topic": "Ventricular action potential and its currents",
"tags": [
"phase 0",
"plateau",
"IK1",
"I_to",
"delayed rectifier",
"antiarrhythmic classes"
],
"body": "Ventricular myocytes fire a long action potential, about 300 ms, made of five phases. Each phase is run by one main ion current, which is why drugs that block a single channel change a single phase.\n\nPhase 4 is rest at about −90 mV, held by the inward-rectifier K⁺ current (IK1). When a neighboring cell pushes the membrane to threshold, fast Na⁺ channels open and Phase 0, the upstroke, shoots the voltage just above 0 mV. Na⁺ channels then inactivate and a transient outward K⁺ current (I_to) makes the small Phase 1 notch. During Phase 2, the plateau, L-type Ca²⁺ channels let calcium in while K⁺ leaks out, and the two roughly cancel, holding the voltage near 0 mV for 150–300 ms. In Phase 3 the Ca²⁺ channels close and delayed-rectifier K⁺ channels (IK) carry the cell back down to −90 mV.\n\nDrugs line up with the phases. Class I antiarrhythmics such as lidocaine block Na⁺ channels and slow Phase 0. Calcium channel blockers (verapamil, diltiazem) reduce plateau calcium and weaken contraction. Class III drugs (amiodarone, sotalol) block K⁺ channels, prolong Phase 3 and lengthen the QT interval. Blocking IK1, or raising extracellular K⁺, makes the resting potential less negative.",
"figs": [
{
"src": "figs/lib/ventricular-ap-currents.svg",
"cap": "The five phases of the ventricular action potential, the current behind each, and the drugs that act there."
}
],
"qs": [
"ncp12",
"ncp13",
"ncp17",
"ncp18"
]
},
{
"id": "refractory-periods",
"subj": "Physiology",
"sec": "Cardiac electrophysiology",
"topic": "Refractory periods and Na⁺ channel gates",
"tags": [
"absolute refractory period",
"relative refractory period",
"supranormal",
"m gate",
"h gate",
"inactivation"
],
"body": "A cardiac cell cannot fire again until its fast Na⁺ channels recover, and that recovery sets the refractory periods.\n\nEach fast Na⁺ channel has an activation (m) gate and an inactivation (h) gate. At rest the m gate is closed and the h gate open, so the channel is ready. At threshold the m gate opens and Na⁺ rushes in; a moment later the h gate closes and the channel becomes inactivated, closed and impossible to open. The h gate reopens only as the membrane repolarizes in late Phase 3.\n\nFrom Phase 0 through the plateau and the first half of Phase 3 nearly every channel is inactivated, so no stimulus of any strength can start a new action potential: the absolute (effective) refractory period. During the second half of Phase 3 some channels have recovered, so a stronger than normal stimulus can fire a smaller, slower action potential: the relative refractory period. A brief supranormal period at the very end lets a slightly weaker stimulus fire the cell.\n\nThe long refractory period is why heart muscle cannot be tetanized: each cell must nearly finish contracting and relaxing before it can be re-excited.",
"figs": [
{
"src": "figs/lib/refractory-periods.svg",
"cap": "Absolute, relative and supranormal periods on the ventricular action potential, with the Na⁺ channel gate states."
}
],
"qs": [
"ncp14",
"ncp15",
"ncp19"
]
},
{
"id": "fast-vs-slow-ap",
"subj": "Physiology",
"sec": "Cardiac electrophysiology",
"topic": "Fast-response vs slow-response action potentials",
"tags": [
"SA node",
"AV node",
"automaticity",
"conduction velocity",
"L-type calcium"
],
"body": "The heart has two kinds of action potential. Working muscle cells of the atria and ventricles have a fast response; the SA and AV nodes have a slow response.\n\nFast-response cells rest at a stable −90 mV, fire a steep Na⁺-carried upstroke and have a plateau. Because the upstroke is so steep, they conduct quickly, and because their resting potential is stable, they never fire on their own. Slow-response nodal cells have no true rest: from about −60 mV their voltage drifts upward (Phase 4), driven by the funny current and T-type Ca²⁺ channels, until it reaches threshold near −40 mV. At that voltage their fast Na⁺ channels are inactivated, so the upstroke is carried by L-type Ca²⁺ channels instead. It is slow and small, there is no plateau, and conduction is slow.\n\nThe slow AV node is the AV delay that gives the atria time to empty before the ventricles contract. The spontaneous Phase 4 drift is automaticity, and the SA node, with the steepest drift, sets the heart rate.",
"figs": [
{
"src": "figs/lib/fast-vs-slow-ap.svg",
"cap": "A ventricular (fast-response) action potential overlaid on SA/AV nodal (slow-response) action potentials."
}
],
"qs": [
"ncp16"
]
},
{
"id": "re-entry",
"subj": "Physiology",
"sec": "Cardiac electrophysiology",
"topic": "Re-entry",
"tags": [
"ventricular tachycardia",
"unidirectional block",
"post-MI arrhythmia",
"commotio cordis"
],
"body": "Re-entry is an impulse that travels in a loop and keeps re-exciting tissue that has already recovered. It is the mechanism behind most ventricular tachycardia after a myocardial infarction, and behind atrial flutter and AV nodal re-entrant tachycardia.\n\nTwo conditions make it possible. First, a region of unidirectional block: tissue that is still refractory when an impulse arrives, so the impulse cannot enter it from that side. Second, a slow enough path around the block that, by the time the impulse reaches the far side, the blocked tissue has recovered and can conduct backward. The impulse then completes the loop and goes round again.\n\nNormal myocardium resists re-entry because all its cells have long, similar refractory periods. Scar tissue after an infarction creates patchy, uneven recovery and slow conduction, so a premature beat at the wrong moment can start a circuit. Antiarrhythmics work by slowing conduction or lengthening refractoriness so the loop runs into refractory tissue and dies out.",
"figs": [
{
"src": "figs/lib/re-entry.svg",
"cap": "A premature beat meets a still-refractory area, travels around it, and re-enters once it recovers."
}
],
"qs": [
"ncp19"
]
},
{
"id": "conduction-system",
"subj": "Physiology",
"sec": "Cardiac electrophysiology",
"topic": "Conduction system and pacemaker hierarchy",
"tags": [
"SA node",
"AV node",
"bundle of His",
"Purkinje",
"fibrous skeleton",
"escape rhythm",
"overdrive suppression",
"complete heart block"
],
"body": "Each heartbeat starts in the SA node, in the right atrial wall near the opening of the superior vena cava. The impulse spreads across both atria, then reaches the AV node in the interatrial septum, where conduction is slowest. That AV delay lets the atria finish emptying into the ventricles before the ventricles contract.\n\nThe atria and ventricles are electrically insulated by the cardiac fibrous skeleton, the connective tissue ring that supports the valves. The only muscular path through it is the bundle of His, in the interventricular septum. From there the impulse runs down the left and right bundle branches into the Purkinje fibers, the fastest-conducting tissue in the heart, which spread it through the ventricular walls from the inside out.\n\nSeveral of these tissues can fire on their own, ranked by rate: SA node 60–80/min, AV junction 40–50/min, His and bundle branches 30–40/min, Purkinje fibers 20–40/min. The fastest pacemaker resets the slower ones before they reach threshold (overdrive suppression). If the SA node fails, the AV junction takes over with a narrow-complex rhythm. If conduction through the AV node or His bundle fails completely, the atria keep the SA rate while a slow Purkinje escape rhythm with wide QRS complexes drives the ventricles: complete heart block.",
"figs": [
{
"src": "figs/lib/conduction-system.svg",
"cap": "The conduction pathway, the fibrous skeleton that insulates atria from ventricles, and the intrinsic rate of each pacemaker."
}
],
"qs": [
"ncp110",
"ncp118",
"ncp119",
"ncp122"
]
},
{
"id": "ap-duration-tetany",
"subj": "Physiology",
"sec": "Cardiac muscle & contraction",
"topic": "Why the heart cannot be tetanized",
"tags": [
"summation",
"tetanus",
"refractory period",
"plateau",
"skeletal vs cardiac muscle"
],
"body": "A motor neuron's action potential lasts about 1 ms, a skeletal muscle fiber's about 10 ms, and a ventricular myocyte's about 300 ms. The difference is the cardiac Phase 2 plateau, during which L-type Ca²⁺ entry balances K⁺ exit and holds the membrane near 0 mV.\n\nIn skeletal muscle the action potential and refractory period are short while the twitch lasts much longer, so a second stimulus can re-excite the fiber mid-twitch and add force. Rapid stimulation fuses the twitches into tetanus.\n\nIn heart muscle the long plateau keeps Na⁺ channels inactivated, so the absolute refractory period covers the whole contraction and runs into relaxation. A new action potential cannot start until the muscle is already relaxing, so twitches cannot summate. That guarantees the ventricles relax and refill between beats, which a pump must do.",
"figs": [
{
"src": "figs/lib/ap-duration-tetany.svg",
"cap": "Action potential length against twitch length in a neuron, skeletal muscle and ventricular muscle."
}
],
"qs": [
"ncp111",
"ncp112"
]
},
{
"id": "pacemaker-ap",
"subj": "Physiology",
"sec": "Cardiac electrophysiology",
"topic": "SA node pacemaker potential",
"tags": [
"funny current",
"HCN",
"T-type calcium",
"L-type calcium",
"automaticity",
"ivabradine",
"verapamil"
],
"body": "SA node cells have no stable resting potential. After each beat their voltage settles at about −60 mV and immediately starts to climb: this is Phase 4, the pacemaker potential.\n\nThe climb begins with the funny current (I_f): HCN channels, which open when the cell is hyperpolarized, let Na⁺ in while the K⁺ channels that repolarized the cell close. Around −55 to −50 mV, T-type Ca²⁺ channels add inward current. At threshold, about −40 mV, L-type Ca²⁺ channels open and produce a slow Phase 0 upstroke, peaking around 0 to +10 mV. Delayed-rectifier K⁺ channels then repolarize the cell (Phase 3). Fast Na⁺ channels are inactivated at these voltages, and there is no Phase 1 or Phase 2.\n\nHeart rate depends on the slope of Phase 4, the threshold and the maximum diastolic potential. Sympathetic stimulation increases I_f and Ca²⁺ currents and steepens the slope. Vagal stimulation reduces them and opens K⁺ channels, flattening the slope and making the cell more negative. Ivabradine blocks I_f and slows the rate without affecting contractility; verapamil blocks the L-type upstroke and slows both rate and AV conduction.",
"figs": [
{
"src": "figs/lib/pacemaker-ap.svg",
"cap": "The SA node action potential, colored by the current that drives each segment."
}
],
"qs": [
"ncp116",
"ncp117",
"ncp120"
]
},
{
"id": "autonomic-heart",
"subj": "Physiology",
"sec": "Autonomic control of the heart",
"topic": "Sympathetic and parasympathetic signaling in the heart",
"tags": [
"β1",
"Gs",
"cAMP",
"PKA",
"M2",
"Gi",
"phospholamban",
"lusitropy",
"adenosine",
"chronotropy",
"dromotropy",
"inotropy"
],
"body": "The autonomic nerves do not create the heartbeat; they change how fast and how strongly the heart works by acting on receptors coupled to G proteins.\n\nSympathetic nerves release norepinephrine onto β1 receptors, which activate Gs. Gs turns on adenylyl cyclase, cAMP rises and protein kinase A (PKA) is activated. PKA increases the funny and Ca²⁺ currents in the SA node (steeper Phase 4, faster rate: positive chronotropy), increases L-type Ca²⁺ current in the AV node (faster conduction: positive dromotropy), and in ventricular muscle phosphorylates L-type Ca²⁺ channels and phospholamban (stronger contraction: positive inotropy; faster relaxation: positive lusitropy).\n\nThe vagus releases acetylcholine onto M2 receptors, which activate Gi. Gi splits into two arms. αi inhibits adenylyl cyclase, lowering cAMP and reducing the funny and Ca²⁺ currents. βγ opens K⁺-ACh channels directly, hyperpolarizing nodal cells. Because the βγ arm needs no second messenger, vagal slowing begins within a beat. Vagal fibers supply the nodes and atria but hardly the ventricular muscle, so vagal stimulation slows rate and AV conduction with little direct effect on ventricular force.\n\nAdenosine acts on A1 receptors through the same Gi/K⁺ channel pathway and causes seconds of AV block, which is why it terminates AV nodal re-entrant tachycardia.",
"figs": [
{
"src": "figs/lib/autonomic-signaling.svg",
"cap": "β1 → Gs → cAMP → PKA and its three targets, versus M2 → Gi with its αi and βγ arms."
}
],
"qs": [
"ncp124",
"ncp126",
"ncp127",
"ncp128",
"ncp130"
]
},
{
"id": "sa-node-autonomic",
"subj": "Physiology",
"sec": "Autonomic control of the heart",
"topic": "How heart rate is changed at the SA node",
"tags": [
"Phase 4 slope",
"maximum diastolic potential",
"threshold",
"ivabradine",
"vasovagal syncope"
],
"body": "The SA node fires each time its pacemaker potential climbs from its most negative point (the maximum diastolic potential, about −60 mV) to threshold (about −40 mV). Rate therefore depends on three things: where the climb starts, how steep it is, and where threshold lies.\n\nSympathetic stimulation steepens the climb by increasing the funny current and Ca²⁺ currents, so threshold is reached sooner and the rate rises. Vagal stimulation does two things: it opens K⁺-ACh channels so the climb starts from a more negative voltage, and it lowers cAMP so the climb is flatter. Threshold itself usually does not move. Blocking the funny current with ivabradine also flattens the climb and slows the rate.\n\nA sudden vagal surge, as in vasovagal syncope, can halve the heart rate within a beat or two because the K⁺ channel arm acts directly.",
"figs": [
{
"src": "figs/lib/sa-node-autonomic.svg",
"cap": "SA node traces at baseline, with sympathetic stimulation and with vagal stimulation."
}
],
"qs": [
"ncp124",
"ncp129"
]
},
{
"id": "wiggers",
"subj": "Physiology",
"sec": "Cardiac cycle & output",
"topic": "The Wiggers diagram",
"tags": [
"cardiac cycle",
"isovolumetric contraction",
"isovolumetric relaxation",
"dicrotic notch",
"heart sounds",
"jugular venous pulse",
"ejection fraction",
"diastasis"
],
"body": "The Wiggers diagram lines up, on one time axis, the pressures in the left atrium, left ventricle and aorta, left ventricular volume, the ECG and the heart sounds for a single beat. At 75/min one cycle lasts 0.8 s: ventricular systole about 0.3 s, ventricular diastole about 0.5 s; atrial systole about 0.1 s.\n\nEvery valve event follows a pressure crossover. When LV pressure rises above LA pressure the mitral valve closes (S1) and isovolumetric contraction begins. When LV pressure passes aortic pressure (about 80 mm Hg) the aortic valve opens and ejection starts: rapid ejection, carrying most of the stroke volume, then reduced ejection. When LV pressure falls below aortic pressure the aortic valve closes, producing S2 and the dicrotic notch, and isovolumetric relaxation begins. When LV pressure drops below LA pressure the mitral valve opens and filling starts: rapid filling (S3 if present), then reduced filling (diastasis), then atrial systole (S4 if the ventricle is stiff), which adds the last 20–30% of filling.\n\nVolumes: end-diastolic volume about 120 mL, end-systolic about 50 mL, stroke volume about 70 mL, ejection fraction about 58% (normal 55–70%). When heart rate rises, diastole shortens much more than systole, and reduced filling is cut first.\n\nThe jugular venous pulse mirrors right atrial pressure: the a wave follows the P wave (atrial contraction), the c wave follows the QRS (tricuspid bulging), the v wave builds in late systole (atrial filling), and the x and y descents follow atrial relaxation and tricuspid opening.",
"figs": [
{
"src": "figs/lib/wiggers-diagram.svg",
"cap": "One cardiac cycle: LA, LV and aortic pressures, LV volume, ECG and heart sounds, with phases A–G."
}
],
"qs": [
"ncp131",
"ncp132",
"ncp133",
"ncp134",
"ncp135",
"ncp136",
"ncp137"
]
},
{
"id": "pv-loop",
"subj": "Physiology",
"sec": "Cardiac cycle & output",
"topic": "Pressure–volume loops: preload, afterload and contractility",
"tags": [
"PV loop",
"ESPVR",
"stroke volume",
"ejection fraction",
"Frank–Starling",
"dobutamine",
"phenylephrine",
"stroke work",
"wall tension",
"Laplace"
],
"body": "A left ventricular pressure–volume loop traces one heartbeat counter-clockwise. Filling runs along the bottom from end-systolic to end-diastolic volume. At the bottom-right corner the mitral valve closes and the ventricle squeezes with both valves shut (isovolumetric contraction, the right side). At the top-right the aortic valve opens and ejection runs leftward along the top. At the top-left the aortic valve closes and the ventricle relaxes with both valves shut (the left side), until the mitral valve opens at the bottom-left. The loop's width is the stroke volume and its area is the stroke work.\n\nEach determinant of stroke volume moves a different part. More preload (fluids, leg raise) moves the end-diastolic corner right: wider loop, larger stroke volume, end-systolic volume about the same. More afterload (phenylephrine, hypertension, aortic stenosis) makes the loop taller and moves the end-systolic point right: narrower loop, smaller stroke volume. More contractility (dobutamine, sympathetic stimulation, digoxin) moves the end-systolic point left and steepens the end-systolic pressure–volume relationship: wider loop, larger stroke volume and ejection fraction.\n\nThe Frank–Starling law works at the cell level: longer sarcomeres have better actin–myosin overlap and greater Ca²⁺ sensitivity, so the same Ca²⁺ gives more force. Myocardial O₂ use tracks wall tension (Laplace: tension rises with pressure and radius), so pressure work costs far more O₂ than volume work.",
"figs": [
{
"src": "figs/lib/pv-loop-shifts.svg",
"cap": "PV loops with more preload, more afterload and more contractility, each against the normal loop."
}
],
"qs": [
"ncp138",
"ncp140",
"ncp141",
"ncp142",
"ncp143"
]
},
{
"id": "cardiac-output-fick",
"subj": "Physiology",
"sec": "Cardiac cycle & output",
"topic": "Cardiac output and the Fick principle",
"tags": [
"cardiac output",
"stroke volume",
"heart rate",
"Fick",
"mixed venous",
"ejection fraction",
"tachycardia"
],
"body": "Cardiac output = heart rate × stroke volume, about 5 L/min at rest. Stroke volume = end-diastolic volume − end-systolic volume; ejection fraction = stroke volume ÷ end-diastolic volume (normal about 55–70%).\n\nThe Fick principle measures cardiac output from oxygen balance: the O₂ the body consumes each minute must equal the O₂ the blood picks up in the lungs. So CO = O₂ consumption ÷ (arterial O₂ content − mixed venous O₂ content). Mixed venous blood must be sampled from the pulmonary artery, where venous blood from the whole body has mixed. Watch units: contents are often given per dL and must be converted to per L.\n\nRaising heart rate raises cardiac output only while stroke volume holds up. Because diastole shortens much more than systole, very fast rates (for example 190/min in SVT) leave too little filling time, end-diastolic volume and stroke volume fall, and cardiac output drops.",
"figs": [
{
"src": "figs/lib/fick-principle.svg",
"cap": "The Fick principle: O₂ uptake in the lungs equals O₂ use by the tissues."
}
],
"qs": [
"ncp139",
"ncp144",
"ncp145"
]
},
{
"id": "poiseuille-flow",
"subj": "Physiology",
"sec": "Hemodynamics",
"topic": "Poiseuille's law, velocity and turbulence",
"tags": [
"resistance",
"radius",
"fourth power",
"Reynolds number",
"bruit",
"flow murmur",
"anemia",
"stenosis",
"continuity"
],
"body": "Flow through a vessel = pressure difference ÷ resistance, and Poiseuille's law gives resistance = 8 × viscosity × length ÷ (π × radius⁴). Because of the fourth power, radius dominates: half the radius gives 16 times the resistance; a 20% wider radius roughly doubles flow (1.2⁴ ≈ 2.1). That is why arterioles, with their muscular walls, control both blood pressure and the distribution of flow.\n\nFlow and velocity are different. In vessels in series, flow is the same everywhere, but velocity = flow ÷ cross-sectional area. In a stenosis that cuts the radius to a third, the area falls to a ninth and velocity rises about ninefold. Velocity is lowest in the capillaries because their total cross-sectional area is the largest.\n\nWhether flow stays laminar or turns turbulent is predicted by the Reynolds number (density × velocity × diameter ÷ viscosity). High velocity, a large diameter, low viscosity (anemia) and abrupt geometry changes raise it. Turbulence is audible: a bruit over a stenosed artery, a flow murmur in anemia, Korotkoff sounds under a blood pressure cuff.",
"figs": [
{
"src": "figs/lib/poiseuille-stenosis.svg",
"cap": "Flow rises with the fourth power of radius; through a narrowing, velocity rises and flow turns turbulent."
}
],
"qs": [
"ncp147",
"ncp148",
"ncp153"
]
},
{
"id": "compliance-pulse-pressure",
"subj": "Physiology",
"sec": "Hemodynamics",
"topic": "Arterial compliance, pulse pressure and MAP",
"tags": [
"pulse pressure",
"isolated systolic hypertension",
"compliance",
"mean arterial pressure",
"hyperthyroidism",
"aortic regurgitation"
],
"body": "Compliance is how much volume a vessel takes per unit rise in pressure (ΔV ÷ ΔP). Veins are very compliant and hold most of the blood volume; arteries are stiffer and act as a pressure reservoir.\n\nPulse pressure (systolic − diastolic) is roughly stroke volume ÷ arterial compliance. A bigger stroke volume or stiffer arteries widen it. Aging replaces elastin with collagen, halving compliance can double pulse pressure, and the result is isolated systolic hypertension. Diastolic pressure is set mainly by total peripheral resistance, which controls how fast blood runs off between beats.\n\nWide pulse pressure: aging arteries, aortic regurgitation, hyperthyroidism, anemia, fever (higher stroke volume, lower resistance). Narrow pulse pressure: hemorrhage, heart failure, cardiac tamponade, aortic stenosis.\n\nMean arterial pressure ≈ diastolic + one third of pulse pressure, because diastole lasts longer than systole; at very fast heart rates the estimate becomes less accurate. MAP = cardiac output × total peripheral resistance.",
"figs": [
{
"src": "figs/lib/pulse-pressure-compliance.svg",
"cap": "Same stroke volume, half the compliance, twice the pulse pressure."
}
],
"qs": [
"ncp149",
"ncp150",
"ncp152"
]
},
{
"id": "series-parallel",
"subj": "Physiology",
"sec": "Hemodynamics",
"topic": "Series and parallel resistance; total peripheral resistance",
"tags": [
"TPR",
"parallel circulation",
"nephrectomy",
"AV fistula",
"portal system",
"Ohm's law",
"vasopressor"
],
"body": "For the whole systemic circulation, flow (cardiac output) = (mean arterial pressure − right atrial pressure) ÷ total peripheral resistance. Normal TPR is about 20 mmHg·min/L (100 mmHg ÷ 5 L/min).\n\nResistances in series add (R = R1 + R2 + R3), as with artery → arteriole → capillary within one organ; flow is the same through each. Resistances in parallel combine by reciprocals (1/R = 1/R1 + 1/R2 + …), so total resistance is less than any single bed and pressure is the same at each entrance. Most organs are in parallel, which lets each one regulate its own flow without affecting arterial pressure.\n\nRemoving a parallel bed (nephrectomy, amputation) raises TPR; adding one (pregnancy's placenta, an arteriovenous fistula) lowers it. Exceptions where beds lie in series: the hepatic portal system, the hypophyseal portal system and the glomerular → peritubular capillaries of the kidney. Vasopressors such as norepinephrine raise blood pressure mainly by α1 arteriolar constriction, raising TPR.",
"figs": [
{
"src": "figs/lib/series-parallel-resistance.svg",
"cap": "Series resistances add; parallel resistances combine by reciprocals."
}
],
"qs": [
"ncp146",
"ncp151",
"ncp152"
]
},
{
"id": "function-curves",
"subj": "Physiology",
"sec": "Hemodynamics",
"topic": "Cardiac and vascular function curves (Guyton)",
"tags": [
"venous return",
"mean systemic filling pressure",
"MSFP",
"right atrial pressure",
"operating point",
"AV fistula",
"spinal anesthesia",
"heart failure",
"vasopressor"
],
"body": "Cardiac output and venous return must be equal at steady state, and the function-curve graph finds that point. Both are plotted against right atrial pressure (RAP). The cardiac function curve rises with RAP (Frank–Starling) until it plateaus. The vascular (venous return) curve falls as RAP rises, because venous return = (mean systemic filling pressure − RAP) ÷ resistance to venous return. It reaches zero when RAP equals the mean systemic filling pressure (MSFP, about 7 mmHg), and it plateaus below RAP ≈ 0 because the great veins collapse.\n\nMSFP is the pressure throughout the circulation if the heart stopped; it is set by blood volume and venous tone, not by arterioles or the heart.\n\nThree kinds of change, three patterns. Volume or venous tone (transfusion, hemorrhage, spinal anesthesia, venoconstrictors) shifts the venous return curve in parallel: CO and RAP move in the same direction. Contractility (inotropes, MI, heart failure) shifts the cardiac curve: CO and RAP move in opposite directions. Total peripheral resistance (vasopressors, AV fistula, exercise) rotates the venous return curve around the same MSFP and shifts the cardiac curve via afterload, so both curves move together: CO changes with RAP about the same.\n\nIn heart failure, renal fluid retention raises MSFP: output recovers slightly on the depressed cardiac curve but RAP rises much more, producing congestion and edema.",
"figs": [
{
"src": "figs/lib/guyton-curves.svg",
"cap": "Volume, contractility and resistance changes on the cardiac and venous return curves, and fluid retention in heart failure."
}
],
"qs": [
"ncp154",
"ncp155",
"ncp156",
"ncp157",
"ncp158",
"ncp159",
"ncp160",
"ncp161"
]
},
{
"id": "bp-regulation",
"subj": "Physiology",
"sec": "Blood pressure regulation",
"topic": "Baroreflex, chemoreceptors and the renin–angiotensin–aldosterone system",
"tags": [
"baroreceptor",
"carotid sinus",
"CN IX",
"CN X",
"NTS",
"chemoreceptor",
"renin",
"ACE inhibitor",
"ARB",
"spironolactone",
"ANP",
"macula densa",
"renal artery stenosis"
],
"body": "Blood pressure = cardiac output × total peripheral resistance, and it is controlled on two time scales.\n\nShort term, the baroreceptor reflex works in seconds. Stretch receptors in the carotid sinus (afferents in CN IX) and aortic arch (CN X) signal to the nucleus tractus solitarius. A fall in pressure reduces their firing, so sympathetic output rises and vagal output falls: heart rate, contractility and arteriolar and venous tone go up. Pressure on the carotid sinus (a tight collar, carotid massage) mimics high pressure and slows the heart. Baroreceptors reset to a sustained pressure within days, so they cannot correct chronic hypertension. Peripheral chemoreceptors (carotid and aortic bodies) fire when PaO2 falls below about 60 mmHg and raise sympathetic tone and pressure along with breathing.\n\nLong term, the kidneys set pressure by controlling volume. Renin from juxtaglomerular cells is the rate-limiting step; it is released by low renal perfusion pressure, sympathetic β1 stimulation and low NaCl at the macula densa. Angiotensin II (formed by ACE in lung endothelium) constricts arterioles and the efferent arteriole, releases aldosterone and ADH and causes thirst; it also feeds back to suppress renin. ANP, released by atrial stretch, opposes the whole system.\n\nDrug fingerprints: ACE inhibitors raise renin and Ang I and lower Ang II and aldosterone; ARBs raise Ang II; spironolactone raises aldosterone; β-blockers lower renin. In bilateral renal artery stenosis, GFR depends on Ang II constricting the efferent arteriole, so ACE inhibitors or ARBs can cause acute kidney injury.",
"figs": [
{
"src": "figs/lib/raas-cascade.svg",
"cap": "The RAAS cascade, its triggers, and where ACE inhibitors, ARBs and aldosterone antagonists act."
}
],
"qs": [
"ncp162",
"ncp163",
"ncp164",
"ncp165",
"ncp166",
"ncp167",
"ncp168",
"ncp169"
]
},
{
"id": "ecg-rhythms",
"subj": "Physiology",
"sec": "ECG",
"topic": "Rhythm strips: AV blocks, atrial fibrillation, flutter and torsades",
"tags": [
"first-degree AV block",
"Mobitz I",
"Wenckebach",
"Mobitz II",
"third-degree AV block",
"atrial fibrillation",
"atrial flutter",
"torsades de pointes",
"long QT",
"Jervell and Lange-Nielsen",
"pacemaker",
"anticoagulation"
],
"body": "Read every strip in the same order: is there a P wave for every QRS, is the rhythm regular, and what is the rate (1500 ÷ small squares between R waves, or 300 ÷ large squares)?\n\nAV blocks are defined by the P–QRS relationship. First degree: PR longer than 0.20 s but constant, every P conducts; often vagal and benign. Mobitz I (Wenckebach): PR lengthens beat by beat until a P is dropped; the block is in the AV node, usually benign, and improves with atropine or exercise. Mobitz II: PR constant, then a P suddenly fails to conduct; the block is below the AV node (His–Purkinje), it can progress to complete block, and it needs a pacemaker. Third degree: P waves and QRS complexes march independently; a junctional (40–60/min, narrow) or ventricular (20–40/min, wide) escape rhythm drives the ventricles; treat with a pacemaker.\n\nAtrial fibrillation: irregularly irregular rhythm with no P waves and a chaotic baseline. The ventricular rate is set by the AV node's refractory period. Atrial stasis forms clots, so stroke prevention needs anticoagulation (warfarin or a DOAC); rate control (β-blocker, diltiazem, digoxin) treats symptoms. Atrial flutter: a re-entrant circuit around the tricuspid annulus gives sawtooth F waves at about 300/min, conducted 2:1 (rate 150), 3:1 or 4:1 (rate 75); ablation of the cavotricuspid isthmus is definitive.\n\nTorsades de pointes is polymorphic VT twisting around the baseline, set up by a long QT. QT-prolonging drugs (antiarrhythmics IA/III, macrolides, haloperidol, TCAs, ondansetron), low K⁺, Mg²⁺ or Ca²⁺ and congenital long QT (Romano–Ward, autosomal dominant; Jervell and Lange-Nielsen, autosomal recessive with deafness) slow repolarization and allow early afterdepolarizations. Treat with IV magnesium sulfate.",
"figs": [
{
"src": "figs/lib/ecg-rhythm-gallery.svg",
"cap": "Normal sinus rhythm, the AV blocks, atrial fibrillation, atrial flutter with 2:1 block and torsades de pointes on ECG paper."
}
],
"qs": [
"ncp175",
"ncp178",
"ncp179",
"ncp180",
"ncp181",
"ncp182",
"ncp184",
"ncp185"
]
},
{
"id": "ecg-basics",
"subj": "Physiology",
"sec": "ECG",
"topic": "ECG paper, intervals, axis and lead territories",
"tags": [
"small square",
"QT interval",
"PR interval",
"heart rate",
"axis",
"hexaxial",
"lead territories",
"STEMI",
"NSTEMI",
"injury current",
"LVH",
"hyperkalemia"
],
"body": "At 25 mm/s, a small square is 0.04 s and a large square 0.20 s; 10 mm = 1 mV. Heart rate = 1500 ÷ small squares between R waves.\n\nNormal values: P wave under 0.11 s; PR 0.12–0.20 s (AV conduction, lengthened by vagal tone or AV nodal disease); QRS about 0.06–0.10 s (wide in bundle branch block or ventricular hypertrophy); QT 0.25–0.43 s (QRS onset to end of T: total ventricular electrical systole). ST segment = plateau, ventricles fully depolarized.\n\nDeflection rule: depolarization toward a lead's positive pole is upright, away is downward, perpendicular is isoelectric; repolarization is the reverse. The axis is found from limb leads: an isoelectric lead means the vector is at right angles to it, and a positive lead tells you which end. Normal axis is −30° to +90°.\n\nLead territories: V1–V2 septum, V3–V4 anterior (LAD), V5–V6 and I, aVL lateral, II, III, aVF inferior. ST elevation = transmural injury (STEMI, usually complete occlusion); ST depression or T inversion = subendocardial ischemia; with raised troponin it is an NSTEMI. The ST shift is caused by injury current between partly depolarized ischemic cells and healthy cells.\n\nElectrolytes: hyperkalemia gives peaked T waves, then a wide QRS (less negative resting potential inactivates Na⁺ channels); hypokalemia gives flat T and U waves. LV hypertrophy gives tall QRS voltage in the lateral leads.",
"figs": [
{
"src": "figs/lib/ecg-axis.svg",
"cap": "The hexaxial reference system and how to find the QRS axis from an isoelectric lead."
}
],
"qs": [
"ncp170",
"ncp171",
"ncp172",
"ncp173",
"ncp174",
"ncp176",
"ncp177",
"ncp184"
]
},
{
"id": "starling-edema",
"subj": "Physiology",
"sec": "Microcirculation & edema",
"topic": "Starling forces, edema and lymph",
"tags": [
"Starling forces",
"net filtration pressure",
"capillary hydrostatic pressure",
"plasma oncotic pressure",
"albumin",
"filtration coefficient",
"Kf",
"edema",
"lymphedema",
"chylothorax",
"kwashiorkor",
"heart failure",
"amlodipine"
],
"body": "Four forces decide whether fluid leaves or enters a capillary. Capillary hydrostatic pressure (Pc) and interstitial oncotic pressure (πif) push fluid out; plasma oncotic pressure (πp, mainly albumin) and interstitial hydrostatic pressure (Pif) push it back in. Net filtration pressure = (Pc + πif) − (πp + Pif). A negative Pif acts as suction and increases filtration; when tissue fluid builds up, Pif turns positive and pushes back, a safety factor against edema. Flow = Kf × NFP, where Kf (permeability × surface area) is highest in the fenestrated glomerulus and lowest in brain and retina, sealed by tight junctions.\n\nPc is highest at the arteriolar end and falls along the capillary, so fluid is filtered early and partly reabsorbed late. About 20 L/day is filtered, 16–18 L reabsorbed, and the remaining 2–4 L, with the protein that leaked, returns as lymph.\n\nEdema has four causes. Raised Pc: heart failure (left → pulmonary edema, right → ankle edema, raised JVP, hepatomegaly), venous obstruction, and arteriolar dilators such as amlodipine that pass more arterial pressure to the capillaries. Low πp: nephrotic syndrome, cirrhosis, kwashiorkor. Raised permeability: burns, sepsis, inflammation (protein-rich exudate). Lymphatic obstruction: node dissection, filariasis (protein-rich, firm, eventually non-pitting). Fat-rich lymph from the gut (chyle) runs in the thoracic duct; injury causes a milky chylothorax that worsens after fatty meals.",
"figs": [
{
"src": "figs/lib/starling-capillary.svg",
"cap": "Starling forces along a capillary: filtration at the arteriolar end, reabsorption at the venular end, with the net filtration pressure formula worked at each end."
},
{
"src": "figs/lib/edema-mechanisms.svg",
"cap": "The four mechanisms of edema with clinical examples and the character of the fluid each produces."
}
],
"qs": [
"ncp186",
"ncp187",
"ncp188",
"ncp189",
"ncp190",
"ncp191",
"ncp192",
"ncp193"
]
},
{
"id": "special-circulations",
"subj": "Physiology",
"sec": "Special circulations",
"topic": "Coronary, cerebral, pulmonary, renal and fetal circulations",
"tags": [
"coronary blood flow",
"diastole",
"tachycardia",
"adenosine",
"cerebral blood flow",
"PaCO2",
"hyperventilation",
"Cushing reflex",
"hypoxic pulmonary vasoconstriction",
"fetal circulation",
"foramen ovale",
"ductus arteriosus",
"PDA",
"indomethacin",
"prostaglandin E1",
"efferent arteriole",
"angiotensin II",
"renal artery stenosis"
],
"body": "Each organ adjusts its own flow to its job. Coronary: the contracting left ventricle squeezes its own vessels, so LV perfusion happens mainly in diastole. Tachycardia shortens diastole and cuts perfusion time just as demand rises; metabolic vasodilators (adenosine, NO, CO₂) match flow to work.\n\nCerebral: flow is autoregulated over a wide pressure range and is controlled chiefly by PaCO₂. Hyperventilation lowers PaCO₂, constricts cerebral arterioles and causes lightheadedness. Rising intracranial pressure produces the Cushing reflex: brainstem ischemia drives sympathetic hypertension, and carotid and aortic baroreceptors then slow the heart; irregular breathing completes the triad.\n\nPulmonary: the only bed where hypoxia causes vasoconstriction, diverting blood to ventilated alveoli. Global hypoxia (altitude, COPD) raises pulmonary pressure and can lead to cor pulmonale. Gravity sends more blood to dependent lung, so \"good lung down\" improves oxygenation.\n\nRenal: GFR depends on glomerular capillary pressure. Angiotensin II constricts the efferent arteriole and props up GFR when perfusion is low, which is why ACE inhibitors and ARBs drop GFR in bilateral renal artery stenosis. Prostaglandins dilate the afferent arteriole; NSAIDs remove that support.\n\nFetal: oxygenated umbilical vein blood bypasses the liver (ductus venosus), enters the IVC, crosses the foramen ovale to the left heart and goes to the brain. SVC blood goes to the right ventricle and through the ductus arteriosus to the lower body. Prostaglandin E keeps the ductus open; indomethacin closes a PDA and PGE₁ keeps it open in duct-dependent lesions.",
"figs": [
{
"src": "figs/crs/sc-coronary.jpg",
"cap": "Coronary blood flow through the cardiac cycle: left ventricular flow falls in systole and peaks in diastole."
},
{
"src": "figs/crs/sc-fetal.jpg",
"cap": "Fetal circulation with its three shunts: ductus venosus, foramen ovale and ductus arteriosus."
}
],
"qs": [
"ncp194",
"ncp195",
"ncp196",
"ncp197",
"ncp198",
"ncp199",
"ncp1100",
"ncp1101"
]
},
{
"id": "heart-sounds-murmurs",
"subj": "Physiology",
"sec": "Heart sounds & murmurs",
"topic": "Heart sounds, splitting and valve murmurs",
"tags": [
"S1",
"S2",
"physiologic splitting",
"paradoxical splitting",
"S3",
"S4",
"aortic stenosis",
"aortic regurgitation",
"mitral stenosis",
"mitral regurgitation",
"opening snap",
"papillary muscle rupture",
"rheumatic fever",
"atrial fibrillation",
"eccentric hypertrophy",
"concentric hypertrophy",
"pulse pressure"
],
"body": "S1 is mitral and tricuspid closure at the start of systole; S2 is aortic (A2) and pulmonic (P2) closure at its end. Inspiration draws more blood into the right heart and lowers pulmonary impedance, delaying P2, so S2 splits normally on inspiration. Wide fixed splitting suggests an ASD; paradoxical splitting (split on expiration) suggests LBBB or aortic stenosis.\n\nS3 follows S2 in early diastole, from rapid ventricular filling: normal in children, athletes and pregnancy, but in older adults a sign of a dilated, volume-overloaded ventricle. S4 comes just before S1, when the atrium contracts into a stiff ventricle: concentric LVH from hypertension, aortic stenosis or HCM. S4 needs atrial contraction, so it vanishes in AF.\n\nSystolic murmurs: aortic stenosis is crescendo-decrescendo at the right upper sternal border radiating to the carotids, with an LV–aortic systolic gradient, narrow pulse pressure, syncope and angina. Mitral regurgitation is holosystolic and blowing at the apex radiating to the axilla; acute MR days after an MI points to papillary muscle rupture with sudden pulmonary edema.\n\nDiastolic murmurs: aortic regurgitation is an early decrescendo at the left sternal border with a wide pulse pressure and bounding pulse signs (de Musset, Quincke). Mitral stenosis, usually rheumatic, gives an opening snap then a low mid-diastolic rumble at the apex; the dilated left atrium predisposes to AF.\n\nLoad patterns: regurgitant lesions cause volume overload and eccentric hypertrophy; stenotic outflow lesions and hypertension cause pressure overload and concentric hypertrophy.",
"figs": [
{
"src": "figs/lib/murmur-timing.svg",
"cap": "Murmur timing against S1 and S2 for the main valve lesions, with location and radiation of each."
},
{
"src": "figs/lib/wiggers-diagram.svg",
"cap": "Wiggers diagram linking heart sounds to pressure and volume changes in the cardiac cycle."
}
],
"qs": [
"ncp1102",
"ncp1103",
"ncp1104",
"ncp1105",
"ncp1106",
"ncp1107",
"ncp1108",
"ncp1109"
]
},
{
"id": "coagulation-labs",
"subj": "Physiology",
"sec": "Hemostasis",
"topic": "Coagulation cascade, lab tests and bleeding disorders",
"tags": [
"coagulation cascade",
"intrinsic pathway",
"extrinsic pathway",
"PT",
"aPTT",
"bleeding time",
"hemophilia",
"von Willebrand disease",
"vitamin K",
"DIC",
"factor XIII",
"protein C",
"antithrombin",
"heparin",
"warfarin",
"aspirin",
"alteplase",
"plasmin",
"clot retraction",
"calcium"
],
"body": "Hemostasis has two parts: the platelet plug and the clotting factor cascade. Platelet problems cause surface bleeding (petechiae, nosebleeds, gums, heavy periods) and a long bleeding time. Factor problems cause deep bleeding into joints and muscles.\n\nThe extrinsic pathway starts when tissue factor (thromboplastin) binds factor VII; TF–VIIa activates X directly and can clot blood in about 15 seconds. The PT measures it. The intrinsic pathway starts on collagen or glass: XII → XI → IX, with VIIIa as cofactor; the aPTT measures it. Both feed the common pathway: Xa with Va makes thrombin, thrombin makes fibrin, and XIIIa cross-links it. Only XII → XIIa and XIIa → XIa proceed without calcium.\n\nVitamin K lets the liver γ-carboxylate II, VII, IX, X and proteins C and S. Brakes: antithrombin (inactivates thrombin and Xa; boosted by heparin), activated protein C with protein S (degrades Va and VIIIa; activated by thrombin–thrombomodulin), and TFPI. Fibrinolysis: t-PA (alteplase) converts plasminogen to plasmin, which digests fibrin into D-dimers. Platelets also contract the clot (retraction).\n\nPatterns: hemophilia A/B, long aPTT only, X-linked joint bleeding. von Willebrand disease: long bleeding time, often long aPTT (vWF carries VIII), autosomal. Vitamin K deficiency or warfarin: long PT and aPTT. DIC: long PT and aPTT, low platelets and fibrinogen, high D-dimer. ITP: low platelets, long bleeding time. Aspirin: long bleeding time only. Factor XIII deficiency: all screening tests normal, delayed rebleeding.",
"figs": [
{
"src": "figs/lib/coag-cascade.svg",
"cap": "The coagulation cascade arranged by the test that measures each pathway, with the vitamin K dependent factors and natural anticoagulants."
},
{
"src": "figs/lib/bleeding-labs.svg",
"cap": "Bleeding disorders by their PT, aPTT, bleeding time and platelet count."
}
],
"qs": [
"ncp1110",
"ncp1111",
"ncp1112",
"ncp1113",
"ncp1114",
"ncp1115",
"ncp1116",
"ncp1117",
"ncp1118",
"ncp1119",
"ncp1120",
"ncp1121"
]
},
{
"id": "blood-groups-transfusion",
"subj": "Physiology",
"sec": "Blood groups & transfusion",
"topic": "ABO and Rh, pretransfusion testing, reactions and transplant rejection",
"tags": [
"ABO",
"Rh",
"anti-D immunoglobulin",
"hemolytic disease of the newborn",
"antibody screen",
"acute hemolytic reaction",
"TRALI",
"TACO",
"febrile reaction",
"anaphylaxis",
"IgA deficiency",
"washed red cells",
"irradiation",
"leukoreduction",
"TA-GVHD",
"citrate",
"hypocalcemia",
"restrictive transfusion",
"hyperacute rejection",
"cyclosporine"
],
"body": "ABO antibodies form naturally in infancy and are mainly IgM; type O people also make IgG anti-A and anti-B, which can cross the placenta and cause mild ABO hemolytic disease, even in a first pregnancy. An ABO-mismatched transfusion lets preformed IgM bind donor cells and fix complement within minutes: intravascular hemolysis with fever, back pain, red urine and DIC.\n\nRh(D) antibodies form only after exposure. An unsensitized Rh-negative mother gets anti-D immunoglobulin at 28 weeks and within 72 hours of delivering an Rh-positive baby. In hemolytic disease of the newborn, fetal anemia drives extramedullary hematopoiesis, enlarging the liver and spleen and releasing nucleated red cells.\n\nPretransfusion testing: the type finds ABO and Rh; the antibody screen tests the recipient's plasma against group O reagent cells for non-ABO alloantibodies; the direct Coombs test looks for antibody on the patient's own cells.\n\nReactions by time: anaphylaxis (minutes, anti-IgA in IgA deficiency, give washed cells); acute hemolytic (minutes); TRALI (within 6 h, donor anti-HLA, fever, hypotension, normal BNP, supportive care); TACO (volume overload, hypertension, high BNP, diuretics); febrile non-hemolytic (donor leukocyte cytokines, prevented by leukoreduction); delayed hemolytic (days, IgG to minor antigens); TA-GVHD (weeks, prevented by irradiation, highest risk with immunosuppressed recipients and related donors). Massive transfusion causes hypocalcemia because citrate chelates ionized calcium. The restrictive strategy transfuses below 7 g/dL, aiming for 7–9 g/dL.\n\nTransplant rejection: hyperacute (minutes, preformed antibodies), acute (days to weeks, T cells), chronic (months to years). Cyclosporine binds cyclophilin and blocks calcineurin, stopping IL-2; it causes nephrotoxicity, gingival hyperplasia and hirsutism.",
"figs": [
{
"src": "figs/lib/transfusion-reactions.svg",
"cap": "Transfusion reactions arranged by time of onset, with the cause, the clinical clue and the management of each."
}
],
"qs": [
"ncp1122",
"ncp1123",
"ncp1124",
"ncp1125",
"ncp1126",
"ncp1127",
"ncp1128",
"ncp1129",
"ncp1130",
"ncp1131",
"ncp1132",
"ncp1133"
]
},
{
"id": "respiratory-mechanics",
"subj": "Physiology",
"sec": "Respiratory mechanics",
"topic": "Pleural pressure, compliance, surfactant and airway control",
"tags": [
"pleural pressure",
"transpulmonary pressure",
"pneumothorax",
"compliance",
"emphysema",
"pulmonary fibrosis",
"surfactant",
"law of Laplace",
"neonatal respiratory distress",
"M3 receptor",
"ipratropium",
"Dalton's law",
"Henry's law",
"water vapor pressure"
],
"body": "The lung recoils inward and the chest wall springs outward, so pleural pressure is about −5 cmH₂O at rest. Transpulmonary pressure (alveolar − pleural) is the distending pressure that holds the lung open. In a pneumothorax pleural pressure rises to 0, transpulmonary pressure falls to 0 and the lung collapses.\n\nCompliance = ΔV/ΔP, about 200 mL/cmH₂O normally. Fibrosis stiffens the lung and lowers it; emphysema destroys elastic fibers and raises it. Surface tension in the alveolar fluid adds to recoil; by Laplace, P = 2T/r, so small alveoli collapse first. Surfactant from type II cells lowers surface tension, especially in small alveoli; it is deficient before about 34 weeks, causing neonatal respiratory distress.\n\nAirway smooth muscle: vagal acetylcholine acts on M3 (Gq → IP₃ → Ca²⁺) to constrict; ipratropium blocks it. β₂ agonists relax via Gs and cAMP.\n\nGas laws: inspired tracheal PO₂ = (PB − 47) × 0.21, about 150 mmHg at sea level and about 70 mmHg at 380 mmHg. Dissolved gas = partial pressure × solubility; CO₂ is about 20 times more soluble than O₂, so far more is dissolved despite a lower partial pressure.",
"figs": [
{
"src": "figs/lib/pleural-pressures.svg",
"cap": "Pleural, alveolar and transpulmonary pressures in a normal chest and after a pneumothorax."
}
],
"qs": [
"ncp1134",
"ncp1135",
"ncp1136",
"ncp1137",
"ncp1138",
"ncp1139",
"ncp1140",
"ncp1141"
]
},
{
"id": "lung-volumes-ventilation",
"subj": "Physiology",
"sec": "Lung volumes & ventilation",
"topic": "Lung volumes, dead space, alveolar ventilation and flow-volume loops",
"tags": [
"TLC",
"FRC",
"RV",
"IC",
"ERV",
"vital capacity",
"helium dilution",
"plethysmography",
"dead space",
"Bohr equation",
"alveolar ventilation",
"PaCO2",
"dynamic airway compression",
"flow-volume loop",
"obstructive",
"restrictive",
"FEV1/FVC"
],
"body": "Volumes add into capacities: TLC = IC + ERV + RV; FRC = ERV + RV; VC = IC + ERV. Spirometry cannot measure RV, so FRC and TLC need helium dilution (measures only gas connected to the airways) or body plethysmography (Boyle's law, measures all thoracic gas). In COPD plethysmography reads higher; the difference is trapped gas.\n\nAlveolar ventilation = (VT − VD) × rate. Added dead space, such as ventilator tubing, lowers it even when minute ventilation is unchanged. The Bohr equation measures physiological dead space: VD = VT × (PaCO₂ − PECO₂)/PaCO₂; pulmonary embolism adds alveolar dead space. PaCO₂ is inversely proportional to alveolar ventilation: one-third the ventilation means three times the PaCO₂.\n\nDuring forced expiration, flow is effort-dependent only near TLC. After that, dynamic airway compression makes it effort-independent: pleural pressure exceeds airway pressure beyond the equal pressure point.\n\nObstructive disease (COPD, emphysema, asthma): FEV₁/FVC below 0.70, high TLC and RV, scooped loop shifted to high volumes. Restrictive disease (fibrosis): normal or high FEV₁/FVC, low TLC, tall narrow loop shifted to low volumes.",
"figs": [
{
"src": "figs/lib/lung-volumes-loops.svg",
"cap": "A spirogram labeled with the lung volumes and capacities, beside normal, obstructive and restrictive flow-volume loops."
}
],
"qs": [
"ncp1142",
"ncp1143",
"ncp1144",
"ncp1145",
"ncp1146",
"ncp1147"
]
},
{
"id": "gas-exchange-diffusion",
"subj": "Physiology",
"sec": "Gas exchange",
"topic": "Respiratory membrane, Fick's law and diffusing capacity",
"tags": [
"respiratory membrane",
"Fick's law",
"diffusion",
"DLCO",
"diffusing capacity",
"perfusion-limited",
"diffusion-limited",
"carbon monoxide",
"nitrous oxide",
"transit time",
"fibrosis",
"emphysema",
"pulmonary edema",
"altitude",
"alveolar hemorrhage",
"solubility"
],
"body": "Gas crosses the respiratory membrane by simple diffusion. From air to blood the membrane is a surfactant film, the thin type I pneumocyte, a fused basement membrane and the capillary endothelium, under 0.5 µm in most places. Fick's law sets the rate: V = (A × D × ΔP) / T. Surface area falls in emphysema and after resection; thickness rises in fibrosis and interstitial edema; the gradient falls at altitude. D is proportional to solubility over the square root of molecular weight, which makes CO2 diffuse about 20 times faster than O2 even though its gradient is only about 6 mmHg. Diffusion problems therefore lower PaO2 first and leave PaCO2 normal.\n\nA gas is perfusion-limited when it equilibrates early in the capillary (N2O, and O2 at rest by about 0.25 s of a 0.75 s transit): more uptake needs more blood flow. A gas is diffusion-limited when it never equilibrates (CO, which hemoglobin binds so avidly that plasma PCO stays near zero): uptake is set by the membrane. O2 becomes diffusion-limited in fibrosis, heavy exercise and at altitude, which is why these patients desaturate with exertion.\n\nDLCO falls in emphysema (lost surface area), fibrosis and edema (thicker barrier), anemia and pulmonary vascular disease. It rises in polycythemia, alveolar hemorrhage (red cells in the alveoli bind the CO), increased pulmonary blood volume and asthma. Obstruction with a low DLCO is emphysema; obstruction with a normal or high DLCO is asthma or chronic bronchitis.",
"figs": [
{
"src": "figs/lib/diffusion-curves.svg",
"cap": "Perfusion-limited and diffusion-limited gas transfer along the pulmonary capillary."
},
{
"src": "figs/crs/ge-fick.jpg",
"cap": "Fick's law and the diseases that change each of its terms."
}
],
"qs": [
"ncr139",
"ncr144"
]
},
{
"id": "vq-hypoxemia",
"subj": "Physiology",
"sec": "Gas exchange",
"topic": "Pulmonary circulation, V/Q matching and the causes of hypoxemia",
"tags": [
"pulmonary circulation",
"hypoxic pulmonary vasoconstriction",
"West zones",
"V/Q ratio",
"shunt",
"dead space",
"A–a gradient",
"alveolar gas equation",
"hypoventilation",
"altitude",
"pulmonary embolism",
"physiologic shunt",
"nitric oxide",
"cor pulmonale",
"HAPE",
"recruitment"
],
"body": "The pulmonary circulation carries the whole cardiac output at a mean pressure of about 15 mmHg, with about one tenth of systemic resistance. Rising flow recruits closed capillaries and distends open ones, so pressure barely rises. Low alveolar PO2 (below about 70 mmHg) constricts nearby arterioles: O2-sensitive K+ channels close, the cell depolarizes and L-type Ca2+ channels open. Local hypoxic vasoconstriction diverts blood to ventilated lung; global hypoxia (altitude, severe COPD) raises pulmonary resistance and leads to pulmonary hypertension and cor pulmonale, and uneven constriction at altitude causes HAPE. NO and prostacyclin dilate pulmonary vessels; endothelin and thromboxane constrict them.\n\nGravity sets the West zones. Zone 1 (PA > Pa > Pv) has no flow and appears with hemorrhage or positive-pressure ventilation. Zone 2 (Pa > PA > Pv) has flow driven by Pa − PA. Zone 3 (Pa > Pv > PA) at the base has flow driven by Pa − Pv. Ventilation and perfusion both rise toward the base, perfusion more, so V/Q falls from about 3 at the apex to about 0.6 at the base. V/Q = 0 is shunt (gas equals mixed venous blood, 40/45); V/Q = ∞ is dead space (gas equals inspired air, 150/0).\n\nThe alveolar gas equation is PAO2 = FiO2 × (Patm − 47) − PaCO2 / 0.8, about 100 mmHg on room air at sea level. The normal A–a gradient is under 10 to 15 mmHg, rising with age, and comes from physiologic shunt (bronchial and thebesian veins) and normal V/Q variation. Hypoxemia with a normal gradient is hypoventilation (high PaCO2) or low inspired PO2 (altitude). A widened gradient is V/Q mismatch or diffusion limitation, which correct with 100% O2, or shunt, which does not. In pulmonary embolism, the hypoxemia comes from low V/Q in the overperfused remaining lung, not from the dead space itself.",
"figs": [
{
"src": "figs/lib/hypoxemia-flowchart.svg",
"cap": "Working up hypoxemia with the A–a gradient and the response to 100% O2."
},
{
"src": "figs/lib/vq-spectrum.svg",
"cap": "The V/Q spectrum from shunt to dead space, with alveolar gases and causes."
},
{
"src": "figs/lib/hpv-local-global.svg",
"cap": "Hypoxic pulmonary vasoconstriction: adaptive when local, harmful when global."
},
{
"src": "figs/crs/ge-west-zones.jpg",
"cap": "West zones of the upright lung."
}
],
"qs": [
"ncr140",
"ncr141",
"ncr142",
"ncr143",
"ncr145",
"ncr146"
]
}
];
