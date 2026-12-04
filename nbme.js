// NBME-style quiz bank for JJ QBank (separate from the content questions). Built by nbme/build.py from NotebookLM exports.
window.NBME_QUIZZES = [
{
"course": "fbs",
"subject": "Physiology",
"name": "FBS Physiology · NBME Quiz 1",
"prefix": "nfp1",
"note": "NotebookLM quiz built from the FBS Physiology study guide",
"qs": [
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A physiological perturbation shifts a patient's mean arterial blood pressure upward by 60 mmHg. In response, the baroreceptor reflex acts to decrease vascular resistance and heart rate, bringing the final resting blood pressure to a level that remains 15 mmHg above the original baseline. What is the calculated gain of this negative feedback reflex system?",
"html": true,
"chtml": true,
"c": [
"−4.0",
"−3.0",
"+3.0",
"−0.25"
],
"a": 1,
"eh": "<p>Gain is defined as Correction divided by Remaining Error; here, the system corrected −45 mmHg of the +60 mmHg disturbance, leaving +15 mmHg of error, yielding a gain of −45/15 = −3.0.</p><p class=\"nbhint\"><b>Hint:</b> Recall the formula for feedback control efficiency, which compares the magnitude of the system's corrective response to the uncorrected residual deviation.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A physician performs unilateral carotid sinus massage on a patient presenting with episodic paroxysmal supraventricular tachycardia. Which sequence of neural signaling events directly mediates the resulting slowing of heart rate?",
"html": true,
"chtml": true,
"c": [
"Increased carotid sinus stretch → increased Glossopharyngeal nerve (CN IX) firing → increased vagal efferent activity to the SA node",
"Decreased carotid sinus pressure → decreased Glossopharyngeal nerve (CN IX) firing → increased vagal efferent activity to the AV node",
"Increased aortic arch stretch → increased Vagus nerve (CN X) firing → decreased sympathetic efferent activity to peripheral arterioles",
"Increased carotid body sensory input → increased Vagus nerve (CN X) firing → increased sympathetic stimulation of cardiac beta-1 receptors"
],
"a": 0,
"eh": "<p>Carotid sinus massage increases stretch on baroreceptors, increasing afferent action potentials via the glossopharyngeal nerve (CN IX) to the brainstem, which enhances vagal efferent tone and inhibits sympathetic efferent tone.</p><p class=\"nbhint\"><b>Hint:</b> Identify the specific cranial nerve that carries afferent mechanoreceptor signals originating specifically from the carotid bifurcation.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "In a clinical physiology research trial, a subject undergoes body fluid compartment volume determination. The subject is administered deuterated water (D₂O), inulin, and radiolabeled serum albumin (¹²⁵I-albumin). Calculated dilution distribution volumes are 42 L for D₂O, 14 L for inulin, and 3.5 L for ¹²⁵I-albumin. What is the calculated volume of the patient's interstitial fluid compartment?",
"html": true,
"chtml": true,
"c": [
"7.0 L",
"10.5 L",
"28.0 L",
"38.5 L"
],
"a": 1,
"eh": "<p>Inulin measures extracellular fluid (ECF = 14 L) and ¹²⁵I-albumin measures plasma volume (3.5 L); interstitial fluid volume is determined by subtracting plasma volume from ECF volume (14 L - 3.5 L = 10.5 L).</p><p class=\"nbhint\"><b>Hint:</b> Determine which marker measures extracellular fluid as a whole and subtract the fraction contained strictly within the vascular space.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A patient receives an intravenous infusion of a 290 mOsm/L urea solution. Given that the reflection coefficient (σ) of urea across cell membranes is 0, what shift in body fluid distribution and cell volume occurs once complete osmotic equilibrium is reached?",
"html": true,
"chtml": true,
"c": [
"Extracellular fluid (ECF) volume expands without any alteration in ICF volume or cell size.",
"Water moves into intracellular fluid (ICF), causing red blood cells and tissue cells to swell.",
"Intracellular solute concentration increases, creating an osmotic pull that contracts the ECF compartment.",
"Water moves out of the ICF into the ECF, causing cells to shrink (crenate)."
],
"a": 1,
"eh": "<p>Because urea freely permeates cell membranes (σ = 0), it acts as an ineffective osmole; the added fluid acts effectively as pure water relative to the cell interior, reducing total tonicity and driving water into cells.</p><p class=\"nbhint\"><b>Hint:</b> Consider the concept of effective osmolarity (tonicity) and how non-penetrating solutes differ from freely permeable solutes.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A 32-year-old traveler develops acute cholera infection marked by profuse watery diarrhea. In the acute state before oral or intravenous rehydration, which combination of changes in body fluid parameters will be present?",
"html": true,
"chtml": true,
"c": [
"Decreased ECF volume, decreased ICF volume, increased serum osmolarity, and increased hematocrit.",
"Decreased ECF volume, increased ICF volume, decreased serum osmolarity, and unchanged plasma protein concentration.",
"Decreased ECF volume, unchanged ICF volume, increased plasma protein concentration, and increased hematocrit.",
"Increased ECF volume, decreased ICF volume, increased serum osmolarity, and decreased plasma protein concentration."
],
"a": 2,
"eh": "<p>Isosmotic contraction (diarrhea) involves the loss of isotonic fluid from the ECF; ICF volume and osmolarity remain unchanged, while concentration of non-filterable blood components (plasma proteins and RBCs) increases.</p><p class=\"nbhint\"><b>Hint:</b> Evaluate whether the fluid lost in acute secretory diarrhea is isotonic, hypotonic, or hypertonic relative to baseline plasma.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A 48-year-old man with central diabetes insipidus secondary to a pituitary adenoma is unable to obtain water. Which set of fluid compartment shifts accurately characterizes his physiological state?",
"html": true,
"chtml": true,
"c": [
"Decreased ECF volume, increased ICF volume, and reduced serum osmolarity.",
"Increased ECF volume, increased ICF volume, and reduced serum osmolarity.",
"Decreased ECF volume, unchanged ICF volume, and normal serum osmolarity.",
"Decreased ECF volume, decreased ICF volume, and elevated serum osmolarity."
],
"a": 3,
"eh": "<p>Diabetes insipidus results in free water excretion leading to hyperosmotic contraction; loss of pure water elevates ECF osmolarity, drawing water out of the ICF until both compartments share an elevated osmolarity.</p><p class=\"nbhint\"><b>Hint:</b> Analyze the osmolarity of urine excreted without ADH stimulation and how losing dilute fluid alters serum tonicity.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A 42-year-old woman with primary adrenal insufficiency (Addison disease) presents with postural hypotension and hyponatremia. What shift in body fluid compartments and hematocrit occurs in this patient?",
"html": true,
"chtml": true,
"c": [
"ECF volume decreases, ICF volume decreases, serum osmolarity increases, and hematocrit remains unchanged.",
"ECF volume decreases, ICF volume increases, serum osmolarity decreases, and hematocrit increases.",
"ECF volume increases, ICF volume increases, serum osmolarity decreases, and hematocrit decreases.",
"ECF volume increases, ICF volume decreases, serum osmolarity increases, and hematocrit decreases."
],
"a": 1,
"eh": "<p>Aldosterone deficiency causes renal Na⁺ wasting in excess of water loss (hyposmotic contraction); the resulting low ECF osmolarity drives water into cells (increasing ICF volume), while ECF contraction increases hematocrit.</p><p class=\"nbhint\"><b>Hint:</b> Deficiency of aldosterone leads to excessive renal loss of sodium relative to water, altering ECF relative to ICF osmolarity.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A patient with small cell lung carcinoma develops Syndrome of Inappropriate Antidiuretic Hormone (SIADH). What changes in body fluid volumes and plasma protein concentration are expected?",
"html": true,
"chtml": true,
"c": [
"Unchanged ECF volume, increased ICF volume, decreased serum osmolarity, and normal plasma protein concentration.",
"Decreased ECF volume, increased ICF volume, decreased serum osmolarity, and increased plasma protein concentration.",
"Increased ECF volume, decreased ICF volume, increased serum osmolarity, and decreased plasma protein concentration.",
"Increased ECF volume, increased ICF volume, decreased serum osmolarity, and decreased plasma protein concentration."
],
"a": 3,
"eh": "<p>Excess ADH causes pure water retention (hyposmotic expansion), expanding both ECF and ICF volumes while diluting non-permeable vascular constituents, leading to lower plasma protein concentration.</p><p class=\"nbhint\"><b>Hint:</b> Consider how chronic water reabsorption driven by unregulated ADH affects total body water distribution and solute dilution.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A 5-year-old boy with nephrotic syndrome presents with diffuse peripheral edema and ascites. Laboratory studies confirm heavy proteinuria and marked hypoalbuminemia. Which set of Starling forces best explains the pathophysiological mechanism driving fluid shift into his interstitium?",
"html": true,
"chtml": true,
"c": [
"Decreased capillary oncotic pressure (π<sub>c</sub>)",
"Increased capillary hydrostatic pressure (P<sub>c</sub>)",
"Increased interstitial fluid oncotic pressure (πᵢ)",
"Decreased capillary filtration coefficient (K<sub>f</sub>)"
],
"a": 0,
"eh": "<p>Massive urinary protein loss reduces plasma albumin concentration, decreasing capillary oncotic pressure (π<sub>c</sub>), which is the main inward-pulling force holding fluid within the capillary.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the primary Starling force governed by plasma protein (albumin) concentration.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A patient with chronic idiopathic pulmonary fibrosis experiences severe dyspnea. Functional testing demonstrates impaired pulmonary diffusing capacity for oxygen (O₂), while carbon dioxide (CO₂) elimination remains relatively unimpaired. Applying Fick's law of diffusion, which physical property of carbon dioxide accounts for this clinical discrepancy?",
"html": true,
"chtml": true,
"c": [
"Higher lipid solubility and diffusion permeability coefficient",
"Larger partial pressure gradient across the alveolar-capillary barrier",
"Saturable carrier-mediated transport mechanisms specific to carbon dioxide",
"Lower molecular weight causing rapid gas movement"
],
"a": 0,
"eh": "<p>Fick's law dictates that diffusion rate is proportional to permeability; CO₂ is significantly more lipid-soluble and has a much higher diffusion coefficient than O₂, allowing it to cross thick alveolar membranes more efficiently.</p><p class=\"nbhint\"><b>Hint:</b> Look for the physical parameter in Fick's diffusion equation that accounts for how easily a gas dissolves into lipid cell membranes.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A patient with heart failure with reduced ejection fraction is initiated on oral digoxin. Which step-by-step cellular cascade mediates the positive inotropic effect of this drug?",
"html": true,
"chtml": true,
"c": [
"Direct stimulation of apical sarcoplasmic reticulum Ca²⁺-ATPase (SERCA) → enhanced uptake of cytosolic Ca²⁺ → rapid membrane depolarization",
"Activation of basolateral Na⁺/K⁺-ATPase → decreased intracellular Na⁺ → enhanced NCX activity → increased intracellular Ca²⁺ entry through L-type channels",
"Inhibition of apical Na⁺/H⁺ exchanger (NHE) → intracellular acidosis → sensitized troponin C binding to Ca²⁺",
"Inhibition of basolateral Na⁺/K⁺-ATPase → increased intracellular Na⁺ → decreased Na⁺/Ca²⁺ exchange (NCX) → increased intracellular Ca²⁺ → increased sarcoplasmic reticulum Ca²⁺ storage"
],
"a": 3,
"eh": "<p>Digoxin blocks the Na⁺/K⁺-ATPase, raising intracellular Na⁺; this reduces the sodium gradient required by NCX to pump Ca²⁺ out, leading to intracellular Ca²⁺ accumulation and increased SR storage for enhanced cardiac contraction.</p><p class=\"nbhint\"><b>Hint:</b> Trace how inhibiting primary active sodium transport indirectly impairs secondary active calcium efflux across cardiac sarcolemma.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A patient receiving digoxin therapy for heart failure develops hypokalemia secondary to furosemide therapy. Shortly thereafter, the patient experiences severe digoxin toxicity, including visual disturbances and ventricular bigeminy. What molecular mechanism explains why low serum potassium potentiates digoxin toxicity?",
"html": true,
"chtml": true,
"c": [
"Hypokalemia causes structural denaturation of the Na⁺/K⁺-ATPase pump, preventing digoxin from dissociating.",
"Hypokalemia hyperpolarizes the cardiac resting membrane potential, opening voltage-gated calcium channels that increase digoxin uptake.",
"Low serum potassium directly inhibits renal tubular excretion of digoxin, causing dramatic rises in total drug blood concentration.",
"Potassium competes with digoxin for the extracellular binding site on the Na⁺/K⁺-ATPase pump; low K⁺ increases digoxin binding."
],
"a": 3,
"eh": "<p>Extracellular potassium and digoxin compete for the same binding domain on the alpha subunit of Na⁺/K⁺-ATPase; hypokalemia reduces this competition, allowing greater digoxin binding and enhanced pump inhibition.</p><p class=\"nbhint\"><b>Hint:</b> Consider how extracellular ions interact competitively with cardiac drug receptor sites on the primary sodium-potassium pump.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "In a patient with unmanaged diabetes mellitus and a blood glucose level of 380 mg/dL, glucose appears abundantly in the urine (glucosuria). What specific transport mechanism in the renal proximal tubule becomes rate-limiting when the transport maximum (Tₘ) is exceeded?",
"html": true,
"chtml": true,
"c": [
"Apical secondary active transport via Sodium-Glucose Cotransporters (SGLT2)",
"Basolateral passive simple diffusion through aquaporin channels",
"Basolateral primary active transport via the Na⁺/K⁺-ATPase pump",
"Apical facilitated diffusion via GLUT4 transporters"
],
"a": 0,
"eh": "<p>Glucose reabsorption at the apical membrane of the proximal tubule relies on secondary active symport via SGLT transporters; once plasma glucose exceeds threshold (≈ 200 mg/dL) and reaches Tₘ (≈ 375 mg/min), these carriers become fully saturated.</p><p class=\"nbhint\"><b>Hint:</b> Identify the carrier protein on the luminal brush border membrane that couples sodium influx down its gradient to glucose reabsorption against its gradient.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A patient with type 2 diabetes mellitus is started on empagliflozin, an SGLT2 inhibitor. What underlying biophysical transport change occurs in the proximal tubule, and what predictable clinical effect results?",
"html": true,
"chtml": true,
"c": [
"Inhibition of apical secondary active symport → decreased glucose reabsorption → glucosuria and osmotic diuresis",
"Stimulation of apical Na⁺/H⁺ antiport → enhanced urinary acidification → severe metabolic alkalosis",
"Inhibition of basolateral facilitated diffusion → intracellular accumulation of glucose → cellular swelling and lysis",
"Inhibition of basolateral Na⁺/K⁺-ATPase → loss of intracellular potassium → systemic hyperkalemia"
],
"a": 0,
"eh": "<p>SGLT2 inhibitors selectively block apical Na⁺/glucose symport in the early proximal tubule, preventing glucose reabsorption, lowering plasma glucose, and causing glucosuria, osmotic diuresis, and volume depletion.</p><p class=\"nbhint\"><b>Hint:</b> Recall the exact apical transport mechanism blocked by gliflozins and the resulting fate of unabsorbed luminal solute.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "An experimental tissue preparation is subjected to severe hypoxia, leading to total intracellular ATP depletion. Which sequence of transport failures and physical changes will occur in these cells?",
"html": true,
"chtml": true,
"c": [
"Facilitated diffusion carriers stall → intracellular K⁺ increases exponentially → hyperosmotic ICF contracts ECF",
"Secondary active transport fails first → GLUT transporters reverse direction → primary active transport halts → cells shrink",
"Primary active Na⁺/K⁺-ATPase fails first → loss of Na⁺ gradient causes secondary active transport to fail → intracellular Na⁺ accumulates → cells swell",
"Simple diffusion stops → membrane lipid bilayer becomes impermeable to gases → intracellular pressure drops rapidly"
],
"a": 2,
"eh": "<p>ATP depletion directly halts primary active pumps (Na⁺/K⁺-ATPase); without the sodium gradient, secondary active transport stops, leading to intracellular solute accumulation, osmotic water entry, and cellular swelling.</p><p class=\"nbhint\"><b>Hint:</b> Determine which type of membrane transport relies directly on metabolic energy and what happens to intracellular sodium when that pump shuts down.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A patient's intracellular potassium concentration [K⁺]ᵢₙ is 140 mM and extracellular potassium [K⁺]ₒᵤₜ is 4.5 mM. If acute renal failure increases [K⁺]ₒᵤₜ to 9.0 mM, what is the shift in the potassium equilibrium potential (E<sub>K</sub>) calculated via the Nernst equation at 37 °C (E = 61.5/z log [out]/[in])?",
"html": true,
"chtml": true,
"c": [
"Shifts from approximately +65 mV to +35 mV (becomes less positive).",
"Shifts from approximately −92 mV to −73 mV (becomes more positive / depolarized).",
"Shifts from approximately −92 mV to −110 mV (becomes more negative / hyperpolarized).",
"Remains unchanged at −70 mV because the Na⁺/K⁺-ATPase pump immediately restores baseline gradients."
],
"a": 1,
"eh": "<p>E<sub>K1</sub> = 61.5 log(4.5 / 140) ≈ −91.7 mV. E<sub>K2</sub> = 61.5 log(9.0 / 140) ≈ −73.2 mV. Doubling extracellular potassium decreases the concentration gradient, making E<sub>K</sub> less negative by about +18.5 mV.</p><p class=\"nbhint\"><b>Hint:</b> Apply the Nernst equation by evaluating how doubling the numerator inside the logarithmic term changes the calculated outcome.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A 62-year-old man with chronic kidney disease presents with severe hyperkalemia (serum K⁺ = 7.5 mEq/L). On physical examination, he exhibits profound skeletal muscle weakness and diminished deep tendon reflexes. What biophysical mechanism accounts for this clinical paradox of muscle weakness despite a resting membrane potential that is closer to threshold?",
"html": true,
"chtml": true,
"c": [
"Excess potassium competitively blocks acetylcholine binding at the neuromuscular junction post-synaptic receptor.",
"Hyperkalemia enhances the baseline outward K⁺ leak current, causing hyperpolarization of skeletal muscle membranes.",
"Elevated extracellular potassium shifts the threshold potential away from resting potential toward +35 mV.",
"Sustained membrane depolarization leads to persistent inactivation of voltage-gated Na⁺ channel h gates (accommodation)."
],
"a": 3,
"eh": "<p>Hyperkalemia depolarizes the resting membrane potential; chronic partial depolarization keeps the voltage-dependent inactivation (h) gates of sodium channels closed, preventing them from resetting and rendering the tissue inexcitable.</p><p class=\"nbhint\"><b>Hint:</b> Consider what happens to the inactivation gates of voltage-gated sodium channels when membrane depolarization is sustained rather than transient.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "Following a total thyroidectomy, a patient accidentally suffers removal of all four parathyroid glands. Direct post-operative blood work demonstrates critical hypocalcemia. The patient soon develops carpopedal spasms and a positive Chvostek sign. What electrophysiological modification triggers this spontaneous muscular hyperactivity?",
"html": true,
"chtml": true,
"c": [
"Hypocalcemia hyperpolarizes the resting membrane potential, placing it further away from the activation threshold.",
"Low extracellular calcium shifts the threshold potential closer to the resting membrane potential, increasing membrane excitability.",
"Hypocalcemia elevates the intracellular sodium concentration, driving continuous active depolarization upstroke.",
"Low extracellular calcium directly blocks voltage-gated K⁺ channels, preventing action potential repolarization."
],
"a": 1,
"eh": "<p>Extracellular calcium stabilizes voltage-gated Na⁺ channels; hypocalcemia allows these channels to open at less depolarized potentials (lowers the threshold toward RMP), causing spontaneous repolarization-depolarization cycles and tetany.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the role of extracellular divalent cations in stabilizing sodium channel gating and setting the threshold voltage.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "During the upstroke (Phase 0) of a nerve action potential, membrane potential rapidly moves toward +35 mV. Which gating state transition of voltage-gated Na⁺ channels initiates this rapid depolarization?",
"html": true,
"chtml": true,
"c": [
"Activation (m) gates open rapidly while inactivation (h) gates remain open.",
"Both activation (m) and inactivation (h) gates close simultaneously to prevent sodium efflux.",
"Inactivation (h) gates open rapidly while activation (m) gates close tightly.",
"Activation (m) gates close while delayed-rectifier potassium gates open instantaneously."
],
"a": 0,
"eh": "<p>At resting membrane potential, m gates are closed and h gates are open; reaching threshold triggers rapid opening of m gates, permitting massive Na⁺ influx until h gates close slowly at peak overshoot.</p><p class=\"nbhint\"><b>Hint:</b> Recall the dual-gate model for voltage-gated sodium channels and their respective positions at rest versus during the upstroke.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A diner at a seafood restaurant ingests poorly prepared fugu (pufferfish) containing tetrodotoxin. Shortly thereafter, the patient experiences paresthesias, flaccid paralysis, and respiratory failure. Which specific event in nerve action potential conduction is directly blocked by this toxin?",
"html": true,
"chtml": true,
"c": [
"Persistent activation of voltage-gated Na⁺ channels, causing continuous membrane depolarization.",
"Intracellular blockade of voltage-gated K⁺ channels, preventing action potential repolarization.",
"Extracellular blockade of voltage-gated Na⁺ channels, preventing action potential upstroke.",
"Selective degradation of myelin sheaths, markedly reducing axon length constants."
],
"a": 2,
"eh": "<p>Tetrodotoxin (and saxitoxin) binds the extracellular side of voltage-gated Na⁺ channels, blocking Na⁺ influx and eliminating the action potential upstroke.</p><p class=\"nbhint\"><b>Hint:</b> Identify the ion channel and channel face targeted by pufferfish toxin during electrical signal initiation.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "An investigator applies tetraethylammonium (TEA) to an isolated axon preparation before delivering a threshold electrical stimulus. How will the shape of the resulting action potential waveform be altered?",
"html": true,
"chtml": true,
"c": [
"The resting membrane potential will instantly drop from −70 mV to −120 mV.",
"The threshold potential will shift to a positive value, requiring stronger stimuli to trigger an action potential.",
"Repolarization will be severely prolonged or impaired, eliminating the undershoot (after-hyperpolarization).",
"The rapid upstroke peak will be flattened and fail to overshoot above 0 mV."
],
"a": 2,
"eh": "<p>TEA selectively blocks voltage-gated K⁺ channels from the intracellular side; this blocks delayed outward K⁺ current, impairing repolarization and prolonging action potential duration.</p><p class=\"nbhint\"><b>Hint:</b> Consider which voltage-gated channel drives phase 3 repolarization and brings the membrane back down toward E<sub>K</sub>.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A patient diagnosed with Multiple Sclerosis exhibits marked visual and motor conduction deficits. Electrophysiological testing indicates significant demyelination of central axons. Which changes in axonal cable properties (length constant λ and time constant τ) account for the resulting conduction slowdown or block?",
"html": true,
"chtml": true,
"c": [
"Internal axon resistance (Rᵢ) increases exponentially, while membrane capacitance (Cₘ) drops to zero.",
"Axonal time constant (τ) decreases dramatically, accelerating saltatory depolarization across consecutive nodes of Ranvier.",
"Membrane resistance (Rₘ) increases and internal axon resistance (Rᵢ) decreases, causing an increased length constant (λ).",
"Membrane resistance (Rₘ) decreases and membrane capacitance (Cₘ) increases, causing a decreased length constant (λ)."
],
"a": 3,
"eh": "<p>Myelin normally increases Rₘ and decreases Cₘ; demyelination lowers Rₘ (allowing charge leakage) and increases Cₘ, which reduces the length constant (λ = √(Rₘ/Rᵢ)) so current dissipates before reaching the next node.</p><p class=\"nbhint\"><b>Hint:</b> Recall how myelin affects membrane electrical insulation (Rₘ) and charge storage capability (Cₘ).</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A clinician administers a local anesthetic (lidocaine) infiltration for a skin laceration repair. Which functional class of nerve fibers will lose signal conduction first?",
"html": true,
"chtml": true,
"c": [
"Unmyelinated postganglionic autonomic fibers only",
"Small, myelinated Aδ pain and temperature fibers",
"Large, heavily myelinated Aβ touch and pressure fibers",
"Large, heavily myelinated Aα motor fibers"
],
"a": 1,
"eh": "<p>Local anesthetics block small, myelinated fibers (such as Aδ pain/temperature fibers) and unmyelinated fibers (C fibers) first because distance between nodes is small and firing rates are high (use-dependent block).</p><p class=\"nbhint\"><b>Hint:</b> Consider how fiber diameter and myelination state influence vulnerability to use-dependent sodium channel blockade.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "An athlete stands at the starting line of a 100-meter race. Seconds before the starting pistol fires, her heart rate increases from 68 bpm to 115 bpm without any physical exertion. What physiological control mechanism mediates this anticipatory cardiac response?",
"html": true,
"chtml": true,
"c": [
"Feedforward control",
"Negative feedback control",
"Positive feedback loop",
"Long-term pressure natriuresis"
],
"a": 0,
"eh": "<p>Feedforward control produces an anticipatory physiological response before actual changes in regulated variables (like blood arterial O₂ or CO₂) occur.</p><p class=\"nbhint\"><b>Hint:</b> Distinguish between a system that reacts to an existing error versus one that prepares the body in advance of an upcoming disturbance.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A patient presenting with acute confusion has laboratory results showing serum Na⁺ = 140 mEq/L, blood glucose = 180 mg/dL, and Blood Urea Nitrogen (BUN) = 56 mg/dL. What are the calculated total plasma osmolarity and effective plasma osmolality (tonicity)?",
"html": true,
"chtml": true,
"c": [
"Total osmolarity = 290 mOsm/kg; Effective osmolality = 310 mOsm/kg",
"Total osmolarity = 310 mOsm/kg; Effective osmolality = 290 mOsm/kg",
"Total osmolarity = 280 mOsm/kg; Effective osmolality = 280 mOsm/kg",
"Total osmolarity = 336 mOsm/kg; Effective osmolality = 280 mOsm/kg"
],
"a": 1,
"eh": "<p>Total plasma Osm ≈ 2[Na⁺] + Glucose/18 + BUN/2.8 = 280 + 10 + 20 = 310 mOsm/kg. Effective Osm excludes urea (since σ = 0), giving 280 + 10 = 290 mOsm/kg.</p><p class=\"nbhint\"><b>Hint:</b> Calculate total osmolarity using 2[Na⁺] + Glucose/18 + BUN/2.8 and subtract the ineffective osmole term.</p>"
},
{
"t": "FBS Physiology · NBME Quiz 1",
"s": "A group of vacationers consume tropical reef fish (barracuda) and subsequently develop ciguatera poisoning, characterized by paresthesias, nausea, and cold-allodynia (perceiving cold objects as burning hot). Ciguatoxin produces these manifestations by binding to voltage-gated Na⁺ channels. What direct electrophysiological alteration does this toxin cause?",
"html": true,
"chtml": true,
"c": [
"It keeps voltage-gated Na⁺ channels in a persistently open state, causing sustained membrane depolarization.",
"It blocks the outer pore of voltage-gated Na⁺ channels, preventing action potential upstroke.",
"It blocks voltage-gated K⁺ channels, preventing muscle repolarization.",
"It degrades acetylcholine at the presynaptic neuromuscular junction."
],
"a": 0,
"eh": "<p>Ciguatoxin (and batrachotoxin) prevents voltage-gated Na⁺ channels from closing, causing persistent channel opening and prolonged membrane depolarization.</p><p class=\"nbhint\"><b>Hint:</b> Differentiate between toxins that block the sodium pore versus those that lock the channel in an activated configuration.</p>"
}
]
},
{
"course": "fbs",
"subject": "Cell Biology",
"name": "FBS Cell Biology · NBME Quiz 1",
"prefix": "nfc1",
"note": "NotebookLM quiz built from the FBS Cell Biology study guide",
"qs": [
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 3-year-old child presents with coarse facial features, severe joint stiffness, clouded corneas, and marked gingival hyperplasia. Laboratory evaluation reveals abnormally elevated serum levels of multiple lysosomal enzymes. Which Golgi processing step is defective in this patient's cells?",
"html": true,
"chtml": true,
"c": [
"Sulfation of glycosaminoglycans in the trans-Golgi network",
"SRP receptor recognition on the rough endoplasmic reticulum",
"Addition of mannose-6-phosphate tags in the cis-Golgi",
"Cleavage of C-peptide by prohormone convertases in secretory granules"
],
"a": 2,
"eh": "<p>I-cell disease (mucolipidosis II) is caused by a deficiency in N-acetylglucosamine-1-phosphotransferase, preventing the addition of mannose-6-phosphate (M6P) tags to acid hydrolases in the cis-Golgi, which causes them to be secreted extracellularly.</p><p class=\"nbhint\"><b>Hint:</b> Consider the key chemical tag added in the Golgi that acts as an address label for lysosomal targeting.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "An 8-month-old infant demonstrates neurodegeneration, developmental regression, hyperacusis, and a cherry-red macular spot upon retinal examination. Abdominal examination reveals no hepatosplenomegaly. Electron microscopy of tissue biopsy shows lysosomes with concentric 'onion-skin' lamellar bodies. Accumulation of which substrate is responsible for this condition?",
"html": true,
"chtml": true,
"c": [
"Sphingomyelin",
"Galactocerebroside",
"GM₂ ganglioside",
"Glucocerebroside"
],
"a": 2,
"eh": "<p>Tay-Sachs disease is an autosomal recessive disorder caused by Hexosaminidase A deficiency, leading to GM₂ ganglioside accumulation, progressive neurodegeneration, a cherry-red macula, onion-skin lysosomes, and absence of organomegaly.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the classic lysosomal storage disease that features a cherry-red spot without abdominal organ enlarged.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 32-year-old man presents with recurrent severe bone pain and easy bruising. Physical examination reveals massive splenomegaly. A bone marrow aspirate demonstrates large macrophages with cytoplasm resembling 'wrinkled tissue paper.' Which enzyme is deficient in this patient?",
"html": true,
"chtml": true,
"c": [
"α-galactosidase A",
"Glucocerebrosidase",
"Hexosaminidase A",
"Sphingomyelinase"
],
"a": 1,
"eh": "<p>Gaucher disease, the most common lysosomal storage disease, is caused by a deficiency in glucocerebrosidase, leading to glucocerebroside accumulation inside macrophages ('Gaucher cells') and clinical bone crises with hepatosplenomegaly.</p><p class=\"nbhint\"><b>Hint:</b> Identify the deficient enzyme in the most common lysosomal storage disorder that specifically affects bone marrow macrophages.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "An 11-year-old boy experiences episodic severe, burning pain in his hands and feet triggered by exercise and warm weather. Physical examination reveals dark red punctate macules (angiokeratomas) around his umbilicus and groin. Urinalysis demonstrates proteinuria. Which inherited condition is most consistent with these findings?",
"html": true,
"chtml": true,
"c": [
"Niemann-Pick disease",
"Metachromatic leukodystrophy",
"Hunter syndrome",
"Fabry disease"
],
"a": 3,
"eh": "<p>Fabry disease is an X-linked recessive deficiency of α-galactosidase A causing globotriaosylceramide accumulation, leading to neuropathic pain, angiokeratomas, hypohidrosis, and progressive renal and cardiac complications.</p><p class=\"nbhint\"><b>Hint:</b> Recall the X-linked recessive lysosomal storage disease characteristically associated with skin angiokeratomas and peripheral neuropathy.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A newborn infant presents with severe muscle weakness (hypotonia), dysmorphic facial features with a prominent forehead, and focal seizures. Laboratory studies demonstrate markedly elevated plasma levels of very-long-chain fatty acids (&gt;C22) and phytanic acid. This patient's condition is caused by a defect in which cellular organelle biogenesis process?",
"html": true,
"chtml": true,
"c": [
"Lysosomal enzyme trafficking via M6P receptors",
"Mitochondrial electron transport chain complex assembly",
"Peroxisomal biogenesis due to mutated PEX genes",
"Endoplasmic reticulum translocon protein transport"
],
"a": 2,
"eh": "<p>Zellweger syndrome is a lethal peroxisomal biogenesis disorder caused by mutations in PEX genes, preventing protein import via PTS1/peroxins and leading to accumulation of very-long-chain fatty acids and phytanic acid.</p><p class=\"nbhint\"><b>Hint:</b> Identify the single-membrane organelle responsible for the initial β-oxidation of very-long-chain fatty acids.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 24-year-old patient presents with progressive night blindness, difficulty balancing when walking, dry scaly skin (ichthyosis), and sensorineural hearing loss. Laboratory testing shows marked elevation of phytanic acid in plasma. Which metabolic process is primarily impaired in this condition?",
"html": true,
"chtml": true,
"c": [
"Mitochondrial β-oxidation",
"Lysosomal degradation of glycosaminoglycans",
"Peroxisomal α-oxidation",
"Peroxisomal ABCD1 transporter activity"
],
"a": 2,
"eh": "<p>Refsum disease is caused by an autosomal recessive defect in peroxisomal α-oxidation, leading to accumulation of phytanic acid, which presents with ataxia, retinitis pigmentosa, ichthyosis, and polyneuropathy.</p><p class=\"nbhint\"><b>Hint:</b> Recall the specific oxidative process required to clear branched-chain fatty acids derived from dietary plant chlorophyll.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "An 18-year-old man experiences sudden, painless loss of central vision in his right eye, followed two months later by similar vision loss in his left eye. A pedigree reveals that several maternal uncles experienced vision loss in early adulthood, while affected males in the family never transmitted the trait to their children. Muscle biopsy demonstrates ragged-red fibers on Gomori trichrome staining. What is the primary genetic mechanism governing the transmission of this disorder?",
"html": true,
"chtml": true,
"c": [
"Autosomal recessive inheritance with threshold heteroplasmy",
"X-linked recessive inheritance with variable expressivity",
"Autosomal dominant inheritance with genetic anticipation",
"Maternal inheritance of mitochondrial DNA mutations"
],
"a": 3,
"eh": "<p>Leber hereditary optic neuropathy (LHON) exhibits maternal inheritance via mitochondrial DNA mutations, causing sudden bilateral vision loss in young males without transmission from affected fathers.</p><p class=\"nbhint\"><b>Hint:</b> Consider the unique mode of inheritance where mitochondria are supplied exclusively by the oocyte.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "During the execution phase of apoptosis, a specific membrane phospholipid is flipped from the inner leaflet to the outer leaflet of the plasma membrane, providing a signal for macrophage clearance. Which laboratory reagent specifically binds this externalized phospholipid to identify apoptotic cells?",
"html": true,
"chtml": true,
"c": [
"Clathrin binding to phosphatidylcholine",
"Cholera toxin binding to ganglioside GM1",
"TUNEL staining binding to sphingomyelin",
"Annexin V binding to phosphatidylserine"
],
"a": 3,
"eh": "<p>Phosphatidylserine (PS) normally resides in the inner leaflet; during early apoptosis, PS flips to the outer leaflet as an 'eat-me' signal that is specifically detected by Annexin V.</p><p class=\"nbhint\"><b>Hint:</b> Identify the membrane component that functions as an 'eat me' signal when translocated to the cell surface.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A patient undergoing combination chemotherapy for metastatic colon adenocarcinoma develops multi-drug resistance. Biopsy of the resistant tumor demonstrates significant upregulation of P-glycoprotein (MDR1). What is the mechanism by which this protein confers resistance?",
"html": true,
"chtml": true,
"c": [
"Retrograde COPI-mediated transport of drugs from the Golgi to the RER",
"Facilitated diffusion of drugs down their concentration gradient into endosomes",
"ATP-dependent active transport of chemotherapeutic drugs out of the cell",
"Proteasomal degradation of intracellular chemotherapeutic molecules"
],
"a": 2,
"eh": "<p>P-glycoprotein (MDR1) is an ATP-binding cassette (ABC) transporter that acts as an ATP-dependent efflux pump, extruding hydrophobic chemotherapeutic agents from tumor cells.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the family of energy-requiring membrane pumps (ABC transporters) involved in drug efflux.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 16-year-old girl presents with fatigue, mild jaundice, and splenomegaly. Peripheral blood smear reveals microcytic erythrocytes lacking central pallor (spherocytes), and mean corpuscular hemoglobin concentration (MCHC) is elevated. Eosin-5-maleimide (EMA) binding testing confirms hereditary spherocytosis. A primary defect in which membrane skeleton network is responsible for this condition?",
"html": true,
"chtml": true,
"c": [
"Desmin intermediate filaments and myofilaments",
"Microtubule α/β-tubulin dimers",
"Spectrin, ankyrin, and band 3 complex",
"Nuclear lamins A, B, and C intermediate filaments"
],
"a": 2,
"eh": "<p>Hereditary spherocytosis is an autosomal dominant defect in erythrocyte membrane tethering proteins (spectrin, ankyrin, band 3, protein 4.1), leading to membrane blebbing, loss of surface area, spherocyte formation, and splenic sequestration.</p><p class=\"nbhint\"><b>Hint:</b> Think about the sub-membrane scaffold components that maintain erythrocyte biconcave shape and deformability.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 5-year-old boy presents with progressive proximal muscle weakness, calf pseudohypertrophy, and a positive Gowers sign. Serum creatine kinase is markedly elevated. Genetic testing reveals a frameshift deletion in a gene encoding a protein that anchors intracellular microfilaments to extracellular matrix proteins. What is the molecular pathophysiology of this patient's condition?",
"html": true,
"chtml": true,
"c": [
"Hyperphosphorylation of neurofilaments causing motor neuron axon failure",
"Complete absence of functional dystrophin protein",
"Expression of a truncated, partially functional dystrophin protein",
"Defective cleavage of preproinsulin in the rough endoplasmic reticulum"
],
"a": 1,
"eh": "<p>Duchenne muscular dystrophy is an X-linked recessive disorder caused by frameshift deletions leading to complete loss of dystrophin, which normally anchors actin microfilaments to the transmembrane dystroglycan complex.</p><p class=\"nbhint\"><b>Hint:</b> Distinguish between frameshift (total loss) and in-frame (truncated protein) mutations in muscular dystrophy.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 58-year-old woman undergoing treatment for metastatic breast carcinoma receives a chemotherapeutic agent that selectively binds β-tubulin subunits, preventing microtubule depolymerization and freezing the mitotic spindle during metaphase. Which medication exhibits this mechanism?",
"html": true,
"chtml": true,
"c": [
"Colchicine",
"Vincristine",
"Cytochalasin",
"Paclitaxel"
],
"a": 3,
"eh": "<p>Paclitaxel (taxane) binds β-tubulin and stabilizes microtubules, hyper-stabilizing the mitotic spindle to block depolymerization and arrest mitosis in metaphase.</p><p class=\"nbhint\"><b>Hint:</b> Recall the mnemonic that 'taxes' stabilize structure by preventing disassembly.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 45-year-old man develops severe autonomic instability, agitation, and hydrophobia three weeks after being bitten by a wild bat. The pathogen responsible for his symptoms entered peripheral nerve terminals and migrated to the central nervous system neuronal cell bodies. Which motor protein and transport direction mediated this axonal movement?",
"html": true,
"chtml": true,
"c": [
"Dynein moving anterograde toward the plus-end at the centrosome",
"Kinesin moving anterograde toward the plus-end at the axon terminal",
"Myosin II moving along actin microfilaments toward the barbed end",
"Dynein moving retrograde toward the minus-end at the centrosome"
],
"a": 3,
"eh": "<p>Retrograde axonal transport toward the neuron cell body (minus-end of microtubules) is mediated by dynein; neurotropic pathogens like rabies virus, HSV, polio, and tetanus toxin hijack this motor protein.</p><p class=\"nbhint\"><b>Hint:</b> Distinguish between the motor protein that moves toward the centrosome (minus-end) versus the cell periphery (plus-end).</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 28-year-old man presents with a history of recurrent sinusitis, bronchiectasis, and primary infertility. Physical examination and imaging reveal dextrocardia and complete reversal of abdominal organs (situs inversus totalis). Semen analysis shows normal sperm count with non-motile spermatozoa. What structural defect causes this patient's condition?",
"html": true,
"chtml": true,
"c": [
"Mutations in cytokeratin intermediate filaments forming desmosomes",
"Defective γ-tubulin ring complexes in centrosome MTOCs",
"Absence of inner and/or outer dynein arms in 9+2 axonemes",
"Impaired clathrin coat assembly during endocytosis"
],
"a": 2,
"eh": "<p>Kartagener syndrome (primary ciliary dyskinesia) is caused by an autosomal recessive defect in axonemal dynein arms, rendering motile cilia (9+2 structure) and flagella immotile.</p><p class=\"nbhint\"><b>Hint:</b> Identify the ATP-dependent motor arm essential for generating force across the microtuble doublets of cilia.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 38-year-old woman undergoes a cervical biopsy that reveals invasive squamous cell carcinoma. Diagnostic testing confirms integration of high-risk Human Papillomavirus (HPV) type 16 into the host genome. Through what mechanism does the viral oncogene protein E7 drive aberrant cell cycle progression?",
"html": true,
"chtml": true,
"c": [
"Preventing APC/C activation during the spindle assembly checkpoint",
"Targeting p53 for ubiquitin-mediated proteasomal degradation",
"Inhibiting cyclin D-CDK4/6 complex assembly during G1 phase",
"Binding and hyper-inactivating the retinoblastoma (Rb) protein, releasing E2F"
],
"a": 3,
"eh": "<p>HPV E7 binds and inactivates the tumor suppressor Rb, causing the release of unbound E2F transcription factor and promoting unchecked cell cycle progression from G1 to S phase.</p><p class=\"nbhint\"><b>Hint:</b> Differentiate between the targets of HPV viral proteins E6 and E7 in G1/S regulation.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 62-year-old man presents with non-tender, generalized lymphadenopathy. A lymph node biopsy reveals follicular lymphoma, and cytogenetic analysis demonstrates a t(14;18) translocation. How does the overexpressed gene product resulting from this translocation inhibit apoptosis?",
"html": true,
"chtml": true,
"c": [
"It stabilizes the outer mitochondrial membrane to prevent cytochrome c release",
"It binds Apaf-1 and dATP to form the functional apoptosome",
"It directly activates caspase-8 via the Fas/FADD death receptor pathway",
"It degrades inhibitor of apoptosis proteins (IAPs) like survivin"
],
"a": 0,
"eh": "<p>The t(14;18) translocation moves the anti-apoptotic BCL-2 gene to the Ig heavy-chain promoter, causing BCL-2 overexpression, which keeps the outer mitochondrial membrane intact and prevents cytochrome c release.</p><p class=\"nbhint\"><b>Hint:</b> Recall how overexpressed BCL-2 affects mitochondrial membrane permeability during cell survival.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "An intracellular protein synthesized in the rough endoplasmic reticulum features a C-terminal Lys-Asp-Glu-Leu (KDEL) amino acid sequence. If this resident ER protein escapes into the cis-Golgi apparatus, which coat protein coats the transport vesicles that return it to the ER lumen?",
"html": true,
"chtml": true,
"c": [
"COPI",
"Clathrin",
"Caveolin",
"COPII"
],
"a": 0,
"eh": "<p>COPI coats vesicles mediating retrograde transport (Golgi → ER and intra-Golgi), retrieving escaped KDEL-tagged proteins back to the ER.</p><p class=\"nbhint\"><b>Hint:</b> Use the directional mnemonic distinguishing forward (ER to Golgi) vs backward (retrograde) vesicle transport coat proteins.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 42-year-old female healthcare worker is evaluated in the emergency department for severe hypoglycemia (blood glucose 30 mg/dL). Laboratory workup reveals markedly elevated serum insulin levels accompanied by undetectable serum C-peptide levels. What step in endogenous pancreatic β-cell hormone processing distinguishes this presentation from an insulinoma?",
"html": true,
"chtml": true,
"c": [
"Endogenous secretion involves 1:1 co-release of insulin and C-peptide following prohormone convertase cleavage in secretory granules",
"Sulfonylurea administration selectively elevates serum insulin without altering C-peptide concentration",
"Insulinomas selectively synthesize and secrete preproinsulin without cleaving its N-terminal signal sequence",
"Exogenous insulin administration increases proinsulin synthesis in the RER lumen"
],
"a": 0,
"eh": "<p>Endogenous insulin processing involves prohormone convertase cleavage of proinsulin into equal amounts of insulin and C-peptide; exogenously administered insulin lacks C-peptide, suppressing endogenous production.</p><p class=\"nbhint\"><b>Hint:</b> Consider how endogenous proinsulin is cleaved prior to exocytosis compared to pharmaceutical insulin preparations.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A biopsy of a deep soft tissue retroperitoneal mass from a 50-year-old patient reveals malignant spindle-shaped cells. Diagnostic tissue immunohistochemistry demonstrates intense positive staining for desmin and actin, but negative staining for cytokeratin, GFAP, and vimentin. What is the cell lineage of origin for this neoplasm?",
"html": true,
"chtml": true,
"c": [
"Muscle tissue (rhabdomyosarcoma or leiomyosarcoma)",
"Epithelial tissue (carcinoma)",
"Astroglial tissue (glioma)",
"Mesenchymal connective tissue (fibrosarcoma)"
],
"a": 0,
"eh": "<p>Desmin is an intermediate filament specific to muscle cells, serving as a diagnostic immunohistochemical marker for myogenic tumors like rhabdomyosarcoma and leiomyosarcoma.</p><p class=\"nbhint\"><b>Hint:</b> Match the specific intermediate filament protein marker desmin to its corresponding tissue cell type.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "Human interphase nuclei contain structural domains with distinct transcriptional activities. Inactive, highly condensed chromosomal regions that replicate late in S phase (such as the Barr body in female somatic cells) are characterized as which form of chromatin?",
"html": true,
"chtml": true,
"c": [
"Euchromatin",
"Nucleolus",
"Heterochromatin",
"Centromere"
],
"a": 2,
"eh": "<p>Heterochromatin is dense, highly condensed, transcriptionally inactive chromatin (e.g., the inactivated X chromosome/Barr body) that resists transcription factor access.</p><p class=\"nbhint\"><b>Hint:</b> Differentiate between open active euchromatin and dense inactive chromatin.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A cell biologist compares hepatic oxidation of fatty acids across cellular organelles. Unlike mitochondrial β-oxidation, peroxisomal oxidation of very-long-chain fatty acids (&gt;C22) exhibits which unique biochemical property?",
"html": true,
"chtml": true,
"c": [
"It utilizes circular peroxisomal DNA to transcribe its own metabolic enzymes",
"It requires the carnitine palmitoyltransferase shuttle for transport across its membrane",
"It fully oxidizes fatty acids into carbon dioxide and water within the organelle matrix",
"It produces H₂O₂ and heat without directly generating ATP"
],
"a": 3,
"eh": "<p>Peroxisomal β-oxidation transfers electrons directly to oxygen, yielding hydrogen peroxide (H₂O₂) and heat without ATP synthesis; shortened fatty acid chains are then sent to mitochondria to complete oxidation.</p><p class=\"nbhint\"><b>Hint:</b> Consider the electron acceptor in single-membrane peroxisomes vs the inner membrane respiratory chain in mitochondria.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 6-year-old child presents with micrognathia, thin skin, prominent scalp veins, severe growth retardation, and advanced joint stiffness resembling accelerated aging. Genetic testing reveals a dominant mutation in the LMNA gene causing Hutchinson-Gilford progeria syndrome. Which structural nuclear element is compromised by this mutation?",
"html": true,
"chtml": true,
"c": [
"Nuclear pore complexes regulating bidirectional nuclear transport",
"Microtubule organizing centers anchoring kinetochore fibers",
"Ribosomal RNA synthesis machinery within the nucleolus",
"Type V intermediate filaments maintaining the shape of the nuclear envelope"
],
"a": 3,
"eh": "<p>Lamins A, B, and C are type V intermediate filaments that form the nuclear lamina directly beneath the inner nuclear membrane; LMNA mutations alter Lamin A, causing nuclear envelope instability and progeria.</p><p class=\"nbhint\"><b>Hint:</b> Identify the type V intermediate filament structural scaffold lining the inner nuclear membrane.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A cell biological experiment evaluates plasma membrane fluidity under varying physiological conditions. What structural change would decrease plasma membrane fluidity?",
"html": true,
"chtml": true,
"c": [
"Increasing the proportion of cis-unsaturated fatty acids with double bonds",
"Increasing the concentration of long, fully saturated fatty acid acyl chains",
"Incorporating short-chain fatty acids into phospholipid tails",
"Elevating environmental temperature in the presence of low cholesterol"
],
"a": 1,
"eh": "<p>Saturated fatty acid tails lack double bonds and pack tightly together; long, saturated chains decrease membrane fluidity.</p><p class=\"nbhint\"><b>Hint:</b> Think about how lipid packing density changes with saturation versus double-bond kinks.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A blood sample is analyzed to determine the erythrocyte surface antigens of an individual with blood type A. Which terminal sugar residue is attached to the H antigen precursor by the specific glycosyltransferase encoded by the A allele?",
"html": true,
"chtml": true,
"c": [
"L-Fucose",
"N-acetylgalactosamine (GalNAc)",
"Sialic acid",
"D-Galactose"
],
"a": 1,
"eh": "<p>The A allele encodes a glycosyltransferase that adds N-acetylgalactosamine (GalNAc) to the H antigen; the B allele adds galactose, while the O allele lacks an active transferase.</p><p class=\"nbhint\"><b>Hint:</b> Recall the distinct sugar moiety added by the 'A' transferase versus the 'B' transferase enzyme.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 22-year-old traveler returning from an endemic region presents with profuse, painless, watery diarrhea described as 'rice-water stool.' The pathogen's enterotoxin binds specifically to a cell-surface glycolipid on intestinal enterocytes to gain entry. Which membrane target does cholera toxin bind?",
"html": true,
"chtml": true,
"c": [
"Phosphatidylserine",
"Sphingomyelin",
"Ganglioside GM1",
"Phosphatidylinositol 4,5-bisphosphate (PIP₂)"
],
"a": 2,
"eh": "<p>Cholera toxin subunit B binds specifically to ganglioside GM1 on the apical membrane of intestinal enterocytes, facilitating toxin entry, intracellular G<sub>sα</sub> ribosylation, and massive cAMP-driven secretory diarrhea.</p><p class=\"nbhint\"><b>Hint:</b> Identify the membrane ganglioside involved in bacterial enterotoxin docking on mucosal surfaces.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A cell undergoes DNA damage beyond repair, triggering p53-dependent intrinsic apoptosis. Outer mitochondrial membrane permeabilization releases cytochrome c into the cytoplasm. Once in the cytosol, cytochrome c interacts directly with which protein component to assemble the functional apoptosome complex?",
"html": true,
"chtml": true,
"c": [
"Apaf-1",
"Bcl-xL",
"FADD adaptor protein",
"Caspase-3"
],
"a": 0,
"eh": "<p>In the intrinsic apoptotic pathway, released cytosolic cytochrome c binds to Apaf-1 (Apoptotic protease activating factor-1) in the presence of dATP, triggering heptamerization into the apoptosome, which recruits caspase-9.</p><p class=\"nbhint\"><b>Hint:</b> Identify the cytoplasmic scaffold protein that oligomerizes with cytochrome c to recruit caspase-9.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 7-month-old infant is brought to the clinic for progressive hypotonia, loss of motor milestones, and excessive startle response to sound. Ophthalmoscopy reveals a cherry-red spot on the macula. Abdominal examination demonstrates marked hepatosplenomegaly. Diagnostic bone marrow aspirate shows lipid-laden foamy macrophages. Which enzyme deficiency causes this disease?",
"html": true,
"chtml": true,
"c": [
"Hexosaminidase A",
"Glucocerebrosidase",
"Arylsulfatase A",
"Sphingomyelinase"
],
"a": 3,
"eh": "<p>Niemann-Pick disease is caused by sphingomyelinase deficiency, presenting with neurodegeneration, cherry-red macular spot, foamy histiocytes, and distinct hepatosplenomegaly (distinguishing it from Tay-Sachs).</p><p class=\"nbhint\"><b>Hint:</b> Contrast this condition with Tay-Sachs disease by noting the presence of hepatosplenomegaly.</p>"
},
{
"t": "FBS Cell Biology · NBME Quiz 1",
"s": "A 54-year-old man presenting with acute, excruciating pain and erythema in his left first metatarsophalangeal joint is treated with colchicine. By what cellular mechanism does colchicine reduce severe joint inflammation during an acute gout attack?",
"html": true,
"chtml": true,
"c": [
"Binding tubulin monomers to prevent microtubule polymerization, inhibiting neutrophil migration",
"Degrading vimentin intermediate filaments within vascular endothelial cells",
"Inhibiting actin microfilament treadmilling at the (+) barbed end",
"Hyper-stabilizing microtubule polymers to arrest inflammatory cells in metaphase"
],
"a": 0,
"eh": "<p>Colchicine binds tubulin subunits and prevents microtubule polymerization, impairing neutrophil motility, chemotaxis, and phagocytosis during acute crystal-induced inflammation.</p><p class=\"nbhint\"><b>Hint:</b> Consider how blocking microtubule assembly impairs the motility and chemotaxis of white blood cells.</p>"
}
]
},
{
"course": "fbs",
"subject": "Biochemistry",
"name": "FBS Biochemistry · NBME Quiz 1",
"prefix": "nfb1",
"note": "NotebookLM quiz built from the FBS Biochemistry study guide",
"qs": [
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 45-year-old chronic alcoholic presents to the emergency department with acute confusion, ataxia, and horizontal nystagmus. Before laboratory results are returned, an intravenous infusion of dextrose solution is initiated without co-administration of vitamins. Shortly thereafter, the patient's neurologic status worsens dramatically. Which of the following enzymatic reactions directly depends on the coenzyme that was acutely depleted by the glucose load?",
"html": true,
"chtml": true,
"c": [
"Hydroxylation of proline residues during collagen synthesis",
"Conversion of α-ketoglutarate to succinyl-CoA",
"Transamination of alanine to pyruvate",
"Conversion of pyruvate to oxaloacetate"
],
"a": 1,
"eh": "<p>Glucose administration in thiamine-deficient patients accelerates glycolysis and aerobic metabolism, rapidly consuming remaining thiamine pyrophosphate (TPP), which is an essential cofactor for α-ketoglutarate dehydrogenase in the citric acid cycle.</p><p class=\"nbhint\"><b>Hint:</b> Think about key enzyme complexes in aerobic respiration that utilize thiamine pyrophosphate (TPP) as a cofactor.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 2-year-old child presents with severe global developmental delay, profound muscular hypotonia, abnormal fat distribution on the buttocks, and inverted nipples. Isoelectric focusing of serum transferrin shows abnormal glycosylation isoforms. A genetic defect in this patient impairs the initial step of protein modification. Which mechanism describes this disrupted initial process?",
"html": true,
"chtml": true,
"c": [
"Sequential step-by-step addition of single monosaccharides starting with GalNAc in the Golgi apparatus",
"En bloc transfer of a 14-sugar oligosaccharide from dolichol phosphate in the endoplasmic reticulum",
"Ubiquitin-independent cleavage of misfolded hydrophobic proteins inside lysosomes",
"Hydroxylation of specific lysine residues followed by attachment of glucose-galactose units"
],
"a": 1,
"eh": "<p>Congenital disorders of glycosylation (CDG) predominantly affect N-linked glycosylation, which begins co-translationally in the ER via en bloc transfer of a Glc₃Man₉GlcNAc₂ oligosaccharide preassembled on dolichol phosphate.</p><p class=\"nbhint\"><b>Hint:</b> Consider the cellular organelle and precursor molecule involved in starting N-linked glycosylation.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "An 8-month-old infant is brought to the clinic due to recurrent abdominal distension, explosive watery diarrhea, and excessive flatulence following feedings. A hydrogen breath test is positive. The enzyme deficient in this patient normally breaks down a carbohydrate linked by which specific glycosidic bond?",
"html": true,
"chtml": true,
"c": [
"β(1→4)",
"α(1→6)",
"α(1→4)",
"α1→β2"
],
"a": 0,
"eh": "<p>Lactose intolerance stems from lactase (β-galactosidase) deficiency; lactase cleaves the β(1→4) glycosidic linkage between galactose and glucose.</p><p class=\"nbhint\"><b>Hint:</b> Identify the disaccharide present in milk products and recall the stereochemistry of its linkage.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 38-year-old strict vegan presenting with severe fatigue, pale sclerae, and lower extremity paresthesias is found to have macrocytic anemia. Laboratory evaluation reveals markedly elevated serum levels of both homocysteine and methylmalonic acid (MMA). If this patient is misdiagnosed and treated with high-dose folate monotherapy alone, which of the following outcomes is most likely?",
"html": true,
"chtml": true,
"c": [
"Worsening of macrocytic anemia accompanied by severe lactic acidosis",
"Resolution of megaloblastic anemia with rapid progression of subacute combined degeneration",
"Immediate suppression of homocysteine accompanied by persistent hypersegmented neutrophils",
"Complete normalization of both serum methylmalonic acid levels and neurological symptoms"
],
"a": 1,
"eh": "<p>Folate supplementation bypasses the methyl-folate trap to correct hematologic abnormalities in B₁₂ deficiency, but fails to stop irreversible neurological injury (subacute combined degeneration) driven by B₁₂ depletion.</p><p class=\"nbhint\"><b>Hint:</b> Consider which clinical manifestation of cobalamin deficiency responds to folate and which requires B₁₂ for myelin maintenance.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A researcher isolates a glycosaminoglycan (GAG) from synovial fluid and cartilage matrix aggregates. Biochemical analysis reveals that this specific GAG is entirely non-sulfated, exists freely in the matrix without covalent attachment to a core protein, and forms large viscous hydrated gels. Which GAG was isolated?",
"html": true,
"chtml": true,
"c": [
"Chondroitin sulfate",
"Heparin",
"Heparan sulfate",
"Hyaluronic acid"
],
"a": 3,
"eh": "<p>Hyaluronic acid is unique among glycosaminoglycans because it is non-sulfated, not attached to a core protein (not a proteoglycan), and forms massive aggregates in synovial fluid and cartilage.</p><p class=\"nbhint\"><b>Hint:</b> Recall which GAG lacks sulfate groups and stands apart from standard proteoglycan monomer structures.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 48-year-old non-smoker presents with progressive shortness of breath and elevated liver enzymes. Liver biopsy demonstrates PAS-positive, diastase-resistant intracellular globules within hepatocytes. Which of the following pathophysiologic mechanisms accounts for the hepatic damage observed in this patient?",
"html": true,
"chtml": true,
"c": [
"Conversion of monomeric PrP<sup>C</sup> α-helices into protease-resistant PrP<sup>Sc</sup> β-sheets",
"Intracellular accumulation of fibrillar cross-β sheets stained green under polarized light",
"Retention of misfolded PiZ mutant antiprotease within the endoplasmic reticulum of hepatocytes",
"Extracellular deposition of non-functional type I collagen fibrils due to impaired proline hydroxylation"
],
"a": 2,
"eh": "<p>In α₁-antitrypsin deficiency (PiZ mutation), the abnormal folding of the antiprotease prevents its secretion, leading to intracellular retention in hepatocyte ER and subsequent cirrhosis.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the cellular fate of misfolded proteins in α₁-antitrypsin deficiency within liver tissue.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 54-year-old unhoused individual presents with fatigue, swollen bleeding gums, loss of teeth, and perifollicular hemorrhages with coiled corkscrew hairs. A deficiency in a required vitamin cofactor impairs an essential post-translational modification during structural protein synthesis. Which chemical conversion relies on this vitamin?",
"html": true,
"chtml": true,
"c": [
"Hydroxylation of specific proline and lysine residues in procollagen",
"Decarboxylation of glutamate to synthesis γ-aminobutyric acid (GABA)",
"Oxidative decarboxylation of branched-chain α-keto acids",
"Carboxylation of pyruvate to form oxaloacetate"
],
"a": 0,
"eh": "<p>Scurvy arises from vitamin C deficiency; ascorbate is required as a cofactor for prolyl and lysyl hydroxylases to stabilize the collagen triple helix.</p><p class=\"nbhint\"><b>Hint:</b> Identify the vitamin whose deficiency causes scurvy and recall its structural role in connective tissue assembly.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A patient with a rare genetic disorder affecting pyruvate dehydrogenase (PDH) kinase is placed on a specialized medical dietary regimen designed to minimize lactic acidosis while supplying energy. Which pair of amino acids can be safely included because their catabolism yields substrates that cannot be used for net glucose synthesis?",
"html": true,
"chtml": true,
"c": [
"Phenylalanine and Tyrosine",
"Valine and Histidine",
"Leucine and Lysine",
"Isoleucine and Threonine"
],
"a": 2,
"eh": "<p>Leucine and Lysine are the only purely ketogenic amino acids; their breakdown produces acetyl-CoA or acetoacetate, which cannot yield net glucose due to the irreversible nature of the pyruvate dehydrogenase reaction.</p><p class=\"nbhint\"><b>Hint:</b> Recall the two exclusively ketogenic amino acids among the standard 20 amino acids.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A infant presents with lethargy, persistent vomiting, and severe lactic acidosis. Serum biochemical analysis demonstrates marked elevation of pyruvate and alanine. A diagnosis of pyruvate carboxylase deficiency is confirmed. Pyruvate carboxylase requires a specific vitamin cofactor that participates in which fundamental type of chemical reaction?",
"html": true,
"chtml": true,
"c": [
"Acyl transfer",
"Transamination",
"One-carbon unit transfer",
"Carboxylation"
],
"a": 3,
"eh": "<p>Pyruvate carboxylase requires biotin (Vitamin B₇) as a coenzyme to transfer CO₂ groups (carboxylation reactions).</p><p class=\"nbhint\"><b>Hint:</b> Think about the general reaction class carried out by enzymes ending in 'carboxylase'.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A biochemist analyzes the kinetic properties of an experimental small molecule inhibitor against an enzyme involved in cholesterol biosynthesis. Kinetic assays show that in the presence of the inhibitor, the calculated Kₘ increases, while the Vₘₐₓ remains unchanged. On a Lineweaver-Burk plot, how do the lines corresponding to the uninhibited and inhibited reactions compare?",
"html": true,
"chtml": true,
"c": [
"They cross directly on the x-axis",
"They cross directly on the y-axis",
"They form two parallel lines with different x- and y-intercepts",
"They display a downward shift in the y-intercept while the x-intercept moves leftward"
],
"a": 1,
"eh": "<p>Competitive inhibitors increase Kₘ (shifting the x-intercept −1/Kₘ closer to zero) while leaving Vₘₐₓ (y-intercept 1/Vₘₐₓ) unchanged, causing plot lines to intersect on the y-axis.</p><p class=\"nbhint\"><b>Hint:</b> Relate changes in Kₘ and Vₘₐₓ to the x-intercept (−1/Kₘ) and y-intercept (1/Vₘₐₓ) on double-reciprocal axes.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A research laboratory isolates a purified sample of a novel serum protein. To quantify the protein concentration using ultraviolet spectrophotometry without destroying the sample, at which specific light wavelength should absorbance be measured?",
"html": true,
"chtml": true,
"c": [
"280 nm",
"260 nm",
"450 nm",
"340 nm"
],
"a": 0,
"eh": "<p>Aromatic amino acids (phenylalanine, tyrosine, and especially tryptophan) absorb ultraviolet light strongly at 280 nm, making it standard for protein quantification.</p><p class=\"nbhint\"><b>Hint:</b> Recall the characteristic UV absorption peak associated with aromatic amino acid side chains.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 7-year-old child with a history of recurrent vaso-occlusive bone crises is found to have a missense mutation in the β-globin gene resulting in a single amino acid substitution at position 6 (Glu6Val). Which biophysical mechanism directly causes red blood cells to deform into sickled shapes under deoxygenated conditions?",
"html": true,
"chtml": true,
"c": [
"Hydrophobic interactions involving the substituted valine residue drive polymerization of deoxygenated HbS molecules",
"Impaired binding of distal histidine to oxygen leads to spontaneous heme oxidation to Fe³⁺",
"Loss of a crucial disulfide bond between α and β chains destabilizes the quaternary structure",
"A positively charged lysine residue causes charge repulsion along the outer surface of oxygenated hemoglobin"
],
"a": 0,
"eh": "<p>Replacing hydrophilic glutamate with hydrophobic valine at position 6 creates a hydrophobic patch on deoxygenated HbS, causing polymer strand assembly and erythrocyte sickling.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the chemical properties of valine compared to glutamate and how deoxygenation exposes this side chain.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "In a research model, cultured mammalian cells are treated with tunicamycin. Subsequent analysis demonstrates complete inhibition of N-linked protein glycosylation. Which molecular step is directly blocked by tunicamycin?",
"html": true,
"chtml": true,
"c": [
"Ubiquitination of misfolded proteins prior to degradation by ERAD",
"Removal of terminal glucose residues by calnexin during ER quality control",
"Synthesis of the dolichol-linked 14-sugar oligosaccharide precursor",
"Transfer of single N-acetylgalactosamine (GalNAc) sugars to serine or threonine residues"
],
"a": 2,
"eh": "<p>Tunicamycin specifically blocks the initial step of N-linked glycosylation precursor synthesis on dolichol phosphate in the endoplasmic reticulum.</p><p class=\"nbhint\"><b>Hint:</b> Consider the drug's target in lipid-linked oligosaccharide assembly within the endoplasmic reticulum.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 24-year-old patient undergoing treatment for active pulmonary tuberculosis presents with progressive numbness, tingling, and loss of vibration sense in a stocking-glove distribution. To prevent this adverse effect, the drug regimen should have included co-administration of a vitamin required for which critical enzymatic reaction?",
"html": true,
"chtml": true,
"c": [
"Transfer of one-carbon units during dTMP synthesis",
"Oxidative decarboxylation of pyruvate by pyruvate dehydrogenase",
"Conversion of succinate to fumarate by Complex II",
"Synthesis of δ-aminolevulinic acid (ALA) by ALA synthase"
],
"a": 3,
"eh": "<p>Isoniazid induces Vitamin B₆ (pyridoxine) deficiency; B₆ (as PLP) is an essential cofactor for ALA synthase in heme synthesis, transaminases, and neurotransmitter synthesis.</p><p class=\"nbhint\"><b>Hint:</b> Identify the vitamin depleted by isoniazid and link it to one of its key pathway cofactors.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 52-year-old patient with dyslipidemia is started on a lipid-lowering agent. Shortly after taking the first high-dose pill, the patient experiences intense facial warmth and red flushing. Which biochemical mediator is responsible for this side effect, and what pre-treatment minimizes it?",
"html": true,
"chtml": true,
"c": [
"Excess production of dihydrotestosterone; minimized by pretreatment with finasteride",
"Histamine release; minimized by pretreatment with diphenhydramine",
"Accumulation of thiamine pyrophosphate; minimized by thiamine restriction",
"Prostaglandin release; minimized by pretreatment with aspirin"
],
"a": 3,
"eh": "<p>Niacin (Vitamin B₃) causes cutaneous flushing mediated by prostaglandin synthesis; taking aspirin beforehand inhibits cyclooxygenase and blunts this side effect.</p><p class=\"nbhint\"><b>Hint:</b> Identify the lipid medication that causes flushing and the eicosanoid pathway involved.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A patient undergoing an extended fast past 24 hours relies on hepatic gluconeogenesis to maintain blood glucose levels. Unlike skeletal muscle, the liver can release free glucose directly into the systemic bloodstream from glucose-6-phosphate. Which enzyme endows the liver with this capacity?",
"html": true,
"chtml": true,
"c": [
"Glucose-6-phosphatase",
"Glucokinase",
"Phosphofructokinase-1",
"Glycogen phosphorylase"
],
"a": 0,
"eh": "<p>Glucose-6-phosphatase dephosphorylates glucose-6-phosphate to yield free glucose that can exit hepatocytes via GLUT transporters into the bloodstream; muscle lacks this enzyme and traps its glucose.</p><p class=\"nbhint\"><b>Hint:</b> Identify the phosphatase required to remove the phosphate group from glucose-6-phosphate before transport out of the cell.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A structural biologist is analyzing an acidic amino acid residue (such as aspartic acid) to calculate its isoelectric point (pI). At a pH below its pI, what is the net charge state of this amino acid, and how is its pI calculated?",
"html": true,
"chtml": true,
"c": [
"Net neutral charge; pI calculated as the average of all three pKₐ values",
"Net negative charge; pI calculated as the average of its two highest pKₐ values",
"Net positive charge; pI calculated as the average of its two lowest pKₐ values",
"Net positive charge; pI calculated as the average of its two highest pKₐ values"
],
"a": 2,
"eh": "<p>When pH &lt; pI, protonation dominates yielding a net positive charge; for acidic amino acids with two carboxylic groups, pI is the average of the two acidic (lowest) pKₐ values.</p><p class=\"nbhint\"><b>Hint:</b> Consider the effect of high [H⁺] on protonation and which pKₐ values define the neutral zwitterionic boundary for acidic side chains.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 40-year-old patient presents with a triad of diarrhea, dementia, and photosensitive dermatitis around the neck (Casal necklace). The patient's diet is severely limited, consisting exclusively of corn. A deficiency in which essential amino acid precursor contributes to this presentation by limiting endogenous vitamin synthesis?",
"html": true,
"chtml": true,
"c": [
"Tyrosine",
"Phenylalanine",
"Histidine",
"Tryptophan"
],
"a": 3,
"eh": "<p>Niacin (Vitamin B₃) can be synthesized endogenously from tryptophan (requiring B₂ and B₆ cofactors); corn-based diets lacking tryptophan lead to pellagra.</p><p class=\"nbhint\"><b>Hint:</b> Recall the essential amino acid that can be converted into niacin (B₃) in human metabolism.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "An enzyme kinetics experiment is performed with a fixed concentration of enzyme and increasing substrate concentration, both with and without a newly synthesized drug. Lineweaver-Burk analysis reveals that the drug lowers the Vₘₐₓ of the reaction without altering the Kₘ. Where do the plotted lines for the uninhibited and inhibited reactions intersect?",
"html": true,
"chtml": true,
"c": [
"On the positive y-axis",
"In the lower-right quadrant",
"They do not intersect because they form parallel lines",
"On the negative x-axis"
],
"a": 3,
"eh": "<p>Noncompetitive inhibitors decrease Vₘₐₓ (increasing 1/Vₘₐₓ) while leaving Kₘ unchanged, meaning −1/Kₘ remains fixed and lines cross on the negative x-axis.</p><p class=\"nbhint\"><b>Hint:</b> Determine which point on a double-reciprocal plot represents −1/Kₘ when Kₘ remains unchanged.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 68-year-old patient presents with rapidly progressive memory loss, involuntary myoclonic jerks, and ataxia, dying within four months of onset. Autopsy demonstrates spongiform changes in the cerebral cortex. What secondary structure alteration characteristically drives the transmissible pathogen in this condition?",
"html": true,
"chtml": true,
"c": [
"Hyperphosphorylation of microtubule-associated tau protein into neurofibrillary tangles",
"Loss of hydrophobic core interactions causing unraveling of quaternary subunits",
"Conformational transition of α-helices into β-pleated sheets in prion protein",
"Formation of intracellular α-synuclein inclusions within dopaminergic neurons"
],
"a": 2,
"eh": "<p>Prion diseases (such as Creutzfeldt-Jakob disease) involve the refolding of normal cellular prion protein (PrP<sup>C</sup>, rich in α-helices) into the infectious, protease-resistant scrapie form (PrP<sup>Sc</sup>, rich in β-pleated sheets).</p><p class=\"nbhint\"><b>Hint:</b> Focus on the secondary structure change that converts PrP<sup>C</sup> into the protease-resistant PrP<sup>Sc</sup> isoform.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 4-year-old child with a history of recurrent pulmonary infections and pancreatic insufficiency is diagnosed with cystic fibrosis due to a homozygous ΔF508 deletion in the CFTR gene. What is the ultimate cellular fate of the mutated CFTR protein?",
"html": true,
"chtml": true,
"c": [
"Retention in the endoplasmic reticulum and degradation via the ERAD ubiquitin-proteasome pathway",
"Incorporation into the cell membrane where it functions as an irreversibly open chloride channel",
"Normal transport to the Golgi apparatus followed by mistargeted secretion into extracellular fluid",
"Cleavage by extracellular matrix metalloproteinases into toxic amyloid aggregates"
],
"a": 0,
"eh": "<p>The ΔF508 mutation causes CFTR misfolding; ER quality control chaperones detect the defect and target the protein for ER-associated degradation (ERAD) via the proteasome before it reaches the cell surface.</p><p class=\"nbhint\"><b>Hint:</b> Identify the quality control mechanism that detects misfolded membrane proteins in the ER.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "During a metabolic study, two hexose sugars, D-glucose and D-galactose, are compared. Chemical analysis confirms that they share the exact same molecular formula (C₆H₁₂O₆) and differ in configuration only at the C4 position. What term best describes their stereoisomeric relationship?",
"html": true,
"chtml": true,
"c": [
"Constitutional isomers",
"Enantiomers",
"Epimers",
"Anomers"
],
"a": 2,
"eh": "<p>Stereoisomers that differ in absolute configuration at exactly one chiral center (such as glucose and galactose at C4) are defined as epimers.</p><p class=\"nbhint\"><b>Hint:</b> Recall the term for optical isomers that differ at only a single chiral carbon atom.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "During rigorous exercise, lactic acid buildup lowers skeletal muscle cytoplasmic pH. In response to elevated [H⁺], oxygen unloading from hemoglobin is enhanced (Bohr effect). Which amino acid residue on hemoglobin undergoes protonation near physiologic pH to stabilize the T (deoxygenated) state?",
"html": true,
"chtml": true,
"c": [
"Valine",
"Proline",
"Histidine",
"Glycine"
],
"a": 2,
"eh": "<p>Histidine has an imidazole side chain pKₐ ≈ 6.0, which allows it to readily accept a proton under acidic conditions, forming ion pairs that stabilize deoxygenated (T state) hemoglobin.</p><p class=\"nbhint\"><b>Hint:</b> Look for the amino acid whose side chain imidazole ring has a pKₐ close to physiologic pH.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A woman in her first trimester of pregnancy presents for routine prenatal screening. She reports taking no nutritional supplements. Laboratory tests show elevated serum homocysteine levels with normal methylmalonic acid (MMA). Inadequate intake of this vitamin increases the risk for neural tube defects because it is directly required for which chemical process?",
"html": true,
"chtml": true,
"c": [
"Oxidative decarboxylation of pyruvate to acetyl-CoA",
"Hydroxylation of proline residues during extracellular collagen maturation",
"Transfer of one-carbon units in nucleotide synthesis",
"Acyl group transfer during fatty acid oxidation"
],
"a": 2,
"eh": "<p>Folate (Vitamin B₉) acts as a coenzyme in one-carbon unit transfers necessary for purine synthesis and thymidine (dTMP) production, critical for rapid cell division in neural tube closure.</p><p class=\"nbhint\"><b>Hint:</b> Identify the vitamin that prevents neural tube defects and recall its function in purine and dTMP synthesis.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A laboratory standard containing various disaccharides is analyzed using Benedict's qualitative reagent. Which of the following disaccharides will test NEGATIVE for reducing sugar activity because both of its anomeric carbon atoms are tied up in a glycosidic bond?",
"html": true,
"chtml": true,
"c": [
"Lactose",
"Maltose",
"Sucrose",
"Cellobiose"
],
"a": 2,
"eh": "<p>Sucrose consists of glucose and fructose linked via an α1→β2 glycosidic bond involving both anomeric carbons (C1 of glucose and C2 of fructose), leaving no free hemiacetal group to reduce Benedict's reagent.</p><p class=\"nbhint\"><b>Hint:</b> Identify the disaccharide composed of glucose and fructose joined at both anomeric carbons.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 62-year-old male presents with bone pain, renal insufficiency, and fatigue. Serum immunofixation shows a monoclonal immunoglobulin spike. Tissue biopsy reveals extracellular proteinaceous material that displays apple-green birefringence under polarized light after staining with Congo red. Which structural arrangement defines these protein deposits?",
"html": true,
"chtml": true,
"c": [
"Anti-parallel cross-β-pleated sheet conformations",
"Unbranched GAG disaccharide chains linked to core glycosaminoglycans",
"Intracellular bundles composed exclusively of hydrophobic α-helical repeats",
"Right-handed triple-helical supercoils held together by interchain disulfide bonds"
],
"a": 0,
"eh": "<p>Amyloid aggregates in light-chain amyloidosis (AL) or other amyloid disorders adopt stable, insoluble cross-β-pleated sheet secondary structures, which bind Congo red and produce characteristic apple-green birefringence.</p><p class=\"nbhint\"><b>Hint:</b> Identify the secondary protein structure characteristic of amyloid fibril deposits.</p>"
},
{
"t": "FBS Biochemistry · NBME Quiz 1",
"s": "A 22-year-old patient with a restricted diet presents with painful cracking at the corners of the mouth (cheilosis), a swollen magenta-colored tongue, and hyperemic corneal vascularization. The vitamin cofactor missing in this patient is essential for the function of which mitochondrial electron transport chain enzyme?",
"html": true,
"chtml": true,
"c": [
"Succinate dehydrogenase (Complex II)",
"ATP synthase (Complex V)",
"NADH dehydrogenase (Complex I)",
"Cytochrome c oxidase (Complex IV)"
],
"a": 0,
"eh": "<p>Riboflavin (Vitamin B₂) forms FAD and FMN; FAD is a tightly bound prosthetic group for succinate dehydrogenase (Complex II) in the TCA cycle and electron transport chain.</p><p class=\"nbhint\"><b>Hint:</b> Match the clinical presentation of riboflavin (B₂) deficiency ('2 C's') with its metabolic role in FAD-dependent enzymes.</p>"
}
]
},
{
"course": "fbs",
"subject": "Embryology",
"name": "FBS Embryology · NBME Quiz 1",
"prefix": "nfe1",
"note": "NotebookLM quiz built from the FBS Embryology study guide",
"qs": [
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A genetic study is performed on a newborn diagnosed with severe ambiguous genitalia. Histological examination reveals complete absence of functional Sertoli cells during embryonic development, while Leydig cells are intact and fully functional. Which of the following internal anatomical findings would most likely be observed in this infant?",
"html": true,
"chtml": true,
"c": [
"Regression of Müllerian ducts and persistence of Wolffian ducts.",
"Persistence of Müllerian ducts and regression of Wolffian ducts.",
"Persistence of both Müllerian and Wolffian duct derivatives.",
"Absence of both Müllerian and Wolffian duct derivatives."
],
"a": 2,
"eh": "<p>Intact Leydig cells produce testosterone to maintain Wolffian ducts, while the absence of Sertoli cells leads to a lack of Anti-Müllerian Hormone (AMH/MIF), allowing Müllerian ducts to persist.</p><p class=\"nbhint\"><b>Hint:</b> Consider the distinct hormonal contributions of Sertoli and Leydig cells to internal duct development.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "An oocyte is retrieved from a female patient immediately following the mid-cycle luteinizing hormone (LH) surge, right before ovulation. What is the ploidy, DNA content, and meiotic arrest stage of this cell?",
"html": true,
"chtml": true,
"c": [
"2n, 4c, arrested in prophase I",
"2n, 2c, arrested in prophase II",
"1n, 1c, arrested in metaphase II",
"1n, 2c, arrested in metaphase II"
],
"a": 3,
"eh": "<p>The pre-ovulatory LH surge causes the primary oocyte to complete meiosis I, yielding a secondary oocyte (1n, 2c) that arrests in metaphase II until fertilization.</p><p class=\"nbhint\"><b>Hint:</b> Recall which meiotic division is completed by the pre-ovulatory hormone surge versus fertilization.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A child is born with Down syndrome (47,XX,+21). Genetic analysis confirms that the extra chromosome arose from maternal meiotic nondisjunction during the first meiotic division. Prior to the mid-cycle LH surge of the ovulation cycle in which this conception occurred, in what specific meiotic phase had this germ cell been arrested since fetal development?",
"html": true,
"chtml": true,
"c": [
"Metaphase II",
"Anaphase I",
"Prophase I (diplotene stage)",
"Prophase II"
],
"a": 2,
"eh": "<p>Primary oocytes form before birth and remain arrested in prophase I (diplotene stage) until the LH surge triggers completion of meiosis I at ovulation.</p><p class=\"nbhint\"><b>Hint:</b> Think about the dormant state of female germ cells from late fetal life until puberty and subsequent menstrual cycles.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A 28-year-old woman with an irregular 35-day menstrual cycle tracks her ovulation. Assuming her luteal phase duration is normal and constant, on approximately which day of her menstrual cycle did ovulation occur, and what driven change occurred in her cervical mucus during that period?",
"html": true,
"chtml": true,
"c": [
"Day 21; thin and stretchy cervical mucus induced by high estrogen",
"Day 17; thin and watery cervical mucus induced by high FSH",
"Day 21; thick and tacky cervical mucus induced by high progesterone",
"Day 14; thick and sticky cervical mucus induced by high progesterone"
],
"a": 0,
"eh": "<p>The luteal phase is fixed at ~14 days, so ovulation occurs on day 35 - 14 = 21. Pre-ovulatory estrogen peaks cause thin, stretchy cervical mucus.</p><p class=\"nbhint\"><b>Hint:</b> Calculate the day of ovulation by subtracting the fixed luteal phase length from the total cycle length.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "During in vitro fertilization, an egg is fertilized, but a mutation prevents intracellular calcium wave release within the oocyte upon sperm binding. Which physiological step will fail, and what chromosomal abnormality is most likely to result?",
"html": true,
"chtml": true,
"c": [
"Cortical reaction; polyspermy resulting in triploidy",
"Compaction; formation of a partial hydatidiform mole",
"Acrosome reaction; complete failure of sperm penetration",
"Capacitation; failure of sperm motility in the female tract"
],
"a": 0,
"eh": "<p>The intracellular Ca²⁺ wave triggers the cortical/zona reaction to block additional sperm; failure of this reaction allows polyspermy, causing triploidy.</p><p class=\"nbhint\"><b>Hint:</b> Identify the immediate oocyte mechanism that prevents multiple sperm from penetrating the zona pellucida.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A woman has an embryo successfully implant into the posterior-superior wall of her uterus. Approximately 6 days post-fertilization, which specific embryonic layer penetrates the endometrial stroma, and what hormone does it begin producing to rescue the corpus luteum?",
"html": true,
"chtml": true,
"c": [
"Cytotrophoblast; progesterone",
"Hypoblast; estrogen",
"Epiblast; human placental lactogen (hPL)",
"Syncytiotrophoblast; human chorionic gonadotropin (hCG)"
],
"a": 3,
"eh": "<p>The outer invasive syncytiotrophoblast invades the endometrium starting around day 6 and secretes hCG to maintain the corpus luteum.</p><p class=\"nbhint\"><b>Hint:</b> Distinguish between the inner mitotic layer and the outer multinucleated invasive trophoblast layer.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A 22-year-old woman presents with severe nausea and dark vaginal bleeding at 10 weeks gestation. Ultrasound displays a 'snowstorm' pattern with complete absence of fetal tissue. Karyotyping reveals 46,XX, and genomic testing shows all chromosomes are of paternal origin. What cellular mechanism produced this condition?",
"html": true,
"chtml": true,
"c": [
"Nondisjunction of maternal chromosome 21 during meiosis I",
"Fertilization of a normal ovum by two distinct sperm cells simultaneously",
"Failure of the blastocyst to hatch from the zona pellucida prior to implantation",
"Fertilization of an enucleated egg by one sperm followed by duplication of paternal chromosomes"
],
"a": 3,
"eh": "<p>A complete hydatidiform mole (46,XX) occurs when an empty (enucleated) egg is fertilized by a single haploid sperm that duplicates its genome.</p><p class=\"nbhint\"><b>Hint:</b> Recall the genetic difference between a complete mole (no fetal parts, pure paternal genome) and a partial mole.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "Histological analysis of placental tissue harvested at the end of week 3 reveals chorionic villi containing an inner core of extraembryonic mesoderm with fully formed fetal capillary loops, surrounded by cytotrophoblast and syncytiotrophoblast layers. What stage of villous development is present?",
"html": true,
"chtml": true,
"c": [
"Primary villi",
"Tertiary villi",
"Anchoring stem cells",
"Secondary villi"
],
"a": 1,
"eh": "<p>Tertiary villi are characterized by the presence of fetal blood vessels within the extraembryonic mesodermal core.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the sequential additions to villi: primary (cells), secondary (mesoderm), tertiary (vessels).</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A 2-year-old boy presents with painless lower gastrointestinal bleeding. A Technetium-99m pertechnetate scan reveals ectopic gastric mucosa located in a blind pouch on the anti-mesenteric border of the ileum, approximately 2 feet from the ileocecal valve. What embryonic structure failed to obliterate?",
"html": true,
"chtml": true,
"c": [
"Notochord",
"Vitelline duct",
"Primitive streak",
"Allantois"
],
"a": 1,
"eh": "<p>Incomplete obliteration of the vitelline duct (omphalomesenteric duct) causes Meckel diverticulum, adhering to the 'rule of 2s'.</p><p class=\"nbhint\"><b>Hint:</b> Recall the connection between the yolk sac and primitive gut that usually closes early in development.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A routine 20-week prenatal ultrasound identifies a single umbilical artery within the umbilical cord. Which set of organ systems should be thoroughly evaluated for associated congenital structural malformations?",
"html": true,
"chtml": true,
"c": [
"Pulmonary and hepatic systems",
"Gastrointestinal and integumentary systems",
"Renal and cardiac systems",
"Endocrine and reproductive systems"
],
"a": 2,
"eh": "<p>A single umbilical artery (instead of the normal two arteries and one vein) is clinically associated with fetal renal and congenital heart anomalies.</p><p class=\"nbhint\"><b>Hint:</b> Consider the two major organ systems most commonly screened when a two-vessel cord is detected.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A newborn infant is observed to have constant clear fluid discharge from the umbilicus that increases during crying. Lab analysis confirms the fluid is urine. This clinical presentation is caused by persistent patency of a structure derived from which embryonic entity?",
"html": true,
"chtml": true,
"c": [
"Septum transversum",
"Allantois",
"Neural tube",
"Vitelline duct"
],
"a": 1,
"eh": "<p>The allantois forms the urachus (median umbilical ligament); persistence of the lumen causes a patent urachus connecting the bladder to the umbilicus.</p><p class=\"nbhint\"><b>Hint:</b> Connect the fetal urogenital tract remnant (urachus) to its precursor structure.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A neonate is diagnosed with a neuroblastoma arising from chromaffin cells of the adrenal medulla. Which of the following tissues shares the exact same embryonic cell type of origin?",
"html": true,
"chtml": true,
"c": [
"Anterior pituitary gland and lens of the eye",
"Thyroid follicular cells and thymus",
"Microglia and cerebral cortex neurons",
"Schwann cells and melanocytes"
],
"a": 3,
"eh": "<p>Adrenal medulla chromaffin cells, Schwann cells, and melanocytes are all derivatives of neural crest cells.</p><p class=\"nbhint\"><b>Hint:</b> Recall the diverse derivatives summarized by the 'MOTEL PASS' mnemonic.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A child is born with congenital absence of the anterior pituitary gland (adenohypophysis). Posterior pituitary tissue is present and normally located. Failure of invagination of which developmental layer accounts for this specific defect?",
"html": true,
"chtml": true,
"c": [
"Endoderm",
"Surface ectoderm",
"Neural crest",
"Neuroectoderm"
],
"a": 1,
"eh": "<p>The anterior pituitary arises from Rathke pouch, an invagination of oral surface ectoderm, while the posterior pituitary develops from neuroectoderm.</p><p class=\"nbhint\"><b>Hint:</b> Differentiate between the oral ectodermal origin of the adenohypophysis and the neural origin of the neurohypophysis.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A newborn female is found to have a large sacrococcygeal tumor containing derivatives of all three germ layers, including hair, cartilage, and gut epithelium. What embryonic structure failed to properly undergo regression during the third week of development?",
"html": true,
"chtml": true,
"c": [
"Notochord",
"Primitive streak",
"Connecting stalk",
"Prochordal plate"
],
"a": 1,
"eh": "<p>Sacrococcygeal teratomas arise from remnants of the primitive streak, which normally regresses by the end of week 4.</p><p class=\"nbhint\"><b>Hint:</b> Identify the caudal structure responsible for gastrulation that normally disappears as development proceeds.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "An adult patient presents with lower back pain and sciatica. MRI reveals herniation of the gelatinous inner core of the L4–L5 intervertebral disc into the spinal canal. What embryonic structure is this inner gelatinous core directly derived from?",
"html": true,
"chtml": true,
"c": [
"Notochord",
"Lateral plate mesoderm",
"Neural tube",
"Sclerotome"
],
"a": 0,
"eh": "<p>The nucleus pulposus of the intervertebral disc is the adult vestigial remnant of the embryonic notochord.</p><p class=\"nbhint\"><b>Hint:</b> Think about the axial inductive structure formed during gastrulation that persists only as a soft disc center.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "Targeted disruption of the gene controlling sclerotome differentiation in paraxial mesoderm is induced in an experimental animal model. Which of the following anatomical structures will fail to develop in the resulting embryos?",
"html": true,
"chtml": true,
"c": [
"Kidneys and ureters",
"Visceral smooth muscle of the gut wall",
"Skeletal muscle of the limbs and body wall",
"Vertebral column and ribs"
],
"a": 3,
"eh": "<p>Paraxial mesoderm somites divide into sclerotome (forms vertebrae and ribs), myotome (skeletal muscle), and dermatome (dermis).</p><p class=\"nbhint\"><b>Hint:</b> Subdivide somites into their three primary lineages and match them to axial skeleton versus muscle.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A 20-week pregnant woman is found to have elevated maternal serum α-fetoprotein (MSAFP). Amniocentesis is performed, revealing markedly elevated levels of both α-fetoprotein and acetylcholinesterase (AChE) in the amniotic fluid. Which congenital anomaly is confirmed by these findings?",
"html": true,
"chtml": true,
"c": [
"Myelomeningocele",
"Duodenal atresia",
"Bilateral renal agenesis",
"Down syndrome (Trisomy 21)"
],
"a": 0,
"eh": "<p>Open neural tube defects (such as myelomeningocele or anencephaly) allow CSF containing both AFP and AChE to leak directly into amniotic fluid.</p><p class=\"nbhint\"><b>Hint:</b> Acetylcholinesterase in amniotic fluid specifically confirms an open neural tissue exposure.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A 34-year-old woman with two prior Cesarean deliveries undergoes a third-trimester ultrasound showing placenta previa. Following delivery of the infant, the placenta cannot be separated from the uterine wall, leading to massive postpartum hemorrhage. Hysterectomy specimen reveals placental villi attached directly to the myometrium without invading into it. What was the predisposing endometrial defect?",
"html": true,
"chtml": true,
"c": [
"Defective decidua basalis layer allowing direct villous attachment to myometrium",
"Premature separation of placenta due to spiral artery rupture",
"Invasion of trophoblastic tissue deep into the body of the myometrium",
"Invasion of trophoblastic tissue completely through the myometrium into the uterine serosa"
],
"a": 0,
"eh": "<p>Placenta accreta is caused by a defective decidua basalis (often due to prior surgical scars), allowing chorionic villi to attach directly to the myometrium.</p><p class=\"nbhint\"><b>Hint:</b> Distinguish between accreta (attaches to myometrium), increta (invades myometrium), and percreta (penetrates serosa).</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A 31-year-old pregnant woman at 34 weeks gestation presents to the emergency room with sudden, severe abdominal pain and dark vaginal bleeding. On physical exam, her uterus is firm, hypertonic, and tender to palpation. What is the underlying pathophysiological event?",
"html": true,
"chtml": true,
"c": [
"Defective decidua basalis causing placental villi to invade the myometrium",
"Premature separation of the placenta from the uterine wall",
"Rupture of fetal blood vessels running unprotected through the membranes",
"Implantation of the placenta directly over the internal cervical os"
],
"a": 1,
"eh": "<p>Placental abruption involves premature detachment of the placenta, presenting with painful bleeding and uterine tenderness.</p><p class=\"nbhint\"><b>Hint:</b> Contrast painful third-trimester bleeding (abruption) with painless bleeding (previa).</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A 22-week fetal ultrasound reveals bilateral renal agenesis and severe oligohydramnios (&lt;0.2 L). If this pregnancy continues to term, which secondary physical feature is most likely to be present in the newborn as part of Potter sequence?",
"html": true,
"chtml": true,
"c": [
"Sacrococcygeal teratoma",
"Pulmonary hypoplasia",
"Anencephaly",
"Esophageal atresia"
],
"a": 1,
"eh": "<p>Lack of amniotic fluid (oligohydramnios) prevents normal fetal lung aspiration and expansion, leading to fatal pulmonary hypoplasia.</p><p class=\"nbhint\"><b>Hint:</b> Consider the major cause of mortality in Potter sequence resulting from lack of amniotic fluid cushioning and fluid inhalation.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A pregnant woman at 32 weeks gestation is diagnosed with polyhydramnios (amniotic fluid volume &gt;2.0 L). Fetal ultrasound reveals a central nervous system defect where the anterior neuropore failed to close. What mechanism directly causes the excess amniotic fluid volume?",
"html": true,
"chtml": true,
"c": [
"Inability of the fetus to swallow amniotic fluid due to lack of neural swallowing centers",
"Transudation of fluid across the exposed neural tissue into the amniotic cavity",
"Increased fetal urine output caused by lack of circulating antidiuretic hormone",
"Placental insufficiency causing reduced fluid absorption across chorionic villi"
],
"a": 0,
"eh": "<p>Failure of anterior neuropore closure causes anencephaly; without functional brain centers, the fetus cannot swallow amniotic fluid, causing fluid accumulation.</p><p class=\"nbhint\"><b>Hint:</b> Recall how the fetus normally recycles and removes amniotic fluid during late gestation.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A 36-year-old pregnant woman undergoes maternal quad screening at 16 weeks gestation. The laboratory returns the following biomarker profile:\n- α-fetoprotein (AFP): Decreased\n- β-human chorionic gonadotropin (β-hCG): Increased\n- Unconjugated estriol (uE₃): Decreased\n- Inhibin A: Increased\n\nWhich chromosomal abnormality is strongly indicated by this screening pattern?",
"html": true,
"chtml": true,
"c": [
"Down syndrome (Trisomy 21)",
"Patau syndrome (Trisomy 13)",
"Neural tube defect",
"Edwards syndrome (Trisomy 18)"
],
"a": 0,
"eh": "<p>The characteristic quad screen for Down syndrome is 'HI': High hCG, High Inhibin A, Low AFP, Low estriol.</p><p class=\"nbhint\"><b>Hint:</b> Use the mnemonic 'HI' for the two elevated markers in this specific trisomy screen.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "According to the two-cell model of follicular steroidogenesis in the ovary, luteinizing hormone (LH) stimulates theca interna cells to synthesize androgens. Which hormone then acts on granulosa cells to stimulate the enzyme responsible for converting these androgens into estrogens?",
"html": true,
"chtml": true,
"c": [
"Follicle-stimulating hormone (FSH) upregulating aromatase",
"Human chorionic gonadotropin (hCG) upregulating 17α-hydroxylase",
"Luteinizing hormone (LH) upregulating 21-hydroxylase",
"Progesterone upregulating 11β-hydroxylase"
],
"a": 0,
"eh": "<p>LH stimulates theca cells to produce androgens, which diffuse to granulosa cells where FSH stimulates aromatase to convert them into estrogens.</p><p class=\"nbhint\"><b>Hint:</b> Remember: 'Theca = LH' and 'Granulosa = FSH'.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A pregnant patient with Rh-negative blood is pregnant with an Rh-positive fetus. She is monitored for fetal hemolytic disease caused by maternal antibodies crossing the placental membrane. Which structural layer of the placenta forms the outermost fetal cell layer in direct contact with maternal blood within the intervillous spaces, and which immunoglobulin selectively crosses this barrier?",
"html": true,
"chtml": true,
"c": [
"Decidua basalis; IgA",
"Cytotrophoblast; IgM",
"Syncytiotrophoblast; IgG",
"Extraembryonic mesoderm; IgE"
],
"a": 2,
"eh": "<p>Syncytiotrophoblast bathed directly in maternal blood forms the outermost barrier layer, and IgG is the only immunoglobulin class that crosses the placenta.</p><p class=\"nbhint\"><b>Hint:</b> Recall which trophoblast layer forms a continuous syncytium in contact with blood, and which antibody class provides passive immunity.</p>"
},
{
"t": "FBS Embryology · NBME Quiz 1",
"s": "A infant is found to have a benign germ cell tumor in the retroperitoneum. Genetic analysis demonstrates that the tumor derived from aberrant primordial germ cells (PGCs). What was the original site of origin of these PGCs during week 3 before their migration toward the gonadal ridge?",
"html": true,
"chtml": true,
"c": [
"Hypoblast layer",
"Intermediate mesoderm",
"Neural crest cells",
"Yolk sac wall (epiblast origin)"
],
"a": 3,
"eh": "<p>Primordial germ cells arise from the epiblast, reside in the yolk sac wall during week 3, and migrate along the dorsal mesentery to the gonadal ridge by week 5–6.</p><p class=\"nbhint\"><b>Hint:</b> Trace the migratory pathway of germ cells from their extraembryonic holding location back to the developing gonads.</p>"
}
]
},
{
"course": "msk",
"subject": "Histology",
"name": "MSK Histology · NBME Quiz 1",
"prefix": "nmh1",
"note": "NotebookLM quiz built from the MSK Histology study guide",
"qs": [
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A 24-year-old athlete undergoes a muscle biopsy study examining structural dynamics during contraction. Histological examination reveals that during myofibril shortening, the A band remains constant in length while the I band and H zone shrink. Which structural protein spans from the Z-disc to the M-line, functioning to anchor and center myosin filaments while providing passive elasticity?",
"html": true,
"chtml": true,
"c": [
"Nebulin",
"Desmin",
"Titin",
"Dystrophin"
],
"a": 2,
"eh": "<p>Titin is the largest known human protein, spanning from the Z-disc to the M-line to keep thick myosin filaments centered within the sarcomere and provide passive elastic recoil.</p><p class=\"nbhint\"><b>Hint:</b> Consider the giant accessory protein responsible for sarcomere elasticity and thick filament positioning.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A patient with essential hypertension is treated with a drug that inhibits calcium influx into vascular smooth muscle cells. In smooth muscle, calcium influx triggers contraction via a distinct biochemical pathway compared to striated muscle. Following calcium entry into the cytosol, calcium binds to a regulatory protein that subsequently activates which downstream enzyme?",
"html": true,
"chtml": true,
"c": [
"Alkaline phosphatase",
"Myosin light chain kinase (MLCK)",
"Carbonic anhydrase II",
"Troponin C"
],
"a": 1,
"eh": "<p>In smooth muscle, cytosolic calcium binds calmodulin, and this complex directly activates myosin light chain kinase (MLCK) to phosphorylate myosin and initiate cross-bridge cycling.</p><p class=\"nbhint\"><b>Hint:</b> Recall the non-striated muscle cascade involving calmodulin and myosin phosphorylation.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A biopsy of the soleus muscle from a competitive marathon runner reveals a high predominance of muscle fibers characterized by rich myoglobin content, abundant mitochondria, and high oxidative capacity. What characteristic best describes these specific muscle fibers?",
"html": true,
"chtml": true,
"c": [
"Intrafusal fibers innervated exclusively by alpha motor neurons",
"Type IIa fast oxidative-glycolytic fibers relying purely on anaerobic metabolism",
"Type IIb/x fast glycolytic white fibers adapted for rapid sprinting",
"Type I slow oxidative fibers adapted for posture and endurance"
],
"a": 3,
"eh": "<p>Type I muscle fibers (“one slow red ox”) possess abundant myoglobin and mitochondria, relying on oxidative phosphorylation for sustained low-tension fatigue-resistant activity.</p><p class=\"nbhint\"><b>Hint:</b> Think of the mnemonic linking red pigment, slow twitch rate, and aerobic oxidation.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A 4-year-old boy presents with progressive proximal muscle weakness and calf pseudohypertrophy. Genetic testing reveals a frame-shift mutation in the gene encoding dystrophin. Dystrophin plays a critical role in stabilizing the muscle fiber sarcolemma by forming a link between which intracellular structure and which extracellular matrix protein?",
"html": true,
"chtml": true,
"c": [
"Intracellular desmin to extracellular fibronectin",
"Intracellular actin to extracellular laminin",
"Intracellular myosin to extracellular type II collagen",
"Intracellular titin to extracellular heparan sulfate"
],
"a": 1,
"eh": "<p>Dystrophin anchors intracellular actin filaments to the dystroglycan complex in the sarcolemma, which subsequently binds to extracellular laminin in the basal lamina.</p><p class=\"nbhint\"><b>Hint:</b> Identify the pathway bridging the internal contractile apparatus across dystroglycan to the surrounding basal lamina.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A 48-year-old woman presents with flaccid bullae on her trunk and oral mucosal erosions. A positive Nikolsky sign is present. Direct immunofluorescence demonstrates autoantibodies targeting desmogleins 1 and 3. Which cytoskeletal filament system is directly anchored by the cell-cell junctions affected in this patient?",
"html": true,
"chtml": true,
"c": [
"Vimentin filaments",
"Microtubules",
"Keratin intermediate filaments",
"Actin microfilaments"
],
"a": 2,
"eh": "<p>Desmosomes (macula adherens) utilize cadherins like desmogleins to join adjacent epithelial cells, directly anchoring keratin intermediate filaments to form structural spot welds.</p><p class=\"nbhint\"><b>Hint:</b> Recall the junctional structure involved in pemphigus vulgaris and its associated cytoskeletal element.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "An elderly man presents with severe generalized pruritus and numerous firm, tense cutaneous bullae. Biopsy confirms subepidermal blistering with autoantibodies directed against hemidesmosomes. Which combination of transmembrane and cytosolic molecules is targeted in this disorder?",
"html": true,
"chtml": true,
"c": [
"Claudins and occludins",
"Integrins (α₆β₄) and BP180/BP230",
"Connexins and connexons",
"E-cadherin and catenins"
],
"a": 1,
"eh": "<p>Bullous pemphigoid involves autoantibodies against hemidesmosomal components, specifically transmembrane integrins (α₆β₄) and dystonin/collagen XVII variants BP180 and BP230.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the junction responsible for cell-to-basement membrane attachment.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A patient presents with acute watery diarrhea after ingesting contaminated food. Stool cultures identify *Clostridium perfringens*. The pathology is mediated by an enterotoxin that selectively degrades transmembrane proteins forming tight junctions (zonula occludens). Disruption of which protein directly leads to loss of the paracellular seal and basolateral polarity?",
"html": true,
"chtml": true,
"c": [
"Fibronectin",
"Integrins",
"Claudins",
"Desmogleins"
],
"a": 2,
"eh": "<p>*Clostridium perfringens* enterotoxin targets claudins (along with occludin) in tight junctions, breaking down the apical paracellular barrier.</p><p class=\"nbhint\"><b>Hint:</b> Identify the tight junction protein explicitly targeted by *C. perfringens* toxin.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "Tissue biopsy from a retroperitoneal tumor in a 55-year-old patient is submitted for diagnostic immunohistochemistry. The neoplastic cells display strong cytoplasmic staining for desmin, while remaining completely negative for cytokeratin, vimentin, GFAP, and neurofilaments. This biomarker profile confirms that the tumor originates from which cell lineage?",
"html": true,
"chtml": true,
"c": [
"Glial cells",
"Muscle tissue",
"Neuronal tissue",
"Epithelial tissue"
],
"a": 1,
"eh": "<p>Desmin is the specific intermediate filament protein characteristic of muscle tissue (skeletal, cardiac, and smooth muscle).</p><p class=\"nbhint\"><b>Hint:</b> Match the specific intermediate filament tumor marker to its cell type of origin.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "Histological examination of a tissue biopsy taken from the pubic symphysis reveals chondrocytes arranged in parallel rows flanked by dense bundles of matrix fibers. The tissue lacks a surrounding perichondrium. Which type of collagen dominates this connective tissue matrix?",
"html": true,
"chtml": true,
"c": [
"Type II collagen exclusively",
"Type I collagen",
"Type IV collagen",
"Type III collagen"
],
"a": 1,
"eh": "<p>Fibrocartilage (found in pubic symphysis, menisci, and intervertebral discs) uniquely contains dense type I collagen alongside type II collagen and lacks a perichondrium.</p><p class=\"nbhint\"><b>Hint:</b> Determine which collagen type provides high tensile strength in fibrocartilage.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "To resist massive compressive forces in weight-bearing hyaline cartilage, the extracellular matrix relies on hydrated proteoglycan complexes named aggrecan. Which glycosaminoglycans are covalently bound to the core protein attached to hyaluronan in these aggregates?",
"html": true,
"chtml": true,
"c": [
"Hyaluronan and heparin",
"Heparan sulfate and dermatan sulfate",
"Chondroitin sulfate and keratan sulfate",
"Nidogen and chondroitin sulfate"
],
"a": 2,
"eh": "<p>Aggrecan consists of chondroitin sulfate and keratan sulfate glycosaminoglycan chains bound to a core protein, which attaches to hyaluronan to draw water into cartilage matrix.</p><p class=\"nbhint\"><b>Hint:</b> Recall the two abundant sulfated GAGs present on the aggrecan core protein.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "An infant diagnosed with osteopetrosis is found to have a homozygous loss-of-function mutation in carbonic anhydrase II. Histological evaluation of bone tissue shows persistent unabsorbed calcified matrix. Which cell type is functionally defective, and what characteristic microenvironment do these cells create during normal bone remodeling?",
"html": true,
"chtml": true,
"c": [
"Cuboidal osteoblasts failing to deposit osteoid onto bone surfaces",
"Multinucleated osteoclasts failing to secrete H⁺ into Howship lacunae",
"Osteoprogenitor cells failing to express RUNX2",
"Osteocytes failing to extend process canaliculi through lacunae"
],
"a": 1,
"eh": "<p>Osteoclasts derived from monocyte/macrophage lineage use carbonic anhydrase II to generate H⁺ and acidify Howship lacunae; loss of this enzyme leads to osteopetrosis.</p><p class=\"nbhint\"><b>Hint:</b> Consider the cell responsible for bone resorption and the enzymatic mechanism required to dissolve mineralized matrix.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "An elderly patient with postmenopausal osteoporosis is prescribed teriparatide, a recombinant human parathyroid hormone (PTH) analog given intermittently. Through which cellular target and paracrine signaling mechanism does PTH indirectly activate osteoclast-mediated bone resorption?",
"html": true,
"chtml": true,
"c": [
"Inhibiting sclerostin production directly within multinucleated monocytes",
"Binding PTH receptors directly on osteoclasts, releasing cathepsin K",
"Stimulating osteocyte apoptosis through osteoprotegerin (OPG) upregulation",
"Binding PTH receptors on osteoblasts, increasing RANKL expression"
],
"a": 3,
"eh": "<p>PTH receptors are located on osteoblasts; activation induces osteoblasts to express RANKL (and decrease OPG), which binds RANK on osteoclast precursors to stimulate osteoclastogenesis.</p><p class=\"nbhint\"><b>Hint:</b> Remember which bone cell actually expresses the cell-surface PTH receptor.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "Histological sectioning of compact cortical bone reveals structural units called osteons (Haversian systems). Which anatomical channels run perpendicular to the longitudinal Haversian canals to connect adjacent central canals with each other and with the periosteum?",
"html": true,
"chtml": true,
"c": [
"Sharpey fibers",
"Volkmann canals",
"Canaliculi",
"Howship lacunae"
],
"a": 1,
"eh": "<p>Volkmann canals run perpendicularly to Haversian canals, carrying blood vessels and nerves between adjacent osteons, the periosteum, and the endosteum.</p><p class=\"nbhint\"><b>Hint:</b> Identify the transverse neurovascular channels that cross perpendicular to osteon long axes.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "An infant presents with disproportionate dwarfism, broad forehead, and short proximal limbs. Genetic testing confirms achondroplasia caused by an activating mutation in FGFR3. Which microscopic zone of the epiphyseal growth plate is primarily suppressed by this signaling defect?",
"html": true,
"chtml": true,
"c": [
"Reserve (resting) zone",
"Zone of hypertrophy",
"Zone of ossification",
"Zone of proliferation"
],
"a": 3,
"eh": "<p>FGFR3 gain-of-function mutations constitutively inhibit chondrocyte proliferation within the zone of proliferation (stacked coin appearance), severely retarding endochondral ossification.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the growth plate zone where chondrocytes actively divide in columns.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A 65-year-old male presents with deep bone pain, sensorineural hearing loss, and an increased hat size. Serum bone profile reveals an isolated marked elevation of alkaline phosphatase (ALP), with normal calcium, phosphate, and PTH. Bone histology demonstrates a mosaic pattern of lamellar bone with prominent woven bone lines. What initial cellular dysfunction triggers this pathology?",
"html": true,
"chtml": true,
"c": [
"Failure of osteoclasts to produce carbonic anhydrase II",
"Failure of osteoblasts to synthesize type I collagen",
"Uncontrolled initial osteoclast overactivity followed by disorganized osteoblast bone formation",
"Vitamin D deficiency leading to impaired mineralization of osteoid"
],
"a": 2,
"eh": "<p>Paget disease of bone begins with an osteolytic phase of rampant, localized osteoclastic resorption, followed by a hectic osteoblastic phase producing disorganized mosaic woven bone.</p><p class=\"nbhint\"><b>Hint:</b> Recall the two-phase bone remodeling sequence (resorption then hectic deposition) underlying Paget disease.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A 22-year-old woman with hypermobile joints and fragile skin suffers a life-threatening spontaneous rupture of her sigmoid colon. A genetic diagnosis of vascular Ehlers-Danlos syndrome is established. What major structural constituent of blood vessel walls and connective tissue is mutated in this patient?",
"html": true,
"chtml": true,
"c": [
"Type III collagen (reticulin)",
"Type II collagen",
"Type I collagen",
"Type IV collagen"
],
"a": 0,
"eh": "<p>Vascular Ehlers-Danlos syndrome is caused by mutations in COL3A1, encoding type III collagen (reticulin), which provides structural support to blood vessels, gravid uterus, and hollow viscera.</p><p class=\"nbhint\"><b>Hint:</b> Associate the vascular variant of Ehlers-Danlos syndrome with the specific collagen type forming reticular fibers.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A 17-year-old male with tall stature, pectus excavatum, arachnodactyly, and upward lens subluxation is evaluated for an asymptomatic early diastolic murmur. Echocardiography demonstrates aortic root dilation. Defective synthesis of which structural scaffold protein underlies this condition?",
"html": true,
"chtml": true,
"c": [
"Desmin",
"Dystrophin",
"Alpha-1 antitrypsin",
"Fibrillin-1"
],
"a": 3,
"eh": "<p>Marfan syndrome is caused by autosomal dominant mutations in FBN1, encoding fibrillin-1, which forms the glycoprotein microfibrillar scaffold required for elastin deposition.</p><p class=\"nbhint\"><b>Hint:</b> Identify the microfibrillar scaffold protein mutated in Marfan syndrome.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "Examination of a histological section from glabrous skin (palms/soles) reveals five distinct epidermal strata. Which clear, translucent epidermal layer is present exclusively in thick skin, situated directly between the stratum granulosum and stratum corneum?",
"html": true,
"chtml": true,
"c": [
"Stratum spinosum",
"Stratum basale",
"Stratum papillare",
"Stratum lucidum"
],
"a": 3,
"eh": "<p>Stratum lucidum is a thin, clear translucent layer of flattened dead keratinocytes found only in thick skin (palms and soles), residing deep to the stratum corneum.</p><p class=\"nbhint\"><b>Hint:</b> Recall the mnemonic for skin layers and identify the single layer restricted to thick skin.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A skin biopsy demonstrates dendritic antigen-presenting cells residing within the stratum spinosum. Electron microscopy reveals intracytoplasmic, rod- or tennis-racket-shaped structures called Birbeck granules. These cells originate from which tissue?",
"html": true,
"chtml": true,
"c": [
"Neural crest",
"Local superficial ectoderm",
"Bone marrow",
"Mesodermal pericytes"
],
"a": 2,
"eh": "<p>Langerhans cells are specialized epidermal antigen-presenting dendritic cells derived from bone marrow monocyte precursors, expressing CD1a and S-100.</p><p class=\"nbhint\"><b>Hint:</b> Identify the embryonic lineage of Langerhans cells containing tennis-racket Birbeck granules.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A neurologist evaluates a patient's touch sensation using a 128 Hz tuning fork placed over the distal phalanx. The patient senses low-frequency vibration and light touch via encapsulated receptors located within the dermal papillae of glabrous skin. Which receptor transduces this signal?",
"html": true,
"chtml": true,
"c": [
"Pacinian corpuscle",
"Merkel disc",
"Ruffini corpuscle",
"Meissner corpuscle"
],
"a": 3,
"eh": "<p>Meissner corpuscles are rapidly adapting encapsulated mechanoreceptors located in the papillary dermis of hairless (glabrous) skin, sensing light touch and low-frequency vibration.</p><p class=\"nbhint\"><b>Hint:</b> Distinguish between light touch receptors in dermal papillae and deep high-frequency vibration receptors.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A patient suffering from severe inflammatory acne is treated by a dermatologist. The acne involves sebaceous glands whose secretion mechanism relies on complete rupture and lysis of the secretory cell. What is this mode of exocrine gland secretion?",
"html": true,
"chtml": true,
"c": [
"Merocrine secretion",
"Endocrine secretion",
"Holocrine secretion",
"Apocrine secretion"
],
"a": 2,
"eh": "<p>Holocrine secretion involves total cell lysis and rupture to release secretory products (sebum) along with cellular debris, characteristic of sebaceous glands.</p><p class=\"nbhint\"><b>Hint:</b> Choose the term describing whole-cell destruction during exocrine release.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "Mechanosensory osteocytes embedded within lacunae monitor mechanical strain on bone tissue. They communicate with neighboring osteocytes and surface osteoblasts via cellular processes that traverse canaliculi. Which intercellular junction facilitates direct metabolic and electrical coupling between these processes?",
"html": true,
"chtml": true,
"c": [
"Adherens junctions",
"Gap junctions",
"Tight junctions",
"Hemidesmosomes"
],
"a": 1,
"eh": "<p>Osteocyte processes travel inside canaliculi and form gap junctions (composed of connexons) at their tips to allow direct intercellular transport of ions and nutrients.</p><p class=\"nbhint\"><b>Hint:</b> Identify the junction made of connexins that connects osteocytes in canaliculi.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A muscle biopsy specimen shows branching fibers with central nuclei, intercalated discs, and structural dyads. At which specific anatomical landmark within the sarcomere are these dyads situated?",
"html": true,
"chtml": true,
"c": [
"M-line",
"Z-line",
"A-I junction",
"H-zone"
],
"a": 1,
"eh": "<p>In cardiac muscle, dyads consist of a single T-tubule paired with one terminal cisterna of sarcoplasmic reticulum, located specifically at the Z-line.</p><p class=\"nbhint\"><b>Hint:</b> Differentiate the sarcomeric location of cardiac dyads from skeletal triads.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A 10-year-old boy presents with hematuria, progressive renal impairment, and high-frequency sensorineural hearing loss. His maternal uncle required a renal transplant at age 25. Biopsy demonstrates irregular thinning and basket-weave splitting of the glomerular basement membrane. Which collagen type is structurally abnormal in this patient?",
"html": true,
"chtml": true,
"c": [
"Type III collagen",
"Type IV collagen",
"Type II collagen",
"Type I collagen"
],
"a": 1,
"eh": "<p>Alport syndrome is an X-linked defect in type IV collagen (specifically α3, α4, or α5 chains), impairing basement membrane formation in the kidney, ear, and eye.</p><p class=\"nbhint\"><b>Hint:</b> Recall the collagen type that builds the basal lamina of basement membranes.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A 34-year-old male presents with well-demarcated erythematous plaques covered by silvery scales on his extensor surfaces. Biopsy of a plaque demonstrates acanthosis, parakeratosis, and focal neutrophilic accumulations within the stratum corneum. What are these characteristic neutrophilic aggregates termed?",
"html": true,
"chtml": true,
"c": [
"Munro microabscesses",
"Isogenous groups",
"Birbeck granules",
"Howship lacunae"
],
"a": 0,
"eh": "<p>Munro microabscesses are diagnostic collections of neutrophils within the hyperkeratotic stratum corneum seen in psoriasis.</p><p class=\"nbhint\"><b>Hint:</b> Identify the microscopic collection of inflammatory white blood cells in the outer epidermal stratum in psoriasis.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "A toddler presenting with bowing of the legs, delayed dentition, and a rachitic rosary is diagnosed with severe nutritional rickets due to vitamin D deficiency. Pathologically, failure of osteoid matrix mineralization leads to accumulation of uncalcified matrix in the epiphyseal plate. In which zone of the growth plate are these histological alterations most pronounced?",
"html": true,
"chtml": true,
"c": [
"Reserve zone",
"Zone of calcification",
"Zone of hypertrophy",
"Zone of proliferation"
],
"a": 2,
"eh": "<p>In vitamin D deficiency (rickets), chondrocytes in the zone of hypertrophy swell normally but fail to calcify their surrounding matrix, causing structural distortion and expansion of this zone.</p><p class=\"nbhint\"><b>Hint:</b> Recall the epiphyseal zone where swollen chondrocytes accumulate due to lack of calcium mineralization.</p>"
},
{
"t": "MSK Histology · NBME Quiz 1",
"s": "Histological examination of a tissue sample from the anterior trachea reveals cells situated inside lacunae surrounded by a smooth matrix composed predominantly of type II collagen and aggrecan, enclosed by a distinct perichondrium. During development, what mechanism enables inner chondrocytes within this tissue model to expand the tissue from inside?",
"html": true,
"chtml": true,
"c": [
"Endochondral remodeling",
"Intramembranous ossification",
"Appositional growth",
"Interstitial growth"
],
"a": 3,
"eh": "<p>Interstitial growth occurs from within the cartilage as chondrocytes undergo mitosis and deposit new matrix from inner lacunae (e.g., at epiphyseal growth plates).</p><p class=\"nbhint\"><b>Hint:</b> Contrast cartilage growth arising from internal chondrocyte division versus growth from outer perichondrium surface accretion.</p>"
}
]
},
{
"course": "msk",
"subject": "Physiology",
"name": "MSK Physiology · NBME Quiz 1",
"prefix": "nmp1",
"note": "NotebookLM quiz built from the MSK Physiology study guide",
"qs": [
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A 62-year-old man with a 30-pack-year smoking history presents with progressive proximal lower extremity weakness and dry mouth. Physical examination reveals diminished deep tendon reflexes. However, when the patient performs repeated brief isometric muscle contractions, his muscle strength significantly improves, and tendon reflexes temporarily return. Which of the following mechanisms best explains the primary pathophysiology of this patient's condition?",
"html": true,
"chtml": true,
"c": [
"Autoantibodies directed against presynaptic voltage-gated Ca²⁺ channels",
"Irreversible inhibition of synaptic acetylcholinesterase at motor end plates",
"Cleavage of presynaptic SNARE complex proteins by bacterial endopeptidases",
"Autoantibodies directed against postsynaptic nicotinic acetylcholine receptors"
],
"a": 0,
"eh": "<p>Autoantibodies targeting P/Q-type presynaptic calcium channels impair calcium influx and ACh exocytosis, but repeated stimulation allows calcium buildup that transiently restores neurotransmitter release.</p><p class=\"nbhint\"><b>Hint:</b> Consider how repetitive stimulation affects presynaptic calcium accumulation and neurotransmitter release in presynaptic voltage disorders.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A 7-month-old infant is brought to the emergency department due to a 2-day history of constipation, weak crying, and poor feeding. Physical examination reveals diffuse hypotonia, ptosis, and a sluggish pupillary light reflex. Further history reveals that the parents recently fed the infant raw honey. Which of the following cellular events is directly blocked by the toxin responsible for this presentation?",
"html": true,
"chtml": true,
"c": [
"Opening of ligand-gated cation channels on junctional folds",
"Voltage-gated Na⁺ channel activation along the muscle sarcolemma",
"Choline reuptake into the presynaptic motor terminal",
"SNARE-mediated exocytosis of acetylcholine vesicles"
],
"a": 3,
"eh": "<p>Botulinum toxin cleaves SNARE proteins (such as synaptobrevin, syntaxin, and SNAP-25), preventing acetylcholine vesicle release into the synaptic cleft.</p><p class=\"nbhint\"><b>Hint:</b> Think about the structural proteins required for synaptic vesicle fusion with the presynaptic terminal membrane.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A 24-year-old man undergoes emergency surgery. Minutes after induction of anesthesia with succinylcholine and isoflurane, he develops generalized muscle rigidity, hypercarbia (ET<sub>CO₂</sub> &gt; 65 mmHg), sinus tachycardia, and a rapid rise in body temperature to 40.5°C (104.9°F). Laboratory testing demonstrates severe hyperkalemia and elevated serum creatine kinase. Which of the following pharmacologic interventions is most appropriate, and what is its target?",
"html": true,
"chtml": true,
"c": [
"Atropine; competitively antagonizes muscarinic acetylcholine receptors",
"Pyridostigmine; inhibits acetylcholinesterase in the synaptic cleft",
"Dantrolene; blocks RyR1 channels on the sarcoplasmic reticulum",
"Sugammadex; chelates non-depolarizing neuromuscular blockers in plasma"
],
"a": 2,
"eh": "<p>Malignant hyperthermia is caused by an autosomal dominant RyR1 mutation leading to unchecked Ca2+ release, which dantrolene directly inhibits to restore intracellular calcium control.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the drug that directly blocks uncontrolled calcium release from the sarcoplasmic reticulum.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "An experimental physiology preparation isolates skeletal muscle fibers and completely depletes intracellular ATP stores while keeping intracellular Ca²⁺ concentration elevated. At which specific stage of the cross-bridge cycle will the actin and myosin filaments remain fixed?",
"html": true,
"chtml": true,
"c": [
"Inorganic phosphate is prevented from releasing from the myosin head",
"Tropomyosin permanently covers the myosin-binding sites on actin",
"Myosin head remains tightly attached to the actin filament (rigor state)",
"Myosin head remains detached and cocked in a high-energy conformation"
],
"a": 2,
"eh": "<p>ATP binding to the myosin head is required for myosin to detach from actin; in its absence, cross-bridges remain locked in the rigor state.</p><p class=\"nbhint\"><b>Hint:</b> Recall which step in the cross-bridge cycle requires fresh ATP binding to promote filament dissociation.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A trauma patient receives succinylcholine during rapid sequence intubation. Transient muscle fasciculations are noted, followed shortly by sustained flaccid paralysis. What electrophysiological mechanism explains the persistent loss of muscle responsiveness during Phase 1 block with this drug?",
"html": true,
"chtml": true,
"c": [
"Cleavage of synaptobrevin preventing acetylcholine release from motor axons",
"Persistent end-plate depolarization leading to inactivation of sarcolemmal voltage-gated Na⁺ channels",
"Competitive blockade of nicotinic receptors preventing initial end-plate potential generation",
"Direct inhibition of ryanodine receptor channels on the sarcoplasmic reticulum"
],
"a": 1,
"eh": "<p>Succinylcholine acts as a non-metabolized nicotinic agonist that holds the end plate depolarized, keeping nearby sodium channels in an inactivated state so action potentials cannot propagate.</p><p class=\"nbhint\"><b>Hint:</b> Identify how continuous end-plate potential elevation alters voltage-gated sodium channel state along the sarcolemma.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A 48-year-old agricultural worker is brought to the emergency department with diaphoresis, confusion, pinpoint pupils, excessive salivation, wheezing, and muscle twitching. He is diagnosed with organophosphate toxicity. Along with atropine, pralidoxime is administered. Which of the following best describes the specific therapeutic mechanism of pralidoxime?",
"html": true,
"chtml": true,
"c": [
"Reactivates acetylcholinesterase by cleaving the organophosphate inhibitor from its active site",
"Competitively blocks postsynaptic nicotinic receptors to stop muscle fasciculations",
"Blocks central and peripheral muscarinic acetylcholine receptors",
"Inhibits presynaptic calcium influx to halt further acetylcholine secretion"
],
"a": 0,
"eh": "<p>Pralidoxime regenerates active acetylcholinesterase at both nicotinic and muscarinic synapses if given before enzyme aging occurs.</p><p class=\"nbhint\"><b>Hint:</b> Distinguish between symptom management at muscarinic receptors and restoring the functional enzyme at the synapse.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A 32-year-old woman presents with ptosis and diplopia that worsen as the day progresses. Computed tomography of the chest reveals a mass in the anterior mediastinum. Repetitive nerve stimulation testing shows a progressive decremental compound muscle action potential response. Which target is directly bound by the autoantibodies responsible for this disease?",
"html": true,
"chtml": true,
"c": [
"Sarcoplasmic reticulum SERCA pumps",
"Presynaptic Na⁺/Choline reuptake transporters",
"Presynaptic P/Q-type voltage-gated Ca²⁺ channels",
"Postsynaptic nicotinic acetylcholine receptors (N<sub>M</sub>) at junctional folds"
],
"a": 3,
"eh": "<p>Myasthenia gravis involves autoantibodies against postsynaptic nicotinic ACh receptors, leading to receptor degradation, impaired end-plate potential generation, and fatigable weakness often associated with thymoma.</p><p class=\"nbhint\"><b>Hint:</b> Identify the postsynaptic membrane structure affected in myasthenia gravis.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "In an experimental study, a motor nerve-skeletal muscle preparation is bathed in a solution containing hemicholinium. After repeated nerve stimulation, the muscle eventually fails to generate an end-plate potential despite continuous presynaptic action potentials. Which step in acetylcholine turnover is impaired by this agent?",
"html": true,
"chtml": true,
"c": [
"Calcium-dependent docking of synaptic vesicles with SNAP-25",
"Opening of voltage-gated Ca²⁺ channels at the presynaptic terminal",
"Cleavage of synaptic acetylcholine into acetate and choline",
"Presynaptic reuptake of choline required for acetylcholine synthesis"
],
"a": 3,
"eh": "<p>Hemicholinium blocks the high-affinity choline transporter, preventing choline recycling into the axon terminal and depleting ACh stores during repeated stimulation.</p><p class=\"nbhint\"><b>Hint:</b> Consider the presynaptic reuptake mechanism required for recycling acetylcholine's breakdown products.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A patient undergoing abdominal surgery receives rocuronium for muscle relaxation. At the conclusion of the procedure, neostigmine is administered to reverse the neuromuscular blockade. Why is atropine co-administered alongside neostigmine in this setting?",
"html": true,
"chtml": true,
"c": [
"To competitively displace rocuronium from nicotinic end-plate receptors",
"To accelerate the direct degradation of rocuronium in systemic circulation",
"To prevent malignant hyperthermia by inhibiting sarcoplasmic Ca²⁺ release",
"To prevent muscarinic side effects such as bradycardia and bronchospasm caused by elevated acetylcholine"
],
"a": 3,
"eh": "<p>Neostigmine increases ACh levels globally, stimulating both nicotinic receptors (desired for motor recovery) and muscarinic receptors; atropine selectively blocks muscarinic overstimulation.</p><p class=\"nbhint\"><b>Hint:</b> Consider which receptor type mediates unwanted parasympathetic side effects when acetylcholinesterase is inhibited systemically.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "Researchers compare contractile performance between isolated skeletal muscle fibers and isolated cardiac myocytes placed in a calcium-free extracellular physiological solution. Upon electrical depolarization, the skeletal muscle fiber contracts normally, while the cardiac myocyte fails to contract. Which molecular difference explains this finding?",
"html": true,
"chtml": true,
"c": [
"Skeletal muscle relies exclusively on IP₃-mediated sarcoplasmic reticulum Ca²⁺ release during action potentials",
"Skeletal muscle DHPR acts as a voltage sensor mechanically coupled to RyR1, whereas cardiac muscle relies on extracellular Ca²⁺ entry through DHPR to trigger RyR2",
"Skeletal muscle troponin C binds intracellular Mg²⁺ in place of Ca²⁺ under calcium-free conditions",
"Cardiac myocytes lack intracellular Ca²⁺ stores and rely solely on transmembrane flux for contraction"
],
"a": 1,
"eh": "<p>Skeletal muscle coupling is direct mechanical activation of RyR1 by DHPR, requiring no extracellular Ca2+ influx, whereas cardiac muscle requires Ca2+-induced Ca2+ release via extracellular Ca2+ entry.</p><p class=\"nbhint\"><b>Hint:</b> Think about whether the L-type calcium channel acts as a mechanical trigger or a calcium channel in skeletal muscle excitation-contraction coupling.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A biopsy of the soleus muscle from an elite marathon runner shows a high proportion of Type I (slow oxidative) muscle fibers. Compared to Type IIx (fast glycolytic) fibers, which biochemical and physiological profile is characteristic of these Type I fibers?",
"html": true,
"chtml": true,
"c": [
"High glycogen stores, fast myosin ATPase, sparse capillary supply, and large motor unit size",
"Low myoglobin content, few mitochondria, fast myosin ATPase, and high fatigue resistance",
"High myoglobin content, abundant mitochondria, slow myosin ATPase, and high fatigue resistance",
"Low oxidative enzyme activity, rapid sarcoplasmic Ca²⁺ reuptake, and large fiber diameter"
],
"a": 2,
"eh": "<p>Type I fibers ('slow red ox') rely on oxidative phosphorylation, containing abundant mitochondria and myoglobin, and utilize a slow myosin ATPase to maintain sustained fatigue-resistant contraction.</p><p class=\"nbhint\"><b>Hint:</b> Connect myoglobin content, mitochondrial density, and myosin ATPase speed to fatigue resistance.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "During a gradually increasing voluntary isometric contraction of the quadriceps muscle, motor units are recruited in a precise, orderly sequence. According to Henneman's size principle, which motor units are recruited first?",
"html": true,
"chtml": true,
"c": [
"Motor units are recruited synchronously regardless of size based purely on stimulation frequency",
"Intermediate motor units innervating Type IIa fibers exclusively",
"Large motor units innervating Type IIx fast-glycolytic fibers",
"Small motor units innervating Type I slow-twitch fibers"
],
"a": 3,
"eh": "<p>The size principle dictates that small α-motor neurons innervating small, fatigue-resistant Type I motor units are recruited first, with larger Type II units added as force demands increase.</p><p class=\"nbhint\"><b>Hint:</b> Recall which motor unit size and fiber type are optimized for low force, high endurance baseline activity.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "Smooth muscle contraction requires intracellular calcium influx and subsequent enzymatic phosphorylation of the myosin light chain. Which intracellular messenger complex directly activates Myosin Light-Chain Kinase (MLCK) to initiate cross-bridge cycling in smooth muscle?",
"html": true,
"chtml": true,
"c": [
"Cyclic AMP-dependent Protein Kinase A (PKA)",
"Ca²⁺-calmodulin complex",
"Ca²⁺-troponin C complex",
"Diacylglycerol (DAG)-activated Protein Kinase C (PKC)"
],
"a": 1,
"eh": "<p>In smooth muscle, elevated cytosolic Ca2+ binds calmodulin, forming a complex that activates MLCK to phosphorylate the myosin light chain and permit actin interaction.</p><p class=\"nbhint\"><b>Hint:</b> Recall the thick-filament calcium sensor that replaces troponin C in non-striated muscle.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A patient with stable angina takes sublingual nitroglycerin during an acute chest pain episode. Nitroglycerin releases nitric oxide (NO), triggering vascular smooth muscle relaxation and venodilation. Which downstream enzymatic pathway directly mediates this relaxation?",
"html": true,
"chtml": true,
"c": [
"NO → Rho kinase activation → inhibition of Myosin Light-Chain Phosphatase (MLCP)",
"NO → ↑ IP₃ → stimulation of SERCA pumps → Troponin dephosphorylation",
"NO → ↑ cAMP → PKA activation → activation of Myosin Light-Chain Kinase (MLCK)",
"NO → ↑ cGMP → PKG activation → activation of Myosin Light-Chain Phosphatase (MLCP)"
],
"a": 3,
"eh": "<p>Nitric oxide stimulates soluble guanylyl cyclase to increase cGMP, activating PKG which stimulates MLCP to dephosphorylate myosin and relax smooth muscle.</p><p class=\"nbhint\"><b>Hint:</b> Follow the cascade from NO to cyclic nucleotides and the phosphatase that removes phosphate from myosin.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "Arterial smooth muscle is capable of maintaining tonic contraction and vascular tone for long periods with minimal energy consumption and low rates of ATP hydrolysis. What physiological phenomenon accounts for this sustained force generation?",
"html": true,
"chtml": true,
"c": [
"Persistent mechanical coupling between membrane DHPR and RyR1",
"Latch state, where dephosphorylated myosin remains attached to actin",
"Sustained high-frequency summation leading to fused tetanus",
"Continuous cross-bridge cycling driven by high MLCK activity"
],
"a": 1,
"eh": "<p>The latch state occurs when myosin is dephosphorylated while attached to actin, slowing detachment rates and maintaining tension with very low ATP consumption.</p><p class=\"nbhint\"><b>Hint:</b> Consider the state in which dephosphorylated myosin remains attached to actin filaments.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A researcher isolates smooth muscle tissue from the iris of the eye. Tissue analysis shows that each muscle fiber is innervated independently by individual nerve terminals, and there are virtually no gap junctions present between adjacent cells. How is this tissue categorized, and what is a characteristic feature?",
"html": true,
"chtml": true,
"c": [
"Multi-unit smooth muscle; allows fine, independent electrical control of individual fibers",
"Single-unit smooth muscle; contracts as an electrical syncytium via gap junctions",
"Striated unit smooth muscle; relies on sarcomeric actin-myosin overlap for fine control",
"Visceral smooth muscle; displays spontaneous pacemaker slow waves from Interstitial Cells of Cajal"
],
"a": 0,
"eh": "<p>Multi-unit smooth muscle (found in the iris, ciliary body, piloerector muscles, and vas deferens) lacks gap junctions and features individual fiber innervation for precise, fine control.</p><p class=\"nbhint\"><b>Hint:</b> Distinguish between syncytial visceral smooth muscle and independently controlled smooth muscle units.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "An isolated skeletal muscle fiber is stretched beyond its optimal resting length to a sarcomere length of 3.6 μm prior to stimulation. When an action potential is triggered, the active force generated by the fiber is significantly decreased. What structural change explains this reduction in active tension?",
"html": true,
"chtml": true,
"c": [
"Collision of thin actin filaments at the center of the sarcomere, obstructing myosin movement",
"Inability of Ca²⁺ to bind troponin C due to conformational distortion of the I band",
"Reduced overlap between thick (myosin) and thin (actin) filaments, decreasing potential cross-bridge formation",
"Complete degradation of titin filaments causing centering loss of the A band"
],
"a": 2,
"eh": "<p>Active tension depends on cross-bridge overlap; stretching sarcomeres beyond optimal length (~2.0-2.2 µm) reduces actin-myosin overlap, diminishing force generation.</p><p class=\"nbhint\"><b>Hint:</b> Consider how hyper-stretching affects the physical interaction between myosin heads and actin binding sites.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A muscle mechanics experiment measures the force-velocity relationship of an isolated skeletal muscle. As the afterload applied to the muscle is increased up to the maximum load the muscle can lift (isometric load), what happens to the shortening velocity?",
"html": true,
"chtml": true,
"c": [
"Shortening velocity initially drops to zero but rebounds as elastic titin recruits extra force",
"Shortening velocity remains constant because cross-bridge cycling rate is fixed",
"Shortening velocity decreases, reaching zero at maximal isometric load",
"Shortening velocity increases linearly up to Vₘₐₓ at maximal load"
],
"a": 2,
"eh": "<p>According to the force-velocity curve, increasing load decreases shortening velocity; at maximal isometric load (Fₘₐₓ), the velocity of shortening is exactly zero.</p><p class=\"nbhint\"><b>Hint:</b> Recall the inverse relationship between afterload and shortening speed in muscle contraction.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A healthy 25-year-old woman performs a moderate-intensity continuous treadmill run. Which set of systemic hemodynamic adjustments is expected during this aerobic exercise?",
"html": true,
"chtml": true,
"c": [
"Decreased Cardiac Output, increased Diastolic Blood Pressure, increased Total Peripheral Resistance",
"Increased Cardiac Output, increased Systolic Blood Pressure, decreased Total Peripheral Resistance",
"Unchanged Cardiac Output, decreased Systolic Blood Pressure, increased Total Peripheral Resistance",
"Increased Cardiac Output, markedly increased Diastolic Blood Pressure, increased Total Peripheral Resistance"
],
"a": 1,
"eh": "<p>During exercise, CO increases (via HR and SV), SBP rises due to higher stroke volume, and TPR decreases because of local metabolic vasodilation (adenosine, K+, lactate, CO2) in working muscle.</p><p class=\"nbhint\"><b>Hint:</b> Think about how cardiac output changes alongside local metabolic vasodilation in skeletal muscle vascular beds.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "During strenuous exercise, active skeletal muscle produces local metabolic changes that alter hemoglobin's oxygen affinity, facilitating oxygen delivery to working tissues. Which local environment shifts the oxygen-hemoglobin dissociation curve to the right?",
"html": true,
"chtml": true,
"c": [
"Increased pH, decreased lactate, decreased temperature, and decreased P<sub>CO₂</sub>",
"Decreased temperature, decreased P<sub>CO₂</sub>, decreased H⁺ (increased pH), and decreased 2,3-BPG",
"Increased temperature, increased P<sub>CO₂</sub>, increased H⁺ (decreased pH), and increased 2,3-BPG",
"Decreased P<sub>CO₂</sub>, increased P<sub>O₂</sub>, and decreased red blood cell 2,3-BPG concentration"
],
"a": 2,
"eh": "<p>Increased temperature, P<sub>CO₂</sub>, acidity (H⁺), and 2,3-BPG shift the oxygen-hemoglobin curve rightward, lowering affinity and promoting O₂ release in active muscle.</p><p class=\"nbhint\"><b>Hint:</b> Remember the conditions that promote oxygen unloading in metabolically active tissues.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A physiological experiment demonstrates that a skeletal muscle consuming ATP while lifting a heavy load over a distance liberates more total energy than the same muscle contracting loaded modernly under pure isometric conditions (doing no external work). Which concept describes this principle?",
"html": true,
"chtml": true,
"c": [
"Fenn effect",
"Frank-Starling law",
"Treppe effect",
"Size principle"
],
"a": 0,
"eh": "<p>The Fenn effect establishes that a muscle performing more external work consumes a proportionally greater amount of ATP and liberates more total energy.</p><p class=\"nbhint\"><b>Hint:</b> Recall the named physiological effect stating that energy liberated by muscle is proportional to total work performed.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A 30-year-old military recruit collapses after an intense physical training session in high heat. He reports severe muscle pain and passes dark, tea-colored urine. A dipstick urinalysis tests positive for blood, but microscopic examination reveals zero red blood cells per high-power field. Which laboratory finding and acute risk are most likely present?",
"html": true,
"chtml": true,
"c": [
"Elevated serum creatine kinase (CK) and high risk of acute kidney injury",
"Marked hypokalemia and risk of cardiac array due to intracellular potassium sequestration",
"Elevated serum troponin I and risk of transmural acute myocardial infarction",
"Elevated serum direct bilirubin and high risk of acute liver failure"
],
"a": 0,
"eh": "<p>Rhabdomyolysis causes myoglobin breakdown release, leading to a urine dipstick positive for heme without intact RBCs, elevated CK, and potential acute kidney injury secondary to myoglobin toxicity.</p><p class=\"nbhint\"><b>Hint:</b> Connect myoglobinuria with serum muscle enzyme levels and renal tubule injury.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "Following a maximal 100-meter sprint, an athlete breathes heavily for several minutes despite sitting at complete rest. What physiological process directly accounts for this elevated post-exercise oxygen consumption (EPOC / oxygen debt)?",
"html": true,
"chtml": true,
"c": [
"Suppression of mitochondrial oxidative phosphorylation to prevent thermal injury",
"Irreversible oxidation of myoglobin to clear excess sarcoplasmic iron",
"Restoration of phosphocreatine and ATP stores and hepatic conversion of lactate to glucose via the Cori cycle",
"Conversion of glycogen into pyruvate through aerobic glycolysis in resting muscle"
],
"a": 2,
"eh": "<p>Oxygen debt (EPOC) reflects extra oxygen consumed post-exercise to replenish phosphocreatine and ATP, re-oxygenate myoglobin, and clear accumulated lactate via hepatic gluconeogenesis.</p><p class=\"nbhint\"><b>Hint:</b> Think about metabolic restoration requirements, including energy store replenishment and lactate processing.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "A patient receives an intravenous infusion of an α₁-adrenergic agonist. This leads to profound constriction of vascular smooth muscle without causing a measurable change in resting cell membrane potential. Which second messenger cascade drives this pharmacomechanical coupling?",
"html": true,
"chtml": true,
"c": [
"Gₛ → Adenylyl cyclase → cAMP → PKA → L-type  Ca²⁺  channel opening",
"Gᵢ → Inhibition of cGMP → direct activation of  MLCP",
"G<sub>q</sub> → Phospholipase C (PLC) → IP₃ → SR  Ca²⁺  release",
"Direct activation of sarcolemmal L-type Ca²⁺ channels via mechanical stretch"
],
"a": 2,
"eh": "<p>Pharmacomechanical coupling occurs without membrane depolarization when α₁ receptors activate G<sub>q</sub> and PLC, generating IP₃ to release Ca²⁺ from the sarcoplasmic reticulum.</p><p class=\"nbhint\"><b>Hint:</b> Follow the G<sub>q</sub> protein pathway to sarcoplasmic reticulum calcium release.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "An inhaled β₂-adrenergic agonist such as albuterol is administered to a patient experiencing an asthma exacerbation. The drug binds β₂ receptors on bronchial smooth muscle, causing rapid bronchodilation. What intracellular mechanism mediates this relaxation?",
"html": true,
"chtml": true,
"c": [
"↑ cGMP → PKG  activation → direct inhibition of MLCP",
"↑ cAMP → PKA  activation → phosphorylation and inhibition of MLCK",
"↓ cAMP → inhibition of SERCA pumps → depletion of sarcoplasmic  Ca²⁺",
"G<sub>q</sub>  activation → inhibition of IP₃  receptors on the sarcoplasmic reticulum"
],
"a": 1,
"eh": "<p>β₂ receptor stimulation increases cAMP and activates PKA, which phosphorylates and inhibits MLCK, reducing myosin phosphorylation and relaxing smooth muscle.</p><p class=\"nbhint\"><b>Hint:</b> Trace how elevated cAMP and PKA affect the activity of Myosin Light-Chain Kinase.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "An electron micrograph of a skeletal muscle sarcomere is recorded during concentric isotonic contraction. Which of the following describes the behavior of the A band, I band, and H zone during sarcomere shortening?",
"html": true,
"chtml": true,
"c": [
"A band and I band shorten; H zone remains constant",
"A band lengthens; I band remains constant; H zone disappears completely",
"A band remains constant; I band and H zone shorten",
"A band, I band, and H zone all shorten proportionally"
],
"a": 2,
"eh": "<p>According to the sliding filament theory, the A band (myosin length) remains constant during contraction, whereas the I band (actin only) and H zone (myosin only) shorten as filaments slide.</p><p class=\"nbhint\"><b>Hint:</b> Identify which band represents the full length of the thick filament versus regions containing only thin filaments or non-overlapping thick filaments.</p>"
},
{
"t": "MSK Physiology · NBME Quiz 1",
"s": "During the skeletal muscle cross-bridge cycle, the myosin head undergoes a conformational change that pulls the actin filament toward the center of the sarcomere (the power stroke). Which specific chemical event directly triggers this power stroke step?",
"html": true,
"chtml": true,
"c": [
"Binding of a new ATP molecule to the myosin head",
"Hydrolysis of ATP into ADP and Pᵢ",
"Release of inorganic phosphate (Pᵢ) from the myosin head",
"Binding of Ca²⁺ to tropomyosin"
],
"a": 2,
"eh": "<p>Once the cocked myosin head binds actin, the release of inorganic phosphate (Pᵢ) triggers the power stroke, followed subsequently by ADP release.</p><p class=\"nbhint\"><b>Hint:</b> Consider which product of ATP hydrolysis must be released from the myosin head to cause its conformational rotation.</p>"
}
]
},
{
"course": "msk",
"subject": "Biochemistry",
"name": "MSK Biochemistry · NBME Quiz 1",
"prefix": "nmb1",
"note": "NotebookLM quiz built from the MSK Biochemistry study guide",
"qs": [
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A 4-month-old infant presents with severe hypoglycemia, lactic acidosis, hyperuricemia, and hepatomegaly. Physical examination reveals a doll-like facial appearance. Administration of intramuscular glucagon fails to increase plasma glucose concentrations. Which of the following enzyme deficiencies is the primary cause of this patient's clinical presentation?",
"html": true,
"chtml": true,
"c": [
"Glucose-6-phosphatase",
"Debranching enzyme (α-1,6-glucosidase)",
"Lysosomal acid α-1,4-glucosidase",
"Muscle glycogen phosphorylase"
],
"a": 0,
"eh": "<p>Glucose-6-phosphatase converts glucose-6-phosphate to free glucose in the final step of both glycogenolysis and gluconeogenesis; its deficiency (Von Gierke disease) prevents liver glucose release, causing severe fasting hypoglycemia, lactic acidosis, hyperuricemia, and hepatomegaly.</p><p class=\"nbhint\"><b>Hint:</b> Consider which enzyme acts as the common final pathway for both liver glycogenolysis and gluconeogenesis to release free glucose into the bloodstream.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "An 8-month-old infant is brought to the clinic due to profound hypotonia, macroglossia, and progressive dyspnea. Echocardiography demonstrates marked left ventricular hypertrophic cardiomyopathy. Laboratory analysis shows normal serum glucose and lactate levels. A muscle biopsy reveals intact cytoplasmic glycogen structure but significant accumulation of glycogen within membrane-bound lysosomes. Which enzyme is defective in this infant?",
"html": true,
"chtml": true,
"c": [
"Lysosomal acid α-1,4-glucosidase",
"Branching enzyme",
"Glucose-6-phosphate dehydrogenase",
"Liver glycogen phosphorylase"
],
"a": 0,
"eh": "<p>Pompe disease (Type II GSD) is caused by deficient lysosomal acid maltase, leading to lysosomal glycogen accumulation that damages cardiac and skeletal muscle ('Pompe trashes the Pump') while maintaining normal blood glucose.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the organelle in which glycogen is pathologically accumulated without disrupting normal cytosolic glucose homeostasis.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A 21-year-old military recruit experiences severe muscle cramping and reddish-brown urine following a 5-mile run. He notes that if he rests briefly when cramps begin, he can resume running with less discomfort ('second wind' phenomenon). An ischemic forearm exercise test reveals a normal rise in venous ammonia but no increase in venous lactate. Which enzyme is deficient in this individual?",
"html": true,
"chtml": true,
"c": [
"Fructokinase",
"Myophosphorylase",
"Phosphofructokinase-1",
"Pyruvate kinase"
],
"a": 1,
"eh": "<p>Muscle glycogen phosphorylase (myophosphorylase) deficiency (McArdle disease) impairs glycogen breakdown in muscle during anaerobic exertion, preventing lactate generation while preserving ammonia production.</p><p class=\"nbhint\"><b>Hint:</b> Identify the tissue-specific enzyme required to liberate glucose-1-phosphate from glycogen to fuel anaerobic exertion in skeletal muscle.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A 2-year-old child presents with hepatomegaly and mild fasting hypoglycemia. Serum lactate and uric acid concentrations are within normal limits. Liver biopsy demonstrates hepatocyte accumulation of abnormal glycogen molecules characterized by extremely short outer chains (limit dextrins). Which metabolic pathway enzyme is dysfunctional?",
"html": true,
"chtml": true,
"c": [
"Branching enzyme (α-1,4 to α-1,6 transglucosidase)",
"Glycogen synthase",
"Glucose-6-phosphatase",
"Debranching enzyme (α-1,6-glucosidase)"
],
"a": 3,
"eh": "<p>Cori disease (Type III GSD) is caused by a deficiency in debranching enzyme, leaving branched glycogen with short outer chains (limit dextrins) intact; gluconeogenesis remains intact, so serum lactate is normal.</p><p class=\"nbhint\"><b>Hint:</b> Recall which enzyme is responsible for cleaving the α-1,6 glycosidic branches after 4-α-glucanotransferase translocates three glucose residues.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A 1-year-old child recently transitioned from breastfeeding to consuming fruit juices and purees. Shortly after eating, the infant develops episodes of severe vomiting, diaphoresis, confusion, and hypoglycemia. Laboratory evaluation reveals marked hypophosphatemia and liver dysfunction. Urinalysis is positive for reducing sugars but negative for glucose. What accumulated metabolite is directly responsible for inhibiting glycogenolysis and gluconeogenesis in this condition?",
"html": true,
"chtml": true,
"c": [
"Fructose-1-phosphate",
"Sorbitol",
"Fructose-6-phosphate",
"Galactose-1-phosphate"
],
"a": 0,
"eh": "<p>Deficiency of Aldolase B in Hereditary Fructose Intolerance causes accumulation of fructose-1-phosphate, which traps intracellular inorganic phosphate (Pᵢ), inhibiting glycogen phosphorylase and aldolase in gluconeogenesis.</p><p class=\"nbhint\"><b>Hint:</b> Think about the phosphorylated intermediate produced by fructokinase that cannot be converted to glyceraldehyde and DHAP when aldolase B is deficient.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A 2-week-old newborn who is formula-fed presents with failure to thrive, jaundice, hepatomegaly, and bilateral nuclear cataracts. Blood culture grows *Escherichia coli*. Urinalysis confirms the presence of reducing substances in urine. Which enzyme deficiency is responsible for this life-threatening presentation?",
"html": true,
"chtml": true,
"c": [
"Uridine diphosphate (UDP)-glucose 4-epimerase",
"Fructokinase",
"Galactose-1-phosphate uridyltransferase (GALT)",
"Galactokinase"
],
"a": 2,
"eh": "<p>Classic galactosemia is caused by GALT deficiency, leading to accumulation of toxic galactose-1-phosphate and galactitol; this presents with cataracts, hepatomegaly, liver failure, and a classic predisposition to *E. coli* sepsis.</p><p class=\"nbhint\"><b>Hint:</b> Differentiate between the enzyme deficiency that causes cataracts alone versus the one that additionally causes severe organ toxicity and bacterial sepsis.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A researcher studies glucose transporter dynamics in hepatic and pancreatic tissue. She identifies a membrane transporter that exhibits a high Kₘ (low affinity) for glucose, acts bidirectionally, and functions as a physiological glucose sensor in pancreatic β-cells. Which transporter is being evaluated?",
"html": true,
"chtml": true,
"c": [
"GLUT2",
"GLUT1",
"GLUT3",
"GLUT4"
],
"a": 0,
"eh": "<p>GLUT2 is a high-Kₘ, low-affinity bidirectional glucose transporter located in the liver, pancreatic β-cells, kidney, and basolateral membrane of the intestine, functioning as a glucose sensor.</p><p class=\"nbhint\"><b>Hint:</b> Look for the glucose transporter that operates efficiently only at high blood glucose levels to allow the liver and pancreas to respond proportionally to postprandial glucose spikes.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A patient with Type 1 Diabetes Mellitus forgets to administer insulin before eating a carbohydrate-rich meal. In skeletal muscle cells, glucose entry across the cell membrane remains minimal. Which physiological mechanism explains this impaired glucose entry?",
"html": true,
"chtml": true,
"c": [
"Sequestration of GLUT4 transporters inside intracellular vesicles",
"Phosphorylation and inactivation of GLUT1 by protein kinase A",
"Competitive inhibition of SGLT-1 by circulating ketone bodies",
"Inhibition of GLUT2 transporters by high intracellular ATP"
],
"a": 0,
"eh": "<p>In the absence of insulin signaling (or exercise), GLUT4 transporters in striated muscle and adipose tissue remain sequestered in intracellular vesicles, keeping membrane uptake low.</p><p class=\"nbhint\"><b>Hint:</b> Recall which specific glucose transporter in striated muscle requires an insulin signal or physical contraction to translocate from cytosolic stores to the sarcolemma.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "Following a rich carbohydrate meal, elevated insulin levels stimulate hepatic glycolysis. Insulin activates a bifunctional enzyme complex that alters the level of an allosteric regulator. How does this signaling event promote the rate-limiting step of glycolysis?",
"html": true,
"chtml": true,
"c": [
"Increased citrate levels bind directly to PFK-1 to stimulate its catalytic domain.",
"Dephosphorylation activates PFK-2, increasing fructose-2,6-bisphosphate, which allosterically activates PFK-1.",
"Phosphorylation activates FBPase-2, decreasing fructose-2,6-bisphosphate, which relieves inhibition on PFK-1.",
"Dephosphorylation of pyruvate kinase directly converts fructose-6-phosphate into fructose-1,6-bisphosphate."
],
"a": 1,
"eh": "<p>Insulin stimulates protein phosphatase 1 to dephosphorylate the PFK-2/FBPase-2 complex, activating PFK-2 to generate fructose-2,6-bisphosphate, a potent allosteric activator of PFK-1.</p><p class=\"nbhint\"><b>Hint:</b> Consider how insulin-mediated dephosphorylation impacts the dual enzyme PFK-2/FBPase-2 and the downstream concentration of fructose-2,6-bisphosphate.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "An agricultural worker is brought to the emergency department with severe abdominal pain, vomiting, diarrhea, hyperpigmentation, and a distinct garlic smell on his breath. Toxicology identifies heavy metal poisoning that disrupts cellular respiration by binding to lipoic acid. Which of the following metabolic steps is directly inhibited by this toxin?",
"html": true,
"chtml": true,
"c": [
"Conversion of pyruvate to acetyl-CoA by pyruvate dehydrogenase",
"Conversion of phosphoenolpyruvate to pyruvate by pyruvate kinase",
"Conversion of glucose to glucose-6-phosphate by hexokinase",
"Conversion of oxaloacetate to phosphoenolpyruvate by PEP carboxykinase"
],
"a": 0,
"eh": "<p>Arsenic binds and inhibits lipoic acid, an essential cofactor for both Pyruvate Dehydrogenase (PDH) and α-Ketoglutarate Dehydrogenase, halting aerobic carbohydrate metabolism.</p><p class=\"nbhint\"><b>Hint:</b> Identify the multi-enzyme complex requiring five cofactors ('Tender Loving Care For Nancy') that converts the end product of glycolysis into a TCA cycle reactant.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A chronic alcoholic presents to the emergency room with confusion, horizontal nystagmus, and ataxia. Before administering intravenous glucose, the physician orders intravenous thiamine. Failure to give thiamine prior to glucose loading could precipitate acute neurotoxicity due to impairment of which enzyme complex?",
"html": true,
"chtml": true,
"c": [
"Pyruvate carboxylase",
"Glyceraldehyde-3-phosphate dehydrogenase",
"Lactate dehydrogenase",
"Pyruvate dehydrogenase"
],
"a": 3,
"eh": "<p>Thiamine (Vitamin B₁) is converted to thiamine pyrophosphate (TPP), an essential cofactor for Pyruvate Dehydrogenase; giving glucose without thiamine worsens central nervous system energetic failure and Wernicke encephalopathy.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the enzyme that requires Thiamine Pyrophosphate (TPP) as E₁ cofactor to metabolize pyruvate produced from the glucose load.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A newborn exhibits persistent jaundice and pallor. Peripheral blood smear reveals numerous echinocytes (burr cells) and non-spherocytic hemolytic anemia. Enzyme quantification reveals a glycolytic defect in mature erythrocytes. Which metabolic alteration is expected in this infant's red blood cells as a result of this specific enzyme defect?",
"html": true,
"chtml": true,
"c": [
"Elevated 2,3-bisphosphoglycerate (2,3-BPG) levels causing a right-shifted oxygen-hemoglobin dissociation curve",
"Increased ATP production via oxidative phosphorylation to compensate for membrane loss",
"Depressed 2,3-bisphosphoglycerate (2,3-BPG) levels causing enhanced tissue oxygen delivery",
"Increased conversion of pyruvate to alanine via alanine transaminase (ALT)"
],
"a": 0,
"eh": "<p>Pyruvate kinase deficiency blocks the PEP to pyruvate step, causing back-up of upstream glycolytic intermediates including 1,3-BPG, which increases 2,3-BPG and shifts the oxygen dissociation curve rightward.</p><p class=\"nbhint\"><b>Hint:</b> Trace how a block at the final step of glycolysis (PEP → pyruvate) affects the concentration of upstream glycolytic metabolites in mature erythrocytes.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "During high-altitude acclimatization, red blood cells increase the metabolic conversion of 1,3-bisphosphoglycerate into 2,3-bisphosphoglycerate via the Rapoport-Luebering shunt. What is the metabolic trade-off and physiological consequence of this pathway activation?",
"html": true,
"chtml": true,
"c": [
"Bypasses the phosphoglycerate kinase ATP-generating step; shifts O₂ dissociation curve to the right to facilitate tissue O₂ unloading.",
"Consumes acetyl-CoA to regenerate NAD⁺; increases hemoglobin affinity for oxygen.",
"Inhibits enolase to save glucose-6-phosphate; decreases peripheral oxygen release.",
"Generates extra NADH for lactate dehydrogenase; shifts O₂ dissociation curve to the left to enhance O₂ binding in lungs."
],
"a": 0,
"eh": "<p>The Rapoport-Luebering shunt bypasses the synthesis of ATP at phosphoglycerate kinase (1,3-BPG → 3-PG) to produce 2,3-BPG, which decreases hemoglobin affinity for O₂ (right shift), aiding oxygen delivery to tissues.</p><p class=\"nbhint\"><b>Hint:</b> Consider what energetic molecule (ATP) is sacrificed when 1,3-BPG is rerouted away from the phosphoglycerate kinase reaction, and how 2,3-BPG affects hemoglobin O₂ affinity.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "During maximal anaerobic sprinting, skeletal muscle produces large quantities of lactate. The lactate is transported to the liver via the bloodstream to undergo gluconeogenesis and restore glucose supply to the working muscle. What is the net energetic expenditure in the liver for every molecule of glucose resynthesized via this Cori Cycle?",
"html": true,
"chtml": true,
"c": [
"0 net ATP expenditure (energetically neutral)",
"6 net ATP equivalent molecules generated",
"4 net ATP equivalent molecules consumed",
"2 net ATP equivalent molecules generated"
],
"a": 2,
"eh": "<p>In the Cori cycle, muscle glycolysis generates 2 ATP per glucose, while hepatic gluconeogenesis requires 6 ATP equivalents to convert 2 lactate molecules back to glucose, yielding a net liver cost of 4 ATP.</p><p class=\"nbhint\"><b>Hint:</b> Calculate the difference between the ATP generated by muscle glycolysis (2 ATP) and the ATP/GTP consumed by hepatic gluconeogenesis (6 ATP equivalents) per glucose unit.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A child living in an impoverished region presents with swollen, bleeding gums, loose teeth, poor wound healing, and corkscrew hairs. Physical examination reveals pericapillary and perifollicular hemorrhages. This condition results from impairment of an enzymatic reaction occurring in which intracellular compartment?",
"html": true,
"chtml": true,
"c": [
"Mitochondrial Matrix",
"Rough Endoplasmic Reticulum (RER)",
"Golgi Apparatus",
"Extracellular Space"
],
"a": 1,
"eh": "<p>Scurvy results from Vitamin C deficiency, impairing prolyl and lysyl hydroxylase reactions that occur inside the lumen of the Rough Endoplasmic Reticulum (RER) during collagen synthesis.</p><p class=\"nbhint\"><b>Hint:</b> Recall where preprocollagen undergoes Vitamin C-dependent post-translational hydroxylation of proline and lysine residues during early collagen processing.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A 5-year-old child presents with a history of multiple long-bone fractures following minimal accidental bumps, blue-tinged sclerae, and conductive hearing loss due to otosclerosis. Genetic testing confirms an autosomal dominant mutation in the COL1A1 gene. What is the fundamental molecular mechanism disrupting protein assembly in this patient?",
"html": true,
"chtml": true,
"c": [
"Substitution of glycine residues preventing triple helix formation",
"Failure of extracellular propeptide cleavage by N-proteinase",
"Defective intracellular glycosylation of hydroxylysine residues",
"Impaired cross-linking of tropocollagen by lysyl oxidase"
],
"a": 0,
"eh": "<p>Osteogenesis imperfecta is caused by mutations (e.g., COL1A1/COL1A2) replacing crucial glycine residues in Gly-X-Y repeats, preventing the tight packing required for triple helix assembly.</p><p class=\"nbhint\"><b>Hint:</b> Glycine is the smallest amino acid and is strictly required every third position (Gly-X-Y) to fit inside the dense central core of the collagen triple helix.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A patient with hypermobile joints, hyperextensible skin, and easy bruising is diagnosed with Ehlers-Danlos syndrome. Structural analysis of the patient's collagen reveals improper extracellular conversion of procollagen to tropocollagen. Which specific step in collagen biosynthesis is defective?",
"html": true,
"chtml": true,
"c": [
"Hydroxylation of proline residues requiring ascorbic acid",
"Oxidative deamination of lysine residues by lysyl oxidase",
"Formation of interchain disulfide bonds at C-propeptide regions in the RER",
"Cleavage of N- and C-terminal propeptides by extracellular peptidases"
],
"a": 3,
"eh": "<p>In Ehlers-Danlos syndrome (such as dermatosparaxis type), defective extracellular procollagen peptidases fail to cleave N- and C-terminal propeptides, preventing tropocollagen formation and proper fibril alignment.</p><p class=\"nbhint\"><b>Hint:</b> Identify the extracellular step that removes terminal non-helical extensions from procollagen to yield insoluble tropocollagen monomers.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "An infant presents with failure to thrive, severe developmental delay, and peculiar sparse, kinky, brittle hair. Serum copper and ceruloplasmin levels are markedly decreased. Which collagen and elastin processing enzyme is directly functionally impaired by this metabolic defect?",
"html": true,
"chtml": true,
"c": [
"Galactosyltransferase",
"Lysyl oxidase",
"Prolyl hydroxylase",
"Procollagen peptidase"
],
"a": 1,
"eh": "<p>Menkes disease is an X-linked recessive disorder of copper transport (ATP7A defect); low copper levels impair lysyl oxidase, which requires copper to cross-link collagen and elastin.</p><p class=\"nbhint\"><b>Hint:</b> Consider which extracellular enzyme requires copper to oxidize lysine/hydroxylysine residues into aldehydes to enable covalent cross-linking.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A 17-year-old high school basketball player undergoes a physical examination. He is notable for tall stature, long thin arms and fingers (arachnodactyly), pectus excavatum, hypermobile joints, and upward/outward dislocation of the ocular lens (ectopia lentis). What is the underlying molecular defect responsible for this student's condition?",
"html": true,
"chtml": true,
"c": [
"Autosomal dominant mutation in FBN1 causing defective fibrillin-1 scaffold formation",
"X-linked mutation in ATP7A impairing copper-dependent lysyl oxidase",
"Deficiency of α₁-antitrypsin leading to unopposed degradation of elastin by elastase",
"Autosomal recessive deficiency of cystathionine β-synthase leading to downward lens subluxation"
],
"a": 0,
"eh": "<p>Marfan syndrome is an autosomal dominant disorder caused by mutations in the FBN1 gene encoding fibrillin-1, a glycoprotein that forms the structural microfibrillar scaffold for elastin.</p><p class=\"nbhint\"><b>Hint:</b> Differentiate between Marfan syndrome (fibrillin-1 scaffold defect; upward lens dislocation) and homocystinuria (downward lens dislocation).</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A 32-year-old non-smoker presents with progressive exertional dyspnea. Pulmonary function testing demonstrates obstructive lung disease, and chest CT reveals panacinar emphysema predominantly affecting the lower lobes of the lungs. Liver biopsy demonstrates periodic acid-Schiff (PAS)-positive, diastase-resistant intracellular globules within hepatocytes. What enzyme activity is unopposed in the pulmonary parenchyma of this patient?",
"html": true,
"chtml": true,
"c": [
"Acid maltase",
"Neutrophil elastase",
"Matrix metalloproteinase-9",
"Lysyl oxidase"
],
"a": 1,
"eh": "<p>α₁-Antitrypsin deficiency results in misfolded protein accumulation in hepatocyte ER (PAS+ globules) and lack of circulating α₁-antitrypsin, leaving neutrophil elastase unopposed to breakdown pulmonary elastin.</p><p class=\"nbhint\"><b>Hint:</b> Identify the protease produced by neutrophils that degrades lung elastin when its primary endogenous inhibitor is absent.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A 2-year-old child presents with coarse facial features, corneal clouding, hepatosplenomegaly, and severe joint stiffness. Skeletal radiographs show dysostosis multiplex. Urinary glycosaminoglycan analysis reveals elevated dermatan sulfate and heparan sulfate. Which enzyme deficiency and inheritance pattern correspond to this presentation?",
"html": true,
"chtml": true,
"c": [
"α-L-iduronidase deficiency; Autosomal Recessive",
"Iduronate sulfatase deficiency; X-linked Recessive",
"Lysosomal acid phosphatase deficiency; Autosomal Dominant",
"Galactocerebrosidase deficiency; X-linked Dominant"
],
"a": 0,
"eh": "<p>Hurler syndrome is an autosomal recessive mucopolysaccharidosis caused by α-L-iduronidase deficiency, resulting in dermatan/heparan sulfate buildup, coarse facies, skeletal dysplasia, and corneal clouding.</p><p class=\"nbhint\"><b>Hint:</b> Recall the mnemonic 'Hunters see clearly and aim for the X' to distinguish Hunter syndrome from this child's condition.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A 3-year-old boy is brought for evaluation due to behavioral changes, including severe hyperactivity and aggression. Physical examination reveals coarse facial features and hepatosplenomegaly, but his cornea remains completely clear on slit-lamp examination. Genetic analysis identifies a mutation on the X chromosome. Which enzyme is deficient in this child?",
"html": true,
"chtml": true,
"c": [
"Iduronate sulfatase",
"α-L-iduronidase",
"Arylsulfatase A",
"Sphingomyelinase"
],
"a": 0,
"eh": "<p>Hunter syndrome is an X-linked recessive GAG degradation disorder caused by iduronate sulfatase deficiency; affected children have clear corneas and may exhibit aggressive behavior.</p><p class=\"nbhint\"><b>Hint:</b> The absence of corneal clouding in an X-linked mucopolysaccharidosis points directly to this specific sulfatase enzyme.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A structural biologist isolates a massive proteoglycan aggregate from human knee joint cartilage. The structure consists of a central, exceptionally long non-sulfated glycosaminoglycan (GAG) molecule to which numerous core proteins with chondroitin sulfate and keratan sulfate chains are attached via link proteins. What is this non-sulfated central backbone molecule?",
"html": true,
"chtml": true,
"c": [
"Heparin",
"Heparan sulfate",
"Hyaluronic acid",
"Dermatan sulfate"
],
"a": 2,
"eh": "<p>Hyaluronic acid (hyaluronan) is unique among GAGs: it is non-sulfated, does not bind covalently to protein to form proteoglycans on its own, and acts as the central backbone holding aggrecan complexes together in cartilage.</p><p class=\"nbhint\"><b>Hint:</b> Identify the only glycosaminoglycan that lacks sulfate groups and is not synthesized covalently attached to a protein core in the Golgi.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "A 14-year-old boy presents with painless microscopic hematuria. Family history reveals that his maternal uncle developed end-stage renal disease in his 20s and had progressive bilateral sensorineural hearing impairment. Ocular exam demonstrates anterior lenticonus. Which structural protein defect underlies this patient's disorder?",
"html": true,
"chtml": true,
"c": [
"Type IV collagen",
"Fibrillin-1",
"Type II collagen",
"Type I collagen"
],
"a": 0,
"eh": "<p>Alport syndrome ('can't see, can't pee, can't hear') is caused by mutations affecting Type IV collagen, an essential structural component of basement membranes in the glomerulus, inner ear, and eye.</p><p class=\"nbhint\"><b>Hint:</b> Recall which collagen type forms the meshwork of basement membranes throughout the body, including the glomerular basement membrane.</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "In hepatic parenchymal cells during prolonged fasting, binding of glucagon to its cell surface receptor triggers a phosphorylation cascade that regulates glycogen breakdown and synthesis. Which pattern of enzyme phosphorylation and activity occurs under these conditions?",
"html": true,
"chtml": true,
"c": [
"Glycogen phosphorylase is phosphorylated (ON); Glycogen synthase is phosphorylated (OFF).",
"Glycogen phosphorylase is phosphorylated (OFF); Glycogen synthase is dephosphorylated (ON).",
"Glycogen phosphorylase is dephosphorylated (ON); Glycogen synthase is dephosphorylated (OFF).",
"Glycogen phosphorylase is dephosphorylated (OFF); Glycogen synthase is phosphorylated (ON)."
],
"a": 0,
"eh": "<p>Glucagon acts via cAMP → PKA to phosphorylate both enzymes: phosphorylation turns glycogen phosphorylase ON (glycogenolysis) and turns glycogen synthase OFF.</p><p class=\"nbhint\"><b>Hint:</b> Remember the general metabolic rule for glycogen metabolism: 'Phosphorylation = breakdown mode (glycogenolysis); Dephosphorylation = storage mode.'</p>"
},
{
"t": "MSK Biochemistry · NBME Quiz 1",
"s": "To accurately measure true baseline blood glucose levels in blood collection tubes, a specific inhibitor is added to prevent ex vivo glucose consumption by red blood cells. Which glycolytic enzyme is directly targeted by this chemical inhibitor?",
"html": true,
"chtml": true,
"c": [
"Enolase",
"Phosphofructokinase-1",
"Pyruvate kinase",
"Hexokinase"
],
"a": 0,
"eh": "<p>Sodium fluoride is routinely added to grey-top blood collection tubes to inhibit enolase, stopping glycolysis in red blood cells so glucose concentrations remain constant.</p><p class=\"nbhint\"><b>Hint:</b> Think about the enzyme that converts 2-phosphoglycerate into phosphoenolpyruvate (PEP) and is inhibited by fluoride.</p>"
}
]
},
{
"course": "msk",
"subject": "Anatomy",
"name": "MSK Anatomy · NBME Quiz 1",
"prefix": "nma1",
"note": "NotebookLM quiz built from the MSK Anatomy study guide",
"qs": [
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 42-year-old woman undergoes a radical mastectomy with axillary lymph node dissection for invasive ductal carcinoma. Several days postoperatively, she notices that her right shoulder droops slightly and she has difficulty pushing herself up from a sitting position and pushing heavy objects against a wall. Physical examination reveals medial winging of the scapula when she pushes her hands against a wall. Which of the following nerve roots give rise to the structure damaged in this procedure?",
"html": true,
"chtml": true,
"c": [
"C5–C7",
"C8–T1",
"C6–C8",
"C5–C6"
],
"a": 0,
"eh": "<p>Medial scapular winging during wall push tests indicates injury to the long thoracic nerve, which innervates the serratus anterior muscle and originates directly from the C5, C6, and C7 spinal roots.</p><p class=\"nbhint\"><b>Hint:</b> Identify the nerve responsible for protracting the scapula and recall its spinal root origin.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A newborn delivered after a difficult breech presentation displays an upper extremity deformity characterized by an adducted, medially rotated arm, extended elbow, and pronated forearm ('waiter's tip' posture). Which of the following functional deficits will also be present on the affected side?",
"html": true,
"chtml": true,
"c": [
"Inability to initiate shoulder abduction from 0 to 15 degrees",
"Loss of cutaneous sensation over the palmar aspect of the 5th digit",
"Total claw hand deformity involving all intrinsic hand muscles",
"Inability to extend the wrist leading to wrist drop"
],
"a": 0,
"eh": "<p>Erb palsy damages the C5–C6 upper trunk, impairing muscles like the supraspinatus (initiates abduction 0–15°) and deltoid, alongside the infraspinatus and biceps.</p><p class=\"nbhint\"><b>Hint:</b> Consider which muscle initiates shoulder abduction and shares C5-C6 innervation.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 58-year-old male smoker presents with severe shoulder pain radiating down his right arm, along with a drooping upper eyelid, constricted pupil, and lack of sweating on the right side of his face. Radiographs confirm a apical lung tumor (Pancoast tumor) compressing the lower trunk of the brachial plexus. Which of the following motor deficits is most expected on physical exam?",
"html": true,
"chtml": true,
"c": [
"Winged scapula due to serratus anterior weakness",
"Inability to abduct the arm past 90 degrees with shoulder drooping",
"Loss of forearm supination and elbow flexion with lateral forearm numbness",
"Atrophy and weakness of intrinsic hand muscles resulting in a claw hand"
],
"a": 3,
"eh": "<p>Pancoast tumor compression of the C8–T1 lower trunk causes Klumpke palsy, characterized by weakness/atrophy of all intrinsic hand muscles (claw hand) and ipsilateral Horner syndrome.</p><p class=\"nbhint\"><b>Hint:</b> Match the compression of lower trunk roots (C8-T1) to its classic distal hand manifestation.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 34-year-old baseball pitcher presents with deep shoulder pain. On examination, pressing on the anterior shoulder during abducted lateral rotation reproduces his pain, and he exhibits weakness during the 'empty-can' test. MRI demonstrates tendinopathy and partial tearing of the tendon passing through the supraspinous fossa under the acromion. Which nerve provides motor supply to this injured muscle?",
"html": true,
"chtml": true,
"c": [
"Suprascapular nerve",
"Subscapular nerve",
"Axillary nerve",
"Thoracodorsal nerve"
],
"a": 0,
"eh": "<p>The supraspinatus muscle, located in the supraspinous fossa and tested via the 'empty-can' maneuver, is innervated by the suprascapular nerve.</p><p class=\"nbhint\"><b>Hint:</b> Identify the nerve that innervates the most commonly torn rotator cuff muscle.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 22-year-old man sustains an anterior glenohumeral shoulder dislocation playing football. After successful closed reduction, physical examination reveals flattening of the normal rounded contour of the lateral shoulder. Which sensory area should be specifically evaluated to assess for nerve injury associated with this presentation?",
"html": true,
"chtml": true,
"c": [
"Regimental badge area over the lateral deltoid",
"Palmar surface of the medial 1½ digits",
"Lateral aspect of the forearm down to the thumb base",
"First dorsal interosseous web space on the hand"
],
"a": 0,
"eh": "<p>Anterior shoulder dislocation frequently damages the axillary nerve, causing deltoid muscle atrophy (flat shoulder) and loss of cutaneous sensation over the lower deltoid ('regimental badge' area).</p><p class=\"nbhint\"><b>Hint:</b> Recall the peripheral nerve closely lying against the surgical neck of the humerus that is vulnerable in shoulder dislocations.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 28-year-old man is brought to the emergency department after a motor vehicle collision resulting in a midshaft fracture of his right humerus. Physical exam reveals wrist drop and inability to extend the fingers at the metacarpophalangeal joints. Triceps extension strength is remarkably preserved. Which vascular structure runs alongside the damaged nerve within the midshaft humerus groove?",
"html": true,
"chtml": true,
"c": [
"Brachial artery",
"Profunda brachii artery",
"Circumflex scapular artery",
"Posterior circumflex humeral artery"
],
"a": 1,
"eh": "<p>Midshaft humerus fractures injure the radial nerve as it travels in the radial groove along with the profunda brachii artery; triceps extension is preserved because branches to the long and lateral heads arise proximal to the groove.</p><p class=\"nbhint\"><b>Hint:</b> Identify the deep artery of the arm that accompanies the radial nerve.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 7-year-old boy falls onto his outstretched hand while playing at a playground and sustains a displaced supracondylar fracture of the distal humerus. On physical exam, he has severe elbow pain and swelling. Pulse at the radial wrist is weak. Which nerve is most susceptible to direct anteromedial displacement injury in this fracture scenario?",
"html": true,
"chtml": true,
"c": [
"Musculocutaneous nerve",
"Axillary nerve",
"Ulnar nerve",
"Median nerve"
],
"a": 3,
"eh": "<p>Supracondylar humerus fractures commonly injure the anteriorly placed median nerve and brachial artery, which can lead to ischemic Volkmann contracture if untreated.</p><p class=\"nbhint\"><b>Hint:</b> Consider the major nerve that passes through the cubital fossa alongside the brachial artery.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 25-year-old snowboarder falls onto an outstretched hand (FOOSH). Examination shows marked point tenderness in the anatomical snuffbox. Initial radiographs show no obvious fracture line. If left untreated, what anatomical complication is this patient at highest risk for due to the unique blood supply of the involved bone?",
"html": true,
"chtml": true,
"c": [
"Compression of the ulnar nerve in Guyon canal",
"Avascular necrosis of the proximal pole",
"Subluxation of the radial head out of the annular ligament",
"Volkmann ischemic contracture of the deep flexors"
],
"a": 1,
"eh": "<p>Scaphoid fractures are the most common carpal fracture following a FOOSH, presenting with anatomical snuffbox tenderness; because its blood supply enters distally and flows retrogradely, fractures risk nonunion and avascular necrosis of the proximal pole.</p><p class=\"nbhint\"><b>Hint:</b> Recall which carpal bone forms the floor of the anatomical snuffbox and receives retrograde blood supply.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 30-year-old driver is involved in a high-speed collision where his hand impacts the dashboard. Wrist radiographs demonstrate anterior displacement of the most commonly dislocated carpal bone. Which clinical sign or syndrome is most likely to acutely develop as a direct consequence of this specific dislocation?",
"html": true,
"chtml": true,
"c": [
"Acute carpal tunnel syndrome with median nerve paresthesias",
"Radial deviation of the wrist during wrist extension",
"Loss of cutaneous sensation over the hypothenar eminence",
"De Quervain tenosynovitis"
],
"a": 0,
"eh": "<p>The lunate is the most commonly dislocated carpal bone (displacing anteriorly into the carpal tunnel), causing acute compression of the median nerve.</p><p class=\"nbhint\"><b>Hint:</b> Identify the carpal bone that lies in the proximal row adjacent to the median nerve pathway.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A carpenter suffers a superficial knife wound directly over the base of his thenar eminence. On examination, he is unable to oppose his thumb to the tip of his other fingers ('ape hand' position). Sensations over his entire palm and all digits are fully intact. Which specific nerve branch was injured?",
"html": true,
"chtml": true,
"c": [
"Palmar cutaneous branch of the median nerve",
"Deep branch of the ulnar nerve",
"Anterior interosseous nerve",
"Recurrent branch of the median nerve"
],
"a": 3,
"eh": "<p>The recurrent branch of the median nerve lies superficially over the thenar muscles (innervating APB, FPB, opponens pollicis) and carries motor-only fibers; palmar sensation is spared because the palmar cutaneous branch passes superficial to the retinaculum.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the superficial nerve branch that specifically innervates the thenar intrinsic muscles without carrying sensory fibers for the fingers.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "An avid long-distance cyclist presents with numbness and tingling in his left ring and little fingers, alongside weakness in spreading his fingers apart against resistance. On physical exam, there is noticeable atrophy of the hypothenar eminence. Compression of the involved nerve is occurring at which anatomical structure?",
"html": true,
"chtml": true,
"c": [
"Carpal tunnel beneath the flexor retinaculum",
"Radial groove of the humerus",
"Guyon canal between the pisiform and hook of hamate",
"Anatomic snuffbox beneath the extensor retinaculum"
],
"a": 2,
"eh": "<p>Compression of the ulnar nerve in Guyon canal (formed by the pisiform and hook of hamate) causes ulnar sensory loss in the medial 1½ digits and motor weakness of intrinsic hand muscles (interossei, hypothenar).</p><p class=\"nbhint\"><b>Hint:</b> Identify the canal bounded by two specific carpal bones through which the ulnar nerve and artery travel.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 19-year-old athlete presents with forearm pain after heavy weightlifting. On neurological examination, he is asked to make an 'OK' sign with his thumb and index finger. Instead of bringing the tips of his thumb and index finger together cleanly, the distal phalanges remain flat and press pad-to-pad. Cutaneous sensation across his hand and forearm is entirely normal. Which nerve is injured?",
"html": true,
"chtml": true,
"c": [
"Posterior interosseous nerve",
"Recurrent branch of the median nerve",
"Anterior interosseous nerve",
"Ulnar nerve at the elbow"
],
"a": 2,
"eh": "<p>The anterior interosseous nerve (AIN), a motor-only branch of the median nerve, innervates FDP (index/middle) and FPL; loss prevents distal interphalangeal flexion needed to form a clean 'OK' tip-to-tip sign, with no sensory loss.</p><p class=\"nbhint\"><b>Hint:</b> Consider the motor-only branch of the median nerve supplying the flexor pollicis longus and flexor digitorum profundus.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A patient undergoes an intramuscular injection in the gluteal region. Two days later, he presents with an abnormal gait. When standing on his right leg alone, his left side of the pelvis tilts noticeably downward. Which nerve was most likely injured during the injection?",
"html": true,
"chtml": true,
"c": [
"Right superior gluteal nerve",
"Right inferior gluteal nerve",
"Right sciatic nerve",
"Left superior gluteal nerve"
],
"a": 0,
"eh": "<p>Injections in the non-superolateral gluteal quadrants risk damaging the superior gluteal nerve, paralyzing the ipsilateral gluteus medius and minimus, causing a positive Trendelenburg sign (pelvic drop on the unsupported opposite side).</p><p class=\"nbhint\"><b>Hint:</b> Identify the nerve responsible for maintaining a level pelvis during single-leg stance on the stance side.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 67-year-old man complains of difficulty climbing stairs and getting up from his deep armchair. Physical exam reveals weakness in hip extension, but hip abduction and knee extension are preserved. MRI shows nerve entrapment as it exits the greater sciatic foramen inferior to the piriformis muscle. Which muscle is primarily affected?",
"html": true,
"chtml": true,
"c": [
"Gluteus maximus",
"Rectus femoris",
"Iliopsoas",
"Gluteus medius"
],
"a": 0,
"eh": "<p>The inferior gluteal nerve exits below the piriformis and innervates the gluteus maximus; injury leads to difficulty extending the hip (climbing stairs, rising from seated).</p><p class=\"nbhint\"><b>Hint:</b> Recall which gluteal muscle is the primary power extensor of the hip supplied by the inferior gluteal nerve.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "An 82-year-old woman falls in her home and sustains a intracapsular femoral neck fracture. Physical examination reveals her right lower extremity is shortened and laterally rotated. Which artery provides the predominant vascular supply to the femoral head in adults that is compromised in this condition?",
"html": true,
"chtml": true,
"c": [
"Lateral circumflex femoral artery",
"Medial circumflex femoral artery",
"Artery of the ligamentum teres (obturator origin)",
"Inferior gluteal artery"
],
"a": 1,
"eh": "<p>The blood supply to the femoral head in adults relies mainly on retinacular branches of the medial circumflex femoral artery; intracapsular neck fractures disrupt these branches, placing the patient at high risk for avascular necrosis.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the circumflex artery branch that gives off retinacular vessels encircling the femoral neck.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 23-year-old unrestrained driver suffers a high-energy anterior knee impact against the dashboard in a motor vehicle collision. In the emergency department, his right hip is held in a position of flexion, adduction, and internal (medial) rotation. Which nerve structure running posterior to the hip joint is at highest risk of compression or injury in this injury pattern?",
"html": true,
"chtml": true,
"c": [
"Femoral nerve",
"Obturator nerve",
"Superior gluteal nerve",
"Sciatic nerve"
],
"a": 3,
"eh": "<p>Posterior hip dislocations (classic 'dashboard injury') present with a flexed, adducted, and medially rotated limb, and carry a significant risk of damaging the posteriorly located sciatic nerve.</p><p class=\"nbhint\"><b>Hint:</b> Identify the massive lower limb nerve exiting the greater sciatic foramen directly posterior to the acetabulum.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 48-year-old man presents with low back pain radiating down the posterior thigh to the dorsum of his foot and great toe. Neurological examination reveals weak ankle dorsiflexion and weak big toe extension (extensor hallucis longus). Sensory loss is localized to the foot dorsum. The patellar and Achilles deep tendon reflexes are intact. Posterolateral disc herniation at which vertebral level accounts for this clinical picture?",
"html": true,
"chtml": true,
"c": [
"L4–L5 level",
"L3–L4 level",
"L5–S1 level",
"L2–L3 level"
],
"a": 0,
"eh": "<p>Posterolateral disc herniation at L4–L5 compresses the traversing L5 nerve root, causing weakness in dorsiflexion and big toe extension (EHL), dorsum foot numbness, and spared reflexes (L4 patellar and S1 Achilles).</p><p class=\"nbhint\"><b>Hint:</b> Determine which exiting or traversing nerve root supplies extensor hallucis longus and dorsum of foot sensation.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "During a soccer match, an athlete receives a hard, direct lateral blow to her planted knee. Physical exam demonstrates joint line tenderness, abnormal laxity on valgus stress testing, and a positive anterior drawer test. Which three intra-articular and pericapsular structures are classically damaged together in this 'unhappy triad' injury?",
"html": true,
"chtml": true,
"c": [
"Anterior cruciate ligament, lateral collateral ligament, and medial meniscus",
"Anterior cruciate ligament, medial collateral ligament, and medial meniscus",
"Posterior cruciate ligament, medial collateral ligament, and lateral meniscus",
"Posterior cruciate ligament, lateral collateral ligament, and lateral meniscus"
],
"a": 1,
"eh": "<p>The classic 'unhappy triad' results from a lateral blow to a planted knee, injuring the ACL, MCL, and medial meniscus (owing to MCL's attachment to the medial meniscus).</p><p class=\"nbhint\"><b>Hint:</b> Combine the ligament resisting valgus force, the intra-articular ligament preventing anterior tibial translation, and its attached cartilage.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 38-year-old hiker suffers a severe closed tibial fracture. Hours later in the hospital, he complains of excruciating leg pain that is completely out of proportion to physical findings. Passive stretching of his toes causes unbearable agony. On exam, the anterior compartment of his lower leg is extremely tense and firm. Which nerve is acutely threatened by ischemia in this compartment?",
"html": true,
"chtml": true,
"c": [
"Superficial fibular nerve",
"Tibial nerve",
"Deep fibular nerve",
"Saphenous nerve"
],
"a": 2,
"eh": "<p>Anterior leg compartment syndrome compresses the deep fibular nerve and anterior tibial artery; ischemia causes foot drop and numbness selectively in the 1st dorsal web space.</p><p class=\"nbhint\"><b>Hint:</b> Identify the nerve located in the anterior leg compartment alongside the tibialis anterior muscle.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 19-year-old runner strikes the lateral aspect of her knee against a low post. Shortly after, she develops foot drop, causing her to drag her toes while walking and flex her hip higher to clear the ground ('steppage gait'). On examination, she cannot dorsiflex or evert her foot. Sensory loss is present over the lateral lower leg and foot dorsum. Where is the site of nerve entrapment/injury?",
"html": true,
"chtml": true,
"c": [
"Adductor hiatus",
"Medial malleolus",
"Fibular neck",
"Popliteal fossa deep to gastrocnemius"
],
"a": 2,
"eh": "<p>The common fibular nerve curves subcutaneously around the neck of the fibula, where trauma or pressure leads to paralysis of anterior (dorsiflexion) and lateral (eversion) compartment muscles ('PED' = Peroneal Everts and Dorsiflexes; loss causes foot drop).</p><p class=\"nbhint\"><b>Hint:</b> Recall the bony landmark where the common peroneal/fibular nerve winds closely around the lateral leg.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 52-year-old woman presents with burning sensation and tingling on the bottom of her foot that worsens throughout the day. Physical exam reveals paresthesias restricted to the plantar surface of the heel and sole, and weakness of toe flexors. Tapping behind her medial malleolus reproduces the symptoms (Tinel sign). Which nerve is compressed within this tarsal tunnel?",
"html": true,
"chtml": true,
"c": [
"Deep fibular nerve",
"Sural nerve",
"Tibial nerve",
"Common fibular nerve"
],
"a": 2,
"eh": "<p>The tarsal tunnel behind the medial malleolus contains the tibial nerve (along with Tom, Dick, And Very Nervous Harry); compression leads to loss of plantar sensation and intrinsic foot motor deficits ('TIP').</p><p class=\"nbhint\"><b>Hint:</b> Identify the nerve passing posteroinferior to the medial malleolus alongside flexor tendons.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 21-year-old basketball player lands awkwardly on an opponent's foot, suffering an acute severe inversion sprain of his ankle joint. Which ligament is the most vulnerable and classically tears first in this high-frequency inversion mechanism?",
"html": true,
"chtml": true,
"c": [
"Posterior talofibular ligament",
"Anterior talofibular ligament",
"Spring ligament",
"Deltoid ligament"
],
"a": 1,
"eh": "<p>Ankle inversion sprains are most common, and the anterior talofibular ligament (ATFL) is the weakest lateral ligament and tears first, followed by the calcaneofibular ligament.</p><p class=\"nbhint\"><b>Hint:</b> Remember the acronym 'Always Tears First' for lateral ankle sprains.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 45-year-old obese man complains of burning pain and numbness over the anterolateral aspect of his right thigh. He states the symptoms began after wearing a heavy tool belt tightly at work. Motor strength, deep tendon reflexes, and knee joint examination are entirely normal. Which nerve is compressed beneath the inguinal ligament near the anterior superior iliac spine (ASIS)?",
"html": true,
"chtml": true,
"c": [
"Ilioinguinal nerve",
"Femoral nerve",
"Obturator nerve",
"Lateral femoral cutaneous nerve"
],
"a": 3,
"eh": "<p>Compression of the lateral femoral cutaneous nerve (L2–L3) near the ASIS by tight clothing/belts, obesity, or pregnancy causes meralgia paresthetica (anterolateral thigh burning/numbness without motor deficits).</p><p class=\"nbhint\"><b>Hint:</b> Identify the purely sensory nerve originating from L2–L3 that passes beneath the inguinal ligament at the ASIS.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 60-year-old man with a history of varicose veins undergoes coronary artery bypass grafting (CABG) requiring harvest of the great saphenous vein. Postoperatively, he exhibits localized numbness along the medial side of his leg and foot. Which nerve was inadvertently damaged during vein mobilization in the lower leg?",
"html": true,
"chtml": true,
"c": [
"Superficial fibular nerve",
"Tibial nerve",
"Sural nerve",
"Saphenous nerve"
],
"a": 3,
"eh": "<p>The saphenous nerve (cutaneous branch of femoral nerve) accompanies the great saphenous vein along the medial leg; harvesting the vein risks saphenous nerve damage, causing numbness along the medial leg and foot.</p><p class=\"nbhint\"><b>Hint:</b> Recall the cutaneous branch of the femoral nerve that runs alongside the long saphenous vein.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 28-year-old woman presents with a painful, swollen lesion on the lateral aspect of her right foot resulting from an infected cut. Physical examination shows tender, enlarged lymph nodes in the popliteal fossa. Lymphatic drainage from this specific area of the foot travels via vessels following which vein?",
"html": true,
"chtml": true,
"c": [
"Small saphenous vein",
"Obturator vein",
"Femoral vein",
"Great saphenous vein"
],
"a": 0,
"eh": "<p>Lymphatics from the lateral foot and posterolateral leg follow the small saphenous vein to drain into popliteal lymph nodes; the rest of the superficial lower limb drains directly to superficial inguinal nodes.</p><p class=\"nbhint\"><b>Hint:</b> Match the superficial vein passing posterior to the lateral malleolus with its corresponding lymph node basin.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 55-year-old man undergoes resection of a deep lipoma located in the triangular interval of the upper arm. Postoperatively, the patient is unable to extend his wrist or metacarpophalangeal joints. Which pair of structures normally traverses this anatomical space?",
"html": true,
"chtml": true,
"c": [
"Radial nerve and profunda brachii artery",
"Median nerve and brachial artery",
"Circumflex scapular artery",
"Axillary nerve and posterior circumflex humeral artery"
],
"a": 0,
"eh": "<p>The triangular interval (bounded by teres major, long head of triceps, and humerus) contains the radial nerve and profunda brachii artery.</p><p class=\"nbhint\"><b>Hint:</b> Distinguish between the quadrangular space, triangular space, and triangular interval contents.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A mother pulling her 3-year-old daughter by the hand to hurry across a street hears a sudden pop, after which the child holds her arm pronated and slightly flexed at her side, refusing to use it. Radiographs are normal. What structural slippage defines this condition ('nursemaid's elbow')?",
"html": true,
"chtml": true,
"c": [
"Posterior displacement of the olecranon from the humerus",
"Anterior dislocation of the distal ulna at the radioulnar joint",
"Avulsion of the ulnar collateral ligament from the medial epicondyle",
"Subluxation of the radial head out of the annular ligament"
],
"a": 3,
"eh": "<p>Nursemaid's elbow (radial head subluxation) occurs when axial traction on a pronated arm causes the head of the radius to slip partially out of the annular ligament.</p><p class=\"nbhint\"><b>Hint:</b> Identify the ligament encircling the head of the radius that slips in young children when pulled.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A runner presents with anterior knee pain. During physical therapy evaluation, the therapist analyzes knee movement during gait initiation. To unlock the fully extended 'locked' knee joint so flexion can occur, which muscle must contract to laterally rotate the femur on the fixed tibia?",
"html": true,
"chtml": true,
"c": [
"Popliteus",
"Biceps femoris",
"Sartorius",
"Vastus medialis oblique"
],
"a": 0,
"eh": "<p>The popliteus muscle unlocks the knee joint by laterally rotating the femur on the fixed tibia (or medially rotating the tibia when non-weight-bearing).</p><p class=\"nbhint\"><b>Hint:</b> Identify the deep posterolateral knee muscle forming the floor of the popliteal fossa.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A 24-year-old male suffers a stab wound in the axilla. Neurological examination demonstrates loss of function of all nerves arising from the posterior cord of the brachial plexus. Which set of functional impairments matches this cord injury?",
"html": true,
"chtml": true,
"c": [
"Loss of forearm supination, biceps tendon reflex, and loss of flexor digitorum profundus function",
"Inability to extend the wrist (wrist drop), weakness of shoulder abduction, and weak arm extension/medial rotation",
"Total claw hand with complete intrinsic muscle wasting and ipsilateral ptosis",
"Winged scapula and loss of shoulder shrug above 90 degrees"
],
"a": 1,
"eh": "<p>The posterior cord gives off the STAR nerves (Subscapulars, Thoracodorsal, Axillary, Radial); branches innervate latissimus dorsi, subscapularis, teres major, deltoid, and extensor muscles of arm/forearm.</p><p class=\"nbhint\"><b>Hint:</b> Use the mnemonic 'STAR' to recall all five branches of the posterior cord.</p>"
},
{
"t": "MSK Anatomy · NBME Quiz 1",
"s": "A patient with suspected acute appendicitis requires pelvic and perineal examination. Which of the following structures drains its superficial lymph into the superficial inguinal lymph nodes rather than deep internal iliac or para-aortic nodes?",
"html": true,
"chtml": true,
"c": [
"Testes",
"Ovaries",
"Anal canal above the pectinate line",
"Anal canal below the pectinate line"
],
"a": 3,
"eh": "<p>The skin below the umbilicus, perineum, lower vagina, and anal canal below the pectinate line drain to superficial inguinal nodes; the testes drain to para-aortic nodes.</p><p class=\"nbhint\"><b>Hint:</b> Identify the distal perineal landmark below which lymphatic drainage flows to the groin.</p>"
}
]
},
{
"course": "msk",
"subject": "Embryology",
"name": "MSK Embryology · NBME Quiz 1",
"prefix": "nme1",
"note": "NotebookLM quiz built from the MSK Embryology study guide",
"qs": [
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A cell lineage tracing study during early limb morphogenesis identifies a population of cells migrating from paraxial mesoderm into the upper limb bud. If this cell population is selectively ablated, which component of the mature limb will fail to develop?",
"html": true,
"chtml": true,
"c": [
"Limb tendons and ligaments",
"Long bones and cartilage models",
"Skeletal muscle of the limb",
"Dermis of the limb body wall"
],
"a": 2,
"eh": "<p>Limb flexor and extensor muscles are formed by myotome cells that migrate into the limb bud from paraxial mesoderm somites.</p><p class=\"nbhint\"><b>Hint:</b> Consider which tissue layer contributes contractile tissue versus structural connective tissue in the limbs.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A 6-year-old child presents with hypoplastic clavicles allowing the shoulders to touch in the anterior midline, delayed closure of the anterior fontanelle, and multiple supernumerary teeth. Which gene mutation and bone formation pathway are responsible for this condition?",
"html": true,
"chtml": true,
"c": [
"FGFR3 activating mutation; impaired endochondral ossification",
"SOX9 mutation; impaired intramembranous ossification",
"RUNX2 mutation; impaired intramembranous ossification",
"RUNX2 mutation; impaired endochondral ossification"
],
"a": 2,
"eh": "<p>Cleidocranial dysplasia results from an autosomal dominant RUNX2 mutation affecting mesenchyme that forms flat bones directly without a cartilage intermediate.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the transcription factor governing direct mesenchyme-to-bone differentiation.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A child with short-limbed dwarfism, a prominent forehead with frontal bossing, and normal trunk length undergoes genetic testing that reveals an activating mutation in FGFR3. Which histopathologic zone of the epiphyseal growth plate is directly suppressed in this patient?",
"html": true,
"chtml": true,
"c": [
"Hypertrophic zone",
"Reserve / resting zone",
"Calcified cartilage zone",
"Proliferative zone"
],
"a": 3,
"eh": "<p>Gain-of-function FGFR3 signaling pathologically inhibits chondrocyte proliferation in the stacked-coin zone, limiting endochondral long bone elongation.</p><p class=\"nbhint\"><b>Hint:</b> Identify the region of the growth plate where stacked chondrocytes actively multiply.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "During spinal column embryogenesis, sclerotomes undergo resegmentation to allow proper biomechanical function. Which adult structure represents a remnant of the embryonic structure that induces this sclerotome differentiation?",
"html": true,
"chtml": true,
"c": [
"Nucleus pulposus derived from the notochord",
"Annulus fibrosus derived from the notochord",
"Spinal cord dura mater derived from the neural crest",
"Vertebral body derived from the persistent notochord"
],
"a": 0,
"eh": "<p>The midline notochord induces sclerotome formation and neural tube folding, eventually persisting as the central gelatinous nucleus pulposus.</p><p class=\"nbhint\"><b>Hint:</b> Recall which embryonic axial structure produces the signal for sclerotome induction and persists inside intervertebral discs.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A second-trimester maternal serum screening reveals elevated alpha-fetoprotein (MSAFP). High-resolution ultrasound shows a midline dorsal defect at L4–S1 containing herniated meninges and neural tissue. Which embryological defect occurred?",
"html": true,
"chtml": true,
"c": [
"Failure of lateral plate mesoderm to fold ventrally around the spinal canal",
"Failure of vertebral arch fusion with herniation of spinal cord and meninges (myelomeningocele)",
"Failure of vertebral arch fusion without neural tissue herniation (spina bifida occulta)",
"Herniation of meninges alone through a bony arch defect (meningocele)"
],
"a": 1,
"eh": "<p>Elevated AFP paired with herniation of both meninges and spinal cord indicates a severe neural tube defect resulting from failure of sclerotome-derived vertebral arches to fuse posteriorly over the open cord.</p><p class=\"nbhint\"><b>Hint:</b> Differentiate between neural tube defects based on sac contents and AFP elevation.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "An infant presents with a low posterior hairline, a noticeably short neck, and severely restricted cervical spine range of motion. Radiographs show congenital fusion of the C2 and C3 vertebral bodies. What developmental failure explains this presentation?",
"html": true,
"chtml": true,
"c": [
"Premature closure of the skull base chondrocranium sutures",
"Complete developmental failure of one half of a vertebral body",
"Failure of posterior neural arch closure in the cervical region",
"Failure of normal cervical sclerotome resegmentation and differentiation"
],
"a": 3,
"eh": "<p>Klippel-Feil syndrome results from incomplete split and fusion steps during cervical sclerotome resegmentation, producing fused vertebrae.</p><p class=\"nbhint\"><b>Hint:</b> Think about the process where somites split into cranial and caudal halves to establish separate vertebral segments.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A male infant is brought to the clinic due to an abnormally long and narrow skull shape (scaphocephaly/dolichocephaly). Physical exam reveals a prominent ridge along the top of the cranium. Which cranial suture fused prematurely?",
"html": true,
"chtml": true,
"c": [
"Sagittal suture",
"Bilateral coronal sutures",
"Unilateral lambdoid suture",
"Metopic suture"
],
"a": 0,
"eh": "<p>Premature fusion of the sagittal suture prevents lateral expansion, forcing compensate skull growth longitudinally along the fused suture line.</p><p class=\"nbhint\"><b>Hint:</b> Consider which suture runs anterior-to-posterior along the sagittal midline.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "In an experiment investigating pattern formation, tissue from the apical ectodermal ridge (AER) of an embryonic upper limb bud is micro-surgically removed during week 5. Which developmental outcome will be observed in the resulting limb?",
"html": true,
"chtml": true,
"c": [
"Dorsal features like nails form on both the palmar and dorsal surfaces",
"Distal outgrowth ceases, producing a truncated distal limb",
"Mirror-image duplication of digits occurs across the anterior-posterior axis",
"Interdigital membranes persist, leading to severe syndactyly"
],
"a": 1,
"eh": "<p>The AER secretes FGFs (such as FGF8) to maintain underlying mesenchyme proliferation, required for proximal-to-distal limb axis extension.</p><p class=\"nbhint\"><b>Hint:</b> Focus on the primary axis of growth controlled by FGF signaling at the distal rim.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A transgenic mouse model exhibits ectopic expression of Sonic Hedgehog (SHH) at the anterior margin of the developing limb bud. Which morphological phenotype will this animal display in its feet?",
"html": true,
"chtml": true,
"c": [
"Ventralization of dorsal skin structures such as nails",
"Polydactyly with mirror-image digit duplication",
"Failure of interdigital tissue cleavage resulting in webbed toes",
"Complete absence of digits and distal structures (amelia)"
],
"a": 1,
"eh": "<p>The Zone of Polarizing Activity (ZPA) produces SHH posteriorly; ectopic anterior SHH creates a second morphogen gradient, producing duplicate posterior-like digits.</p><p class=\"nbhint\"><b>Hint:</b> Recall the morphogen responsible for anterior-posterior identity (thumb-to-little finger).</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "During week 7 of human embryonic development, both upper and lower limbs undergo a rotation to establish adult anatomical positioning. Which combination of limb rotations occurs?",
"html": true,
"chtml": true,
"c": [
"Both upper and lower limbs rotate 90° laterally",
"Both upper and lower limbs rotate 90° medially",
"Upper limb rotates 90° laterally; lower limb rotates 90° medially",
"Upper limb rotates 90° medially; lower limb rotates 90° laterally"
],
"a": 2,
"eh": "<p>Upper extremities rotate laterally to position flexors anteriorly and thumb laterally, while lower extremities rotate medially to position extensors anteriorly and big toe medially.</p><p class=\"nbhint\"><b>Hint:</b> Think about the final position of the elbow pointing backward versus the knee pointing forward.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A newborn presents with complete webbed fusion between the second, third, and fourth digits of the left hand. What biochemical process failed to occur during weeks 6 to 8 of development?",
"html": true,
"chtml": true,
"c": [
"FGF8-driven proliferation in the apical ectodermal ridge",
"SHH-dependent cell migration from the zone of polarizing activity",
"BMP-induced apoptosis in interdigital mesenchymal regions",
"WNT7a-mediated induction of dorsal ectodermal structures"
],
"a": 2,
"eh": "<p>Digit separation requires programmed cell death in the tissue between finger rays, stimulated locally by Bone Morphogenetic Proteins (BMPs).</p><p class=\"nbhint\"><b>Hint:</b> Consider the cellular mechanism responsible for removing excess webbed tissue between fingers.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A infant boy is diagnosed with Poland sequence. Physical examination reveals unilateral absence of the sternocostal head of the pectoralis major and ipsilateral digital webbing. Which embryonic division gave rise to the missing muscle tissue?",
"html": true,
"chtml": true,
"c": [
"Epimere of the paraxial mesoderm somite",
"Splanchnic layer of lateral plate mesoderm",
"Somatic layer of lateral plate mesoderm",
"Hypomere of the paraxial mesoderm somite"
],
"a": 3,
"eh": "<p>Body wall and limb muscles are derived from the hypaxial (hypomere) division of somite myotomes, innervated by ventral rami.</p><p class=\"nbhint\"><b>Hint:</b> Distinguish between epaxial (back) and hypaxial (body wall/limb) somite myotome derivatives.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "Which of the following correctly pairs an adult muscle type with its specific embryonic germ layer or mesodermal sub-division?",
"html": true,
"chtml": true,
"c": [
"Vascular smooth muscle of the aorta – Surface ectoderm",
"Pupillary sphincter muscle – Neuroectoderm",
"Myocardium of the ventricles – Paraxial mesoderm",
"Gastrocnemius muscle – Somatic lateral plate mesoderm"
],
"a": 1,
"eh": "<p>While most smooth muscle arises from splanchnic mesoderm, the ocular iris muscles (sphincter and dilator pupillae) uniquely derive from neuroectoderm.</p><p class=\"nbhint\"><b>Hint:</b> Recall the unique neuroectodermal origin of smooth muscles inside the eye.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A patient suffers a traumatic injury to the deep intrinsic back muscles (erector spinae). From which embryonic myotome division are these deep dorsal extensor muscles derived, and which spinal rami supply them?",
"html": true,
"chtml": true,
"c": [
"Epimere; ventral rami",
"Epimere; dorsal rami",
"Hypomere; dorsal rami",
"Hypomere; ventral rami"
],
"a": 1,
"eh": "<p>The dorsal epimere division of somite myotomes forms deep back extensors and retains innervation from dorsal primary rami.</p><p class=\"nbhint\"><b>Hint:</b> Match the epaxial/dorsal region with its designated primary ramus branch.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "Skin tissue layers are derived from multiple embryonic sources depending on anatomical location. What are the embryonic origins of the epidermis, the dermis of the upper limb, and cutaneous melanocytes?",
"html": true,
"chtml": true,
"c": [
"Epidermis: surface ectoderm; Limb dermis: lateral plate mesoderm; Melanocytes: paraxial mesoderm",
"Epidermis: surface ectoderm; Limb dermis: lateral plate mesoderm; Melanocytes: neural crest",
"Epidermis: surface ectoderm; Limb dermis: paraxial dermatome; Melanocytes: surface ectoderm",
"Epidermis: neural crest; Limb dermis: lateral plate mesoderm; Melanocytes: surface ectoderm"
],
"a": 1,
"eh": "<p>Epidermis originates from surface ectoderm, limb connective tissue/dermis from somatic lateral plate mesoderm, and pigment cells migrate from neural crest.</p><p class=\"nbhint\"><b>Hint:</b> Trace the distinct origins of skin layers: outer epithelium, distal limb dermal core, and pigment-producing cells.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A routine physical examination of an adult reveals an extra nipple (polythelia) located along an imaginary line extending from the anterior axillary fossa to the inguinal fold. What embryological structure failed to fully regress?",
"html": true,
"chtml": true,
"c": [
"Lateral plate mesodermal cleft",
"Apical ectodermal ridge",
"Neural crest migratory pathway",
"Mammary ridge (milk line)"
],
"a": 3,
"eh": "<p>Polythelia results from persistence of extra segments of the ectodermal mammary ridge extending along the body wall.</p><p class=\"nbhint\"><b>Hint:</b> Identify the linear ectodermal thickening along which accessory milk glands can develop.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A histological cross-section of a developing human tooth shows ameloblasts secreting enamel and underlying odontoblasts secreting dentin. What are the respective embryonic sources of ameloblasts and odontoblasts?",
"html": true,
"chtml": true,
"c": [
"Ameloblasts from neural crest; Odontoblasts from surface ectoderm",
"Ameloblasts from surface ectoderm; Odontoblasts from neural crest",
"Ameloblasts from surface ectoderm; Odontoblasts from splanchnic mesoderm",
"Ameloblasts from paraxial mesoderm; Odontoblasts from surface ectoderm"
],
"a": 1,
"eh": "<p>Enamel-producing ameloblasts originate from oral surface ectoderm, whereas dentin/pulp-producing odontoblasts arise from neural crest mesenchyme.</p><p class=\"nbhint\"><b>Hint:</b> Recall which cell population forms ectomesenchyme of the facial structures and pulp.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A pediatric orthopedic surgeon reviews skull and bone formation pathways. Which group of bones form exclusively via intramembranous ossification without a pre-existing hyaline cartilage model?",
"html": true,
"chtml": true,
"c": [
"Vertebral bodies, sacrum, and ribs",
"Basioccipital bone, sphenoid, and ethmoid",
"Parietal bone, facial bones, and clavicle",
"Distal femur, humerus, and radius"
],
"a": 2,
"eh": "<p>Flat bones of the cranial vault (parietal, frontal), facial viscerocranium, and clavicle form directly from mesenchymal condensations.</p><p class=\"nbhint\"><b>Hint:</b> Identify the set containing flat cranial vault bones and the first bone in the human body to ossify.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A 2-year-old child with minimal sun exposure and poor diet presents with bowed legs, a 'rachitic rosary' along the ribcage, and delayed walking. Radiographs demonstrate unmineralized matrix accumulation and widened growth plates. What is the cellular mechanism behind this condition?",
"html": true,
"chtml": true,
"c": [
"Defective type I collagen synthesis causing fragile bones and blue sclerae",
"Failure of osteoclast carbonic anhydrase activity leading to dense bone",
"Activating FGFR3 signaling causing premature chondrocyte arrest",
"Defective mineralization of osteoid at the hypertrophic zone due to vitamin D deficiency"
],
"a": 3,
"eh": "<p>Vitamin D deficiency impairs calcium/phosphate deposition in matrix synthesized at the hypertrophic zone, causing plate widening and weak bones.</p><p class=\"nbhint\"><b>Hint:</b> Focus on how lack of vitamin D affects cartilage matrix calcification in the lower zones of the epiphyseal plate.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A 22-year-old male presents with tall stature, eunuchoid body proportions, and persistent linear bone growth. Diagnostic workup identifies a loss-of-function mutation in the gene encoding aromatase. Why are his epiphyseal growth plates still open?",
"html": true,
"chtml": true,
"c": [
"Lack of estrogen prevents appositional osteoblast remodeling at the periosteum",
"Estrogen is required for epiphyseal growth plate closure in both males and females",
"Aromatase directly degrades growth hormone in the proliferative zone",
"Testosterone alone causes growth plate arrest only when GH levels drop"
],
"a": 1,
"eh": "<p>Testosterone must be converted to estrogen by aromatase to signal epiphyseal plate fusion; lack of estrogen leaves growth plates open indefinitely.</p><p class=\"nbhint\"><b>Hint:</b> Consider which hormone ultimately mediates growth plate fusion at the end of puberty in all humans.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A newborn is evaluated for congenital scoliosis. Spinal radiographs reveal a wedge-shaped vertebral anomaly where one lateral half of the vertebral body failed to form. What developmental failure occurred during resegmentation?",
"html": true,
"chtml": true,
"c": [
"Incomplete fusion of adjacent cervical sclerotomes",
"Failure of formation of half a sclerotome (hemivertebra)",
"Failure of the neural arch sclerotomes to fuse in the midline",
"Incomplete breakdown of the persistent intra-vertebral notochord"
],
"a": 1,
"eh": "<p>Complete absence of one lateral side of a sclerotome leads to a wedge-shaped hemivertebra, causing lateral spinal curvature (scoliosis).</p><p class=\"nbhint\"><b>Hint:</b> Think about the asymmetric growth resulting from a single missing lateral half of a vertebra.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A 48-year-old female presents with progressive coarse facial features, enlargement of her lower jaw (prognathism), and increasing shoe size. Laboratory testing shows elevated serum IGF-1 levels secondary to a pituitary growth hormone-secreting adenoma. Why has bone enlargement occurred primarily in her hands, feet, and face rather than increasing her overall height?",
"html": true,
"chtml": true,
"c": [
"Reactivated FGFR3 signaling blocks linear chondrocyte stacking in adults",
"High IGF-1 levels induce chondrocyte apoptosis in the resting zone of long bones",
"Excess GH selectively stimulates intramembranous ossification while suppressing endochondral bone",
"Epiphyseal plates are closed, limiting further bone growth to appositional growth from the periosteum"
],
"a": 3,
"eh": "<p>In adults with closed growth plates, excess GH/IGF-1 cannot increase bone length and instead stimulates appositional periosteal thickening (acromegaly).</p><p class=\"nbhint\"><b>Hint:</b> Differentiate between linear endochondral plate growth and width-wise periosteal expansion.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A child born to a mother who ingested thalidomide between gestational days 24 and 36 presents with severe phocomelia, where the hands and feet are attached close to the trunk. What embryonic event was directly disrupted during this critical window?",
"html": true,
"chtml": true,
"c": [
"Limb bud initiation and early proximal-distal outgrowth",
"Medial and lateral limb axis rotation",
"Myotome migration into dorsal and ventral masses",
"Interdigital soft tissue apoptosis"
],
"a": 0,
"eh": "<p>Limb buds emerge late in week 4 (days 24-28); thalidomide disrupts AER signaling during this vulnerable window, causing severe reduction defects (phocomelia/amelia).</p><p class=\"nbhint\"><b>Hint:</b> Consider the key developmental window (weeks 4 to 8) when early limb buds first pop out and extend.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "A newborn presents with severe dry, scaly skin, sparse hair, total absence of sweat glands (anhidrosis), and delayed eruption of conical teeth. What is the embryonic origin of the structures affected in this patient?",
"html": true,
"chtml": true,
"c": [
"Neural crest mesenchyme",
"Somatic lateral plate mesoderm",
"Paraxial mesoderm",
"Surface ectoderm"
],
"a": 3,
"eh": "<p>Ectodermal dysplasia affects derivatives of surface ectoderm, including epidermis, sweat/sebaceous glands, hair follicles, and tooth enamel.</p><p class=\"nbhint\"><b>Hint:</b> Identify the primary germ layer that forms skin appendages, hair, nails, and enamel.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "During a routine 2-month infant developmental screening, the physician palpates the child's cranial fontanelles. Which finding regarding fontanelle closure timeline is expected in a healthy 2-month-old infant?",
"html": true,
"chtml": true,
"c": [
"Anterior fontanelle is fully closed; posterior fontanelle remains open until 2 years",
"Posterior fontanelle is closing (~2–3 months); anterior fontanelle remains open (~18–24 months)",
"Both anterior and posterior fontanelles close simultaneously at birth",
"Both anterior and posterior fontanelles remain wide open until age 5"
],
"a": 1,
"eh": "<p>The smaller triangular posterior fontanelle closes early (2-3 months), whereas the larger diamond anterior fontanelle stays open until 18-24 months for brain growth.</p><p class=\"nbhint\"><b>Hint:</b> Recall which fontanelle is larger and diamond-shaped versus smaller and triangular.</p>"
},
{
"t": "MSK Embryology · NBME Quiz 1",
"s": "An infant presents with recurrent fractures following minimal trauma, dense radiopaque 'marble-like' bones on X-ray, and anemia due to bone marrow space obliteration. A defect in osteoclasts is confirmed. What is the primary diagnosis?",
"html": true,
"chtml": true,
"c": [
"Marfan syndrome",
"Osteopetrosis",
"Achondroplasia",
"Osteogenesis imperfecta"
],
"a": 1,
"eh": "<p>Osteopetrosis stems from osteoclast dysfunction (e.g., carbonic anhydrase II defect), preventing bone resorption and resulting in dense, brittle bones.</p><p class=\"nbhint\"><b>Hint:</b> Connect osteoclast failure with the inability to resorb bone matrix, leading to solid 'stone' bones.</p>"
}
]
},
{
"course": "crs",
"subject": "Biochemistry",
"name": "CRS Biochemistry · NBME",
"prefix": "ncb1",
"note": "NBME-style questions for every CRS Biochemistry lecture · grows each lecture",
"qs": [
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A 3-year-old has a seizure after 18 hours of vomiting and poor intake. Glucose is 30 mg/dL with no urinary ketones. Echocardiography shows a dilated left ventricle. Plasma total carnitine is very low and urinary free carnitine is high. The defective protein normally does which of the following?",
"c": [
"Takes carnitine up into cells",
"Moves acyl-carnitine across the inner membrane",
"Transfers acyl groups onto carnitine",
"Oxidizes medium-chain acyl CoA",
"Imports VLCFA into peroxisomes"
],
"a": 0,
"e": "Fasting hypoglycemia with no ketones means the body could not burn fat during the 18 hours without food. Normally, fasting liver burns fatty acids for energy and turns the acetyl CoA into ketone bodies, and that energy also powers gluconeogenesis. If fatty acids cannot be oxidized, glucose is used up with nothing to spare it, and no ketones are made: hypoketotic hypoglycemia. The dilated left ventricle fits, because heart muscle relies heavily on fatty acid oxidation.\n\nLong-chain fatty acids need carnitine to enter mitochondria. The clue that points to which step is broken is the carnitine pattern: very low plasma carnitine but high free carnitine in the urine. The body is losing carnitine through the kidney. The OCTN2 transporter (SLC22A5) is the plasma membrane carrier that takes carnitine into cells, including the kidney tubule cells that reabsorb filtered carnitine. When OCTN2 is defective, filtered carnitine is wasted in urine, plasma levels fall, and muscle and heart cannot take up what is left. This is primary carnitine deficiency, and it responds well to oral carnitine.\n\nTakeaway: Low plasma carnitine with high urinary carnitine = OCTN2 defect (primary carnitine deficiency).",
"w": [
"",
"A translocase defect traps acyl-carnitine outside the matrix but does not cause urinary carnitine wasting.",
"A CPT I defect raises, rather than lowers, plasma carnitine because carnitine is not used.",
"MCAD deficiency causes hypoketotic hypoglycemia but no carnitine wasting or cardiomyopathy.",
"VLCFA import into peroxisomes is lost in adrenoleukodystrophy, which causes neurologic disease, not fasting hypoglycemia."
],
"xp": {
"ask": "The stem describes a toddler with fasting hypoglycemia, no ketones, a dilated heart, low plasma carnitine and high urinary carnitine, and asks what the defective protein normally does. It is testing the carnitine shuttle and where carnitine comes from.",
"core": "When you fast, your liver switches to burning fat. It breaks fatty acids into acetyl CoA, uses that energy to make glucose, and turns the extra acetyl CoA into ketones. If fat cannot be burned, blood sugar falls and no ketones appear.\n\nLong fatty acids need a carrier, carnitine, to get into the mitochondria where they are burned. Cells take carnitine in through a transporter called OCTN2. The kidney uses the same transporter to pull filtered carnitine back into the blood.\n\nIf OCTN2 is broken, carnitine pours out in the urine and the blood level falls. Without carnitine, the liver, muscle and heart cannot burn long-chain fat. That explains the low sugar, no ketones, weak heart and the odd urine finding.",
"pick": [
"",
"The translocase is tempting because it is part of the same shuttle. But its defect leaves carnitine trapped as acyl-carnitine; it does not make the kidney waste free carnitine.",
"CPT I is tempting because it is the first enzyme that uses carnitine. But if it fails, carnitine is not used up, so blood carnitine is normal or high.",
"MCAD is tempting because it is the most common cause of hypoketotic hypoglycemia. But it does not cause carnitine wasting in urine or a dilated heart.",
"VLCFA import is tempting because it is another fat transport step. That defect is adrenoleukodystrophy, which harms the brain and adrenals, not blood sugar."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A 22-year-old soldier develops muscle pain, weakness and dark urine after a long march without food. Serum CK is very high. He had a similar episode last year and was well in between. Which diet should he follow?",
"c": [
"High carbohydrate, low fat with MCFA",
"High fat, low carbohydrate",
"High protein with long-chain fats",
"Low carbohydrate with long fasts",
"Low carbohydrate with added carnitine"
],
"a": 0,
"e": "Muscle pain, weakness and dark urine (myoglobinuria) after prolonged exercise without food, with very high CK and normal health between episodes, is the adult form of CPT II deficiency, the most common inherited cause of recurrent rhabdomyolysis.\n\nDuring long exercise and fasting, muscle depends on long-chain fatty acids for energy. Those fatty acids must pass through the carnitine shuttle, and CPT II is the enzyme on the inner membrane that turns acyl-carnitine back into acyl CoA so it can enter β-oxidation. With CPT II deficient, the muscle runs out of fuel once glycogen is used up, its membranes break down, and myoglobin leaks out.\n\nThe diet follows from the mechanism. Avoid fasting and keep plenty of carbohydrate available, so muscle does not need to rely on fat. Keep long-chain fat low, and use medium-chain fatty acids (MCFA), which cross the inner mitochondrial membrane without carnitine, bypassing the block entirely.\n\nTakeaway: CPT II deficiency: avoid fasting, high carbohydrate, low long-chain fat, with MCFA as the fat source.",
"w": [
"",
"A high-fat, low-carbohydrate diet forces muscle to rely on the long-chain fat it cannot burn.",
"Long-chain fats are exactly what cannot pass the CPT II block.",
"Long fasts trigger episodes by forcing reliance on fatty acid oxidation.",
"Carnitine does not bypass a CPT II defect, and low carbohydrate still forces fat use."
],
"xp": {
"ask": "The stem describes repeated episodes of muscle breakdown after long exercise without food in a young man, and asks which diet he should follow. It is testing CPT II deficiency and how medium-chain fats bypass the carnitine shuttle.",
"core": "During a long march without food, muscles run through their stored sugar and then burn fat. Long fat chains need the carnitine shuttle to get into the mitochondria. The last step is CPT II, which hands the fatty acid over for burning.\n\nIf CPT II is weak, the muscle cannot use fat. Once the sugar runs out, the muscle runs out of energy, breaks down, and releases myoglobin and CK. That gives muscle pain and dark urine.\n\nThe fix is to keep sugar available: eat often, eat plenty of carbohydrate and avoid long fasts. Medium-chain fats are useful because they slip into mitochondria without carnitine, bypassing the broken step.",
"pick": [
"",
"High fat, low carbohydrate is tempting if you think extra fat fuel helps. But this patient cannot burn long-chain fat, so it makes the problem worse.",
"High protein with long-chain fat is tempting as a 'strong muscle' diet. But long-chain fats are the fuel he cannot use.",
"Low carbohydrate with long fasts is the exact situation that triggered his episodes.",
"Added carnitine is tempting because the shuttle involves carnitine. But carnitine is not missing; the enzyme after it is."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A drug inhibits hepatic acetyl CoA carboxylase, the enzyme that forms malonyl CoA. What happens to fatty acid oxidation?",
"c": [
"Rises, as CPT I is released from inhibition",
"Falls, as CPT I becomes more strongly inhibited",
"Rises, as thiolase is directly activated",
"Falls, as acetyl CoA builds up and blocks thiolase",
"Unchanged, as CPT I is not regulated by malonyl CoA"
],
"a": 0,
"e": "The cell has to stop itself from making fatty acids and burning them at the same time. The signal that keeps the two apart is malonyl CoA.\n\nAcetyl CoA carboxylase (ACC) makes malonyl CoA, the first committed step of fatty acid synthesis. Malonyl CoA also inhibits CPT I, the enzyme on the outer mitochondrial membrane that attaches fatty acyl groups to carnitine so they can enter the mitochondria for β-oxidation. So when the cell is making fat (fed state, insulin high), malonyl CoA is high and fatty acid oxidation is switched off.\n\nA drug that inhibits ACC lowers malonyl CoA. CPT I is released from inhibition, more long-chain fatty acyl CoA enters mitochondria, and β-oxidation increases. The same thing happens naturally in fasting, when glucagon and AMPK inactivate ACC.\n\nTakeaway: Malonyl CoA inhibits CPT I; lowering it (ACC inhibition, fasting, AMPK) increases fatty acid oxidation.",
"w": [
"",
"Less malonyl CoA means less, not more, inhibition of CPT I.",
"Thiolase is not directly activated by lower malonyl CoA; the control point is CPT I.",
"Acetyl CoA does not build up and block thiolase as a result of ACC inhibition.",
"CPT I is the main target of malonyl CoA, so oxidation does change."
],
"xp": {
"ask": "The question asks what happens to fatty acid oxidation when a drug blocks acetyl CoA carboxylase in the liver. It is testing the malonyl CoA switch between fat synthesis and fat burning.",
"core": "A liver cell should not build fat and burn fat at the same time. It uses one molecule, malonyl CoA, as the switch.\n\nAcetyl CoA carboxylase makes malonyl CoA, the first building block for new fatty acids. Malonyl CoA also blocks CPT I, the gate that lets fatty acids into the mitochondria to be burned. So when the cell is building fat, the burning gate is closed.\n\nBlock acetyl CoA carboxylase and malonyl CoA falls. The gate opens, fatty acids flow into the mitochondria, and fat burning goes up.",
"pick": [
"",
"This gets the direction backward. Less malonyl CoA takes the brake off CPT I.",
"Thiolase is tempting because it is a β-oxidation enzyme. But malonyl CoA does not control thiolase; it controls entry at CPT I.",
"This invents a feedback loop. Blocking fat synthesis does not cause acetyl CoA to block thiolase.",
"Unchanged is tempting if you forget the link between the two pathways. Malonyl CoA is the main regulator of CPT I."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A child develops vomiting and severe hypoglycemia after eating unripe ackee. The toxin blocks the same enzyme that is deficient in which inherited disorder?",
"c": [
"CPT II deficiency",
"MCAD deficiency",
"X-linked adrenoleukodystrophy",
"Adult Refsum disease",
"Zellweger syndrome"
],
"a": 1,
"e": "Unripe ackee fruit contains hypoglycin A. Its metabolite inactivates medium- and short-chain acyl CoA dehydrogenases, the first enzymes of each β-oxidation turn for shorter fatty acids. This is Jamaican vomiting sickness.\n\nWith these dehydrogenases blocked, fatty acids cannot be fully oxidized. The liver cannot make ketones, and without energy from fat it cannot sustain gluconeogenesis, so glucose falls: hypoketotic hypoglycemia. Unused medium-chain fatty acids are diverted to ω-oxidation in the ER, producing dicarboxylic acids that appear in the urine.\n\nThat is the same picture as inherited medium-chain acyl CoA dehydrogenase (MCAD) deficiency, the most common inherited fatty acid oxidation disorder, which presents with hypoketotic hypoglycemia, vomiting and lethargy during fasting or illness.\n\nTakeaway: Hypoglycin of unripe ackee blocks MCAD, mimicking MCAD deficiency.",
"w": [
"CPT II deficiency affects acyl-carnitine conversion and typically causes muscle breakdown, not ackee-like poisoning.",
"",
"X-linked adrenoleukodystrophy is a peroxisomal VLCFA transport defect, unrelated to ackee.",
"Adult Refsum disease is an α-oxidation defect causing phytanic acid build-up.",
"Zellweger syndrome is a failure to form peroxisomes, unrelated to acyl CoA dehydrogenases."
],
"xp": {
"ask": "The stem describes vomiting and severe hypoglycemia after eating unripe ackee, and asks which inherited disorder affects the same enzyme. It is testing hypoglycin toxicity.",
"core": "Unripe ackee contains a toxin called hypoglycin. Once metabolized, it disables the enzymes that start each round of fat burning for medium and short fatty acids, the medium-chain and short-chain acyl CoA dehydrogenases.\n\nWithout them, the liver cannot finish burning fat. It cannot make ketones and cannot make enough glucose, so blood sugar crashes without ketones.\n\nChildren born without the medium-chain enzyme, MCAD deficiency, have exactly the same problem during fasting or illness. So ackee poisoning is like a temporary, chemical MCAD deficiency.",
"pick": [
"CPT II deficiency is tempting as another fat-burning defect. But it involves a different step and usually causes muscle breakdown in adults.",
"",
"Adrenoleukodystrophy is tempting because it involves fatty acids. But it is a peroxisome transport problem with very long chains, and it causes brain and adrenal disease.",
"Refsum disease is tempting as another fat oxidation disorder. It involves α-oxidation of phytanic acid, not the acyl CoA dehydrogenases.",
"Zellweger syndrome is tempting as a fat metabolism disease. It is a failure to make peroxisomes, with problems from birth."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A 70-year-old strict vegan has paresthesias and a macrocytic anemia. Which urinary compound is most likely increased?",
"c": [
"Phytanic acid",
"Dicarboxylic acids",
"Orotic acid",
"Homogentisic acid",
"Methylmalonic acid"
],
"a": 4,
"e": "A strict vegan for many years risks vitamin B12 deficiency, since B12 comes only from animal foods. Paresthesias and a macrocytic anemia are its two classic effects.\n\nB12 is a cofactor for two enzymes. Methionine synthase uses methylcobalamin to convert homocysteine to methionine; its failure causes megaloblastic anemia (by trapping folate) and raises homocysteine. Methylmalonyl CoA mutase uses adenosylcobalamin to convert L-methylmalonyl CoA to succinyl CoA in the propionate pathway. When it fails, methylmalonyl CoA accumulates and is converted to methylmalonic acid, which spills into the urine. The abnormal fatty acids that build up are thought to damage myelin, contributing to the neuropathy.\n\nMethylmalonic acid is the marker that distinguishes B12 deficiency from folate deficiency: both raise homocysteine, but only B12 deficiency raises MMA.\n\nTakeaway: B12 deficiency raises methylmalonic acid (mutase) and homocysteine (methionine synthase).",
"w": [
"Phytanic acid accumulates in Refsum disease, from a defect in α-oxidation.",
"Dicarboxylic acids rise in MCAD deficiency, from ω-oxidation of unused fatty acids.",
"Orotic acid rises in urea cycle (OTC) defects and orotic aciduria, not B12 deficiency.",
"Homogentisic acid accumulates in alkaptonuria, a tyrosine metabolism defect.",
""
],
"xp": {
"ask": "The stem describes an elderly strict vegan with tingling and a large-cell anemia, and asks which urinary compound rises. It is testing the role of vitamin B12 in the propionate pathway.",
"core": "Vitamin B12 comes only from animal foods, so long-term strict vegans can run short. B12 helps two enzymes.\n\nOne makes methionine from homocysteine. When it fails, folate gets stuck in an unusable form, DNA synthesis slows and red cells grow large: macrocytic anemia.\n\nThe other enzyme, methylmalonyl CoA mutase, turns methylmalonyl CoA into succinyl CoA, the last step in handling odd-chain fats and some amino acids. Without B12, methylmalonyl CoA piles up and appears in urine as methylmalonic acid. That build-up also harms nerves, causing tingling. Folate deficiency causes a similar anemia, but without the methylmalonic acid.",
"pick": [
"Phytanic acid is tempting as a fatty acid that builds up with a diet link. It comes from dairy and ruminant fat and accumulates in Refsum disease, not B12 deficiency.",
"Dicarboxylic acids are tempting because they also appear in urine with fat oxidation problems. They point to MCAD deficiency, not B12.",
"Orotic acid is tempting as another urinary organic acid. It rises in urea cycle and pyrimidine synthesis defects.",
"Homogentisic acid is tempting because it appears in urine and is a classic exam answer. It belongs to alkaptonuria.",
""
]
},
"fig": [
"figs/lib/propionate-pathway.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "An infant has methylmalonic aciduria from a mutase defect. Restricting which amino acids would reduce flux into the blocked step?",
"c": [
"Lysine and methionine",
"Phenylalanine and tyrosine",
"Glycine and serine",
"Leucine and lysine",
"Valine and isoleucine"
],
"a": 4,
"e": "Methylmalonyl CoA mutase sits near the end of the propionate pathway: propionyl CoA → D-methylmalonyl CoA → L-methylmalonyl CoA → succinyl CoA. To reduce the build-up behind a mutase block, you reduce what feeds into propionyl CoA.\n\nPropionyl CoA comes from odd-chain fatty acids, cholesterol side chains, and four amino acids: valine, isoleucine, methionine and threonine (remembered as VOMIT, with odd-chain fatty acids). Of the choices, valine and isoleucine are the pair that both feed this pathway. Treatment combines a diet low in these amino acids with enough total protein for growth, plus a B12 trial in case the defect is B12-responsive.\n\nLeucine and lysine are purely ketogenic, entering as acetyl CoA or acetoacetate, so they do not feed propionyl CoA.\n\nTakeaway: Valine, isoleucine, methionine, threonine and odd-chain fatty acids feed propionyl CoA; restrict them in methylmalonic acidemia.",
"w": [
"Lysine is purely ketogenic and does not feed propionyl CoA, though methionine does.",
"Phenylalanine and tyrosine are restricted in PKU, not methylmalonic acidemia.",
"Glycine and serine do not enter the propionate pathway.",
"Leucine and lysine are the purely ketogenic amino acids and do not form propionyl CoA.",
""
],
"xp": {
"ask": "The stem describes an infant with methylmalonic acidemia from a mutase defect, and asks which amino acids to restrict. It is testing which amino acids feed into propionyl CoA.",
"core": "The mutase turns methylmalonyl CoA into succinyl CoA. If it is broken, everything upstream piles up. To ease that pile-up, you cut down on what flows in.\n\nWhat flows in starts as propionyl CoA, a three-carbon molecule. It comes from odd-chain fatty acids and from the breakdown of four amino acids: valine, isoleucine, methionine and threonine. A memory aid is VOMIT, adding odd-chain fats.\n\nSo the diet limits those amino acids. Valine and isoleucine are the pair in the choices that both feed the pathway.",
"pick": [
"Lysine and methionine is tempting because methionine is one of the right amino acids. But lysine is not; it breaks down to acetyl CoA, not propionyl CoA.",
"Phenylalanine and tyrosine are tempting because they are the famous diet restriction in PKU. They do not feed the propionate pathway.",
"Glycine and serine are tempting as simple amino acids. They do not form propionyl CoA.",
"Leucine and lysine are tempting because leucine is a branched-chain amino acid like valine and isoleucine. But leucine and lysine are purely ketogenic and skip this pathway.",
""
]
},
"fig": [
"figs/lib/propionate-pathway.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A boy has high plasma VLCFA but normal plasmalogens and normal numbers of peroxisomes. Which disorder is most likely?",
"c": [
"Classic Zellweger syndrome",
"X-linked adrenoleukodystrophy",
"Infantile Refsum disease",
"Adult-onset Refsum disease",
"Medium-chain acyl CoA dehydrogenase deficiency"
],
"a": 1,
"e": "Very long-chain fatty acids (VLCFA, C22 and longer) are too long for mitochondria and are first shortened by β-oxidation in peroxisomes. To get into the peroxisome, they need an ATP-binding cassette transporter called ALDP, encoded by ABCD1 on the X chromosome.\n\nA high plasma VLCFA level tells you peroxisomal β-oxidation is failing. The other two findings tell you why. Normal numbers of peroxisomes and normal plasmalogens (ether lipids whose synthesis begins in peroxisomes) mean the peroxisomes themselves are present and working. Only one function is lost: VLCFA import. That isolated defect is X-linked adrenoleukodystrophy, which causes progressive demyelination and adrenal insufficiency, typically in boys.\n\nIn Zellweger syndrome and infantile Refsum disease, peroxisomes fail to form, so every peroxisomal function fails, including plasmalogen synthesis.\n\nTakeaway: High VLCFA with normal plasmalogens and normal peroxisomes = X-linked adrenoleukodystrophy (ABCD1/ALDP).",
"w": [
"Zellweger syndrome lacks peroxisomes, so plasmalogens would be low.",
"",
"Infantile Refsum disease is a peroxisome biogenesis disorder with low plasmalogens.",
"Adult Refsum disease raises phytanic acid, not VLCFA.",
"MCAD deficiency affects medium-chain fatty acids in mitochondria, not VLCFA."
],
"xp": {
"ask": "The stem describes a boy with high very long-chain fatty acids but normal plasmalogens and normal peroxisome numbers, and asks for the diagnosis. It is testing how to separate peroxisomal disorders.",
"core": "Peroxisomes are small organelles that do several jobs, including shortening very long fatty acids and starting the synthesis of plasmalogens, special membrane lipids.\n\nIf the peroxisomes are missing altogether, as in Zellweger syndrome, all of those jobs fail: very long fatty acids build up and plasmalogens fall.\n\nThis boy has normal peroxisomes and normal plasmalogens, so the organelle works. Only the very long fatty acids pile up. That means just their entry into the peroxisome is broken: the ALDP transporter, encoded on the X chromosome. That is X-linked adrenoleukodystrophy.",
"pick": [
"Zellweger syndrome is tempting as the classic peroxisome disease with high VLCFA. But without peroxisomes, plasmalogens would also be low.",
"",
"Infantile Refsum disease is tempting because it also raises VLCFA. It belongs to the same peroxisome-formation group as Zellweger, so plasmalogens fall.",
"Adult Refsum disease is tempting as a peroxisomal disease. But it raises phytanic acid, not VLCFA.",
"MCAD deficiency is tempting as the common fatty acid oxidation disorder. It affects mitochondria and medium chains, not very long ones."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "An adult has high plasma phytanic acid with normal VLCFA and normal plasmalogens. Which pathway is defective?",
"c": [
"β-Oxidation in mitochondria",
"ω-Oxidation in the ER",
"α-Oxidation in peroxisomes",
"β-Oxidation in peroxisomes",
"Carnitine shuttle transport"
],
"a": 2,
"e": "Phytanic acid is a branched-chain fatty acid from dairy, ruminant fat and fish. It has a methyl group on carbon 3 (the β-carbon), which physically blocks β-oxidation.\n\nSo it is first handled by α-oxidation in peroxisomes. Phytanoyl CoA hydroxylase removes one carbon from the carboxyl end, producing pristanic acid, which now has its methyl group in a position β-oxidation can tolerate.\n\nA high phytanic acid with normal VLCFA and plasmalogens means peroxisomes are present and doing their other jobs, but α-oxidation is broken: adult Refsum disease, from phytanoyl CoA hydroxylase deficiency. It causes retinitis pigmentosa, peripheral neuropathy, ataxia and ichthyosis, and is treated by restricting dietary phytanic acid.\n\nTakeaway: High phytanic acid with normal VLCFA = peroxisomal α-oxidation defect (adult Refsum disease).",
"w": [
"Mitochondrial β-oxidation cannot act on phytanic acid at all because of its β-methyl group.",
"ω-Oxidation is a minor backup pathway; it is not the defect in Refsum disease.",
"",
"Peroxisomal β-oxidation handles VLCFA, which are normal here.",
"The carnitine shuttle does not handle phytanic acid, and its defects cause hypoglycemia, not phytanic acid build-up."
],
"xp": {
"ask": "The stem describes high phytanic acid with normal very long-chain fatty acids and normal plasmalogens, and asks which pathway is defective. It is testing α-oxidation.",
"core": "Most fatty acids are broken down two carbons at a time by β-oxidation. Phytanic acid, from dairy and red meat, has a branch sticking out at exactly the spot β-oxidation needs to work on, so it gets stuck.\n\nThe body solves this with α-oxidation in peroxisomes, which snips off one carbon first. That moves the branch out of the way, and β-oxidation can carry on.\n\nIf α-oxidation fails, phytanic acid builds up. VLCFA and plasmalogens are normal because the peroxisomes' other jobs still work. This is adult Refsum disease.",
"pick": [
"Mitochondrial β-oxidation is tempting because it is the main fat-burning pathway. But it cannot handle phytanic acid until α-oxidation has removed a carbon.",
"ω-Oxidation is tempting as another named pathway in the ER. It is a minor backup, used more in MCAD deficiency.",
"",
"Peroxisomal β-oxidation is tempting because Refsum disease is peroxisomal. But that pathway shortens VLCFA, which are normal here.",
"The carnitine shuttle is tempting as a fat transport step. It moves long-chain fatty acids into mitochondria; its defects cause hypoglycemia."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A patient with type 2 diabetes on a sulfonylurea has impaired fasting fatty acid oxidation. Which step is the drug most likely affecting?",
"c": [
"Activation of fatty acids to acyl CoA",
"Hydration of trans-2-enoyl CoA",
"Thiolytic cleavage by thiolase",
"Acyl transfer by CPT I and CPT II",
"Peroxisomal oxidation of VLCFA"
],
"a": 3,
"e": "Long-chain fatty acids cross into mitochondria through the carnitine shuttle. CPT I on the outer membrane moves the acyl group from CoA onto carnitine; the translocase carries acyl-carnitine across the inner membrane; and CPT II inside moves the acyl group back onto CoA for β-oxidation. These two acyl-transfer steps control how fast fatty acids can be oxidized.\n\nAs taught in the lecture, sulfonylureas can inhibit both CPT I and CPT II. Blocking these transfer steps reduces the delivery of long-chain fatty acids to the matrix, so fasting fatty acid oxidation falls. That effect also lowers the energy and ketones available during fasting, which adds to the hypoglycemic effect of the drug's main action, stimulating insulin release.\n\nThe other choices are later or separate steps in β-oxidation, none of which the drug targets.\n\nTakeaway: Sulfonylureas can inhibit CPT I and CPT II, limiting fatty acid entry into mitochondria.",
"w": [
"Activation to acyl CoA by acyl CoA synthetase happens before the shuttle and is not the drug's target.",
"Hydration of trans-enoyl CoA is the second β-oxidation step, inside the matrix, not affected by sulfonylureas.",
"Thiolytic cleavage is the last β-oxidation step and is not the drug's target.",
"",
"Peroxisomal VLCFA oxidation is separate from the mitochondrial pathway and not affected here."
],
"xp": {
"ask": "The stem describes a diabetic on a sulfonylurea with impaired fasting fat oxidation and asks which step the drug affects. It is testing the carnitine shuttle as a control point.",
"core": "Long fatty acids need a ferry to get into the mitochondria. The ferry has two enzymes: CPT I loads the fatty acid onto carnitine outside, and CPT II unloads it inside so it can be burned.\n\nThese steps limit how fast fat can be used. Sulfonylureas, the diabetes drugs that make the pancreas release insulin, can also inhibit both CPT enzymes.\n\nWith the ferry slowed, less fat reaches the mitochondria and fasting fat burning falls. That leaves less energy for glucose production and adds to the risk of low blood sugar.",
"pick": [
"Fatty acid activation is tempting because it is the first step in using fat. But sulfonylureas act on the CPT transfer steps, not on activation.",
"Hydration is tempting as one of the β-oxidation steps. It happens after the fatty acid is already inside, and the drug does not target it.",
"Thiolase is tempting as the step that releases acetyl CoA. It is not the drug's target.",
"",
"Peroxisomal oxidation is tempting as another fat-burning site. It handles very long chains and is not the pathway affected here."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A child on long-term sodium valproate has fasting hypoketotic hypoglycemia and low plasma carnitine. Which is the best classification?",
"c": [
"Primary carnitine deficiency",
"Carnitine palmitoyltransferase II deficiency",
"Secondary carnitine deficiency",
"Medium-chain acyl CoA dehydrogenase deficiency",
"Methylmalonic aciduria"
],
"a": 2,
"e": "Hypoketotic hypoglycemia during fasting means the liver could not oxidize fatty acids. Low plasma carnitine shows that the shuttle lacks its carrier. The question is why carnitine is low.\n\nPrimary carnitine deficiency comes from a genetic defect in the OCTN2 transporter. Secondary carnitine deficiency is acquired: something else drains or blocks carnitine. Valproate is a classic cause. It is a branched-chain fatty acid that forms valproyl-carnitine, which is excreted in the urine, and it also reduces carnitine synthesis and uptake. Other causes of secondary deficiency are organic acidemias, dialysis, liver disease and malnutrition.\n\nHere the child has a clear acquired cause, a long-term drug known to deplete carnitine, so the best classification is secondary carnitine deficiency. Carnitine supplementation is often given with valproate for this reason.\n\nTakeaway: Valproate causes secondary (acquired) carnitine deficiency.",
"w": [
"Primary carnitine deficiency is genetic (OCTN2); here a drug explains the low carnitine.",
"CPT II deficiency is genetic and usually raises acylcarnitines without being drug-induced.",
"",
"MCAD deficiency is inherited and is not caused by valproate.",
"Methylmalonic aciduria is a propionate pathway disorder, not a carnitine classification."
],
"xp": {
"ask": "The stem describes a child on long-term valproate with hypoketotic hypoglycemia and low carnitine, and asks how to classify it. It is testing primary versus secondary carnitine deficiency.",
"core": "Carnitine deficiency can be inherited or acquired. Inherited, or primary, comes from a faulty carnitine transporter. Acquired, or secondary, comes from something else using up or wasting carnitine.\n\nValproate, an anti-seizure drug, is a fatty acid itself. It binds to carnitine and the combination is lost in the urine. Over time this drains the body's carnitine.\n\nWithout enough carnitine, the liver cannot burn fat during fasting, so blood sugar drops and ketones are low. Since a drug caused it, it is secondary carnitine deficiency.",
"pick": [
"Primary deficiency is tempting because the carnitine is low and the symptoms match. But primary means genetic, and here a drug is the clear cause.",
"CPT II deficiency is tempting as another carnitine shuttle problem. It is genetic and not caused by medication.",
"",
"MCAD deficiency is tempting because it causes the same hypoketotic hypoglycemia. But it is inherited, not caused by valproate.",
"Methylmalonic aciduria is tempting because it can also lower carnitine. But it is a separate inherited disorder, not a way of classifying carnitine deficiency."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "Which set of findings (glucose, ketones, ammonia) fits an MCAD crisis?",
"c": [
"Low, high, high",
"Low, low, high",
"High, low, normal",
"Low, high, normal",
"Normal, low, low"
],
"a": 1,
"e": "In MCAD deficiency, fatty acids cannot be fully oxidized during fasting. Three abnormalities follow, each with its own reason.\n\nGlucose is low. Gluconeogenesis needs energy (ATP and NADH) that normally comes from fatty acid oxidation, and without fat to burn, tissues keep using glucose, so it runs out.\n\nKetones are low. Ketone bodies are made from the acetyl CoA produced by β-oxidation. With β-oxidation blocked, there is little acetyl CoA to make them.\n\nAmmonia is high. The first step of the urea cycle (carbamoyl phosphate synthetase I) needs N-acetylglutamate as an activator, made from acetyl CoA and glutamate. Low acetyl CoA means low N-acetylglutamate, a sluggish urea cycle and rising ammonia.\n\nTakeaway: MCAD crisis = low glucose, low ketones, high ammonia.",
"w": [
"High ketones would mean fatty acid oxidation is working.",
"",
"Glucose is low, not high, in an MCAD crisis.",
"High ketones would point to normal fasting physiology, not MCAD deficiency.",
"Glucose falls and ammonia rises in an MCAD crisis."
],
"xp": {
"ask": "The question asks which glucose, ketone and ammonia pattern fits an MCAD crisis. It is testing the consequences of blocked fatty acid oxidation.",
"core": "During a fast, the liver burns fat. That fat-burning does three useful things at once: it powers glucose production, it makes acetyl CoA for ketones, and that acetyl CoA helps switch on the urea cycle.\n\nIn MCAD deficiency, fat burning stalls. So glucose production slows and blood sugar falls. Little acetyl CoA is made, so ketones stay low. And without acetyl CoA, the activator of the urea cycle's first enzyme is not made, so ammonia builds up.\n\nLow sugar, low ketones, high ammonia.",
"pick": [
"High ketones is tempting because fasting normally raises ketones. In MCAD deficiency fat cannot be burned, so ketones stay low.",
"",
"High glucose is tempting if you think the body saves glucose when fat cannot be used. In fact the opposite happens: glucose is used up.",
"This is the normal fasting pattern with high ketones. MCAD deficiency is defined by the failure to make ketones.",
"Normal glucose and low ammonia miss the two most dangerous findings of a crisis."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "Compared with the mitochondrial pathway, why does the first step of peroxisomal β-oxidation yield less ATP?",
"c": [
"It uses NAD+ instead of FAD as cofactor",
"It needs carnitine to enter the organelle",
"It skips the hydratase step",
"It produces propionyl CoA",
"Its FADH2 passes electrons to O2"
],
"a": 4,
"e": "Peroxisomes shorten very long-chain fatty acids by β-oxidation, using the same four reactions as mitochondria. The first step is where they differ.\n\nIn mitochondria, acyl CoA dehydrogenase passes electrons from the fatty acid to FAD, making FADH₂, which hands its electrons to the electron transport chain at coenzyme Q. That flow pumps protons and makes ATP (about 1.5 per FADH₂).\n\nIn peroxisomes, the first enzyme is acyl CoA oxidase. It also uses FAD, but FADH₂ passes its electrons directly to molecular oxygen, forming hydrogen peroxide (H₂O₂), which catalase breaks down. No electron transport chain is involved, so no protons are pumped and no ATP is made from that step; the energy is lost as heat.\n\nTakeaway: Peroxisomal acyl CoA oxidase passes electrons from FADH₂ straight to O₂ (forming H₂O₂), so that step yields no ATP.",
"w": [
"The peroxisomal first step uses FAD, like the mitochondrial one, not NAD⁺.",
"VLCFA enter peroxisomes via ALDP, not carnitine, and entry does not determine ATP yield.",
"Peroxisomal β-oxidation includes a hydration step.",
"Propionyl CoA comes from odd-chain fatty acids in any pathway and is unrelated to this step.",
""
],
"xp": {
"ask": "The question asks why the first step of peroxisomal β-oxidation gives less ATP than the mitochondrial version. It is testing where the electrons from FADH₂ go.",
"core": "In mitochondria, the first step of fat burning removes electrons from the fatty acid and loads them onto FAD, making FADH₂. FADH₂ then passes those electrons into the electron transport chain, which uses them to make ATP.\n\nPeroxisomes run the same reaction with a different enzyme, acyl CoA oxidase. Its FADH₂ hands the electrons straight to oxygen, making hydrogen peroxide. There is no electron transport chain in peroxisomes, so those electrons make no ATP.\n\nThe energy is simply released as heat, and the peroxide is broken down by catalase.",
"pick": [
"NAD⁺ is tempting because other dehydrogenase steps use it. But the first step uses FAD in both organelles.",
"Carnitine is tempting because it controls mitochondrial entry. Peroxisomes use a different transporter, and entry is not why the ATP yield is lower.",
"Skipping hydration is tempting if you think peroxisomes take a shortcut. They use all four steps.",
"Propionyl CoA is tempting as a less useful product. It comes from odd-chain fatty acids, not from the first oxidation step.",
""
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "In MCAD deficiency, which urinary marker reflects backed-up substrate bound to carnitine?",
"c": [
"Free carnitine without acyl groups",
"Long-chain acylcarnitines",
"Methylmalonic acid",
"Medium-chain acylcarnitines",
"Phytanic and pristanic acids"
],
"a": 3,
"e": "In MCAD deficiency, medium-chain fatty acids (C6–C12) are partly oxidized down to the medium-chain length and then stop. Their acyl CoA esters build up in the mitochondria.\n\nThe cell relieves the build-up by transferring those acyl groups onto carnitine, forming medium-chain acylcarnitines such as octanoylcarnitine (C8). Acylcarnitines can leave the cell, so they appear in the blood and urine. This is the basis of newborn screening: tandem mass spectrometry of a blood spot shows elevated C8 acylcarnitine. Because carnitine is used up in this way, free carnitine falls.\n\nOther urinary markers in MCAD deficiency include dicarboxylic acids from ω-oxidation and acylglycines, but the acylcarnitine is the one that reflects substrate bound to carnitine.\n\nTakeaway: MCAD deficiency raises medium-chain acylcarnitines (C8), the newborn screening marker.",
"w": [
"Free carnitine falls, not rises, because it is used up binding the excess acyl groups.",
"Long-chain acylcarnitines rise in long-chain or CPT II defects.",
"Methylmalonic acid rises in B12 deficiency or mutase defects.",
"",
"Phytanic and pristanic acids rise in peroxisomal α-oxidation disorders."
],
"xp": {
"ask": "The question asks which urinary marker in MCAD deficiency reflects the backed-up substrate bound to carnitine. It is testing how acylcarnitines are used for diagnosis.",
"core": "In MCAD deficiency, fatty acids are burned down until they are medium length, and then the process stops. Medium-chain pieces pile up inside the mitochondria.\n\nThe cell offloads them by attaching them to carnitine. These medium-chain acylcarnitines can leave the cell and show up in blood and urine.\n\nThat is how newborn screening finds MCAD deficiency: a blood spot test showing high medium-chain acylcarnitines, especially the eight-carbon one.",
"pick": [
"Free carnitine is tempting because carnitine is involved. But it is used up binding the stuck fatty acids, so it falls.",
"Long-chain acylcarnitines are tempting as the same kind of marker. But they point to long-chain defects, not medium-chain.",
"Methylmalonic acid is tempting as a classic urinary organic acid. It belongs to B12 deficiency.",
"",
"Phytanic and pristanic acids are tempting as fatty acid markers. They point to peroxisome disorders like Refsum disease."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A fasting infant has hypoketotic hypoglycemia and hepatomegaly with no muscle or heart involvement. Which enzyme is most likely deficient?",
"c": [
"CPT II",
"OCTN2",
"ALDP",
"CPT I",
"Acyl CoA oxidase"
],
"a": 3,
"e": "There are two forms of CPT I: a liver form and a muscle/heart form, coded by different genes. CPT I deficiency usually affects the liver isoform.\n\nWhen liver CPT I is missing, long-chain fatty acids cannot enter liver mitochondria during fasting. The liver cannot make ketones or fuel gluconeogenesis, so the infant develops hypoketotic hypoglycemia, and unused fat is stored in the liver, enlarging it. Muscle and heart keep their own CPT I isoform, so they are spared: no cardiomyopathy, no rhabdomyolysis.\n\nThat organ pattern separates CPT I deficiency from the others. CPT II and OCTN2 defects affect muscle and heart as well as liver. Plasma carnitine is typically normal or high in CPT I deficiency, because carnitine is not being used.\n\nTakeaway: Hypoketotic hypoglycemia with hepatomegaly but no muscle or heart disease suggests liver CPT I deficiency.",
"w": [
"CPT II deficiency affects muscle (rhabdomyolysis) and, in severe forms, the heart.",
"OCTN2 deficiency causes cardiomyopathy and low plasma carnitine.",
"ALDP is the peroxisomal VLCFA transporter in adrenoleukodystrophy.",
"",
"Acyl CoA oxidase is a peroxisomal enzyme; its deficiency causes neurologic disease."
],
"xp": {
"ask": "The stem describes an infant with fasting hypoketotic hypoglycemia and an enlarged liver, but no muscle or heart problems, and asks which enzyme is deficient. It is testing how organ involvement distinguishes fat oxidation disorders.",
"core": "Liver and muscle both burn fat, but they use slightly different versions of the gate enzyme CPT I. The liver has its own form.\n\nIf the liver form is missing, the liver cannot burn fat during fasting. Blood sugar falls, no ketones are made, and the unburned fat builds up in the liver, making it big. Muscle and heart use a different CPT I, so they keep working.\n\nOther defects like CPT II or the carnitine transporter usually damage muscle or heart too, which this infant does not have.",
"pick": [
"CPT II is tempting because it is in the same shuttle. But its deficiency typically causes muscle breakdown and can affect the heart.",
"OCTN2 is tempting because it also causes hypoketotic hypoglycemia. But it typically causes a weak, dilated heart and low blood carnitine.",
"ALDP is tempting as a fatty acid transporter. It moves very long chains into peroxisomes and causes brain disease when broken.",
"",
"Acyl CoA oxidase is tempting as a fat oxidation enzyme. It works in peroxisomes, and its defect causes neurologic disease, not fasting hypoglycemia."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A tracer shows that the last three carbons of a dietary odd-chain fatty acid end up in the citric acid cycle. Through which intermediate do they enter?",
"c": [
"Acetyl CoA",
"Oxaloacetate",
"Succinyl CoA",
"Malonyl CoA",
"Fumarate"
],
"a": 2,
"e": "β-Oxidation removes two carbons at a time from a fatty acid as acetyl CoA. An even-chain fatty acid ends as acetyl CoA. An odd-chain fatty acid ends with a three-carbon piece: propionyl CoA.\n\nPropionyl CoA cannot enter the TCA cycle as acetyl CoA. It takes a separate route. Propionyl CoA carboxylase (biotin-dependent) adds CO₂ to make D-methylmalonyl CoA. An epimerase converts that to L-methylmalonyl CoA. Methylmalonyl CoA mutase (B12-dependent) rearranges the carbon skeleton into succinyl CoA, a TCA cycle intermediate.\n\nBecause succinyl CoA can be converted to oxaloacetate and then glucose, the last three carbons of odd-chain fatty acids are the only part of fat that can be used for net glucose synthesis.\n\nTakeaway: Odd-chain fatty acids → propionyl CoA → methylmalonyl CoA → succinyl CoA (biotin, then B12).",
"w": [
"Acetyl CoA is the product of the two-carbon units, not the final three carbons.",
"Oxaloacetate is downstream of succinyl CoA in the cycle, not the entry point.",
"",
"Malonyl CoA is the building block of fatty acid synthesis, not a breakdown product.",
"Fumarate is a later cycle intermediate; the three carbons enter earlier, as succinyl CoA."
],
"xp": {
"ask": "The question asks where the last three carbons of an odd-chain fatty acid enter the citric acid cycle. It is testing the propionate pathway.",
"core": "Fat burning chops a fatty acid two carbons at a time. An even-numbered chain ends neatly. An odd-numbered chain leaves a three-carbon piece at the end, called propionyl CoA.\n\nThe body converts that three-carbon piece in three steps: add a carbon with a biotin enzyme, flip its shape, and rearrange it with a B12 enzyme. The result is succinyl CoA, which joins the citric acid cycle.\n\nThis is also why odd-chain fatty acids are the only fats that can make a little new glucose.",
"pick": [
"Acetyl CoA is tempting because it is how most fat enters the cycle. But it carries two carbons; the three-carbon end takes a different path.",
"Oxaloacetate is tempting because it is where acetyl CoA joins the cycle. The propionate pathway enters earlier, as succinyl CoA.",
"",
"Malonyl CoA is tempting because the names sound alike. Malonyl CoA builds fat; methylmalonyl CoA is the breakdown intermediate.",
"Fumarate is tempting as a nearby cycle intermediate. The three carbons enter as succinyl CoA, one step earlier."
]
},
"fig": [
"figs/lib/propionate-pathway.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "A 30-year-old man eats a large carbohydrate meal. In his hepatocytes, acetyl-CoA formed in the mitochondria is used for fatty acid synthesis in the cytosol. Which enzyme releases acetyl-CoA in the cytosol?",
"c": [
"ATP-citrate lyase",
"Citrate synthase",
"Pyruvate dehydrogenase",
"Carnitine acyltransferase I",
"Acetyl-CoA carboxylase"
],
"a": 0,
"e": "After a big carbohydrate meal, the liver turns excess glucose into fat. Glucose is broken down to pyruvate, and pyruvate dehydrogenase converts it to acetyl CoA inside the mitochondria. But fatty acids are built in the cytosol, and acetyl CoA cannot cross the inner mitochondrial membrane.\n\nThe solution is the citrate shuttle. In the mitochondria, citrate synthase joins acetyl CoA to oxaloacetate, forming citrate. When the cell is well fed and ATP is high, the TCA cycle slows (isocitrate dehydrogenase is inhibited), so citrate builds up and is exported to the cytosol by the citrate transporter. In the cytosol, ATP-citrate lyase splits citrate back into acetyl CoA and oxaloacetate, using ATP. That acetyl CoA is now available for acetyl CoA carboxylase and fatty acid synthase.\n\nThe leftover oxaloacetate is reduced to malate and then converted by malic enzyme to pyruvate, generating NADPH for fatty acid synthesis.\n\nTakeaway: Acetyl CoA leaves the mitochondria as citrate; ATP-citrate lyase releases it in the cytosol.",
"w": [
"",
"Citrate synthase makes citrate in the mitochondria; it does not release acetyl CoA in the cytosol.",
"Pyruvate dehydrogenase makes acetyl CoA inside the mitochondria, not in the cytosol.",
"CPT I moves fatty acids into the mitochondria for oxidation, the opposite direction.",
"Acetyl CoA carboxylase uses cytosolic acetyl CoA; it does not release it."
],
"xp": {
"ask": "The stem describes acetyl CoA made in liver mitochondria being used for fatty acid synthesis in the cytosol, and asks which enzyme releases it in the cytosol. It is testing the citrate shuttle.",
"core": "After a big meal, the liver turns extra sugar into fat. Sugar is broken down to acetyl CoA inside the mitochondria. But fat is built outside the mitochondria, in the cytosol, and acetyl CoA cannot get through the inner mitochondrial membrane.\n\nSo the cell disguises it. Acetyl CoA is joined to oxaloacetate to make citrate, and citrate can leave the mitochondria. Once outside, an enzyme called ATP-citrate lyase splits citrate back into acetyl CoA and oxaloacetate.\n\nNow the acetyl CoA is in the right place to be built into fatty acids.",
"pick": [
"",
"Citrate synthase is tempting because it handles citrate. But it makes citrate inside the mitochondria; the question asks what releases acetyl CoA outside.",
"Pyruvate dehydrogenase is tempting because it makes acetyl CoA. But it works inside the mitochondria, which is the problem the shuttle solves.",
"CPT I is tempting because it moves fatty acids across membranes. But it carries them into the mitochondria for burning, not out.",
"Acetyl CoA carboxylase is tempting because it is the next step in fat synthesis. It uses acetyl CoA; it does not release it from citrate."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "Researchers block cytosolic malic enzyme in cultured hepatocytes. Fatty acid synthesis falls despite normal HMP shunt activity. Which shortage most directly explains this?",
"c": [
"ATP",
"NADPH",
"Acetyl-CoA",
"Biotin",
"Malonyl CoA"
],
"a": 1,
"e": "Each turn of fatty acid synthesis adds two carbons from malonyl CoA and then needs two reductions, each using NADPH. Making one palmitate (C16) takes seven turns, so 14 NADPH.\n\nThat NADPH comes from two sources in the cytosol. The HMP (pentose phosphate) shunt makes NADPH from glucose 6-phosphate. Malic enzyme makes NADPH while converting malate to pyruvate, as part of the citrate shuttle: the oxaloacetate released with acetyl CoA is reduced to malate, and malic enzyme turns malate into pyruvate plus NADPH. As taught on the slides, malic enzyme supplies about 8 of the 14 NADPH and the HMP shunt the other 6.\n\nBlocking malic enzyme removes the larger share of NADPH. Acetyl CoA, ATP and malonyl CoA are still made, but fatty acid synthase cannot carry out its reduction steps without NADPH, so synthesis falls even though the HMP shunt is working.\n\nTakeaway: Malic enzyme and the HMP shunt supply the 14 NADPH per palmitate; malic enzyme provides most of it.",
"w": [
"ATP comes mainly from mitochondrial oxidative phosphorylation, not from malic enzyme.",
"",
"Acetyl CoA supply depends on ATP-citrate lyase, not malic enzyme.",
"Biotin is a vitamin cofactor for ACC and is not made by malic enzyme.",
"Malonyl CoA is made by ACC, which does not depend on malic enzyme."
],
"xp": {
"ask": "The stem describes hepatocytes with malic enzyme blocked, whose fatty acid synthesis falls even though the HMP shunt works normally, and asks what shortage explains it. It is testing where NADPH for fat synthesis comes from.",
"core": "Building a fatty acid is a reduction process: each round adds two carbons and then uses NADPH twice to turn the new piece into a saturated chain. A palmitate needs 14 NADPH.\n\nTwo pathways in the cytosol make that NADPH. One is the HMP shunt, which runs off glucose. The other is malic enzyme, which works on the leftovers of the citrate shuttle and makes NADPH as it converts malate to pyruvate. Malic enzyme supplies the bigger share.\n\nBlock malic enzyme, and the cell is short of NADPH. Fatty acid synthase cannot finish its reduction steps, so fat synthesis falls.",
"pick": [
"ATP is tempting because synthesis uses energy. But malic enzyme makes NADPH, not ATP.",
"",
"Acetyl CoA is tempting as the building block. But it comes from citrate via ATP-citrate lyase, which is still working.",
"Biotin is tempting as a cofactor for fat synthesis. It is a vitamin the cell cannot make; malic enzyme has nothing to do with it.",
"Malonyl CoA is tempting because it is the donor for each round. It is made by acetyl CoA carboxylase, which does not need malic enzyme."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "A 6-month-old has a rash, alopecia and lactic acidosis. A deficient vitamin is a cofactor for both pyruvate carboxylase and the committed enzyme of fatty acid synthesis. Which vitamin?",
"c": [
"Thiamine",
"Biotin",
"Pantothenate",
"Niacin",
"Riboflavin"
],
"a": 1,
"e": "A rash, hair loss (alopecia) and lactic acidosis in an infant suggest biotin deficiency or, more often in infants, biotinidase deficiency, which prevents the body from recycling biotin.\n\nBiotin is the cofactor for the carboxylases, enzymes that add CO₂ to their substrate. The two named in the stem are both carboxylases. Pyruvate carboxylase converts pyruvate to oxaloacetate, the first step of gluconeogenesis and a key anaplerotic reaction. Without it, pyruvate builds up and is converted to lactate, causing lactic acidosis. Acetyl CoA carboxylase converts acetyl CoA to malonyl CoA, the committed step of fatty acid synthesis; impaired fat synthesis may contribute to the skin and hair changes. Propionyl CoA carboxylase is a third biotin enzyme.\n\nRaw egg white contains avidin, which binds biotin and can cause deficiency.\n\nTakeaway: Biotin is the cofactor for carboxylases: pyruvate, acetyl CoA and propionyl CoA carboxylase.",
"w": [
"Thiamine is the cofactor for dehydrogenases like PDH, not carboxylases.",
"",
"Pantothenate forms coenzyme A, which carries acyl groups but is not a carboxylase cofactor.",
"Niacin forms NAD⁺ for redox reactions, not carboxylations.",
"Riboflavin forms FAD for redox reactions, not carboxylations."
],
"xp": {
"ask": "The stem describes an infant with rash, hair loss and lactic acidosis, and asks which vitamin is the cofactor for both pyruvate carboxylase and acetyl CoA carboxylase. It is testing biotin.",
"core": "Some enzymes add a carbon dioxide molecule to their substrate. They are called carboxylases, and they all need the vitamin biotin to carry the CO₂.\n\nPyruvate carboxylase turns pyruvate into oxaloacetate, the first step in making new glucose. Without it, pyruvate piles up and becomes lactate, so lactic acid builds up. Acetyl CoA carboxylase makes malonyl CoA, the first step in making fat.\n\nA child who cannot use biotin, often because of a missing recycling enzyme, has both enzymes slowed, with lactic acidosis and skin and hair changes.",
"pick": [
"Thiamine is tempting because its deficiency also causes lactic acidosis. But thiamine helps dehydrogenases such as PDH, not carboxylases.",
"",
"Pantothenate is tempting because it is part of coenzyme A, which these pathways use. But it is not the carboxylase cofactor.",
"Niacin is tempting because its deficiency causes dermatitis. But niacin makes NAD⁺ for oxidation-reduction reactions.",
"Riboflavin is tempting as another B vitamin that causes skin changes. It makes FAD, not a carboxylase cofactor."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "A 52-year-old woman with type 2 diabetes starts metformin. Her hepatic fatty acid synthesis decreases. Which change in acetyl-CoA carboxylase explains this?",
"c": [
"Dephosphorylation by phosphatase",
"Polymerization by citrate",
"Increased SREBP-1c expression",
"Increased ChREBP expression",
"Phosphorylation by AMPK"
],
"a": 4,
"e": "Metformin's main action is to activate AMP-activated protein kinase (AMPK) in the liver. AMPK is the cell's energy sensor: it switches on when energy is low and turns off energy-consuming pathways.\n\nOne of its key targets is acetyl CoA carboxylase (ACC), the committed step of fatty acid synthesis. AMPK phosphorylates ACC, which inactivates it. Less malonyl CoA is made, so less fatty acid is synthesized. Because malonyl CoA also inhibits CPT I, its fall allows more fatty acid oxidation as well, helping reduce liver fat.\n\nThe other choices all activate ACC: dephosphorylation by insulin-stimulated phosphatase, polymerization by citrate, and increased gene expression by SREBP-1c (insulin) and ChREBP (glucose).\n\nTakeaway: Metformin activates AMPK, which phosphorylates and inactivates ACC, lowering fat synthesis.",
"w": [
"Dephosphorylation activates ACC; this is how insulin turns it on.",
"Citrate polymerizes and activates ACC.",
"SREBP-1c increases ACC synthesis and would raise fat synthesis.",
"ChREBP increases ACC synthesis in response to glucose.",
""
],
"xp": {
"ask": "The stem describes a woman starting metformin whose liver fat synthesis decreases, and asks what change in acetyl CoA carboxylase explains it. It is testing how ACC is regulated.",
"core": "Acetyl CoA carboxylase is the on-off switch for making fat. It is turned on when the body is well fed and off when energy is short.\n\nMetformin activates AMPK, an enzyme that senses when the cell is low on energy. AMPK puts a phosphate group onto acetyl CoA carboxylase, which shuts it off.\n\nWith the switch off, less malonyl CoA is made, and the liver makes less fat. All the other choices describe ways the enzyme is turned on.",
"pick": [
"Dephosphorylation is tempting because it is a change in phosphate. But removing the phosphate turns ACC on; that is what insulin does.",
"Citrate polymerization is tempting as a regulatory change. But it activates ACC, the opposite of what is seen.",
"SREBP-1c is tempting as a regulator of fat synthesis. It increases the enzyme and would raise fat production.",
"ChREBP is tempting for the same reason. It responds to glucose by increasing the enzyme.",
""
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "A man runs a marathon. His muscle AMP rises and his glucagon and epinephrine are high. Which state of acetyl-CoA carboxylase is expected?",
"c": [
"Dephosphorylated and active",
"Phosphorylated and inactive",
"Phosphorylated and active",
"Polymerized by citrate",
"Induced by SREBP-1c"
],
"a": 1,
"e": "During a marathon, muscle burns ATP faster than it can be replaced, so AMP rises. Stress hormones, glucagon and epinephrine, are also high. Both signals point the same way: stop storing fuel and start burning it.\n\nHigh AMP activates AMPK, which phosphorylates acetyl CoA carboxylase. Glucagon and epinephrine raise cAMP and activate protein kinase A, which also phosphorylates ACC. Phosphorylated ACC is inactive. Malonyl CoA levels fall, CPT I is released from inhibition, and fatty acids flow into the mitochondria for β-oxidation, exactly what a long-distance runner needs.\n\nTakeaway: Low energy (AMPK) and glucagon/epinephrine (PKA) both phosphorylate and inactivate ACC.",
"w": [
"Dephosphorylated, active ACC is the fed, insulin-driven state.",
"",
"Phosphorylation inactivates ACC; it does not activate it.",
"Citrate polymerization activates ACC in the fed state, when citrate is high.",
"SREBP-1c induction is driven by insulin in the fed state."
],
"xp": {
"ask": "The stem describes a marathon runner with high muscle AMP, glucagon and epinephrine, and asks what state acetyl CoA carboxylase will be in. It is testing hormonal and energy control of fat synthesis.",
"core": "During a marathon the body needs fuel, not storage. Muscle burns through ATP, so AMP rises. Glucagon and adrenaline are released to free up stored fuel.\n\nBoth signals work by adding a phosphate group to acetyl CoA carboxylase, the enzyme that starts fat synthesis. AMP does it through AMPK, and the hormones do it through protein kinase A. A phosphorylated ACC is switched off.\n\nWith fat synthesis off, malonyl CoA falls. That opens the door for fatty acids to enter mitochondria and be burned for energy.",
"pick": [
"Dephosphorylated and active is tempting as the default. But it is the fed state under insulin, the opposite of a marathon.",
"",
"Phosphorylated and active is tempting because phosphorylation activates many enzymes. For ACC, phosphorylation switches it off.",
"Citrate polymerization is tempting as a known ACC regulator. But it happens when the cell is full of energy, not during exercise.",
"SREBP-1c is tempting as an ACC regulator. It is driven by insulin after meals."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "A patient on a high-carbohydrate diet develops elevated serum triglycerides. Which mechanism best links the diet to increased TAG synthesis?",
"c": [
"Glucagon activates hormone-sensitive lipase",
"AMPK activation increases ACC",
"Insulin activates ACC and SREBP-1c",
"Fatty acyl CoA activates ACC",
"Low citrate activates fatty acid synthase"
],
"a": 2,
"e": "A diet high in carbohydrate raises blood glucose and insulin. The liver converts the extra carbohydrate into fatty acids, packages them into triacylglycerol, and exports them in VLDL, raising serum triglycerides.\n\nThe mechanism runs through acetyl CoA carboxylase (ACC). Insulin activates a protein phosphatase that dephosphorylates ACC, switching it on immediately. Over hours to days, insulin also increases the transcription factor SREBP-1c, and glucose increases ChREBP; both raise the amount of ACC and fatty acid synthase made. Citrate, plentiful in the fed state, further activates ACC by polymerization.\n\nMore malonyl CoA means more fatty acid synthesis and, combined with glycerol 3-phosphate from glucose, more TAG.\n\nTakeaway: High carbohydrate → insulin activates ACC and induces it through SREBP-1c → more fatty acids, TAG and VLDL.",
"w": [
"Glucagon and hormone-sensitive lipase break TAG down in fasting, not after carbohydrate meals.",
"AMPK inhibits, not activates, ACC.",
"",
"Long-chain fatty acyl CoA inhibits ACC as feedback; it does not activate it.",
"Citrate activates ACC when high; low citrate would reduce fat synthesis."
],
"xp": {
"ask": "The stem describes high triglycerides on a high-carbohydrate diet and asks which mechanism links the diet to more TAG synthesis. It is testing insulin's control of fat synthesis.",
"core": "When you eat lots of carbohydrate, more glucose reaches the liver than it can store as glycogen. The liver turns the extra into fat and ships it out as triglyceride in VLDL.\n\nInsulin drives this. Right away, it turns on acetyl CoA carboxylase by removing a phosphate. Over longer periods, it raises a gene switch called SREBP-1c, which makes more of the fat-building enzymes. Glucose adds to this through another switch, ChREBP.\n\nMore active enzyme means more fat made, and more triglyceride in the blood.",
"pick": [
"Glucagon and lipase are tempting because they involve fat. But they break fat down during fasting.",
"AMPK is tempting because it regulates ACC. But it switches ACC off.",
"",
"Fatty acyl CoA is tempting because it is a product of the pathway. It feeds back to inhibit ACC, not activate it.",
"Low citrate is tempting because citrate affects ACC. But it is high citrate that activates the enzyme."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "A mutation removes the thioesterase domain of fatty acid synthase. What is the most likely consequence?",
"c": [
"Palmitate stays bound to ACP",
"Malonyl groups cannot be loaded",
"Acetoacetyl ACP cannot be reduced",
"Malonyl CoA cannot be formed",
"The cycle halts at crotonyl ACP"
],
"a": 0,
"e": "Fatty acid synthase builds a fatty acid while it is attached to the acyl carrier protein (ACP) domain of the enzyme. After each cycle, the growing chain stays bound through a thioester bond and gets two carbons longer.\n\nWhen the chain reaches 16 carbons, the thioesterase domain hydrolyzes that thioester bond, releasing free palmitate. Thioesterase is the \"ruler\" that sets the product length: it acts on C16-acyl ACP but not on shorter chains.\n\nIf the thioesterase domain is missing, the chain grows to palmitoyl ACP but cannot be cut off. Palmitate stays bound to ACP, the enzyme cannot start a new chain, and free palmitate is not released.\n\nTakeaway: Thioesterase releases palmitate from ACP and determines the 16-carbon chain length.",
"w": [
"",
"Loading malonyl groups is done by the transacylase, not thioesterase.",
"Reduction of acetoacetyl ACP is done by the ketoacyl reductase.",
"Malonyl CoA is formed by acetyl CoA carboxylase, a separate enzyme.",
"Crotonyl ACP is reduced by enoyl reductase, not thioesterase."
],
"xp": {
"ask": "The question asks what happens when fatty acid synthase lacks its thioesterase domain. It is testing the steps of fatty acid synthase.",
"core": "Fatty acid synthase builds a fatty acid on a carrier arm, the acyl carrier protein. Each cycle adds two carbons, and the growing chain stays attached to the arm the whole time.\n\nWhen the chain is 16 carbons long, the thioesterase part of the enzyme cuts it free, releasing palmitate. This is also what decides the length: the thioesterase only cuts once the chain reaches 16 carbons.\n\nWithout the thioesterase, the finished chain cannot be released. It stays stuck to the carrier arm.",
"pick": [
"",
"Loading malonyl is tempting because it happens on the same enzyme. But a different domain does it, so it still works.",
"Reducing acetoacetyl ACP is tempting as another domain step. It is done by the ketoacyl reductase, which is intact.",
"Malonyl CoA is tempting because it is the substrate. But it is made by acetyl CoA carboxylase, a separate enzyme.",
"Crotonyl ACP is tempting as a named intermediate. It builds up when enoyl reductase is blocked, not thioesterase."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "A drug blocks the enoyl reductase of fatty acid synthase. Which intermediate accumulates in the first cycle?",
"c": [
"Acetoacetyl ACP",
"D-3-hydroxybutyryl ACP",
"Butyryl ACP",
"Crotonyl ACP",
"Malonyl ACP"
],
"a": 3,
"e": "Each cycle of fatty acid synthase has four main reactions after loading: condensation, reduction, dehydration and a second reduction.\n\nFirst cycle: acetyl ACP and malonyl ACP condense to acetoacetyl ACP (4 C), releasing CO₂. Ketoacyl reductase uses NADPH to reduce the keto group, giving D-3-hydroxybutyryl ACP. A dehydratase removes water, creating a double bond: crotonyl ACP (trans-Δ2-enoyl ACP). Enoyl reductase then uses a second NADPH to reduce that double bond, giving butyryl ACP, the saturated four-carbon chain that starts the next cycle.\n\nIf enoyl reductase is blocked, the reaction just before it still happens but cannot proceed, so crotonyl ACP accumulates.\n\nTakeaway: Fatty acid synthase cycle: condense → reduce → dehydrate → reduce; blocking enoyl reductase builds up crotonyl ACP.",
"w": [
"Acetoacetyl ACP is reduced by ketoacyl reductase, which still works.",
"D-3-Hydroxybutyryl ACP is dehydrated by the dehydratase, which still works.",
"Butyryl ACP is the product of enoyl reductase, so it falls.",
"",
"Malonyl ACP is consumed in the condensation step, which still works."
],
"xp": {
"ask": "The question asks which intermediate accumulates in the first cycle when enoyl reductase is blocked. It is testing the order of reactions in fatty acid synthase.",
"core": "Each round of fatty acid synthesis goes through four steps on the enzyme. Two carbons are added, making a keto group. That keto group is reduced to an alcohol. Water is removed, making a double bond. Finally the double bond is reduced, giving a plain saturated chain.\n\nIn the first round, those intermediates are acetoacetyl, then hydroxybutyryl, then crotonyl, then butyryl. The last step, double bond to saturated, is done by enoyl reductase.\n\nIf enoyl reductase is blocked, everything up to the double bond still happens, but the double bond cannot be removed. Crotonyl ACP, with its double bond, piles up.",
"pick": [
"Acetoacetyl ACP is tempting because it is the first intermediate. It is processed normally by the next enzyme, which still works.",
"Hydroxybutyryl ACP is tempting as a middle step. The dehydratase that acts on it is not blocked.",
"Butyryl ACP is tempting because it is the end of the first cycle. But it is what enoyl reductase makes, so it falls.",
"",
"Malonyl ACP is tempting as the donor. It is used in the first step, which is not affected."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "Using the slide stoichiometry, how many NADPH are needed to make one palmitate from 8 acetyl-CoA?",
"c": [
"7",
"8",
"16",
"14",
"28"
],
"a": 3,
"e": "Palmitate has 16 carbons. Fatty acid synthesis starts with one acetyl CoA (2 C) as a primer, and each cycle adds 2 carbons from malonyl CoA. To get from 2 to 16 carbons takes 7 cycles, using 7 malonyl CoA, which were themselves made from 7 of the 8 acetyl CoA.\n\nEach cycle has two reductions: the ketoacyl reductase and the enoyl reductase, each using one NADPH. So:\n2 NADPH per cycle × 7 cycles = 14 NADPH.\n\nOverall: acetyl CoA + 7 malonyl CoA + 14 NADPH + 20 H⁺ → palmitate + 7 CO₂ + 14 NADP⁺ + 8 CoA + 6 H₂O.\n\nTakeaway: One palmitate needs 7 cycles × 2 NADPH = 14 NADPH.",
"w": [
"7 counts one NADPH per cycle; each cycle has two reductions.",
"8 matches the number of acetyl CoA, not the NADPH.",
"16 matches the carbons in palmitate, not the NADPH.",
"",
"28 counts four NADPH per cycle, double the real number."
],
"xp": {
"ask": "The question asks how many NADPH are needed to make one palmitate from 8 acetyl CoA. It is a stoichiometry calculation for fatty acid synthesis.",
"core": "Palmitate has 16 carbons. The first two come from one acetyl CoA. Every other two carbons are added by a cycle using malonyl CoA. Going from 2 to 16 carbons takes 7 cycles.\n\nEach cycle has two reduction steps, and each uses one NADPH. So each cycle costs 2 NADPH.\n\n7 cycles × 2 NADPH = 14 NADPH.",
"pick": [
"7 is tempting if you count one NADPH per cycle. Each cycle has two reductions.",
"8 is tempting because there are 8 acetyl CoA. The NADPH count depends on cycles, not acetyl CoA.",
"16 is tempting because palmitate has 16 carbons. NADPH is not one per carbon.",
"",
"28 is tempting if you double count. Each cycle uses exactly two NADPH."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "A patient on long-term fat-free parenteral nutrition develops scaly dermatitis. Which fatty acid must be supplied in the diet?",
"c": [
"Oleate",
"Palmitate",
"Linoleate",
"Stearate",
"Palmitoleate"
],
"a": 2,
"e": "Long-term fat-free parenteral nutrition removes all dietary fat, and the scaly dermatitis is the classic sign of essential fatty acid deficiency.\n\nHumans can make saturated fatty acids such as palmitate and stearate, and can add double bonds with desaturases, but only at positions up to carbon 9 (counting from the carboxyl end). We cannot add double bonds beyond carbon 9. Linoleate (18:2, Δ9,12, an omega-6) and α-linolenate (18:3, Δ9,12,15, an omega-3) have double bonds at positions 12 and 15, so they must come from the diet. Linoleate is also the precursor of arachidonic acid and the eicosanoids, and of skin ceramides that maintain the water barrier, which is why deficiency causes scaly skin.\n\nOleate (18:1, Δ9) and palmitoleate (16:1, Δ9) have double bonds only at carbon 9, so we can make them.\n\nTakeaway: Linoleate and α-linolenate are essential because humans cannot desaturate beyond carbon 9.",
"w": [
"Oleate (Δ9) can be made from stearate by human Δ9 desaturase.",
"Palmitate is made by fatty acid synthase.",
"",
"Stearate is made by elongating palmitate.",
"Palmitoleate (Δ9) can be made from palmitate by Δ9 desaturase."
],
"xp": {
"ask": "The stem describes scaly dermatitis on long-term fat-free nutrition and asks which fatty acid must be supplied in the diet. It is testing essential fatty acids.",
"core": "The body can build saturated fatty acids from scratch and can put in a double bond up to the ninth carbon. It cannot place double bonds further along the chain.\n\nLinoleate has double bonds at carbons 9 and 12, and linolenate at 9, 12 and 15. Because we cannot make those beyond-9 double bonds, these fats must come from food. They are needed for skin barrier lipids and for making signaling molecules like prostaglandins.\n\nWithout any fat in the diet, the skin barrier breaks down and becomes scaly. Oleate, palmitate, stearate and palmitoleate can all be made by the body.",
"pick": [
"Oleate is tempting because it is unsaturated. But its only double bond is at carbon 9, which we can make.",
"Palmitate is tempting as the main fatty acid. We make it ourselves with fatty acid synthase.",
"",
"Stearate is tempting as a common fatty acid. We make it by lengthening palmitate.",
"Palmitoleate is tempting because it is unsaturated. Its double bond is at carbon 9, which we can add."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "Desaturation of stearoyl CoA to oleoyl CoA needs NADH and O2 but produces no ATP. Why?",
"c": [
"NADH is never oxidized in it",
"O2 is not reduced in the reaction",
"The reaction is in the mitochondria",
"ATP is consumed by the desaturase",
"Electrons go to cyt b5, not the ETC"
],
"a": 4,
"e": "Oxidizing NADH normally makes ATP, because in the mitochondria its electrons pass through the electron transport chain, which pumps protons and drives ATP synthase.\n\nDesaturating stearoyl CoA to oleoyl CoA happens in the smooth endoplasmic reticulum, using a small electron transfer chain of its own: NADH–cytochrome b5 reductase passes electrons from NADH to cytochrome b5, which passes them to the desaturase. The desaturase uses those electrons and molecular oxygen to remove two hydrogens from the fatty acid, creating the double bond and forming two waters.\n\nNADH is oxidized and O₂ is reduced, but the electrons never enter the mitochondrial electron transport chain. No protons are pumped, so no ATP is made.\n\nTakeaway: ER desaturation sends NADH electrons through cytochrome b5 to O₂, bypassing the electron transport chain, so no ATP is made.",
"w": [
"NADH is oxidized in the reaction; it donates the electrons.",
"O₂ is reduced to water in the reaction.",
"The desaturase is in the ER, not the mitochondria.",
"The desaturase does not consume ATP.",
""
],
"xp": {
"ask": "The question asks why desaturating stearoyl CoA uses NADH and oxygen but makes no ATP. It is testing where the electrons go.",
"core": "Normally, when NADH gives up its electrons in the mitochondria, those electrons pass through a chain of proteins that pump protons and make ATP.\n\nThe desaturase that puts a double bond into stearate works in the endoplasmic reticulum, not the mitochondria. It uses its own short chain: NADH hands electrons to a protein called cytochrome b5, which passes them to the desaturase, which uses them with oxygen to create the double bond.\n\nThose electrons never reach the mitochondrial chain, so no protons are pumped and no ATP is made.",
"pick": [
"NADH never oxidized is tempting because no ATP is made. But NADH does give up its electrons here.",
"O₂ not reduced is tempting for the same reason. But oxygen does accept the electrons, forming water.",
"Mitochondria is tempting because NADH and O₂ suggest the electron transport chain. But the desaturase is in the ER, which is why no ATP is made.",
"ATP consumption is tempting as an explanation for no net ATP. The desaturase does not use ATP.",
""
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "In adipocytes, which compound provides the glycerol backbone for TAG synthesis, given that adipose has little glycerol kinase?",
"c": [
"Free glycerol from the plasma",
"Pyruvate made in glycolysis",
"Acetyl-CoA from PDH",
"Dihydroxyacetone phosphate",
"Phosphatidylcholine"
],
"a": 3,
"e": "Triacylglycerol is built on a glycerol 3-phosphate backbone, onto which three fatty acids are added.\n\nThere are two ways to make glycerol 3-phosphate. The liver has glycerol kinase, which phosphorylates free glycerol directly. Adipose tissue has very little glycerol kinase, so it cannot use free glycerol from the plasma. Instead it relies on glucose: glucose enters adipocytes through insulin-dependent GLUT4, goes through glycolysis to dihydroxyacetone phosphate (DHAP), and glycerol 3-phosphate dehydrogenase reduces DHAP to glycerol 3-phosphate.\n\nThis is one reason fat storage in adipose depends on insulin: insulin brings in the glucose that provides the backbone.\n\nTakeaway: Adipose tissue lacks glycerol kinase, so its TAG backbone comes from glucose via DHAP.",
"w": [
"Free glycerol needs glycerol kinase, which adipose lacks.",
"Pyruvate is past DHAP in glycolysis and does not form glycerol 3-phosphate.",
"Acetyl CoA supplies fatty acid carbons, not the glycerol backbone.",
"",
"Phosphatidylcholine is a membrane phospholipid, not a source of the TAG backbone."
],
"xp": {
"ask": "The question asks what provides the glycerol backbone for triacylglycerol in fat cells, which have little glycerol kinase. It is testing how adipose makes glycerol 3-phosphate.",
"core": "Triglycerides are three fatty acids attached to a glycerol 3-phosphate backbone.\n\nThe liver can make that backbone directly from free glycerol, because it has glycerol kinase. Fat cells have almost none of that enzyme, so they cannot use free glycerol.\n\nInstead, fat cells take in glucose, break it down partway to dihydroxyacetone phosphate, and reduce that to glycerol 3-phosphate. That is why fat cells need insulin, which brings in glucose, to store fat.",
"pick": [
"Free glycerol is tempting because it seems the obvious source. But adipose lacks the kinase needed to use it.",
"Pyruvate is tempting as a glycolysis product. But the backbone branches off earlier, at DHAP.",
"Acetyl CoA is tempting because it builds fatty acids. It does not make the glycerol backbone.",
"",
"Phosphatidylcholine is tempting as a glycerol-containing lipid. It is a membrane lipid, not a backbone source."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "A 40-year-old man fasts for 24 hours. Which enzyme in his adipocytes converts diacylglycerol to monoacylglycerol, and in what state?",
"c": [
"Hormone-sensitive lipase, phosphorylated",
"Hormone-sensitive lipase, dephosphorylated",
"Lipoprotein lipase, phosphorylated",
"Adipose triglyceride lipase, dephosphorylated",
"Pancreatic lipase, phosphorylated"
],
"a": 0,
"e": "Triacylglycerol in adipose is broken down in three steps, each removing one fatty acid. Adipose triglyceride lipase (ATGL) removes the first, giving diacylglycerol. Hormone-sensitive lipase (HSL) removes the second, giving monoacylglycerol. Monoacylglycerol lipase removes the third, releasing glycerol.\n\nDuring a 24-hour fast, insulin is low and glucagon and epinephrine are high. They raise cAMP in adipocytes, activating protein kinase A. PKA phosphorylates hormone-sensitive lipase, activating it and moving it onto the fat droplet. It also phosphorylates perilipin, which uncovers the droplet so the lipases can reach it.\n\nSo the enzyme converting DAG to MAG is hormone-sensitive lipase, and in fasting it is phosphorylated and active.\n\nTakeaway: In fasting, PKA phosphorylates and activates hormone-sensitive lipase, which converts DAG to MAG.",
"w": [
"",
"Dephosphorylated HSL is inactive; that is the fed state under insulin.",
"Lipoprotein lipase acts on circulating lipoproteins in capillaries, not stored fat.",
"ATGL acts on TAG, not DAG, and is not described by phosphorylation state here.",
"Pancreatic lipase digests dietary fat in the intestine."
],
"xp": {
"ask": "The stem describes a man fasting for 24 hours and asks which adipocyte enzyme converts diacylglycerol to monoacylglycerol, and in what state. It is testing the hormonal control of fat breakdown.",
"core": "Stored fat is released by removing its three fatty acids one at a time. The middle step, turning diacylglycerol into monoacylglycerol, is done by hormone-sensitive lipase.\n\nAs the name suggests, hormones control it. During a fast, glucagon and adrenaline are high. They switch on protein kinase A, which adds a phosphate to hormone-sensitive lipase and turns it on.\n\nAfter a meal, insulin removes that phosphate and turns it off, so fat stays stored.",
"pick": [
"",
"Dephosphorylated is tempting because it matches the enzyme. But that is its inactive, fed state.",
"Lipoprotein lipase is tempting because it also breaks down fat. It works on fat in the blood, in lipoproteins, not on fat stored in the cell.",
"ATGL is tempting because it also breaks down stored fat. But it removes the first fatty acid, turning TAG into DAG.",
"Pancreatic lipase is tempting as a famous lipase. It digests fat in the gut."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "During prolonged fasting, glycerol released from adipose tissue is used mainly by which organ?",
"c": [
"Adipose tissue itself",
"Skeletal muscle",
"Liver",
"Brain",
"Red blood cells"
],
"a": 2,
"e": "When adipose tissue breaks down triacylglycerol during fasting, it releases three fatty acids and one glycerol. The fatty acids travel on albumin to muscle, heart and liver for oxidation. Glycerol takes a different route.\n\nAdipose tissue cannot reuse glycerol because it lacks glycerol kinase. Glycerol is water-soluble and travels freely in the blood to the liver, which does have glycerol kinase. The liver phosphorylates it to glycerol 3-phosphate, oxidizes that to DHAP, and feeds it into gluconeogenesis. That makes glycerol the only part of triacylglycerol that can contribute to new glucose in significant amounts.\n\nTakeaway: Glycerol from fat breakdown goes to the liver, which uses glycerol kinase to turn it into glucose.",
"w": [
"Adipose lacks glycerol kinase and cannot reuse it.",
"Skeletal muscle uses fatty acids and ketones, not glycerol.",
"",
"The brain uses glucose and ketones, not glycerol.",
"Red cells depend on glucose and cannot use glycerol."
],
"xp": {
"ask": "The question asks which organ mainly uses the glycerol released from fat during prolonged fasting. It is testing the fate of glycerol.",
"core": "When stored fat is broken down, it releases fatty acids and glycerol. The fatty acids are burned by muscle, heart and liver.\n\nGlycerol goes to the liver. The liver has glycerol kinase, the enzyme needed to use it, which fat tissue lacks. The liver turns glycerol into an intermediate of glucose production and makes new glucose from it.\n\nThat is why glycerol is the small part of fat that helps keep blood sugar up during fasting.",
"pick": [
"Adipose tissue is tempting because it released the glycerol. But it lacks the kinase to use it.",
"Skeletal muscle is tempting as a big energy user. It burns the fatty acids, not the glycerol.",
"",
"The brain is tempting because it needs fuel during fasting. It uses glucose, some of which comes from glycerol, but not glycerol directly.",
"Red blood cells are tempting because they need glucose. They cannot use glycerol themselves."
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "After a meal, a man's insulin rises. What happens to hormone-sensitive lipase in his adipocytes?",
"c": [
"It is phosphorylated and activated",
"It's dephosphorylated and activated",
"It is phosphorylated and inhibited",
"It moves out to the capillary endothelium",
"It is dephosphorylated and inhibited"
],
"a": 4,
"e": "After a meal, insulin rises and the body switches to storage mode. In adipocytes, insulin activates a phosphodiesterase that lowers cAMP, reducing protein kinase A activity, and activates a protein phosphatase. The phosphatase removes the phosphate from hormone-sensitive lipase, inactivating it.\n\nWith hormone-sensitive lipase off, stored triacylglycerol is no longer broken down, and fatty acids stay in the fat droplet as depot fat. At the same time, insulin increases lipoprotein lipase in adipose capillaries, so fat from chylomicrons and VLDL is taken up and stored.\n\nTakeaway: Insulin dephosphorylates and inactivates hormone-sensitive lipase, stopping fat release.",
"w": [
"Phosphorylation and activation happen in fasting, under glucagon and epinephrine.",
"Dephosphorylation inactivates HSL; it does not activate it.",
"Phosphorylation by PKA activates HSL; it does not inhibit it.",
"Lipoprotein lipase, not HSL, works on the capillary endothelium.",
""
],
"xp": {
"ask": "The stem describes a man after a meal with rising insulin, and asks what happens to hormone-sensitive lipase in his fat cells. It is testing insulin's effect on fat breakdown.",
"core": "Hormone-sensitive lipase releases stored fat. It is turned on by adding a phosphate group and off by removing it.\n\nAfter a meal, the body wants to store fuel, not burn it. Insulin activates a phosphatase that removes the phosphate from hormone-sensitive lipase, switching it off. Insulin also lowers cAMP, so the enzyme is not re-phosphorylated.\n\nWith the lipase off, fat stays stored in the fat cells.",
"pick": [
"Phosphorylated and active is tempting because that is how the enzyme is turned on. But that is the fasting state.",
"Dephosphorylated and activated mixes up the direction. Removing the phosphate turns this enzyme off.",
"Phosphorylated and inhibited mixes it up the other way. For this enzyme, phosphorylation activates it.",
"Moving to the capillary is tempting because lipoprotein lipase works there. Hormone-sensitive lipase stays inside the fat cell.",
""
]
},
"fig": [
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 3 · Ketone Body Metabolism",
"s": "A 9-month-old girl is brought in after an overnight fast during a febrile illness. She is lethargic, with blood glucose of 38 mg/dL and no ketones in the urine. Urine organic acids show dicarboxylic acids. Which enzyme is most likely deficient?",
"c": [
"Medium-chain acyl-CoA dehydrogenase",
"HMG-CoA reductase",
"Hepatic glucose-6-phosphatase",
"Succinyl-CoA:acetoacetate transferase",
"Mitochondrial pyruvate carboxylase"
],
"a": 0,
"e": "An overnight fast during a febrile illness is the classic trigger for a fatty acid oxidation disorder, because fever raises energy needs while the child is not eating. Glucose of 38 mg/dL with no urinary ketones is hypoketotic hypoglycemia: the liver could not burn fat to make ketones or to power gluconeogenesis.\n\nThe urine organic acids identify the block. When medium-chain fatty acids cannot finish β-oxidation, they are diverted to ω-oxidation in the smooth ER, which oxidizes the far (omega) end and produces dicarboxylic acids such as adipic, suberic and sebacic acid. Dicarboxylic aciduria with hypoketotic hypoglycemia points to medium-chain acyl CoA dehydrogenase (MCAD) deficiency, the most common inherited fatty acid oxidation disorder, typically presenting between 3 and 24 months.\n\nThe other enzymes would not fit: a ketolysis defect raises ketones, a gluconeogenesis or glycogen defect still allows ketone production, and HMG-CoA reductase makes cholesterol.\n\nTakeaway: Fasting hypoketotic hypoglycemia + dicarboxylic aciduria = MCAD deficiency.",
"w": [
"",
"HMG-CoA reductase makes cholesterol and does not affect fasting glucose or ketones.",
"Glucose-6-phosphatase deficiency causes hypoglycemia with lactic acidosis, and ketones are still made.",
"Thiophorase deficiency blocks ketone use, causing high, not absent, ketones.",
"Pyruvate carboxylase deficiency causes lactic acidosis, and ketones are usually raised."
],
"xp": {
"ask": "The stem describes an infant with low glucose, no ketones and urinary dicarboxylic acids after an overnight fast during a fever, and asks which enzyme is deficient. It is testing the presentation of MCAD deficiency.",
"core": "When a baby fasts overnight, especially while sick with a fever, the liver must burn fat to keep going. Burning fat gives the energy to make glucose and produces ketones.\n\nThis baby has low sugar and no ketones, so fat burning failed. The urine shows the clue to where: dicarboxylic acids. When medium-length fatty acids get stuck, the cell oxidizes them from the other end instead, making these unusual acids.\n\nThat pattern is MCAD deficiency, the most common inherited fat-burning disorder, which usually shows up in the first two years during an illness or fast.",
"pick": [
"",
"HMG-CoA reductase is tempting because its substrate is also used in ketone synthesis. But reductase makes cholesterol; the ketone pathway uses a different enzyme.",
"Glucose-6-phosphatase is tempting because its deficiency causes fasting hypoglycemia. But fat burning still works, so ketones are made, and lactate is high.",
"Thiophorase is tempting as a ketone enzyme. But it is needed to use ketones; its absence makes ketones build up.",
"Pyruvate carboxylase is tempting because it is needed for glucose production. But fat burning still works, so ketones are present."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg",
"figs/lib/ketone-bodies.svg"
]
},
{
"t": "Lecture 3 · Ketone Body Metabolism",
"s": "In which tissue can acetoacetate NOT be oxidized for energy, despite the tissue having mitochondria?",
"c": [
"Heart",
"Skeletal muscle",
"Kidney cortex",
"Liver",
"Brain"
],
"a": 3,
"e": "Ketone bodies are made in liver mitochondria from acetyl CoA, but the liver cannot use them for energy.\n\nTo burn acetoacetate, a tissue must first activate it to acetoacetyl CoA. That step is done by succinyl CoA:acetoacetate CoA transferase (thiophorase), which moves CoA from succinyl CoA onto acetoacetate. Acetoacetyl CoA is then split by thiolase into two acetyl CoA, which enter the TCA cycle.\n\nThe liver lacks thiophorase. So it cannot activate acetoacetate and cannot oxidize it, even though it has mitochondria. This is useful: it ensures the liver exports the ketones it makes to the heart, muscle, kidney and brain rather than burning them itself. Red blood cells also cannot use ketones, but because they have no mitochondria at all.\n\nTakeaway: The liver lacks thiophorase, so it makes ketone bodies but cannot use them.",
"w": [
"Heart muscle uses ketones well and has thiophorase.",
"Skeletal muscle uses ketones during fasting.",
"The kidney cortex readily oxidizes ketones.",
"",
"The brain adapts to use ketones during prolonged fasting."
],
"xp": {
"ask": "The question asks which tissue cannot oxidize acetoacetate even though it has mitochondria. It is testing the enzyme needed to use ketones.",
"core": "The liver makes ketone bodies during fasting and sends them out to other organs as fuel. Curiously, it cannot use them itself.\n\nTo burn a ketone, a cell has to attach coenzyme A to it first. That step needs an enzyme called thiophorase. The liver does not make thiophorase.\n\nSo the liver exports all of its ketones. The heart, muscle, kidney and, after a few days of fasting, the brain all have thiophorase and burn them. Red blood cells cannot use ketones, but that is because they have no mitochondria.",
"pick": [
"Heart is tempting because it is a hard-working organ. It actually burns ketones readily.",
"Skeletal muscle is tempting because it prefers fatty acids. It still uses ketones well during fasting.",
"Kidney cortex is tempting as a less obvious organ. It has thiophorase and uses ketones.",
"",
"Brain is tempting because it depends on glucose normally. With longer fasting it adapts to use ketones."
]
},
"fig": [
"figs/lib/ketone-bodies.svg"
]
},
{
"t": "Lecture 3 · Ketone Body Metabolism",
"s": "A 30-year-old woman has fasted for 3 weeks. Compared with day 1 of the fast, which change in brain fuel use is most likely?",
"c": [
"The brain uses fatty acids for most of its energy",
"Ketones supply about two-thirds of brain energy",
"The brain uses glucose for all of its energy",
"Ketone bodies supply about 10% of brain energy",
"The brain uses amino acids for most of its energy"
],
"a": 1,
"e": "The brain cannot burn fatty acids, which do not cross the blood–brain barrier well, so normally it runs on glucose. In early fasting, that glucose comes from glycogen and then gluconeogenesis, largely from muscle amino acids.\n\nAs fasting continues, blood ketone levels rise steadily, and the brain increases its transporters and enzymes for using them. Ketones supply about a quarter of the brain's energy by day 3, about half by a week, and about two-thirds by two to three weeks. That sharply reduces the brain's need for glucose, which in turn reduces how much muscle protein must be broken down for gluconeogenesis, protecting muscle during prolonged starvation.\n\nTakeaway: After 2–3 weeks of starvation, ketone bodies supply about two-thirds of brain energy.",
"w": [
"Fatty acids do not cross the blood–brain barrier in useful amounts.",
"",
"The brain shifts away from glucose during prolonged fasting.",
"About 10% describes the first day or two, not three weeks.",
"Amino acids are not a major brain fuel; they feed gluconeogenesis in the liver."
],
"xp": {
"ask": "The stem describes a woman three weeks into a fast and asks how her brain's fuel use has changed. It is testing adaptation to prolonged starvation.",
"core": "Normally the brain runs almost entirely on glucose. Fatty acids cannot get into the brain in useful amounts.\n\nDuring a long fast, the liver makes more and more ketone bodies from fat. The brain gradually adapts to use them. By three days ketones provide about a quarter of its energy, by a week about half, and by two to three weeks about two-thirds.\n\nThis matters because the brain then needs much less glucose. Less glucose needed means less muscle protein broken down to make it, so the body protects its muscle during long starvation.",
"pick": [
"Fatty acids are tempting because fat is the main fuel store. But they cannot reach the brain in useful amounts.",
"",
"All glucose is tempting because it is true on day one. But the brain adapts over weeks.",
"10% is tempting as a modest change. That is closer to the first few days, not three weeks.",
"Amino acids are tempting because protein is broken down in fasting. They are used by the liver to make glucose, not burned by the brain."
]
},
"fig": [
"figs/lib/ketone-bodies.svg"
]
},
{
"t": "Lecture 3 · Ketone Body Metabolism",
"s": "Which enzyme catalyzes the rate-limiting step of hepatic ketone body synthesis?",
"c": [
"Mitochondrial HMG-CoA synthase",
"Cytosolic HMG-CoA reductase",
"HMG-CoA lyase",
"Acetoacetyl-CoA thiolase",
"β-Hydroxybutyrate dehydrogenase"
],
"a": 0,
"e": "Ketogenesis takes place in liver mitochondria in three steps. Thiolase joins two acetyl CoA into acetoacetyl CoA. Mitochondrial HMG CoA synthase adds a third acetyl CoA, forming HMG CoA. HMG CoA lyase then splits HMG CoA into acetoacetate and acetyl CoA. Acetoacetate can be reduced to β-hydroxybutyrate or decarboxylate spontaneously to acetone.\n\nThe rate-limiting and regulated step is mitochondrial HMG CoA synthase. It is induced during fasting and by glucagon, and inhibited in the fed state.\n\nWatch for the look-alike: cytosolic HMG CoA reductase is the rate-limiting enzyme of cholesterol synthesis. Both pathways go through HMG CoA, but in different compartments with different enzymes.\n\nTakeaway: Mitochondrial HMG CoA synthase is rate-limiting for ketogenesis; cytosolic HMG CoA reductase is rate-limiting for cholesterol.",
"w": [
"",
"HMG CoA reductase is the rate-limiting enzyme of cholesterol synthesis, not ketogenesis.",
"HMG CoA lyase acts after the rate-limiting step to release acetoacetate.",
"Thiolase makes acetoacetyl CoA but is not the regulated step.",
"β-Hydroxybutyrate dehydrogenase interconverts ketones after they are made."
],
"xp": {
"ask": "The question asks which enzyme is rate-limiting for ketone body synthesis in the liver. It is testing the steps of ketogenesis and a common look-alike.",
"core": "Ketone bodies are made in three steps in liver mitochondria. Two acetyl CoA join together. A third acetyl CoA is added to make HMG CoA. Then HMG CoA is split to release acetoacetate, the first ketone body.\n\nThe middle step, making HMG CoA, is done by mitochondrial HMG CoA synthase. It is the step the body controls, so it is rate-limiting.\n\nBe careful: cholesterol synthesis also uses HMG CoA, but in the cytosol, and its rate-limiting step is a different enzyme, HMG CoA reductase.",
"pick": [
"",
"HMG CoA reductase is tempting because it is the famous rate-limiting enzyme with HMG in its name. But it belongs to cholesterol synthesis.",
"HMG CoA lyase is tempting because it makes acetoacetate. But it comes after the controlled step.",
"Thiolase is tempting because it is the first step. It is not where the pathway is controlled.",
"β-Hydroxybutyrate dehydrogenase is tempting as a ketone enzyme. It only interconverts ketones that have already been made."
]
},
"fig": [
"figs/lib/ketone-bodies.svg"
]
},
{
"t": "Lecture 3 · Ketone Body Metabolism",
"s": "A 17-year-old boy with type 1 diabetes has glucose of 480 mg/dL, pH 7.12, HCO₃⁻ 9 mEq/L, and a urine dipstick only weakly positive for ketones. Which ketone body is most likely present in the greatest amount in his blood?",
"c": [
"Acetoacetate",
"Acetone",
"Acetoacetyl-CoA",
"Hydroxymethylglutaryl-CoA",
"β-Hydroxybutyrate"
],
"a": 4,
"e": "In diabetic ketoacidosis, low insulin and high glucagon drive massive fatty acid oxidation in the liver. The liver produces acetoacetate, which can be reduced to β-hydroxybutyrate by β-hydroxybutyrate dehydrogenase using NADH.\n\nWhich form predominates depends on the NADH/NAD⁺ ratio in liver mitochondria. In DKA, the flood of β-oxidation generates large amounts of NADH, pushing the reaction strongly toward β-hydroxybutyrate. The ratio of β-hydroxybutyrate to acetoacetate, normally about 1:1 to 3:1, can reach 10:1 or more.\n\nThat explains the weak dipstick. Urine and serum ketone dipsticks use nitroprusside, which reacts with acetoacetate (and acetone) but not with β-hydroxybutyrate. So a patient in severe DKA can have only a weakly positive test, and measuring serum β-hydroxybutyrate directly is more reliable. As treatment works, β-hydroxybutyrate converts back to acetoacetate, and the dipstick may paradoxically become more positive.\n\nTakeaway: In DKA, high NADH favors β-hydroxybutyrate, which nitroprusside dipsticks do not detect.",
"w": [
"Acetoacetate is detected by the dipstick, which is only weakly positive, so it is not the main ketone.",
"Acetone is a minor, volatile product of acetoacetate decarboxylation.",
"Acetoacetyl CoA is an intracellular intermediate, not a circulating ketone body.",
"HMG CoA is an intracellular intermediate in the liver, not a blood ketone.",
""
],
"xp": {
"ask": "The stem describes severe DKA with only a weakly positive urine ketone dipstick and asks which ketone body is most abundant. It is testing ketone forms and how they are measured.",
"core": "In DKA the liver burns huge amounts of fat and makes acetoacetate. Much of that acetoacetate is converted into β-hydroxybutyrate, using NADH.\n\nBurning so much fat produces a lot of NADH, which pushes the conversion strongly toward β-hydroxybutyrate. In DKA it becomes by far the main ketone in the blood.\n\nThe standard dipstick only detects acetoacetate and acetone, not β-hydroxybutyrate. So a patient can be very ketotic while the dipstick looks only mildly positive. That is why serum β-hydroxybutyrate is measured directly.",
"pick": [
"Acetoacetate is tempting because it is the first ketone made. But the dipstick detects it and is only weakly positive, so there must be little of it.",
"Acetone is tempting because it gives the fruity breath. It is only a small fraction of ketones.",
"Acetoacetyl CoA is tempting as a ketone pathway intermediate. It stays inside liver cells and does not circulate.",
"HMG CoA is tempting for the same reason. It is a step in making ketones, not a ketone in the blood.",
""
]
},
"fig": [
"figs/lib/ketone-bodies.svg"
]
},
{
"t": "Lecture 3 · Ketone Body Metabolism",
"s": "A 45-year-old man with chronic alcohol use is admitted after a binge with poor food intake. Glucose is 45 mg/dL and serum ketones are elevated. Which change most directly contributes to his hypoglycemia?",
"c": [
"Increased insulin secretion by ethanol",
"Increased activity of pyruvate carboxylase",
"↑NADH/NAD⁺ shifting oxaloacetate to malate",
"Decreased hepatic β-oxidation",
"Increased glycogen stores in the liver"
],
"a": 2,
"e": "Alcohol is metabolized in the liver by alcohol dehydrogenase and aldehyde dehydrogenase, and both steps reduce NAD⁺ to NADH. A binge with no food floods the liver with NADH and depletes NAD⁺.\n\nThat high NADH/NAD⁺ ratio pushes reversible reactions toward their reduced side. Oxaloacetate is converted to malate, and pyruvate to lactate. Both oxaloacetate and pyruvate are needed for gluconeogenesis, so glucose production stalls. With glycogen already depleted by poor intake, blood glucose falls.\n\nMeanwhile, the lack of oxaloacetate also slows the TCA cycle, so acetyl CoA from fatty acid oxidation and from ethanol itself is diverted into ketone bodies, mostly β-hydroxybutyrate because of the high NADH. That is alcoholic ketoacidosis with hypoglycemia.\n\nTakeaway: Ethanol raises NADH/NAD⁺, shifting oxaloacetate to malate and pyruvate to lactate, which blocks gluconeogenesis.",
"w": [
"Ethanol does not significantly increase insulin secretion.",
"Pyruvate carboxylase is not increased; its substrate is diverted to lactate.",
"",
"Hepatic β-oxidation continues; the ketones show fatty acids are being oxidized.",
"Glycogen stores are depleted, not increased, after a binge with poor intake."
],
"xp": {
"ask": "The stem describes hypoglycemia with high ketones after an alcohol binge with poor food intake, and asks what most directly causes the low glucose. It is testing how alcohol metabolism changes the liver's redox state.",
"core": "When the liver breaks down alcohol, each step converts NAD⁺ into NADH. A heavy binge leaves the liver with far too much NADH and too little NAD⁺.\n\nThat imbalance pushes certain reactions backward. Oxaloacetate gets turned into malate, and pyruvate into lactate. Those are exactly the molecules the liver needs to make new glucose. Without them, glucose production stops.\n\nSince he has not eaten, his glycogen is gone too, so his blood sugar falls. The fat he burns cannot go through the citric acid cycle well, so it turns into ketones instead.",
"pick": [
"Increased insulin is tempting because insulin lowers glucose. But alcohol does not meaningfully raise insulin; the problem is in the liver.",
"More pyruvate carboxylase activity would help make glucose. In fact its substrate, pyruvate, is being turned into lactate.",
"",
"Less β-oxidation is tempting if you think the liver stops burning fat. But high ketones show fat is still being burned.",
"More glycogen is tempting if you forget the poor food intake. His glycogen is depleted."
]
},
"fig": [
"figs/lib/ketone-bodies.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A 3-month-old boy has had seizures since birth, poor feeding and profound hypotonia. He has a high forehead, a wide anterior fontanelle and an enlarged liver. Plasma very-long-chain fatty acids and phytanic acid are both high, and his cultured fibroblasts cannot oxidize very-long-chain fatty acids. A defect in which organelle best explains his condition?",
"c": [
"Lysosome",
"Mitochondrion",
"Smooth endoplasmic reticulum",
"Peroxisome",
"Golgi apparatus"
],
"a": 3,
"e": "The infant has two abnormal fatty acid markers at once: high very long-chain fatty acids (VLCFA) and high phytanic acid. Those come from two different pathways. VLCFA are shortened by β-oxidation in peroxisomes; phytanic acid is handled by α-oxidation, also in peroxisomes. His fibroblasts cannot oxidize VLCFA, confirming peroxisomal failure.\n\nWhen two separate peroxisomal pathways fail together, the problem is the organelle itself, not one enzyme. In peroxisome biogenesis disorders, mutations in PEX genes prevent proteins from being imported into peroxisomes, so functional peroxisomes do not form. Plasmalogen synthesis fails as well.\n\nThe clinical picture fits Zellweger syndrome, the most severe form: seizures from birth, profound hypotonia, poor feeding, a high forehead and wide fontanelle, and hepatomegaly. Most affected infants die within the first year.\n\nTakeaway: High VLCFA plus high phytanic acid = whole-peroxisome failure (Zellweger spectrum).",
"w": [
"Lysosomal disorders cause storage of undigested material, not VLCFA and phytanic acid build-up.",
"Mitochondria oxidize long-chain fatty acids but not VLCFA or phytanic acid.",
"Smooth ER performs ω-oxidation, which is a minor backup, not the defect here.",
"",
"The Golgi modifies and sorts proteins and is not involved in fatty acid oxidation."
],
"xp": {
"ask": "The stem describes an infant with seizures, hypotonia, a distinctive face and enlarged liver, with high VLCFA and phytanic acid, and asks which organelle is defective. It is testing peroxisome biogenesis disorders.",
"core": "Two kinds of unusual fatty acids are high in this baby. Very long-chain fatty acids are normally shortened in peroxisomes. Phytanic acid, a branched fatty acid from the diet, is also broken down in peroxisomes, by a different pathway.\n\nWhen both pathways fail together, the problem is not one enzyme but the whole organelle. In Zellweger syndrome, the cell cannot import the right proteins into peroxisomes, so working peroxisomes never form.\n\nThat causes severe problems from birth: seizures, floppy muscles, a high forehead, a wide soft spot and liver enlargement.",
"pick": [
"Lysosome is tempting because lysosomal storage diseases also cause severe infant illness. But they store undigested molecules, not these fatty acids.",
"Mitochondrion is tempting because it is where most fatty acids are burned. But very long and branched fatty acids are handled in peroxisomes.",
"Smooth ER is tempting because it does some fat oxidation. Its ω-oxidation is only a minor backup.",
"",
"Golgi is tempting as another organelle. It processes proteins and has no role in fatty acid oxidation."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A 6-day-old girl has become too sleepy to feed and has started vomiting. She is breathing fast. An older brother died in infancy during an episode of low blood sugar. Blood gas shows a metabolic acidosis, and urine methylmalonic acid is very high. Which other set of findings is most likely?",
"c": [
"Normal glucose, no ketones, high ammonia",
"Low glucose, high ketones, high ammonia",
"Low glucose, no ketones, high ammonia",
"High glucose, high ketones, normal ammonia",
"Low glucose, high ketones, normal ammonia"
],
"a": 1,
"e": "High urine methylmalonic acid in a sick newborn means methylmalonic acidemia: a block at methylmalonyl CoA mutase (or its B12 cofactor) in the propionate pathway. The older brother dying in a metabolic crisis fits an inherited, autosomal recessive defect.\n\nSeveral effects follow from the block. Methylmalonic and propionic acids accumulate, causing an anion-gap metabolic acidosis, which she compensates by breathing fast. Propionyl CoA inhibits N-acetylglutamate synthase, so the urea cycle is not activated and ammonia rises. Organic acidemias also interfere with gluconeogenesis, so glucose tends to fall. Unlike fatty acid oxidation disorders, β-oxidation still works, and organic acids promote ketone production, so ketones are high; ketosis in a newborn is a strong clue to an organic acidemia.\n\nSo expect low glucose, high ketones and high ammonia.\n\nTakeaway: Methylmalonic acidemia: metabolic acidosis, ketosis, hyperammonemia and often hypoglycemia.",
"w": [
"Glucose tends to be low, and ketones are high, not absent, in organic acidemias.",
"",
"Absent ketones point to a fatty acid oxidation defect, not an organic acidemia.",
"High glucose and normal ammonia do not fit an organic acidemia crisis.",
"Ammonia is typically high, because propionyl CoA inhibits N-acetylglutamate synthase."
],
"xp": {
"ask": "The stem describes a sick newborn with metabolic acidosis and very high urine methylmalonic acid, whose brother died in infancy, and asks which other findings are most likely. It is testing the metabolic picture of an organic acidemia.",
"core": "Methylmalonic acid builds up when the last step of the propionate pathway fails. The acids that pile up make the blood acidic, so the baby breathes fast to blow off CO₂.\n\nThe build-up causes other problems. Propionyl CoA blocks the activator of the urea cycle, so ammonia rises. Glucose production is disturbed, so blood sugar tends to fall.\n\nFat burning itself still works, so ketones are made, and the acidemia pushes ketone production up. A newborn with ketones in a metabolic crisis is a strong hint of an organic acidemia, as opposed to a fat-burning disorder, where ketones are absent.",
"pick": [
"Normal glucose with no ketones is tempting if you think of a fat-burning defect. But fat burning works in this condition, and ketones are high.",
"",
"No ketones is tempting because it fits MCAD deficiency, the more famous newborn crisis. But methylmalonic acidemia makes ketones.",
"High glucose is tempting if you confuse this with diabetes. Organic acidemias tend to lower glucose and raise ammonia.",
"Normal ammonia is tempting because ammonia is usually linked to urea cycle defects. But propionyl CoA blocks the urea cycle's activator, so ammonia rises."
]
},
"fig": [
"figs/lib/propionate-pathway.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A 5-year-old girl tires after a few minutes of walking and has had mild motor delay. She has an S3 gallop. Her fasting glucose is 37 mg/dL with no ketones in the urine, and her CK is mildly high. A muscle biopsy shows very low carnitine. Production of which substance is most directly impaired?",
"c": [
"Palmitate",
"Lactate",
"Acetoacetate",
"Glutathione",
"Arachidonic acid"
],
"a": 2,
"e": "Exertional fatigue, mild motor delay and an S3 gallop (a dilated, failing heart) point to muscle and heart that cannot get enough energy. Fasting glucose of 37 mg/dL with no urinary ketones shows the liver cannot burn fat either. A muscle biopsy with very low carnitine identifies the cause: carnitine deficiency.\n\nWithout carnitine, long-chain fatty acids cannot be carried across the inner mitochondrial membrane as acyl-carnitine, so β-oxidation stops. In the liver, β-oxidation supplies the acetyl CoA from which ketone bodies are made. HMG CoA synthase and lyase convert acetyl CoA to acetoacetate, the first ketone body, which can then be reduced to β-hydroxybutyrate. So the production most directly impaired is acetoacetate.\n\nLack of fat oxidation also starves gluconeogenesis of energy, causing the hypoglycemia, and leaves heart and muscle short of their main fuel, causing cardiomyopathy and weakness.\n\nTakeaway: Carnitine deficiency blocks β-oxidation, so ketone (acetoacetate) production fails.",
"w": [
"Palmitate synthesis in the cytosol does not need carnitine.",
"Lactate production from glycolysis is not impaired; it may rise as cells rely on glucose.",
"",
"Glutathione synthesis depends on amino acids, not fatty acid oxidation.",
"Arachidonic acid is made from dietary linoleate, independent of carnitine."
],
"xp": {
"ask": "The stem describes a child with exertional weakness, a failing heart, fasting hypoglycemia without ketones and very low muscle carnitine, and asks which substance's production is most directly impaired. It is testing what fatty acid oxidation produces.",
"core": "Muscle and heart rely heavily on burning fat, especially during exercise and fasting. Long fatty acids need carnitine to get into the mitochondria to be burned.\n\nThis child has very little carnitine, so fat cannot be burned. Her muscles tire quickly and her heart weakens.\n\nIn the liver, burning fat produces acetyl CoA, which is turned into ketone bodies, starting with acetoacetate. No fat burning means no acetoacetate, which is why there are no ketones in her urine.",
"pick": [
"Palmitate is tempting because it is a fatty acid. But making fat happens in the cytosol and does not need carnitine.",
"Lactate is tempting because energy problems often involve lactate. Lactate comes from glucose breakdown, which is not blocked.",
"",
"Glutathione is tempting as an important molecule in energy-stressed cells. It is made from amino acids, not from fat oxidation.",
"Arachidonic acid is tempting as a fatty acid product. It comes from dietary linoleate and does not depend on carnitine."
]
},
"fig": [
"figs/lib/ketone-bodies.svg",
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 1 · Fatty Acid Oxidation",
"s": "A 7-year-old boy goes about 24 hours without food on a camping trip. He becomes weak, vomits and grows lethargic. His glucose is 24 mg/dL, acetoacetate is undetectable, and his liver is mildly enlarged with slightly raised transaminases. He has a seizure in the emergency department. Which enzyme is most likely deficient?",
"c": [
"Glucose-6-phosphatase",
"Glycogen phosphorylase",
"Acetyl-CoA carboxylase",
"Acid α-glucosidase",
"Acyl-CoA dehydrogenase"
],
"a": 4,
"e": "About 24 hours without food is when the body shifts from glycogen to fat. Glucose of 24 mg/dL with undetectable acetoacetate means the liver cannot oxidize fatty acids, since that is the source of ketones.\n\nThat observation also rules out the glycogen disorders. In glycogen storage diseases (glucose-6-phosphatase, phosphorylase deficiency), the liver cannot release glucose from glycogen, but fat oxidation works, so ketones are made. In Pompe disease (acid α-glucosidase), the problem is lysosomal glycogen in muscle and heart, without fasting hypoglycemia.\n\nA defect in β-oxidation fits instead. The enzyme in the choices that performs β-oxidation is acyl CoA dehydrogenase, the first step of each turn. A childhood presentation after a long fast, with an enlarged fatty liver, raised transaminases and a seizure from hypoglycemia, is classic medium-chain acyl CoA dehydrogenase (MCAD) deficiency.\n\nTakeaway: Fasting hypoglycemia without ketones means a β-oxidation defect, classically MCAD deficiency.",
"w": [
"Glucose-6-phosphatase deficiency (von Gierke) causes hypoglycemia with lactic acidosis, but ketones are still made.",
"Glycogen phosphorylase deficiency (Hers) causes mild hypoglycemia with ketosis.",
"Acetyl CoA carboxylase makes malonyl CoA for fat synthesis; its loss would not block fat oxidation.",
"Acid α-glucosidase deficiency (Pompe) affects muscle and heart, not fasting glucose.",
""
],
"xp": {
"ask": "The stem describes a 7-year-old with severe hypoglycemia, no ketones, an enlarged liver and a seizure after a day without food, and asks which enzyme is deficient. It is testing how to separate fat oxidation defects from glycogen disorders.",
"core": "After about a day without food, glycogen runs out and the liver switches to burning fat. Burning fat makes ketones and powers glucose production.\n\nThis boy has very low sugar and no ketones, so fat burning failed. That rules out the glycogen diseases: in those, the liver cannot release glucose from glycogen, but it can still burn fat, so ketones appear.\n\nThe enzyme that starts each turn of fat burning is acyl CoA dehydrogenase. Its medium-chain form, MCAD, is the classic culprit in a child who gets sick after a long fast.",
"pick": [
"Glucose-6-phosphatase is tempting because it causes severe fasting hypoglycemia and a big liver. But fat burning works, so ketones would be present.",
"Glycogen phosphorylase is tempting as another liver glycogen enzyme. Its deficiency also leaves ketones intact.",
"Acetyl CoA carboxylase is tempting as a fat-related enzyme. But it makes fat; losing it would not stop fat burning.",
"Acid α-glucosidase is tempting as a glycogen enzyme. It causes Pompe disease, which affects muscle and heart, not fasting sugar.",
""
]
},
"fig": [
"figs/lib/ketone-bodies.svg",
"figs/lib/carnitine-shuttle.svg"
]
},
{
"t": "Lecture 2 · Fatty Acid & TAG Synthesis",
"s": "Rats are fed a high-carbohydrate, high-protein diet for several weeks. Their liver cells show active fatty acid synthesis and almost no β-oxidation. A rise in which molecule most directly blocks β-oxidation in these cells?",
"c": [
"Malonyl-CoA",
"Citrate",
"Carnitine",
"NADPH",
"Acetoacetate"
],
"a": 0,
"e": "In the fed state (high carbohydrate and protein), insulin is high and the liver has plenty of citrate. Insulin dephosphorylates and activates acetyl CoA carboxylase (ACC), and citrate polymerizes and activates it. ACC makes malonyl CoA, the committed building block of fatty acid synthesis.\n\nMalonyl CoA has a second job. It inhibits carnitine palmitoyltransferase I (CPT I), the enzyme on the outer mitochondrial membrane that attaches long-chain fatty acids to carnitine so they can enter the mitochondria. With CPT I blocked, fatty acids cannot reach the matrix, so β-oxidation stops.\n\nThis prevents a futile cycle: the liver does not burn the fatty acids it has just made. In fasting, glucagon and AMPK switch ACC off, malonyl CoA falls and β-oxidation resumes.\n\nTakeaway: Malonyl CoA, made by ACC in the fed state, inhibits CPT I and blocks β-oxidation.",
"w": [
"",
"Citrate activates ACC but does not directly block β-oxidation.",
"Carnitine is needed for fatty acid entry; more carnitine would not block oxidation.",
"NADPH is used in fatty acid synthesis but does not inhibit CPT I.",
"Acetoacetate is a ketone body produced by fat oxidation, not an inhibitor of it."
],
"xp": {
"ask": "The stem describes rats on a high-carbohydrate, high-protein diet whose livers are making fat and barely burning it, and asks which molecule blocks β-oxidation. It is testing reciprocal control of fat synthesis and oxidation.",
"core": "When food is plentiful, insulin tells the liver to build fat. The first committed step makes malonyl CoA.\n\nMalonyl CoA also works as a stop sign for fat burning. It blocks CPT I, the gate fatty acids must pass to get into the mitochondria. With the gate shut, fat cannot be burned.\n\nThat is sensible: the liver should not burn the fat it is busy making. When fasting starts, malonyl CoA falls, the gate opens and fat burning resumes.",
"pick": [
"",
"Citrate is tempting because it is high in the fed state and activates fat synthesis. But it acts through ACC; it does not directly block fat burning.",
"Carnitine is tempting because it controls fat entry into mitochondria. But carnitine is needed for entry; it does not block it.",
"NADPH is tempting because it is needed to make fat. It does not block fat burning.",
"Acetoacetate is tempting as a fat metabolism molecule. It is a product of fat burning, not a brake on it."
]
},
"fig": [
"figs/lib/carnitine-shuttle.svg",
"figs/lib/fa-synthesis.svg"
]
},
{
"t": "Lecture 4 · Complex Lipid Metabolism",
"s": "A 32-week preterm infant develops grunting and intercostal retractions within an hour of birth. Chest x-ray shows a diffuse ground-glass pattern. Deficiency of which molecule, made by type II pneumocytes, best explains these findings?",
"c": [
"Dipalmitoylphosphatidylcholine",
"Phosphatidylinositol bisphosphate",
"Sphingomyelin",
"Cardiolipin",
"Platelet-activating factor"
],
"a": 0,
"e": "Grunting and retractions within an hour of birth in a 32-week infant, with a ground-glass chest x-ray, is neonatal respiratory distress syndrome. The lungs have not yet made enough surfactant, which normally appears in adequate amounts around 34–35 weeks.\n\nSurfactant is a mixture of phospholipids and proteins secreted by type II pneumocytes. Its main active component is dipalmitoylphosphatidylcholine (DPPC), a lecithin with two saturated palmitate chains. Those straight chains pack tightly at the air–water interface and sharply lower surface tension, especially as alveoli shrink during expiration. Without enough DPPC, surface tension stays high, small alveoli collapse at the end of each breath (diffuse atelectasis, the ground-glass pattern), compliance falls and the infant works hard to breathe.\n\nFetal lung maturity is assessed by the lecithin/sphingomyelin ratio in amniotic fluid; a ratio of 2 or more suggests mature lungs. Maternal corticosteroids before preterm delivery speed up surfactant production.\n\nTakeaway: Dipalmitoylphosphatidylcholine is the main surfactant lipid; its deficiency causes neonatal RDS.",
"w": [
"",
"PIP₂ is a signaling phospholipid split by phospholipase C; it is not the surfactant component.",
"Sphingomyelin is the reference lipid in the L/S ratio, not the active surfactant.",
"Cardiolipin is found in the inner mitochondrial membrane, not surfactant.",
"Platelet-activating factor is an inflammatory ether lipid, not a surfactant."
],
"xp": {
"ask": "The stem describes a 32-week infant with respiratory distress and a ground-glass x-ray, and asks which molecule made by type II pneumocytes is lacking. It is testing the chemistry of surfactant.",
"core": "Each alveolus is lined by a thin film of water, and the pull of that water tends to collapse it. Surfactant breaks that pull.\n\nSurfactant is made by type II pneumocytes, and its main ingredient is a phospholipid called dipalmitoylphosphatidylcholine, or DPPC. It has two straight, saturated fatty acid tails that pack tightly at the surface and lower surface tension, especially as the alveolus gets small.\n\nBabies make enough DPPC from about 34 weeks. Born at 32 weeks, this infant does not have enough, so his alveoli collapse each time he breathes out. Doctors judge lung maturity before birth by comparing lecithin with sphingomyelin in amniotic fluid.",
"pick": [
"",
"PIP₂ is tempting as a well-known membrane phospholipid. But it is a signaling lipid, not part of surfactant.",
"Sphingomyelin is tempting because it appears in the L/S ratio. It serves as the comparison lipid; lecithin is the surfactant.",
"Cardiolipin is tempting as another specialized phospholipid. It belongs in mitochondrial membranes.",
"Platelet-activating factor is tempting because it is a phospholipid found in the lung. It is an inflammatory mediator, not surfactant."
]
},
"fig": [
"figs/crs/rph-surfactant"
]
},
{
"t": "Lecture 4 · Complex Lipid Metabolism",
"s": "A 41-year-old woman has fatigue, intermittent dark morning urine and a Budd-Chiari thrombosis. Flow cytometry shows her red cells lack CD55 and CD59. The defect most likely affects the synthesis of which structure?",
"c": [
"Spectrin–ankyrin complex of the RBC skeleton",
"Glycosylphosphatidylinositol membrane anchor",
"Band 3 anion exchanger in the RBC membrane",
"Glutathione reductase–NADPH redox system",
"Heme ring by δ-ALA synthase in erythroblasts"
],
"a": 1,
"e": "Dark morning urine, fatigue and an unusual site of venous thrombosis (Budd-Chiari, the hepatic veins) suggest paroxysmal nocturnal hemoglobinuria (PNH). Flow cytometry showing red cells lacking CD55 and CD59 confirms it.\n\nCD55 (decay-accelerating factor) and CD59 (MAC-inhibitory protein, protectin) protect cells from complement. Both are attached to the outer surface of the membrane by a glycosylphosphatidylinositol (GPI) anchor, a glycolipid built on phosphatidylinositol. In PNH, an acquired mutation in the PIGA gene in a hematopoietic stem cell prevents synthesis of the GPI anchor. Every cell descended from that clone, red cells, white cells and platelets, lacks all GPI-anchored proteins.\n\nWithout CD55 and CD59, complement attacks the red cells and lyses them inside the vessels, releasing hemoglobin into the urine. Complement-activated platelets drive thrombosis. Eculizumab, a C5 inhibitor, blocks the attack.\n\nTakeaway: PNH = PIGA mutation → no GPI anchor → no CD55/CD59 → complement-mediated intravascular hemolysis and thrombosis.",
"w": [
"Spectrin–ankyrin defects cause hereditary spherocytosis, with normal CD55 and CD59.",
"",
"Band 3 defects also cause spherocytosis, not loss of GPI-anchored proteins.",
"Glutathione and NADPH problems (G6PD deficiency) cause oxidative hemolysis, not CD55/CD59 loss.",
"Heme synthesis defects cause sideroblastic anemia, not complement-mediated hemolysis."
],
"xp": {
"ask": "The stem describes dark morning urine, a hepatic vein thrombosis and red cells missing CD55 and CD59, and asks which structure's synthesis is defective. It is testing PNH and the GPI anchor.",
"core": "Your red cells carry proteins on their surface that protect them from complement, the immune system's hole-punching proteins. Two of the most important are CD55 and CD59.\n\nThese proteins are attached to the cell by a special lipid anchor called the GPI anchor. In PNH, a stem cell in the bone marrow picks up a mutation that stops it from making that anchor. All the blood cells that come from that stem cell are missing CD55 and CD59.\n\nWithout protection, complement bursts the red cells inside the blood vessels, so hemoglobin spills into the urine. Complement also activates platelets, causing clots in unusual places like the liver veins.",
"pick": [
"Spectrin and ankyrin are tempting because they are red cell membrane proteins. Their defects cause spherocytosis, not loss of CD55 and CD59.",
"",
"Band 3 is tempting for the same reason. It is a membrane transport protein, and its defects also cause spherocytosis.",
"The glutathione system is tempting because it protects red cells. But that is protection against oxidants, as in G6PD deficiency, not against complement.",
"Heme synthesis is tempting because it relates to red cells and hemoglobin. Its defects cause anemia, not complement attack."
]
}
},
{
"t": "Lecture 4 · Complex Lipid Metabolism",
"s": "An investigator adds an α1-adrenergic agonist to vascular smooth muscle cells and measures a rapid fall in one membrane phospholipid while IP3 rises. Which phospholipid falls?",
"c": [
"Phosphatidylcholine",
"Phosphatidylserine",
"Phosphatidylethanolamine",
"Phosphatidylinositol 4,5-bisphosphate",
"Sphingomyelin"
],
"a": 3,
"e": "α1-Adrenergic receptors are coupled to Gq. When an agonist binds, Gq activates phospholipase C (PLC-β), which acts on a minor membrane phospholipid: phosphatidylinositol 4,5-bisphosphate (PIP₂).\n\nPLC splits PIP₂ into two second messengers. Inositol 1,4,5-trisphosphate (IP₃) is water-soluble and diffuses to the endoplasmic (sarcoplasmic) reticulum, where it opens IP₃ receptor channels and releases Ca²⁺. Diacylglycerol (DAG) stays in the membrane and, with Ca²⁺, activates protein kinase C. In vascular smooth muscle, the Ca²⁺ rise triggers contraction, which is why α1 agonists cause vasoconstriction.\n\nSo as IP₃ rises, PIP₂ falls. The other phospholipids listed are structural and are not cleaved by PLC in this pathway.\n\nTakeaway: Gq → phospholipase C → PIP₂ split into IP₃ (Ca²⁺ release) and DAG (protein kinase C).",
"w": [
"Phosphatidylcholine is the most abundant membrane phospholipid but is not the PLC substrate that yields IP₃.",
"Phosphatidylserine sits on the inner leaflet and flips out in apoptosis; it is not cleaved here.",
"Phosphatidylethanolamine is a structural phospholipid, not the IP₃ source.",
"",
"Sphingomyelin is cleaved by sphingomyelinase to ceramide, not to IP₃."
],
"xp": {
"ask": "The stem describes α1 stimulation of smooth muscle causing one membrane phospholipid to fall while IP₃ rises, and asks which phospholipid. It is testing the Gq–phospholipase C pathway.",
"core": "α1 receptors use a G protein called Gq. Gq switches on phospholipase C, an enzyme that cuts a particular membrane lipid, PIP₂.\n\nCutting PIP₂ makes two messengers. IP₃ floats into the cell and releases calcium from internal stores. DAG stays in the membrane and switches on protein kinase C. In blood vessel muscle, the calcium makes the muscle contract.\n\nSo when IP₃ goes up, the lipid it was cut from, PIP₂, goes down.",
"pick": [
"Phosphatidylcholine is tempting because it is the most common membrane phospholipid. But it is not the one phospholipase C cuts to make IP₃.",
"Phosphatidylserine is tempting as another membrane phospholipid. It has no role in making IP₃.",
"Phosphatidylethanolamine is tempting for the same reason. It is a structural lipid only.",
"",
"Sphingomyelin is tempting because it is also broken down to signal. Its product is ceramide, not IP₃."
]
},
"fig": [
"figs/lib/eicosanoid-cascade.svg"
]
},
{
"t": "Lecture 4 · Complex Lipid Metabolism",
"s": "A man bitten by a pit viper develops local tissue destruction and hemolysis. A key venom enzyme cleaves membrane phospholipids at the sn-2 position. Which product of this reaction feeds inflammatory mediator synthesis?",
"c": [
"Inositol trisphosphate",
"Arachidonic acid",
"Phosphocholine",
"Diacylglycerol",
"Ceramide"
],
"a": 1,
"e": "Pit viper venom is rich in phospholipase A₂ (PLA₂). This enzyme cleaves the ester bond at carbon 2 (sn-2) of membrane glycerophospholipids, releasing the fatty acid at that position and leaving a lysophospholipid.\n\nThe sn-2 position of membrane phospholipids is often occupied by arachidonic acid (20:4). Releasing it is the rate-limiting step for making eicosanoids: arachidonic acid is converted by cyclooxygenase to prostaglandins and thromboxane, and by lipoxygenase to leukotrienes, driving inflammation, pain and swelling.\n\nThe other product, a lysophospholipid such as lysolecithin, acts like a detergent and disrupts cell membranes, contributing to the hemolysis and local tissue destruction.\n\nTakeaway: Phospholipase A₂ releases arachidonic acid from sn-2, feeding eicosanoid synthesis; lysolecithin damages membranes.",
"w": [
"IP₃ is produced by phospholipase C from PIP₂, not by phospholipase A₂.",
"",
"Phosphocholine is released from the head group by phospholipase C or D, not A₂.",
"Diacylglycerol is a phospholipase C product, not a phospholipase A₂ product.",
"Ceramide comes from sphingomyelin by sphingomyelinase."
],
"xp": {
"ask": "The stem describes snake venom with an enzyme that cleaves phospholipids at the sn-2 position, and asks which product feeds inflammatory mediator synthesis. It is testing phospholipase A₂.",
"core": "Membrane phospholipids have two fatty acid tails, one at carbon 1 and one at carbon 2. Phospholipase A₂ cuts off the tail at carbon 2.\n\nThat second-position tail is often arachidonic acid, the raw material for prostaglandins, thromboxanes and leukotrienes. Releasing it fuels inflammation, pain and swelling.\n\nWhat is left behind, a phospholipid with one tail, acts like soap and breaks open cell membranes. Together these explain the tissue damage and hemolysis after a snakebite.",
"pick": [
"IP₃ is tempting because it is a famous phospholipid-derived messenger. It comes from phospholipase C acting on PIP₂.",
"",
"Phosphocholine is tempting because it is part of a phospholipid. It is the head group, released by a different phospholipase.",
"Diacylglycerol is tempting for the same reason. It is a phospholipase C product.",
"Ceramide is tempting as a lipid signal. It comes from sphingomyelin, not glycerophospholipids."
]
},
"fig": [
"figs/lib/eicosanoid-cascade.svg"
]
},
{
"t": "Lecture 4 · Complex Lipid Metabolism",
"s": "A 5-month-old boy of Ashkenazi descent has an exaggerated startle to noise, hypotonia and loss of head control. Fundoscopy shows bilateral cherry-red maculae. The abdomen is soft with no organomegaly. Which substance accumulates in his neurons?",
"c": [
"Sphingomyelin",
"Glucocerebroside",
"GM2 ganglioside",
"Sulfatide",
"Globotriaosylceramide"
],
"a": 2,
"e": "An exaggerated startle to noise (hyperacusis), loss of motor milestones and cherry-red maculae in a 5-month-old of Ashkenazi descent is classic Tay-Sachs disease. The soft abdomen with no organomegaly is an important negative: it separates Tay-Sachs from Niemann-Pick type A, which also has a cherry-red spot but enlarges the liver and spleen.\n\nTay-Sachs is caused by deficiency of hexosaminidase A (an α-subunit mutation). This lysosomal enzyme removes N-acetylgalactosamine from GM2 ganglioside to make GM3. Without it, GM2 ganglioside accumulates in neuronal lysosomes, seen as \"onion-skin\" lysosomes on electron microscopy. Neurons swell and die, causing progressive neurodegeneration. The cherry-red spot appears because ganglion cells around the fovea become pale with stored lipid, while the fovea, which has no ganglion cells, keeps its red color.\n\nTakeaway: Cherry-red spot, no organomegaly, Ashkenazi infant = Tay-Sachs: hexosaminidase A deficiency, GM2 ganglioside storage.",
"w": [
"Sphingomyelin accumulates in Niemann-Pick disease, which causes hepatosplenomegaly.",
"Glucocerebroside accumulates in Gaucher disease, which causes hepatosplenomegaly and bone disease.",
"",
"Sulfatide accumulates in metachromatic leukodystrophy, which causes demyelination without a cherry-red spot.",
"Globotriaosylceramide accumulates in Fabry disease, which presents later with pain and renal disease."
],
"xp": {
"ask": "The stem describes an Ashkenazi infant with exaggerated startle, hypotonia, cherry-red maculae and no organ enlargement, and asks what accumulates in his neurons. It is testing Tay-Sachs disease.",
"core": "Lysosomes break down complex lipids one piece at a time, each step done by a different enzyme. If one enzyme is missing, the lipid just before that step piles up.\n\nIn Tay-Sachs, the missing enzyme is hexosaminidase A, which breaks down GM2 ganglioside. GM2 builds up in nerve cells, which swell and die. Babies lose milestones, become floppy and are startled easily by noise.\n\nThe cherry-red spot appears because the nerve cells around the center of the retina turn pale with lipid, making the normal red center stand out. Unlike Niemann-Pick, Tay-Sachs does not enlarge the liver or spleen.",
"pick": [
"Sphingomyelin is tempting because Niemann-Pick also causes a cherry-red spot. But Niemann-Pick enlarges the liver and spleen, which this baby does not have.",
"Glucocerebroside is tempting as the most common lysosomal storage lipid. Gaucher disease mainly affects the spleen, liver and bones.",
"",
"Sulfatide is tempting because it causes neurologic decline. Metachromatic leukodystrophy damages white matter and does not cause a cherry-red spot.",
"Globotriaosylceramide is tempting as another sphingolipid. Fabry disease appears later, with pain and kidney problems."
]
},
"fig": [
"figs/lib/sphingolipidoses.svg"
]
},
{
"t": "Lecture 4 · Complex Lipid Metabolism",
"s": "A 30-year-old man has bone pain, a hip fracture and a spleen palpable to the pelvis. Platelets are 60,000/µL. Bone marrow shows large macrophages with fibrillary, crumpled-tissue-paper cytoplasm. Which enzyme would be infused to treat him?",
"c": [
"Sphingomyelinase",
"α-Galactosidase A",
"Hexosaminidase A",
"Glucocerebrosidase",
"Arylsulfatase A"
],
"a": 3,
"e": "Bone pain with a fracture, a massively enlarged spleen and low platelets in a young adult, with marrow macrophages that look like crumpled tissue paper, is Gaucher disease type 1, the most common lysosomal storage disease.\n\nGaucher disease is caused by deficiency of glucocerebrosidase (β-glucosidase), which removes glucose from glucocerebroside, leaving ceramide. Glucocerebroside comes mainly from the turnover of old blood cell membranes, so it accumulates in the macrophages of the spleen, liver and bone marrow. These swollen \"Gaucher cells\" have a fibrillary, crumpled-paper cytoplasm. They enlarge the spleen (which traps platelets, causing thrombocytopenia), crowd the marrow, and weaken bone, causing pain, avascular necrosis and fractures. Type 1 spares the brain.\n\nBecause the problem is in macrophages, which take up enzyme from the blood, it can be treated by infusing recombinant glucocerebrosidase (imiglucerase), modified to target macrophage mannose receptors.\n\nTakeaway: Gaucher disease: glucocerebrosidase deficiency, crumpled-paper macrophages, hepatosplenomegaly and bone disease; treat with enzyme replacement.",
"w": [
"Sphingomyelinase deficiency is Niemann-Pick, with foamy (not crumpled-paper) macrophages.",
"α-Galactosidase A deficiency is Fabry disease, with pain and renal disease, not massive splenomegaly.",
"Hexosaminidase A deficiency is Tay-Sachs, a neurologic disease of infancy.",
"",
"Arylsulfatase A deficiency is metachromatic leukodystrophy, a demyelinating disease."
],
"xp": {
"ask": "The stem describes an adult with bone pain, a fracture, a huge spleen, low platelets and marrow macrophages that look like crumpled tissue paper, and asks which enzyme to infuse. It is testing Gaucher disease.",
"core": "When old blood cells are broken down, their membrane lipids are digested in macrophages. One of those lipids is glucocerebroside, which needs the enzyme glucocerebrosidase to be broken down.\n\nIn Gaucher disease that enzyme is missing, so the lipid piles up inside macrophages in the spleen, liver and bone marrow. The swollen cells look like crumpled tissue paper. The spleen gets huge and traps platelets, and the packed bone marrow weakens bone, causing pain and fractures.\n\nBecause macrophages can take up enzyme from the blood, giving the missing enzyme by infusion works well.",
"pick": [
"Sphingomyelinase is tempting because Niemann-Pick also causes a big spleen. But its macrophages look foamy, not like crumpled paper.",
"α-Galactosidase A is tempting as another enzyme given as replacement therapy. It treats Fabry disease, which causes pain and kidney failure.",
"Hexosaminidase A is tempting as a famous lysosomal enzyme. Its deficiency is Tay-Sachs, a brain disease of infants.",
"",
"Arylsulfatase A is tempting as another lysosomal enzyme. Its deficiency damages white matter in the brain."
]
},
"fig": [
"figs/lib/sphingolipidoses.svg"
]
},
{
"t": "Lecture 4 · Complex Lipid Metabolism",
"s": "A 19-year-old man has burning pain in his hands and feet during exercise, decreased sweating and clusters of dark-red papules on his lower trunk. Urinalysis shows proteinuria. His mother is healthy, but her brother needed dialysis at 45. What is the inheritance and deficient enzyme?",
"c": [
"Autosomal recessive, β-galactosidase",
"Autosomal recessive, glucocerebrosidase",
"X-linked recessive, iduronate sulfatase",
"Autosomal dominant, α-galactosidase A",
"X-linked recessive, α-galactosidase A"
],
"a": 4,
"e": "Burning pain in the hands and feet (small-fiber neuropathy), decreased sweating, dark-red papules on the lower trunk (angiokeratomas) and proteinuria in a young man are classic Fabry disease.\n\nFabry disease is caused by deficiency of α-galactosidase A, which removes the terminal galactose from globotriaosylceramide (Gb3). Gb3 accumulates in the endothelium, kidney, heart and small nerve fibers, causing painful neuropathy, angiokeratomas, hypohidrosis, progressive kidney failure, cardiomyopathy and strokes.\n\nThe family history gives the inheritance. His mother is healthy, but her brother needed dialysis at 45. A disease passed from an unaffected mother to her son, with an affected maternal uncle, is X-linked recessive. Fabry and Hunter syndrome are the only X-linked lysosomal storage diseases; all the others are autosomal recessive. Enzyme replacement therapy is available.\n\nTakeaway: Fabry disease: X-linked α-galactosidase A deficiency, painful neuropathy, angiokeratomas, hypohidrosis and kidney failure.",
"w": [
"β-Galactosidase deficiency is GM1 gangliosidosis, a neurologic disease of infancy.",
"Glucocerebrosidase deficiency is Gaucher disease, with splenomegaly and bone disease.",
"Iduronate sulfatase deficiency is Hunter syndrome, X-linked but a mucopolysaccharidosis with coarse features.",
"Fabry disease is not autosomal dominant; the affected maternal uncle fits X-linked inheritance.",
""
],
"xp": {
"ask": "The stem describes a young man with burning pain in his hands and feet, reduced sweating, red skin papules and proteinuria, whose maternal uncle needed dialysis. It asks for the inheritance pattern and the deficient enzyme, testing Fabry disease.",
"core": "Fabry disease is a storage disease where a lipid called globotriaosylceramide piles up because the enzyme α-galactosidase A is missing.\n\nThe lipid builds up in small blood vessels, nerves, the kidneys and the heart. That causes burning pain in the hands and feet, small dark-red skin bumps, reduced sweating, and eventually kidney failure.\n\nThe family tree tells you the inheritance. A healthy mother has an affected brother and an affected son. That is the X-linked pattern: the mother carries the gene and passes it to her sons.",
"pick": [
"β-Galactosidase is tempting because the name is close. Its deficiency causes GM1 gangliosidosis, a brain disease of babies.",
"Glucocerebrosidase is tempting as the most common storage disease enzyme. Gaucher disease affects the spleen and bones.",
"Iduronate sulfatase is tempting because Hunter syndrome is also X-linked. But it is a sugar storage disease with coarse facial features, not this picture.",
"Autosomal dominant is tempting because the enzyme is right. But a healthy mother with an affected brother and son points to X-linked.",
""
]
},
"fig": [
"figs/lib/sphingolipidoses.svg"
]
},
{
"t": "Lecture 4 · Complex Lipid Metabolism",
"s": "A 7-month-old girl has extreme irritability, feeding difficulty, stiffness and poor head control. MRI shows diffuse white matter loss, and brain biopsy shows clusters of multinucleated macrophages. Accumulation of which toxic lipid most directly kills her oligodendrocytes?",
"c": [
"Psychosine",
"Sulfatide",
"Ceramide",
"Sphingomyelin",
"GM1 ganglioside"
],
"a": 0,
"e": "Extreme irritability, stiffness and loss of head control in a young infant, with diffuse white matter loss on MRI and multinucleated macrophages (globoid cells) on biopsy, is Krabbe disease (globoid cell leukodystrophy).\n\nKrabbe disease is caused by deficiency of galactocerebrosidase (galactosylceramidase). Galactocerebroside is a major lipid of myelin. Without the enzyme, it cannot be broken down, and macrophages engulf it, fusing into multinucleated globoid cells.\n\nBut the damage to oligodendrocytes comes mainly from a related molecule: psychosine (galactosylsphingosine), the deacylated form of galactocerebroside, which the same enzyme normally degrades. Psychosine is highly toxic to oligodendrocytes and Schwann cells. As they die, myelin is lost in the brain and peripheral nerves, causing rapid neurologic decline.\n\nTakeaway: Krabbe disease: galactocerebrosidase deficiency; psychosine kills oligodendrocytes; globoid cells on biopsy.",
"w": [
"",
"Sulfatide accumulates in metachromatic leukodystrophy, which lacks globoid cells.",
"Ceramide is a downstream product and does not accumulate in Krabbe disease.",
"Sphingomyelin accumulates in Niemann-Pick disease.",
"GM1 ganglioside accumulates in GM1 gangliosidosis, not Krabbe disease."
],
"xp": {
"ask": "The stem describes an infant with irritability, stiffness, white matter loss and multinucleated macrophages on brain biopsy, and asks which toxic lipid kills the myelin-forming cells. It is testing Krabbe disease.",
"core": "Myelin is rich in a lipid called galactocerebroside. Krabbe disease is a lack of the enzyme that breaks it down.\n\nThe buildup is seen as large macrophages with many nuclei, called globoid cells. But what actually kills the myelin-making cells is a closely related molecule, psychosine. The same enzyme normally clears psychosine, and without it psychosine poisons oligodendrocytes.\n\nAs those cells die, myelin is lost throughout the brain, and the baby becomes irritable, stiff and loses skills quickly.",
"pick": [
"",
"Sulfatide is tempting because it also builds up in a white matter disease, metachromatic leukodystrophy. That disease does not have globoid cells.",
"Ceramide is tempting as a sphingolipid in this pathway. It is downstream of the block and does not pile up.",
"Sphingomyelin is tempting as a myelin lipid. It accumulates in Niemann-Pick disease.",
"GM1 ganglioside is tempting as another storage lipid in infants. It belongs to GM1 gangliosidosis."
]
},
"fig": [
"figs/lib/sphingolipidoses.svg"
]
},
{
"t": "Lecture 4 · Complex Lipid Metabolism",
"s": "A 2-year-old has hepatosplenomegaly, failure to thrive and progressive loss of motor skills. Bone marrow shows macrophages with many small uniform clear vacuoles, and electron microscopy shows concentric lamellar bodies. Which reaction is defective?",
"c": [
"Glucocerebroside → glucose + ceramide",
"Sphingomyelin → phosphocholine + ceramide",
"GM2 → GM3 + N-acetylgalactosamine",
"Sulfatide → sulfate + galactocerebroside",
"Ceramide → sphingosine + fatty acid"
],
"a": 1,
"e": "Hepatosplenomegaly, failure to thrive and loss of motor skills in a young child, with marrow macrophages full of small uniform clear vacuoles (foam cells) and concentric lamellar (\"zebra\") bodies on electron microscopy, points to Niemann-Pick disease.\n\nTypes A and B are caused by deficiency of acid sphingomyelinase. This lysosomal enzyme removes the phosphocholine head group from sphingomyelin, leaving ceramide. Sphingomyelin is abundant in cell membranes and myelin, so when it cannot be broken down it accumulates in macrophages of the liver, spleen and marrow (foam cells) and in neurons. Type A, in infancy, has severe neurodegeneration and often a cherry-red spot; type B spares the brain.\n\nTakeaway: Niemann-Pick: sphingomyelinase deficiency, foam cells with zebra bodies, hepatosplenomegaly and neurodegeneration.",
"w": [
"Glucocerebroside breakdown is defective in Gaucher disease, with crumpled-paper cells.",
"",
"GM2 breakdown is defective in Tay-Sachs, which spares the liver and spleen.",
"Sulfatide breakdown is defective in metachromatic leukodystrophy.",
"Ceramide breakdown (acid ceramidase) is defective in Farber disease, with joint and skin nodules."
],
"xp": {
"ask": "The stem describes a child with liver and spleen enlargement, loss of motor skills and foamy macrophages with lamellar bodies, and asks which reaction is defective. It is testing Niemann-Pick disease.",
"core": "Sphingomyelin is a common lipid in cell membranes and myelin. In lysosomes, the enzyme sphingomyelinase breaks it down by removing its phosphocholine head, leaving ceramide.\n\nIn Niemann-Pick disease this enzyme is missing. Sphingomyelin builds up in macrophages, which become foamy, enlarging the liver and spleen. It also builds up in nerve cells, causing loss of skills. Under the electron microscope, the stored lipid forms layered, zebra-like bodies.",
"pick": [
"Glucocerebroside breakdown is tempting because Gaucher disease also enlarges the spleen. But Gaucher cells look like crumpled paper, not foamy.",
"",
"GM2 breakdown is tempting because Tay-Sachs is a neurodegenerative storage disease. But it spares the liver and spleen.",
"Sulfatide breakdown is tempting as another lysosomal step. That defect is a white matter disease without organ enlargement.",
"Ceramide breakdown is tempting because ceramide is in the pathway. Its defect is Farber disease, with joint and skin nodules."
]
},
"fig": [
"figs/lib/sphingolipidoses.svg"
]
},
{
"t": "Lecture 5 · Eicosanoid Metabolism",
"s": "A 9-year-old girl with asthma takes ibuprofen for a sprained ankle and within an hour develops wheezing, nasal congestion and flushing. She has nasal polyps. Which shift in arachidonic acid metabolism best explains her reaction?",
"c": [
"Less substrate for 5-lipoxygenase",
"Inhibition of phospholipase A2",
"Inhibition of the leukotriene receptor",
"More thromboxane synthase activity",
"More substrate for 5-lipoxygenase"
],
"a": 4,
"e": "Wheezing, nasal congestion and flushing within an hour of an NSAID in a child with asthma and nasal polyps is NSAID- (aspirin-) exacerbated respiratory disease.\n\nArachidonic acid released from membranes can go down two main pathways. Cyclooxygenase (COX-1 and COX-2) makes prostaglandins and thromboxane. 5-Lipoxygenase makes leukotrienes. Ibuprofen blocks both COX enzymes. Arachidonic acid that would have gone to prostaglandins is now available to 5-lipoxygenase, so more leukotrienes are made, especially the cysteinyl leukotrienes LTC₄, LTD₄ and LTE₄. These are potent bronchoconstrictors that also increase mucus and vascular permeability.\n\nThe loss of protective PGE₂, which normally restrains leukotriene production and mast cell activation, adds to the shift. Leukotriene receptor antagonists or 5-lipoxygenase inhibitors can help.\n\nTakeaway: NSAIDs block COX, shunting arachidonic acid to 5-lipoxygenase and raising bronchoconstricting leukotrienes.",
"w": [
"Less substrate for 5-lipoxygenase would reduce leukotrienes and relieve asthma.",
"NSAIDs do not inhibit phospholipase A₂; corticosteroids do.",
"Blocking the leukotriene receptor would prevent, not cause, bronchospasm.",
"NSAIDs reduce thromboxane by blocking COX; they do not increase thromboxane synthase.",
""
],
"xp": {
"ask": "The stem describes a child with asthma and nasal polyps who wheezes after ibuprofen, and asks which shift in arachidonic acid metabolism explains it. It is testing NSAID-exacerbated respiratory disease.",
"core": "Arachidonic acid can be turned into two families of molecules. The COX enzymes make prostaglandins. The 5-lipoxygenase enzyme makes leukotrienes, which tighten the airways.\n\nIbuprofen blocks the COX enzymes. The arachidonic acid that would have become prostaglandins has nowhere to go but the leukotriene pathway. More leukotrienes are made, and the airways clamp down.\n\nPeople with asthma and nasal polyps are especially sensitive to this shift.",
"pick": [
"Less leukotriene substrate is tempting because it sounds like the drug's effect on inflammation. In fact blocking COX gives the leukotriene pathway more substrate.",
"Phospholipase A₂ inhibition is tempting because it is upstream of both pathways. That is how steroids work, not NSAIDs.",
"Receptor blockade is tempting as a leukotriene-related answer. But that is what montelukast does, and it would prevent wheezing.",
"More thromboxane is tempting as another COX product. NSAIDs lower thromboxane by blocking COX.",
""
]
},
"fig": [
"figs/lib/eicosanoid-cascade.svg"
]
},
{
"t": "Lecture 5 · Eicosanoid Metabolism",
"s": "A 72-year-old man takes low-dose aspirin daily. A new platelet count is normal, but platelet function testing shows reduced aggregation. He stopped the aspirin 2 days ago. Which statement best explains why his platelets still aggregate poorly?",
"c": [
"Platelets cannot replace acetylated COX-1",
"Aspirin is still in his plasma at full levels",
"Aspirin permanently damaged his megakaryocytes",
"Aspirin raised endothelial prostacyclin for weeks",
"Aspirin blocks platelet thromboxane receptors"
],
"a": 0,
"e": "Aspirin acetylates a serine residue in the active site of cyclooxygenase-1 (and COX-2), permanently blocking the channel where arachidonic acid enters. Unlike other NSAIDs, which bind reversibly, aspirin's effect lasts as long as that enzyme molecule exists.\n\nPlatelets have no nucleus, so they cannot make new COX-1 protein. Each platelet exposed to aspirin is unable to make thromboxane A₂ for the rest of its life, about 7–10 days. Thromboxane A₂ normally amplifies platelet activation and recruits more platelets, so those platelets aggregate poorly.\n\nAspirin itself is cleared from plasma within hours. Platelet function returns only as the marrow releases new, unexposed platelets, about 10% per day. Two days after stopping, most of his platelets are still the acetylated ones. That is why aspirin is usually stopped 5–7 days before major surgery.\n\nTakeaway: Aspirin irreversibly acetylates platelet COX-1; anucleate platelets cannot replace it, so the effect lasts their lifespan.",
"w": [
"",
"Aspirin has a plasma half-life of minutes to hours; it is not still at full levels.",
"Low-dose aspirin does not damage megakaryocytes; new platelets function normally.",
"Aspirin reduces, not raises, prostacyclin, and that would not persist for weeks.",
"Aspirin blocks thromboxane synthesis, not the thromboxane receptor."
],
"xp": {
"ask": "The stem describes a man who stopped low-dose aspirin two days ago but still has poor platelet aggregation, and asks why. It is testing aspirin's irreversible action on platelets.",
"core": "Aspirin works differently from other pain relievers. It permanently attaches a chemical group to the COX-1 enzyme, disabling it for good.\n\nMost cells simply make new enzyme. Platelets cannot, because they have no nucleus. So any platelet that met aspirin cannot make thromboxane, the signal that helps platelets clump, for the rest of its 7 to 10 day life.\n\nThe aspirin itself is gone from the blood within hours. His platelet function returns only as new platelets replace the old ones, about a tenth each day.",
"pick": [
"",
"Aspirin still in the plasma is tempting as the simplest explanation. But aspirin is cleared within hours.",
"Damaged megakaryocytes is tempting because it would explain a long effect. But the new platelets they make work normally.",
"Raised prostacyclin is tempting because prostacyclin inhibits platelets. Aspirin actually reduces it slightly.",
"Thromboxane receptor blockade is tempting because thromboxane is involved. Aspirin blocks its production, not its receptor."
]
},
"fig": [
"figs/lib/eicosanoid-cascade.svg"
]
},
{
"t": "Lecture 5 · Eicosanoid Metabolism",
"s": "A 30-year-old woman is started on high-dose prednisone for a lupus flare. Which pair of eicosanoid changes is expected?",
"c": [
"Only prostaglandins fall",
"Both prostaglandins and leukotrienes fall",
"Only leukotrienes fall",
"Prostaglandins fall and leukotrienes rise",
"Thromboxane rises and prostacyclin falls"
],
"a": 1,
"e": "Corticosteroids like prednisone suppress inflammation partly by inducing lipocortin (annexin A1), a protein that inhibits phospholipase A₂.\n\nPhospholipase A₂ releases arachidonic acid from the sn-2 position of membrane phospholipids. That release is the first, rate-limiting step for all eicosanoid synthesis. Arachidonic acid then goes either to cyclooxygenase, making prostaglandins and thromboxanes, or to 5-lipoxygenase, making leukotrienes.\n\nBecause steroids act upstream of the branch point, they reduce the supply of arachidonic acid to both pathways, so prostaglandins and leukotrienes both fall. Steroids also reduce the expression of COX-2 and inflammatory cytokines. NSAIDs, by contrast, act only on cyclooxygenase, so they lower prostaglandins but not leukotrienes.\n\nTakeaway: Corticosteroids inhibit phospholipase A₂ (via lipocortin), lowering both prostaglandins and leukotrienes.",
"w": [
"Lowering only prostaglandins describes NSAIDs, which act on COX.",
"",
"Lowering only leukotrienes describes 5-lipoxygenase inhibitors like zileuton.",
"Prostaglandins falling with leukotrienes rising describes the NSAID shunt, not steroids.",
"Steroids lower both thromboxane and prostacyclin rather than shifting their balance."
],
"xp": {
"ask": "The stem describes a woman starting high-dose prednisone and asks which eicosanoid changes to expect. It is testing where corticosteroids act in the arachidonic acid cascade.",
"core": "All eicosanoids start from arachidonic acid, which is cut out of membrane phospholipids by phospholipase A₂. From there, it splits into two pathways: prostaglandins and leukotrienes.\n\nSteroids make cells produce lipocortin, which blocks phospholipase A₂. That cuts off arachidonic acid at the source, so both pathways run short.\n\nSo both prostaglandins and leukotrienes fall. NSAIDs act further down, only on the prostaglandin branch.",
"pick": [
"Only prostaglandins is tempting because that is what NSAIDs do. Steroids act higher up, before the branch point.",
"",
"Only leukotrienes is tempting if you think steroids treat asthma mainly through leukotrienes. Steroids reduce both.",
"Prostaglandins down, leukotrienes up is the NSAID shunt. Steroids reduce the supply to both pathways.",
"Thromboxane up and prostacyclin down is tempting as a classic imbalance. It describes COX-2 inhibitors, not steroids."
]
},
"fig": [
"figs/lib/eicosanoid-cascade.svg"
]
},
{
"t": "Lecture 5 · Eicosanoid Metabolism",
"s": "A researcher incubates a membrane fraction with arachidonic acid, O₂ and glutathione and finds that PGG₂ is formed but PGH₂ is not. Which activity of prostaglandin H₂ synthase is defective?",
"c": [
"Cyclooxygenase",
"Thromboxane synthase",
"Peroxidase",
"Phospholipase A2",
"5-Lipoxygenase"
],
"a": 2,
"e": "Prostaglandin H₂ synthase (the enzyme commonly called COX) is a single protein with two separate activities, performed in sequence.\n\nThe cyclooxygenase activity adds two molecules of O₂ to arachidonic acid, forming the cyclic endoperoxide PGG₂. That step clearly worked, because PGG₂ was produced.\n\nThe peroxidase activity then reduces the 15-hydroperoxy group of PGG₂ to a hydroxyl, forming PGH₂, using two molecules of reduced glutathione (GSH) as the electron donor. Because PGH₂ was not formed even though glutathione and PGG₂ were present, the peroxidase activity must be defective.\n\nPGH₂ is the common precursor for the specific prostanoids: thromboxane synthase makes TXA₂ in platelets, prostacyclin synthase makes PGI₂ in endothelium, and other synthases make PGE₂ and PGF₂α.\n\nTakeaway: PGH₂ synthase: cyclooxygenase makes PGG₂, then peroxidase (with GSH) makes PGH₂.",
"w": [
"Cyclooxygenase activity worked, since PGG₂ was made.",
"Thromboxane synthase acts after PGH₂, so its loss would not stop PGH₂ formation.",
"",
"Phospholipase A₂ releases arachidonic acid, which was supplied directly here.",
"5-Lipoxygenase is in the leukotriene pathway, not prostaglandin synthesis."
],
"xp": {
"ask": "The stem describes an experiment where PGG₂ is made but not PGH₂, and asks which activity of prostaglandin H₂ synthase is defective. It is testing the two activities of COX.",
"core": "The enzyme people call COX actually does two jobs in a row. First, its cyclooxygenase part adds oxygen to arachidonic acid, making PGG₂. Second, its peroxidase part converts PGG₂ into PGH₂, using glutathione.\n\nIn this experiment PGG₂ appeared, so the first job worked. PGH₂ did not appear, so the second job failed.\n\nThat means the peroxidase part is broken.",
"pick": [
"Cyclooxygenase is tempting because it is the name everyone knows. But it made PGG₂ successfully.",
"Thromboxane synthase is tempting as a downstream enzyme. It acts after PGH₂ is formed.",
"",
"Phospholipase A₂ is tempting because it starts the pathway. Here arachidonic acid was added directly.",
"5-Lipoxygenase is tempting as another arachidonic acid enzyme. It makes leukotrienes, not PGH₂."
]
},
"fig": [
"figs/lib/eicosanoid-cascade.svg"
]
},
{
"t": "Lecture 5 · Eicosanoid Metabolism",
"s": "A 58-year-old woman with osteoarthritis and a history of a bleeding ulcer is started on celecoxib. Two years later she has a myocardial infarction. Which imbalance is thought to raise thrombotic risk with selective COX-2 inhibitors?",
"c": [
"Less TXA₂ with PGI₂ spared",
"More leukotrienes in coronary vessels",
"Less PGE₂ in the gastric mucosa",
"Less PGI₂ with platelet TXA₂ spared",
"More phospholipase A2 activity"
],
"a": 3,
"e": "Thromboxane A₂ and prostacyclin (PGI₂) have opposite effects on clotting. TXA₂, made by platelets, promotes aggregation and vasoconstriction. PGI₂, made by endothelium, inhibits aggregation and dilates vessels. Normally the two are balanced.\n\nPlatelets make TXA₂ using COX-1 only. Much of the endothelial PGI₂, especially under shear stress, is made by COX-2.\n\nCelecoxib selectively inhibits COX-2. That protects the stomach (gastric mucosal prostaglandins come largely from COX-1), which is why it was chosen for this patient with a bleeding ulcer. But it lowers endothelial prostacyclin while leaving platelet thromboxane untouched. The balance tips toward aggregation and vasoconstriction, raising the risk of myocardial infarction and stroke, which led to the withdrawal of rofecoxib.\n\nTakeaway: COX-2 inhibitors lower PGI₂ but spare platelet TXA₂, tipping the balance toward thrombosis.",
"w": [
"Celecoxib spares, not lowers, platelet TXA₂, which comes from COX-1.",
"Leukotrienes are not the main explanation for COX-2 inhibitor thrombotic risk.",
"Less gastric PGE₂ would affect the stomach, not coronary thrombosis, and COX-2 inhibitors spare it.",
"",
"COX-2 inhibitors do not increase phospholipase A₂ activity."
],
"xp": {
"ask": "The stem describes a woman on celecoxib who has a heart attack two years later, and asks which imbalance raises thrombotic risk. It is testing COX-1 and COX-2 products.",
"core": "Two prostaglandins balance each other at the vessel wall. Thromboxane, made by platelets, makes them clump and narrows vessels. Prostacyclin, made by the vessel lining, stops clumping and widens vessels.\n\nPlatelets make thromboxane with COX-1. The vessel lining makes much of its prostacyclin with COX-2.\n\nCelecoxib blocks only COX-2. It protects the stomach, but it lowers prostacyclin while leaving platelet thromboxane untouched. The balance tips toward clotting, raising the risk of heart attack.",
"pick": [
"Less thromboxane is tempting because it would reduce clotting. But that is what aspirin does; celecoxib spares platelet COX-1.",
"More leukotrienes is tempting because blocking COX can shunt substrate. That is not the main explanation for the clotting risk.",
"Less gastric PGE₂ is tempting as a known prostaglandin effect. But COX-2 inhibitors spare the stomach, and this concerns the heart.",
"",
"More phospholipase A₂ is tempting as an upstream change. Celecoxib does not affect it."
]
},
"fig": [
"figs/lib/eicosanoid-cascade.svg"
]
},
{
"t": "Lecture 5 · Eicosanoid Metabolism",
"s": "A 16-year-old boy with persistent asthma is treated with a drug that blocks leukotriene binding to receptors on airway smooth muscle. Which leukotriene effects will this drug block?",
"c": [
"Formation of 5-HPETE",
"Formation of LTA₄",
"Release of arachidonic acid",
"Formation of thromboxane A₂",
"Actions of LTC₄, LTD₄, LTE₄"
],
"a": 4,
"e": "Montelukast and zafirlukast are leukotriene receptor antagonists. They block the cysteinyl leukotriene receptor (CysLT1) on airway smooth muscle and inflammatory cells.\n\nThat receptor is activated by the cysteinyl leukotrienes LTC₄, LTD₄ and LTE₄, which together make up the slow-reacting substance of anaphylaxis. Their actions are bronchoconstriction, increased vascular permeability and mucus secretion. Blocking the receptor prevents those effects.\n\nThe drugs do not block synthesis. 5-Lipoxygenase still makes 5-HPETE and LTA₄, and LTB₄, which acts on a different receptor to attract neutrophils, is unaffected. Zileuton is the drug that blocks 5-lipoxygenase itself.\n\nTakeaway: Montelukast and zafirlukast block the receptor for LTC₄, LTD₄ and LTE₄; synthesis continues.",
"w": [
"5-HPETE is still formed; blocking it would need a 5-lipoxygenase inhibitor like zileuton.",
"LTA₄ is still formed; the drug acts at the receptor, not on synthesis.",
"Arachidonic acid release by phospholipase A₂ is unaffected; steroids block that step.",
"Thromboxane A₂ is a COX product, unrelated to leukotriene receptors.",
""
],
"xp": {
"ask": "The stem describes a drug that blocks leukotriene binding to airway smooth muscle receptors, and asks which leukotriene effects it blocks. It is testing leukotriene receptor antagonists.",
"core": "Leukotrienes are made from arachidonic acid by 5-lipoxygenase. Three of them, LTC₄, LTD₄ and LTE₄, act on a receptor in the airways that tightens the muscle, makes vessels leaky and increases mucus.\n\nMontelukast and zafirlukast sit on that receptor and block it. The leukotrienes are still made, but they cannot act.\n\nSo the effects of LTC₄, LTD₄ and LTE₄ are blocked. Zileuton is the drug that stops leukotrienes from being made at all.",
"pick": [
"5-HPETE formation is tempting as an early leukotriene step. Blocking it needs zileuton, not a receptor blocker.",
"LTA₄ formation is tempting for the same reason. Receptor blockers leave synthesis untouched.",
"Arachidonic acid release is tempting as the start of the pathway. That is blocked by steroids.",
"Thromboxane A₂ is tempting as another eicosanoid. It comes from the COX pathway.",
""
]
},
"fig": [
"figs/lib/eicosanoid-cascade.svg"
]
},
{
"t": "Lecture 5 · Eicosanoid Metabolism",
"s": "A newborn's eicosanoid profile is studied. Which cell type in her blood will make no prostaglandins, thromboxanes or leukotrienes?",
"c": [
"Mature erythrocytes",
"Circulating platelets",
"Segmented neutrophils",
"Circulating monocytes",
"Circulating basophils"
],
"a": 0,
"e": "Almost every cell in the body can make eicosanoids, because almost every cell has phospholipase A₂ and at least one of the downstream enzymes (cyclooxygenase or lipoxygenase), and the endoplasmic reticulum where much of this machinery sits.\n\nMature red blood cells are the exception. They lose their nucleus, mitochondria, ribosomes and endoplasmic reticulum as they mature, keeping only what they need to carry oxygen and run glycolysis. They do not have the cyclooxygenase and lipoxygenase enzymes, so they make no prostaglandins, thromboxanes or leukotrienes.\n\nPlatelets, despite having no nucleus, retain COX-1 and thromboxane synthase from their megakaryocyte and make TXA₂. Neutrophils, monocytes and basophils make leukotrienes and, when activated, prostaglandins.\n\nTakeaway: All mammalian cells except mature red cells make eicosanoids.",
"w": [
"",
"Platelets make thromboxane A₂ with COX-1.",
"Neutrophils make LTB₄ and other leukotrienes.",
"Monocytes make prostaglandins and leukotrienes, especially when activated.",
"Basophils make leukotrienes and prostaglandin D₂."
],
"xp": {
"ask": "The question asks which blood cell makes no prostaglandins, thromboxanes or leukotrienes. It is testing which cells can synthesize eicosanoids.",
"core": "Eicosanoids are made by nearly every cell in the body. The cell needs to release arachidonic acid and convert it with COX or lipoxygenase enzymes.\n\nMature red blood cells are stripped down for oxygen delivery. They lose their nucleus, mitochondria and most internal machinery, including the enzymes for making eicosanoids.\n\nPlatelets also lack a nucleus, but they keep COX-1 and make thromboxane. White blood cells make leukotrienes and prostaglandins.",
"pick": [
"",
"Platelets are tempting because they have no nucleus, like red cells. But they keep COX-1 and make thromboxane.",
"Neutrophils are tempting as cells you might not associate with prostaglandins. They actively make leukotrienes.",
"Monocytes are tempting for the same reason. They make both prostaglandins and leukotrienes.",
"Basophils are tempting as a rare cell type. They make leukotrienes and prostaglandins in allergic reactions."
]
},
"fig": [
"figs/lib/eicosanoid-cascade.svg"
]
},
{
"t": "Lecture 5 · Eicosanoid Metabolism",
"s": "A 40-year-old man eats a diet completely lacking linoleic acid for many months. Which eicosanoid precursor will his cells be least able to make?",
"c": [
"Eicosapentaenoic acid",
"Arachidonic acid",
"α-Linolenic acid",
"Palmitic acid",
"Phosphatidylcholine"
],
"a": 1,
"e": "Arachidonic acid (20:4, ω-6), the main precursor of human eicosanoids, is not made from scratch. It is made from dietary linoleic acid (18:2, ω-6) by elongation and desaturation: linoleate → γ-linolenate → dihomo-γ-linolenate → arachidonate.\n\nLinoleic acid itself is essential, because humans cannot place double bonds beyond carbon 9. Without it in the diet for many months, cells run short of arachidonic acid and therefore of the prostaglandins, thromboxanes and leukotrienes made from it. Skin barrier lipids also suffer, causing scaly dermatitis.\n\nEicosapentaenoic acid (EPA, ω-3) comes from the other essential fatty acid, α-linolenic acid, so it is not limited by a lack of linoleate. Palmitate and phosphatidylcholine are made by the body.\n\nTakeaway: Arachidonic acid is made from dietary linoleic acid; without linoleate, arachidonate and its eicosanoids fall.",
"w": [
"EPA comes from α-linolenic acid, a separate ω-3 essential fatty acid.",
"",
"α-Linolenic acid is itself an essential dietary fatty acid, not made from linoleate.",
"Palmitic acid is made by fatty acid synthase and is not an eicosanoid precursor.",
"Phosphatidylcholine is made by the body and is not specifically limited by linoleate."
],
"xp": {
"ask": "The question asks which eicosanoid precursor a man cannot make on a diet lacking linoleic acid for months. It is testing where arachidonic acid comes from.",
"core": "Most prostaglandins, thromboxanes and leukotrienes are made from arachidonic acid. The body does not make arachidonic acid from scratch; it builds it by lengthening linoleic acid from the diet.\n\nLinoleic acid is essential: we cannot make it ourselves. So without linoleic acid in the diet, the body cannot make arachidonic acid, and eicosanoid production falls.\n\nOmega-3 fats like EPA come from a different essential fat, α-linolenic acid, so they are not affected.",
"pick": [
"EPA is tempting because it is also an eicosanoid precursor. But it comes from α-linolenic acid, an omega-3 fat, not linoleic acid.",
"",
"α-Linolenic acid is tempting because it sounds similar. It is a separate essential fat obtained from food, not made from linoleic acid.",
"Palmitic acid is tempting as a common fatty acid. The body makes it and it is not an eicosanoid precursor.",
"Phosphatidylcholine is tempting as the phospholipid that stores arachidonate. The body makes it regardless."
]
},
"fig": [
"figs/lib/eicosanoid-cascade.svg"
]
},
{
"t": "Lecture 6 · Lipoprotein Metabolism",
"s": "A 9-year-old girl is brought for evaluation of recurrent abdominal pain. Examination shows small yellow papules on her buttocks and an enlarged liver and spleen. A blood sample left in the refrigerator overnight forms a creamy top layer over a clear lower layer. Which additional finding is expected?",
"c": [
"Tendon xanthomas on the Achilles",
"No added risk of atherosclerosis",
"Very high plasma LDL cholesterol",
"Orange-yellow enlarged tonsils",
"Acanthocytes on the blood smear"
],
"a": 1,
"e": "Recurrent abdominal pain (pancreatitis), eruptive xanthomas on the buttocks and hepatosplenomegaly in a child, with plasma that forms a creamy layer on top of a clear layer after refrigeration, is type I hyperlipoproteinemia (familial chylomicronemia).\n\nThe refrigerator test identifies the particle. Chylomicrons are large and light, so they float to the top as a cream layer. The clear layer underneath means VLDL is not raised (VLDL would make the lower layer turbid). Chylomicrons accumulate because lipoprotein lipase, or its activator apo C-II, is deficient, so dietary triglyceride in chylomicrons cannot be broken down in the capillaries. Triglycerides can exceed 1,000 mg/dL, causing pancreatitis.\n\nChylomicrons are too large to enter the artery wall, and LDL is not raised, so type I hyperchylomicronemia does not add to the risk of atherosclerosis. Treatment is a very low-fat diet, often with medium-chain triglycerides.\n\nTakeaway: Type I (LPL or apo C-II deficiency): creamy chylomicron layer, pancreatitis, eruptive xanthomas, no added atherosclerosis risk.",
"w": [
"Tendon xanthomas come from high LDL in familial hypercholesterolemia (type IIa).",
"",
"Very high LDL is type IIa; LDL is low or normal in type I.",
"Orange tonsils come from cholesterol ester storage in Tangier disease.",
"Acanthocytes are seen in abetalipoproteinemia, where triglycerides are very low."
],
"fig": [
"figs/lib/lipoprotein-map.svg",
"figs/crs/lp-type1",
"figs/crs/lp-chylo"
],
"xp": {
"ask": "The stem describes a child with abdominal pain, eruptive xanthomas, an enlarged liver and spleen, and plasma with a creamy top layer over clear plasma. It asks which additional finding fits, testing type I hyperlipoproteinemia.",
"core": "Leave blood in the fridge overnight and the lipoproteins sort themselves by size. Chylomicrons, the big fat carriers from the gut, float to the top as cream. Clear plasma below means the other lipoproteins are not raised.\n\nChylomicrons build up when lipoprotein lipase, or its activator apo C-II, is missing. Without it, the fat in chylomicrons cannot be unloaded, so triglyceride levels soar. That causes pancreatitis (the abdominal pain), yellow skin bumps and a big liver and spleen.\n\nChylomicrons are too big to get into artery walls, and LDL is not high. So this disorder does not raise the risk of atherosclerosis.",
"pick": [
"Tendon xanthomas are tempting because she has xanthomas. But hers are eruptive, from triglycerides; tendon xanthomas come from very high LDL.",
"",
"High LDL is tempting because lipids are high. But the problem is chylomicrons, and LDL is normal or low.",
"Orange tonsils are tempting as another lipid storage sign. They belong to Tangier disease.",
"Acanthocytes are tempting as a lipid disorder blood finding. They come from abetalipoproteinemia, where fat levels are very low."
]
}
},
{
"t": "Lecture 6 · Lipoprotein Metabolism",
"s": "A 42-year-old man has a total cholesterol of 340 mg/dL and a triglyceride level of 390 mg/dL. He has yellow creases in his palms and nodules over his elbows. His apolipoprotein E genotype is E2/E2. Which particle is most elevated in his plasma?",
"c": [
"Chylomicron and VLDL remnants",
"Nascent discoidal HDL",
"Small dense LDL alone",
"Lipoprotein X particles",
"Chylomicrons with intact apo C-II"
],
"a": 0,
"e": "Both cholesterol (340 mg/dL) and triglycerides (390 mg/dL) are high, in roughly equal amounts, and the patient has palmar xanthomas (yellow creases in the palms) and tuberoeruptive xanthomas over the elbows. With an apo E2/E2 genotype, this is type III hyperlipoproteinemia (familial dysbetalipoproteinemia).\n\nApo E is the ligand the liver uses to clear remnant particles: chylomicron remnants (through the LDL receptor–related protein) and IDL (VLDL remnants, through the LDL receptor). The E2 isoform binds these receptors poorly. In people homozygous for E2, especially when another factor such as obesity, diabetes or hypothyroidism adds to the load, remnants are not cleared and accumulate. Because remnants carry both cholesterol and triglyceride, both rise together.\n\nPalmar xanthomas are characteristic, and the remnants are highly atherogenic, raising the risk of coronary and peripheral vascular disease.\n\nTakeaway: Type III (apo E2/E2): chylomicron and VLDL remnants accumulate, cholesterol and TAG both high, palmar xanthomas.",
"w": [
"",
"Nascent HDL is not elevated; apo E2 affects remnant clearance.",
"Small dense LDL alone would not raise triglycerides this much or cause palmar xanthomas.",
"Lipoprotein X appears in cholestasis, not apo E2 homozygosity.",
"Chylomicrons with intact apo C-II would be cleared by LPL; the defect is in remnant uptake."
],
"fig": [
"figs/lib/lipoprotein-map.svg",
"figs/crs/lp-type3"
],
"xp": {
"ask": "The stem describes a man with high cholesterol and triglycerides, palmar creases and elbow nodules, with apo E2/E2, and asks which particle is most elevated. It is testing type III hyperlipoproteinemia.",
"core": "After lipoprotein lipase unloads fat from chylomicrons and VLDL, what is left are smaller remnant particles. The liver removes them by recognizing a protein on their surface, apo E.\n\nThe E2 version of apo E fits the liver's receptors poorly. People with two copies of E2 cannot clear remnants well, so remnants build up. Remnants carry both cholesterol and triglyceride, so both are raised.\n\nThe classic sign is yellow streaks in the palm creases. These remnants also clog arteries.",
"pick": [
"",
"Nascent HDL is tempting because it is another lipoprotein. Apo E2 does not affect HDL formation.",
"Small dense LDL is tempting because it is atherogenic. But it would not explain high triglycerides and palmar xanthomas.",
"Lipoprotein X is tempting as an unusual particle. It appears when bile flow is blocked.",
"Chylomicrons with apo C-II is tempting because chylomicrons carry triglyceride. With apo C-II intact, LPL works; the problem is clearing the remnants."
]
}
},
{
"t": "Lecture 6 · Lipoprotein Metabolism",
"s": "A 30-year-old woman is started on a statin for familial hypercholesterolemia, and her LDL cholesterol falls by 40%. Through which mechanism does lower hepatocyte cholesterol reduce plasma LDL?",
"c": [
"SREBP inhibition lowers LDL receptors",
"SREBP activation raises LDL receptors",
"ACAT activation stores more esters",
"CETP inhibition keeps esters in HDL",
"LCAT activation esterifies LDL"
],
"a": 1,
"e": "Statins inhibit HMG CoA reductase, the rate-limiting enzyme of cholesterol synthesis, so hepatocytes make less cholesterol. That alone would only modestly lower plasma LDL. The bigger effect comes from how the cell responds.\n\nCholesterol in the ER membrane is sensed by SCAP. When ER cholesterol is high, SCAP binds Insig and holds the transcription factor SREBP-2 in the ER. When the statin lowers ER cholesterol, SCAP releases from Insig and escorts SREBP-2 to the Golgi, where two proteases cleave it. The released fragment enters the nucleus and switches on genes with sterol regulatory elements, including the LDL receptor.\n\nMore LDL receptors appear on the hepatocyte surface and pull more LDL out of the blood, which is why statins lower plasma LDL so effectively. This needs at least some working LDL receptor genes, so statins work in heterozygous familial hypercholesterolemia.\n\nTakeaway: Statins lower liver cholesterol → SREBP-2 activated → more LDL receptors → plasma LDL falls.",
"w": [
"SREBP is activated, not inhibited, when cell cholesterol falls.",
"",
"ACAT stores excess cholesterol as esters; its activity falls when cholesterol is low.",
"CETP inhibition is a separate drug class and is not how statins lower LDL.",
"LCAT esterifies cholesterol on HDL, not LDL, and is not the statin mechanism."
],
"fig": [
"figs/lib/cholesterol-feedback.svg",
"figs/crs/lp-ldl-uptake"
],
"xp": {
"ask": "The stem describes a woman with familial hypercholesterolemia whose LDL falls 40% on a statin, and asks how lower liver cholesterol reduces plasma LDL. It is testing the SREBP response.",
"core": "Statins block the liver's cholesterol factory. The liver now has less cholesterol inside its cells.\n\nThe cells sense that shortage and switch on a gene control protein called SREBP-2. It moves to the nucleus and turns on the gene for the LDL receptor.\n\nMore LDL receptors on the liver surface grab more LDL from the blood. That is the main reason blood LDL falls.",
"pick": [
"SREBP inhibition is tempting if you think statins block everything. But low cholesterol activates SREBP.",
"",
"ACAT activation is tempting because it handles cholesterol. But with less cholesterol, the cell stores less, not more.",
"CETP inhibition is tempting as another lipid drug mechanism. It is a different drug class.",
"LCAT activation is tempting as a cholesterol enzyme. It works on HDL and is not how statins act."
]
}
},
{
"t": "Lecture 6 · Lipoprotein Metabolism",
"s": "A 52-year-old man has crushing chest pain and ST elevation in the anterior leads. Angiography shows a thrombus over a ruptured plaque in the left anterior descending artery. Years earlier, which cell type formed the earliest lesion of this plaque?",
"c": [
"Platelets on exposed collagen",
"Smooth muscle cells making collagen",
"Neutrophils releasing proteases",
"Macrophages full of oxidized LDL",
"Fibroblasts depositing calcium"
],
"a": 3,
"e": "An acute MI from thrombus on a ruptured plaque is the end of a process that started decades earlier with the fatty streak.\n\nWhen LDL levels are high, LDL particles enter the intima of the artery wall and become trapped in the matrix. There they are oxidized. Oxidized LDL activates the endothelium, which expresses adhesion molecules (VCAM-1) and attracts monocytes. Monocytes enter the intima and become macrophages, which take up oxidized LDL through scavenger receptors (such as CD36 and SR-A). Unlike the LDL receptor, scavenger receptors are not down-regulated when the cell is full of cholesterol, so macrophages keep taking it in until they become lipid-laden foam cells. Collections of foam cells form the fatty streak, the earliest visible lesion.\n\nLater, smooth muscle cells migrate in and make collagen to form a fibrous cap, and calcification follows. Rupture of a thin cap exposes the core and triggers platelet thrombosis.\n\nTakeaway: The earliest atherosclerotic lesion is the fatty streak: macrophage foam cells full of oxidized LDL.",
"w": [
"Platelets on exposed collagen cause the thrombus at plaque rupture, the final event.",
"Smooth muscle cells form the fibrous cap later in plaque development.",
"Neutrophils are not the main cell of early atherosclerosis.",
"",
"Calcification is a late feature of advanced plaques."
],
"fig": [
"figs/lib/lipoprotein-map.svg",
"figs/crs/lp-oxldl",
"figs/crs/lp-athero-1",
"figs/crs/lp-athero-2"
],
"xp": {
"ask": "The stem describes an MI from a ruptured plaque and asks which cell type formed the earliest lesion years before. It is testing how atherosclerosis begins.",
"core": "Atherosclerosis starts with LDL. When there is too much LDL, it leaks into the wall of the artery and gets stuck. There it is oxidized, which makes it look like something harmful.\n\nImmune cells called monocytes are drawn into the wall, become macrophages and eat the oxidized LDL. They keep eating because their scavenger receptors do not shut off, and they become swollen foam cells. Clusters of foam cells are the fatty streak, the very first lesion.\n\nOver years, smooth muscle cells build a fibrous cap over the fat. When that cap ruptures, platelets form a clot, causing a heart attack.",
"pick": [
"Platelets are tempting because they formed the clot. But that is the final event, not the first lesion.",
"Smooth muscle cells are tempting because they are a major part of plaques. They arrive later to build the cap.",
"Neutrophils are tempting as inflammatory cells. They are not the main players in early plaque.",
"",
"Calcification is tempting as a plaque feature. It happens late."
]
}
},
{
"t": "Lecture 6 · Lipoprotein Metabolism",
"s": "A 14-year-old boy has large orange-yellow tonsils, an enlarged spleen and decreased sensation in his feet. His plasma HDL cholesterol is 3 mg/dL. A defect in which process is most likely?",
"c": [
"Cholesterol efflux to apo A-I",
"Esterification of HDL cholesterol",
"Hydrolysis of chylomicron TAG",
"Uptake of LDL by its receptor",
"Assembly of apo B lipoproteins"
],
"a": 0,
"e": "Large orange-yellow tonsils, an enlarged spleen, peripheral neuropathy and an HDL of almost zero are the features of Tangier disease.\n\nHDL forms when lipid-poor apo A-I, made by the liver and intestine, picks up cholesterol and phospholipid from cells. That first transfer is done by the transporter ABCA1 on the cell membrane, which pumps cholesterol out to apo A-I. In Tangier disease, ABCA1 is defective. Apo A-I cannot be loaded, so it is quickly cleared by the kidney and HDL hardly forms.\n\nCells also cannot export cholesterol, so cholesteryl esters accumulate in macrophages of the tonsils (giving them their orange color), spleen, liver, lymph nodes and Schwann cells, causing neuropathy.\n\nTakeaway: Tangier disease: ABCA1 defect blocks cholesterol efflux to apo A-I, HDL near zero, orange tonsils and neuropathy.",
"w": [
"",
"Esterification on HDL by LCAT is defective in LCAT deficiency, not Tangier disease.",
"Chylomicron TAG hydrolysis is the LPL step, defective in type I.",
"LDL receptor defects cause familial hypercholesterolemia, with high LDL.",
"Apo B lipoprotein assembly fails in abetalipoproteinemia."
],
"fig": [
"figs/lib/lipoprotein-map.svg",
"figs/crs/lp-tangier",
"figs/crs/lp-hdl"
],
"xp": {
"ask": "The stem describes a teenager with orange tonsils, an enlarged spleen, numb feet and an HDL of 3 mg/dL, and asks which process is defective. It is testing Tangier disease.",
"core": "HDL starts as an empty protein, apo A-I. It fills up by collecting cholesterol from cells. Cells hand over that cholesterol through a membrane pump called ABCA1.\n\nIn Tangier disease, ABCA1 does not work. Apo A-I cannot pick up cholesterol, so HDL barely forms. The empty apo A-I is cleared quickly.\n\nThe cells that cannot export cholesterol become stuffed with it, especially macrophages in the tonsils and spleen. The stored cholesterol turns the tonsils orange, and buildup in nerves causes numbness.",
"pick": [
"",
"LCAT esterification is tempting because it is also an HDL step. Its deficiency causes corneal clouding and kidney disease.",
"Chylomicron hydrolysis is tempting as a lipid processing step. That is lipoprotein lipase, defective in type I.",
"LDL receptor uptake is tempting as a famous lipid defect. It causes high LDL, not low HDL.",
"Apo B assembly is tempting because it causes low lipids. That is abetalipoproteinemia, with low LDL and triglycerides."
]
}
},
{
"t": "Lecture 6 · Lipoprotein Metabolism",
"s": "A 50-year-old woman has gradually worsening vision. Slit-lamp examination shows diffuse corneal clouding. Her HDL is very low, and the proportion of her plasma cholesterol that is esterified is reduced. Her urinalysis and creatinine are normal. Which diagnosis is most likely?",
"c": [
"Complete LCAT deficiency",
"Tangier disease",
"Abetalipoproteinemia",
"Familial hypercholesterolemia",
"Fish-eye disease"
],
"a": 4,
"e": "LCAT (lecithin–cholesterol acyltransferase), activated by apo A-I, esterifies free cholesterol on HDL by transferring a fatty acid from lecithin. The cholesteryl esters move into the HDL core, letting HDL mature and keep collecting cholesterol. When LCAT fails, HDL stays small and low, and the fraction of plasma cholesterol that is esterified falls.\n\nThere are two forms. In complete (familial) LCAT deficiency, the enzyme does not work on any lipoprotein. Patients develop corneal clouding, hemolytic anemia and, importantly, progressive kidney disease with proteinuria.\n\nIn fish-eye disease (partial LCAT deficiency), LCAT fails to act on HDL but still works on apo B lipoproteins. Patients get dense corneal opacities, giving the \"fish-eye\" appearance, and very low HDL, but no kidney disease or anemia.\n\nThis woman has corneal clouding, low HDL and reduced esterified cholesterol, with normal urinalysis and creatinine: fish-eye disease.\n\nTakeaway: Corneal clouding + low HDL + low esterified cholesterol with normal kidneys = fish-eye disease (partial LCAT deficiency).",
"w": [
"Complete LCAT deficiency also causes kidney disease, which she does not have.",
"Tangier disease causes orange tonsils and neuropathy, and esterification is not the primary defect.",
"Abetalipoproteinemia causes fat malabsorption and acanthocytes.",
"Familial hypercholesterolemia causes high LDL and tendon xanthomas, not corneal clouding with low HDL.",
""
],
"fig": [
"figs/crs/lp-fisheye",
"figs/crs/lp-type4-lcat"
],
"xp": {
"ask": "The stem describes a woman with corneal clouding, very low HDL and less esterified cholesterol, with normal kidney tests, and asks for the diagnosis. It is testing the two forms of LCAT deficiency.",
"core": "HDL collects free cholesterol from tissues. An enzyme called LCAT then attaches a fatty acid to that cholesterol, turning it into an ester that tucks into HDL's core. That lets HDL grow and keep collecting.\n\nWhen LCAT fails, HDL stays low and less cholesterol is esterified. Cholesterol deposits in the cornea, clouding it.\n\nThere are two versions. Complete LCAT deficiency also damages the kidneys. Fish-eye disease is partial: only HDL's LCAT activity is lost, and the kidneys are spared. Her normal kidney tests point to fish-eye disease.",
"pick": [
"Complete LCAT deficiency is tempting because it causes the same corneal and HDL findings. But it also damages the kidneys, and hers are normal.",
"Tangier disease is tempting because it also has very low HDL. Its signs are orange tonsils and neuropathy.",
"Abetalipoproteinemia is tempting as a lipid disorder with eye problems. It causes fat malabsorption and spiky red cells.",
"Familial hypercholesterolemia is tempting as a common lipid disorder. It raises LDL and causes tendon xanthomas.",
""
]
}
},
{
"t": "Lecture 6 · Lipoprotein Metabolism",
"s": "A 3-year-old boy has failure to thrive and pale, bulky, foul-smelling stools. A blood smear shows red cells with irregular spiky projections. Plasma triglyceride is 8 mg/dL, and no apo B can be detected. Supplementation with which vitamin is most important to prevent his progressive neurologic decline?",
"c": [
"Vitamin B12",
"Vitamin C",
"Vitamin E",
"Thiamine",
"Folic acid"
],
"a": 2,
"e": "Failure to thrive with pale, bulky, foul-smelling stools (steatorrhea), acanthocytes on the smear, a plasma triglyceride of 8 mg/dL and no detectable apo B is abetalipoproteinemia.\n\nThe defect is in microsomal triglyceride transfer protein (MTP), which loads lipid onto apo B as lipoproteins are assembled. Without it, the intestine cannot make chylomicrons (apo B-48) and the liver cannot make VLDL (apo B-100), so LDL is also absent. Dietary fat stays trapped in enterocytes, causing malabsorption, and red cell membranes have abnormal lipid content, causing acanthocytes.\n\nFat-soluble vitamins are absorbed in chylomicrons, so all of them are deficient. Vitamin E is the most important to replace, at high doses. Without it, children develop progressive spinocerebellar degeneration, peripheral neuropathy and retinitis pigmentosa, because vitamin E protects neuronal membranes from oxidation. Vitamin A and K are replaced too.\n\nTakeaway: Abetalipoproteinemia (MTP defect): no apo B lipoproteins, steatorrhea, acanthocytes; high-dose vitamin E prevents neurodegeneration.",
"w": [
"B12 is water-soluble and absorbed in the ileum without chylomicrons.",
"Vitamin C is water-soluble and not affected by chylomicron failure.",
"",
"Thiamine is water-soluble and does not depend on lipoproteins.",
"Folic acid is water-soluble and absorbed independently of fat."
],
"fig": [
"figs/lib/lipoprotein-map.svg",
"figs/crs/lp-abeta"
],
"xp": {
"ask": "The stem describes a toddler with fatty stools, spiky red cells, extremely low triglycerides and no apo B, and asks which vitamin supplement most prevents neurologic decline. It is testing abetalipoproteinemia.",
"core": "Fat from food is packed into chylomicrons in the gut, and the liver packs fat into VLDL. Both need a protein called apo B and a loading enzyme, MTP.\n\nIn abetalipoproteinemia, MTP is missing. No chylomicrons and no VLDL can be made. Fat stays stuck in the gut lining, causing fatty stools, and blood fat levels are almost zero. The red cells develop spiky edges.\n\nThe fat-soluble vitamins ride in chylomicrons, so they are not absorbed. Lack of vitamin E is the most dangerous, because vitamin E protects nerve membranes. Without it, the child gradually loses coordination and sensation.",
"pick": [
"B12 is tempting because it is a vitamin linked to nerve damage. But it is water-soluble and absorbed without chylomicrons.",
"Vitamin C is tempting as a common supplement. It is water-soluble and absorbed normally.",
"",
"Thiamine is tempting because its deficiency causes neurologic problems. But it is water-soluble.",
"Folic acid is tempting as a common supplement. It is water-soluble and not affected."
]
}
},
{
"t": "Lecture 6 · Lipoprotein Metabolism",
"s": "A drug under study inhibits cholesteryl ester transfer protein. Compared with before treatment, which change in plasma lipoproteins is expected?",
"c": [
"HDL cholesteryl ester falls",
"VLDL cholesteryl ester rises",
"HDL cholesteryl ester rises",
"HDL triglyceride rises",
"LDL cholesterol rises"
],
"a": 2,
"e": "Cholesteryl ester transfer protein (CETP) moves cholesteryl esters from HDL to apo B lipoproteins (VLDL, IDL and LDL) and, in exchange, moves triglyceride from those particles into HDL. This is one route by which cholesterol collected by HDL reaches the liver indirectly.\n\nA CETP inhibitor stops that exchange. Cholesteryl esters made by LCAT on HDL stay in HDL instead of moving to VLDL and LDL. So HDL cholesteryl ester and HDL cholesterol rise, and HDL particles become larger. At the same time, less triglyceride enters HDL, and the apo B lipoproteins receive less cholesteryl ester, so LDL cholesterol tends to fall.\n\nClinical trials showed that CETP inhibitors raise HDL markedly, but most did not reduce cardiovascular events, an example of why HDL levels alone are not the target.\n\nTakeaway: CETP inhibition keeps cholesteryl ester in HDL, raising HDL cholesterol and lowering LDL cholesterol.",
"w": [
"HDL cholesteryl ester rises, not falls, because it is no longer transferred out.",
"VLDL receives less, not more, cholesteryl ester when CETP is blocked.",
"",
"HDL triglyceride falls, because CETP normally moves triglyceride into HDL.",
"LDL cholesterol tends to fall, not rise, with CETP inhibition."
],
"fig": [
"figs/lib/lipoprotein-map.svg",
"figs/crs/lp-cetp"
],
"xp": {
"ask": "The question asks how plasma lipoproteins change when cholesteryl ester transfer protein is inhibited. It is testing what CETP normally does.",
"core": "HDL collects cholesterol, turns it into cholesteryl ester and stores it in its core. CETP is a shuttle that trades: it takes cholesteryl ester out of HDL and gives it to VLDL and LDL, and gives HDL triglyceride in return.\n\nBlock CETP and that trade stops. The cholesteryl ester stays in HDL, so HDL cholesterol goes up. VLDL and LDL get less cholesterol, so LDL cholesterol tends to fall. HDL also gets less triglyceride.",
"pick": [
"HDL ester falling is tempting if you mix up the direction. CETP normally removes ester from HDL; blocking it keeps the ester in.",
"More VLDL ester is tempting if you think the ester goes somewhere else. Blocking the shuttle means VLDL gets less.",
"",
"More HDL triglyceride is tempting because CETP moves triglyceride. But it moves triglyceride into HDL, so blocking it lowers HDL triglyceride.",
"LDL rising is tempting as an expected side effect. LDL cholesterol actually tends to fall."
]
}
},
{
"t": "Lecture 7 · Cholesterol Biosynthesis",
"s": "A hepatocyte cell line is grown in lipoprotein-free medium for 24 hours. Compared with cells grown in normal serum, which change is expected?",
"c": [
"Less HMG-CoA reductase mRNA",
"More SREBP held in the ER by Insig",
"Faster ubiquitination of HMG-CoA reductase",
"More phosphorylated HMG-CoA reductase",
"More nuclear SREBP and LDL receptors"
],
"a": 4,
"e": "Lipoprotein-free medium removes the cells' outside source of cholesterol, which normally arrives as LDL. Without it, cholesterol in the ER membrane falls.\n\nCells sense ER cholesterol through SCAP. When cholesterol is high, SCAP binds Insig and keeps SREBP-2 anchored in the ER. When cholesterol falls, SCAP lets go of Insig and carries SREBP-2 to the Golgi, where site-1 and site-2 proteases cut it. The freed N-terminal domain moves to the nucleus and binds sterol regulatory elements, increasing transcription of HMG CoA reductase, the LDL receptor and other cholesterol-synthesis enzymes.\n\nAt the same time, low sterol levels mean Insig no longer promotes ubiquitination of HMG CoA reductase, so the enzyme is degraded more slowly. The net result is more cholesterol synthesis and more LDL receptors to capture any LDL that becomes available.\n\nTakeaway: Low cell cholesterol → SREBP-2 to the nucleus → more HMG CoA reductase and LDL receptors.",
"w": [
"HMG CoA reductase mRNA rises, not falls, when cholesterol is low.",
"SREBP is held in the ER by Insig when cholesterol is high, the opposite situation.",
"Reductase ubiquitination slows, not speeds, when sterols are low.",
"Phosphorylation by AMPK depends on energy status, not lipoprotein supply.",
""
],
"fig": [
"figs/lib/cholesterol-feedback.svg",
"figs/crs/ch-regulation"
],
"xp": {
"ask": "The stem describes liver cells grown without lipoproteins for a day and asks how they differ from cells grown in serum. It is testing the cell's response to low cholesterol.",
"core": "Cells normally get much of their cholesterol from LDL in the blood. Grow them without any lipoproteins and their cholesterol falls.\n\nThe cells sense the shortage. A protein called SREBP-2, normally held in the ER, is released and sent to the nucleus. There it switches on the genes for HMG CoA reductase, to make more cholesterol, and for the LDL receptor, to grab more from outside.\n\nLow cholesterol also slows the breakdown of HMG CoA reductase. So the cells make more cholesterol and more receptors.",
"pick": [
"Less reductase mRNA is tempting if you think the cell slows everything without supplies. In fact low cholesterol raises it.",
"SREBP held in the ER is tempting because it describes Insig's role. That happens when cholesterol is high.",
"Faster ubiquitination is tempting because it is a known control. It speeds up when sterols are high, not low.",
"Phosphorylation is tempting as a way to switch off the enzyme. It responds to energy and hormones, not lipoprotein supply.",
""
]
}
},
{
"t": "Lecture 7 · Cholesterol Biosynthesis",
"s": "In a liver extract, isotope-labeled acetyl-CoA is added along with NADPH. A drug blocks the conversion of HMG-CoA to mevalonate. Which labeled product still forms in normal amounts?",
"c": [
"Ketone bodies",
"Farnesyl-PP",
"Lanosterol",
"Squalene from IPP",
"Isopentenyl pyrophosphate"
],
"a": 0,
"e": "HMG CoA is a branch point used in two different compartments.\n\nIn the cytosol (and ER), HMG CoA reductase converts HMG CoA to mevalonate, the committed step of cholesterol synthesis. Everything downstream depends on it: isopentenyl pyrophosphate (IPP), farnesyl pyrophosphate, squalene, lanosterol and cholesterol. Blocking the reductase stops all of these.\n\nIn liver mitochondria, a separate pool of HMG CoA is made by mitochondrial HMG CoA synthase and cleaved by HMG CoA lyase into acetoacetate, the first ketone body. That pathway never uses HMG CoA reductase. So labeled acetyl CoA can still flow into ketone bodies normally, even though cholesterol synthesis is blocked.\n\nTakeaway: HMG CoA reductase blockade stops cholesterol synthesis but not ketogenesis, which uses HMG CoA lyase.",
"w": [
"",
"Farnesyl-PP is downstream of mevalonate, so it cannot form.",
"Lanosterol is downstream of mevalonate, so it cannot form.",
"Squalene is made from IPP, which needs mevalonate.",
"IPP is made from mevalonate, so it cannot form."
],
"fig": [
"figs/lib/cholesterol-feedback.svg",
"figs/crs/ch-pathway"
],
"xp": {
"ask": "The question asks which labeled product still forms when the conversion of HMG CoA to mevalonate is blocked. It is testing the branch point at HMG CoA.",
"core": "HMG CoA is used in two different pathways. In the cytosol, HMG CoA reductase turns it into mevalonate, the first committed step to cholesterol. Everything after that, IPP, farnesyl-PP, squalene and lanosterol, depends on mevalonate.\n\nIn liver mitochondria, HMG CoA is split by a different enzyme, HMG CoA lyase, to make acetoacetate, a ketone body. That route never uses HMG CoA reductase.\n\nSo blocking the reductase stops cholesterol and all its intermediates, but ketone bodies are still made.",
"pick": [
"",
"Farnesyl-PP is tempting as a familiar intermediate. It comes after mevalonate, so it is blocked.",
"Lanosterol is tempting as the first sterol. It is far downstream of the block.",
"Squalene is tempting as an important intermediate. It is made from IPP, which needs mevalonate.",
"IPP is tempting because it is the five-carbon building block. It is made from mevalonate, so it is blocked too."
]
}
},
{
"t": "Lecture 7 · Cholesterol Biosynthesis",
"s": "A 3-year-old has syndactyly of toes 2 and 3, ptosis and low muscle tone. Plasma cholesterol is low and 7-dehydrocholesterol is high. Which enzyme is deficient?",
"c": [
"7-DHC 7-reductase",
"Squalene synthase",
"HMG-CoA reductase",
"Cholesterol 7α-hydroxylase",
"Lanosterol synthase"
],
"a": 0,
"e": "Syndactyly of the second and third toes, ptosis, hypotonia and developmental problems, with low cholesterol and high 7-dehydrocholesterol (7-DHC), is Smith-Lemli-Opitz syndrome.\n\nThe last step of cholesterol synthesis (the Kandutsch-Russell pathway) is reduction of the C7–C8 double bond in 7-dehydrocholesterol by 7-dehydrocholesterol 7-reductase (DHCR7), using NADPH. When this enzyme is deficient, 7-DHC accumulates and cholesterol falls. Cholesterol is essential during development, both for membranes and for Sonic hedgehog signaling, which needs cholesterol attached to function. That explains the multiple malformations: limb anomalies, genital and cardiac defects, microcephaly and intellectual disability.\n\nDiagnosis rests on finding high 7-DHC. Treatment includes cholesterol supplementation.\n\nTakeaway: Smith-Lemli-Opitz: DHCR7 deficiency, high 7-dehydrocholesterol, low cholesterol, 2–3 toe syndactyly.",
"w": [
"",
"Squalene synthase acts much earlier; its block would not raise 7-DHC.",
"HMG CoA reductase is the first committed step; its block lowers all intermediates.",
"Cholesterol 7α-hydroxylase makes bile acids from cholesterol; its loss raises cholesterol.",
"Lanosterol synthase acts before 7-DHC; its loss would not raise 7-DHC."
],
"fig": [
"figs/lib/cholesterol-feedback.svg",
"figs/crs/ch-pathway"
],
"xp": {
"ask": "The stem describes a child with toe syndactyly, ptosis and low tone, with low cholesterol and high 7-dehydrocholesterol, and asks which enzyme is deficient. It is testing Smith-Lemli-Opitz syndrome.",
"core": "The last step in making cholesterol removes one double bond from 7-dehydrocholesterol. An enzyme called 7-DHC reductase does that.\n\nIf it is missing, 7-dehydrocholesterol piles up and cholesterol stays low. Cholesterol is crucial during development, partly because important growth signals need it to work.\n\nSo children with this deficiency are born with malformations: webbed second and third toes, droopy eyelids, low muscle tone and other problems. This is Smith-Lemli-Opitz syndrome.",
"pick": [
"",
"Squalene synthase is tempting as a cholesterol synthesis enzyme. It works much earlier, so its loss would not raise 7-DHC.",
"HMG CoA reductase is tempting as the famous control point. Blocking it lowers all the later intermediates, including 7-DHC.",
"Cholesterol 7α-hydroxylase is tempting because the names look alike. It turns cholesterol into bile acids.",
"Lanosterol synthase is tempting as another late step. It acts before 7-DHC is made."
]
}
},
{
"t": "Lecture 7 · Cholesterol Biosynthesis",
"s": "After a carbohydrate-rich meal, insulin rises in a healthy man. What happens to hepatic HMG-CoA reductase?",
"c": [
"Dephosphorylated, active, more made",
"Phosphorylation by AMPK inactivates it",
"Insig binding speeds its degradation",
"Glucagon induces its gene strongly",
"It is unaffected by any hormone"
],
"a": 0,
"e": "After a carbohydrate meal, insulin rises and favors building and storing: fatty acids, triglycerides and cholesterol.\n\nHMG CoA reductase is controlled by phosphorylation. AMP-activated protein kinase (AMPK), active when energy is low, phosphorylates and inactivates it; glucagon promotes this. Insulin activates a protein phosphatase that removes the phosphate, so the enzyme becomes active. Insulin also increases expression of the HMG CoA reductase gene.\n\nSo in the fed state the enzyme is dephosphorylated, active and present in larger amounts, and the liver makes more cholesterol.\n\nTakeaway: Insulin dephosphorylates and activates HMG CoA reductase and increases its synthesis; glucagon and AMPK do the opposite.",
"w": [
"",
"AMPK phosphorylation happens when energy is low, not after a meal.",
"Insig-driven degradation is triggered by high sterols, not by insulin.",
"Glucagon inhibits, not induces, HMG CoA reductase.",
"The enzyme is regulated by insulin and glucagon."
],
"fig": [
"figs/lib/cholesterol-feedback.svg",
"figs/crs/ch-regulation"
],
"xp": {
"ask": "The stem describes a man after a carbohydrate meal with rising insulin, and asks what happens to liver HMG CoA reductase. It is testing hormonal control of cholesterol synthesis.",
"core": "HMG CoA reductase, the cholesterol pathway's control enzyme, is switched on and off by phosphate groups. With a phosphate attached it is off; without one it is on.\n\nAfter a meal, insulin is high. Insulin removes the phosphate, switching the enzyme on, and also tells the cell to make more of it.\n\nDuring fasting, glucagon and the energy sensor AMPK add the phosphate back, switching it off.",
"pick": [
"",
"AMPK phosphorylation is tempting as a known control. But it happens when energy is low, during fasting or exercise.",
"Insig-driven breakdown is tempting as another control. It happens when cholesterol is high, not because of insulin.",
"Glucagon is tempting as a hormone that changes gene expression. It switches the enzyme off.",
"No hormonal control is tempting if you think only cholesterol regulates it. Insulin and glucagon both act on it."
]
}
},
{
"t": "Lecture 7 · Cholesterol Biosynthesis",
"s": "A patient on atorvastatin has a fall in plasma LDL. Which other effect of HMG-CoA reductase inhibition explains why some patients develop muscle pain?",
"c": [
"Higher bile acid production by the liver",
"Less ubiquinone from farnesyl-PP",
"Lower 2,3-BPG in red cells",
"More SREBP held in the ER by Insig",
"Higher plasma HDL levels"
],
"a": 1,
"e": "Statins inhibit HMG CoA reductase, reducing mevalonate. Mevalonate is the starting point not only for cholesterol but for all isoprenoids made from isopentenyl pyrophosphate and farnesyl pyrophosphate.\n\nFarnesyl-PP is a branch point. It goes on to squalene and cholesterol, but it also supplies the isoprenoid side chain of ubiquinone (coenzyme Q10), the electron carrier between complexes I/II and III in the electron transport chain, as well as dolichol and the prenyl groups that anchor some proteins to membranes.\n\nWith less farnesyl-PP, muscle cells make less ubiquinone. Mitochondrial energy production in muscle may suffer, which is one proposed reason for statin-associated muscle pain and, rarely, rhabdomyolysis. The risk is higher with high doses and with drugs that raise statin levels.\n\nTakeaway: Statins lower farnesyl-PP, reducing ubiquinone (CoQ10) synthesis, a proposed cause of statin myopathy.",
"w": [
"Bile acid production does not cause muscle pain; statins do not raise it.",
"",
"2,3-BPG in red cells is made in glycolysis and is not affected by statins.",
"Insig holds SREBP in the ER when cholesterol is high; statins do the opposite.",
"Higher HDL is a mild, beneficial effect, not a cause of muscle pain."
],
"fig": [
"figs/lib/cholesterol-feedback.svg",
"figs/crs/ch-pathway"
],
"xp": {
"ask": "The stem describes a patient on atorvastatin and asks which other effect of blocking HMG CoA reductase could explain muscle pain. It is testing what else the mevalonate pathway makes.",
"core": "Statins block the step that makes mevalonate. Mevalonate does not only lead to cholesterol. It also makes farnesyl-PP, a building block used for several other molecules.\n\nOne of those is ubiquinone, also called coenzyme Q10. It carries electrons in the mitochondria and helps make ATP. With less of it, muscle cells may make energy less efficiently.\n\nThat is one leading explanation for statin-related muscle aches.",
"pick": [
"More bile acids is tempting because cholesterol is used for bile. But statins do not raise bile acid production, and it would not cause muscle pain.",
"",
"Lower 2,3-BPG is tempting as an energy-related molecule. It is made in red cell glycolysis, not from mevalonate.",
"SREBP held by Insig is tempting as a statin-related mechanism. Statins release SREBP, they do not trap it.",
"Higher HDL is tempting as a statin effect. It is mild and does not cause muscle pain."
]
}
},
{
"t": "Lecture 8 · Hemoglobin & Myoglobin",
"s": "In an experiment, a protein's O₂ binding curve is hyperbolic with a P₅₀ of 1 mm Hg. Which protein is it most likely to be?",
"c": [
"Adult hemoglobin, HbA",
"Fetal hemoglobin, HbF",
"Hemoglobin stripped of 2,3-BPG",
"Myoglobin",
"Sickle hemoglobin"
],
"a": 3,
"e": "Step 1: a hyperbolic curve means no cooperativity, so the protein has a single heme.\nStep 2: myoglobin is a single chain with one heme, binds one O₂, and has a P₅₀ of about 1 mm Hg.\nStep 3: all tetrameric hemoglobins give sigmoid curves (HbA P₅₀ about 26 mm Hg).",
"w": [
"HbA is sigmoid with a P₅₀ of about 26.",
"HbF is sigmoid, shifted left of HbA.",
"Stripped Hb is shifted left but still cooperative.",
"",
"HbS is a tetramer with a sigmoid curve."
],
"fig": [
"figs/crs/hb-mb-hb-curves"
]
},
{
"t": "Lecture 8 · Hemoglobin & Myoglobin",
"s": "A climber spends three weeks at 5,000 m. Which change in his red cells best explains improved O₂ delivery to his tissues?",
"c": [
"Lower 2,3-BPG in red cells",
"Higher 2,3-BPG stabilizing the R form",
"More HbF synthesis in adults",
"Higher 2,3-BPG, favoring T",
"Lower intracellular H⁺"
],
"a": 3,
"e": "Step 1: chronic hypoxia raises red cell 2,3-BPG.\nStep 2: 2,3-BPG binds the central pocket between the β chains of deoxy-Hb and stabilizes the T form.\nStep 3: the curve shifts right (higher P₅₀), so more O₂ is released in the tissues.",
"w": [
"Lower 2,3-BPG would increase affinity and reduce unloading.",
"2,3-BPG stabilizes T, not R.",
"Adults do not switch to HbF at altitude.",
"",
"Lower H⁺ would shift the curve left."
],
"fig": [
"figs/crs/hb-bpg-curve"
]
},
{
"t": "Lecture 8 · Hemoglobin & Myoglobin",
"s": "Which residue on hemoglobin is the main site that binds H⁺ in the Bohr effect, according to the binding-site summary?",
"c": [
"Proximal histidine F8",
"His-146 of β",
"Glu-6 of the β chain",
"Distal histidine E7",
"Cys-93 of the α chain"
],
"a": 1,
"e": "Step 1: in the tissues, CO₂ forms carbonic acid, which releases H⁺.\nStep 2: H⁺ binds His-146 of the β chain and the N-terminal amino groups.\nStep 3: the protonated groups form ionic bonds that stabilize the T form, so O₂ is released.",
"w": [
"The proximal histidine binds the heme iron.",
"",
"β6 is the site mutated in HbS and HbC.",
"The distal histidine stabilizes bound O₂.",
"This is not the Bohr site named on the slide."
],
"fig": [
"figs/crs/hb-bohr"
]
},
{
"t": "Lecture 8 · Hemoglobin & Myoglobin",
"s": "A firefighter is brought in after a house fire. Pulse oximetry reads 98%, but he is confused and has lactic acidosis. Which pair of toxins should be suspected?",
"c": [
"Nitrates and sulfa drugs",
"Carbon monoxide and cyanide",
"Lead and arsenic",
"Methanol and ethylene glycol",
"Benzocaine and dapsone"
],
"a": 1,
"e": "Step 1: house fires release CO (from combustion) and hydrogen cyanide (from burning plastics and acrylic fibers).\nStep 2: CO binds heme Fe²⁺ about 200 to 250 times more tightly than O₂, shifts the curve left, and inhibits complex IV. Pulse oximetry misreads carboxyhemoglobin as oxyhemoglobin.\nStep 3: cyanide inhibits complex IV directly, so the cells cannot use O₂ and make lactate.",
"w": [
"Nitrates and sulfa drugs cause methemoglobinemia.",
"",
"Lead and arsenic are not typical fire toxins.",
"These are ingested toxic alcohols.",
"These drugs cause methemoglobinemia."
],
"fig": [
"figs/crs/hb-co"
]
},
{
"t": "Lecture 8 · Hemoglobin & Myoglobin",
"s": "An infant fed formula made with well water has cyanosis that does not improve with oxygen, and chocolate-brown blood. Which treatment restores the heme iron to its functional state?",
"c": [
"Hyperbaric oxygen",
"Amyl nitrite",
"Sodium thiosulfate",
"Hydroxyurea",
"Methylene blue"
],
"a": 4,
"e": "Step 1: nitrates in well water oxidize heme Fe²⁺ to Fe³⁺, making methemoglobin, which cannot bind O₂.\nStep 2: methylene blue, using NADPH from the G6PD pathway, reduces Fe³⁺ back to Fe²⁺.\nStep 3: G6PD-deficient patients do not respond well because they lack the NADPH.",
"w": [
"Hyperbaric O₂ treats CO poisoning.",
"Amyl nitrite makes methemoglobin.",
"Thiosulfate treats cyanide.",
"Hydroxyurea raises HbF in sickle cell disease.",
""
],
"fig": [
"figs/crs/hb-methb"
]
},
{
"t": "Lecture 8 · Hemoglobin & Myoglobin",
"s": "Hemoglobin electrophoresis of a healthy newborn shows mostly one hemoglobin. What is its chain composition?",
"c": [
"α₂γ₂",
"α₂β₂",
"α₂δ₂",
"ζ₂ε₂",
"β₄"
],
"a": 0,
"e": "Step 1: HbF (α₂γ₂) is made from about 10 to 12 weeks of gestation and is about 60% of hemoglobin late in fetal life.\nStep 2: it is the main hemoglobin at birth. HbA (α₂β₂) gradually replaces it over the first 6 months.\nStep 3: α genes are on chromosome 16, and γ and β genes on chromosome 11.",
"w": [
"",
"HbA becomes dominant after the first months of life.",
"HbA₂ is a minor adult hemoglobin.",
"Gower 1 is an early embryonic hemoglobin.",
"β₄ is HbH, seen in α-thalassemia."
],
"fig": [
"figs/crs/hb-genes-switch",
"figs/crs/hb-types"
]
},
{
"t": "Lecture 8 · Hemoglobin & Myoglobin",
"s": "Why does deoxygenated HbS polymerize while oxygenated HbS does not?",
"c": [
"Valine at β6 binds the heme iron",
"Oxygen forms disulfide bonds between chains",
"β6 Val binds a patch exposed on deoxy-Hb",
"Deoxy-HbS loses its α chains",
"2,3-BPG cross-links HbS tetramers"
],
"a": 2,
"e": "Step 1: in HbS, valine (hydrophobic) replaces glutamate (charged) at β6.\nStep 2: in the deoxy (T) form, a hydrophobic patch formed by Ala 70, Phe 85 and Leu 88 is exposed on the β chain.\nStep 3: the β6 valine of one tetramer fits into the patch of another, so deoxy-HbS polymerizes into long fibers.",
"w": [
"Valine is on the protein surface, not at the heme.",
"O₂ does not form disulfides.",
"",
"The tetramer stays intact.",
"2,3-BPG does not cross-link HbS."
],
"fig": [
"figs/crs/hb-sickle-path"
]
},
{
"t": "Lecture 8 · Hemoglobin & Myoglobin",
"s": "A 7-year-old with sickle cell anemia has had several pneumococcal infections. What explains this susceptibility?",
"c": [
"Low HbF levels in the blood",
"Antibodies against their own red cells",
"Neutropenia from hydroxyurea",
"Functional asplenia from infarction",
"Iron overload from transfusions"
],
"a": 3,
"e": "Step 1: repeated sickling infarcts the spleen, which shrinks to a fibrotic remnant (autosplenectomy) by about age 5.\nStep 2: without a spleen, encapsulated organisms such as S. pneumoniae are not cleared, and Howell-Jolly bodies appear on the smear.\nStep 3: that is why HbSS and HbSβ⁰ patients take penicillin twice daily and are vaccinated.",
"w": [
"Low HbF worsens sickling, not immunity directly.",
"Sickle cell disease is not antibody-mediated.",
"Hydroxyurea can lower WBC counts, but this is not the classic reason.",
"",
"Iron overload does not specifically cause pneumococcal infections."
]
},
{
"t": "Lecture 8 · Hemoglobin & Myoglobin",
"s": "A newborn develops anemia with HbH inclusions. Genetic testing shows 3 of 4 α-globin genes deleted. What is the HbH tetramer, and why is it harmful?",
"c": [
"γ₄, which binds 2,3-BPG too tightly",
"α₄, which precipitates in precursors",
"β₄, high affinity, no cooperativity",
"α₂δ₂, which is unstable",
"β₄, with low O₂ affinity"
],
"a": 2,
"e": "Step 1: with only one working α gene, α chains are scarce and the excess β chains form β₄ tetramers, HbH.\nStep 2: like Hb Bart's (γ₄), HbH shows no heme-heme interaction. Its curve is almost hyperbolic, with very high O₂ affinity, so it does not deliver O₂.\nStep 3: HbH also precipitates in older cells, causing hemolytic anemia and splenomegaly.",
"w": [
"γ₄ is Hb Bart's, mainly in the fetus.",
"α₄ forms in β-thalassemia.",
"",
"α₂δ₂ is normal HbA₂.",
"HbH has high, not low, affinity."
],
"fig": [
"figs/crs/hb-alpha-thal"
]
},
{
"t": "Lecture 8 · Hemoglobin & Myoglobin",
"s": "In β-thalassemia major, why do HbA₂ and HbF rise?",
"c": [
"δ and γ chains replace α chains",
"β-globin is converted into δ-globin",
"Spare α chains pair with δ and γ",
"HbF is made only in the spleen",
"Iron overload induces γ-globin"
],
"a": 2,
"e": "Step 1: little or no β chain is made, so α chains are in excess.\nStep 2: the δ and γ genes are intact, so α chains pair with δ (HbA₂, α₂δ₂) and γ (HbF, α₂γ₂).\nStep 3: cells with more HbF survive better, so HbF rises further. Raised HbA₂ and HbF are diagnostic of β-thalassemia.",
"w": [
"α chains are normal here. δ and γ cannot replace them.",
"Globin chains are not converted into one another.",
"",
"HbF is made by erythroid precursors in the marrow.",
"Iron overload does not induce γ-globin."
],
"fig": [
"figs/crs/hb-beta-thal"
]
},
{
"t": "Lecture 9 · Citric Acid Cycle",
"s": "A 4-month-old girl has hypotonia, poor feeding and episodes of rapid breathing that worsen after feeds. Serum lactate and pyruvate are elevated, and the lactate-to-pyruvate ratio is normal. Fibroblast studies show reduced activity of an enzyme that requires thiamine pyrophosphate, lipoic acid, CoA, FAD and NAD⁺. Which enzyme is deficient?",
"c": [
"Hepatic glucose-6-phosphatase",
"Pyruvate kinase",
"Pyruvate dehydrogenase",
"Lactate dehydrogenase",
"Pyruvate carboxylase"
],
"a": 2,
"e": "Step 1: Raised lactate and pyruvate with a normal ratio point to a block in pyruvate oxidation rather than a redox problem.\nStep 2: The five cofactors TPP, lipoic acid, CoA, FAD and NAD⁺ are those of the PDH complex.\nStep 3: Pyruvate cannot become acetyl CoA, so it accumulates and is converted to lactate, and episodes worsen with carbohydrate.\n\nTakeaway: PDH needs TPP, lipoic acid, CoA, FAD and NAD⁺; its deficiency causes congenital lactic acidosis.",
"w": [
"G6Pase deficiency causes hypoglycemia with hepatomegaly; it uses none of these cofactors.",
"Pyruvate kinase deficiency causes hemolytic anemia.",
"",
"LDH deficiency would lower lactate.",
"Pyruvate carboxylase uses biotin, not these five cofactors."
],
"fig": [
"figs/crs/tca-pdh-complex"
]
},
{
"t": "Lecture 9 · Citric Acid Cycle",
"s": "A 38-year-old man drinks well water contaminated with arsenic. He develops vomiting, garlic-like breath and a metabolic acidosis with raised lactate. Arsenite binds tightly to which group, inactivating two enzyme complexes in energy metabolism?",
"c": [
"The isoalloxazine ring of FAD",
"The adenine ring of NAD⁺",
"The pyrophosphate of TPP",
"Thiol groups of lipoic acid",
"The carboxyl group of biotin"
],
"a": 3,
"e": "Step 1: Arsenite, the trivalent form of arsenic, forms a stable complex with the two thiol (–SH) groups of reduced lipoic acid.\nStep 2: Lipoic acid is the cofactor of the transacetylase (E2) of PDH and of α-ketoglutarate dehydrogenase.\nStep 3: Both complexes stop, so pyruvate accumulates as lactate and the TCA cycle slows.\n\nTakeaway: Arsenite inactivates lipoic acid → blocks PDH and α-KGDH.",
"w": [
"FAD is not bound by arsenite.",
"NAD⁺ is not bound by arsenite.",
"TPP is not the target of arsenite.",
"",
"Biotin is not part of PDH or α-KGDH."
],
"fig": [
"figs/crs/tca-pdh-complex"
]
},
{
"t": "Lecture 9 · Citric Acid Cycle",
"s": "In a well-fed liver cell, the ratios of ATP/ADP, NADH/NAD⁺ and acetyl CoA/CoA are all high. Which change in the PDH complex is expected?",
"c": [
"Phosphorylation by PDH kinase, inactivating it",
"Allosteric activation by acetyl CoA",
"Increased activity due to high NADH",
"Dephosphorylation by PDH phosphatase, activating it",
"Conversion to pyruvate carboxylase"
],
"a": 0,
"e": "Step 1: High ATP, NADH and acetyl CoA signal a high energy charge and abundant biosynthetic intermediates.\nStep 2: These products stimulate PDH kinase, which phosphorylates and inactivates the complex. Acetyl CoA and NADH also directly inhibit E2 and E3.\nStep 3: PDH is switched off, conserving pyruvate.\n\nTakeaway: High energy charge → PDH kinase → PDH phosphorylated and inactive.",
"w": [
"",
"Acetyl CoA inhibits, not activates, PDH.",
"NADH inhibits E3.",
"Dephosphorylation occurs with low energy charge, insulin or Ca²⁺.",
"PDH is not converted into another enzyme."
],
"fig": [
"figs/crs/tca-pdh-regulation"
]
},
{
"t": "Lecture 9 · Citric Acid Cycle",
"s": "A researcher measures the products of one turn of the citric acid cycle starting from one acetyl CoA. Which set is correct?",
"c": [
"3 CO₂, 4 NADH, 1 FADH₂, 1 GTP",
"2 CO₂, 3 NADH, 1 FADH₂, 2 ATP",
"2 CO₂, 3 NADH, 1 FADH₂, 1 GTP",
"1 CO₂, 3 NADH, 1 FADH₂, 1 GTP",
"2 CO₂, 2 NADH, 2 FADH₂, 1 GTP"
],
"a": 2,
"e": "Step 1: Two decarboxylations, by isocitrate dehydrogenase and α-KGDH, release 2 CO₂.\nStep 2: NADH comes from IDH, α-KGDH and malate dehydrogenase (3 NADH); succinate dehydrogenase makes 1 FADH₂.\nStep 3: Succinate thiokinase makes 1 GTP. At 3, 2 and 1 ATP each, that is 12 ATP per acetyl CoA on the slide.\n\nTakeaway: Per turn: 2 CO₂, 3 NADH, 1 FADH₂, 1 GTP = 12 ATP.",
"w": [
"Three CO₂ and four NADH include the PDH step.",
"Only one high-energy phosphate, GTP, is made directly.",
"",
"There are two decarboxylations, not one.",
"There are three NADH and one FADH₂."
],
"fig": [
"figs/crs/tca-energy"
]
},
{
"t": "Lecture 9 · Citric Acid Cycle",
"s": "A child is brought in after eating a pesticide containing fluoroacetate. Mitochondrial studies show accumulation of a TCA intermediate. Which enzyme is inhibited?",
"c": [
"α-Ketoglutarate dehydrogenase",
"Aconitase",
"Citrate synthase",
"Malate dehydrogenase",
"Succinate dehydrogenase"
],
"a": 1,
"e": "Step 1: Fluoroacetate forms fluoroacetyl CoA.\nStep 2: Citrate synthase condenses it with oxaloacetate to make fluorocitrate.\nStep 3: Fluorocitrate potently inhibits aconitase, so citrate builds up and the cycle stops.\n\nTakeaway: Fluoroacetate → fluorocitrate → aconitase blocked → citrate accumulates.",
"w": [
"α-KGDH is blocked by arsenite.",
"",
"Citrate synthase forms fluorocitrate; it is not the blocked enzyme.",
"MDH is not the target.",
"Succinate dehydrogenase is blocked by malonate."
],
"fig": [
"figs/crs/tca-inhibitors"
]
},
{
"t": "Lecture 9 · Citric Acid Cycle",
"s": "Which enzyme of the citric acid cycle is the rate-limiting step, stimulated by ADP and Ca²⁺ and inhibited by ATP and NADH?",
"c": [
"Succinate dehydrogenase",
"Isocitrate dehydrogenase",
"α-Ketoglutarate dehydrogenase",
"Fumarase",
"Citrate synthase"
],
"a": 1,
"e": "Step 1: The cycle rate is matched to the cell's need for ATP.\nStep 2: Isocitrate dehydrogenase is the rate-limiting step: ADP and Ca²⁺ stimulate it; ATP and NADH inhibit it.\nStep 3: Citrate synthase is inhibited by citrate, NADH and succinyl CoA; α-KGDH by succinyl CoA, NADH and high energy charge.\n\nTakeaway: IDH is the rate-limiting enzyme of the TCA cycle.",
"w": [
"SDH is not a primary control point.",
"",
"α-KGDH is inhibited by its products and energy charge.",
"Fumarase is not a control point.",
"Citrate synthase is inhibited by citrate, NADH and succinyl CoA."
],
"fig": [
"figs/crs/tca-regulation"
]
},
{
"t": "Lecture 9 · Citric Acid Cycle",
"s": "During prolonged fasting, hepatocytes withdraw oxaloacetate for gluconeogenesis. Which enzyme, requiring biotin, is the most important anaplerotic reaction replacing it?",
"c": [
"Pyruvate carboxylase",
"Phosphoenolpyruvate carboxykinase",
"Pyruvate dehydrogenase",
"Malic enzyme",
"Citrate lyase"
],
"a": 0,
"e": "Step 1: TCA intermediates removed for biosynthesis must be replenished, or the cycle slows.\nStep 2: The most important anaplerotic reaction is pyruvate carboxylase: pyruvate + CO₂ + ATP + H₂O → oxaloacetate + ADP + Pi.\nStep 3: Other feeders: glutamate → α-KG, aspartate → OAA, isoleucine, methionine, valine and odd-chain FAs → succinyl CoA.\n\nTakeaway: Pyruvate carboxylase is the main anaplerotic reaction.",
"w": [
"",
"PEPCK removes oxaloacetate for gluconeogenesis.",
"PDH makes acetyl CoA, which does not replenish intermediates.",
"Malic enzyme is not the main anaplerotic reaction on the slide.",
"Citrate lyase works in the cytosol for fatty acid synthesis."
],
"fig": [
"figs/crs/tca-anaplerotic"
]
},
{
"t": "Lecture 9 · Citric Acid Cycle",
"s": "Cytosolic NADH produced during glycolysis in brain tissue enters the mitochondria through a shuttle that reduces FAD. Compared with the malate-aspartate shuttle, how many fewer ATP does each cytosolic NADH yield using slide values?",
"c": [
"Two fewer ATP",
"Three fewer ATP",
"One more ATP",
"No difference",
"One fewer ATP"
],
"a": 4,
"e": "Step 1: NADH cannot cross the inner mitochondrial membrane.\nStep 2: The glycerophosphate shuttle passes the electrons to FAD → FADH₂, yielding 2 ATP per NADH.\nStep 3: The malate-aspartate shuttle regenerates mitochondrial NADH, yielding 3 ATP. The difference is 1 ATP per cytosolic NADH.\n\nTakeaway: Glycerophosphate shuttle = 2 ATP; malate-aspartate = 3 ATP.",
"w": [
"The difference is 1 ATP, not 2.",
"Three fewer would mean no ATP at all.",
"The glycerophosphate shuttle yields less, not more.",
"The shuttles differ in yield.",
""
],
"fig": [
"figs/crs/tca-gp-shuttle"
]
},
{
"t": "Lecture 10 · Electron Transport Chain",
"s": "A 3-year-old boy is found unresponsive in a garage next to a running gas generator. His skin is pink, arterial PO₂ is normal and serum lactate is markedly elevated. The toxin responsible also binds directly to which mitochondrial enzyme, worsening tissue energy failure?",
"c": [
"Cytochrome c oxidase",
"Cytochrome bc₁ complex",
"NADH dehydrogenase",
"The F₀ domain of ATP synthase",
"Succinate dehydrogenase"
],
"a": 0,
"e": "Step 1: A running generator in a closed space produces carbon monoxide.\nStep 2: CO binds hemoglobin, lowering O₂ delivery while arterial PO₂ stays normal because PO₂ measures dissolved O₂.\nStep 3: CO also inhibits Complex IV, cytochrome c oxidase. All upstream carriers stay reduced, no protons are pumped and ATP synthesis stops. NADH builds up and is reoxidized by LDH, causing lactic acidosis.\n\nTakeaway: CO and cyanide inhibit Complex IV, cytochrome c oxidase, the terminal complex that cannot be bypassed.",
"w": [
"",
"The bc₁ complex is Complex III, blocked by antimycin A.",
"NADH dehydrogenase is Complex I, blocked by rotenone and amytal.",
"The F₀ domain is blocked by oligomycin, not CO.",
"Succinate dehydrogenase is Complex II, blocked by carboxin and TTFA."
],
"fig": [
"figs/crs/etc-inhibitors",
"figs/crs/etc-chain"
]
},
{
"t": "Lecture 10 · Electron Transport Chain",
"s": "A 30-year-old bodybuilder buys a 'fat burner' online. Two days later he has a temperature of 41 °C, profuse sweating and tachycardia. Measurements in his muscle would most likely show which combination?",
"c": [
"Low O₂ use, high ATP synthesis, high heat",
"Low O₂ use, low ATP synthesis, low heat",
"Normal O₂ use, low ATP synthesis, low heat",
"High O₂ use, high ATP synthesis, low heat",
"High O₂ use, low ATP synthesis, high heat"
],
"a": 4,
"e": "Step 1: Unregulated fat burners often contain 2,4-dinitrophenol, a lipophilic proton carrier.\nStep 2: DNP lets protons re-enter the matrix without passing through ATP synthase, uncoupling electron transport from ATP synthesis.\nStep 3: The ETC runs at full speed trying to restore the gradient, so O₂ use rises, but little ATP is made and the energy is released as heat, causing hyperthermia.\n\nTakeaway: Uncoupler pattern = ↑ O₂ consumption, ↓ ATP, ↑ heat.",
"w": [
"O₂ use rises rather than falls with an uncoupler.",
"Low O₂ use with low ATP is the pattern of an ETC inhibitor such as cyanide.",
"O₂ use rises sharply, and heat production is high.",
"ATP synthesis falls, not rises, with an uncoupler.",
""
],
"fig": [
"figs/crs/etc-mitchell"
]
},
{
"t": "Lecture 10 · Electron Transport Chain",
"s": "Isolated mitochondria are given malate, ADP and phosphate. A compound is added that stops both ATP synthesis and O₂ consumption. When 2,4-dinitrophenol is then added, O₂ consumption returns but ATP synthesis does not. Which compound was added first?",
"c": [
"Antimycin A",
"Oligomycin",
"Cyanide",
"Rotenone",
"Carboxin"
],
"a": 1,
"e": "Step 1: Both ATP synthesis and O₂ use stopped, so either an ETC inhibitor or an ATP synthase inhibitor was added.\nStep 2: An uncoupler restores O₂ use only if the electron transport chain itself is still intact. Here DNP restored O₂ use, so the electron carriers are not blocked.\nStep 3: The block was therefore at ATP synthase. Oligomycin closes the F₀ proton channel; once DNP gives protons another way back, electron transport resumes but ATP still cannot be made.\n\nTakeaway: Oligomycin stops ATP synthesis and O₂ use, and an uncoupler restores O₂ use but not ATP.",
"w": [
"Antimycin A blocks Complex III, so DNP could not restore O₂ use.",
"",
"Cyanide blocks Complex IV, so no uncoupler could restore O₂ use.",
"Rotenone blocks Complex I, so DNP could not restore O₂ use with malate.",
"Carboxin blocks Complex II, which malate-derived NADH does not use."
],
"fig": [
"figs/crs/etc-inhibitors",
"figs/crs/etc-mitchell"
]
},
{
"t": "Lecture 10 · Electron Transport Chain",
"s": "A cardiology patient is started on high-dose atorvastatin. Six weeks later she has proximal muscle pain and fatigue on exertion. Her symptoms are partly explained by decreased synthesis of an electron carrier that shares its biosynthetic precursors with cholesterol. Which step of electron transport is most directly affected?",
"c": [
"Transfer from succinate to FAD within Complex II",
"Transfer from NADH to FMN within Complex I",
"Transfer from Complexes I and II to Complex III",
"Transfer from Complex III to Complex IV",
"Transfer from Complex IV to molecular oxygen"
],
"a": 2,
"e": "Step 1: Statins inhibit HMG-CoA reductase, the rate-limiting step of the mevalonate pathway.\nStep 2: Coenzyme Q is built from isoprenoid units made by this pathway, so statins lower CoQ levels.\nStep 3: CoQ is the lipid-soluble mobile carrier that takes electrons from Complexes I and II to Complex III. Less CoQ means less ATP in muscle, causing myopathy and sometimes lactic acidosis.\n\nTakeaway: Statins ↓ CoQ, the carrier from Complexes I and II to III → myopathy.",
"w": [
"Succinate to FAD happens inside Complex II and does not use CoQ.",
"NADH to FMN happens inside Complex I and does not use CoQ.",
"",
"Cytochrome c carries electrons from III to IV and is a heme protein, not an isoprenoid.",
"Transfer to O₂ happens inside Complex IV."
],
"fig": [
"figs/crs/etc-chain"
]
},
{
"t": "Lecture 10 · Electron Transport Chain",
"s": "A 9-month-old boy has developmental regression, hypotonia, ptosis and irregular breathing. CSF lactate is elevated, and MRI shows bilateral symmetric lesions of the basal ganglia and brainstem. Genetic testing shows a mutation in a mitochondrial DNA gene encoding a subunit of ATP synthase. What is the most likely diagnosis?",
"c": [
"Von Gierke disease",
"Leigh syndrome",
"Ornithine transcarbamylase deficiency",
"Phenylketonuria",
"Tay-Sachs disease"
],
"a": 1,
"e": "Step 1: Infant onset, neurological regression and elevated lactate suggest a disorder of mitochondrial energy production.\nStep 2: Symmetric lesions in the basal ganglia, brainstem, thalamus and cerebellum are typical of Leigh syndrome, subacute necrotizing encephalomyelopathy.\nStep 3: It is caused by mutations, in nuclear or mitochondrial DNA, affecting the PDH complex, ETC or ATP synthase.\n\nTakeaway: Leigh syndrome = defective mitochondrial ATP production in infancy → lactic acidosis and symmetric basal ganglia and brainstem lesions.",
"w": [
"Von Gierke disease causes fasting hypoglycemia and hepatomegaly.",
"",
"OTC deficiency causes hyperammonemia rather than lactic acidosis.",
"PKU causes intellectual disability from high phenylalanine, without these lesions.",
"Tay-Sachs is a lysosomal storage disease with a cherry-red spot, not lactic acidosis."
],
"fig": [
"figs/crs/etc-overview"
]
},
{
"t": "Lecture 10 · Electron Transport Chain",
"s": "A researcher measures the redox potential of four pairs used in the respiratory chain: NAD⁺/NADH −0.32 V, FMN/FMNH₂ −0.22 V, cytochrome c Fe³⁺/Fe²⁺ +0.22 V and ½O₂/H₂O +0.82 V. What best explains why electrons flow spontaneously from NADH to O₂?",
"c": [
"Oxygen donates electrons back to NAD⁺",
"Protons are pumped first, which pulls electrons forward",
"ATP hydrolysis at Complex V pushes the electrons",
"Each step moves to a more positive E₀, releasing free energy",
"Each step moves to a more negative E₀, absorbing free energy"
],
"a": 3,
"e": "Step 1: A pair with a negative E₀ tends to lose electrons; a pair with a positive E₀ tends to accept them.\nStep 2: The respiratory chain complexes are arranged in order of increasingly positive redox potential, from NADH at −0.32 V to O₂ at +0.82 V.\nStep 3: Electron transfer down this gradient is highly exergonic, and the free energy released is used to pump protons.\n\nTakeaway: Electrons flow from negative to positive E₀; the ETC is arranged by increasingly positive redox potential.",
"w": [
"O₂ is the final acceptor and does not donate electrons.",
"Proton pumping is driven by electron flow, not the other way round.",
"Complex V makes ATP; it does not hydrolyze it to drive electrons.",
"",
"Moving to a more negative E₀ would require energy input."
],
"fig": [
"figs/crs/etc-redox",
"figs/crs/etc-chain"
]
},
{
"t": "Lecture 10 · Electron Transport Chain",
"s": "A full-term newborn in a cool delivery room maintains her core temperature without shivering. Mitochondria isolated from her interscapular fat would show which feature compared with mitochondria from her liver?",
"c": [
"More O₂ used per ATP made, due to UCP-1",
"Higher P:O ratio from extra ATP synthase",
"Fewer O₂ used per ATP made, due to UCP-1",
"Inhibited Complex IV from thermogenin binding",
"No proton gradient because the ETC is absent"
],
"a": 0,
"e": "Step 1: Interscapular brown adipose tissue in newborns contains uncoupling protein 1, thermogenin, in the inner mitochondrial membrane.\nStep 2: UCP-1 lets protons flow back into the matrix without passing through ATP synthase.\nStep 3: Electron transport and O₂ use continue, but much less ATP is made for each O₂ used, so the P:O ratio is low and the energy is released as heat. This is non-shivering thermogenesis.\n\nTakeaway: Brown fat UCP-1 uncouples → more O₂ per ATP → heat.",
"w": [
"",
"Uncoupling lowers the P:O ratio.",
"Uncoupling makes ATP synthesis less efficient, not more.",
"Thermogenin is a proton channel and does not inhibit Complex IV.",
"Brown fat mitochondria have an active ETC and gradient."
],
"fig": [
"figs/crs/etc-mitchell"
]
},
{
"t": "Lecture 10 · Electron Transport Chain",
"s": "A drug is added to isolated mitochondria that blocks the transport of ADP into the matrix and of ATP out of the matrix. Which compound has this effect?",
"c": [
"Antimycin A",
"2,4-dinitrophenol",
"Atractyloside",
"Oligomycin",
"Valinomycin"
],
"a": 2,
"e": "Step 1: The ATP–ADP translocase in the inner mitochondrial membrane exchanges matrix ATP for cytosolic ADP.\nStep 2: Atractyloside inhibits the translocase. ADP cannot enter, so ATP synthase runs out of substrate.\nStep 3: Through respiratory control, electron transport and O₂ use then slow down too.\n\nTakeaway: Atractyloside inhibits the ATP–ADP translocase.",
"w": [
"Antimycin A blocks Complex III.",
"DNP is an uncoupler; it does not block ATP and ADP exchange.",
"",
"Oligomycin blocks the F₀ proton channel of ATP synthase.",
"Valinomycin is an ionophore that uncouples oxidative phosphorylation."
],
"fig": [
"figs/crs/etc-mitchell"
]
}
]
},
{
"course": "crs",
"subject": "Cardiovascular Physiology",
"name": "CRS Physiology · Cardiovascular NBME",
"prefix": "ncp1",
"note": "NBME-style questions for the cardiovascular physiology lectures (1–13). New ncp1 questions must use explicit ids from ncp1148 up, because ncp1110–ncp1147 moved to ncr1.",
"qs": [
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A researcher bathes isolated ventricular myocytes in a Ca²⁺-free solution. The cells still fire action potentials when stimulated but no longer shorten. Which step is most directly lost?",
"c": [
"Opening of fast Na⁺ channels",
"K⁺ efflux through IK1",
"Spread of current through gap junctions",
"Recovery of the h gate",
"Ca²⁺-induced SR Ca²⁺ release"
],
"a": 4,
"e": "The whole question turns on one contrast in the stem: the cells still fire action potentials, but they no longer shorten. Electrical activity is working and mechanical activity is not, so something that links the two has failed. In heart muscle that link is called excitation–contraction coupling, and it depends on calcium from outside the cell.\n\nHere is how the link normally works. When a ventricular myocyte fires, the plateau of its action potential (Phase 2) opens L-type Ca²⁺ channels in the T-tubules. Only a small amount of Ca²⁺ comes in this way, not nearly enough to make the cell contract on its own. Its job is to act as a trigger: it binds ryanodine receptors (RyR2) on the sarcoplasmic reticulum, the cell's internal calcium store, and makes them open. The SR then pours out a much larger amount of Ca²⁺. This is called Ca²⁺-induced Ca²⁺ release, and it is that large burst that binds troponin C and lets actin and myosin pull.\n\nNow take the outside calcium away. The action potential still runs, because its upstroke is carried by Na⁺ and its repolarization by K⁺. But when the L-type channels open there is no Ca²⁺ to let in, so there is no trigger, the RyR2 channels stay shut, and the SR keeps its calcium. The cell is electrically normal but cannot contract, exactly as the stem describes.\n\nThis is tested because it is the key difference between heart and skeletal muscle. In skeletal muscle the voltage sensor is physically linked to RyR1 and pulls it open, so skeletal muscle keeps contracting in a Ca²⁺-free bath. Heart muscle cannot, because it needs that outside trigger every beat.\n\nTakeaway: Cardiac muscle needs extracellular Ca²⁺ to trigger SR release; remove it and the cells fire but do not contract.",
"w": [
"Fast Na⁺ channels carry the Phase 0 upstroke, and the stem tells you the cells still fire action potentials, so these channels must still be opening. Their job does not depend on calcium at all.",
"IK1 is the K⁺ current that holds the resting potential near −90 mV. It does not need extracellular Ca²⁺, and if it failed the cells would struggle to fire normally, which is not what the stem describes.",
"Gap junctions pass the electrical signal from cell to cell. The cells still fire when stimulated, so the signal is getting through; the failure is inside each cell, after the signal arrives.",
"The h gate of the Na⁺ channel reopens when the membrane repolarizes, so its recovery is driven by voltage, not calcium. Repolarization still happens here, so the h gate still recovers.",
""
],
"xp": {
"ask": "The stem describes cells that are electrically fine but mechanically silent, and it removes one thing: calcium outside the cell. It is really asking where in the chain from “the cell fires” to “the cell shortens” outside calcium is needed.\n\nThat is a question about excitation–contraction coupling in heart muscle, and specifically about why heart muscle, unlike skeletal muscle, depends on calcium from outside.",
"core": "Think of the cardiac myocyte as having two calcium sources: a small one outside the cell and a big one inside, stored in the sarcoplasmic reticulum. The big inside store does the actual work of contraction, but it is locked. The small outside supply is the key that unlocks it.\n\nDuring each action potential, the plateau opens L-type calcium channels and a little calcium slips in. That little bit binds RyR2 on the SR and opens it, and the SR releases its large store. Calcium then binds troponin C, tropomyosin moves aside, and actin and myosin form cross-bridges. When the beat ends, pumps put the calcium back and the muscle relaxes.\n\nRemove the outside calcium and the key is gone. Everything electrical still works, since sodium makes the upstroke and potassium resets the cell, but the SR never opens, so there is no contraction. That is why the stem's cells fire and do not shorten.\n\nSkeletal muscle is the contrast examiners love. Its voltage sensor is mechanically tied to RyR1 and pulls it open directly, so it does not need any outside calcium to contract.",
"pick": [
"Na⁺ channel opening is the best-known step of the cardiac action potential, so it is a natural pick when something is “lost”. The catch is in the stem: the cells still fire action potentials, which is impossible without the Na⁺ upstroke. Picking this usually means answering “what starts a heartbeat?” instead of “what fails here?”. When a stem tells you something still works, cross off every choice that would stop it.",
"IK1 can feel right if you read “Ca²⁺-free solution” as an electrolyte problem and reach for the current that sets the resting potential. But IK1 carries potassium, not calcium, and if the resting potential were broken the cells would not fire normally. The stem says they do fire, so the resting potential is intact and the problem lies after excitation.",
"Gap junctions are tempting because they explain how the whole heart contracts together, so losing them sounds like losing contraction. But gap junctions only spread the electrical signal, and the stem says each cell still fires when stimulated. The question is about a single cell that fires but cannot shorten, which happens after the signal has already arrived.",
"The h gate is tempting if you remember that Na⁺ channel recovery controls refractoriness and the next beat. But the h gate reopens because the membrane repolarizes, a voltage event, and repolarization still happens without outside calcium. If the h gate truly failed, the cells would stop firing, and the stem says they keep firing.",
""
]
},
"fig": [
"figs/lib/ec-coupling-cardiac.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A 58-year-old man with ventricular tachycardia after a myocardial infarction is given lidocaine. The drug acts on the channel responsible for which phase of the ventricular action potential?",
"c": [
"Phase 1",
"Phase 2",
"Phase 0",
"Phase 3",
"Phase 4"
],
"a": 2,
"e": "Lidocaine is a local anesthetic that is also used as an antiarrhythmic, and in both roles it does the same thing: it blocks fast voltage-gated Na⁺ channels. So the question is really asking which phase of the ventricular action potential is carried by fast Na⁺ channels.\n\nThat is Phase 0, the upstroke. When a ventricular myocyte reaches threshold, thousands of fast Na⁺ channels open at once, Na⁺ rushes in down its steep gradient, and the membrane jumps from about −90 mV to slightly above 0 mV in a millisecond or two. Everything after that uses other channels: a brief K⁺ current makes the Phase 1 notch, Ca²⁺ and K⁺ balance each other in the Phase 2 plateau, K⁺ leaving the cell repolarizes it in Phase 3, and the inward-rectifier K⁺ current holds the cell at rest in Phase 4.\n\nBlocking fast Na⁺ channels makes the upstroke slower and smaller, so the impulse spreads more slowly through ventricular muscle. That is why lidocaine can calm down ventricular tachycardia after an infarction, where damaged, partly depolarized tissue fires and conducts abnormally. Lidocaine also binds most strongly to Na⁺ channels in cells that are firing fast or are depolarized, which makes it target ischemic tissue.\n\nTakeaway: Lidocaine (class I) blocks fast Na⁺ channels, so it acts on Phase 0.",
"w": [
"Phase 1 is the small notch after the peak, made by the transient outward K⁺ current (I_to) as Na⁺ channels inactivate. Lidocaine does not target I_to.",
"Phase 2, the plateau, depends on L-type Ca²⁺ channels balanced by K⁺ efflux. That is where Ca²⁺ channel blockers such as verapamil act, not lidocaine.",
"",
"Phase 3 is repolarization through delayed-rectifier K⁺ channels. Drugs that act here are class III antiarrhythmics such as amiodarone and sotalol, which prolong the action potential.",
"Phase 4 is the stable resting potential held by the inward-rectifier K⁺ current (I_K1) in ventricular cells. Lidocaine does not act on it."
],
"xp": {
"ask": "The stem names a drug and asks which phase of the action potential its target channel controls. To answer, you need two facts: what lidocaine blocks, and which phase that channel produces.",
"core": "Every phase of the ventricular action potential belongs to one main current, so you can think of the action potential as a relay of ion channels handing off to each other. Sodium starts it (Phase 0), potassium makes a brief dip (Phase 1), calcium and potassium hold a long plateau (Phase 2), potassium brings it back down (Phase 3), and potassium keeps it at rest (Phase 4).\n\nAntiarrhythmic drugs are grouped by which of those channels they block, so they line up with the phases. Class I drugs like lidocaine block sodium channels and act on Phase 0. Class II (β-blockers) mainly act on nodal Phase 4. Class III drugs block potassium channels and lengthen Phase 3. Class IV (verapamil, diltiazem) block calcium channels, affecting the plateau and the nodes.\n\nLidocaine is a sodium channel blocker, so it flattens the Phase 0 upstroke and slows conduction through ventricular muscle.",
"pick": [
"Phase 1 can look right if you remember that lidocaine works early in the action potential and pick the first phase you think of. But Phase 1 is a potassium event, the notch made by I_to. Lidocaine's target, the fast sodium channel, is the one that makes the upstroke just before the notch.",
"Phase 2 is tempting because it is the longest and most distinctive phase, and many cardiac drugs work there. Those drugs are calcium channel blockers. Lidocaine is a local anesthetic, and local anesthetics block sodium channels, which belong to Phase 0.",
"",
"Phase 3 is the choice if lidocaine was mixed up with class III antiarrhythmics such as amiodarone or sotalol, which block potassium channels and prolong repolarization. Lidocaine is class I: it blocks sodium channels and acts on the upstroke.",
"Phase 4 is tempting if you think of antiarrhythmics as drugs that stop cells firing on their own, which is a Phase 4 idea. In ventricular muscle Phase 4 is a stable resting potential held by I_K1, and lidocaine does not target it; it slows the Phase 0 upstroke."
]
},
"fig": [
"figs/lib/ventricular-ap-currents.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A 62-year-old woman with hypertension starts verapamil. Which effect on ventricular myocytes is expected?",
"c": [
"Faster Phase 0 upstroke",
"Reduced contractility",
"Increased SR Ca²⁺ release",
"Spontaneous Phase 4 firing",
"A more negative resting potential"
],
"a": 1,
"e": "Verapamil is a calcium channel blocker. It blocks L-type Ca²⁺ channels, which in ventricular myocytes open during the Phase 2 plateau. So the question is asking what happens to a ventricular cell when less calcium gets in during the plateau.\n\nThe calcium that enters during the plateau is the trigger for contraction. It opens ryanodine receptors on the sarcoplasmic reticulum, which then release the cell's large internal calcium store, and that calcium binds troponin C so actin and myosin can pull. If less trigger calcium enters, the SR releases less calcium, fewer cross-bridges form, and each contraction is weaker. That is a negative inotropic effect.\n\nVerapamil's other effects come from the same channel in other tissues. In the SA and AV nodes, the upstroke itself is carried by L-type Ca²⁺ channels, so verapamil slows the heart rate and AV conduction. In arteriolar smooth muscle, less calcium entry means relaxation, so vessels dilate and blood pressure falls, which is why it is used for hypertension.\n\nTakeaway: Blocking L-type Ca²⁺ channels means less trigger calcium, less SR release and weaker ventricular contraction.",
"w": [
"The ventricular Phase 0 upstroke is carried by fast Na⁺ channels, not Ca²⁺ channels, so verapamil does not speed it up. If anything, calcium blockers leave ventricular Phase 0 unchanged.",
"",
"SR Ca²⁺ release needs trigger calcium entering through L-type channels. Verapamil reduces that trigger, so SR release falls rather than rises.",
"Ventricular myocytes have no pacemaker current and do not fire on their own. Verapamil, if anything, suppresses automaticity in nodal tissue rather than creating it in ventricular cells.",
"The resting potential of ventricular cells is set by K⁺ through I_K1, which verapamil does not affect. The resting potential stays near −90 mV."
],
"xp": {
"ask": "The stem gives you a drug and a cell type and asks what changes. It is testing whether you know what verapamil blocks and what that channel does in a ventricular myocyte, as opposed to in the nodes or in blood vessels.",
"core": "L-type calcium channels do different jobs in different tissues, and verapamil blocks all of them. In ventricular muscle they open during the plateau and let in the small amount of calcium that triggers the sarcoplasmic reticulum to release its large store. Less trigger calcium means less released calcium and a weaker beat.\n\nIn the SA and AV nodes, the same channels carry the upstroke itself, so blocking them slows the heart rate and AV conduction. In arteriolar smooth muscle they let in the calcium that keeps the vessel constricted, so blocking them dilates the vessel.\n\nFor a question about ventricular myocytes specifically, the answer is the contractility effect: the plateau still happens, but less calcium gets in and the contraction is weaker.",
"pick": [
"A faster upstroke is tempting if you know verapamil changes Phase 0 somewhere. It does, but in the SA and AV nodes, where the upstroke is calcium-carried, and there it makes Phase 0 slower, not faster. Ventricular Phase 0 is sodium-carried and verapamil leaves it alone.",
"",
"This choice reverses the mechanism. It is tempting because SR calcium release is the core of contraction and you know verapamil affects contraction. But verapamil lowers the trigger calcium that opens the SR, so release falls, not rises.",
"Spontaneous firing is tempting if you link calcium channels with pacemaker activity, since T-type and L-type calcium currents drive nodal firing. Ventricular cells have no pacemaker drift, and blocking calcium channels suppresses automaticity rather than creating it.",
"A more negative resting potential is tempting if you assume less positive charge entering the cell must make it more negative. But calcium enters during the plateau, not at rest. The resting potential is set by potassium through I_K1, and verapamil does not change it."
]
},
"fig": [
"figs/lib/ventricular-ap-currents.svg",
"figs/lib/ec-coupling-cardiac.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "In an experiment, a ventricular myocyte is given a second stimulus at varying times after the first. A stimulus 120 ms after the first fails at any strength. One at 260 ms produces a small AP only with a strong stimulus. At 260 ms the cell is in which period?",
"c": [
"Absolute refractory period",
"Supranormal period",
"Full recovery at rest",
"Phase 2 plateau",
"Relative refractory period"
],
"a": 4,
"e": "After a ventricular myocyte fires, it cannot fire again normally until its fast Na⁺ channels recover. The stem uses that idea by testing a second stimulus at two different times.\n\nAt 120 ms the cell is still in the plateau. Its Na⁺ channels are inactivated: the inactivation (h) gate has closed and will not reopen until the membrane repolarizes. Inactivated channels cannot open whatever the stimulus, so no action potential fires at any strength. That is the absolute (effective) refractory period, which runs from Phase 0 through the plateau and into the first half of Phase 3.\n\nBy 260 ms the cell is partway down Phase 3. As the membrane repolarizes, h gates begin to reopen, so some Na⁺ channels are available again but not all of them. A normal stimulus cannot open enough channels to reach threshold, but a stronger one can, and the action potential it makes is smaller and rises more slowly because fewer channels take part. That is the relative refractory period, in the second half of Phase 3.\n\nTakeaway: No AP at any strength = absolute refractory period; a small AP only with a strong stimulus = relative refractory period.",
"w": [
"The absolute refractory period is the 120 ms result, when no stimulus of any strength works. At 260 ms a strong stimulus does produce an action potential, so the cell has left the absolute period.",
"The supranormal period comes right at the end of repolarization, when a weaker than normal stimulus can fire the cell. Here a stronger than normal stimulus is needed, the opposite.",
"At full recovery a normal stimulus would fire a normal-sized action potential. Needing a strong stimulus and getting a small AP means recovery is still incomplete.",
"The plateau is part of the absolute refractory period, when no stimulus works. A small AP with a strong stimulus places the cell later, in late Phase 3.",
""
],
"xp": {
"ask": "The experiment probes the cell at two moments and describes what happens each time. The question is asking you to read those results and name the refractory period at 260 ms, which depends on how many sodium channels have recovered by then.",
"core": "A sodium channel has two gates. The activation (m) gate opens when the cell depolarizes; the inactivation (h) gate closes shortly afterward and stays closed until the membrane repolarizes. A channel with its h gate closed cannot conduct, no matter how hard you stimulate.\n\nRight after the upstroke and through the plateau, nearly every h gate is closed, so the cell is absolutely refractory: nothing can make it fire. As Phase 3 brings the voltage back down, h gates reopen one by one. In the middle of that process some channels are ready and some are not, so you need a stronger push to open enough of them, and the action potential you get is smaller. That is the relative refractory period.\n\nSo the results map directly: total failure at 120 ms is absolute; a small AP that needs a strong stimulus at 260 ms is relative.",
"pick": [
"Absolute refractory is tempting because the stem mentions a stimulus that fails at any strength, and that phrase is the definition of the absolute period. But that describes the 120 ms stimulus. The question asks about 260 ms, when a strong stimulus does work, so the cell has moved into the relative period.",
"Supranormal is tempting because it is the other “special” period near the end of repolarization. In the supranormal period a weaker than normal stimulus fires the cell. The stem says a stronger than normal stimulus was needed, which points to the relative period.",
"Full recovery is tempting if you see that an action potential fired at 260 ms and conclude the cell is back to normal. The clues against it are that the stimulus had to be strong and the AP was small. A fully recovered cell fires a normal AP with a normal stimulus.",
"Phase 2 is tempting if you match 260 ms to the plateau because the plateau lasts 150–300 ms. But during the plateau the cell is absolutely refractory and cannot fire at all. Since it did fire, it must already be repolarizing in late Phase 3.",
""
]
},
"fig": [
"figs/lib/refractory-periods.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A toxin prevents the h gate of the cardiac fast Na⁺ channel from reopening after inactivation. What is the most likely effect on ventricular myocytes after the first beat?",
"c": [
"They fire a longer plateau",
"They cannot fire a new AP",
"They fire spontaneously",
"Their resting potential rises to 0 mV",
"They fire larger APs"
],
"a": 1,
"e": "Fast Na⁺ channels have two gates. The activation (m) gate opens at threshold to let Na⁺ in, and the inactivation (h) gate closes a moment later to stop it. After every beat the h gate has to reopen, which happens as the cell repolarizes in late Phase 3, so the channel can be used again. A channel whose h gate is closed is inactivated: it is closed and cannot be opened by any stimulus.\n\nThe toxin in the stem stops the h gate from ever reopening. The first beat happens normally, because the channels start out ready. But once they inactivate after that first upstroke they stay inactivated forever. With no available Na⁺ channels, the cell cannot make a Phase 0 upstroke, so it can never fire another action potential. It behaves as though it were stuck in a permanent absolute refractory period.\n\nThis is the same gating logic behind refractoriness. The absolute refractory period exists because h gates are closed; the relative refractory period is the window while they are reopening.\n\nTakeaway: Without h-gate recovery, Na⁺ channels stay inactivated and the cell cannot fire again.",
"w": [
"The plateau is carried by Ca²⁺ and K⁺ currents, not by Na⁺ channel recovery, so the toxin does not lengthen it. The problem only shows up when the cell tries to fire again.",
"",
"Ventricular cells have no pacemaker current, and inactivated Na⁺ channels cannot open at all. The toxin removes excitability rather than adding spontaneous firing.",
"The resting potential is set by K⁺ through I_K1, which the toxin does not touch. The cell repolarizes to about −90 mV as normal; it simply has no usable Na⁺ channels.",
"A larger AP would need more Na⁺ channels opening. Here no Na⁺ channels are available after the first beat, so there is no AP at all."
],
"xp": {
"ask": "The question changes one detail of how the fast sodium channel works, the h gate can no longer reopen, and asks what that does to the cell after its first beat. It is testing whether you understand what the h gate is for.",
"core": "Picture the fast sodium channel as a door with two locks. The m gate is the main door: it opens when the cell reaches threshold. The h gate is a safety latch: it swings shut a moment after the door opens, stopping the sodium flood. Before the channel can be used again, the latch has to swing back open, and that only happens when the membrane returns to a negative voltage during repolarization.\n\nNormally that reset happens every beat, and the time it takes is what makes the heart refractory. If a toxin jams the latch shut, the first beat works, because the channels start out reset. After that, every channel is stuck in the inactivated state. Stimulating the cell can open m gates, but sodium still cannot pass, so there is no upstroke and no new action potential.",
"pick": [
"A longer plateau is tempting if you think of the toxin as prolonging the action potential, the way some Na⁺ channel mutations keep a small current flowing through the plateau. But this toxin does the opposite: it keeps the channels shut, not open. The plateau depends on calcium and potassium and stays the same.",
"",
"Spontaneous firing is tempting if you imagine the toxin making the cells unstable. But spontaneous firing needs a pacemaker current that ventricular cells do not have, and inactivated sodium channels cannot open at all. The cells become less excitable, not more.",
"A resting potential of 0 mV is tempting if you think the channels are stuck open, letting sodium flood in permanently. The h gate is stuck closed, which blocks sodium entry. Potassium still sets the resting potential near −90 mV.",
"Larger action potentials are tempting if you think of the toxin as strengthening the sodium current. Jamming the h gate shut removes the sodium current completely after the first beat, so no action potential can be made at all."
]
},
"fig": [
"figs/lib/refractory-periods.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A conduction study shows that impulse speed in the AV node is much slower than in ventricular muscle. Which property of nodal cells best explains this?",
"c": [
"A Ca²⁺-carried upstroke",
"A long Phase 2 plateau",
"A stable −90 mV rest",
"A very large IK1 current",
"A Na⁺-carried upstroke"
],
"a": 0,
"e": "How fast an impulse travels through cardiac tissue depends mostly on how fast the upstroke of each cell's action potential rises. A steep, powerful upstroke depolarizes the next cell quickly; a slow, weak upstroke takes longer to bring the neighbor to threshold.\n\nVentricular muscle and Purkinje fibers use fast Na⁺ channels for Phase 0. The upstroke is steep and large, so the impulse spreads quickly. Cells of the SA and AV nodes are different: their fast Na⁺ channels are inactivated at their less negative resting voltage, so their upstroke is carried by L-type Ca²⁺ channels. That upstroke is slow and small, so conduction through nodal tissue is slow.\n\nThe slow AV node is useful. It creates the AV delay that lets the atria finish emptying into the ventricles before the ventricles contract, and it limits how many impulses reach the ventricles when the atria beat very fast, as in atrial fibrillation.\n\nTakeaway: Nodal cells conduct slowly because their upstroke is carried by Ca²⁺, not fast Na⁺.",
"w": [
"",
"Nodal cells have no plateau; a long Phase 2 belongs to ventricular myocytes. A plateau affects how long the AP lasts, not how fast the impulse spreads.",
"A stable −90 mV resting potential is a feature of ventricular myocytes. Nodal cells have an unstable, less negative baseline around −60 mV.",
"IK1 is large in ventricular cells and keeps them stable at −90 mV. Nodal cells have little IK1, which is part of why their baseline drifts upward.",
"A Na⁺-carried upstroke is what makes ventricular muscle conduct fast. Nodal cells lack it, which is exactly why they are slow."
],
"xp": {
"ask": "The stem compares conduction speed in the AV node with ventricular muscle and asks which property of nodal cells explains the slowness. It is testing the link between the type of upstroke and conduction velocity.",
"core": "An impulse moves through the heart cell by cell. Each cell that fires pushes current into its neighbor through gap junctions, and the neighbor fires once it reaches threshold. The faster and stronger the first cell's upstroke, the faster the neighbor gets there.\n\nVentricular cells have a fast sodium upstroke: thousands of sodium channels open at once and the voltage shoots up in about a millisecond, so the signal races along. Nodal cells rest at a less negative voltage, around −60 mV, where their fast sodium channels are inactivated and unusable. They depend instead on L-type calcium channels, which open slowly and carry a smaller current, so their upstroke is gentle and the signal creeps.\n\nThat slow conduction is the AV delay, and it is protective: the atria get time to finish filling the ventricles, and very fast atrial rhythms are filtered before they reach the ventricles.",
"pick": [
"",
"A long plateau is tempting because it is the most distinctive feature of cardiac action potentials. But nodal cells do not have one; the plateau belongs to ventricular muscle. And a plateau affects how long an action potential lasts, not how quickly it spreads.",
"A stable −90 mV rest is tempting if you remember that resting voltage affects sodium channels. That is true, but it points the other way: a stable −90 mV rest keeps sodium channels ready and supports fast conduction. Nodal cells rest near −60 mV, which is why their sodium channels are out of action.",
"A large IK1 is tempting because it is a key ventricular current and you may be looking for any current difference. Nodal cells actually have very little IK1, and IK1 sets the resting potential rather than the speed of the upstroke.",
"A sodium-carried upstroke is the feature of fast conduction, so it is easy to pick when you see conduction in the stem. The question asks why nodal cells are slow, and the reason is that they lack this sodium upstroke and use calcium instead."
]
},
"fig": [
"figs/lib/fast-vs-slow-ap.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A drug blocks the inward-rectifier K⁺ current (IK1) in ventricular myocytes. Which change is most likely?",
"c": [
"A taller Phase 0 upstroke",
"A shorter refractory period",
"A less negative resting potential",
"Loss of the Phase 1 notch",
"A more negative resting potential"
],
"a": 2,
"e": "In ventricular muscle at rest, potassium channels of the inward-rectifier type (IK1) are open and K⁺ leaks steadily out of the cell. Because the membrane is far more permeable to K⁺ than to anything else at rest, the resting potential sits close to the K⁺ equilibrium potential, about −90 mV. IK1 is what holds the cell there.\n\nBlock IK1 and the cell loses most of its resting K⁺ permeability. The small background leak of positive ions into the cell is no longer balanced by K⁺ leaving, so the membrane drifts toward a less negative value. The resting potential becomes less negative (partly depolarized).\n\nThat has knock-on effects. A partly depolarized cell has some of its fast Na⁺ channels inactivated, so its upstroke is smaller and conduction slows, and it sits closer to threshold, so it can become more excitable or fire abnormally. The same mechanism explains why hyperkalemia, which shrinks the K⁺ gradient, depolarizes the resting potential.\n\nTakeaway: IK1 holds the ventricular resting potential near −90 mV; blocking it makes rest less negative.",
"w": [
"A less negative resting potential inactivates some fast Na⁺ channels, so the upstroke becomes smaller, not taller.",
"IK1 mainly works at rest and in late Phase 3. Blocking it does not shorten refractoriness; if anything, slower final repolarization and Na⁺ channel inactivation lengthen recovery.",
"",
"The Phase 1 notch is made by the transient outward current I_to, a different K⁺ channel. IK1 block leaves the notch in place.",
"Removing an outward K⁺ current takes away the force holding the cell negative, so the resting potential moves toward zero, not further from it."
],
"xp": {
"ask": "The stem blocks one specific current, IK1, and asks what changes. To answer you need to know what IK1 does and when it is active.",
"core": "A cell's resting voltage is set by whichever ion the membrane lets through most easily. In a resting ventricular myocyte that ion is potassium, and the channels letting it through are the inward-rectifier channels, IK1. Potassium leaking out leaves the inside negative, and the voltage settles near potassium's equilibrium potential, about −90 mV.\n\nThink of IK1 as an anchor that holds the resting voltage down. Remove the anchor and the small inward leaks of positive charge are no longer cancelled, so the voltage drifts up toward zero. The cell is now partly depolarized at rest.\n\nThis is a favorite exam idea because the same thing happens in hyperkalemia: a smaller potassium gradient weakens the anchor and depolarizes the cell, which partly inactivates sodium channels and slows conduction.",
"pick": [
"A taller upstroke is tempting if you think a cell closer to threshold must fire more strongly. Being partly depolarized actually inactivates some fast sodium channels, so fewer channels are available and the upstroke gets smaller.",
"A shorter refractory period is tempting if you think of potassium blockers as speeding the cell up. Potassium channel block tends to slow repolarization, and a depolarized resting potential delays sodium channel recovery, so refractoriness does not shorten.",
"",
"Losing the Phase 1 notch is tempting because the notch is also made by a potassium current, so any potassium blocker seems to fit. The notch comes from I_to, the transient outward current, which is a different channel. IK1 controls the resting potential.",
"A more negative resting potential is the direction mix-up. Since IK1 moves positive charge out, blocking it might sound like it would trap positive charge outside. In fact the potassium leak is what holds the cell negative; remove it and the voltage rises toward zero."
]
},
"fig": [
"figs/lib/ventricular-ap-currents.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A drug blocks the delayed-rectifier K⁺ current in ventricular myocytes. Which change in the action potential is expected?",
"c": [
"Prolonged Phase 3 repolarization",
"A slower Phase 0 upstroke",
"Loss of the Phase 1 notch",
"A plateau held at a higher voltage",
"A more negative resting potential"
],
"a": 0,
"e": "After the plateau, ventricular myocytes repolarize because Ca²⁺ channels inactivate while delayed-rectifier K⁺ channels (IK) carry a large outward K⁺ current. Positive charge leaving the cell brings the voltage back down to about −90 mV. That is Phase 3.\n\nIf a drug blocks the delayed-rectifier channels, there is much less outward current to pull the voltage down. Repolarization still happens, carried by what K⁺ current remains, but it is slow, so Phase 3 is drawn out and the whole action potential gets longer. The refractory period gets longer too, because Na⁺ channels cannot recover until the membrane repolarizes.\n\nOn the ECG, a longer ventricular action potential shows as a longer QT interval. That is the intended effect of class III antiarrhythmics such as amiodarone and sotalol, but too much QT prolongation can trigger torsades de pointes.\n\nTakeaway: Blocking the delayed-rectifier K⁺ current prolongs Phase 3, the action potential and the QT interval.",
"w": [
"",
"Phase 0 is carried by fast Na⁺ channels. A K⁺ channel blocker does not change how fast the upstroke rises.",
"The Phase 1 notch comes from the transient outward current I_to, not the delayed rectifier, so it stays.",
"Plateau height is set by the balance of Ca²⁺ in and K⁺ out early in Phase 2. The delayed rectifier's main job is ending the plateau, so blocking it lengthens the AP rather than raising the plateau.",
"Resting potential is held by IK1, a different K⁺ channel. Blocking the delayed rectifier leaves rest at about −90 mV."
],
"xp": {
"ask": "The question names a specific potassium current, the delayed rectifier, and asks what blocking it does to the action potential. You need to know which phase depends on that current.",
"core": "Cardiac cells have several kinds of potassium channel, and each one matters at a different time. The transient outward current makes the brief Phase 1 notch. The inward rectifier holds the resting potential. The delayed rectifier is the one that slowly builds up during the plateau and then takes over, pulling the cell back down in Phase 3.\n\nSo blocking the delayed rectifier slows down the end of the action potential. The plateau runs on, the descent is slow, and the action potential gets longer. Because the cell stays depolarized longer, it also stays refractory longer.\n\nThis is how class III antiarrhythmics work: by stretching out repolarization and refractoriness, they make it harder for a re-entrant loop to keep going. The cost is a longer QT interval and a risk of torsades de pointes.",
"pick": [
"",
"A slower upstroke is tempting because slowing things down is what most antiarrhythmics are known for. But a slower Phase 0 comes from blocking sodium channels (class I). The delayed rectifier is a potassium channel, so it affects repolarization, not the upstroke.",
"Losing the Phase 1 notch is tempting because the notch is the other famous potassium event. But it is made by I_to, a separate channel that opens and closes quickly right after the peak. The delayed rectifier works later, during Phase 3.",
"A higher plateau is tempting if you reason that less potassium leaving should push the voltage up. The early plateau is set mostly by the calcium–potassium balance, and the delayed rectifier's main job is ending the plateau. Blocking it makes the action potential longer rather than taller.",
"A more negative resting potential is tempting if potassium block and resting voltage get linked in your mind. The resting potential depends on IK1, not the delayed rectifier. And removing an outward current would, if anything, make the cell less negative."
]
},
"fig": [
"figs/lib/ventricular-ap-currents.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A patient's ventricular myocardium has regions with very different refractory periods after an infarction. A premature beat arrives. What is the patient at greatest risk of?",
"c": [
"Tetanic contraction",
"Complete heart block",
"Loss of the plateau",
"Arrest of the sinoatrial node",
"A re-entrant arrhythmia"
],
"a": 4,
"e": "After a myocardial infarction, the heart muscle around the scar is patchy: some regions are healthy, some are damaged and partly depolarized, and they recover from each beat at different times. In other words, their refractory periods are uneven.\n\nThat unevenness is the setup for re-entry. Imagine a premature beat arriving early. Where one pathway has recovered it conducts, and where a neighboring pathway is still refractory it is blocked. The impulse travels around the blocked area by the recovered route, and by the time it reaches the far side of the blocked region, that region has recovered too. The impulse can now pass through it backward and come around again, re-exciting tissue in a loop. That circuit drives re-entrant arrhythmias such as ventricular tachycardia, which can degenerate into ventricular fibrillation.\n\nThe normal heart is protected because all its cells have long and similar refractory periods. Damage breaks that uniformity, and a well-timed premature beat finds the gap.\n\nTakeaway: Uneven refractory periods plus a premature beat = re-entry.",
"w": [
"The long cardiac refractory period prevents tetany even in diseased hearts, because each cell still cannot be re-excited until it has nearly relaxed. Uneven recovery causes arrhythmias, not sustained contraction.",
"Complete heart block is a failure of AV conduction, usually from disease of the AV node or His–Purkinje system. Uneven ventricular refractory periods do not block AV conduction.",
"The plateau is driven by Ca²⁺ and K⁺ currents within each cell. Differences in refractory period between regions do not remove it.",
"The SA node is in the right atrium and is not affected by uneven ventricular recovery. A premature ventricular beat does not arrest it.",
""
],
"xp": {
"ask": "The stem gives you two ingredients, regions with very different refractory periods and a premature beat, and asks what the patient is at risk of. It is testing whether you can recognize the recipe for re-entry.",
"core": "In a healthy ventricle every cell has a long refractory period, and they all recover at roughly the same time. A wave of excitation sweeps across, everything becomes refractory together, and the wave dies out because there is nothing left to excite.\n\nAfter an infarction that uniformity is lost. Picture two routes side by side: one recovers quickly, the other slowly. A premature beat arrives while the slow route is still refractory, so the impulse is blocked there but passes along the fast route. It travels around and reaches the far end of the slow route just as that route recovers. Now it can go through the slow route backward and arrive back at the start, where the tissue has recovered again. The impulse keeps circling: that is re-entry.\n\nRe-entry is the mechanism behind most ventricular tachycardia after a heart attack, and it explains why antiarrhythmic drugs try to slow conduction or lengthen refractoriness: both make it harder for the loop to find recovered tissue ahead of it.",
"pick": [
"Tetanic contraction is tempting because the stem talks about refractory periods, and the long refractory period is famous for preventing tetany. But that protection still holds in each individual cell. The danger of uneven refractoriness between regions is an electrical loop, not a sustained contraction.",
"Complete heart block is tempting because you may link an infarction with conduction block. Heart block is about the AV node or His–Purkinje system failing to conduct from atria to ventricles. The stem describes uneven recovery within the ventricular muscle, which sets up re-entry instead.",
"Loss of the plateau is tempting if you think damaged tissue must lose the normal shape of its action potential. Damaged cells may have altered action potentials, but the clinical risk the stem points to, a premature beat meeting uneven recovery, is re-entry.",
"Sinus arrest is tempting if you think of a premature beat as resetting or suppressing the pacemaker. A premature ventricular beat does not stop the SA node, and the stem's problem is in the ventricles.",
""
]
},
"fig": [
"figs/lib/refractory-periods.svg",
"figs/lib/re-entry.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A 70-year-old man has a degenerative lesion of the cardiac fibrous skeleton. It destroys the AV bundle of His. Why does atrial activity no longer reach the ventricles?",
"c": [
"The SA node is destroyed",
"The AV node is in the ventricle",
"It is the only muscular link",
"Purkinje fibers conduct to the atria",
"The atria lack gap junctions"
],
"a": 2,
"e": "The atria and ventricles are separated by the cardiac fibrous skeleton, a ring of dense connective tissue around the valves. Connective tissue does not conduct electrical impulses, so it acts like insulation between the upper and lower chambers.\n\nThere is exactly one way through that insulation: the AV bundle of His. The impulse from the atria reaches the AV node in the interatrial septum, passes into the bundle of His, which pierces the fibrous skeleton in the interventricular septum, and then spreads down the bundle branches and Purkinje fibers. Because the bundle of His is the only muscular link, destroying it leaves no other route, and atrial activity can no longer reach the ventricles. That is complete (third-degree) heart block.\n\nThe atria keep beating at the SA node's rate. The ventricles, now cut off, are driven by a slower escape pacemaker below the block, usually Purkinje fibers at 20–40/min, so the ECG shows P waves and QRS complexes that have no relationship to each other.\n\nTakeaway: The bundle of His is the only muscular connection between atria and ventricles; destroy it and the result is complete heart block.",
"w": [
"The SA node is in the right atrial wall, not the fibrous skeleton. Even if the atria were driven by another focus, the problem here is that their impulses cannot cross to the ventricles.",
"The AV node sits in the interatrial septum, above the fibrous skeleton. The structure that crosses into the ventricles is the bundle of His.",
"",
"Purkinje fibers spread the impulse through the ventricles; they do not conduct back up to the atria. Their direction is not why atrial activity fails to reach the ventricles.",
"Atrial myocytes are joined by gap junctions just like ventricular cells. The atria still conduct well among themselves; the barrier is the fibrous skeleton between atria and ventricles."
],
"xp": {
"ask": "The stem destroys one structure, the bundle of His, and asks why that alone stops atrial activity from reaching the ventricles. It is testing whether you know that the heart's upper and lower chambers are electrically insulated from each other except at one point.",
"core": "Think of the heart as two rooms separated by a wall of insulation, the fibrous skeleton that holds the valves. The electrical signal can spread freely within each room through gap junctions, but it cannot pass through the wall.\n\nThere is a single doorway in that wall: the bundle of His. Every normal beat goes SA node, across the atria, into the AV node, through the bundle of His, then down the bundle branches and Purkinje fibers. Close the doorway and the signal is trapped in the atria.\n\nThe ventricles do not stop, because lower pacemaker tissue takes over at its own slow rate. That is why complete heart block shows atria and ventricles beating independently, and why these patients feel dizzy or faint from the slow ventricular rate.",
"pick": [
"Picking the SA node is tempting because it is the heart's pacemaker, so losing it sounds like losing the beat. But the stem destroys the bundle of His, not the SA node, and the question is about why atrial activity cannot cross to the ventricles. The atria are still active; the connection is what is gone.",
"This choice puts the AV node in the wrong place. It is easy to think the AV node lies below the valves because it controls entry into the ventricles. In fact it sits in the interatrial septum, above the fibrous skeleton, and hands off to the bundle of His, which is the part that crosses.",
"",
"This choice gets the direction of Purkinje conduction backward. Purkinje fibers carry the impulse away from the bundle of His into the ventricular walls. They have nothing to do with whether atrial impulses can get down to the ventricles.",
"This is tempting if you reason that something must be wrong with conduction in the atria. But atrial cells are well connected by gap junctions, and the stem's lesion is in the fibrous skeleton, not the atria. The atria conduct normally; they just have no exit."
]
},
"fig": [
"figs/lib/conduction-system.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A student compares action potentials from a motor neuron, a skeletal muscle fiber and a ventricular myocyte. Which feature unique to the myocyte accounts for its much longer AP?",
"c": [
"A faster Na⁺ upstroke",
"A more negative rest",
"A Phase 1 notch",
"A Phase 2 plateau",
"Larger K⁺ efflux"
],
"a": 3,
"e": "All three cells fire action potentials, but they last very different lengths of time. A motor neuron's action potential is over in about 1 ms, a skeletal muscle fiber's in about 10 ms, and a ventricular myocyte's lasts about 300 ms. The question asks what feature only the myocyte has that stretches it out.\n\nThe answer is the Phase 2 plateau. After the upstroke, L-type Ca²⁺ channels open and Ca²⁺ flows in at the same time as K⁺ leaks out. The inward and outward currents roughly cancel, so the voltage stays near 0 mV for 150–300 ms instead of falling straight back down. Only when the Ca²⁺ channels close and the delayed-rectifier K⁺ current wins does the cell repolarize.\n\nThe plateau matters for two reasons. The Ca²⁺ that enters triggers contraction, and the long depolarization keeps Na⁺ channels inactivated, so the refractory period covers almost the whole contraction. That is why the heart cannot be tetanized.\n\nTakeaway: The Phase 2 plateau, Ca²⁺ in balancing K⁺ out, is what makes the cardiac action potential about 30 times longer than skeletal muscle's.",
"w": [
"A fast Na⁺ upstroke is shared by neurons and skeletal muscle, and an upstroke lasts only a millisecond or two. It cannot explain an AP that lasts hundreds of milliseconds.",
"Neurons and skeletal muscle also rest at strongly negative potentials. A more negative rest would not lengthen the action potential.",
"The Phase 1 notch is a brief dip lasting a few milliseconds. It shapes the start of the plateau but does not create the length.",
"",
"Larger K⁺ efflux would repolarize the cell faster and shorten the action potential, the opposite of what the myocyte shows."
],
"xp": {
"ask": "The question lines up three excitable cells and asks which feature unique to the cardiac myocyte explains its very long action potential. It is testing whether you can name the plateau and what holds it there.",
"core": "Neurons and skeletal muscle both fire a quick spike: sodium rushes in, then potassium rushes out, and the whole event is over in a few milliseconds. The cardiac myocyte starts the same way, with a sodium upstroke, but then something different happens.\n\nAfter the upstroke, calcium channels open and let calcium in, while potassium continues to leak out. These two currents nearly cancel each other, so the voltage hangs around 0 mV instead of dropping. That long flat section is the plateau, and it keeps the action potential going for a few hundred milliseconds.\n\nThe plateau is not just a curiosity. The calcium that enters triggers contraction, and the long depolarization makes the refractory period cover almost the whole contraction, so the heart has to relax before it can beat again.",
"pick": [
"A faster upstroke is tempting because Phase 0 is the most dramatic part of the action potential. But a fast sodium upstroke is the same in neurons and skeletal muscle, and it lasts about a millisecond. Speed of the start cannot explain why the whole event lasts 300 ms.",
"A more negative rest is tempting if you think of the myocyte's −90 mV as unusually low. Skeletal muscle rests at a similar voltage, and resting potential does not set how long an action potential lasts. The difference comes after the upstroke, not before it.",
"The notch is tempting because it is unique-looking and sits right where the long part begins. But Phase 1 is a dip of a few milliseconds caused by a transient potassium current. The length comes from the plateau that follows it.",
"",
"This choice gets the effect of potassium backward. More potassium leaving the cell speeds up repolarization and makes the action potential shorter. The myocyte's action potential is long because outward potassium current is balanced by inward calcium current during the plateau."
]
},
"fig": [
"figs/lib/ventricular-ap-currents.svg",
"figs/lib/ap-duration-tetany.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A physiology student asks why cardiac muscle never shows the summation of twitches seen in skeletal muscle. Which is the best explanation?",
"c": [
"Cardiac muscle lacks an SR",
"Refractoriness lasts into relaxation",
"Cardiac APs are shorter than skeletal",
"Cardiac cells lack troponin C",
"Gap junctions block summation"
],
"a": 1,
"e": "In skeletal muscle, a second stimulus that arrives before the first twitch has finished adds force on top of it. Rapid stimulation fuses the twitches into a sustained contraction called tetanus. Skeletal muscle can do this because its action potential and refractory period last only a few milliseconds, while the twitch lasts far longer, so there is plenty of time to re-excite the fiber mid-contraction.\n\nCardiac muscle is built differently. Its action potential lasts about 300 ms because of the Phase 2 plateau, and throughout that time its Na⁺ channels are inactivated. The absolute refractory period therefore covers the whole period of contraction and runs into early relaxation. A second stimulus arriving during the contraction finds no available Na⁺ channels and cannot start a new action potential.\n\nSo the heart always relaxes, at least partly, before it can contract again. That is essential: a tetanized heart would stop pumping, because it would never relax and refill.\n\nTakeaway: The cardiac refractory period lasts into relaxation, so twitches cannot summate and the heart cannot be tetanized.",
"w": [
"Cardiac muscle has a well-developed sarcoplasmic reticulum that releases most of the Ca²⁺ for each beat. Lack of an SR is not the reason it cannot summate.",
"",
"Cardiac action potentials are far longer than skeletal ones, about 300 ms versus 10 ms. The long duration is exactly what prevents summation.",
"Troponin C is the Ca²⁺ sensor in both cardiac and skeletal muscle. Without it the heart could not contract at all.",
"Gap junctions spread excitation from cell to cell so the heart contracts as one unit. They do not stop a cell from being re-excited."
],
"xp": {
"ask": "The question asks why heart muscle never shows summation of twitches, the building-up of force that leads to tetanus in skeletal muscle. It is testing the link between the length of the refractory period and the length of the contraction.",
"core": "Summation needs a gap: the muscle must be able to fire again while it is still contracting from the last stimulus. Skeletal muscle has a big gap. Its action potential and refractory period are over in a few milliseconds, but the twitch lasts much longer, so a second stimulus can arrive mid-twitch and add more force.\n\nHeart muscle has no such gap. Its action potential lasts about 300 ms, and while the membrane is depolarized its sodium channels are inactivated. That refractory period covers the whole contraction. By the time the cell can be excited again, it is already relaxing.\n\nThat design protects the pump. The heart must relax and refill between beats, and a sustained, tetanic contraction would stop blood flow completely.",
"pick": [
"Lacking an SR is tempting if you remember that cardiac muscle depends on extracellular calcium, so its SR seems less important. In fact the SR still supplies most of the calcium each beat. The real reason is timing: the refractory period outlasts the contraction.",
"",
"This choice reverses the key fact. It is tempting because a shorter action potential would seem to make summation harder. But the cardiac action potential is much longer than skeletal muscle's, and that length, with its long refractory period, is what prevents summation.",
"Missing troponin C is tempting if you link summation to how calcium is handled at the myofilaments. Heart muscle has troponin C and needs it to contract at all. Summation is blocked electrically, by the refractory period, not at the myofilaments.",
"Gap junctions are tempting because they are a distinctive feature of cardiac muscle. But they spread excitation, making the heart contract as a unit. They do not decide whether a single cell can be re-excited mid-contraction."
]
},
"fig": [
"figs/lib/ap-duration-tetany.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "In voltage-clamp studies, ventricular Na⁺ channels are held at a depolarized potential for 200 ms, and then stepped further positive. Almost no Na⁺ current flows. What is the state of the channels?",
"c": [
"m closed, h open",
"m open, h open",
"m closed, h closed",
"m open, h closed",
"h gate reopening"
],
"a": 3,
"e": "Each fast Na⁺ channel has two gates. The m (activation) gate opens quickly when the membrane depolarizes. The h (inactivation) gate closes more slowly after depolarization and stays closed as long as the membrane remains depolarized; it reopens only when the membrane goes back to a negative voltage.\n\nIn this experiment the channels are held depolarized for 200 ms. Early on, the m gates open and the h gates are still open, so Na⁺ flows. But within a few milliseconds the h gates close and stay closed because the membrane never repolarizes. When the voltage is then stepped further positive, the m gates are already open, so there is nothing more for them to do, and the h gates are shut. No Na⁺ current can flow. The channels are inactivated: m open, h closed.\n\nThis is the same state the channels are in during the plateau of a normal action potential, which is why the cell is absolutely refractory then. It also explains why sustained depolarization, as in hyperkalemia, makes cells less excitable.\n\nTakeaway: Inactivated Na⁺ channel = m gate open, h gate closed; it cannot conduct until the membrane repolarizes.",
"w": [
"m closed, h open is the resting state, ready to fire. A depolarizing step would open the m gate and produce a large current, which is not what the experiment shows.",
"m open, h open is the open state of Phase 0, when Na⁺ floods in. If the channels were in this state, current would be flowing.",
"m closed with h closed is not a normal state in this scheme. After depolarization the m gate stays open; it is the h gate that blocks the channel.",
"",
"h gate reopening happens during repolarization. The membrane in this experiment was held depolarized, so the h gates had no chance to reopen."
],
"xp": {
"ask": "The stem describes a voltage-clamp experiment: the channels are held depolarized for a long time, then stimulated, and almost no current flows. The question asks which combination of gate positions explains that silence.",
"core": "The fast sodium channel has two gates in series, and sodium can pass only when both are open. The m gate is the fast responder: depolarize the membrane and it swings open within a fraction of a millisecond. The h gate is the timer: it closes a moment later and will not reopen until the membrane becomes negative again.\n\nThat pairing creates three normal states. At rest, m is closed and h is open: the channel is ready. During the upstroke, both are open: sodium rushes in. Shortly afterward, m is still open but h has closed: the channel is inactivated and cannot conduct.\n\nHolding the membrane depolarized for 200 ms parks every channel in that inactivated state. Stepping the voltage further positive cannot help, because the blocking gate is the h gate, and it needs repolarization, not more depolarization, to reopen.",
"pick": [
"This is the resting state, and it is tempting because it describes channels that are not conducting. But resting channels are ready to fire: a depolarizing step would open the m gate and produce a big current. The experiment produced almost none, so the channels cannot be resting.",
"Both gates open is tempting if you think a positive voltage step should simply open the channel. That is what happens at the start of Phase 0. But after 200 ms of depolarization the h gates have closed, so the channels are no longer open.",
"Both gates closed is tempting because it sounds like the most completely shut-down state. But in this model the m gate stays open as long as the membrane is depolarized. The only gate shutting the channel is the h gate.",
"",
"Recovery is tempting if you think about what has to happen before the channel works again. But h gates reopen only when the membrane repolarizes, and the experiment held the membrane depolarized the whole time. Recovery never started."
]
},
"fig": [
"figs/lib/refractory-periods.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "A cardiac cell's action potential has a plateau lasting 250 ms. In what type of cell was it most likely recorded?",
"c": [
"Ventricular myocyte",
"SA nodal cell",
"AV nodal cell",
"Skeletal muscle fiber",
"Motor neuron"
],
"a": 0,
"e": "A plateau is a long flat stretch near 0 mV in the middle of an action potential, held there because inward Ca²⁺ current through L-type channels balances outward K⁺ current. A plateau lasting 150–300 ms is the signature of the fast-response cardiac action potential, the type fired by ventricular (and atrial) myocytes and Purkinje fibers.\n\nNone of the other cells listed have one. SA and AV nodal cells fire slow-response action potentials made of only three phases (4, 0 and 3): a drifting pacemaker potential, a slow Ca²⁺ upstroke and repolarization, with no Phase 1 or Phase 2. Skeletal muscle fibers and motor neurons fire brief spikes lasting about 10 ms and 1 ms.\n\nSo a 250 ms plateau points straight to a ventricular myocyte. Recognizing action potential shapes is commonly tested: stable −90 mV rest plus a plateau means working myocardium; drifting baseline with no plateau means nodal tissue.\n\nTakeaway: A 150–300 ms plateau = fast-response cardiac myocyte, such as a ventricular cell.",
"w": [
"",
"SA nodal cells have no plateau; their action potential has only Phases 4, 0 and 3.",
"AV nodal cells are slow-response cells like the SA node, with no Phase 1 or 2.",
"Skeletal muscle action potentials last about 10 ms with no plateau.",
"A motor neuron's action potential is about 1 ms long, a brief spike with no plateau."
],
"xp": {
"ask": "The stem gives one feature of an action potential, a 250 ms plateau, and asks which cell produced it. It is testing whether you can match action potential shapes to cell types.",
"core": "Each excitable cell has a characteristic action potential shape. Neurons and skeletal muscle fire brief spikes, over in a millisecond or a few milliseconds. Cardiac cells come in two types.\n\nWorking myocardium, the atrial and ventricular muscle that does the pumping, fires the fast response: a stable resting potential, a sharp sodium upstroke, then a long plateau held near 0 mV by calcium coming in and potassium going out. Nodal cells in the SA and AV nodes fire the slow response: no stable rest, a gentle calcium upstroke and no plateau at all.\n\nSo a plateau lasting hundreds of milliseconds can only come from working cardiac muscle, and of the choices, that is the ventricular myocyte.",
"pick": [
"",
"The SA node is tempting because it is the most famous cardiac cell, and the stem says the cell is cardiac. But SA nodal cells have no plateau; their action potential goes straight from upstroke to repolarization. A plateau rules them out.",
"The AV node is tempting for the same reason as the SA node, and because it is known for slowness, which you might link to a long action potential. But its slowness is in conduction, from its calcium upstroke. It has no plateau either.",
"Skeletal muscle is tempting if you think of all muscle as having similar action potentials. Skeletal muscle fires a 10 ms spike with no plateau; only cardiac muscle has the long Phase 2.",
"A motor neuron is tempting only if the stem's word “plateau” is overlooked. Neurons fire the shortest action potentials of all, about 1 ms, with no plateau."
]
},
"fig": [
"figs/lib/fast-vs-slow-ap.svg"
]
},
{
"t": "Lecture 1 · Cardiac Action Potential",
"s": "After repolarization, a ventricular myocyte has extra Ca²⁺ in the cytosol and extra Na⁺. Which mechanism restores the ionic gradients?",
"c": [
"Opening of L-type channels",
"Opening of fast Na⁺ channels",
"Closure of IK1 channels",
"Exchangers and ATPases",
"Opening of gap junctions"
],
"a": 3,
"e": "Every action potential moves a little Na⁺ and Ca²⁺ into the cell and a little K⁺ out. Over many beats those small shifts would run down the gradients the cell depends on, so after each beat the cell actively puts things back.\n\nTwo kinds of transporter do that. The Na⁺/K⁺-ATPase uses ATP to pump 3 Na⁺ out and 2 K⁺ in, restoring both gradients. Calcium is cleared by SERCA, which pumps it back into the sarcoplasmic reticulum, and by the Na⁺/Ca²⁺ exchanger (NCX), which uses the Na⁺ gradient to push Ca²⁺ out of the cell, along with a plasma membrane Ca²⁺-ATPase. Together these exchangers and pumps reset the ion balance during and after Phase 3, ready for the next beat.\n\nThis is also where digoxin acts. By blocking the Na⁺/K⁺-ATPase it raises intracellular Na⁺, which slows Ca²⁺ removal through NCX, so more Ca²⁺ is available for the next contraction.\n\nTakeaway: After each beat, the Na⁺/K⁺-ATPase, SERCA and the Na⁺/Ca²⁺ exchanger restore the ion gradients.",
"w": [
"Opening L-type channels lets Ca²⁺ in during the plateau. That adds to cytosolic Ca²⁺ rather than removing it.",
"Opening fast Na⁺ channels lets Na⁺ in during the upstroke. It worsens the Na⁺ load rather than correcting it.",
"Closing IK1 channels would reduce K⁺ movement at rest, not pump ions back against their gradients. Only active transport can restore gradients.",
"",
"Gap junctions connect neighboring cells' cytoplasm. They spread ions between cells but cannot restore gradients across the membrane."
],
"xp": {
"ask": "The stem says that after a beat the cell has gained Na⁺ and Ca²⁺, and asks what puts the gradients back. It is testing whether you know that only active transport, using energy, can move ions back up their gradients.",
"core": "Ion channels are passive: when they open, ions flow downhill, from high concentration to low. Each action potential uses channels, so it always lets ions run down their gradients: sodium in, calcium in, potassium out. Channels can never undo that.\n\nTo restore gradients the cell needs transporters that push ions uphill. The sodium–potassium ATPase spends ATP to move sodium out and potassium in. Calcium is cleared by SERCA, which pumps it into the sarcoplasmic reticulum, and by the sodium–calcium exchanger, which uses the energy of sodium flowing in to push calcium out.\n\nSo any answer that opens a channel adds to the problem. Only the pumps and exchangers fix it.",
"pick": [
"L-type channels are tempting because they are central to calcium handling in the heart. But opening a channel lets calcium flow in, down its gradient. The cell needs calcium removed, which takes a pump or exchanger.",
"Fast sodium channels are tempting because sodium is part of the problem the stem describes. But opening them lets more sodium in. Removing sodium needs the sodium–potassium ATPase.",
"Closing IK1 is tempting if you are looking for a potassium-related fix. Closing a channel only stops further flow; it cannot move ions back. Restoring a gradient always takes active transport.",
"",
"Gap junctions are tempting if you imagine ions spreading out to neighboring cells. But gap junctions only connect cell interiors, so they share the problem rather than solve it. Gradients across the membrane need pumps."
]
},
"fig": [
"figs/lib/ec-coupling-cardiac.svg"
]
},
{
"t": "Lecture 2 · Pacemaker Potential",
"s": "A new drug, ivabradine, selectively blocks HCN channels in the SA node. Which effect is most likely?",
"c": [
"Flatter Phase 4 and lower heart rate",
"Shorter Phase 0 and a higher heart rate",
"Loss of the nodal Phase 2 plateau",
"Weaker ventricular contraction only",
"Faster conduction through the AV node"
],
"a": 0,
"e": "Ivabradine blocks HCN channels, which carry the funny current (I_f). In SA node cells, I_f is the main driver of the early pacemaker potential: after each beat, as the membrane repolarizes to about −60 mV, HCN channels open and let Na⁺ in, so the voltage starts to drift upward toward threshold. That drift is Phase 4.\n\nThe heart rate depends on how steep that drift is. A steep Phase 4 reaches threshold (about −40 mV) quickly, so the SA node fires often. Blocking I_f removes much of the inward current, so Phase 4 rises more slowly, the cell takes longer to reach threshold, and each cycle is longer. The heart rate falls.\n\nBecause HCN channels are concentrated in the SA node, ivabradine slows the heart without weakening ventricular contraction or slowing AV conduction. That is why it is used in heart failure patients who need a lower heart rate but cannot tolerate β-blockers.\n\nTakeaway: Ivabradine blocks I_f, flattens Phase 4 and lowers the heart rate, with no effect on contractility.",
"w": [
"",
"Phase 0 in nodal cells is carried by L-type Ca²⁺ channels, not HCN channels. Blocking I_f also lowers, not raises, the heart rate.",
"Nodal cells do not have a Phase 2 plateau to lose; their action potential is only Phases 4, 0 and 3.",
"Ivabradine is selective for the SA node and does not weaken ventricular contraction. Its effect is on rate, not force.",
"HCN channels are not the main current in AV nodal conduction, which depends on L-type Ca²⁺. Ivabradine does not speed AV conduction."
],
"xp": {
"ask": "The stem names a channel, the HCN channel that carries the funny current, and asks what blocking it does. It is testing whether you know which phase of the SA node action potential that current drives and how that phase sets the heart rate.",
"core": "The SA node sets the heart rate by firing on its own. After each beat its voltage falls to about −60 mV and then immediately starts to creep back up. When it reaches about −40 mV it fires again. How fast it creeps up decides how often it fires.\n\nThe creep is Phase 4, and the funny current is what starts it. HCN channels open when the cell repolarizes and let sodium trickle in, pushing the voltage upward. Later, T-type calcium channels add to the push.\n\nBlock the funny current and the creep becomes slower. The cell still fires, but it takes longer to get there, so the heart rate drops. Because HCN channels matter mostly in the SA node, the ventricles are left alone: no change in force or AV conduction.",
"pick": [
"",
"This choice gets both direction and phase wrong. It is tempting if you know ivabradine changes the action potential and assume it must change the upstroke. But the nodal upstroke is calcium-carried, not HCN-carried, and taking away an inward current slows the heart rather than speeding it up.",
"Losing the plateau is tempting if you think of drugs as shortening action potentials. But nodal cells never had a plateau; their action potential has only three phases. There is nothing to lose.",
"Weaker ventricular contraction is tempting because many rate-lowering drugs, like β-blockers and verapamil, also weaken contraction. Ivabradine's selling point is that it does not: it acts only on the SA node's funny current.",
"Faster AV conduction is tempting only if you assume blocking a channel speeds something up somewhere. The AV node's conduction depends on L-type calcium channels, and ivabradine does not make it faster."
]
},
"fig": [
"figs/lib/pacemaker-ap.svg"
]
},
{
"t": "Lecture 2 · Pacemaker Potential",
"s": "A 58-year-old man with hypertension is given verapamil. His heart rate falls more than his ventricular contractility. Why?",
"c": [
"Ventricular Phase 0 depends on Ca²⁺",
"Verapamil blocks T-type channels",
"SA Phase 0 depends on L-type Ca²⁺",
"Verapamil blocks If",
"SA cells use fast Na⁺ channels"
],
"a": 2,
"e": "Verapamil blocks L-type Ca²⁺ channels, and those channels do different jobs in different parts of the heart. Which job each tissue gives them explains why verapamil slows the heart more than it weakens it.\n\nIn the SA node, the upstroke of the action potential (Phase 0) is carried by L-type Ca²⁺ channels, because nodal fast Na⁺ channels are inactivated at the cell's less negative voltage. Blocking those channels makes the upstroke slower and harder to trigger, so the SA node fires less often and the heart rate falls. The same is true of the AV node, so AV conduction slows too.\n\nIn ventricular myocytes, Phase 0 is carried by fast Na⁺ channels, which verapamil does not block. L-type channels there only supply the trigger Ca²⁺ for contraction, and only part of the contraction's Ca²⁺ depends on it. So contractility falls, but less dramatically than the rate.\n\nTakeaway: SA nodal Phase 0 depends on L-type Ca²⁺, so verapamil lowers the heart rate strongly.",
"w": [
"Ventricular Phase 0 is carried by fast Na⁺ channels, not Ca²⁺. That is why verapamil spares the ventricular upstroke.",
"Verapamil blocks L-type, not T-type, Ca²⁺ channels. Its effect on the SA node comes from the L-type upstroke.",
"",
"I_f is carried by HCN channels and blocked by ivabradine, not verapamil.",
"SA node cells do not use fast Na⁺ channels for their upstroke, which is exactly why verapamil affects them so strongly."
],
"xp": {
"ask": "The stem says verapamil lowered this man's heart rate more than it weakened his ventricles, and asks why. It is testing whether you know that L-type calcium channels carry the upstroke in nodal cells but not in ventricular muscle.",
"core": "Every cardiac cell needs an upstroke to fire, but different cells use different channels for it. Ventricular muscle uses fast sodium channels. Nodal cells rest at about −60 mV, where their fast sodium channels are out of action, so they use L-type calcium channels instead.\n\nVerapamil blocks L-type calcium channels. In the SA node that hits the upstroke itself, so the node fires less readily and the heart rate falls. In the ventricles the upstroke is untouched; verapamil only trims the calcium that triggers contraction, so force falls somewhat.\n\nThat difference in what each tissue uses the channel for is why the rate effect is bigger than the force effect.",
"pick": [
"This is tempting if you assume every cardiac cell uses calcium for its upstroke. In ventricular muscle the upstroke is sodium-carried, and that is exactly why verapamil has less effect on the ventricles than on the SA node.",
"T-type channels are tempting because they also carry calcium and help the SA node reach threshold. But verapamil is an L-type blocker; it does not block T-type channels. Its effect on rate comes from the L-type upstroke.",
"",
"The funny current is tempting because it is the famous pacemaker current, and verapamil lowers the heart rate. But the drug that blocks I_f is ivabradine. Verapamil acts on L-type calcium channels.",
"This choice gets the nodal upstroke backward. If SA cells used fast sodium channels, a calcium blocker would hardly affect them. They use L-type calcium, which is why verapamil slows them so much."
]
},
"fig": [
"figs/lib/pacemaker-ap.svg",
"figs/lib/fast-vs-slow-ap.svg"
]
},
{
"t": "Lecture 2 · Pacemaker Potential",
"s": "A 72-year-old woman has sick sinus syndrome with no SA node activity. Her ECG shows a narrow-complex rhythm at 45/min. Which tissue is setting her rate?",
"c": [
"Purkinje fibers",
"AV node",
"Atrial myocardium",
"Ventricular myocardium",
"Bundle branches"
],
"a": 1,
"e": "In a healthy heart the SA node fires fastest, about 60–80 times a minute, so it sets the rhythm for everyone. Other tissues can also fire on their own but more slowly, and normally the SA node resets them before they get the chance. If the SA node stops, the next fastest pacemaker takes over.\n\nThat next pacemaker is the AV node and the tissue around it, the AV junction, with an intrinsic rate of about 40–50/min. This patient's rhythm fits exactly: about 45/min. The complexes are narrow because an impulse starting at the AV junction still travels down the bundle of His and the Purkinje system normally, so the ventricles depolarize in the usual fast, coordinated way. There are no normal P waves before each QRS because the SA node is silent.\n\nIf the AV junction also failed, the Purkinje fibers would take over at 20–40/min, and because the impulse would then start in the ventricle and spread slowly through muscle, the QRS would be wide.\n\nTakeaway: Narrow-complex escape rhythm at 40–50/min = AV junction; wide complexes at 20–40/min = ventricular (Purkinje) escape.",
"w": [
"Purkinje fibers fire at 20–40/min, and an impulse starting there spreads slowly through muscle and gives wide QRS complexes. This rhythm is narrow and faster.",
"",
"Atrial working myocardium does not fire on its own. Only specialized pacemaker tissue has automaticity.",
"Ventricular working myocardium does not have automaticity, and a ventricular rhythm would produce wide QRS complexes.",
"The bundle branches can act as pacemakers at about 30–40/min, but their rhythm would usually be slower than 45/min and often wider. The AV junction is the usual first backup."
],
"xp": {
"ask": "The SA node has stopped, and the stem gives you the rate (45/min) and the shape of the QRS (narrow). The question asks which tissue has taken over. It is testing the pacemaker hierarchy and what QRS width tells you about where a rhythm starts.",
"core": "Several parts of the conduction system can fire on their own, each at its own natural rate, and they are ranked: SA node fastest (60–80), then the AV junction (40–50), then the His–bundle branch system (30–40), then Purkinje fibers (20–40). The fastest one always wins, because it fires first and resets everyone else.\n\nWhen the SA node fails, the AV junction is next in line. Two clues confirm it here. The rate, about 45/min, matches the AV junction's natural rate. The QRS is narrow, which means the ventricles are being activated through the normal His–Purkinje highway, so the impulse must have started at or above the bundle of His.\n\nA rhythm that starts lower, in the Purkinje fibers or ventricular muscle, is slower and has to spread through muscle, which makes the QRS wide.",
"pick": [
"Purkinje fibers are tempting because they are the famous backup when the heart's normal pathway fails. But they fire slower, 20–40/min, and a rhythm that starts in the ventricles gives a wide QRS. A narrow rhythm at 45 points higher, to the AV junction.",
"",
"Atrial myocardium is tempting because the SA node sits in the atrium, so the atrium seems like the natural replacement. But ordinary atrial muscle has no automaticity. Only specialized pacemaker tissue can take over.",
"Ventricular myocardium is tempting if you think the ventricles simply beat on their own when the top of the heart stops. Working ventricular muscle has no automaticity, and any rhythm starting in the ventricles would be wide.",
"The bundle branches are tempting because they can act as pacemakers and are near the AV junction. But they are lower in the hierarchy, with a slower rate, and the AV junction always gets the first chance because it fires faster."
]
},
"fig": [
"figs/lib/conduction-system.svg"
]
},
{
"t": "Lecture 2 · Pacemaker Potential",
"s": "A patient has complete heart block at the AV node. The atria beat at 72/min. At about what rate do the ventricles beat?",
"c": [
"30–40 /min",
"72 /min",
"40–50 /min",
"60–80 /min",
"0 /min"
],
"a": 0,
"e": "In complete heart block at the AV node, no atrial impulses get through to the ventricles. The two halves of the heart then run independently.\n\nThe atria are unaffected: the SA node keeps firing and they beat at 72/min. The ventricles receive nothing from above, so a pacemaker below the block must take over. Because the block is at the AV node itself, the AV junction cannot provide a reliable rhythm, and the ventricles are driven by the fourth-order pacemakers, the Purkinje fibers, at about 30–40/min (the lecture's figure; standard sources give 20–40/min). On the ECG, P waves march along at 72/min, wide QRS complexes march along at 30–40/min, and the two have no fixed relationship.\n\nThat slow ventricular rate is why patients with complete heart block are dizzy or faint, and why they need a pacemaker.\n\nTakeaway: Complete block at the AV node: atria follow the SA node; ventricles follow a Purkinje escape rhythm at about 30–40/min.",
"w": [
"",
"72/min is the atrial rate set by the SA node. In complete heart block none of those impulses reach the ventricles.",
"40–50/min is the AV node's own rate. With the block at the AV node, the escape rhythm comes from below it, at a slower rate.",
"60–80/min is the SA node's rate. The ventricles are cut off from it.",
"The ventricles do not stop; a lower pacemaker takes over. Otherwise the patient could not survive."
],
"xp": {
"ask": "The block is at the AV node, the atria are beating at 72/min, and the question asks what the ventricles do. It is testing whether you know that the atria and ventricles separate in complete block, and which pacemaker drives the ventricles.",
"core": "In complete heart block the electrical connection between atria and ventricles is cut. Each half follows its own pacemaker.\n\nThe atria still have the SA node, so they keep the normal rate, here 72/min. The ventricles need a pacemaker below the block. Since the AV node itself is the site of the block, the next working pacemakers are lower down, in the His–Purkinje system, and they fire slowly: about 30–40/min.\n\nSo the patient has two rhythms at once: P waves at 72 and QRS complexes at 30–40, unrelated to each other. The slow ventricular rate is what causes symptoms.",
"pick": [
"",
"72/min is tempting because it is the only number in the stem. But that is the atrial rate. In complete heart block, the atrial impulses never reach the ventricles, so the ventricles cannot follow it.",
"40–50/min is tempting because it is the backup rate you usually learn first, the AV junction. But here the AV node is the blocked structure, so the ventricles need a pacemaker below it, which fires more slowly.",
"60–80/min is tempting if you forget that the block cuts the ventricles off from the SA node. That is the SA node's rate, which only the atria still follow.",
"Zero is tempting if you think that cutting off the signal stops the ventricles. Lower pacemaker tissue in the ventricles takes over automatically. That backup is what keeps these patients alive until a pacemaker is placed."
]
},
"fig": [
"figs/lib/conduction-system.svg"
]
},
{
"t": "Lecture 2 · Pacemaker Potential",
"s": "In a recording from an SA nodal cell, the potential rises from −60 to −50 mV. Which permeability change dominates in this segment?",
"c": [
"↑ PCa through L-type channels",
"↑ PK through delayed rectifier",
"↑ PNa through funny channels",
"↑ PNa through fast channels",
"↓ PNa through funny channels"
],
"a": 2,
"e": "The stem describes the very start of the SA node's pacemaker potential: the voltage is rising from −60 mV, the most negative point after repolarization, toward −50 mV. The question is which permeability change pushes it up in that early stretch.\n\nAt −60 mV, HCN channels open. They are unusual because they are activated by hyperpolarization, the reverse of most channels, and they let Na⁺ into the cell. That inward Na⁺ current is the funny current (I_f), and it is the main driver of early Phase 4. At the same time, the K⁺ channels that repolarized the cell are closing, so less positive charge is leaving. More Na⁺ in and less K⁺ out together tilt the membrane upward.\n\nLater in Phase 4, around −55 to −50 mV, T-type Ca²⁺ channels add more inward current, and at threshold, about −40 mV, L-type Ca²⁺ channels open to produce the upstroke.\n\nTakeaway: Early Phase 4 in the SA node is driven by ↑ PNa through funny (HCN) channels with ↓ PK.",
"w": [
"L-type Ca²⁺ channels open at threshold, about −40 mV, to make the upstroke. They are not active at −60 to −50 mV.",
"The delayed-rectifier K⁺ current is what repolarized the cell in Phase 3. During early Phase 4 it is switching off, so PK falls rather than rises.",
"",
"Fast Na⁺ channels are inactivated at the SA node's resting voltage and do not contribute to its pacemaker potential.",
"PNa through funny channels rises in early Phase 4; it falls later, as T-type and then L-type Ca²⁺ take over."
],
"xp": {
"ask": "The stem pins down a precise window, the SA node voltage rising from −60 to −50 mV, and asks which permeability change dominates there. It is testing the order in which pacemaker currents switch on during Phase 4.",
"core": "The SA node's pacemaker potential is a relay of three inward currents, each taking over as the voltage climbs.\n\nIt starts at about −60 mV, right after repolarization. That negative voltage opens HCN channels, which let sodium in: the funny current. At the same time the potassium channels that brought the voltage down are closing, so less positive charge leaves. Those two changes start the climb.\n\nAround −55 to −50 mV, T-type calcium channels open and add their current. At about −40 mV the cell reaches threshold, L-type calcium channels open, and the upstroke fires. So in the window from −60 to −50, sodium through funny channels is in charge.",
"pick": [
"L-type calcium is tempting because it is the current most closely tied to the SA node. But L-type channels open at threshold, around −40 mV, to fire the upstroke. Between −60 and −50 the cell has not reached them yet.",
"Rising potassium permeability is tempting if you think of the delayed rectifier as active after repolarization. It is actually switching off during early Phase 4. Less potassium leaving is part of what lets the voltage drift upward.",
"",
"Fast sodium channels are tempting because the right answer also involves sodium. But fast sodium channels are inactivated at the SA node's voltages and play no role in its pacemaker potential. The sodium current here flows through funny channels.",
"This choice reverses the direction. Sodium permeability through funny channels rises early in Phase 4, then falls as the calcium currents take over. At −60 to −50 mV it is at its most important."
]
},
"fig": [
"figs/lib/pacemaker-ap.svg"
]
},
{
"t": "Lecture 2 · Pacemaker Potential",
"s": "A student compares a ventricular AP with an SA node AP. Which feature is found only in the SA node AP?",
"c": [
"A plateau lasting 150–300 ms",
"Spontaneous Phase 4 depolarization",
"A stable resting membrane potential",
"Five phases including the RMP",
"A steep Na⁺-driven upstroke"
],
"a": 1,
"e": "A ventricular myocyte and an SA node cell both fire action potentials, but they look very different, and the most important difference is what happens between beats.\n\nA ventricular myocyte sits at a stable resting potential of about −90 mV, held there by IK1, and does nothing until a neighboring cell excites it. An SA node cell has no stable rest. As soon as it repolarizes to about −60 mV, its voltage begins to rise on its own, carried by the funny current and T-type Ca²⁺ channels, until it reaches threshold and fires. That spontaneous Phase 4 depolarization is automaticity, and it is why the SA node can set the heart rate.\n\nThe other choices describe the ventricular action potential: a long plateau, a stable resting potential, five phases including a resting potential, and a steep Na⁺-driven upstroke. The SA node action potential has only three phases (4, 0 and 3), a gentle Ca²⁺ upstroke and no plateau.\n\nTakeaway: Spontaneous Phase 4 depolarization (automaticity) is found in SA node cells, not ventricular myocytes.",
"w": [
"A 150–300 ms plateau is a ventricular feature; SA node cells have no plateau.",
"",
"A stable resting potential belongs to ventricular myocytes. SA node cells have no true rest because their Phase 4 drifts upward.",
"Five phases including a resting potential describes the ventricular action potential. The SA node has only three (4, 0 and 3).",
"A steep Na⁺-driven upstroke is ventricular. The SA node upstroke is slow and carried by L-type Ca²⁺."
],
"xp": {
"ask": "The question asks which feature belongs only to the SA node action potential. Every wrong answer is a ventricular feature, so it is testing whether you can tell the two action potential types apart.",
"core": "The two action potentials differ at almost every point. Ventricular muscle rests quietly at −90 mV, fires a sharp sodium upstroke, holds a long plateau and repolarizes: five phases in all. It never fires unless something stimulates it.\n\nThe SA node does almost the opposite. It never really rests. After each beat its voltage settles at about −60 mV and then immediately starts climbing, pushed by the funny current and T-type calcium channels. When it reaches threshold it fires a gentle calcium upstroke and repolarizes, three phases in all, with no plateau.\n\nThat self-starting climb in Phase 4 is automaticity, and it is the one feature on the list that only the SA node has.",
"pick": [
"The plateau is tempting because it is the most memorable feature of cardiac action potentials. But it belongs to ventricular muscle. The SA node action potential has no plateau at all.",
"",
"A stable resting potential is tempting if you think every cell must have a resting state. The SA node is the exception: its voltage never stays put, which is what lets it pace the heart.",
"Five phases is tempting because it is the number usually taught for the cardiac action potential. That count describes ventricular cells. The SA node skips Phases 1 and 2.",
"A steep sodium upstroke is tempting because it is how most excitable cells fire. SA node cells cannot use fast sodium channels at their voltage, so their upstroke is a slower calcium event."
]
},
"fig": [
"figs/lib/fast-vs-slow-ap.svg"
]
},
{
"t": "Lecture 2 · Pacemaker Potential",
"s": "Why does a Purkinje cell, which can fire on its own, normally not set the heart rate?",
"c": [
"Purkinje cells lack HCN channels",
"Purkinje cells cannot conduct",
"The AV node blocks all impulses",
"SA node fires it before its own threshold",
"Purkinje cells are fourth-order only by location"
],
"a": 3,
"e": "Purkinje fibers have automaticity: left alone, they would fire on their own at about 20–40/min. Yet in a healthy heart they never set the rate. The reason is timing.\n\nThe SA node fires at 60–80/min, much faster than any other pacemaker. Each SA node impulse spreads through the conduction system and depolarizes the Purkinje fibers long before their own slow Phase 4 drift could bring them to threshold. Every time that happens, their pacemaker cycle is reset and has to start again. So they are always beaten to it. This is called overdrive suppression: the fastest pacemaker keeps the slower ones from ever reaching threshold on their own.\n\nOverdrive suppression also explains the pause after a fast rhythm stops suddenly. The suppressed pacemakers take a few seconds to recover and start firing, which is why escape rhythms appear only after a delay.\n\nTakeaway: Overdrive suppression: the SA node fires first and resets slower pacemakers before they reach threshold.",
"w": [
"Purkinje fibers do have HCN channels and a slow Phase 4 drift; that is why they can serve as escape pacemakers.",
"Purkinje fibers are the fastest-conducting tissue in the heart, so they certainly can conduct.",
"The AV node delays impulses but does not block them in a healthy heart. SA node impulses reach the Purkinje fibers every beat.",
"",
"Purkinje fibers rank fourth because of their slow intrinsic rate, not because of where they sit in the heart."
],
"xp": {
"ask": "The stem points out that Purkinje cells can fire on their own and asks why they still never set the heart rate. It is testing the idea of overdrive suppression, how the fastest pacemaker silences the slower ones.",
"core": "Several parts of the heart can pace it, but only one gets to at a time. Each pacemaker slowly charges up during Phase 4 and fires when it reaches threshold. The SA node charges fastest, so it fires first.\n\nWhen the SA node fires, the impulse travels through the whole heart, including the Purkinje fibers, and depolarizes them. That resets their slow charging back to the beginning. They start climbing again, but the next SA node beat arrives and resets them again before they get anywhere near threshold.\n\nSo the Purkinje fibers' ability to fire on their own is real but never used, unless the impulses from above stop arriving, for example in complete heart block. Then they take over as an escape rhythm.",
"pick": [
"Missing HCN channels is tempting because it would neatly explain why Purkinje cells do not pace. But they do have HCN channels and a slow Phase 4 drift; the stem even says they can fire on their own. The issue is that the SA node always fires first.",
"This choice contradicts what Purkinje fibers are famous for. They are the fastest-conducting tissue in the heart. Conduction is not their problem; their slow intrinsic rate is.",
"This is tempting because the AV node does slow impulses down. But it delays them; it does not block them in a healthy heart. Every SA node beat reaches the Purkinje fibers, which is exactly what keeps resetting them.",
"",
"This choice gets the ranking backward. Purkinje fibers are fourth-order pacemakers because their natural rate is the slowest, not because of their location. Rate is what decides which pacemaker wins."
]
},
"fig": [
"figs/lib/conduction-system.svg"
]
},
{
"t": "Lecture 2 · Pacemaker Potential",
"s": "A drug blocks the delayed-rectifier K⁺ current in SA nodal cells. Which change is expected?",
"c": [
"Faster Phase 0 upstroke",
"Steeper Phase 4 slope",
"A new Phase 2 plateau",
"A fall in the threshold to −65 mV",
"Slower Phase 3 repolarization"
],
"a": 4,
"e": "After the slow Ca²⁺ upstroke, an SA node cell has to come back down to about −60 mV before it can start its next pacemaker potential. That return is Phase 3. It happens because the L-type Ca²⁺ channels inactivate while delayed-rectifier K⁺ channels (I_K) let K⁺ flow out of the cell, carrying positive charge out and pulling the voltage down.\n\nBlock the delayed rectifier and much less K⁺ leaves, so the cell repolarizes more slowly. Phase 3 is drawn out and the action potential lasts longer. Because the next pacemaker potential cannot start until repolarization is finished, each cycle also takes longer, so the rate tends to fall.\n\nThe drug does nothing to the other phases. Phase 0 still depends on L-type Ca²⁺, Phase 4 still depends on the funny current and T-type Ca²⁺, the threshold stays near −40 mV, and nodal cells still have no plateau.\n\nTakeaway: In the SA node, the delayed-rectifier K⁺ current drives Phase 3; blocking it slows repolarization.",
"w": [
"The nodal upstroke is carried by L-type Ca²⁺ channels. A K⁺ channel blocker does not make it faster.",
"Phase 4 is driven by the funny current and T-type Ca²⁺. Blocking the delayed rectifier does not steepen it, and slower repolarization tends to delay the next cycle.",
"Nodal cells have no plateau, and blocking a K⁺ channel does not create one; it only slows the descent.",
"The SA node threshold is about −40 mV, set by when L-type channels open. A K⁺ blocker does not move it to −65 mV.",
""
],
"xp": {
"ask": "The question blocks one current, the delayed-rectifier potassium current, in SA node cells and asks what changes. You need to know which phase of the nodal action potential that current is responsible for.",
"core": "The SA node action potential has only three phases, and each has its own current. Phase 4, the slow climb, is pushed by the funny current and T-type calcium channels. Phase 0, the upstroke, is carried by L-type calcium channels. Phase 3, the fall back down, is carried by potassium leaving the cell through delayed-rectifier channels.\n\nSo the delayed rectifier's job is to bring the cell back down. Block it and the fall becomes slow and drawn out. The other phases depend on other channels and stay the same.\n\nThis is the same channel family that class III antiarrhythmics block in the ventricles, where slower repolarization shows up as a longer QT interval.",
"pick": [
"A faster upstroke is tempting if you think blocking potassium leaves more positive charge inside and so speeds everything up. But the nodal upstroke is driven by calcium channels opening at threshold, and the delayed rectifier does not affect it. Its job is the descent, not the rise.",
"A steeper Phase 4 is tempting because less potassium leaving could seem to help the cell climb faster. But Phase 4 depends on the funny current and T-type calcium, and the delayed rectifier is mainly active during repolarization. If anything, slower repolarization delays the next climb.",
"A new plateau is tempting if you picture repolarization being blocked so the voltage stays up. Slowing the descent is not the same as creating the balanced calcium–potassium plateau of ventricular cells. The nodal action potential simply becomes longer.",
"A threshold of −65 mV is tempting if you think potassium block makes the cell easier to fire. Threshold is set by when L-type calcium channels open, around −40 mV, and this drug does not change that. −65 mV is even below the SA node's starting voltage.",
""
]
},
"fig": [
"figs/lib/pacemaker-ap.svg"
]
},
{
"t": "Lecture 3 · Effects of Cardiac Nerves",
"s": "A 24-year-old woman faints after seeing blood. Just before she loses consciousness her heart rate falls from 80 to 40/min. Which cellular change in her SA node cells best explains the sudden drop in rate?",
"c": [
"Gs activates adenylyl cyclase, raising cAMP",
"Gi βγ opens K⁺ channels, hyperpolarizing them",
"PKA phosphorylates L-type Ca²⁺ channels",
"β1 receptors are internalized after binding NE",
"Fast Na⁺ channels inactivate during phase 4"
],
"a": 1,
"e": "Fainting at the sight of blood is vasovagal syncope: a sudden surge of vagal (parasympathetic) activity slows the heart and dilates blood vessels, blood pressure drops and the brain is briefly underperfused. The question asks what the vagus does inside SA node cells to drop the rate so abruptly, from 80 to 40/min.\n\nThe vagus releases acetylcholine onto M2 receptors, which are coupled to Gi. When Gi is activated it splits into two parts that act in parallel. The βγ subunit binds K⁺ channels (I_K-ACh) directly and opens them, so K⁺ leaves the cell and the membrane hyperpolarizes; the pacemaker potential now starts from a more negative voltage. The αi subunit inhibits adenylyl cyclase, lowering cAMP and reducing the funny current and Ca²⁺ currents, so Phase 4 rises more slowly. Both effects delay threshold.\n\nThe βγ arm explains how sudden the slowing is: it opens the channels directly, with no second messenger to build up, so the effect appears within a beat. That is why vagal slowing is faster in onset than sympathetic speeding.\n\nTakeaway: Vagal tone acts through M2 → Gi; βγ opens K⁺ channels and hyperpolarizes the SA node within a beat.",
"w": [
"Gs activating adenylyl cyclase and raising cAMP is the sympathetic pathway, which speeds the heart up.",
"",
"PKA phosphorylating L-type Ca²⁺ channels is a sympathetic, cAMP-driven effect that increases rate and force.",
"β1 receptor internalization is a slow desensitization process and would not drop the rate suddenly to 40/min.",
"Fast Na⁺ channels are already inactivated in SA node cells and play no role in Phase 4."
],
"xp": {
"ask": "The stem describes a sudden vagal surge, fainting at the sight of blood, and asks which change inside the SA node explains the abrupt fall in heart rate. It is testing the parasympathetic signaling pathway and why it acts so fast.",
"core": "The vagus nerve slows the heart through acetylcholine acting on M2 receptors. M2 receptors are coupled to a G protein called Gi, and when Gi is activated it splits into two pieces that do two different jobs.\n\nOne piece, αi, switches off adenylyl cyclase, so cAMP falls. Less cAMP means less funny current and less calcium current, so the pacemaker potential climbs more slowly.\n\nThe other piece, βγ, goes straight to potassium channels in the membrane and opens them. Potassium leaves, the cell becomes more negative, and the next climb starts from further down. Because this arm needs no second messenger, it works almost instantly, which is why vagal slowing can drop the heart rate within a single beat.",
"pick": [
"This is the sympathetic pathway, and it is tempting because it is the best-known G protein cascade in the heart. But Gs and rising cAMP speed the heart up. The stem describes sudden slowing, which comes from Gi.",
"",
"PKA phosphorylating calcium channels is tempting because it is a key step in how the SA node rate is controlled. But it happens when cAMP rises, which is the sympathetic side. Vagal stimulation lowers cAMP and opens potassium channels.",
"Receptor internalization is tempting if you think the heart is losing its sympathetic drive. But internalization takes minutes to hours and only blunts sympathetic effects. It cannot halve the heart rate within seconds.",
"Fast sodium channel inactivation is tempting because inactivation stops cells firing. But SA node cells do not use fast sodium channels at all; their channels are already inactivated at nodal voltages. The vagal effect works on potassium channels and cAMP."
]
},
"fig": [
"figs/lib/sa-node-autonomic.svg",
"figs/lib/autonomic-signaling.svg"
]
},
{
"t": "Lecture 3 · Effects of Cardiac Nerves",
"s": "A 60-year-old man with stable angina and a resting heart rate of 92/min has asthma and cannot take β-blockers. His physician wants to lower his heart rate without reducing contractility or slowing AV conduction. Which drug is most appropriate?",
"c": [
"Verapamil",
"Metoprolol",
"Adenosine",
"Ivabradine",
"Digoxin"
],
"a": 3,
"e": "This man needs a lower heart rate to ease his angina, but there are three restrictions: no β-blocker (because of asthma), no loss of contractility and no slowing of AV conduction. The question is which drug lowers rate alone.\n\nIvabradine blocks the funny current (I_f) carried by HCN channels in the SA node. That flattens the Phase 4 pacemaker potential, so the SA node takes longer to reach threshold and fires less often. HCN channels matter mainly in the SA node, so ivabradine leaves ventricular contractility and AV conduction alone, and because it has nothing to do with β2 receptors it cannot cause bronchospasm.\n\nThe alternatives all fail one restriction. Verapamil and other non-dihydropyridine Ca²⁺ blockers slow the heart but also weaken contraction and slow AV conduction. Metoprolol is a β-blocker. Adenosine works for seconds and causes transient AV block. Digoxin increases contractility and slows the AV node.\n\nTakeaway: Ivabradine lowers heart rate only, by blocking I_f in the SA node.",
"w": [
"Verapamil slows the heart but also reduces contractility and slows AV conduction, both of which the physician wants to avoid.",
"Metoprolol is a β-blocker, which he cannot take because of asthma. It also reduces contractility.",
"Adenosine acts for only seconds and causes transient AV block, so it cannot be used to lower a resting heart rate.",
"",
"Digoxin increases contractility and slows AV conduction through vagal effects, so it does not meet the requirement of changing rate alone."
],
"xp": {
"ask": "The stem sets several conditions at once: lower the heart rate, but no β-blocker, no drop in contractility and no slowing of AV conduction. The question is which drug passes every condition, so the skill being tested is knowing each drug's full set of cardiac effects.",
"core": "Most drugs that slow the heart do more than one thing. β-blockers lower rate and force. Verapamil and diltiazem lower rate, force and AV conduction. Digoxin raises force and slows AV conduction.\n\nIvabradine is the exception. It blocks only the funny current, and the funny current is a major player only in the SA node's pacemaker potential. With less funny current, the SA node's climb to threshold is slower and it fires less often. The ventricles and the AV node do not rely on that current, so their function is unchanged.\n\nThat precision is why ivabradine is used in heart failure and angina when a lower heart rate is wanted without touching contractility, especially in patients who cannot take β-blockers.",
"pick": [
"Verapamil is tempting because it is the usual alternative for rate control when β-blockers are not an option. But it blocks L-type calcium channels everywhere in the heart, so it also weakens contraction and slows AV conduction, which breaks two of the stem's conditions.",
"Metoprolol is tempting because β-blockers are first-line for angina and rate control. But the stem says he has asthma and cannot take β-blockers, and metoprolol also reduces contractility.",
"Adenosine is tempting because it powerfully slows the AV node. But it acts for only a few seconds and its effect is AV block, not a lower sinus rate, so it is useless for chronic rate control.",
"",
"Digoxin is tempting because it is an old heart drug that slows the heart rate in atrial fibrillation. But it works by raising vagal tone at the AV node, slowing conduction, and it increases contractility. It does not selectively lower the sinus rate."
]
},
"fig": [
"figs/lib/pacemaker-ap.svg"
]
},
{
"t": "Lecture 3 · Effects of Cardiac Nerves",
"s": "A researcher adds a drug to isolated ventricular myocytes that prevents PKA from phosphorylating phospholamban. Norepinephrine is then applied. Compared with untreated cells, which response is most impaired?",
"c": [
"Heart rate",
"Speed of relaxation",
"AV nodal conduction velocity",
"The phase 0 upstroke",
"Resting membrane potential"
],
"a": 1,
"e": "When norepinephrine binds β1 receptors on ventricular myocytes, cAMP rises and PKA phosphorylates several targets. Two matter most. PKA phosphorylates L-type Ca²⁺ channels, so more trigger Ca²⁺ enters and contraction is stronger. It also phosphorylates phospholamban.\n\nPhospholamban normally sits on SERCA, the pump that moves Ca²⁺ back into the sarcoplasmic reticulum, and slows it down. When PKA phosphorylates phospholamban, phospholamban lets go, SERCA speeds up, and Ca²⁺ is cleared from the cytosol faster. Faster Ca²⁺ removal means faster relaxation (a positive lusitropic effect), and the SR refills more quickly, leaving more Ca²⁺ ready for the next beat.\n\nIf phospholamban cannot be phosphorylated, the cells lose that speeding of relaxation. They may still contract somewhat more strongly, because the L-type channel arm still works, but relaxation stays slow. That matters most during exercise, when the heart rate is high and diastole is short.\n\nTakeaway: PKA phosphorylation of phospholamban releases SERCA and speeds relaxation; block it and lusitropy is lost.",
"w": [
"Heart rate depends on the SA node, and these are isolated ventricular myocytes. Phospholamban is not the rate-setting step.",
"",
"AV nodal conduction is a nodal property involving L-type Ca²⁺ channels in nodal cells, not phospholamban in ventricular myocytes.",
"The Phase 0 upstroke depends on fast Na⁺ channels, which neither PKA nor phospholamban controls.",
"The resting potential is set by IK1 and is not changed by phospholamban."
],
"xp": {
"ask": "The stem blocks one specific step in the sympathetic pathway, PKA phosphorylating phospholamban, and asks which of norepinephrine's effects is most impaired. It is testing whether you know what phospholamban does.",
"core": "Every heartbeat has two halves: contraction, when calcium floods the cytosol, and relaxation, when the calcium is cleared away. Most of the clearing is done by SERCA, a pump that moves calcium back into the sarcoplasmic reticulum.\n\nPhospholamban is SERCA's brake. In its normal state it slows the pump. When sympathetic stimulation raises cAMP, PKA phosphorylates phospholamban, the brake comes off, and SERCA pumps faster. Calcium is cleared quickly, so the muscle relaxes quickly, and the SR is refilled for a strong next beat.\n\nThat faster relaxation is called lusitropy, and it matters at high heart rates because diastole is short. If phospholamban cannot be phosphorylated, the brake stays on and relaxation stays slow, even though other sympathetic effects still happen.",
"pick": [
"Heart rate is tempting because it is the most obvious sympathetic effect. But heart rate is set by the SA node, and these are isolated ventricular myocytes. Phospholamban controls calcium handling in muscle cells, not pacemaking.",
"",
"AV conduction is tempting because it is one of the three classic sympathetic effects. But it happens in nodal cells through L-type calcium channels. Phospholamban sits on the SR of ventricular muscle and affects relaxation.",
"The upstroke is tempting if you think every sympathetic effect must change the action potential. Phase 0 in ventricular cells is carried by fast sodium channels, which have nothing to do with phospholamban.",
"The resting potential is tempting only if you link phospholamban to ion gradients across the membrane. It works inside the cell, on the SR's calcium pump, and does not set the resting potential."
]
},
"fig": [
"figs/lib/ec-coupling-cardiac.svg",
"figs/lib/autonomic-signaling.svg"
]
},
{
"t": "Lecture 3 · Effects of Cardiac Nerves",
"s": "A 30-year-old man has paroxysmal supraventricular tachycardia at 190/min. After an IV bolus of a drug, his ECG shows several seconds of high-grade AV block before sinus rhythm returns. The drug acts through which mechanism?",
"c": [
"A1 receptors increasing K⁺ efflux",
"Block of L-type Ca²⁺ channels for several hours",
"Block of β1 receptors on nodal cells",
"Selective block of If in the SA node",
"Block of fast Na⁺ channels in the His bundle"
],
"a": 0,
"e": "Paroxysmal supraventricular tachycardia at 190/min is usually a re-entrant circuit that runs through the AV node. The drug in the stem produced a few seconds of high-grade AV block, broke the circuit and let sinus rhythm return. A drug given as an IV bolus with an effect lasting seconds is adenosine.\n\nAdenosine binds A1 receptors on SA and AV nodal cells. Those receptors work like the M2 muscarinic receptor: they couple to Gi, whose βγ subunit opens the same K⁺ channels that acetylcholine opens. K⁺ flows out, the nodal cells hyperpolarize, and the AV node briefly stops conducting. Any re-entrant loop that depends on the AV node is interrupted.\n\nAdenosine is broken down within seconds by red cells and endothelium, which is why its effect is so short and why it must be given as a fast bolus close to the heart. Caffeine and theophylline block adenosine receptors and blunt its effect.\n\nTakeaway: Adenosine acts on A1 receptors, opens K⁺ channels like ACh and causes seconds of AV block.",
"w": [
"",
"Blocking L-type Ca²⁺ channels describes verapamil or diltiazem, which act for hours, not the seconds-long effect in the stem.",
"β1 blockers such as metoprolol slow the AV node over hours and do not cause a few seconds of high-grade block.",
"Blocking I_f with ivabradine slows the SA node and has no meaningful effect on the AV node.",
"Fast Na⁺ channel block by class I drugs slows conduction in His–Purkinje and muscle tissue, not a brief AV nodal block."
],
"xp": {
"ask": "The stem gives three clues: a supraventricular tachycardia, a drug given as an IV bolus, and a brief burst of AV block lasting a few seconds. Together they identify the drug, and the question asks how it works.",
"core": "Most supraventricular tachycardias loop through the AV node, so briefly blocking the AV node can stop them. Adenosine is the drug used to do that.\n\nAdenosine acts on A1 receptors on the SA and AV nodes. These receptors behave like the vagus nerve's M2 receptors: they open potassium channels in the membrane. Potassium leaves the cell, the nodal cells become more negative, and for a few seconds the AV node cannot conduct. The loop breaks, and the normal sinus rhythm takes over again.\n\nThe effect is short because adenosine is cleared from the blood within seconds. That is also why patients feel a brief, intense discomfort and why caffeine, which blocks adenosine receptors, can reduce its effect.",
"pick": [
"",
"Calcium channel block is tempting because verapamil and diltiazem also slow the AV node and are used for SVT. But they work for hours, not seconds, and the stem's “several seconds” of block is the signature of adenosine.",
"β1 block is tempting because β-blockers slow AV conduction and are used for rate control. But they do not create a few seconds of high-grade block and then wear off; their effect builds and lasts for hours.",
"I_f block is tempting if you associate any nodal slowing with the funny current. Ivabradine lowers the sinus rate but does not block the AV node, so it cannot terminate a re-entrant SVT.",
"Sodium channel block is tempting because class I drugs are antiarrhythmics too. But the AV node depends on calcium, not fast sodium channels, and class I drugs act on His–Purkinje and muscle tissue over a longer time."
]
},
"fig": [
"figs/lib/autonomic-signaling.svg"
]
},
{
"t": "Lecture 3 · Effects of Cardiac Nerves",
"s": "Which tissue shows a sympathetic effect but little or no direct parasympathetic effect, and why?",
"c": [
"Ventricles; vagal fibers reach atria and nodes",
"The SA node, because it lacks M2 receptors",
"The AV node, because it lacks β1 receptors",
"Atrial muscle, because it lacks Gi proteins",
"Purkinje fibers, because they lack adenylyl cyclase"
],
"a": 0,
"e": "Sympathetic and parasympathetic nerves do not reach the same parts of the heart. Sympathetic fibers supply the SA node, AV node, atria and the ventricular muscle. Parasympathetic (vagal) fibers supply the SA node, AV node and atria, but very few reach the ventricular muscle.\n\nThat innervation pattern decides where each system has an effect. Sympathetic stimulation raises the heart rate (SA node), speeds AV conduction (AV node) and increases the force of both atrial and ventricular contraction. Vagal stimulation slows the rate and AV conduction and slightly weakens the atria, but it has little or no direct effect on ventricular contractility, because its fibers are not there.\n\nSo the ventricles are the tissue with a strong sympathetic effect and little parasympathetic effect, and the reason is anatomical, not a missing receptor or G protein.\n\nTakeaway: Vagal fibers supply the atria and nodes, not ventricular muscle, so ventricular force has a sympathetic but little parasympathetic effect.",
"w": [
"",
"The SA node has plenty of M2 receptors; vagal stimulation slows it powerfully.",
"The AV node has β1 receptors, which is how sympathetic stimulation speeds AV conduction.",
"Atrial muscle has Gi proteins and responds to vagal stimulation with weaker contraction and a shorter action potential.",
"Purkinje fibers have adenylyl cyclase and respond to sympathetic stimulation. That is not why ventricular force lacks a vagal effect."
],
"xp": {
"ask": "The question asks which part of the heart responds to sympathetic nerves but hardly at all to parasympathetic nerves, and why. It is testing the pattern of autonomic innervation in the heart.",
"core": "The two autonomic systems reach different parts of the heart. Sympathetic fibers spread everywhere: the nodes, the atria and the ventricles. Parasympathetic fibers from the vagus concentrate on the SA node, the AV node and the atria, and very few reach the ventricular muscle.\n\nThat is why sympathetic activity can raise the rate, speed AV conduction and strengthen the ventricles, while vagal activity mainly slows the rate and AV conduction. The ventricles' force does not drop much with vagal stimulation, not because their cells lack receptors in principle, but because the nerve fibers are not there to release acetylcholine onto them.\n\nThe other choices invent a missing receptor or enzyme in tissues that clearly respond to both systems.",
"pick": [
"",
"The SA node is tempting because it is the most famous site of autonomic control. But it is strongly affected by both systems, and vagal stimulation can slow it dramatically through its M2 receptors.",
"The AV node is tempting because it is a key autonomic target. But it has β1 receptors and speeds up with sympathetic stimulation, and it slows with vagal stimulation. It responds to both.",
"Atrial muscle is tempting because its parasympathetic effect is smaller than its sympathetic one. But it does respond to the vagus, through Gi, with weaker contraction. The tissue with almost no vagal effect is ventricular muscle.",
"Purkinje fibers are tempting because they are part of the ventricles. But they respond to sympathetic stimulation through cAMP, and the reason ventricular force lacks a vagal effect is the absence of vagal fibers, not a missing enzyme."
]
},
"fig": [
"figs/lib/autonomic-signaling.svg"
]
},
{
"t": "Lecture 3 · Effects of Cardiac Nerves",
"s": "A patient's SA node recording shows the pacemaker potential starting at a more negative voltage, rising more slowly, and reaching the usual threshold later. Which combination of current changes produced this?",
"c": [
"↑ If, ↑ ICa-T and ↓ IK-ACh",
"↑ INa and ↑ ICa-L",
"↓ If, ↓ ICa-T and ↑ IK-ACh",
"↓ IK and ↑ ICa-L",
"↑ If only, with no change in K⁺ current"
],
"a": 2,
"e": "The recording shows three changes in the SA node's pacemaker potential. It starts at a more negative voltage, it rises more slowly, and it reaches the usual threshold later. Together those slow the heart rate, so this is a negative chronotropic effect, the pattern of parasympathetic (vagal) stimulation.\n\nEach change has its own current. Starting more negative means the cell is hyperpolarized, which happens when K⁺ channels opened by acetylcholine (I_K-ACh) let more K⁺ out. Rising more slowly means less inward current during Phase 4: lower cAMP reduces the funny current (I_f) and the T-type Ca²⁺ current (I_Ca-T). The threshold itself stays the same, around −40 mV, but because the cell starts lower and climbs more slowly, it gets there later.\n\nSo the combination is ↓ I_f, ↓ I_Ca-T and ↑ I_K-ACh, exactly what acetylcholine on M2 receptors produces through Gi.\n\nTakeaway: Vagal effect on the SA node: ↓ I_f and ↓ I_Ca-T flatten Phase 4, ↑ I_K-ACh hyperpolarizes; rate falls.",
"w": [
"↑ I_f, ↑ I_Ca-T and ↓ I_K-ACh is the sympathetic pattern, which steepens Phase 4 and speeds the heart.",
"SA node cells do not use fast Na⁺ current, and more L-type Ca²⁺ current would affect the upstroke, not slow Phase 4.",
"",
"Less delayed-rectifier K⁺ current would slow repolarization, not lower the starting voltage, and more L-type Ca²⁺ current does not slow Phase 4.",
"More I_f would steepen Phase 4 and speed the heart, the opposite of what the recording shows."
],
"xp": {
"ask": "The stem describes how the SA node's pacemaker potential has changed: lower start, slower climb, later firing. The question asks which set of current changes produces that shape. It is testing the ionic basis of vagal slowing.",
"core": "The SA node's rate depends on two things you can see on its pacemaker potential: where the climb starts, and how steep it is. Threshold stays at about −40 mV.\n\nThe vagus changes both. It opens potassium channels (I_K-ACh), so the cell starts its climb from a more negative voltage: further to go. It also lowers cAMP, which reduces the funny current and the T-type calcium current, so the climb is shallower: slower progress. Starting lower and climbing more slowly means threshold is reached later, so the node fires less often.\n\nSympathetic stimulation does the reverse: more funny and calcium current, a steeper climb and a faster rate.",
"pick": [
"This is the sympathetic pattern, and it is tempting because all three currents are the right ones to think about. But every arrow points the wrong way: more funny and T-type current with less potassium current would steepen the climb and speed the heart.",
"More sodium and L-type calcium current is tempting if you think any change in pacemaking must involve the upstroke. But SA node cells do not use fast sodium current, and L-type calcium affects Phase 0, not the slow climb.",
"",
"This is tempting because it mixes a potassium change and a calcium change, like the right answer. But less delayed-rectifier current slows repolarization rather than lowering the starting point, and more L-type current does not flatten Phase 4.",
"More funny current alone is tempting because the funny current is the famous pacemaker current. But more of it would make the climb steeper and the heart faster, the opposite of what the recording shows."
]
},
"fig": [
"figs/lib/autonomic-signaling.svg",
"figs/lib/sa-node-autonomic.svg"
]
},
{
"t": "Lecture 3 · Effects of Cardiac Nerves",
"s": "During exercise, a man's heart rate rises from 70 to 150/min and his stroke volume increases. Which single intracellular signal accounts for the increases in both rate and contractility?",
"c": [
"Falling cAMP from αi",
"Opening of IK-ACh channels",
"Rising cGMP from guanylyl cyclase",
"IP₃-mediated Ca²⁺ release via Gq",
"Rising cAMP activating PKA"
],
"a": 4,
"e": "During exercise both the heart rate and the stroke volume go up. The question asks for one signal inside the cells that explains both.\n\nThe sympathetic nerves release norepinephrine, and adrenal epinephrine joins it. Both bind β1 receptors, which are coupled to Gs. Gs activates adenylyl cyclase, cAMP rises, and cAMP activates protein kinase A (PKA). PKA then phosphorylates different targets in different cells. In the SA node it increases the funny current and Ca²⁺ currents, so Phase 4 becomes steeper and the rate rises. In ventricular muscle it phosphorylates L-type Ca²⁺ channels, so more trigger Ca²⁺ enters, and phospholamban, so SERCA refills the SR faster. Both make contraction stronger, and the faster Ca²⁺ reuptake also speeds relaxation.\n\nSo one signal, rising cAMP activating PKA, drives the faster rate, the stronger beat and the quicker relaxation.\n\nTakeaway: β1 → Gs → ↑ cAMP → PKA raises both heart rate and contractility.",
"w": [
"Falling cAMP from αi is the vagal (Gi) pathway, which slows the heart.",
"Opening I_K-ACh channels hyperpolarizes nodal cells and slows the rate; it is a parasympathetic effect.",
"cGMP from guanylyl cyclase mediates nitric oxide and natriuretic peptide effects, not the sympathetic increase in rate and force.",
"Gq and IP₃ mediate α1 effects in vascular smooth muscle; the cardiac rate and force response runs through β1 and Gs.",
""
],
"xp": {
"ask": "The stem describes exercise raising both heart rate and stroke volume and asks for the single intracellular signal behind both. It is testing whether you can follow the sympathetic pathway from the receptor to its effects in different cells.",
"core": "During exercise the sympathetic nervous system takes over. Norepinephrine and epinephrine bind β1 receptors, which turn on a G protein called Gs. Gs switches on adenylyl cyclase, which makes cAMP. cAMP activates protein kinase A.\n\nPKA is the common messenger, but it does different jobs in different cells. In the SA node, it boosts the funny current and calcium currents, so the pacemaker potential climbs faster and the heart rate rises. In ventricular muscle, it opens more L-type calcium channels and releases phospholamban's brake on SERCA, so each beat is stronger and relaxation is quicker.\n\nThat is why one pathway can explain the faster rate, the bigger stroke volume and the shorter relaxation time you see during exercise.",
"pick": [
"Falling cAMP is tempting because it is part of a famous cardiac pathway. But it is the vagal pathway through Gi, and it slows the heart. Exercise raises cAMP.",
"Potassium channel opening is tempting because it is a fast, direct effect on nodal cells. But it is the vagal βγ effect and it slows the heart. It cannot explain a faster rate and stronger beat.",
"cGMP is tempting because it is the other well-known cyclic nucleotide. In the cardiovascular system it mainly mediates vasodilation by nitric oxide and natriuretic peptides. The heart's response to exercise runs on cAMP.",
"Gq and IP₃ are tempting because they are another way catecholamines raise intracellular calcium. That pathway belongs to α1 receptors in blood vessels. In the heart, rate and force are driven by β1 and cAMP.",
""
]
},
"fig": [
"figs/lib/autonomic-signaling.svg"
]
},
{
"t": "Lecture 4 · The Cardiac Cycle",
"s": "A 66-year-old man has an echocardiogram after a myocardial infarction. Left ventricular end-diastolic volume is 160 mL and end-systolic volume is 104 mL. Which value best indicates his ejection fraction?",
"c": [
"35%",
"56%",
"65%",
"54%",
"25%"
],
"a": 0,
"e": "Ejection fraction is the share of the blood in the full ventricle that is pumped out with each beat. To get it, first find the stroke volume, the amount ejected: stroke volume = end-diastolic volume − end-systolic volume = 160 − 104 = 56 mL. Then divide by how full the ventricle was: EF = 56 ÷ 160 = 0.35, or 35%.\n\nA normal ejection fraction is about 55–70%, so 35% is clearly reduced. That means the ventricle is contracting weakly, as expected after a myocardial infarction that has damaged muscle. Notice what the large end-diastolic volume is doing: the ventricle has dilated, so even with weak contraction it still pushes out 56 mL. Stroke volume alone looks nearly normal; ejection fraction reveals the problem, which is why EF is the preferred bedside index of contractility.\n\nTakeaway: EF = (EDV − ESV) ÷ EDV; here 56 ÷ 160 = 35%, a reduced ejection fraction.",
"w": [
"",
"56 is the stroke volume in mL. Reading it as a percentage skips the final step of dividing by the end-diastolic volume.",
"65% is the ratio of ESV to EDV (104 ÷ 160), the fraction left behind, not the fraction ejected.",
"54% would need a stroke volume of about 86 mL from an EDV of 160 mL; it does not follow from these numbers.",
"25% would need a stroke volume of 40 mL; the stroke volume here is 56 mL."
],
"xp": {
"ask": "The stem gives two volumes from an echocardiogram and asks for the ejection fraction. It is a short calculation, and the traps are using the wrong number at each step.",
"core": "Think of the ventricle as a cup. At the end of filling it holds the end-diastolic volume. After it squeezes, the end-systolic volume is what is left. The difference is the stroke volume, the amount pumped out.\n\nEjection fraction asks: of everything in the cup, what share got pumped out? So divide the stroke volume by the end-diastolic volume. Here: 160 − 104 = 56 mL pumped out, and 56 ÷ 160 = 35%.\n\nNormal is about 55–70%. A dilated, damaged ventricle after a heart attack often keeps its stroke volume near normal by holding more blood, which is why EF, not stroke volume, is the number doctors use to judge how well the ventricle contracts.",
"pick": [
"",
"56% is the stroke volume read as a percentage. It is an easy slip because 56 is the first number you calculate. The last step is to divide that 56 mL by the 160 mL the ventricle held.",
"65% comes from dividing the end-systolic volume by the end-diastolic volume. That gives the fraction left behind, not the fraction pumped out. Ejection fraction uses the stroke volume on top.",
"54% is close to the stroke volume and to a normal ejection fraction, so it can feel safe. But it does not come from these numbers. Calculate: 56 ÷ 160 is 35%.",
"25% would mean only 40 mL was ejected. It usually comes from a subtraction error. Recheck: 160 − 104 = 56, and 56 ÷ 160 = 35%."
]
},
"fig": [
"figs/lib/wiggers-diagram.svg"
]
},
{
"t": "Lecture 4 · The Cardiac Cycle",
"s": "During a cardiac catheterization, the pressure recorded in the left ventricle is falling rapidly and is 30 mm Hg, while aortic pressure is 95 mm Hg and left atrial pressure is 9 mm Hg. Which heart sound was most recently heard?",
"c": [
"S2",
"S1",
"S3",
"S4",
"An opening snap"
],
"a": 0,
"e": "Use the three pressures to work out which valves are open. Left ventricular pressure (30 mm Hg) is below aortic pressure (95 mm Hg), so the aortic valve must be closed. It is still above left atrial pressure (9 mm Hg), so the mitral valve must also be closed. Both valves closed while ventricular pressure is falling rapidly is isovolumetric relaxation, phase E of the cardiac cycle.\n\nIsovolumetric relaxation begins the moment the aortic and pulmonic valves snap shut, at the end of ejection. Valve closure produces the second heart sound, S2, which also lines up with the dicrotic notch on the aortic pressure curve. So S2 is the most recent heart sound.\n\nThe phase ends when ventricular pressure drops below atrial pressure and the mitral valve opens; rapid filling follows, and an S3 (if present) would come after that.\n\nTakeaway: LV pressure below aortic but above atrial, and falling = isovolumetric relaxation, which begins with S2.",
"w": [
"",
"S1 is closure of the mitral and tricuspid valves at the start of systole. That happened before ejection, earlier than S2.",
"S3 occurs during rapid filling, after the mitral valve opens. Here the mitral valve is still closed.",
"S4 occurs with atrial contraction in late diastole, just before S1. The ventricle here is relaxing after systole.",
"An opening snap comes when a stenotic mitral valve opens, at the end of isovolumetric relaxation. The mitral valve has not opened yet."
],
"xp": {
"ask": "The stem gives three pressures and says left ventricular pressure is falling fast. The question asks which heart sound came most recently. To answer, you first need to place the moment in the cardiac cycle, then know what sound starts that phase.",
"core": "Valves open and close because of pressure differences. The aortic valve is open only when the ventricle's pressure is higher than the aorta's. The mitral valve is open only when the atrium's pressure is higher than the ventricle's.\n\nHere the ventricle (30) is below the aorta (95), so the aortic valve is shut, and above the atrium (9), so the mitral valve is shut too. With both valves closed and the pressure dropping, the ventricle is relaxing without any change in volume: isovolumetric relaxation.\n\nThat phase starts with the aortic valve closing, and valve closure makes a sound: S2. It ends when the ventricle's pressure falls below the atrium's and the mitral valve opens. So the last sound heard was S2.",
"pick": [
"",
"S1 is tempting because it is the first sound people think of. But S1 is the mitral and tricuspid valves closing at the start of contraction. The stem describes the ventricle relaxing after contraction, which comes after S2.",
"S3 is tempting because the ventricle is relaxing and S3 is a diastolic sound. But S3 happens during rapid filling, after the mitral valve opens. With LV pressure still above LA pressure, filling has not started.",
"S4 is tempting because it is also a diastolic sound. But S4 comes with atrial contraction at the very end of diastole, just before S1. The stem's moment is at the start of diastole.",
"An opening snap is tempting because it happens near this point in the cycle. But it marks a stenotic mitral valve opening, which happens when LV pressure falls below LA pressure. Here LV pressure is still above it, so the valve has not opened."
]
},
"fig": [
"figs/lib/wiggers-diagram.svg"
]
},
{
"t": "Lecture 4 · The Cardiac Cycle",
"s": "A healthy volunteer's heart rate rises from 60/min to 150/min during exercise. Which phase of the cardiac cycle is shortened the most?",
"c": [
"Isovolumetric contraction",
"Rapid ventricular ejection",
"Reduced filling",
"Isovolumetric relaxation",
"Atrial systole"
],
"a": 2,
"e": "At 60/min each cardiac cycle lasts 1 s; at 150/min it lasts only 0.4 s. Most of that lost time comes out of diastole, because systole, the time needed to contract and eject, can only shorten a little. So the question becomes which part of diastole is cut most.\n\nDiastole has three parts after the valves open: rapid filling, reduced filling (also called diastasis) and atrial systole. Rapid filling happens right after the mitral valve opens, when the pressure difference between atrium and ventricle is largest, and it delivers most of the filling. Reduced filling is the long, slow stretch that follows, when the ventricle is nearly full and blood trickles in. At a slow heart rate it is the longest phase of the whole cycle.\n\nWhen the rate rises, reduced filling is what disappears first. Because it adds very little volume, end-diastolic volume is largely preserved at moderate rates. Only at very high rates, when rapid filling and atrial systole are also squeezed, does filling start to suffer.\n\nTakeaway: As heart rate rises, diastole shortens more than systole, and reduced filling (diastasis) is cut the most.",
"w": [
"Isovolumetric contraction is a short phase of systole and changes little with heart rate.",
"Rapid ejection is part of systole and is relatively fixed; systole shortens much less than diastole.",
"",
"Isovolumetric relaxation is short and changes little with heart rate.",
"Atrial systole is preserved at higher rates and becomes relatively more important for filling."
],
"xp": {
"ask": "The question asks which phase of the cardiac cycle loses the most time when the heart rate rises sharply. It is testing two ideas: diastole shortens more than systole, and within diastole the longest, least productive phase goes first.",
"core": "Every beat needs a certain minimum time to contract and eject, so systole cannot shrink much. When the heart beats faster, the extra beats have to fit by taking time out of diastole.\n\nDiastole is not uniform. Right after the mitral valve opens, blood rushes in quickly, because the atrium is full and the ventricle is relaxed: that is rapid filling, and it does most of the work. Then comes a long quiet period when the ventricle is nearly full and blood barely trickles in: reduced filling, or diastasis. Atrial contraction then tops the ventricle up.\n\nAt a resting rate, reduced filling is the longest phase of the entire cycle. When the rate rises, it is the first to be cut. Since it adds so little blood, the ventricle still fills reasonably well until the rate gets very high.",
"pick": [
"Isovolumetric contraction is tempting if you think all phases shorten equally. It is a brief part of systole, and systole changes little with rate. The phase that loses the most time is the long one in diastole.",
"Rapid ejection is tempting because it is short and you might expect it to be squeezed. But the heart needs that time to eject its stroke volume, so systolic phases are relatively fixed.",
"",
"Isovolumetric relaxation is tempting because it is in diastole. But it is a brief phase set by how fast the ventricle relaxes, and it changes little. The long reduced-filling phase is what disappears.",
"Atrial systole is tempting because the atrial kick is often said to matter at high rates. That is exactly why it is preserved: as passive filling time shrinks, the atrial kick becomes more important, not shorter."
]
},
"fig": [
"figs/lib/wiggers-diagram.svg"
]
},
{
"t": "Lecture 4 · The Cardiac Cycle",
"s": "A 70-year-old woman has a pressure tracing from the aortic root. A small notch interrupts the downstroke of the curve. Which event coincides with this notch?",
"c": [
"Opening of the aortic valve",
"Closure of the aortic valve",
"Peak of rapid ejection",
"Closure of the mitral valve",
"Opening of the mitral valve"
],
"a": 1,
"e": "The aortic pressure curve rises during ejection and then falls as blood runs off into the arteries. Near the end of ejection a small notch interrupts that fall: the dicrotic notch.\n\nAt the end of systole, ventricular pressure drops below aortic pressure. For an instant blood starts to move backward toward the ventricle, the aortic valve cusps catch it and snap shut, and the backward movement stops abruptly. That brief backward flow and sudden stop make the small dip in aortic pressure. The pressure then rises slightly as blood rebounds off the closed valve (the dicrotic wave) before falling smoothly through diastole.\n\nSo the notch marks aortic valve closure, the end of ventricular systole, and it lines up in time with the second heart sound (S2).\n\nTakeaway: The dicrotic notch on the aortic pressure curve marks aortic valve closure and coincides with S2.",
"w": [
"Aortic valve opening happens at the start of ejection, at the foot of the aortic upstroke, not on the downstroke.",
"",
"Peak rapid ejection is at the top of the aortic pressure curve, not a notch on its downstroke.",
"Mitral valve closure happens at the start of systole, before the aortic valve opens, and produces S1.",
"Mitral valve opening happens at the end of isovolumetric relaxation, after the notch, and does not appear on the aortic curve."
],
"xp": {
"ask": "The stem describes a small notch on the falling part of the aortic pressure curve and asks what event happens at the same moment. It is testing your knowledge of the dicrotic notch.",
"core": "During ejection the aortic valve is open and the aorta's pressure follows the ventricle's. At the end of ejection the ventricle starts to relax and its pressure falls below the aorta's.\n\nAt that instant blood in the aorta begins to slip back toward the ventricle. The aortic valve's cusps fill and slam shut. That tiny backflow, stopped suddenly, makes a small dip in aortic pressure: the dicrotic notch. Blood then bounces off the closed valve, giving a small rebound.\n\nSo the notch is the aortic valve closing. It marks the end of systole and happens at the same moment as the second heart sound.",
"pick": [
"Aortic valve opening is tempting because it is the other big aortic valve event. But opening happens at the start of ejection, where the aortic curve begins to rise. The notch is on the downstroke, at the end.",
"",
"Peak rapid ejection is tempting because it is a landmark on the same curve. But it is the top of the curve, not a dip on the way down.",
"Mitral valve closure is tempting because it is a valve event that also makes a heart sound. But it happens at the start of systole and makes S1. The notch comes at the end of systole and lines up with S2.",
"Mitral valve opening is tempting because it happens soon after the notch, at the end of isovolumetric relaxation. But the mitral valve is on the left atrial side; it does not appear on the aortic pressure curve."
]
},
"fig": [
"figs/lib/wiggers-diagram.svg"
]
},
{
"t": "Lecture 4 · The Cardiac Cycle",
"s": "A 52-year-old man is examined while his jugular venous pulse and ECG are recorded together. Which jugular wave immediately follows the P wave?",
"c": [
"The c wave, from tricuspid bulging",
"The v wave, from atrial filling",
"The x descent, from atrial relaxation",
"The a wave, from atrial contraction",
"The y descent, from tricuspid opening"
],
"a": 3,
"e": "The jugular venous pulse is a window on right atrial pressure. There are no valves between the right atrium and the jugular veins, so pressure changes in the atrium travel straight up into the neck.\n\nThe P wave on the ECG is atrial depolarization. It is followed within a fraction of a second by atrial contraction, which raises right atrial pressure. That pressure pulse travels up the jugular vein and appears as the a wave. So the a wave is the jugular wave that immediately follows the P wave.\n\nThe other waves come later. After the QRS, the ventricles contract and the tricuspid valve bulges back into the atrium, making the c wave. The x descent follows as the atrium relaxes and is pulled down during ejection. The v wave builds in late systole as venous blood fills the atrium against the closed tricuspid valve, and the y descent follows when the tricuspid valve opens and the atrium empties.\n\nTakeaway: P wave → atrial contraction → jugular a wave.",
"w": [
"The c wave comes from the tricuspid valve bulging into the atrium during ventricular contraction, after the QRS, not after the P wave.",
"The v wave builds as the atrium fills during late ventricular systole, well after the P wave.",
"The x descent is the fall in atrial pressure after the a and c waves, during ventricular ejection.",
"",
"The y descent happens when the tricuspid valve opens and the atrium empties into the ventricle, in early diastole."
],
"xp": {
"ask": "The stem lines up the jugular venous pulse with the ECG and asks which jugular wave comes right after the P wave. It is testing the order of the jugular waves and the event behind each.",
"core": "The jugular vein connects to the right atrium with no valve in between, so what happens in the atrium shows up in the neck.\n\nFollow one cycle. The P wave is the atria depolarizing, and a moment later the atria contract. That squeeze raises atrial pressure and sends a pulse up the vein: the a wave. Then the ventricles contract (after the QRS), and the closed tricuspid valve bulges up into the atrium: the c wave. As the ventricle ejects, the atrium relaxes and its pressure falls: the x descent. Blood keeps returning from the body and fills the atrium against the closed valve: the v wave. Finally the tricuspid valve opens and the atrium empties: the y descent.\n\nSo the wave tied to the P wave is the a wave.",
"pick": [
"The c wave is tempting because it comes early in the cycle and is the next wave after the a wave. But it is caused by ventricular contraction, which follows the QRS, not the P wave.",
"The v wave is tempting if you link “filling” with the start of the cycle. But the v wave builds late in systole, as the atrium fills against a closed tricuspid valve.",
"The x descent is tempting because atrial relaxation follows atrial contraction. But the descent comes after the a and c waves, during ejection. The wave right after the P wave is the rise of the a wave itself.",
"",
"The y descent is tempting if you think of atrial emptying as happening with atrial activity. It happens when the tricuspid valve opens in early diastole, which is far from the P wave."
]
},
"fig": [
"figs/lib/wiggers-diagram.svg"
]
},
{
"t": "Lecture 4 · The Cardiac Cycle",
"s": "A 34-year-old woman receives 1 L of IV saline. Her end-diastolic volume rises from 120 mL to 150 mL, while her end-systolic volume stays at 50 mL. Which change is most likely?",
"c": [
"Stroke volume decreases",
"Stroke volume increases",
"Contractility decreases",
"Ejection fraction decreases",
"Stroke volume is unchanged"
],
"a": 1,
"e": "A litre of saline increases the volume of blood returning to the heart, so the ventricle fills more: end-diastolic volume rises from 120 to 150 mL. That is an increase in preload. End-systolic volume stays at 50 mL, meaning the ventricle still empties down to the same point.\n\nStroke volume is end-diastolic minus end-systolic volume. Before: 120 − 50 = 70 mL. After: 150 − 50 = 100 mL. So stroke volume increases. This is the Frank–Starling mechanism: a more stretched ventricle contracts more forcefully and ejects the extra blood it received. Ejection fraction rises slightly too (70 ÷ 120 = 58% to 100 ÷ 150 = 67%), because all the extra filling is pumped out.\n\nContractility has not changed. The heart is working on the same force–length relationship; it is simply starting from a fuller ventricle. A true change in contractility would show up as a change in end-systolic volume at the same filling.\n\nTakeaway: More preload with the same ESV raises stroke volume (Frank–Starling); contractility is unchanged.",
"w": [
"Stroke volume rises from 70 to 100 mL, so it does not decrease.",
"",
"End-systolic volume is unchanged, so there is no sign of reduced contractility. The ventricle empties as well as before.",
"Ejection fraction rises a little, from about 58% to 67%, because all the extra filling is ejected.",
"Stroke volume changes from 70 to 100 mL, so it is not unchanged."
],
"xp": {
"ask": "The stem gives end-diastolic and end-systolic volumes before and after a fluid bolus and asks what changes. You need to calculate stroke volume and recognize which determinant of stroke volume moved.",
"core": "Three things set stroke volume: how full the ventricle is before it contracts (preload), how hard it has to push (afterload), and how strongly it squeezes at a given fullness (contractility).\n\nSaline adds volume, so more blood returns and the ventricle fills more. That is a preload change. A fuller ventricle stretches its fibers, and stretched fibers contract more strongly: the Frank–Starling law. The ventricle ejects the extra blood and empties to the same end-systolic volume as before.\n\nSo stroke volume goes from 70 to 100 mL. Contractility has not changed; you would know it had if the ventricle emptied further, to a lower end-systolic volume, from the same starting volume.",
"pick": [
"A falling stroke volume is tempting if you think extra fluid overstretches the heart. In a healthy heart, more filling increases stroke volume. Calculate it: 70 mL before, 100 mL after.",
"",
"Reduced contractility is tempting if you think the ventricle must be working harder to cope. But contractility shows up in how far the ventricle empties, and end-systolic volume did not change. The ventricle simply started fuller.",
"A lower ejection fraction is tempting if you think a bigger denominator must shrink the fraction. But the extra filling is all ejected, so the fraction actually rises a little, from 58% to 67%.",
"Unchanged stroke volume is tempting if you focus only on the unchanged end-systolic volume. Stroke volume depends on both volumes, and end-diastolic volume rose by 30 mL."
]
},
"fig": [
"figs/lib/wiggers-diagram.svg"
]
},
{
"t": "Lecture 4 · The Cardiac Cycle",
"s": "A 25-year-old man's left ventricular pressure is rising steeply while ventricular volume remains constant. Which pair of valve states is present?",
"c": [
"Mitral open and aortic closed",
"Mitral closed and aortic open",
"Mitral open and aortic open",
"Mitral closed and pulmonic open",
"Mitral closed and aortic closed"
],
"a": 4,
"e": "Left ventricular pressure rising steeply while volume stays constant means the ventricle is contracting but no blood is leaving or entering. For that to happen, every valve into and out of the left ventricle must be closed. This is isovolumetric contraction, phase B of the cardiac cycle.\n\nThe phase starts when the ventricle begins to contract and its pressure rises above left atrial pressure, closing the mitral valve (that closure makes S1). Pressure then climbs rapidly, but the aortic valve stays shut because ventricular pressure is still lower than aortic pressure, about 80 mm Hg at the end of diastole. Only when ventricular pressure passes aortic pressure does the aortic valve open and ejection begin.\n\nSo during this phase the mitral valve is closed and the aortic valve is closed.\n\nTakeaway: Rising pressure at constant volume = isovolumetric contraction, with both the mitral and aortic valves closed.",
"w": [
"With the mitral valve open, blood would still be entering the ventricle and volume would change; that describes filling, not isovolumetric contraction.",
"With the aortic valve open, blood would be leaving the ventricle and volume would fall; that is ejection.",
"Both valves open at once never happens normally and would mean blood flowing straight through.",
"The pulmonic valve belongs to the right ventricle. The question is about the left ventricle's valves, and the aortic valve is still closed in this phase.",
""
],
"xp": {
"ask": "The stem describes left ventricular pressure rising steeply with no change in volume and asks which valves are open or closed. It is testing whether you can read a phase of the cardiac cycle from pressure and volume.",
"core": "Volume in the ventricle can only change if blood can get in or out. Blood enters through the mitral valve and leaves through the aortic valve. If the volume is not changing, both must be shut.\n\nThat happens twice per beat. Right after the ventricle starts to contract, its pressure exceeds the atrium's, so the mitral valve closes, but it has not yet exceeded the aorta's, so the aortic valve stays closed. The ventricle squeezes a fixed volume of blood and its pressure climbs fast: isovolumetric contraction. The same thing happens in reverse after ejection, when pressure falls with both valves closed: isovolumetric relaxation.\n\nHere pressure is rising, so this is isovolumetric contraction, with both valves closed.",
"pick": [
"This combination describes filling: blood flowing in through an open mitral valve while the aortic valve is shut. But then volume would be rising. The stem says volume is constant, so the mitral valve must be closed too.",
"This describes ejection: the mitral valve shut and the aortic valve open. But then blood would be leaving and volume would fall. Volume is constant, so the aortic valve has not opened yet.",
"Both valves open is tempting only if you think pressure rising means the heart is pumping. Both valves are never open together in a normal heart; that would let blood flow straight through.",
"This is tempting because the pulmonic valve does open during ventricular ejection. But it is the right ventricle's outflow valve, and the question is about the left ventricle. Its outflow valve, the aortic valve, is still closed in this phase.",
""
]
},
"fig": [
"figs/lib/wiggers-diagram.svg"
]
},
{
"t": "Lecture 5 · Cardiac Output & Pressure-Volume Loops",
"s": "A 61-year-old man with dilated cardiomyopathy is started on a dobutamine infusion. Heart rate, end-diastolic volume and mean arterial pressure stay about the same. Compared with before the infusion, which change in his left ventricular pressure-volume loop is most likely?",
"c": [
"Larger EDV and larger stroke volume",
"Smaller ESV and larger stroke volume",
"Larger ESV and smaller stroke volume",
"Same width, shifted to the right",
"Lower peak systolic pressure"
],
"a": 1,
"e": "Dobutamine is a β1 agonist, so it makes the ventricle contract more forcefully: a positive inotropic effect. The stem holds everything else still. Heart rate, end-diastolic volume and mean arterial pressure are unchanged, which means preload and afterload are the same. Only contractility has changed.\n\nOn a pressure–volume loop, each determinant moves a different part of the loop. Preload sets the bottom-right corner (end-diastolic volume). Afterload sets the pressure the ventricle must reach before the aortic valve opens. Contractility sets how far the ventricle can squeeze against that pressure, which is the top-left corner, the end-systolic point.\n\nA stronger ventricle squeezing against the same pressure ejects further, so it stops at a smaller end-systolic volume. The right side of the loop stays put while the left side moves left, so the loop gets wider. Stroke volume and ejection fraction rise, which is exactly what is wanted in a failing, dilated heart.\n\nTakeaway: More contractility at the same preload and afterload = smaller ESV, wider loop, larger stroke volume.",
"w": [
"A larger EDV is a preload change, as with a fluid bolus. The stem says EDV stayed the same.",
"",
"A larger ESV with a smaller stroke volume is what reduced contractility or higher afterload would do, the opposite of dobutamine.",
"Shifting the loop right at the same width means more preload with no change in contractility; dobutamine changes the width.",
"Peak systolic pressure is tied to afterload, and the stem says mean arterial pressure was unchanged."
],
"xp": {
"ask": "The stem gives a drug and then pins down heart rate, end-diastolic volume and arterial pressure. The question asks how the pressure–volume loop changes. The real skill is recognizing which determinant of stroke volume the drug changes when the other two are held constant.",
"core": "A pressure–volume loop is a picture of one heartbeat: the ventricle fills along the bottom, squeezes with both valves closed up the right side, ejects along the top and relaxes down the left side. Its width is the stroke volume.\n\nThree things shape it. Preload is how full the ventricle is at the end of filling: the bottom-right corner. Afterload is the pressure the ventricle has to beat to open the aortic valve and keep ejecting: how high the loop goes. Contractility is how hard the muscle can squeeze at a given filling: how far left the ventricle can get before it stops, the end-systolic point.\n\nDobutamine stimulates β1 receptors and raises contractility. With filling and arterial pressure unchanged, the ventricle simply squeezes further, so it ends with less blood left behind. The loop widens toward the left, and stroke volume rises.",
"pick": [
"This choice describes what a fluid bolus does. It is tempting because a larger stroke volume is correct. But the larger stroke volume here comes from squeezing further, not filling more, and the stem says end-diastolic volume did not change.",
"",
"This is the reverse of the right answer and is what a failing ventricle or a jump in afterload looks like. It can be picked if dobutamine is mistaken for a negative inotrope. Dobutamine strengthens contraction, so the ventricle empties further.",
"A loop shifted to the right is tempting if you think any improvement moves the loop. A rightward shift with the same width is a preload effect. Contractility changes the width by moving the left side.",
"A lower peak pressure is tempting if you think a stronger heart works more easily. Peak systolic pressure tracks the arterial pressure the ventricle ejects into, and the stem holds mean arterial pressure steady."
]
},
"fig": [
"figs/lib/pv-loop-shifts.svg"
]
},
{
"t": "Lecture 5 · Cardiac Output & Pressure-Volume Loops",
"s": "A 70-kg man consumes 300 mL of O₂ per minute. Arterial O₂ content is 20 mL/dL and mixed venous O₂ content from the pulmonary artery is 15 mL/dL. What is his cardiac output?",
"c": [
"1.5 L/min",
"15 L/min",
"8.6 L/min",
"6 L/min",
"4 L/min"
],
"a": 3,
"e": "The Fick principle says that the oxygen the body consumes each minute must equal the oxygen the blood picks up in the lungs each minute. Every litre of blood that passes through the lungs gains a fixed amount of oxygen: the difference between arterial and mixed venous O₂ content. So if you know how much oxygen the body uses and how much each litre picks up, you can work out how many litres must flow per minute.\n\nThe A–V difference here is 20 − 15 = 5 mL O₂ per dL, which is 50 mL O₂ per litre (there are 10 dL in a litre). The body uses 300 mL O₂ per minute. Cardiac output = 300 ÷ 50 = 6 L/min.\n\nTwo details matter. Mixed venous blood must be sampled from the pulmonary artery, where blood from every part of the body has mixed. And the units must match: converting mL/dL to mL/L is the step most often missed.\n\nTakeaway: CO = O₂ consumption ÷ (arterial − mixed venous O₂ content); 300 ÷ 50 = 6 L/min.",
"w": [
"1.5 L/min comes from dividing the A–V difference by the O₂ consumption or mixing up units.",
"15 L/min comes from forgetting the dL-to-L conversion only partly; the correct difference is 50 mL/L, giving 6 L/min.",
"8.6 L/min does not come from these numbers; it may come from dividing by the arterial content in the wrong units.",
"",
"4 L/min would need an A–V difference of 75 mL/L; the difference here is 50 mL/L."
],
"xp": {
"ask": "The stem gives oxygen consumption and the oxygen contents of arterial and mixed venous blood, and asks for cardiac output. It is testing the Fick principle and, just as much, careful unit conversion.",
"core": "Imagine standing at the lungs and watching blood go by. Each litre arrives with a certain amount of oxygen and leaves with more. The extra amount it picks up is the arterial minus the mixed venous oxygen content.\n\nOver a minute, the total oxygen picked up must equal the oxygen the body uses, otherwise oxygen would be piling up or running out. So: oxygen used per minute = litres per minute × oxygen picked up per litre. Rearranged: litres per minute (the cardiac output) = oxygen used ÷ oxygen picked up per litre.\n\nHere each decilitre picks up 5 mL, so each litre picks up 50 mL. The body uses 300 mL per minute, so 300 ÷ 50 = 6 litres must flow each minute.",
"pick": [
"1.5 L/min usually comes from dividing the wrong way round or mixing decilitres with litres. Check units: oxygen use in mL/min divided by mL/L gives L/min.",
"15 L/min is a classic unit slip: dividing 300 by 20 (the arterial content alone) or using the A–V difference per decilitre incorrectly. The difference is 5 mL/dL, which is 50 mL/L, and 300 ÷ 50 = 6.",
"8.6 L/min does not follow from any correct use of the numbers. It often comes from dividing by the wrong content. The Fick principle always uses the difference between arterial and venous content.",
"",
"4 L/min feels like a normal resting output, so it can be picked on instinct. But the numbers give 6 L/min. Trust the calculation over a remembered normal value."
]
},
"fig": [
"figs/lib/fick-principle.svg"
]
},
{
"t": "Lecture 5 · Cardiac Output & Pressure-Volume Loops",
"s": "A 22-year-old man is stabbed and quickly loses about 1 L of blood. Before any reflexes act, how does his left ventricular pressure-volume loop change?",
"c": [
"Smaller EDV and smaller SV",
"Larger EDV and larger stroke volume",
"Higher peak systolic pressure",
"Smaller ESV at the same EDV",
"Wider loop with larger ESV"
],
"a": 0,
"e": "Losing a litre of blood quickly lowers the volume of blood returning to the heart. With less venous return, the ventricle fills less during diastole, so end-diastolic volume falls. That is a fall in preload.\n\nThe question asks what happens before any reflexes act, so contractility and arterial pressure have not yet had time to change. With less filling, the muscle fibers are less stretched at the start of the beat, and by the Frank–Starling law a less stretched ventricle contracts less forcefully and ejects less. Stroke volume falls.\n\nOn the pressure–volume loop, the bottom-right corner (end-diastolic volume) moves to the left while the end-systolic point stays about the same, so the loop becomes narrower. Over the next seconds, the baroreceptor reflex will raise heart rate, contractility and venous tone to fight back.\n\nTakeaway: Hemorrhage lowers preload: smaller EDV, smaller stroke volume, narrower loop.",
"w": [
"",
"A larger EDV would need more venous return, as with a fluid bolus; blood loss does the opposite.",
"Peak systolic pressure would not rise before reflexes act; with less volume it tends to fall.",
"A smaller ESV at the same EDV is a contractility increase, which needs sympathetic activity; the stem says no reflexes have acted yet.",
"A wider loop means a larger stroke volume, the opposite of what happens with less filling."
],
"xp": {
"ask": "The stem describes acute blood loss and asks how the pressure–volume loop looks before any reflexes kick in. It is testing whether you can identify a pure preload change and predict its effect on stroke volume.",
"core": "Blood returning to the heart is what fills it. Lose a litre of blood and less comes back, so the ventricle starts each beat less full. That starting fullness is preload.\n\nThe heart responds to how full it is: a fuller, more stretched ventricle beats more strongly, and a less full one beats more weakly. That is the Frank–Starling law, and it works beat by beat without any nerves. So with less filling, the ventricle ejects less.\n\nOn the loop, the filling corner moves left (less volume), the ventricle empties to about the same end point, and the loop gets narrower. The reflexes that come later, a faster heart rate and stronger contraction from sympathetic activity, are deliberately excluded by the stem.",
"pick": [
"",
"A larger EDV is tempting if you mix up the direction of the change. Blood loss means less comes back to the heart, so the ventricle fills less, not more.",
"A higher peak pressure is tempting if you think of the body's response to bleeding, which raises resistance and heart rate. But the stem says before reflexes act. On its own, a less full ventricle generates less, not more, pressure.",
"A smaller ESV is tempting because the sympathetic reflex will soon make the heart squeeze harder. That is a contractility effect, and it comes after the moment the stem asks about.",
"A wider loop is tempting if you remember that loops change width with stroke volume but get the direction wrong. Less filling means a smaller stroke volume and a narrower loop."
]
},
"fig": [
"figs/lib/pv-loop-shifts.svg"
]
},
{
"t": "Lecture 5 · Cardiac Output & Pressure-Volume Loops",
"s": "In an experiment, a healthy subject receives phenylephrine, which raises aortic pressure. Reflex changes in heart rate and contractility are blocked. Compared with baseline, which change in the next few beats is expected?",
"c": [
"Smaller ESV and larger stroke volume",
"Smaller EDV with the same ESV",
"Ejection fraction rises",
"Isovolumetric contraction gets shorter",
"Larger ESV and smaller stroke volume"
],
"a": 4,
"e": "Phenylephrine is an α1 agonist. It constricts arterioles, raising total peripheral resistance and aortic pressure. For the left ventricle, a higher aortic pressure is a higher afterload: it has to generate more pressure to open the aortic valve and keep ejecting against more resistance.\n\nThe stem blocks reflex changes in heart rate and contractility, so the ventricle squeezes with the same strength from the same starting volume. Against higher pressure, it spends longer in isovolumetric contraction building enough pressure to open the valve, and it cannot shorten as far before ejection stops. Ejection ends at a larger end-systolic volume.\n\nWith end-diastolic volume unchanged and end-systolic volume larger, stroke volume and ejection fraction both fall. On the pressure–volume loop, the loop becomes taller (higher pressures) and narrower (smaller stroke volume).\n\nTakeaway: Higher afterload with unchanged contractility = larger ESV, smaller stroke volume, taller and narrower loop.",
"w": [
"A smaller ESV and larger stroke volume describe increased contractility or lower afterload, the opposite of phenylephrine.",
"A smaller EDV would be a preload change. Phenylephrine raises pressure, not filling, and the immediate effect is on ESV.",
"Ejection fraction falls because stroke volume falls while EDV stays the same.",
"Isovolumetric contraction gets longer, because the ventricle needs more time to build pressure above the higher aortic pressure.",
""
],
"xp": {
"ask": "The stem raises aortic pressure with phenylephrine and blocks the reflexes, then asks what happens to the next few beats. It is testing how afterload alone changes ventricular emptying.",
"core": "Afterload is the load the ventricle has to push against to get blood out, and in practice it tracks aortic pressure. Raise aortic pressure and the ventricle has to work harder for every millilitre it ejects.\n\nPicture the muscle shortening against a weight. A heavier weight means it takes longer to start lifting and it cannot lift as far. For the ventricle, that means a longer wait before the aortic valve opens, and ejection stopping while more blood is still inside.\n\nSo end-systolic volume rises. Because the ventricle started equally full, stroke volume falls by the same amount, and ejection fraction falls too. On the loop, the top goes higher and the left side moves right: a taller, narrower loop.",
"pick": [
"This choice is the opposite effect, what you would see with a vasodilator or an inotrope. It is tempting if phenylephrine's effect on blood pressure is read as helping the heart. Higher pressure makes ejection harder, not easier.",
"A smaller EDV is tempting if you think of a preload change. Phenylephrine works on arterioles and raises pressure; its immediate effect on the ventricle is on how far it can empty, not how full it gets.",
"A rising ejection fraction is tempting if you think a higher blood pressure reflects a stronger heart. The heart is not stronger; it is ejecting less against more pressure, so EF falls.",
"A shorter isovolumetric contraction is tempting if you think higher pressure speeds things up. In fact the ventricle needs longer to raise its pressure above the higher aortic pressure, so this phase gets longer.",
""
]
},
"fig": [
"figs/lib/pv-loop-shifts.svg"
]
},
{
"t": "Lecture 5 · Cardiac Output & Pressure-Volume Loops",
"s": "During a passive leg raise, a healthy person's end-diastolic volume rises and stroke volume rises with it, with no change in sympathetic tone. At the level of the cardiac muscle cell, what mainly explains the stronger beat?",
"c": [
"β1 receptors raise intracellular cAMP",
"More L-type Ca²⁺ channels open per beat",
"Myofilaments grow more Ca²⁺-sensitive",
"The SA node fires at a faster rate",
"Phospholamban releases its brake on SERCA"
],
"a": 2,
"e": "Raising the legs passively shifts blood from the legs back to the heart, so the ventricle fills more and end-diastolic volume rises. Stroke volume rises with it, and the stem says sympathetic tone has not changed. So this is the Frank–Starling mechanism, the heart's built-in response to stretch, not a nervous effect.\n\nWhy does a stretched heart muscle cell contract more strongly? Two things happen when sarcomeres start a beat at a longer length. The overlap between actin and myosin filaments moves closer to the ideal range, so more cross-bridges can form. More importantly, stretching makes the myofilaments more sensitive to calcium: troponin C binds Ca²⁺ more readily and the filaments are packed closer together. The same amount of calcium released by the sarcoplasmic reticulum therefore produces more force.\n\nNone of this needs β1 receptors, extra calcium channels or a faster heart rate. That is why the Frank–Starling law works in a denervated, transplanted heart.\n\nTakeaway: Frank–Starling: stretched sarcomeres are more Ca²⁺-sensitive and have better overlap, so the same Ca²⁺ gives more force.",
"w": [
"β1 stimulation raising cAMP is the sympathetic mechanism; the stem says sympathetic tone did not change.",
"Opening more L-type Ca²⁺ channels per beat happens with β1 stimulation, not with stretch alone.",
"",
"Heart rate does not explain a stronger individual beat, and the SA node rate is not the cellular mechanism of Frank–Starling.",
"Releasing phospholamban's brake on SERCA is a PKA (sympathetic) effect that speeds relaxation, not the response to stretch."
],
"xp": {
"ask": "The stem describes more filling leading to a bigger stroke volume with no change in nerve activity, and asks what happens inside the muscle cell to make the beat stronger. It is testing the cellular basis of the Frank–Starling law.",
"core": "The Frank–Starling law says that the more the ventricle is filled, the harder it contracts. It is built into the muscle itself, so it works without any nerves or hormones.\n\nThe explanation lives in the sarcomere. When the ventricle fills more, each sarcomere starts the beat longer. At that longer length the thin and thick filaments are lined up closer to their best overlap, and, more importantly, troponin C becomes more sensitive to calcium. So when the sarcoplasmic reticulum releases its usual burst of calcium, more cross-bridges are switched on, and the cell produces more force.\n\nThat is why the answer is about calcium sensitivity, not about more calcium. The sympathetic system increases calcium; stretch makes the existing calcium more effective.",
"pick": [
"β1 and cAMP are tempting because they are the best-known way to make the heart beat harder. But the stem says sympathetic tone did not change. The stronger beat here comes from stretch, which works without any receptor.",
"More L-type channels opening is tempting because more calcium entry does strengthen contraction. That is how sympathetic stimulation works. Stretch makes the same calcium more effective instead of bringing more in.",
"",
"A faster heart rate is tempting because heart rate is part of cardiac output. But the question is about why each beat is stronger, and the stem describes a change in filling, not rate.",
"Phospholamban is tempting because it is another calcium-handling protein linked to contraction. But it is a PKA target that speeds relaxation and refilling of the SR, part of the sympathetic response. Stretch alone does not phosphorylate it."
]
},
"fig": [
"figs/lib/ec-coupling-cardiac.svg",
"figs/lib/pv-loop-shifts.svg"
]
},
{
"t": "Lecture 5 · Cardiac Output & Pressure-Volume Loops",
"s": "Two interventions raise left ventricular stroke work by the same amount. One raises mean aortic pressure, the other raises stroke volume. Which statement about myocardial O₂ use is correct?",
"c": [
"Volume work costs more O₂",
"Pressure work costs more O₂",
"Both cost exactly the same O₂",
"Neither changes O₂ use",
"Only volume work needs more O₂"
],
"a": 1,
"e": "Stroke work, the external work the left ventricle does each beat, is roughly stroke volume × mean aortic pressure. So you can double it either by ejecting twice the volume at the same pressure or the same volume at twice the pressure. On paper, the two kinds of work are equal.\n\nThe heart's oxygen use does not follow external work, though. It follows wall tension, the force the muscle must generate and hold, and by the law of Laplace wall tension rises with the pressure the ventricle must develop (and with its radius). Generating a higher pressure means every fiber has to develop more tension throughout systole, which costs a lot of ATP. Ejecting a larger volume at a normal pressure raises tension much less.\n\nSo pressure work is far more expensive in oxygen than volume work. That is why hypertension and aortic stenosis strain the heart and cause angina more readily than the high-volume work of exercise.\n\nTakeaway: Pressure work costs much more O₂ than volume work because O₂ use tracks wall tension.",
"w": [
"Volume work is the more efficient kind; it raises wall tension much less than pressure work.",
"",
"The two kinds of work are equal in external work but not in O₂ cost, because O₂ use tracks wall tension.",
"Both raise O₂ use; any increase in work needs more energy.",
"Pressure work also needs more O₂, and in fact needs more than volume work."
],
"xp": {
"ask": "The question sets up two ways of raising stroke work by the same amount, one by pressure and one by volume, and asks which costs more oxygen. It is testing whether you know what really drives myocardial oxygen use.",
"core": "It is tempting to think that equal work means equal cost, as it would for a machine. Heart muscle is different: its oxygen use depends mostly on how much tension the muscle fibers have to develop and hold, not on how much blood moves.\n\nTo produce a higher pressure, every fiber in the wall has to pull harder and keep pulling throughout systole. That sustained tension is expensive. To eject more volume at a normal pressure, the fibers shorten further but do not need much more tension, so the extra cost is small.\n\nThat is why a heart facing high pressure, from hypertension or a narrow aortic valve, is prone to ischemia and hypertrophy, while the extra volume pumped during exercise is handled relatively efficiently.",
"pick": [
"Volume work costing more is tempting because moving more blood sounds like more effort. But oxygen use follows wall tension, and ejecting extra volume at normal pressure adds little tension. It is the efficient kind of work.",
"",
"Equal cost is tempting because the stem says the work is equal. That is true for external work, the pressure times volume product. The heart's oxygen use is set by wall tension, which rises much more with pressure.",
"No change is tempting only if you think the heart is perfectly efficient. Any increase in work raises oxygen use; the question is which raises it more.",
"This choice flips the answer. Volume work does need some extra oxygen, but pressure work needs much more. Picking this usually means the efficiency of volume work was remembered backward."
]
},
"fig": [
"figs/lib/pv-loop-shifts.svg"
]
},
{
"t": "Lecture 5 · Cardiac Output & Pressure-Volume Loops",
"s": "A patient's cardiac output is 4.2 L/min at a heart rate of 70/min. His left ventricular end-diastolic volume is 120 mL. What is his ejection fraction?",
"c": [
"58%",
"35%",
"71%",
"50%",
"60%"
],
"a": 3,
"e": "Ejection fraction is stroke volume divided by end-diastolic volume, but the stem gives cardiac output and heart rate instead of stroke volume, so there is one extra step.\n\nCardiac output is heart rate × stroke volume, so stroke volume = cardiac output ÷ heart rate. Convert the cardiac output to millilitres to keep the units the same: 4.2 L/min = 4200 mL/min. Then 4200 ÷ 70 = 60 mL per beat.\n\nNow the ejection fraction: 60 ÷ 120 = 0.5, or 50%. A normal ejection fraction is about 55–70%, so this is mildly reduced.\n\nTakeaway: SV = CO ÷ HR; EF = SV ÷ EDV; here 60 ÷ 120 = 50%.",
"w": [
"58% is the textbook normal EF for an EDV of 120 mL and SV of 70 mL, not the value from these numbers.",
"35% would need a stroke volume of 42 mL, which does not follow from 4200 ÷ 70.",
"71% would need a stroke volume of about 85 mL.",
"",
"60% treats the stroke volume of 60 mL as a percentage, skipping the division by EDV."
],
"xp": {
"ask": "The stem gives cardiac output, heart rate and end-diastolic volume, and asks for the ejection fraction. It is testing whether you can chain two formulas together and keep the units straight.",
"core": "Ejection fraction is the share of the blood in the full ventricle that is pumped out each beat. You need two numbers: how much is pumped per beat (stroke volume) and how much was there to start with (end-diastolic volume).\n\nStroke volume is not given, but you can get it from cardiac output, which is just stroke volume multiplied by heart rate. Divide 4200 mL per minute by 70 beats per minute and each beat pumps 60 mL.\n\nThen 60 out of 120 is half: an ejection fraction of 50%. That is a little below the normal range of about 55–70%.",
"pick": [
"58% is tempting because it is the classic normal EF taught with an EDV of 120 mL. But that assumes a stroke volume of 70 mL. Here the stroke volume works out to 60 mL.",
"35% comes from an error in the first step. Recalculate: 4.2 L/min is 4200 mL/min, and 4200 ÷ 70 = 60 mL.",
"71% would mean a stroke volume of about 85 mL. This usually comes from dividing 4200 by a smaller number or mis-reading the cardiac output.",
"",
"60% is the stroke volume read as a percentage. It is a natural slip after calculating 60 mL. The last step is to divide by the end-diastolic volume: 60 ÷ 120 = 50%."
]
},
"fig": [
"figs/lib/wiggers-diagram.svg"
]
},
{
"t": "Lecture 5 · Cardiac Output & Pressure-Volume Loops",
"s": "A 30-year-old woman develops supraventricular tachycardia at 190/min and becomes light-headed and hypotensive. Her contractility is normal. Why has her cardiac output fallen despite the fast rate?",
"c": [
"Shortened diastole lowers EDV",
"Contractility falls at high rates",
"Afterload rises sharply",
"Ejection stops at a larger ESV",
"The atrial kick becomes too strong"
],
"a": 0,
"e": "Cardiac output is stroke volume × heart rate, so you might expect a faster heart rate to raise it. That only works while stroke volume holds up, and at very high rates it does not.\n\nAs heart rate rises, the extra beats have to fit into the same minute, and nearly all the lost time comes out of diastole, because systole, the time needed to contract and eject, can only shorten a little. At 190/min each cycle lasts only about 0.3 s, leaving very little time for the ventricle to fill. End-diastolic volume falls, preload falls, and by the Frank–Starling law the ventricle ejects less. Stroke volume falls so much that the product of rate and stroke volume falls too.\n\nHer contractility is normal, so the problem is filling, not pumping. The low output explains her light-headedness and low blood pressure.\n\nTakeaway: At very fast rates, shortened diastole cuts filling and EDV, so stroke volume and cardiac output fall.",
"w": [
"",
"The stem says contractility is normal, and in a healthy heart contractility tends to rise, not fall, with rate (the Bowditch effect).",
"Afterload is set by arterial pressure, and her blood pressure has fallen, not risen.",
"A larger ESV means poor emptying. The problem here is poor filling; she empties normally.",
"The atrial kick cannot be “too strong”; at high rates the atria have less time and contribute relatively more, not less, to filling."
],
"xp": {
"ask": "The stem describes a very fast heart rate, normal contractility and falling cardiac output, and asks why output dropped. It is testing the idea that filling time, not pumping strength, limits output at high heart rates.",
"core": "Cardiac output is the amount pumped per beat times the number of beats. Speeding up the heart adds beats, but each beat can only pump what has filled the ventricle.\n\nFilling happens during diastole. When the heart rate climbs, the cycle gets shorter, and almost all the shortening comes out of diastole. At 190 per minute there is so little diastole that the ventricle cannot fill properly. A half-empty ventricle pumps out a small stroke volume.\n\nAt moderate rates the extra beats more than make up for the slightly smaller stroke volume. At very high rates, stroke volume falls faster than rate rises, and output drops. That is why patients with very fast tachycardias become light-headed and hypotensive even with a healthy heart muscle.",
"pick": [
"",
"Falling contractility is tempting because her heart is failing to keep up. But the stem says contractility is normal, and a faster rate actually tends to increase contractility. The issue is how much blood is there to pump.",
"Rising afterload is tempting if you think a fast heart must face higher pressure. Her blood pressure has fallen, so afterload is not the problem.",
"Ejection stopping at a larger ESV is tempting if you think she is emptying poorly. A healthy ventricle with normal contractility still empties well. The ventricle simply starts the beat too empty.",
"A too-strong atrial kick is tempting if you think the atria overwhelm the ventricles. The atrial kick becomes relatively more important at fast rates, because passive filling time is lost; it does not harm output."
]
},
"fig": [
"figs/lib/wiggers-diagram.svg"
]
},
{
"t": "Lecture 6 · Hemodynamics: Flow, Pressure & Resistance",
"s": "A 62-year-old man receives a norepinephrine infusion for septic shock. His cardiac output stays at 6 L/min while his mean arterial pressure rises from 54 to 78 mmHg. Right atrial pressure stays at 6 mmHg. By about what percentage did his total peripheral resistance rise?",
"c": [
"About 25%",
"About 44%",
"About 50%",
"About 75%",
"About 100%"
],
"a": 2,
"e": "Total peripheral resistance is the resistance of the whole systemic circulation. It comes from the hemodynamic version of Ohm's law: flow = pressure difference ÷ resistance, so resistance = pressure difference ÷ flow. For the systemic circulation the pressure difference is mean arterial pressure minus right atrial pressure, and the flow is cardiac output.\n\nBefore the norepinephrine: (54 − 6) ÷ 6 = 48 ÷ 6 = 8 mmHg·min/L. After: (78 − 6) ÷ 6 = 72 ÷ 6 = 12 mmHg·min/L. TPR went from 8 to 12, which is 1.5 times the starting value: a 50% rise.\n\nThat rise comes from norepinephrine acting on α1 receptors in arteriolar smooth muscle, constricting the arterioles. In septic shock the arterioles are abnormally dilated, so raising TPR is how vasopressors restore blood pressure.\n\nTakeaway: TPR = (MAP − RAP) ÷ CO; here 8 → 12 mmHg·min/L, a 50% rise.",
"w": [
"About 25% would mean TPR rose from 8 to 10, not to 12.",
"About 44% comes from using MAP alone (78 ÷ 54 = 1.44) and ignoring right atrial pressure.",
"",
"About 75% would mean TPR rose from 8 to 14.",
"About 100% would mean TPR doubled to 16; it rose to 12."
],
"xp": {
"ask": "The stem gives cardiac output, mean arterial pressure before and after a vasopressor, and right atrial pressure, and asks how much total peripheral resistance changed. It is testing the circulation's version of Ohm's law and the detail of subtracting right atrial pressure.",
"core": "Blood flow through the body works like current through a circuit: flow equals the pressure difference divided by the resistance. For the systemic circulation, the pressure difference is from the aorta (mean arterial pressure) to the right atrium, and the flow is the cardiac output.\n\nSo resistance is the pressure difference divided by cardiac output. Before: 54 minus 6 is 48, divided by 6 is 8. After: 78 minus 6 is 72, divided by 6 is 12. Going from 8 to 12 is a rise of half again: 50%.\n\nCardiac output did not change, so all the rise in blood pressure came from the arterioles constricting. That is norepinephrine's α1 effect, and it is why it is used to raise blood pressure in septic shock.",
"pick": [
"About 25% is tempting as a rough estimate of a modest pressure rise. But calculate it: resistance goes from 8 to 12, a rise of 4 on 8, which is 50%.",
"About 44% comes from comparing the mean arterial pressures directly, 78 ÷ 54. That ignores the right atrial pressure, which must be subtracted before dividing. Using the true pressure differences, 48 and 72, gives exactly 50%.",
"",
"About 75% is too big. It may come from subtracting the wrong pressure or dividing by the wrong output. The calculation gives resistances of 8 and 12.",
"About 100% is tempting if you assume the vasopressor doubled the resistance. The numbers show it rose from 8 to 12, which is one and a half times, not twice."
]
},
"fig": [
"figs/lib/series-parallel-resistance.svg"
]
},
{
"t": "Lecture 6 · Hemodynamics: Flow, Pressure & Resistance",
"s": "A coronary arteriole dilates during exercise so that its radius increases by 20%. Perfusion pressure and blood viscosity do not change. By about how much does flow through the arteriole change?",
"c": [
"Increases about 1.2-fold",
"Increases about 1.4-fold",
"Increases about 4-fold",
"Increases about 2.1-fold",
"Decreases about 2.1-fold"
],
"a": 3,
"e": "Poiseuille's law describes how flow through a tube depends on its size: flow is proportional to the pressure difference and to the fourth power of the radius, and inversely proportional to the length and the viscosity of the fluid. With pressure, viscosity and length unchanged, flow changes with radius to the fourth power.\n\nA 20% increase in radius means the new radius is 1.2 times the old one. 1.2⁴ = 1.2 × 1.2 × 1.2 × 1.2 = 1.44 × 1.44 ≈ 2.07. So flow roughly doubles.\n\nThat fourth-power relationship is why arterioles are such powerful regulators of blood flow. A small change in the tone of their smooth muscle produces a large change in resistance and flow. During exercise, metabolites such as adenosine dilate coronary arterioles slightly, and flow increases enormously.\n\nTakeaway: Flow ∝ r⁴; a 20% wider radius roughly doubles flow (1.2⁴ ≈ 2.1).",
"w": [
"1.2-fold treats flow as proportional to radius, ignoring the fourth power.",
"1.4-fold is 1.2² and treats flow as proportional to the radius squared, which is the area, not Poiseuille's r⁴.",
"4-fold would need the radius to rise about 41% (1.41⁴ ≈ 4).",
"",
"Widening a vessel increases flow; a decrease would need narrowing."
],
"xp": {
"ask": "The stem widens an arteriole's radius by 20% and holds everything else constant, then asks how flow changes. It is testing Poiseuille's law and the arithmetic of a fourth power.",
"core": "Poiseuille's law says flow through a tube depends hugely on its radius: flow rises with the radius to the fourth power. That means small changes in width have big effects.\n\nMake the radius 1.2 times bigger and flow becomes 1.2 × 1.2 × 1.2 × 1.2 times bigger. Do it in two steps: 1.2 × 1.2 = 1.44, and 1.44 × 1.44 is about 2.07. So flow roughly doubles from only a 20% widening.\n\nThat is why the body controls blood flow mainly by adjusting arteriole radius. In exercising heart muscle, a modest dilation of the coronary arterioles is enough to double or triple flow.",
"pick": [
"1.2-fold is tempting because the radius rose 1.2-fold and it feels natural for flow to match. But flow depends on radius to the fourth power, not the first. The fourth power turns a 20% widening into a doubling.",
"1.4-fold is the radius squared, which is how the cross-sectional area changes. It is tempting because area seems to set how much can flow through. Poiseuille's law adds two more powers, because wider tubes also have less resistance from the wall.",
"4-fold is tempting if you remember that small radius changes have big effects and overshoot. Calculate: 1.2 to the fourth is about 2.1. A 4-fold rise would need a radius about 41% larger.",
"",
"A decrease is the wrong direction. The arteriole dilated, so resistance fell and flow rose. Picking this usually means the fourth-power relationship was applied to resistance rather than flow."
]
},
"fig": [
"figs/lib/poiseuille-stenosis.svg"
]
},
{
"t": "Lecture 6 · Hemodynamics: Flow, Pressure & Resistance",
"s": "A 70-year-old man with severe peripheral artery disease has a femoral artery stenosis that cuts the lumen radius to one third of normal over a short segment. Which change best describes flow in the narrowed segment compared with the vessel just upstream?",
"c": [
"Lower velocity and laminar flow",
"Same velocity and laminar flow",
"Lower velocity and turbulence",
"Lower flow and lower velocity",
"Higher velocity and turbulence"
],
"a": 4,
"e": "Blood vessels in series carry the same flow: whatever enters the narrow segment must leave it, because blood cannot pile up or disappear. So flow (volume per minute) is the same in the stenosis as just upstream.\n\nVelocity is different. Velocity = flow ÷ cross-sectional area. If the radius falls to one third, the area, which depends on radius squared, falls to one ninth. The same flow squeezing through one ninth of the area has to move about nine times faster.\n\nThat high velocity, together with the abrupt change in the vessel's shape, pushes the Reynolds number up. Above a critical value, smooth laminar flow breaks down into turbulence. Turbulent flow is noisy, which is why a bruit is heard over a stenosed artery, and it wastes energy, so more pressure is needed to drive the same flow.\n\nTakeaway: In a stenosis, flow is the same, velocity rises (v = Q ÷ A) and flow becomes turbulent.",
"w": [
"Velocity rises, not falls, in a narrowing, and flow tends to become turbulent rather than laminar.",
"Velocity cannot stay the same when the same flow passes through a smaller area.",
"Turbulence comes with high velocity, not low velocity.",
"Flow is the same in vessels in series, and velocity in the narrowing is higher.",
""
],
"xp": {
"ask": "The stem describes a short, tight narrowing in an artery and asks how flow inside the narrowing compares with just upstream. It is testing the difference between flow and velocity, and what makes flow turbulent.",
"core": "Flow and velocity sound alike but are different. Flow is how much blood passes per minute. Velocity is how fast the blood is moving. They are linked by the area: velocity = flow ÷ area.\n\nIn a single artery with a narrowing, the same amount of blood has to pass through every part of it each minute, so flow is the same in the wide part and the narrow part. In the narrow part the area is much smaller, so the blood must move much faster to get the same amount through. Cutting the radius to a third cuts the area to a ninth, so the blood speeds up about ninefold.\n\nFast blood forced through an abrupt narrowing does not stay in smooth layers. It swirls and becomes turbulent, and turbulence makes the noise you hear as a bruit.",
"pick": [
"Lower velocity is tempting if you think a narrowing slows blood down like a traffic jam. In a tube, the same flow through a smaller area must move faster, not slower.",
"The same velocity is tempting if you mix up flow and velocity. Flow is the same, but velocity depends on area, and the area here is one ninth of normal.",
"Turbulence is correct, but lower velocity is not. It is tempting if you know a stenosis causes turbulence but think of it as slowing flow. Turbulence comes from high velocity.",
"Lower flow is tempting because a tight stenosis can eventually limit total blood flow to the leg. But the question compares the narrowed segment with the segment just upstream, which are in series, so their flow is equal. Velocity is what changes.",
""
]
},
"fig": [
"figs/lib/poiseuille-stenosis.svg"
]
},
{
"t": "Lecture 6 · Hemodynamics: Flow, Pressure & Resistance",
"s": "Arterial compliance in a healthy 25-year-old is 2 mL/mmHg, and in an 80-year-old it is 1 mL/mmHg. Both have a stroke volume of 70 mL. Using PP ≈ SV/compliance, what is the expected pulse pressure in the 80-year-old?",
"c": [
"About 70 mmHg",
"About 35 mmHg",
"About 140 mmHg",
"About 50 mmHg",
"About 105 mmHg"
],
"a": 0,
"e": "With each beat the left ventricle pushes a stroke volume into the aorta and large arteries. How much the arterial pressure rises depends on how easily those arteries stretch to take the extra volume, which is their compliance. Compliance is volume change ÷ pressure change, so the pressure rise for a given volume is volume ÷ compliance. That pressure swing is the pulse pressure: PP ≈ SV ÷ C.\n\nFor the 25-year-old: 70 ÷ 2 = 35 mmHg. For the 80-year-old: 70 ÷ 1 = 70 mmHg. Halving compliance doubles the pulse pressure.\n\nWith age, elastin in the arterial walls is replaced by collagen and the arteries stiffen. The same stroke volume now produces a much bigger rise in systolic pressure, while diastolic pressure (set mainly by peripheral resistance) changes little or even falls. The result is a wide pulse pressure and isolated systolic hypertension, the most common form of hypertension in older people.\n\nTakeaway: PP ≈ SV ÷ compliance; halving compliance doubles pulse pressure.",
"w": [
"",
"35 mmHg is the young person's pulse pressure, with compliance of 2 mL/mmHg.",
"140 mmHg comes from multiplying instead of dividing (70 × 2).",
"50 mmHg does not follow from 70 ÷ 1.",
"105 mmHg would need a compliance of about 0.67 mL/mmHg."
],
"xp": {
"ask": "The stem gives arterial compliance for a young and an old person and the same stroke volume, and asks for the old person's pulse pressure. It is testing how arterial stiffness shapes blood pressure, through one simple formula.",
"core": "Every heartbeat pushes about 70 mL of blood into arteries that are already full. They have to stretch to make room. How much the pressure rises depends on how stretchy they are.\n\nCompliance measures stretchiness: how many millilitres the arteries can take for each mmHg of pressure rise. Young arteries take 2 mL per mmHg, so 70 mL raises pressure by 35 mmHg. Old, stiff arteries take only 1 mL per mmHg, so the same 70 mL raises pressure by 70 mmHg.\n\nThat is why older people often have a high systolic pressure with a normal or low diastolic pressure: isolated systolic hypertension from stiff arteries.",
"pick": [
"",
"35 mmHg is the young person's answer, and it is tempting if you calculate for the wrong patient. The question asks about the 80-year-old, whose compliance is half, so the pulse pressure is double.",
"140 mmHg comes from multiplying stroke volume by compliance. It is an easy slip with an unfamiliar formula. Pulse pressure is stroke volume divided by compliance: stiffer arteries (lower compliance) give a bigger pressure rise.",
"50 mmHg is tempting as a “slightly wide” pulse pressure for an older person. But the formula gives 70 ÷ 1 = 70 mmHg exactly.",
"105 mmHg is tempting if you expect a very stiff old artery to cause an extreme rise. With a compliance of 1 mL/mmHg, the calculation gives 70 mmHg."
]
},
"fig": [
"figs/lib/pulse-pressure-compliance.svg"
]
},
{
"t": "Lecture 6 · Hemodynamics: Flow, Pressure & Resistance",
"s": "A 34-year-old woman with Graves disease has a heart rate of 118/min, warm moist skin and a blood pressure of 150/58 mmHg. Thyroid hormone has raised her cardiac output and dilated her peripheral arterioles. Which pair of changes best explains her wide pulse pressure?",
"c": [
"Lower stroke volume and higher TPR",
"Higher stroke volume and lower TPR",
"Lower compliance and higher TPR",
"Higher venous compliance alone",
"Lower stroke volume and lower TPR"
],
"a": 1,
"e": "Pulse pressure is systolic minus diastolic pressure: here 150 − 58 = 92 mmHg, which is wide. To explain it, think separately about what sets each number.\n\nSystolic pressure rises when more blood is pushed into the arteries each beat. Thyroid hormone raises heart rate, contractility and stroke volume, so each beat ejects more blood and systolic pressure climbs.\n\nDiastolic pressure is set mainly by how quickly blood runs off from the arteries into the tissues between beats, which depends on total peripheral resistance. Thyroid hormone raises metabolism and heat production, and the peripheral arterioles dilate to deliver more flow and shed heat. With lower resistance, blood drains out of the arteries faster during diastole, so diastolic pressure falls.\n\nA higher systolic and a lower diastolic pressure together give the wide pulse pressure of hyperthyroidism, along with bounding pulses and warm, moist skin.\n\nTakeaway: Wide pulse pressure in hyperthyroidism = higher stroke volume plus lower TPR.",
"w": [
"A lower stroke volume would lower systolic pressure, and a higher TPR would raise diastolic pressure, both narrowing the pulse pressure.",
"",
"Lower arterial compliance does widen pulse pressure, but higher TPR would raise diastolic pressure, and the stem says her arterioles are dilated.",
"Venous compliance affects venous return and filling, not the arterial pulse pressure.",
"A lower stroke volume would reduce the systolic rise; thyroid hormone raises stroke volume."
],
"xp": {
"ask": "The stem describes a patient with hyperthyroidism, a blood pressure of 150/58 and dilated arterioles, and asks which pair of changes explains the wide pulse pressure. It is testing what sets systolic and diastolic pressure separately.",
"core": "Systolic and diastolic pressure are controlled by different things, so it helps to take them one at a time.\n\nSystolic pressure is the peak after each beat. It goes up when the heart pushes more blood into the arteries per beat, or when the arteries are too stiff to absorb it. Thyroid hormone makes the heart beat harder and faster, so stroke volume rises and systolic pressure rises with it.\n\nDiastolic pressure is the low point just before the next beat. It depends on how quickly blood drains out of the arteries into the tissues. Dilated arterioles mean low resistance and fast draining, so the pressure falls further between beats.\n\nPut the two together, a higher peak and a lower trough, and the gap between them, the pulse pressure, widens.",
"pick": [
"This choice is the opposite of what thyroid hormone does. A smaller stroke volume and higher resistance would narrow the pulse pressure. It may be picked if hyperthyroidism's high blood pressure is assumed to come from vasoconstriction.",
"",
"Lower compliance is tempting because stiff arteries are a classic cause of wide pulse pressure. But that is an aging story, and higher resistance would raise diastolic pressure. The stem says her arterioles are dilated.",
"Venous compliance is tempting if you think of compliance in general as setting pulse pressure. It is arterial compliance that matters for the pulse; venous compliance affects how blood returns to the heart.",
"Lower stroke volume with lower resistance is tempting because the low resistance part is right. But thyroid hormone raises stroke volume, and that is what drives the high systolic pressure."
]
},
"fig": [
"figs/lib/pulse-pressure-compliance.svg"
]
},
{
"t": "Lecture 6 · Hemodynamics: Flow, Pressure & Resistance",
"s": "Organ beds A, B and C are arranged in parallel with resistances of 20, 20 and 10 units. If organ C is removed and mean arterial pressure is held constant, what happens to total flow through the remaining circuit?",
"c": [
"It falls to one quarter",
"It stays the same",
"It falls to half",
"It falls to one third",
"It rises to double"
],
"a": 2,
"e": "When vessels are arranged in parallel, each one is an extra path for flow, so adding a path lowers the total resistance and removing one raises it. The rule is that the reciprocals add: 1/R(total) = 1/R1 + 1/R2 + 1/R3.\n\nWith all three beds: 1/20 + 1/20 + 1/10 = 0.05 + 0.05 + 0.1 = 0.2, so total resistance = 1/0.2 = 5 units. Remove organ C: 1/20 + 1/20 = 0.1, so total resistance = 10 units. Resistance has doubled.\n\nFlow = pressure difference ÷ resistance. With mean arterial pressure held constant and resistance doubled, total flow halves.\n\nThis is why removing a parallel organ bed, such as a nephrectomy or an amputation, raises total peripheral resistance, while adding one, such as the placenta in pregnancy or an arteriovenous fistula, lowers it.\n\nTakeaway: Parallel resistances combine by reciprocals; losing bed C doubles total resistance and halves flow.",
"w": [
"One quarter would need total resistance to rise fourfold; it only doubles, from 5 to 10.",
"Flow cannot stay the same when total resistance doubles at constant pressure.",
"",
"One third would need resistance to triple; organ C carried half of the total flow, so losing it halves flow.",
"Removing a parallel path raises resistance, so flow falls rather than rises."
],
"xp": {
"ask": "The stem gives three organ beds in parallel with their resistances and removes one, holding pressure constant. It asks what happens to total flow. It is testing the rule for combining parallel resistances.",
"core": "In parallel, blood has several routes to choose from, and each route lets some through. The more routes there are, the easier it is overall for blood to flow, so total resistance is lower than any single route.\n\nThe way to calculate it is to add the conductances, the reciprocals of resistance. Beds A and B each have a resistance of 20, so each contributes 1/20. Bed C has 10, so it contributes 1/10, as much as A and B together. Total: 0.2, so the combined resistance is 5.\n\nTake away C and only 0.1 is left, a resistance of 10. Double the resistance at the same pressure and you halve the flow. Bed C, the lowest-resistance route, was carrying half the total flow by itself.",
"pick": [
"One quarter is tempting if you think losing the lowest-resistance bed must be catastrophic. The calculation shows total resistance doubles, from 5 to 10, so flow halves.",
"Unchanged flow is tempting if you think the body can reroute the blood through A and B. Those beds have fixed resistances, and with pressure held constant they carry the same flow as before. The share that went through C is simply lost.",
"",
"One third is tempting if you think each of the three beds carried an equal share. They did not: C has half the resistance of each of the others, so it carried half the total flow. Losing it halves the flow.",
"Doubling the flow is the direction mix-up. Removing a route makes the circuit harder to flow through, so resistance rises and flow falls."
]
},
"fig": [
"figs/lib/series-parallel-resistance.svg"
]
},
{
"t": "Lecture 6 · Hemodynamics: Flow, Pressure & Resistance",
"s": "A 45-year-old man has a blood pressure of 130/85 mmHg and a cardiac output of 6 L/min. His right atrial pressure is near 0. What is his total peripheral resistance?",
"c": [
"About 6 mmHg·min/L",
"About 14 mmHg·min/L",
"About 22 mmHg·min/L",
"About 17 mmHg·min/L",
"About 600 mmHg·min/L"
],
"a": 3,
"e": "Total peripheral resistance is the pressure difference across the systemic circulation divided by the flow through it: TPR = (MAP − RAP) ÷ CO. Right atrial pressure is near zero here, so TPR = MAP ÷ CO.\n\nFirst estimate mean arterial pressure. Because the heart spends about two thirds of each cycle in diastole, MAP sits closer to diastolic than systolic pressure: MAP ≈ diastolic + one third of the pulse pressure. Pulse pressure = 130 − 85 = 45 mmHg, and one third of that is 15, so MAP ≈ 85 + 15 = 100 mmHg.\n\nThen TPR = 100 ÷ 6 ≈ 17 mmHg·min/L.\n\nNormal TPR is about 20 mmHg·min/L at rest (100 mmHg ÷ 5 L/min), so his value is in the expected range.\n\nTakeaway: MAP ≈ DP + ⅓ PP; TPR = MAP ÷ CO ≈ 100 ÷ 6 ≈ 17 mmHg·min/L.",
"w": [
"About 6 mmHg·min/L would come from confusing cardiac output with resistance or dividing the wrong numbers.",
"About 14 mmHg·min/L comes from using the diastolic pressure (85) as the MAP: 85 ÷ 6.",
"About 22 mmHg·min/L comes from using the systolic pressure (130) as the MAP: 130 ÷ 6.",
"",
"About 600 comes from multiplying MAP by cardiac output instead of dividing."
],
"xp": {
"ask": "The stem gives a blood pressure reading and a cardiac output and asks for total peripheral resistance. There are two steps: estimate the mean arterial pressure correctly, then divide by cardiac output.",
"core": "Resistance in the circulation works like resistance in a circuit: pressure difference divided by flow. For the whole body, the pressure difference is from the arteries (mean arterial pressure) to the right atrium (about zero here), and the flow is the cardiac output.\n\nThe catch is the mean arterial pressure. It is not the average of 130 and 85, because the heart spends more time in diastole than systole, so the pressure sits near the diastolic value for longer. The usual estimate is diastolic plus a third of the pulse pressure: 85 plus a third of 45, which is 100.\n\nThen 100 divided by 6 litres per minute is about 17 mmHg·min/L, close to the normal resting value of about 20.",
"pick": [
"About 6 is tempting if cardiac output and resistance get swapped, because 6 is the cardiac output. Resistance is pressure divided by flow, which gives about 17.",
"About 14 is tempting if you use the diastolic pressure as the mean. Diastolic pressure is too low; you need to add a third of the pulse pressure to get about 100.",
"About 22 comes from using the systolic pressure, 130, as the mean pressure. The mean is much closer to diastolic, about 100 here.",
"",
"About 600 comes from multiplying instead of dividing. Resistance is pressure divided by flow: 100 ÷ 6."
]
},
"fig": [
"figs/lib/series-parallel-resistance.svg"
]
},
{
"t": "Lecture 6 · Hemodynamics: Flow, Pressure & Resistance",
"s": "A 3-year-old boy with sickle cell anemia has a hemoglobin of 7 g/dL. A soft systolic murmur is heard over the precordium. Two weeks after a blood transfusion raises his hemoglobin to 10 g/dL, the murmur is fainter. Which change explains the softer murmur?",
"c": [
"Lower viscosity lowers the Reynolds number",
"Higher velocity raises the Reynolds number",
"Larger aortic diameter raises turbulence",
"Higher compliance narrows the pulse pressure",
"Higher viscosity lowers the Reynolds number"
],
"a": 4,
"e": "A flow murmur in anemia is caused by turbulence, not by a valve problem. Whether flow is smooth (laminar) or turbulent is predicted by the Reynolds number, Re = density × velocity × diameter ÷ viscosity. The higher the Reynolds number, the more likely turbulence.\n\nSevere anemia raises the Reynolds number in two ways. Blood with few red cells is thinner, so viscosity falls. And the body compensates for poor oxygen delivery by raising cardiac output, so blood moves faster through the heart and great vessels. Lower viscosity and higher velocity both push Re up, producing turbulence and a soft systolic murmur.\n\nAfter transfusion, the hematocrit rises, so viscosity rises. The body no longer needs such a high output, so velocity falls back. Both lower the Reynolds number, flow becomes more laminar and the murmur fades.\n\nTakeaway: Anemia causes a flow murmur through low viscosity and high velocity; transfusion raises viscosity, lowers Re and softens it.",
"w": [
"Lower viscosity would raise the Reynolds number, not lower it; transfusion raises viscosity.",
"Higher velocity would raise the Reynolds number and make the murmur louder, the opposite of what happened.",
"The aortic diameter does not change with transfusion, and a larger diameter would increase turbulence.",
"Compliance and pulse pressure do not explain a change in a flow murmur.",
""
],
"xp": {
"ask": "The stem describes a soft murmur in severe anemia that fades after transfusion, and asks why. It is testing what makes blood flow turbulent and how anemia changes those factors.",
"core": "Blood normally flows in smooth layers. It becomes turbulent, and therefore noisy, when the Reynolds number gets too high. The Reynolds number goes up when blood moves faster or the vessel is wider, and goes down when the blood is thicker (more viscous).\n\nIn severe anemia two things push toward turbulence. The blood is thin because it has few red cells, so its viscosity is low. And the heart pumps more blood per minute to make up for poor oxygen carrying, so the blood moves faster. Thin, fast blood flows turbulently through the heart and great vessels, and you hear a soft systolic murmur even though the valves are normal.\n\nTransfusion reverses both. Thicker blood and a calmer circulation lower the Reynolds number, flow becomes smooth again and the murmur fades.",
"pick": [
"This choice has the right outcome, a lower Reynolds number, but the wrong cause. Lower viscosity raises the Reynolds number; it is what caused the murmur in the first place. Transfusion makes the blood thicker.",
"Higher velocity is tempting because velocity matters in the Reynolds number. But higher velocity would make flow more turbulent and the murmur louder. After transfusion the circulation slows down.",
"A larger aortic diameter is tempting because diameter is in the Reynolds equation. But a transfusion does not change the size of the aorta, and a larger diameter would increase turbulence, not reduce it.",
"Compliance is tempting if you link the circulation's changes to pulse pressure. A flow murmur is about turbulence, which depends on velocity, diameter and viscosity, not on compliance.",
""
]
},
"fig": [
"figs/lib/poiseuille-stenosis.svg"
]
},
{
"t": "Lecture 7 · Cardiac & Vascular Function Curves",
"s": "A 72-year-old woman is admitted with a large anterior MI. She is started on a dobutamine infusion. Compared with before the infusion, which set of changes is expected at her new steady state?",
"c": [
"↑ CO, ↑ RAP, ↑ venous return",
"↓ CO, ↑ RAP, ↓ venous return",
"↓ CO, ↓ RAP, ↓ venous return",
"↑ CO, ↓ RAP, ↑ venous return",
"↑ CO, no change in RAP or return"
],
"a": 3,
"e": "Dobutamine is a β1 agonist, so it makes the damaged ventricle contract harder. On the function-curve graph that is a change in the heart, not the vessels: the cardiac function curve shifts upward, meaning the heart pumps more at any given filling pressure. Blood volume and venous tone have not changed, so the venous return curve stays where it was.\n\nThe new operating point is where the higher cardiac curve crosses the unchanged venous return curve, and that crossing sits up and to the left. Cardiac output rises. Right atrial pressure falls, because the stronger ventricle empties more completely and pulls more blood out of the right atrium, leaving less behind. A lower right atrial pressure widens the pressure gradient that drives blood back from the veins (mean systemic filling pressure minus right atrial pressure), so venous return rises to match the higher output.\n\nThat is the rule for any change in the heart itself: cardiac output and right atrial pressure move in opposite directions. It is why inotropes relieve congestion in heart failure.\n\nTakeaway: A positive inotrope raises CO, lowers RAP and raises venous return.",
"w": [
"A higher RAP would mean the heart was emptying less well; an inotrope does the opposite.",
"Lower CO with higher RAP is the picture of a failing ventricle, not one given an inotrope.",
"Lower CO with lower RAP is the picture of volume loss, such as hemorrhage.",
"",
"RAP cannot stay the same: a stronger ventricle draws the atrium down, and venous return must change to match the higher CO."
],
"xp": {
"ask": "The stem gives an inotrope to a patient after a large MI and asks how cardiac output, right atrial pressure and venous return change at the new steady state. It is testing how to read the cardiac and vascular function curves together.",
"core": "The function-curve graph puts two relationships on one set of axes. The cardiac curve shows how much the heart pumps for a given right atrial pressure: the more it is filled, the more it pumps. The venous return curve shows how much blood comes back for a given right atrial pressure: the higher the pressure in the atrium, the less blood flows back into it. The real cardiac output is where the two curves cross, because what the heart pumps must equal what comes back.\n\nAn inotrope only changes the heart, so only the cardiac curve moves, upward. Slide up the venous return curve to the new crossing point and you land at a higher output and a lower right atrial pressure.\n\nIn plain terms: the stronger heart pumps blood out of the atrium faster, the atrial pressure drops, and that lower pressure lets more blood flow back from the veins.",
"pick": [
"This choice gets the cardiac output right but the atrial pressure wrong. It is tempting if you think more blood flowing back must raise atrial pressure. In fact the stronger heart drains the atrium, and the lower pressure is what lets more blood return.",
"This is what a failing heart looks like, and it is tempting because the patient has just had a large MI. But the stem asks what happens after dobutamine, which strengthens the heart and reverses this picture.",
"Lower output with lower atrial pressure is the pattern of losing volume, as in hemorrhage. Nothing in the stem changes blood volume; the drug acts on the heart.",
"",
"No change in atrial pressure is tempting if you only focus on the heart pumping more. But output and return must stay equal, and on these curves a higher output at the same venous return curve always comes with a lower atrial pressure."
]
},
"fig": [
"figs/lib/guyton-curves.svg"
]
},
{
"t": "Lecture 7 · Cardiac & Vascular Function Curves",
"s": "A 19-year-old man is stabbed in the abdomen and loses about 1.5 L of blood. Before any treatment, which change in the function curves best explains his hypotension?",
"c": [
"VR curve shifts left in parallel",
"VR curve rotates counterclockwise",
"Cardiac curve shifts downward",
"Cardiac curve shifts upward",
"VR curve shifts right in parallel"
],
"a": 0,
"e": "Losing 1.5 L of blood lowers the volume in the circulation. The pressure that drives blood back to the heart starts with mean systemic filling pressure (MSFP), the pressure that would exist everywhere in the circulation if the heart stopped. MSFP depends on how full the system is (blood volume) and how tight the veins are (venous tone). Less blood means a lower MSFP.\n\nOn the function-curve graph, MSFP is where the venous return curve hits the x-axis. Lowering it slides the whole venous return curve down and to the left with the same slope, a parallel shift. The cardiac function curve is unchanged, because the heart itself is fine.\n\nThe new crossing point lies lower and to the left: lower cardiac output and lower right atrial pressure. That explains his hypotension and flat neck veins. Volume changes move cardiac output and right atrial pressure in the same direction.\n\nTakeaway: Hemorrhage lowers MSFP and shifts the venous return curve left in parallel: CO and RAP both fall.",
"w": [
"",
"Rotating the VR curve without changing MSFP is what a change in resistance (TPR) does, not a loss of volume.",
"A downward shift of the cardiac curve is a problem with the heart, such as an MI; his heart is healthy.",
"An upward cardiac shift is a stronger heart, which would raise output, not cause hypotension.",
"A rightward VR shift means more volume, as with a transfusion, the opposite of bleeding."
],
"xp": {
"ask": "The stem describes a young man who has lost 1.5 L of blood and asks which change in the function curves explains his low blood pressure. It is testing whether you can tell a volume change from a resistance change or a heart change.",
"core": "Blood returns to the heart because the veins are under some pressure, and that pressure comes from how full they are. If the heart stopped, the pressure would even out everywhere at about 7 mmHg: the mean systemic filling pressure. It is the push that drives venous return.\n\nBleeding empties the system, so that push weakens. On the graph, the venous return curve keeps its slope but slides down and left, because the point where return falls to zero (the mean systemic filling pressure) is now lower.\n\nThe heart has not changed, so its curve stays put. The two curves now cross lower: less blood comes back, so less is pumped out, and the right atrium is emptier. Low output and low atrial pressure together are the signature of volume loss.",
"pick": [
"",
"Rotation is tempting because it is the other way the venous return curve can move. But rotation, with the zero-flow point fixed, comes from a change in arteriolar resistance. Bleeding changes volume, which moves the zero-flow point and shifts the curve in parallel.",
"A lower cardiac curve is tempting because the patient's output is low. But that curve describes the heart's pumping ability, which is normal in a young man after a stab wound. The problem is too little blood coming back.",
"A higher cardiac curve is tempting if you are thinking of the sympathetic response that will follow. The stem asks what explains the hypotension before any treatment, and that is the loss of volume.",
"A rightward shift is the direction mix-up. Adding volume shifts the curve right; losing volume shifts it left."
]
},
"fig": [
"figs/lib/guyton-curves.svg"
]
},
{
"t": "Lecture 7 · Cardiac & Vascular Function Curves",
"s": "A researcher stops the heart of an anesthetized dog and measures the pressure that equalizes throughout the circulation within seconds. Which manipulation would raise this pressure?",
"c": [
"Infusing a pure arteriolar dilator",
"Infusing a negative inotrope",
"Infusing 1 L of whole blood",
"Infusing a venodilator",
"Removing 500 mL of blood"
],
"a": 2,
"e": "When the heart stops, blood stops moving and the pressure quickly evens out throughout the circulation. That equal pressure is the mean systemic filling pressure (MSFP), normally about 7 mmHg. It reflects how full the circulation is compared with its capacity.\n\nMSFP depends on two things: the volume of blood in the system and the tone of the veins, which hold most of that blood. It does not depend on the heart, which has stopped, and it barely depends on the arterioles, which hold only a small fraction of the blood.\n\nSo the way to raise it is to add volume: infusing a litre of whole blood fills the system more and raises the pressure everywhere. Venoconstriction would also raise it. Venodilation and removing blood lower it, and arteriolar dilators and negative inotropes leave it essentially unchanged.\n\nTakeaway: MSFP is set by blood volume and venous tone; adding blood raises it.",
"w": [
"Arteriolar dilators change resistance to venous return, not MSFP, because arterioles hold little blood.",
"A negative inotrope acts on the heart, and the heart is stopped in this experiment; MSFP is unaffected.",
"",
"A venodilator increases venous capacity, so the same blood volume fills the veins less and MSFP falls.",
"Removing blood lowers MSFP."
],
"xp": {
"ask": "The stem stops the heart and measures the pressure that settles throughout the circulation, then asks what would raise it. It is testing what mean systemic filling pressure is and what controls it.",
"core": "Picture the circulation as a closed, stretchy bag filled with blood. With the heart stopped, the pressure inside the bag is the same everywhere. That pressure depends on how much fluid is in the bag and how tight the bag's walls are.\n\nIn the body, most of the blood sits in the veins, so the veins' tone is what matters for the walls. Add more blood and the pressure goes up. Tighten the veins and the pressure goes up. Loosen the veins or take blood out and it goes down.\n\nThe heart and the arterioles do not set this pressure. The heart has stopped, and the arterioles hold only a small share of the blood, so changing their diameter barely changes the overall fullness.",
"pick": [
"An arteriolar dilator is tempting because it powerfully changes blood pressure in a living circulation. But mean systemic filling pressure is about fullness, and arterioles hold too little blood to change it much. Dilating them changes resistance, not filling pressure.",
"A negative inotrope is tempting if you think of the pressure as something the heart produces. With the heart stopped, the pressure comes only from volume and venous tone, so a drug acting on the heart has no effect.",
"",
"A venodilator is tempting because it acts on the veins, which do control this pressure. But dilating them makes room for more blood, so the same volume fills them less and the pressure falls. You need venoconstriction to raise it.",
"Removing blood is the direction mix-up. Taking blood out of the circulation lowers the filling pressure; adding blood raises it."
]
},
"fig": [
"figs/lib/guyton-curves.svg"
]
},
{
"t": "Lecture 7 · Cardiac & Vascular Function Curves",
"s": "A 30-year-old man undergoing knee surgery under spinal anesthesia becomes hypotensive. His central venous pressure falls from 6 to 1 mmHg. Which treatment directly corrects the mechanism of his low cardiac output?",
"c": [
"IV furosemide to cut volume",
"IV nitroglycerin infusion",
"IV metoprolol for rate control",
"IV hydralazine for afterload",
"IV fluid with phenylephrine"
],
"a": 4,
"e": "Spinal anesthesia blocks the sympathetic nerves that leave the spinal cord below the level of the block. Those nerves keep the veins partly constricted. Without them, the veins relax and pool blood, especially in the legs and abdomen. Arterioles in the blocked region also dilate.\n\nRelaxed veins mean lower venous tone, so mean systemic filling pressure falls. On the function-curve graph, the venous return curve shifts down and to the left. Less blood comes back to the heart, so right atrial pressure (seen here as central venous pressure falling from 6 to 1 mmHg) and cardiac output both fall, and blood pressure drops.\n\nThe treatment should directly reverse that mechanism. IV fluid raises blood volume to fill the enlarged venous space, and phenylephrine, an α1 agonist, restores venous and arterial tone. Both raise MSFP and venous return, restoring cardiac output and pressure.\n\nTakeaway: Spinal anesthesia lowers venous tone and MSFP; fluid plus an α1 agonist restores venous return.",
"w": [
"Furosemide would lower blood volume further and worsen the low filling pressure.",
"Nitroglycerin is a venodilator; it would pool even more blood in the veins.",
"Metoprolol slows the heart and weakens contraction, lowering cardiac output further.",
"Hydralazine dilates arterioles and would drop blood pressure further without fixing the low venous return.",
""
],
"xp": {
"ask": "The stem describes low blood pressure and a falling central venous pressure after spinal anesthesia and asks which treatment fixes the cause. It is testing whether you can identify a fall in venous tone and choose therapy that restores venous return.",
"core": "Veins are not passive pipes. Sympathetic nerves keep them partly constricted, which squeezes blood toward the heart. Spinal anesthesia blocks those nerves below the level of the injection, so the veins relax and blood pools in the lower body.\n\nWith the same amount of blood sitting in a larger, relaxed venous system, the pressure driving blood back to the heart falls. Less returns, the right atrium is emptier (central venous pressure drops) and the heart has less to pump, so cardiac output and blood pressure fall.\n\nThe fix has two parts that both raise the filling pressure: give fluid to fill the larger space, and give a vasoconstrictor like phenylephrine to restore the tone the anesthetic took away.",
"pick": [
"Furosemide is tempting if you only see a cardiovascular problem and reach for a common cardiac drug. It removes fluid, which would empty the circulation further and make venous return even worse.",
"Nitroglycerin is tempting if you think of it as a drug that helps the heart. But it dilates veins, which is exactly what the anesthetic already did. It would worsen the pooling.",
"Metoprolol is tempting if a fast heart rate from the low pressure catches your attention. Slowing the heart and weakening its contraction would lower cardiac output further. The heart is not the problem.",
"Hydralazine is tempting if you think of reducing the heart's workload. It dilates arterioles and lowers pressure even more, and does nothing to bring blood back from the pooled veins.",
""
]
},
"fig": [
"figs/lib/guyton-curves.svg"
]
},
{
"t": "Lecture 7 · Cardiac & Vascular Function Curves",
"s": "A 45-year-old man on long-term hemodialysis through a large forearm arteriovenous fistula has a resting cardiac output of 9 L/min. His RAP is normal. Which pair of changes in the function curves best explains these findings?",
"c": [
"Only the VR curve shifts right",
"Both curves move upward",
"Only the cardiac curve shifts up",
"Both curves shift downward",
"VR curve rotates down alone"
],
"a": 1,
"e": "An arteriovenous fistula is a direct connection between an artery and a vein, made in the forearm for hemodialysis access. Blood flowing through it skips the arterioles and capillaries entirely, which adds a very low-resistance path in parallel with the rest of the body. Total peripheral resistance (TPR) falls.\n\nA fall in TPR affects both curves. The venous return curve rotates upward around the same mean systemic filling pressure: blood volume and venous tone are unchanged, so the x-intercept stays put, but with less resistance in the way, more blood returns at every right atrial pressure. The cardiac function curve also shifts up, because lower resistance means lower afterload, so the ventricle ejects more at the same filling pressure.\n\nWith both curves raised, they cross at a much higher cardiac output, while right atrial pressure stays about the same. That fits his resting output of 9 L/min with a normal RAP. Over years, a large fistula can push the heart into high-output heart failure.\n\nTakeaway: Lower TPR (AV fistula, exercise) raises both curves: CO rises with RAP about unchanged.",
"w": [
"Shifting only the VR curve right would mean more volume or venous tone, and it would raise RAP as well as CO.",
"",
"Shifting only the cardiac curve up would raise CO but lower RAP; the fistula changes the vessels too.",
"Both curves shifting down is what higher TPR does, lowering CO.",
"Rotating the VR curve down alone means higher resistance, which would lower CO."
],
"xp": {
"ask": "The stem describes a patient with a large dialysis fistula, a high cardiac output and a normal right atrial pressure, and asks which change in the function curves explains it. It is testing how a fall in total peripheral resistance affects both curves at once.",
"core": "A fistula is a shortcut from artery to vein that bypasses the tiny, high-resistance arterioles. It lowers the body's overall resistance to flow.\n\nThat changes both curves. On the vessel side, blood can get back to the heart more easily, so more returns at any atrial pressure; the curve tilts upward but still hits zero at the same filling pressure, because the amount of blood and the venous tone have not changed. On the heart side, lower resistance means less pressure to pump against, so the heart ejects more at the same filling.\n\nBoth curves move up together, so they meet at a much higher output without much change in atrial pressure. That is exactly the pattern in the stem, and it is also what happens in exercise when muscle arterioles dilate.",
"pick": [
"A rightward venous return shift is tempting because more output needs more return. But that shift comes from more blood volume or venous tone, and it would raise atrial pressure. The fistula changes resistance, not volume.",
"",
"Moving only the cardiac curve is tempting because the heart is pumping more. But an upward cardiac shift alone lowers atrial pressure, and the stem says it is normal. The fistula changes the vessels as well as the heart's afterload.",
"Both curves falling is what a higher resistance does, for example with a vasopressor. It is the opposite of a fistula and would lower output.",
"A downward rotation of the venous return curve also means higher resistance. A fistula lowers resistance, so the curve rotates up."
]
},
"fig": [
"figs/lib/guyton-curves.svg"
]
},
{
"t": "Lecture 7 · Cardiac & Vascular Function Curves",
"s": "A healthy volunteer has a mean systemic filling pressure of 7 mmHg, a right atrial pressure of 2 mmHg and a resistance to venous return of 1.25 mmHg·min/L. After a rapid saline infusion, MSFP rises to 10 mmHg and RAP rises to 3 mmHg. What is the change in venous return?",
"c": [
"From 5 to 7 L/min",
"From 4 to 8 L/min",
"From 5.6 to 4 L/min",
"From 4 to 5.6 L/min",
"From 4 to 10 L/min"
],
"a": 3,
"e": "Venous return is driven by the pressure difference between the small veins (mean systemic filling pressure) and the right atrium, divided by the resistance to venous return: VR = (MSFP − RAP) ÷ RVR. It is Ohm's law applied to the venous side.\n\nBefore the infusion: (7 − 2) ÷ 1.25 = 5 ÷ 1.25 = 4 L/min. After: (10 − 3) ÷ 1.25 = 7 ÷ 1.25 = 5.6 L/min.\n\nThe saline raised MSFP by 3 mmHg, a big increase in the upstream pressure. Right atrial pressure rose too, by 1 mmHg, because the heart received more blood, but the gradient still widened from 5 to 7 mmHg. So venous return, and therefore cardiac output, rose from 4 to 5.6 L/min. This is a parallel shift of the venous return curve to the right, with cardiac output and right atrial pressure both rising.\n\nTakeaway: VR = (MSFP − RAP) ÷ RVR; here 4 → 5.6 L/min.",
"w": [
"From 5 to 7 L/min uses the pressure differences (5 and 7) without dividing by the resistance of 1.25.",
"From 4 to 8 L/min uses MSFP alone after the infusion, ignoring the rise in RAP.",
"From 5.6 to 4 L/min reverses the before and after values.",
"",
"From 4 to 10 L/min divides the new MSFP by 1 and ignores RAP."
],
"xp": {
"ask": "The stem gives the numbers for the venous return equation before and after a saline infusion and asks how venous return changes. It is a calculation question that tests the venous return formula and careful use of every term.",
"core": "Blood flows back to the heart for the same reason water flows downhill: there is a pressure difference. The upstream pressure is the mean systemic filling pressure in the veins; the downstream pressure is the right atrial pressure. Divide that difference by the resistance in the veins and you get the flow coming back.\n\nBefore the saline: 7 minus 2 is 5, divided by 1.25 is 4 L/min. After: 10 minus 3 is 7, divided by 1.25 is 5.6 L/min.\n\nThe saline filled the veins more and raised the upstream pressure by 3, while the atrial pressure only rose by 1, so the gradient widened and more blood returned.",
"pick": [
"This answer forgets to divide by the resistance. The pressure differences are 5 and 7, which look like sensible flows, but the formula divides them by 1.25.",
"This answer ignores the rise in right atrial pressure after the infusion. It is easy to treat the atrial pressure as fixed, but it rose from 2 to 3, so the new gradient is 7, not 8.",
"These are the right two numbers in the wrong order. Venous return was 4 before and 5.6 after; adding volume increases return, it does not decrease it.",
"",
"This uses the new filling pressure of 10 with no atrial pressure and no resistance. Every term in the formula matters: subtract the atrial pressure, then divide by 1.25."
]
},
"fig": [
"figs/lib/guyton-curves.svg"
]
},
{
"t": "Lecture 7 · Cardiac & Vascular Function Curves",
"s": "A 64-year-old man with septic shock is started on norepinephrine, which raises his total peripheral resistance. His contractility and blood volume do not change. Which change is expected at his new operating point?",
"c": [
"Lower CO, similar RAP",
"Higher CO, similar RAP",
"Lower CO, much higher RAP",
"Higher CO, lower RAP",
"Lower CO, much lower RAP"
],
"a": 0,
"e": "Norepinephrine raises total peripheral resistance by constricting arterioles through α1 receptors. The stem says contractility and blood volume do not change, so this is a pure resistance change, and resistance affects both function curves.\n\nOn the vascular side, higher resistance makes it harder for blood to flow back, so the venous return curve rotates downward. Its x-intercept, the mean systemic filling pressure, does not change, because arterioles hold little blood and volume is unchanged. On the heart side, higher resistance means higher afterload, so the ventricle ejects less at the same filling pressure and the cardiac curve shifts down.\n\nBoth curves fall together, so they cross at a lower cardiac output with right atrial pressure about the same. Blood pressure still rises, because MAP = CO × TPR and the rise in resistance outweighs the fall in output, which is why norepinephrine helps in septic shock.\n\nTakeaway: Higher TPR lowers both curves: CO falls with RAP about unchanged.",
"w": [
"",
"Higher CO would need lower resistance or more contractility; norepinephrine raised resistance.",
"A much higher RAP would come from heart failure or extra volume, not from a resistance change that lowers both curves together.",
"Higher CO with lower RAP is the pattern of a positive inotrope, and the stem says contractility did not change.",
"A much lower RAP would come from volume loss; volume is unchanged here."
],
"xp": {
"ask": "The stem raises total peripheral resistance with norepinephrine while holding contractility and volume constant, and asks how cardiac output and right atrial pressure change. It is testing how a resistance change moves both function curves.",
"core": "Total peripheral resistance sits between the arteries and the veins, so it affects both the heart and the venous return.\n\nFor the heart, higher resistance is like a heavier load: the ventricle pumps less at any filling, so its curve drops. For venous return, higher resistance makes it harder for blood to get back, so less returns at any atrial pressure; but the filling pressure that drives it does not change, so the curve tilts down around the same zero point.\n\nBoth curves move down together, so they meet at a lower output while the atrial pressure stays about the same. The blood pressure still goes up because the jump in resistance is bigger than the drop in output.",
"pick": [
"",
"Higher output is tempting because norepinephrine is used to treat shock and its β1 effect can raise contractility. But the stem holds contractility constant, so the only change is higher resistance, which lowers output.",
"A much higher atrial pressure is tempting if you think a heavier load on the heart backs blood up, as in heart failure. With a resistance change, both curves drop together, so atrial pressure stays about the same.",
"Higher output with lower atrial pressure is what an inotrope does. It is tempting if norepinephrine's β1 effect is assumed, but the stem rules that out.",
"A much lower atrial pressure is the pattern of bleeding or venodilation. Norepinephrine does not reduce blood volume, so the atrial pressure does not drop much."
]
},
"fig": [
"figs/lib/guyton-curves.svg"
]
},
{
"t": "Lecture 7 · Cardiac & Vascular Function Curves",
"s": "A 58-year-old man has an acute MI that leaves his left ventricle hypokinetic. Within hours his jugular venous pressure is elevated and his cardiac output is low. Over the next few days, his kidneys retain salt and water. What is the effect of this fluid retention on his operating point?",
"c": [
"CO falls further while RAP falls",
"CO rises and RAP falls to normal",
"CO rises some, RAP rises more",
"CO is unchanged while RAP falls",
"CO falls further while RAP rises"
],
"a": 2,
"e": "This question unfolds in two stages, so take them in order.\n\nFirst, the MI. A hypokinetic left ventricle pumps less at any filling pressure, so the cardiac function curve shifts down. It crosses the venous return curve at a lower cardiac output and a higher right atrial pressure. That fits the low output and raised jugular venous pressure within hours.\n\nSecond, the kidneys respond. Low cardiac output means poor renal perfusion, which activates the renin–angiotensin–aldosterone system and sympathetic nerves, and the kidneys retain salt and water. More blood volume raises mean systemic filling pressure, shifting the venous return curve up and to the right.\n\nThe new crossing point lies on the same depressed cardiac curve, but further up it. Cardiac output recovers somewhat because the weak heart is now filled more, but right atrial pressure rises even more, because a failing heart needs a lot of extra filling to gain a little output. That rising venous pressure is what produces edema and congestion in heart failure.\n\nTakeaway: In heart failure, fluid retention restores some CO but raises RAP much more, causing congestion.",
"w": [
"Fluid retention adds volume, which raises RAP, not lowers it.",
"RAP cannot fall to normal while the cardiac curve is still depressed and volume is rising.",
"",
"CO does not stay unchanged, and RAP rises rather than falls when volume is retained.",
"Adding volume to a failing heart raises CO somewhat (Frank–Starling) rather than lowering it further."
],
"xp": {
"ask": "The stem describes an MI followed days later by fluid retention and asks how the fluid retention moves the operating point. It is testing how the two curves interact in heart failure.",
"core": "Start with the heart attack. A weakened ventricle pumps less at any filling, so its curve drops. Blood backs up and the atrial pressure rises, while output falls.\n\nThe kidneys then sense poor blood flow and hold on to salt and water. More fluid fills the veins more and raises the filling pressure, so the venous return curve shifts up. Blood is pushed into the weak heart harder.\n\nA weak heart still follows the Frank–Starling law, but its curve is flat. Filling it more gets a little more output, but only at the cost of a much higher atrial pressure. The patient gains some output and pays for it with congestion: raised neck veins, edema and, on the left side, fluid in the lungs.",
"pick": [
"Output falling with atrial pressure falling is tempting if you think the retained fluid is lost from the circulation. It stays in the circulation and raises filling pressure, so atrial pressure goes up.",
"Atrial pressure returning to normal is tempting if you think the body's compensation fixes the problem. The heart is still weak, and adding volume to a weak heart can only raise atrial pressure further.",
"",
"Unchanged output is tempting if you think a damaged heart cannot respond to extra filling. It still follows the Frank–Starling law, just weakly, so output rises a little. And atrial pressure rises, not falls.",
"Output falling further is tempting because fluid retention in heart failure is harmful. The harm is congestion from high atrial pressure; output itself improves a little with the extra filling."
]
},
"fig": [
"figs/lib/guyton-curves.svg"
]
},
{
"t": "Lecture 8 · Regulation of Blood Pressure",
"s": "A 68-year-old man is found to have a heart rate of 44/min while shaving with a tight collar. The episodes stop when he wears loose shirts. Which afferent pathway is responsible?",
"c": [
"Aortic arch via CN X",
"Carotid body via CN X",
"Carotid sinus via CN IX",
"Atrial receptors via CN X",
"Aortic body via CN IX"
],
"a": 2,
"e": "The clue is that his slow heart rate happens with a tight collar and stops with loose shirts. Pressure on the side of the neck presses on the carotid sinus, the slight bulge at the start of the internal carotid artery where stretch receptors (baroreceptors) sit.\n\nSqueezing the carotid sinus stretches those receptors, and they cannot tell the difference between stretch from outside and stretch from high blood pressure. They fire more, sending signals up the glossopharyngeal nerve (CN IX) to the nucleus tractus solitarius in the medulla. The medulla responds as it would to a rise in pressure: it increases vagal output and reduces sympathetic output, so the heart slows and vessels dilate. In some older people this reflex is exaggerated, called carotid sinus hypersensitivity, and a tight collar or turning the head can drop the heart rate enough to cause dizziness or fainting.\n\nThe aortic arch baroreceptors use the vagus nerve (CN X), but they are deep in the chest and are not compressed by a collar.\n\nTakeaway: Carotid sinus baroreceptors send their signals in CN IX; neck pressure mimics high BP and slows the heart.",
"w": [
"The aortic arch baroreceptors use CN X, but they lie in the chest and cannot be compressed by a collar.",
"The carotid body is a chemoreceptor that senses low O₂, and its afferents travel in CN IX, not CN X.",
"",
"Atrial receptors sense volume and use CN X, and a collar does not affect them.",
"The aortic body is a chemoreceptor and uses CN X; it senses blood gases, not neck pressure."
],
"fig": [
"figs/crs/bp-baro-arc",
"figs/crs/bp-baro-panels"
],
"xp": {
"ask": "The stem links a slow heart rate to a tight collar and asks which sensor and nerve carry the signal. It is testing the anatomy of the baroreceptor reflex: where the receptors are and which cranial nerve each uses.",
"core": "The body watches blood pressure with stretch receptors in two places: the carotid sinus, at the fork of the carotid artery in the neck, and the aortic arch, in the chest. When pressure rises, the artery wall stretches and the receptors fire more.\n\nThe two sites report through different nerves. The carotid sinus uses the glossopharyngeal nerve (cranial nerve IX); the aortic arch uses the vagus (cranial nerve X). Both report to the same center in the medulla.\n\nA tight collar presses on the carotid sinus from outside. The receptors only sense stretch, so they report a high pressure that is not there. The medulla responds by slowing the heart through the vagus. That is why the problem goes away with loose shirts.",
"pick": [
"The aortic arch is tempting because it is the other major baroreceptor site. But it sits deep in the chest, so a collar cannot press on it. The collar affects the carotid sinus in the neck.",
"The carotid body is tempting because it is right next to the carotid sinus. But it is a chemoreceptor that senses blood oxygen, not stretch, and its nerve is CN IX, not CN X.",
"",
"Atrial receptors are tempting because they also feed into cardiovascular reflexes through the vagus. But they sense how full the atria are, and a collar does not change that.",
"The aortic body is tempting because it pairs with the carotid body as a chemoreceptor. It senses blood gases, not pressure, and it is in the chest, not the neck."
]
}
},
{
"t": "Lecture 8 · Regulation of Blood Pressure",
"s": "A 25-year-old man loses 1 L of blood in a car crash. Within 30 seconds, which set of changes occurs?",
"c": [
"↑ Baroreceptor firing, ↓ HR, ↓ TPR",
"↓ Baroreceptor firing, ↓ HR, ↓ TPR",
"↑ Baroreceptor firing, ↑ HR, ↑ TPR",
"↓ Baroreceptor firing, ↑ HR, ↓ TPR",
"↓ Baroreceptor firing, ↑ HR, ↑ TPR"
],
"a": 4,
"e": "Losing a litre of blood lowers venous return, cardiac output and arterial pressure. The baroreceptor reflex responds within seconds, and you can follow it in three links.\n\nFirst, the sensors. With lower arterial pressure, the carotid sinus and aortic arch are stretched less, so the baroreceptors fire less. Second, the brainstem. Baroreceptor firing normally restrains sympathetic output and supports vagal output; when it falls, the vasomotor center increases sympathetic output and reduces vagal output. Third, the effectors. More sympathetic drive raises heart rate and contractility, which raise cardiac output, and constricts arterioles, which raises total peripheral resistance. Venous constriction also pushes stored blood back toward the heart.\n\nSo the expected pattern is less baroreceptor firing, a faster heart rate and a higher TPR. That is why bleeding patients become tachycardic, pale and cool.\n\nTakeaway: Hypotension → ↓ baroreceptor firing → ↑ sympathetic, ↓ vagal → ↑ HR, ↑ contractility, ↑ TPR.",
"w": [
"Increased baroreceptor firing, a slow heart rate and vasodilation are the response to high pressure, not to blood loss.",
"Firing does fall, but the response is a faster heart rate and higher TPR, not slower and lower.",
"Baroreceptor firing falls, not rises, when pressure drops.",
"Firing falls and heart rate rises, but TPR rises rather than falls as arterioles constrict.",
""
],
"fig": [
"figs/crs/bp-baro-hypo",
"figs/crs/bp-baro-ans"
],
"xp": {
"ask": "The stem describes acute blood loss and asks what the baroreceptor reflex does in the first 30 seconds. It is testing whether you can follow the reflex from the sensor through the brainstem to the heart and vessels.",
"core": "The baroreceptor reflex is a fast pressure thermostat. Stretch receptors in the carotid sinus and aortic arch fire more when pressure rises and less when it falls, and the brainstem adjusts the heart and vessels to push pressure back toward normal.\n\nAfter bleeding, pressure falls, the arteries stretch less and the receptors fire less. The brainstem reads that as low pressure and turns up the sympathetic nerves and turns down the vagus.\n\nThe sympathetic nerves then speed up the heart, make it squeeze harder and tighten the arterioles. Faster, stronger beats raise output; tighter arterioles raise resistance. Both push blood pressure back up.",
"pick": [
"This is the reflex to high blood pressure, and it is tempting if you picture the receptors reacting strongly to an emergency. Bleeding lowers pressure, which reduces stretch and firing.",
"This gets the sensor right but the response wrong. Less firing tells the brainstem pressure is low, so it speeds the heart and tightens the vessels, not the reverse.",
"Rising receptor firing is tempting if you think any big change excites the receptors. They respond to stretch, and low pressure means less stretch, so firing falls.",
"This gets the first two right but not the resistance. Sympathetic nerves constrict arterioles, raising resistance. Lower resistance would drop pressure further.",
""
]
}
},
{
"t": "Lecture 8 · Regulation of Blood Pressure",
"s": "A 70-year-old man with chronic hypertension has a stable blood pressure of 165/95 mmHg despite intact baroreceptors. Why don't his baroreceptors lower his pressure toward normal?",
"c": [
"They reset to the new level",
"They are no longer stretched",
"They detect only hypotension",
"They send no signals to the NTS",
"They raise sympathetic outflow"
],
"a": 0,
"e": "Baroreceptors are excellent at correcting sudden changes in blood pressure, such as standing up or a brief surge, but they cannot hold blood pressure down over weeks.\n\nThe reason is adaptation. When pressure stays high for a few days, the baroreceptors reset: their firing settles back toward baseline at the new, higher pressure. From then on they treat that pressure as normal and defend it, correcting any changes around 165/95 rather than pulling it back toward 120/80. In long-standing hypertension the arterial walls may also stiffen, which further dulls the receptors.\n\nThat is why long-term blood pressure is controlled by the kidneys rather than the nervous system. The kidneys adjust blood volume through sodium and water excretion, guided by the renin–angiotensin–aldosterone system and ANP, and that is where most antihypertensive drugs work.\n\nTakeaway: Baroreceptors reset to a sustained pressure within days, so they control short-term, not long-term, BP.",
"w": [
"",
"His arteries are still stretched, and more than normal; the receptors have adapted to that level.",
"Baroreceptors respond to both rises and falls in pressure, not only hypotension.",
"The receptors still send signals; they have simply reset their baseline.",
"If they raised sympathetic outflow they would make his pressure higher, but they are responding to their reset baseline, not driving the hypertension."
],
"fig": [
"figs/crs/bp-short-long"
],
"xp": {
"ask": "The stem describes long-standing hypertension with working baroreceptors and asks why they do not bring the pressure down. It is testing the difference between short-term and long-term blood pressure control.",
"core": "Baroreceptors behave like a thermostat that slowly forgets its setting. They react strongly to quick changes, so if you stand up and your pressure drops, they correct it within seconds. But if pressure stays at a new level for a few days, their firing drifts back toward baseline at that level. They then treat the new pressure as normal.\n\nSo in chronic hypertension the receptors are not broken. They are defending the wrong target.\n\nThat is why long-term pressure is set by the kidneys, which adjust blood volume by changing how much salt and water they excrete. Hormones such as angiotensin II, aldosterone and ANP guide that process, and they are the targets of most blood pressure drugs.",
"pick": [
"",
"This is tempting if you think the receptors have stopped responding because nothing is stretching them. But high pressure stretches the arteries more, not less. The receptors have adjusted their baseline to that stretch.",
"Responding only to hypotension is tempting because the baroreflex is often taught as a defense against fainting. It responds in both directions, to rises and falls, but around a baseline that resets over days.",
"This is tempting if you think the receptors have failed completely. They still fire and still reach the brainstem; they simply report the high pressure as normal.",
"This is tempting if you think the baroreceptors are causing his hypertension. They are not driving it; they have adapted to it, which is why they no longer correct it."
]
}
},
{
"t": "Lecture 8 · Regulation of Blood Pressure",
"s": "A 60-year-old man with COPD has a PaO2 of 50 mmHg. Through peripheral chemoreceptors, which change in sympathetic activity and blood pressure is expected?",
"c": [
"Sympathetic down, pressure down",
"Sympathetic up, pressure up",
"Sympathetic up, pressure down",
"Sympathetic down, pressure up",
"No change in either"
],
"a": 1,
"e": "The peripheral chemoreceptors are the carotid bodies, at the carotid bifurcation, and the aortic bodies, near the aortic arch. Their main stimulus is a low arterial oxygen pressure. They respond strongly once PaO2 falls below about 60 mmHg, and this man's PaO2 is 50.\n\nTheir main job is to drive breathing, but they also act on the vasomotor center in the medulla. They excite its pressor area and cardioaccelerator zone, which raises sympathetic outflow. More sympathetic drive constricts arterioles (higher TPR) and increases heart rate and contractility (higher cardiac output), so arterial pressure rises.\n\nThis reflex makes sense: when the blood carries too little oxygen, raising pressure and output helps deliver what oxygen there is to the tissues.\n\nTakeaway: Hypoxemia (PaO2 < 60 mmHg) activates peripheral chemoreceptors, raising sympathetic tone and blood pressure.",
"w": [
"Chemoreceptor stimulation raises, not lowers, sympathetic activity.",
"",
"Higher sympathetic activity constricts arterioles and raises output, so pressure rises rather than falls.",
"Lower sympathetic activity would not raise blood pressure through this reflex.",
"A PaO2 of 50 mmHg is well below the threshold of about 60 mmHg, so the chemoreceptors are strongly activated."
],
"fig": [
"figs/crs/bp-chemo"
],
"xp": {
"ask": "The stem gives a man with COPD and a PaO2 of 50 mmHg and asks what his peripheral chemoreceptors do to sympathetic activity and blood pressure. It is testing the cardiovascular side of the chemoreceptor reflex.",
"core": "The carotid and aortic bodies are oxygen sensors. They stay fairly quiet while arterial oxygen is normal and fire strongly once it drops below about 60 mmHg.\n\nTheir best-known effect is to make you breathe more. But they also talk to the part of the brainstem that controls the circulation. They switch on the pressor and cardioaccelerator areas, which turn up the sympathetic nerves.\n\nMore sympathetic drive tightens the arterioles and makes the heart beat faster and harder, so blood pressure rises. The point is to push more blood, carrying what little oxygen there is, to the tissues.",
"pick": [
"Lower sympathetic activity and lower pressure is the response to high pressure through the baroreceptors. It is tempting if the two reflexes get mixed up. Chemoreceptors react to low oxygen by raising sympathetic drive.",
"",
"This gets the sympathetic change right but not its result. More sympathetic drive constricts vessels and strengthens the heart, which raises pressure, not lowers it.",
"This combination does not fit together. Lower sympathetic activity could not raise blood pressure through this reflex.",
"No change is tempting if you think the chemoreceptors only control breathing, or that a PaO2 of 50 is not low enough. It is below the 60 mmHg threshold, and the chemoreceptors also drive the vasomotor center."
]
}
},
{
"t": "Lecture 8 · Regulation of Blood Pressure",
"s": "A 55-year-old woman with heart failure is started on a drug. Over the next week her plasma renin rises, angiotensin I rises, angiotensin II falls and aldosterone falls. Which drug was started?",
"c": [
"Enalapril",
"Losartan",
"Spironolactone",
"Metoprolol",
"Hydrochlorothiazide"
],
"a": 0,
"e": "Each drug that acts on the renin–angiotensin–aldosterone system leaves a different hormone fingerprint, so read the four changes as clues.\n\nAngiotensin I rising while angiotensin II falls means the conversion between them is blocked, and that conversion is done by angiotensin-converting enzyme (ACE). Angiotensin II normally feeds back to suppress renin release, so when it falls, renin rises, producing even more angiotensin I. Angiotensin II also stimulates aldosterone secretion, so aldosterone falls. That pattern is an ACE inhibitor: enalapril.\n\nCompare the others. An ARB such as losartan blocks the angiotensin II receptor, so angiotensin II itself rises. Spironolactone blocks the aldosterone receptor, so aldosterone levels rise. Metoprolol reduces renin release through β1 blockade, so renin falls. A thiazide lowers volume, which raises renin, angiotensin II and aldosterone together.\n\nTakeaway: ↑ renin, ↑ Ang I, ↓ Ang II, ↓ aldosterone = ACE inhibitor.",
"w": [
"",
"Losartan blocks the Ang II receptor, so Ang II rises rather than falls.",
"Spironolactone blocks the aldosterone receptor, so aldosterone rises rather than falls.",
"Metoprolol lowers renin release by blocking β1 receptors on JG cells, so renin would fall.",
"Hydrochlorothiazide lowers volume and raises renin, Ang II and aldosterone together."
],
"fig": [
"figs/lib/raas-cascade.svg",
"figs/crs/bp-raas-drugs",
"figs/crs/bp-raas-hack"
],
"xp": {
"ask": "The stem gives a set of hormone changes after a new drug and asks which drug it was. It is testing how each RAAS drug changes the levels of the hormones above and below the point it blocks.",
"core": "The renin–angiotensin–aldosterone system is a chain: renin makes angiotensin I, ACE turns angiotensin I into angiotensin II, and angiotensin II acts on its receptor to raise blood pressure and release aldosterone. Angiotensin II also tells the kidney to release less renin.\n\nWhen a drug blocks one link, everything before the block piles up and everything after it falls. Block ACE and angiotensin I piles up while angiotensin II falls. With less angiotensin II, the brake on renin is released, so renin rises too, and with less angiotensin II, aldosterone falls.\n\nThat exact pattern, renin and angiotensin I up, angiotensin II and aldosterone down, points to an ACE inhibitor.",
"pick": [
"",
"Losartan is tempting because ARBs are used in heart failure and also raise renin. But they block the receptor, not the enzyme, so angiotensin II keeps being made and actually rises. The stem says angiotensin II fell.",
"Spironolactone is tempting because it is a heart failure drug that acts on this system. But it blocks aldosterone's receptor at the end of the chain, so aldosterone levels rise. The stem says aldosterone fell.",
"Metoprolol is tempting because β-blockers do lower aldosterone and angiotensin II. But they do it by lowering renin release, so renin would fall, not rise.",
"A thiazide is tempting because it is a common blood pressure drug. But by lowering volume it activates the whole system, raising renin, angiotensin II and aldosterone together."
]
}
},
{
"t": "Lecture 8 · Regulation of Blood Pressure",
"s": "A 72-year-old man with hypertension and peripheral artery disease is started on lisinopril. A week later his serum creatinine has risen from 1.1 to 2.6 mg/dL. Imaging is most likely to show which finding?",
"c": [
"Unilateral stenosis with a normal kidney",
"Bilateral ureteral obstruction",
"Polycystic kidneys",
"Bilateral renal artery stenosis",
"Normal renal arteries"
],
"a": 3,
"e": "A creatinine that jumps from 1.1 to 2.6 mg/dL within a week of starting an ACE inhibitor means his glomerular filtration rate fell sharply. That only happens when GFR was depending on angiotensin II.\n\nIn a normal kidney, glomerular filtration pressure is maintained by autoregulation of the afferent arteriole. When a renal artery is narrowed, the pressure reaching the glomerulus is low, and the kidney protects filtration by having angiotensin II constrict the efferent arteriole, the vessel leaving the glomerulus. That raises the pressure inside the glomerulus, like partly closing a tap downstream. An ACE inhibitor removes angiotensin II, the efferent arteriole relaxes, glomerular pressure falls and GFR drops.\n\nIf only one kidney is affected, the healthy kidney keeps total GFR near normal and creatinine barely moves. A large rise in creatinine means both kidneys depend on angiotensin II: bilateral renal artery stenosis, which is common in older patients with widespread atherosclerosis such as peripheral artery disease.\n\nTakeaway: An abrupt creatinine rise on an ACE inhibitor suggests bilateral renal artery stenosis.",
"w": [
"With one normal kidney, the healthy kidney keeps total GFR up and creatinine rises little.",
"Ureteral obstruction would not be triggered by starting an ACE inhibitor.",
"Polycystic kidney disease does not explain a sudden drop in GFR after an ACE inhibitor.",
"",
"With normal renal arteries, glomerular pressure does not depend on Ang II, and creatinine would barely change."
],
"fig": [
"figs/lib/raas-cascade.svg",
"figs/crs/bp-ras-tx",
"figs/crs/bp-ras-zones"
],
"xp": {
"ask": "The stem describes a sharp rise in creatinine a week after starting an ACE inhibitor in an older man with vascular disease, and asks what imaging will show. It is testing why some kidneys depend on angiotensin II to filter.",
"core": "The glomerulus filters because the blood inside it is under pressure. That pressure sits between two arterioles: the afferent one bringing blood in and the efferent one taking it out. Squeeze the efferent arteriole and pressure backs up into the glomerulus, keeping filtration going.\n\nWhen a renal artery is narrowed, less pressure reaches the glomerulus. The kidney compensates by using angiotensin II to squeeze the efferent arteriole. Filtration is now being held up by angiotensin II.\n\nAn ACE inhibitor takes that support away, glomerular pressure falls and filtration drops. If one kidney is healthy, it makes up the difference and creatinine barely changes. A big rise means both kidneys were relying on angiotensin II, so both renal arteries are narrowed.",
"pick": [
"Unilateral stenosis is tempting because it is the classic cause of renovascular hypertension. But with one normal kidney, the healthy side keeps total filtration up, and creatinine would hardly change. A big rise needs both kidneys affected.",
"Ureteral obstruction is tempting because it raises creatinine. But it has nothing to do with starting an ACE inhibitor. The timing points to the drug removing angiotensin II support.",
"Polycystic kidneys are tempting as a common cause of kidney disease and hypertension. But they do not explain a sudden drop in filtration triggered by a new ACE inhibitor.",
"",
"Normal renal arteries are tempting if you assume a small creatinine rise on ACE inhibitors is always expected. A small rise is; a jump from 1.1 to 2.6 is not, and it means the kidneys depended on angiotensin II."
]
}
},
{
"t": "Lecture 8 · Regulation of Blood Pressure",
"s": "A 45-year-old woman receives a rapid 2 L saline infusion. Which hormone change helps return her blood volume to normal?",
"c": [
"ANP falls, renin rises",
"ANP rises, renin falls",
"ANP rises, renin rises",
"ANP falls, aldosterone rises",
"Renin rises, ADH rises"
],
"a": 1,
"e": "A rapid 2 L saline infusion expands blood volume. Much of that extra volume ends up in the veins and returns to the heart, stretching the atria.\n\nStretched atrial myocytes release atrial natriuretic peptide (ANP). ANP works to get rid of the extra volume: it dilates arterioles and veins, increases glomerular filtration and makes the kidneys excrete more sodium and water (natriuresis and diuresis), and it suppresses renin and aldosterone. At the same time, the larger volume and higher renal perfusion pressure directly reduce renin release from the juxtaglomerular cells.\n\nSo the expected pattern is ANP up and renin down. The renin–angiotensin–aldosterone system, which conserves volume, is switched off, and ANP, which sheds volume, is switched on.\n\nTakeaway: Volume expansion stretches the atria: ANP rises, renin and aldosterone fall, and the kidneys excrete the extra salt and water.",
"w": [
"ANP falling and renin rising is the response to volume loss, not to a saline load.",
"",
"ANP rises, but renin falls rather than rises, because the extra volume raises renal perfusion and ANP suppresses renin.",
"Falling ANP and rising aldosterone would conserve volume, the opposite of what is needed after an infusion.",
"Rising renin and ADH would retain more water, which is the response to low volume."
],
"fig": [
"figs/lib/raas-cascade.svg",
"figs/crs/bp-anp",
"figs/crs/bp-anp-steps"
],
"xp": {
"ask": "The stem expands blood volume with a fast saline infusion and asks which hormone changes help bring volume back to normal. It is testing the opposite roles of ANP and the renin–angiotensin–aldosterone system.",
"core": "The body has two sets of hormones for volume. One set holds on to salt and water when volume is low: renin, angiotensin II, aldosterone and ADH. The other gets rid of salt and water when volume is high: ANP.\n\nANP comes from the atria, and the signal for its release is stretch. A big saline infusion fills the veins, more blood returns to the heart and the atria stretch, so ANP is released. ANP relaxes blood vessels, makes the kidneys excrete more sodium and water, and turns down renin and aldosterone.\n\nSo after volume expansion, ANP goes up and renin goes down: the shedding system is on and the conserving system is off.",
"pick": [
"This is the pattern after blood loss, when the body needs to save volume. It is tempting if the two systems are mixed up. After a saline load the body needs to get rid of volume.",
"",
"This gets ANP right but not renin. It is tempting if you think every hormone rises when blood pressure changes. The extra volume and the ANP both suppress renin.",
"This is another volume-conserving pattern, tempting for the same reason as choice A. After an infusion, ANP rises and aldosterone falls.",
"This combination conserves water and salt, the response to dehydration or blood loss. After a saline load, renin and ADH fall."
]
}
},
{
"t": "Lecture 8 · Regulation of Blood Pressure",
"s": "A 40-year-old man has a low-sodium diet for two weeks. Which signal at the kidney increases renin release?",
"c": [
"More stretch of the afferent arteriole",
"More ANP acting on JG cells",
"Less NaCl sensed at the macula densa",
"Less β1 stimulation of JG cells",
"More Ang II acting on JG cells"
],
"a": 2,
"e": "Renin is the first, rate-limiting step of the renin–angiotensin–aldosterone system, and the juxtaglomerular (JG) cells of the afferent arteriole release it in response to three signals: low renal perfusion pressure, sympathetic stimulation through β1 receptors, and low sodium chloride at the macula densa.\n\nThe macula densa is a patch of specialized cells in the distal tubule, right next to the JG cells. It senses how much NaCl is flowing past. On a low-sodium diet, less NaCl is filtered and less reaches the macula densa, so it signals the neighboring JG cells to release more renin. Renin starts the chain that produces angiotensin II and aldosterone, and aldosterone makes the kidney reabsorb more sodium, conserving what little is being eaten.\n\nThe other choices would all suppress renin: more stretch of the afferent arteriole (higher perfusion pressure), more ANP, less β1 stimulation and more angiotensin II (negative feedback).\n\nTakeaway: Less NaCl at the macula densa signals JG cells to release renin.",
"w": [
"More stretch of the afferent arteriole means higher perfusion pressure, which reduces renin release.",
"ANP suppresses renin release.",
"",
"β1 stimulation increases renin; less β1 stimulation would reduce it.",
"Angiotensin II inhibits renin release by negative feedback."
],
"fig": [
"figs/lib/raas-cascade.svg",
"figs/crs/bp-md-jg",
"figs/crs/bp-raas"
],
"xp": {
"ask": "The stem puts a man on a low-sodium diet and asks which signal at the kidney raises renin. It is testing the three triggers for renin release and how the macula densa works.",
"core": "Renin is released by the juxtaglomerular cells in the wall of the afferent arteriole. They listen for three signals that mean “the body needs more volume”: low pressure in the afferent arteriole, sympathetic nerves acting on β1 receptors, and a low salt signal from the macula densa.\n\nThe macula densa sits in the distal tubule, touching the JG cells. It measures how much sodium chloride is flowing past it. Less salt in the diet means less salt filtered and less reaching the macula densa, so it tells the JG cells to release renin.\n\nThe resulting rise in angiotensin II and aldosterone makes the kidney hold on to sodium, which is exactly what you want when there is little sodium coming in.",
"pick": [
"More stretch is tempting because stretch is the signal for ANP release from the atria. At the kidney, more stretch of the afferent arteriole means higher perfusion pressure, and that turns renin down.",
"ANP is tempting because it is closely linked to renin as its opposite. But ANP suppresses renin; it does not stimulate it.",
"",
"Less β1 stimulation is the direction mix-up. Sympathetic β1 activity is one of the triggers for renin release, so less of it would lower renin.",
"More angiotensin II is tempting because it is the product of renin. But angiotensin II feeds back to inhibit renin release, which is why ACE inhibitors make renin rise."
]
}
},
{
"t": "Lecture 9 · ECG Essentials Part 1",
"s": "A 66-year-old man with end-stage renal disease misses two dialysis sessions. His ECG shows tall, narrow T waves and a widening QRS. Which change in his myocytes best explains the QRS change?",
"c": [
"Hyperpolarization of the resting potential",
"A prolonged plateau from more Ca²⁺ influx",
"Faster AV nodal conduction from vagal withdrawal",
"Delayed repolarization of the papillary muscles",
"Na⁺ channel inactivation at a less negative rest"
],
"a": 4,
"e": "Missing dialysis lets potassium build up in the blood. The ECG shows the classic progression of hyperkalemia: tall, narrow T waves first, then a widening QRS as the level climbs. The question asks why the QRS widens.\n\nA ventricular myocyte's resting potential is set mainly by the potassium gradient across its membrane. When extracellular K⁺ rises, the gradient shrinks, less K⁺ leaves the cell at rest and the resting potential becomes less negative, say −75 instead of −90 mV. That sounds like it would make the cell easier to fire, but fast Na⁺ channels inactivate when the membrane sits partly depolarized: their h gates close and stay closed. With fewer Na⁺ channels available, Phase 0 rises more slowly and less steeply, so each cell excites its neighbor more slowly. Slower conduction through the ventricles stretches out ventricular depolarization, and the QRS widens.\n\nThe peaked T waves come earlier for a different reason: high extracellular K⁺ increases K⁺ conductance and speeds repolarization. Severe hyperkalemia can progress to a sine-wave pattern and ventricular fibrillation, which is why it is treated urgently with IV calcium to stabilize the membrane.\n\nTakeaway: Hyperkalemia depolarizes the resting potential, inactivates Na⁺ channels, slows conduction and widens the QRS.",
"w": [
"High K⁺ makes the resting potential less negative, not hyperpolarized; hyperpolarization is what low K⁺ does.",
"Calcium influx is not increased by hyperkalemia, and a longer plateau would lengthen the QT, not widen the QRS.",
"AV nodal conduction affects the PR interval, not the width of the QRS.",
"Delayed papillary muscle repolarization produces U waves, a sign of hypokalemia, not a wide QRS.",
""
],
"fig": [
"figs/lib/ventricular-ap-currents.svg",
"figs/crs/ecg-twave"
],
"xp": {
"ask": "The stem describes a dialysis patient with peaked T waves and a widening QRS, which points to hyperkalemia. The question asks what is happening in the heart cells to widen the QRS.",
"core": "A cell's resting voltage depends on potassium leaking out. When there is more potassium outside the cell, less of it leaks out, so the inside does not get as negative. The resting voltage creeps up toward zero.\n\nThat matters because of the fast sodium channels. They are ready to fire only when the cell rests at a strongly negative voltage. At a partly depolarized resting voltage, many of them slip into their inactivated state and cannot open. With fewer sodium channels, the upstroke of each action potential is slower, so the electrical wave travels through the ventricles more slowly. A slower wave takes longer to finish, and on the ECG that shows up as a wider QRS.\n\nSo, counterintuitively, a cell that sits closer to threshold actually conducts worse, because its sodium channels are partly out of action.",
"pick": [
"Hyperpolarization is tempting because potassium is the ion behind the resting potential. But the direction is reversed: more potassium outside means a less negative resting voltage. Hyperpolarization happens with low potassium.",
"A longer plateau is tempting if you link electrolyte problems with calcium. Hyperkalemia does not increase calcium entry, and a longer plateau would show as a longer QT, not a wider QRS.",
"Faster AV conduction is tempting if you look for something affecting conduction. But AV conduction sets the PR interval. A wider QRS means conduction within the ventricles is slow.",
"Papillary muscle repolarization is tempting because it explains another potassium-related wave. That is the U wave of hypokalemia, the opposite problem.",
""
]
}
},
{
"t": "Lecture 9 · ECG Essentials Part 1",
"s": "An ECG is recorded at standard settings. The QT interval measures 11 small squares and the R-R interval 20 small squares. Which statement is correct?",
"c": [
"QT is 0.22 s and heart rate is 150/min",
"QT is 2.2 s and heart rate is 30/min",
"QT is 0.44 s and heart rate is 75/min",
"QT is 0.44 s and heart rate is 150/min",
"QT is 0.11 s and heart rate is 75/min"
],
"a": 2,
"e": "ECG paper is a time grid. At the standard speed of 25 mm/s, each small square (1 mm) is 0.04 s and each large square (5 small squares) is 0.20 s. So converting squares to time just means multiplying.\n\nThe QT interval is 11 small squares: 11 × 0.04 = 0.44 s.\n\nHeart rate comes from the R-R interval. The R-R interval is 20 small squares, which is 20 × 0.04 = 0.80 s per beat. There are 60 s in a minute, so the rate is 60 ÷ 0.80 = 75/min. The quick shortcut gives the same answer: 1500 ÷ number of small squares = 1500 ÷ 20 = 75/min (or 300 ÷ large squares = 300 ÷ 4 = 75).\n\nA QT of 0.44 s at a heart rate of 75 is at the upper edge of normal (the lecture gives 0.25–0.43 s), so it is slightly prolonged.\n\nTakeaway: Small square = 0.04 s; QT = 11 × 0.04 = 0.44 s; rate = 1500 ÷ 20 = 75/min.",
"w": [
"0.22 s uses 0.02 s per small square, which is the value at 50 mm/s, not at standard speed; and 150/min halves the R-R interval.",
"2.2 s multiplies by 0.2 (a large square) instead of 0.04, and 30/min uses the wrong rate formula.",
"",
"The QT is right, but 150/min would need an R-R interval of 10 small squares, not 20.",
"0.11 s treats each small square as 0.01 s; the rate of 75 is right."
],
"fig": [
"figs/lib/ecg-rhythm-gallery.svg",
"figs/crs/ecg-paper",
"figs/crs/ecg-qt-rr"
],
"xp": {
"ask": "The stem gives two measurements in small squares and asks you to convert them into a QT interval and a heart rate. It is testing whether you know what one small square represents at standard paper speed.",
"core": "ECG paper moves at 25 mm per second. One small square is 1 mm, so it takes 1/25 of a second, which is 0.04 s. A large square is five small ones, so 0.20 s.\n\nTo get the QT interval, multiply its length in small squares by 0.04: eleven squares is 0.44 s.\n\nTo get the heart rate, find how long one beat lasts, the R-R interval: twenty squares is 0.80 s. Divide a minute by that: 60 ÷ 0.8 = 75 beats per minute. The shortcut 1500 divided by the number of small squares gives the same number, because there are 1500 small squares in a minute.",
"pick": [
"This halves both answers, which happens if you use 0.02 s per small square. That is the value when paper runs at 50 mm/s. At standard speed each small square is 0.04 s.",
"This multiplies by 0.2, the length of a large square, instead of a small one. Eleven small squares is a little over two large squares, so 0.44 s, not 2.2 s.",
"",
"This gets the QT right and doubles the rate. It happens if you use 300 ÷ 2 instead of counting large squares correctly. Twenty small squares is four large squares, so 300 ÷ 4 = 75.",
"This treats a small square as 0.01 s. At 25 mm/s each 1 mm square is 0.04 s, so eleven squares is 0.44 s."
]
}
},
{
"t": "Lecture 9 · ECG Essentials Part 1",
"s": "A patient's QRS is tall and upright in lead I and nearly equally positive and negative in aVF. Where does the mean QRS vector point?",
"c": [
"Close to +90°",
"Close to +120°",
"Close to −90°",
"Close to +180°",
"Close to 0°"
],
"a": 4,
"e": "The QRS axis is the average direction of ventricular depolarization in the frontal plane. You can find it from two limb leads using one rule: a lead records an upright deflection when the wave moves toward its positive pole, a downward deflection when it moves away, and an isoelectric (equally up and down) complex when the wave moves at right angles to it.\n\nStart with aVF, which looks from +90°, straight down. Its QRS is isoelectric, so the mean vector must be perpendicular to aVF, pointing either to 0° or to 180°. Then look at lead I, which looks from 0°, the patient's left. Its QRS is tall and upright, so the vector is pointing toward lead I's positive pole, at 0°, not away from it toward 180°.\n\nSo the axis is close to 0°, within the normal range (−30° to +90°).\n\nTakeaway: Isoelectric in a lead = axis perpendicular to it; positive in lead I decides between 0° and 180°.",
"w": [
"An axis near +90° would make aVF strongly positive and lead I isoelectric, the reverse of this ECG.",
"An axis near +120° would make lead III strongly positive and lead I negative.",
"An axis near −90° would make aVF strongly negative, not isoelectric.",
"An axis near 180° would make lead I strongly negative; here lead I is tall and upright.",
""
],
"fig": [
"figs/lib/ecg-axis.svg",
"figs/crs/ecg-einthoven",
"figs/crs/ecg-deflection"
],
"xp": {
"ask": "The stem gives the QRS appearance in two leads and asks for the direction of the mean QRS vector. It is testing the rule that links a lead's deflection to the direction of the electrical wave.",
"core": "Each limb lead looks at the heart from a fixed angle: lead I from the left (0°), aVF from below (+90°), and so on. A wave of depolarization heading toward a lead looks like an upward spike; heading away, a downward spike; and passing across it at right angles, a little up and a little down, called isoelectric.\n\nUse the isoelectric lead first, because it tells you the vector is at right angles to it. aVF is at +90°, so the vector must lie along the 0°–180° line. Then use a positive lead to choose the end: lead I at 0° is strongly upright, so the vector points toward 0°.\n\nThe answer is an axis of about 0°, inside the normal range.",
"pick": [
"+90° is tempting because aVF is the lead at +90°. But an isoelectric aVF means the vector is at right angles to it, not along it. If the axis were +90°, aVF would be the tallest lead.",
"+120° is tempting if you think of a right-shifted axis. That would make lead I negative and lead III strongly positive, which does not match a tall lead I.",
"−90° is tempting if aVF's small complex is read as negative. Isoelectric means equal up and down, which places the vector at right angles to aVF, not pointing away from it.",
"180° is tempting because an isoelectric aVF allows either 0° or 180°. Lead I decides it: a vector at 180° would point away from lead I and make it negative, but lead I is tall and upright.",
""
]
}
},
{
"t": "Lecture 9 · ECG Essentials Part 1",
"s": "A 63-year-old woman has 2 hours of chest pain. ST elevation is present in V1–V4. Which region of the heart is injured?",
"c": [
"Septum and anterior wall",
"The inferior wall only",
"The lateral wall alone",
"The right atrial wall",
"The true posterior wall only"
],
"a": 0,
"e": "ST elevation in a group of leads means acute injury in the part of the heart those leads face. So the task is to know which wall each precordial lead views.\n\nThe chest leads run across the front of the chest from right to left. V1 and V2, beside the sternum, look at the interventricular septum. V3 and V4, over the front of the heart, look at the anterior wall of the left ventricle. V5 and V6, further round toward the armpit, look at the lateral wall. The limb leads II, III and aVF look at the inferior wall, and I and aVL at the high lateral wall.\n\nST elevation in V1–V4 therefore means the septum and anterior wall are injured: an anteroseptal STEMI, usually caused by occlusion of the left anterior descending (LAD) artery, which supplies both regions.\n\nTakeaway: V1–V2 septum, V3–V4 anterior, V5–V6 lateral; ST elevation in V1–V4 = anteroseptal STEMI (LAD).",
"w": [
"",
"The inferior wall is seen by II, III and aVF, not the chest leads.",
"The lateral wall is seen by V5–V6 and I and aVL; V1–V4 are further to the right.",
"Standard 12-lead ECGs do not localize right atrial injury with V1–V4 ST elevation.",
"A true posterior MI usually shows ST depression in V1–V3 (a mirror image), not ST elevation."
],
"fig": [
"figs/crs/ecg-precordial",
"figs/crs/ecg-stemi"
],
"xp": {
"ask": "The stem gives ST elevation in V1–V4 and asks which part of the heart is injured. It is testing which leads look at which wall of the heart.",
"core": "Each ECG lead is like a camera pointed at one part of the heart. When a region is injured, the leads facing it show ST elevation.\n\nThe chest leads sweep across the front of the heart from right to left. V1 and V2 sit beside the breastbone and face the septum, the wall between the ventricles. V3 and V4 face the front (anterior) wall. V5 and V6, near the armpit, face the side (lateral) wall. The limb leads II, III and aVF look up from below at the inferior wall.\n\nST elevation from V1 to V4 covers the septum and the anterior wall together. Both are supplied by the left anterior descending artery, so this pattern usually means that artery is blocked.",
"pick": [
"",
"The inferior wall is tempting because it is the other very common STEMI territory. But it is seen by the limb leads II, III and aVF, not by the chest leads.",
"The lateral wall is tempting because the chest leads include lateral leads. Those are V5 and V6; V1 to V4 lie to their right and face the septum and front wall.",
"The right atrium is tempting if you think V1, near the right side of the sternum, looks at the right heart. On a standard ECG, ST elevation in V1–V4 points to the septum and anterior left ventricle.",
"The posterior wall is tempting because it lies behind V1–V3. But a posterior MI shows up as the mirror image in those leads, ST depression with tall R waves, not ST elevation."
]
}
},
{
"t": "Lecture 9 · ECG Essentials Part 1",
"s": "During an exercise stress test, a 55-year-old man develops chest pain. His ST segments become depressed in V4–V6 and recover with rest. Why is the ST segment depressed?",
"c": [
"Injury current from ischemic tissue",
"Faster repolarization from high K⁺",
"Slowed conduction through the AV node",
"Unmasking of atrial repolarization",
"Necrosis of the full ventricular wall"
],
"a": 0,
"e": "During the stress test, the man's heart works harder and needs more oxygen than his narrowed coronary arteries can deliver. The innermost layer of the ventricular wall, the subendocardium, suffers first: it is furthest from the epicardial coronary arteries and is squeezed hardest during systole.\n\nIschemic myocytes cannot keep their ion pumps running normally, so they stay partly depolarized. During the ST segment, healthy myocytes are fully depolarized at their plateau, but the ischemic ones are not quite in step. That mismatch makes current flow between the injured and healthy tissue: an injury current. Depending on where the injured tissue is relative to the recording lead, it shifts the ST segment. With subendocardial ischemia, the shift seen by the overlying leads is downward: ST depression. Here it appears in V4–V6 and resolves with rest because blood supply catches up with demand.\n\nWhen injury goes through the whole wall (transmural), as in a STEMI from a total occlusion, the injury current points the other way and the leads facing it show ST elevation.\n\nTakeaway: Demand ischemia of the subendocardium produces an injury current that depresses the ST segment.",
"w": [
"",
"High K⁺ causes peaked T waves and a wide QRS, not exercise-induced ST depression that resolves with rest.",
"AV nodal conduction affects the PR interval, not the ST segment.",
"Atrial repolarization is normally hidden in the QRS and does not cause ST depression in V4–V6 during exercise.",
"Necrosis through the full wall thickness causes ST elevation and Q waves, not reversible ST depression."
],
"fig": [
"figs/crs/ecg-injury-current"
],
"xp": {
"ask": "The stem describes ST depression during exercise that disappears with rest and asks why the ST segment drops. It is testing the idea of an injury current from ischemic heart muscle.",
"core": "During the ST segment, every ventricular cell is normally sitting at its plateau voltage, so there is no voltage difference between regions and the ECG trace is flat.\n\nIschemic cells cannot keep up. Without enough oxygen their pumps struggle and they stay partly depolarized, out of step with the healthy cells around them. A voltage difference between injured and healthy muscle drives current between them, the injury current, and that current shifts the ST segment away from baseline.\n\nWhen only the inner layer of the wall is ischemic, as during a stress test with narrowed arteries, the leads facing that wall see the ST segment pushed down. When the whole wall thickness is injured, as in a STEMI, they see it pushed up. Here the depression goes away with rest because the oxygen shortage was only temporary.",
"pick": [
"",
"High potassium is tempting because exercise can shift potassium out of cells. But hyperkalemia shows as peaked T waves and a wide QRS, and the stem's ST changes track chest pain and resolve with rest, which is ischemia.",
"Slow AV conduction is tempting if you look for any conduction problem. It would lengthen the PR interval; the ST segment reflects ventricular events.",
"Atrial repolarization is tempting because it can cause small ST shifts in some settings. It is usually hidden inside the QRS and does not explain chest pain with ST depression in the lateral leads that resolves with rest.",
"Full-thickness necrosis is tempting because ST changes mean heart muscle injury. But that pattern is ST elevation and later Q waves, and it does not reverse with rest. Reversible ST depression means ischemia without death of the full wall."
]
}
},
{
"t": "Lecture 9 · ECG Essentials Part 1",
"s": "A 19-year-old athlete has a resting PR interval of 0.22 s. After jogging in place for 2 minutes, his heart rate rises and the PR interval falls to 0.16 s. What best explains the resting finding?",
"c": [
"High vagal tone slowing the AV node",
"Fibrosis of the His–Purkinje system",
"An accessory pathway around the AV node",
"Left atrial enlargement from training",
"Hypokalemia from heavy sweating"
],
"a": 0,
"e": "The PR interval measures the time from the start of atrial depolarization to the start of ventricular depolarization, and most of that time is spent crossing the AV node. A normal PR is 0.12–0.20 s, so his resting 0.22 s is a first-degree AV block pattern.\n\nThe key clue is what happens with exercise: the PR shortens to a normal 0.16 s within two minutes. Exercise withdraws vagal tone and adds sympathetic stimulation. Vagal (acetylcholine) effects on the AV node slow conduction, and sympathetic effects speed it up through L-type Ca²⁺ channels. A PR that normalizes as soon as vagal tone falls was lengthened by vagal tone, not by structural disease.\n\nEndurance athletes often have high resting vagal tone, giving them a slow resting heart rate and sometimes a long PR or even Mobitz I at night. This is benign. A block caused by fibrosis would not normalize so quickly with exercise.\n\nTakeaway: A long resting PR that normalizes with exercise in an athlete = high vagal tone at the AV node.",
"w": [
"",
"His–Purkinje fibrosis would not normalize with two minutes of exercise; it is a fixed structural problem.",
"An accessory pathway (Wolff–Parkinson–White) shortens the PR interval rather than lengthening it.",
"Left atrial enlargement changes the P wave shape, not the PR interval's response to exercise.",
"Hypokalemia causes flat T waves and U waves, not a long PR that shortens with exercise."
],
"fig": [
"figs/lib/ecg-rhythm-gallery.svg",
"figs/crs/ecg-pr-interval"
],
"xp": {
"ask": "The stem gives an athlete a long PR interval at rest that becomes normal after brief exercise, and asks what explains the resting finding. It is testing how autonomic tone affects AV conduction.",
"core": "The PR interval is mostly the time the impulse spends crossing the AV node. The AV node is very sensitive to the autonomic nerves: the vagus slows it, and sympathetic nerves speed it up.\n\nTrained athletes have strong resting vagal tone. That gives them slow resting heart rates and can slow the AV node enough to stretch the PR interval past 0.20 s. As soon as they exercise, vagal tone falls and sympathetic tone rises, so the AV node speeds up and the PR returns to normal.\n\nThat quick normalization is the giveaway that the long PR was functional, caused by the nerves, not by damage to the conduction system. Damage does not go away in two minutes of jogging.",
"pick": [
"",
"Fibrosis is tempting because it is a common cause of heart block in older people. But fibrosis is a fixed structural problem; it would not disappear after two minutes of jogging. The quick fix points to a reversible, nerve-mediated cause.",
"An accessory pathway is tempting because it changes the PR interval. But a bypass tract lets the impulse skip the AV node, which shortens the PR, not lengthens it.",
"Left atrial enlargement is tempting because athletes' hearts remodel. But it changes the shape and width of the P wave; it does not explain a PR that shortens with exercise.",
"Hypokalemia is tempting because athletes sweat and lose electrolytes. But low potassium shows as flat T waves and U waves, not a lengthened PR that normalizes with exercise."
]
}
},
{
"t": "Lecture 9 · ECG Essentials Part 1",
"s": "Which ECG interval is the best index of total ventricular electrical systole?",
"c": [
"The PR interval",
"The PQ segment",
"The ST segment",
"The QT interval",
"The R-R interval"
],
"a": 3,
"e": "Ventricular electrical systole is the whole electrical life of a ventricular beat: depolarization (the QRS) plus the plateau and repolarization that follow (the ST segment and T wave). The interval that spans all of that is the QT interval, measured from the start of the QRS to the end of the T wave.\n\nThe QT corresponds to the duration of the ventricular action potential. It is normally about 0.25–0.43 s and shortens as heart rate rises, so it is often corrected for rate. It lengthens with anything that prolongs ventricular repolarization, such as K⁺ channel blocking drugs, hypokalemia, hypocalcemia and congenital long QT syndromes, and a long QT raises the risk of torsades de pointes.\n\nThe other intervals and segments each cover only part of the cycle: the PR interval is atrial depolarization plus AV conduction, the ST segment is just the plateau, and the R-R interval is the whole cardiac cycle including diastole.\n\nTakeaway: The QT interval (QRS onset to end of T) represents total ventricular electrical systole.",
"w": [
"The PR interval covers atrial depolarization and AV conduction, before the ventricles are activated.",
"The PQ segment is the flat stretch after the P wave, during AV nodal delay.",
"The ST segment is only the plateau, when the ventricles are fully depolarized; it leaves out depolarization and repolarization.",
"",
"The R-R interval is the whole cardiac cycle, including diastole, not just ventricular systole."
],
"fig": [
"figs/crs/ecg-qt-rr"
],
"xp": {
"ask": "The question asks which ECG measurement best represents the full electrical activity of the ventricles during one beat. It is testing what each interval and segment covers.",
"core": "The ECG is a timeline of the heart's electricity. The P wave is the atria firing, the QRS is the ventricles firing, and the T wave is the ventricles resetting.\n\nVentricular electrical systole lasts from the moment the ventricles start to fire until they have fully reset. On the ECG that is from the start of the QRS to the end of the T wave: the QT interval. It matches the length of a ventricular action potential, about 0.3–0.4 s.\n\nThat is why drugs and conditions that lengthen the ventricular action potential show up as a long QT, and why a long QT is linked to torsades de pointes.",
"pick": [
"The PR interval is tempting because it is the most famous interval. But it ends where ventricular activity begins: it covers the atria and the AV node.",
"The PQ segment is tempting because it sounds like it bridges atria and ventricles. It is only the short flat stretch during the AV delay, before the ventricles fire.",
"The ST segment is tempting because it represents the ventricular plateau. But it is only the middle part. Ventricular systole also includes depolarization (QRS) and repolarization (T wave).",
"",
"The R-R interval is tempting because it covers a whole beat. But it includes diastole, when the ventricles are electrically quiet. Systole alone is the QT."
]
}
},
{
"t": "Lecture 9 · ECG Essentials Part 1",
"s": "A man with long-standing aortic stenosis has a thick left ventricle. On his ECG, which change is most expected?",
"c": [
"Tall, peaked T waves in all leads",
"Tall QRS in the lateral leads",
"A prolonged PR interval of 0.28 s",
"Prominent U waves after each T",
"Absent P waves before each QRS"
],
"a": 1,
"e": "Aortic stenosis makes the left ventricle pump against a narrowed valve, so it must generate much higher pressures. Over years the ventricle adapts to that pressure overload by adding muscle in parallel, thickening its wall: concentric hypertrophy.\n\nOn the ECG, the QRS complex reflects how much ventricular muscle depolarizes and in which direction. A thicker left ventricle means more muscle depolarizing at once, so the electrical forces heading toward the left ventricle are larger. Leads that face the left ventricle, the lateral leads (I, aVL, V5, V6), record taller R waves, and the right-sided leads V1–V2 record deeper S waves. That increase in QRS voltage is the hallmark of left ventricular hypertrophy, often with ST and T changes from strain.\n\nThe other findings are not features of pressure-overloaded LV muscle: peaked T waves point to hyperkalemia, a long PR to AV nodal delay, U waves to hypokalemia and absent P waves to atrial fibrillation or a junctional rhythm.\n\nTakeaway: LV hypertrophy from aortic stenosis = tall QRS voltage in the lateral leads.",
"w": [
"Tall, peaked T waves in all leads suggest hyperkalemia, not left ventricular hypertrophy.",
"",
"A prolonged PR reflects slow AV nodal conduction, which is not caused by a thick ventricle.",
"Prominent U waves are a sign of hypokalemia.",
"Absent P waves suggest atrial fibrillation or a junctional rhythm, not LV hypertrophy."
],
"fig": [
"figs/crs/ecg-qrs"
],
"xp": {
"ask": "The stem describes a thick left ventricle from long-standing aortic stenosis and asks what the ECG will show. It is testing how ventricular hypertrophy changes the QRS.",
"core": "A narrow aortic valve forces the left ventricle to squeeze much harder to get blood out. Like any muscle trained against heavy resistance, it thickens: more muscle fibers side by side.\n\nThe QRS complex is the combined electrical signal of the ventricles depolarizing. More muscle makes a bigger signal, and because the extra muscle is in the left ventricle, the extra signal points toward the left side of the chest. The leads that look at the left ventricle, I, aVL, V5 and V6, therefore record unusually tall R waves.\n\nSo the ECG sign of a thick left ventricle is high QRS voltage in the lateral leads.",
"pick": [
"Peaked T waves are tempting if you think any heart muscle problem changes the T wave. Diffuse tall, peaked T waves are the classic sign of high potassium, not of a thick ventricle.",
"",
"A long PR is tempting if you think a sick heart conducts slowly everywhere. But the PR measures the trip through the AV node, which a thick left ventricle does not slow.",
"U waves are tempting because they are another extra wave on the ECG. They are a sign of low potassium.",
"Absent P waves are tempting because aortic stenosis can eventually lead to atrial fibrillation. But the question asks about the change most expected from the thick ventricle itself, which is the tall QRS."
]
}
},
{
"t": "Lecture 10 · ECG Part 2: Blocks & Arrhythmias",
"s": "A 70-year-old man has an irregularly irregular pulse of 132/min and no discrete P waves. He has hypertension and diabetes. Which therapy most reduces his risk of stroke?",
"c": [
"A rate-control drug such as metoprolol",
"Anticoagulation such as apixaban",
"Intravenous magnesium sulfate",
"A permanent ventricular pacemaker",
"Intravenous atropine bolus"
],
"a": 1,
"e": "An irregularly irregular pulse with no discrete P waves is atrial fibrillation. In AF the atria quiver chaotically instead of contracting, and blood sits almost still in parts of them, especially the left atrial appendage. Stagnant blood clots, and a clot that breaks off travels to the brain and causes a stroke.\n\nSo the question is about stroke prevention, not about controlling the heart rate. Stroke risk in AF is lowered by anticoagulation, either warfarin or a direct oral anticoagulant such as apixaban. This man's hypertension and diabetes add to his risk (his CHA₂DS₂-VASc score), which makes anticoagulation clearly indicated.\n\nRate control with a β-blocker such as metoprolol, a non-dihydropyridine Ca²⁺ blocker or digoxin is important for symptoms and to protect the ventricle, but it does not prevent clots. Magnesium treats torsades, a pacemaker treats slow rhythms and atropine treats bradycardia.\n\nTakeaway: In atrial fibrillation, anticoagulation (warfarin or a DOAC) is what reduces stroke risk.",
"w": [
"Rate control relieves symptoms and protects the ventricle but does not prevent clots forming in the atria.",
"",
"IV magnesium treats torsades de pointes, not atrial fibrillation.",
"A pacemaker treats slow rhythms such as complete heart block; this man's rate is fast.",
"Atropine speeds a slow heart; his rate is already 132/min, and it does not prevent stroke."
],
"fig": [
"figs/lib/ecg-rhythm-gallery.svg",
"figs/crs/ecg-afib",
"figs/crs/ecg-afib-filter"
],
"xp": {
"ask": "The stem describes atrial fibrillation and asks which therapy most lowers stroke risk. It is testing whether you separate the two goals in AF: controlling the heart rate and preventing clots.",
"core": "In atrial fibrillation, the atria stop contracting in an organized way and just quiver. Blood moves sluggishly, especially in a small pouch of the left atrium called the appendage, and sluggish blood clots. If a clot breaks loose, the left side of the heart pumps it straight into the arteries, and the brain is a common destination: a stroke.\n\nThe way to prevent that is to stop clots forming, with an anticoagulant such as warfarin or a newer drug like apixaban. Older patients and those with hypertension, diabetes, heart failure or a past stroke benefit most.\n\nSlowing the heart rate makes the patient feel better and protects the ventricle, but it does nothing to prevent clots. That is why AF treatment always asks two separate questions: rate or rhythm, and anticoagulation.",
"pick": [
"Rate control is tempting because his heart rate is 132 and he needs it slowed. That is a real part of treating AF, but the question asks about stroke prevention, and slowing the rate does not stop clots forming.",
"",
"Magnesium is tempting because it is a well-known treatment for an arrhythmia. It is for torsades de pointes, a ventricular rhythm with a long QT, not for atrial fibrillation.",
"A pacemaker is tempting because it treats rhythm problems. But pacemakers treat slow rhythms, and his rhythm is fast. It would not prevent stroke.",
"Atropine is tempting only as a general rhythm drug. It speeds up slow hearts, and his is already fast."
]
}
},
{
"t": "Lecture 10 · ECG Part 2: Blocks & Arrhythmias",
"s": "A rhythm strip shows atrial waves at 300/min in a sawtooth pattern and regular QRS complexes at 150/min. Which conduction ratio is present?",
"c": [
"2:1",
"1:1",
"3:1",
"4:1",
"Variable"
],
"a": 0,
"e": "Atrial flutter is a single re-entrant circuit, usually spinning around the tricuspid valve in the right atrium, that drives the atria at about 300/min. On the ECG it appears as regular sawtooth flutter (F) waves.\n\nThe AV node cannot conduct 300 impulses per minute, because its refractory period is too long. Instead it lets through a fixed fraction. To find the fraction, divide the atrial rate by the ventricular rate: 300 ÷ 150 = 2. Every second flutter wave reaches the ventricles, so this is 2:1 conduction.\n\n2:1 flutter is very common. A regular narrow-complex rhythm at exactly about 150/min should make you look closely for hidden flutter waves. With 4:1 conduction the rate would be 75, with 3:1 about 100, and variable conduction gives an irregular rhythm.\n\nTakeaway: Conduction ratio = atrial rate ÷ ventricular rate; 300 ÷ 150 = 2:1 flutter.",
"w": [
"",
"1:1 conduction would make the ventricles beat at 300/min, which the AV node normally cannot sustain.",
"3:1 conduction would give a ventricular rate of about 100/min.",
"4:1 conduction would give a ventricular rate of about 75/min.",
"Variable conduction gives an irregular ventricular rhythm; here the QRS complexes are regular."
],
"fig": [
"figs/lib/ecg-rhythm-gallery.svg",
"figs/crs/ecg-flutter"
],
"xp": {
"ask": "The stem gives the atrial rate (300/min, sawtooth) and the ventricular rate (150/min, regular) in atrial flutter and asks for the conduction ratio. It is a simple ratio, testing whether you understand what the AV node does in flutter.",
"core": "In atrial flutter, the atria are being driven by a loop of electricity going round and round, about 300 times a minute. Each loop makes a flutter wave on the ECG, giving the classic sawtooth look.\n\nThe AV node acts as a gatekeeper. It needs time to recover between impulses, so it cannot pass on 300 a minute. It lets through only every second, third or fourth wave. Dividing the atrial rate by the ventricular rate tells you which: 300 divided by 150 is 2, so one in every two flutter waves gets through.\n\nThat is why a steady heart rate of about 150 is a classic clue to flutter with 2:1 block.",
"pick": [
"",
"1:1 is tempting if you assume each flutter wave produces a beat. That would mean a ventricular rate of 300, which a normal AV node cannot conduct. The ventricles here beat at 150.",
"3:1 is tempting if the ratio is guessed rather than calculated. It would give a ventricular rate of 100. Divide: 300 ÷ 150 = 2.",
"4:1 is tempting because it is another very common flutter ratio. It would give a ventricular rate of 75.",
"Variable conduction is tempting because flutter can conduct irregularly. But the stem says the QRS complexes are regular, which means a fixed ratio."
]
}
},
{
"t": "Lecture 10 · ECG Part 2: Blocks & Arrhythmias",
"s": "A 68-year-old woman has a slow pulse. Her ECG shows P waves that march through regularly, QRS complexes that march through at a different regular rate, and P waves landing on T waves. What is the next best step?",
"c": [
"Observation only",
"Anticoagulation",
"Catheter ablation of the isthmus",
"Pacemaker placement",
"IV magnesium sulfate"
],
"a": 3,
"e": "Read the strip as a relationship between P waves and QRS complexes. The P waves march through at their own regular rate, the QRS complexes march through at a different, slower regular rate, and some P waves land on top of T waves because they occur with no regard to the ventricular rhythm. P waves and QRS complexes are completely unrelated. That is third-degree (complete) AV block: no atrial impulse is getting through to the ventricles.\n\nThe atria are still driven by the SA node. The ventricles are driven by an escape pacemaker below the block, junctional (narrow QRS, 40–60/min) or ventricular (wide QRS, 20–40/min). That slow, unreliable escape rhythm is why she has a slow pulse, and it can fail at any moment, causing syncope or death.\n\nThe treatment is a pacemaker, which reliably drives the ventricles. Atropine rarely helps, because the block is usually below the AV node; transcutaneous pacing is the bridge in an emergency.\n\nTakeaway: P waves and QRS complexes marching independently = third-degree AV block → pacemaker.",
"w": [
"Complete heart block with a slow ventricular rate is dangerous and is not managed by observation.",
"Anticoagulation is for atrial fibrillation; this rhythm is complete heart block.",
"Ablation of the cavotricuspid isthmus treats atrial flutter, not heart block.",
"",
"IV magnesium treats torsades de pointes, not complete heart block."
],
"fig": [
"figs/lib/ecg-rhythm-gallery.svg",
"figs/crs/ecg-3rd-degree"
],
"xp": {
"ask": "The stem describes P waves and QRS complexes each regular but unrelated, and asks for the next step. You need to recognize the rhythm, then know how it is treated.",
"core": "On a normal ECG, every P wave is followed by a QRS a fixed time later, because each atrial beat is passed on to the ventricles. When the P waves and QRS complexes each keep their own steady rhythm but have nothing to do with each other, the connection between atria and ventricles is broken. That is complete heart block.\n\nThe atria keep following the SA node. The ventricles, cut off, are kept going by a backup pacemaker lower down, which is slow and can stop without warning. That is why these patients are dizzy, faint or have a very slow pulse.\n\nThe definitive fix is a pacemaker, an electrode that drives the ventricles at a reliable rate. Observation is unsafe, and drugs used for other rhythm problems do not help here.",
"pick": [
"Observation is tempting for first-degree block or Mobitz I, which are often benign. Complete heart block is different: the ventricles depend on an unreliable backup rhythm, so waiting is dangerous.",
"Anticoagulation is tempting because it is the key stroke-prevention step in atrial fibrillation. This is not AF: the P waves are clear and regular.",
"Isthmus ablation is tempting because it is a definitive procedure for a rhythm disorder. It treats atrial flutter by breaking its circuit. Complete heart block needs a pacemaker.",
"",
"Magnesium is tempting because it is an emergency rhythm drug. It treats torsades de pointes and does nothing for heart block."
]
}
},
{
"t": "Lecture 10 · ECG Part 2: Blocks & Arrhythmias",
"s": "A patient's strip shows PR intervals of 0.20, 0.26 and 0.32 s, then a P wave with no QRS, and the pattern repeats. Where is the block most likely?",
"c": [
"The bundle of His",
"The bundle branches",
"The AV node",
"The SA node",
"The Purkinje network"
],
"a": 2,
"e": "The strip shows the PR interval getting longer with each beat, 0.20, 0.26, 0.32 s, until a P wave is not followed by a QRS, and then the cycle starts over. That is second-degree AV block, Mobitz type I, also called Wenckebach.\n\nThe progressive lengthening tells you where the block is. AV nodal tissue has a slow-response, Ca²⁺-dependent action potential, and its recovery depends on time. When impulses arrive regularly, each one finds the node a little less recovered than the last, so it conducts a little more slowly, until one arrives when the node cannot conduct at all. After the dropped beat the node has a rest, recovers fully, and the cycle repeats. That fatigue-and-recovery pattern is characteristic of the AV node.\n\nMobitz I is usually benign, often caused by high vagal tone or drugs such as β-blockers, and it tends to improve with atropine or exercise. Mobitz II, with a constant PR and sudden drops, points to disease below the AV node in the His–Purkinje system and needs a pacemaker.\n\nTakeaway: Progressive PR lengthening then a dropped beat = Mobitz I, block in the AV node.",
"w": [
"Block in the bundle of His usually causes Mobitz II, with a constant PR before a sudden dropped beat.",
"Bundle branch disease produces wide QRS complexes and, if both branches fail, Mobitz II or complete block, not progressive PR lengthening.",
"",
"SA node problems affect whether P waves appear; here every P wave is present and some fail to conduct.",
"Purkinje disease would not cause progressive PR lengthening; it widens the QRS."
],
"fig": [
"figs/lib/ecg-rhythm-gallery.svg",
"figs/crs/ecg-mobitz1"
],
"xp": {
"ask": "The stem gives a strip with a PR interval that lengthens beat by beat until a QRS is dropped, and asks where the block is. You need to recognize Mobitz I and know which tissue it comes from.",
"core": "The PR interval mostly measures the impulse's trip through the AV node. In Mobitz I, that trip takes a little longer each beat until one impulse does not get through at all, and then the pattern resets.\n\nThat gradual slowing is typical of the AV node. Nodal cells recover slowly after each impulse. If the next impulse arrives before they have fully recovered, it is passed on more slowly, and each beat leaves the node a little more tired, until one impulse is blocked. The dropped beat gives the node a rest, and the cycle starts again.\n\nBlocks lower down, in the His–Purkinje system, behave differently: the PR stays the same and then a beat is suddenly dropped. That is Mobitz II, which is more dangerous.",
"pick": [
"The bundle of His is tempting because it is just below the AV node and also causes second-degree block. But block there usually gives Mobitz II: a constant PR with a sudden drop. Progressive lengthening points to the node.",
"The bundle branches are tempting because they are part of the conduction system. Disease there widens the QRS, and if it causes dropped beats, the PR does not lengthen first.",
"",
"The SA node is tempting because it starts every beat. But in this strip every P wave is present on time; the problem is that some are not passed on to the ventricles.",
"The Purkinje network is tempting as part of the conduction system. Problems there slow ventricular activation and widen the QRS; they do not stretch the PR interval."
]
}
},
{
"t": "Lecture 10 · ECG Part 2: Blocks & Arrhythmias",
"s": "A 34-year-old woman takes ondansetron for nausea and azithromycin for pneumonia. She faints, and her monitor shows polymorphic VT with twisting QRS peaks. Which underlying change made this possible?",
"c": [
"Faster AV nodal conduction",
"Shortened ventricular action potentials",
"Complete AV dissociation",
"Chaotic atrial depolarization",
"Prolonged ventricular repolarization"
],
"a": 4,
"e": "Polymorphic ventricular tachycardia with QRS peaks that twist around the baseline is torsades de pointes. The question asks what set the stage for it.\n\nBoth of her drugs, ondansetron and azithromycin (a macrolide), block cardiac K⁺ channels, especially the rapid delayed-rectifier current that repolarizes ventricular cells in Phase 3. With less outward K⁺ current, repolarization is slowed, the action potential lasts longer and the QT interval lengthens. While a cell stays depolarized for a long time, L-type Ca²⁺ channels can reopen and produce a small depolarization during repolarization, an early afterdepolarization. If that afterdepolarization reaches threshold, it fires a premature beat, and in tissue with uneven repolarization that can start torsades.\n\nDrugs that prolong the QT are remembered as ABCDE: antiarrhythmics (class IA and III), antibiotics (macrolides, fluoroquinolones), anti-psychotics (haloperidol), antidepressants (TCAs) and antiemetics (ondansetron). Low K⁺, Mg²⁺ or Ca²⁺ add to the risk. Treatment is IV magnesium sulfate.\n\nTakeaway: QT-prolonging drugs slow ventricular repolarization, allowing early afterdepolarizations that trigger torsades.",
"w": [
"AV nodal conduction does not cause torsades, which is a ventricular rhythm arising from prolonged repolarization.",
"Shorter action potentials shorten the QT; torsades depends on prolonged, not shortened, repolarization.",
"Complete AV dissociation is third-degree heart block, not a twisting polymorphic VT.",
"Chaotic atrial depolarization is atrial fibrillation, an atrial rhythm.",
""
],
"fig": [
"figs/lib/ecg-rhythm-gallery.svg",
"figs/crs/ecg-torsades",
"figs/crs/ecg-longqt-torsades"
],
"xp": {
"ask": "The stem gives two common drugs and then a twisting ventricular tachycardia, and asks what change in the heart made it possible. It is testing the link between QT-prolonging drugs and torsades de pointes.",
"core": "After each beat, ventricular cells reset by letting potassium out, which brings their voltage back down. Many common drugs, including ondansetron and macrolide antibiotics, partly block the potassium channels that do this, so the reset is slow. On the ECG, that slow reset shows as a long QT interval.\n\nWhile a cell is stuck at a high voltage for longer than normal, its calcium channels can reopen briefly and push the voltage up again before it has finished resetting. That small bump is an early afterdepolarization. If it is big enough, it fires an extra beat, and in a heart where different regions are resetting at different times, that extra beat can start a spinning, twisting ventricular rhythm: torsades de pointes.\n\nThat is why combining QT-prolonging drugs is risky, and why torsades is treated with magnesium and by stopping the drugs.",
"pick": [
"Faster AV conduction is tempting if you think of a fast rhythm as coming from the AV node. Torsades starts in the ventricles, from prolonged repolarization; the AV node is not involved.",
"Shorter action potentials are tempting if you think drugs speed up the heart's electrical activity. These drugs do the opposite: they block potassium channels and lengthen the action potential.",
"AV dissociation is tempting because the atria and ventricles are out of step during VT. But the question asks what set up the rhythm, and complete AV dissociation describes third-degree block, not a drug effect.",
"Chaotic atrial activity is tempting because torsades looks chaotic. But that phrase describes atrial fibrillation, an atrial rhythm. Torsades is ventricular.",
""
]
}
},
{
"t": "Lecture 10 · ECG Part 2: Blocks & Arrhythmias",
"s": "A 50-year-old man has chest pain at rest. His ECG shows ST depression in V5–V6. His first troponin is elevated. Which statement about his infarct is correct?",
"c": [
"It involves the full wall thickness",
"It shows no myocyte necrosis at all",
"It comes from a complete occlusion",
"It mainly involves subendocardium",
"It needs a permanent pacemaker"
],
"a": 3,
"e": "Chest pain at rest with ST depression and a raised troponin is an acute coronary syndrome. The troponin proves heart muscle cells have died, so this is a myocardial infarction, not unstable angina. The ECG shows ST depression rather than ST elevation, so it is a non-ST-elevation MI (NSTEMI).\n\nIn an NSTEMI the culprit artery is usually partly, not completely, blocked by a plaque with clot on it. Blood still flows, but not enough. The layer that suffers is the subendocardium, the inner part of the ventricular wall, which is furthest from the epicardial coronary arteries and is squeezed hardest during systole. Necrosis is limited to that inner layer, and the ECG shows ST depression and/or T wave inversion.\n\nA STEMI is different: a complete occlusion kills the full thickness of the wall (transmural infarction) and produces ST elevation. Unstable angina has the same ECG as an NSTEMI but no troponin rise.\n\nTakeaway: ST depression + raised troponin = NSTEMI: a subendocardial infarct from a partial occlusion.",
"w": [
"Full-thickness (transmural) infarction is a STEMI, which shows ST elevation.",
"A raised troponin means some myocytes have died; no necrosis would be unstable angina.",
"Complete occlusion usually causes a STEMI with ST elevation.",
"",
"A pacemaker is for heart block, not for an NSTEMI."
],
"fig": [
"figs/crs/ecg-stemi-nstemi"
],
"xp": {
"ask": "The stem gives chest pain at rest, ST depression and a raised troponin, and asks which statement about the infarct is true. It is testing how the ECG and troponin separate unstable angina, NSTEMI and STEMI.",
"core": "Acute coronary syndromes come in three types, and two tests sort them. Troponin answers “has heart muscle died?” The ST segment answers “how deep is the injury?”\n\nUnstable angina: chest pain from reduced blood flow, but no muscle death, so troponin stays normal. NSTEMI: some muscle has died, troponin rises, but only the inner layer of the wall is affected, so the ECG shows ST depression or T wave inversion. STEMI: the whole thickness of the wall is dying from a complete blockage, troponin rises and the ECG shows ST elevation.\n\nThis man has a raised troponin and ST depression, so he has an NSTEMI: an infarct confined to the subendocardium, usually from a partly blocked artery.",
"pick": [
"Full-thickness injury is tempting because a raised troponin sounds serious. But transmural infarction produces ST elevation. ST depression with a raised troponin means the damage is limited to the inner layer.",
"No necrosis is tempting if you focus on the ST depression, which also occurs in unstable angina. But his troponin is raised, which means muscle cells have died.",
"Complete occlusion is tempting because it is the classic cause of a heart attack. But it typically causes a STEMI with ST elevation. An NSTEMI usually comes from a partial blockage.",
"",
"A pacemaker is tempting only if you think every ECG abnormality needs a rhythm device. Pacemakers treat slow rhythms and heart block, not an infarction."
]
}
},
{
"t": "Lecture 10 · ECG Part 2: Blocks & Arrhythmias",
"s": "A regular rhythm strip has 5 small squares between R waves, with a P wave before each QRS. What is the rate, and what is the rhythm?",
"c": [
"60/min, a normal sinus rhythm",
"300/min, too fast for sinus",
"100/min, a borderline sinus",
"150/min, a sinus tachycardia",
"30/min, a sinus bradycardia"
],
"a": 1,
"e": "Heart rate on ECG paper is 1500 divided by the number of small squares between R waves (or 300 divided by large squares). Five small squares is one large square, so the rate is 1500 ÷ 5 = 300/min.\n\nA sinus rhythm almost never runs that fast. The SA node rarely drives the heart above about 200/min in adults, and sinus tachycardia is usually 100–150. So a regular rhythm at 300/min, with P-like waves in front of each complex, should make you suspect atrial flutter, whose atrial waves run at about 300/min, rather than a sinus rhythm. If those waves were conducting 1:1, the ventricles would race dangerously.\n\nThe other answers come from using the wrong formula or treating squares as different units.\n\nTakeaway: Rate = 1500 ÷ small squares; 5 small squares = 300/min, too fast for sinus.",
"w": [
"60/min needs 25 small squares (5 large) between R waves.",
"",
"100/min needs 15 small squares (3 large).",
"150/min needs 10 small squares (2 large); sinus tachycardia is usually in the 100–150 range.",
"30/min needs 50 small squares (10 large)."
],
"fig": [
"figs/crs/ecg-paper"
],
"xp": {
"ask": "The stem gives five small squares between R waves and asks for the rate and the likely rhythm. It tests the rate formula and the sense check that some rates are impossible for a sinus rhythm.",
"core": "ECG paper runs at 25 mm per second, so there are 1500 small squares in a minute. If the R waves are five small squares apart, there are 1500 ÷ 5 = 300 of them in a minute. The same answer comes from large squares: five small squares is one large square, and 300 ÷ 1 = 300.\n\nThen sense-check it. The SA node rarely pushes the heart above about 200 beats a minute, and usual sinus tachycardia is 100–150. A regular rhythm at 300 is far too fast to be sinus. It is the classic rate of atrial flutter waves, so what looked like P waves are probably flutter waves.",
"pick": [
"60/min is tempting if five squares is read as five large squares (300 ÷ 5). The stem says small squares, so the R waves are only one large square apart.",
"",
"100/min is tempting as a borderline-fast sinus rate. It would need fifteen small squares between R waves, three times what is given.",
"150/min is tempting because it is a common tachycardia rate and the rate of 2:1 flutter. It would need ten small squares. Five small squares gives 300.",
"30/min comes from treating the squares as the wrong unit and dividing the wrong way. Fewer squares between beats means a faster rate, not a slower one."
]
}
},
{
"t": "Lecture 10 · ECG Part 2: Blocks & Arrhythmias",
"s": "A newborn's sibling died suddenly. The newborn fails the hearing screen, and his ECG shows a long QT interval. Both parents have normal hearing and normal ECGs. Which inheritance pattern fits?",
"c": [
"Autosomal dominant form",
"X-linked recessive",
"Autosomal recessive",
"Mitochondrial DNA",
"X-linked dominant"
],
"a": 2,
"e": "A child with congenital sensorineural deafness, a long QT interval and a sibling who died suddenly has Jervell and Lange-Nielsen syndrome. The long QT comes from defective K⁺ channels (the slow delayed rectifier, KCNQ1 or KCNE1) that slow ventricular repolarization and predispose to torsades de pointes and sudden death. The same channel is needed in the inner ear to produce endolymph, which is why hearing is lost.\n\nThe family history tells you the inheritance. Both parents have normal hearing and normal ECGs, yet two children are affected. That fits autosomal recessive inheritance: each parent carries one faulty copy, and a child who inherits both faulty copies is affected, with a one-in-four chance for each child.\n\nThe other common congenital long QT syndrome, Romano–Ward, is autosomal dominant and does not cause deafness. In that case one parent would usually have a long QT.\n\nTakeaway: Long QT + congenital deafness = Jervell and Lange-Nielsen, autosomal recessive.",
"w": [
"An autosomal dominant form (Romano–Ward) usually shows in a parent and does not cause deafness.",
"X-linked recessive inheritance would not explain an affected boy and an affected sibling of either sex with unaffected parents as neatly, and the syndrome is autosomal.",
"",
"Mitochondrial inheritance passes only from the mother and does not cause this syndrome.",
"X-linked dominant inheritance would show in an affected parent."
],
"fig": [
"figs/lib/ecg-rhythm-gallery.svg",
"figs/crs/ecg-longqt-torsades"
],
"xp": {
"ask": "The stem describes a newborn with deafness and a long QT, a sibling who died suddenly and two healthy parents, and asks how the condition is inherited. You need to recognize the syndrome and then read the family pattern.",
"core": "Congenital long QT syndromes come from inherited faults in the ion channels that reset the ventricles after each beat. When those channels work poorly, the QT is long and dangerous rhythms such as torsades can cause fainting or sudden death.\n\nOne form also causes deafness from birth, because the same potassium channel is needed in the inner ear. That form is Jervell and Lange-Nielsen syndrome.\n\nThe parents give the inheritance away. Neither has a long QT or deafness, yet two of their children are affected. That pattern, healthy parents with affected children, is typical of autosomal recessive conditions: each parent silently carries one faulty copy, and children who inherit both copies are affected.",
"pick": [
"Autosomal dominant is tempting because the most common congenital long QT syndrome, Romano–Ward, is dominant. But Romano–Ward does not cause deafness, and a dominant condition would usually show in one parent. Both parents here are normal.",
"X-linked recessive is tempting because healthy parents can have affected sons in X-linked disorders. But this syndrome is autosomal, affects both sexes equally, and is recessive.",
"",
"Mitochondrial inheritance is tempting for disorders that affect several organs. It passes only from the mother and does not cause this ion channel syndrome.",
"X-linked dominant inheritance would mean an affected parent, and both parents here are normal."
]
}
},
{
"t": "Lecture 11 · Microcirculation, Lymphatics & Edema",
"s": "A 45-year-old woman develops swelling of both legs after starting amlodipine for hypertension. Serum albumin is normal and there is no proteinuria. Arteriolar dilation has raised the pressure inside her leg capillaries. Which Starling change explains her edema?",
"c": [
"Decreased plasma oncotic pressure",
"Raised capillary hydrostatic pressure",
"Obstruction of the lymphatic drainage",
"Decreased interstitial oncotic pressure",
"Increased capillary wall permeability"
],
"a": 1,
"e": "Swollen ankles after starting amlodipine is a well-known side effect, and the stem rules out the other causes: albumin is normal and there is no protein in the urine, so plasma oncotic pressure is fine, and nothing suggests leaky capillaries or blocked lymphatics.\n\nAmlodipine is a dihydropyridine Ca²⁺ channel blocker that relaxes arteriolar smooth muscle. The precapillary arterioles normally act as a pressure-reducing valve: most of the arterial pressure is lost across them, so the capillaries see a much lower pressure. When those arterioles dilate, more of the arterial pressure is passed on to the capillaries downstream, and capillary hydrostatic pressure (Pc) rises. The veins do not dilate as much, so the extra pressure is not relieved on the outflow side.\n\nHigher Pc pushes more fluid out along the whole capillary, and the effect is greatest in the legs, where gravity adds to the pressure. Once filtration outruns what the lymphatics can carry away, fluid collects as pitting edema.\n\nTakeaway: Arteriolar dilators raise capillary hydrostatic pressure and cause dependent edema.",
"w": [
"Plasma oncotic pressure depends on albumin, which is normal here.",
"",
"Nothing in the stem suggests lymphatic blockage, and lymphedema is usually protein-rich and non-pitting.",
"A lower interstitial oncotic pressure would actually reduce filtration, so it could not cause edema.",
"Increased permeability comes from inflammation, burns or sepsis, not from a Ca²⁺ channel blocker."
],
"fig": [
"figs/lib/edema-mechanisms.svg",
"figs/lib/starling-capillary.svg",
"figs/crs/mc-starling"
],
"viz": false,
"xp": {
"ask": "The stem describes leg swelling that started with amlodipine, with normal albumin and no proteinuria, and asks which Starling force changed. It is testing how drug-induced arteriolar dilation alters capillary pressure.",
"core": "Fluid moves out of a capillary when the pressure pushing it out beats the forces pulling it back in. The main pushing force is the blood pressure inside the capillary. The main pulling force is albumin in the plasma.\n\nThe small arterioles just before the capillaries normally take most of the pressure out of the blood, so capillaries see a gentle pressure. Amlodipine relaxes those arterioles. With the valve opened up, more of the arterial pressure reaches the capillaries, so they push more fluid out.\n\nIn the legs, gravity adds to that pressure, so that is where the fluid collects first. Albumin and the capillary walls are normal, so the cause is purely the higher pressure inside the capillaries.",
"pick": [
"Low plasma oncotic pressure is tempting because it is the classic cause of generalized edema. But that needs low albumin, and the stem says albumin is normal.",
"",
"Lymphatic obstruction is tempting because lymphatics drain extra fluid. But nothing in the stem blocks them, and the swelling started with a new drug that dilates arterioles.",
"Lower interstitial oncotic pressure is tempting because it is one of the four Starling forces. But less protein outside the capillary would draw less fluid out, reducing edema rather than causing it.",
"Higher permeability is tempting because edema often comes from leaky vessels. That happens with inflammation, burns or sepsis. A calcium channel blocker changes vessel diameter, not wall permeability."
]
}
},
{
"t": "Lecture 11 · Microcirculation, Lymphatics & Edema",
"s": "A capillary bed has Pc 28, πp 26, Pif −2 and πif 6 mmHg. A drug then raises Pif to +4 mmHg without changing anything else. What is the new net filtration pressure?",
"c": [
"4 mmHg favoring filtration",
"16 mmHg favoring filtration",
"4 mmHg favoring absorption",
"0 mmHg, no net movement",
"10 mmHg favoring filtration"
],
"a": 0,
"e": "Net filtration pressure is the balance of four forces: NFP = (Pc + πif) − (πp + Pif). Capillary hydrostatic pressure (Pc) and interstitial oncotic pressure (πif) push fluid out; plasma oncotic pressure (πp) and interstitial hydrostatic pressure (Pif) push it back in. A positive result means filtration.\n\nBefore the drug: (28 + 6) − (26 + (−2)) = 34 − 24 = +10 mmHg. A negative Pif counts as a suction pulling fluid out, which is why it increases filtration.\n\nAfter the drug, Pif is +4 mmHg: (28 + 6) − (26 + 4) = 34 − 30 = +4 mmHg, still favoring filtration but less so.\n\nThat is one of the body's safety factors against edema. When fluid starts to collect in the tissues, interstitial pressure rises from slightly negative to positive, pushing back against further filtration.\n\nTakeaway: NFP = (Pc + πif) − (πp + Pif); a rise in Pif from −2 to +4 lowers NFP from +10 to +4.",
"w": [
"",
"16 mmHg treats the new Pif of +4 as if it pushes fluid out, adding it instead of subtracting.",
"The result is +4, which favors filtration, not absorption; the sign was reversed.",
"0 mmHg would need the inward and outward forces to be equal; here outward exceeds inward by 4.",
"10 mmHg is the value before the drug, when Pif was −2 mmHg."
],
"fig": [
"figs/lib/starling-capillary.svg",
"figs/crs/mc-starling"
],
"viz": false,
"xp": {
"ask": "The stem gives the four Starling forces, changes one of them, and asks for the new net filtration pressure. It is a calculation question where the trap is the sign of interstitial pressure.",
"core": "Think of two teams pulling on the fluid. Pushing out: the blood pressure in the capillary (Pc) and the protein outside it in the tissue (πif). Pulling in: the albumin in the plasma (πp) and the pressure in the tissue (Pif).\n\nInterstitial pressure is the tricky one. When it is negative, it acts like a slight suction on the outside of the capillary and helps pull fluid out. When it turns positive, it pushes back against filtration.\n\nSo with Pif at +4: out = 28 + 6 = 34, in = 26 + 4 = 30, net = +4 mmHg outward. Before, with Pif at −2, the inward side was only 24, so the net was +10. The drug cut filtration by raising tissue pressure.",
"pick": [
"",
"16 mmHg comes from putting interstitial pressure on the wrong side, as if a positive tissue pressure pushed fluid out of the capillary. A positive pressure outside the capillary pushes fluid back in.",
"This gets the size right but the direction wrong. The outward forces total 34 and the inward forces 30, so the net is 4 mmHg outward, favoring filtration.",
"Zero is tempting if you think the drug has balanced everything out. Calculate both sides: 34 out versus 30 in leaves a net 4 outward.",
"10 mmHg is the starting value. It is easy to land on if you plug in the old Pif of −2. The question asks for the new value with Pif at +4."
]
}
},
{
"t": "Lecture 11 · Microcirculation, Lymphatics & Edema",
"s": "A 3-year-old with kwashiorkor has a distended abdomen and pitting edema of both legs. Which pair of changes best describes the Starling forces in his peripheral capillaries?",
"c": [
"Low capillary pressure, less filtration",
"High plasma oncotic pressure, less filtration",
"High capillary pressure, more filtration",
"High permeability, protein-rich fluid",
"Low plasma oncotic pressure, more filtration"
],
"a": 4,
"e": "Kwashiorkor is protein malnutrition: the child gets some calories but very little protein. Without enough amino acids, the liver cannot make enough albumin, and albumin is what gives plasma its oncotic pressure (πp), the force that pulls fluid back into capillaries.\n\nWith plasma oncotic pressure low, the inward pull along the capillary is weaker. Filtration out of the capillary increases and reabsorption at the venous end decreases, so more fluid is left in the interstitium than the lymphatics can return. Fluid collects in dependent areas as pitting edema and in the abdomen as ascites, giving the classic swollen belly. A fatty liver from failure to export lipids adds to the distension.\n\nThis is a different picture from marasmus, total calorie starvation, in which albumin is relatively preserved and the child is wasted without edema.\n\nTakeaway: Kwashiorkor: low protein → low albumin → low plasma oncotic pressure → more filtration → edema and ascites.",
"w": [
"Capillary pressure is not low in kwashiorkor, and less filtration would not cause edema.",
"Plasma oncotic pressure is low, not high, because albumin synthesis falls.",
"Capillary hydrostatic pressure is not the primary change; the problem is low albumin.",
"Permeability is not the main problem, and the edema fluid is low in protein, not protein-rich.",
""
],
"fig": [
"figs/lib/edema-mechanisms.svg",
"figs/lib/starling-capillary.svg",
"figs/crs/mc-starling"
],
"viz": false,
"xp": {
"ask": "The stem describes a child with kwashiorkor, a swollen abdomen and leg edema, and asks which Starling changes explain it. It is testing how protein malnutrition changes the forces across capillaries.",
"core": "Albumin is the main protein in plasma, and it acts like a sponge that keeps water inside the blood vessels. The liver makes it from the protein we eat.\n\nIn kwashiorkor the diet lacks protein, so the liver cannot make enough albumin. With less albumin, the blood holds on to its water less well. Along each capillary, more fluid leaks out and less is drawn back in at the venous end.\n\nThe extra fluid collects in the tissues of the legs and in the abdomen. That is why children with kwashiorkor have swollen legs and a distended belly even though they are malnourished.",
"pick": [
"Low capillary pressure is tempting because a malnourished child might have low blood pressure. But low pressure inside capillaries would reduce filtration, which cannot explain edema.",
"High plasma oncotic pressure is the direction mix-up. Oncotic pressure comes from albumin, and protein malnutrition lowers albumin.",
"High capillary pressure is tempting because it is the most common cause of edema, as in heart failure. Nothing in kwashiorkor raises capillary pressure; the force that changes is the inward pull from albumin.",
"High permeability is tempting because edema often involves leaky vessels. But the problem here is low albumin, and the fluid is a low-protein transudate.",
""
]
}
},
{
"t": "Lecture 11 · Microcirculation, Lymphatics & Edema",
"s": "A patient's thoracic duct is injured during esophageal surgery. Several days later, a milky pleural effusion develops after meals. What does this fluid mainly contain?",
"c": [
"Pus from a bacterial infection",
"Chylomicrons carried in intestinal lymph",
"Bile from a duct injury",
"Albumin leaked from inflamed capillaries",
"Red blood cells from a torn artery"
],
"a": 1,
"e": "Fat absorbed from the intestine does not go straight into the blood. Inside intestinal cells it is packaged into large lipoprotein particles called chylomicrons, which are too big to enter blood capillaries. Instead they enter lacteals, the lymphatic capillaries in each villus. Intestinal lymph, milky with chylomicrons, is called chyle, and it travels up through the cisterna chyli and the thoracic duct, which empties into the venous system at the junction of the left subclavian and internal jugular veins.\n\nThe thoracic duct runs through the posterior mediastinum right beside the esophagus, so esophageal surgery can injure it. Chyle then leaks into the pleural space, producing a chylothorax: a milky effusion that gets worse after fatty meals, when more chylomicrons are flowing. Testing the fluid shows high triglycerides and chylomicrons.\n\nTakeaway: Thoracic duct injury → chylothorax: milky fluid full of chylomicrons, worse after fatty meals.",
"w": [
"Pus from infection is cloudy but not milky with fat, and its timing does not depend on meals.",
"",
"Bile is green-yellow and would not come from the thoracic duct.",
"Albumin-rich inflammatory fluid is not milky and does not worsen after meals.",
"Blood in the pleural space (hemothorax) is red, not milky."
],
"fig": [
"figs/crs/mc-lymph"
],
"viz": false,
"xp": {
"ask": "The stem describes a milky pleural effusion that worsens after meals, following injury to the thoracic duct during esophageal surgery. The question asks what the fluid contains. It is testing how dietary fat travels through the lymphatic system.",
"core": "Most nutrients absorbed from the gut go straight into blood capillaries and on to the liver. Fat is the exception. Intestinal cells pack absorbed fat into big particles called chylomicrons, too large for blood capillaries, so they enter the lymphatic vessels in the villi, the lacteals.\n\nThat fat-rich lymph, called chyle, looks milky. It flows up through the abdomen and chest in the thoracic duct and finally drains into the large veins in the neck.\n\nThe thoracic duct runs right next to the esophagus, so surgery there can tear it. Chyle then leaks into the chest, and because more fat is flowing after a fatty meal, the milky effusion gets worse after eating.",
"pick": [
"Pus is tempting because a cloudy effusion after surgery suggests infection. But pus is not milky with fat and does not change with meals.",
"",
"Bile is tempting because the stem mentions a duct injury. But the thoracic duct carries lymph, not bile, and bile is yellow-green.",
"Albumin from inflamed capillaries is tempting because effusions are often inflammatory. That fluid is protein-rich but clear or straw-colored, not milky, and it does not worsen after eating.",
"Blood is tempting because surgery can tear vessels. A hemothorax is red, not milky."
]
}
},
{
"t": "Lecture 11 · Microcirculation, Lymphatics & Edema",
"s": "A 72-year-old woman wakes at night gasping for breath and must sit up. She has basal crackles but no ankle edema and a normal JVP. Which hemodynamic change is most directly responsible?",
"c": [
"Raised systemic venous pressure in the legs",
"High pulmonary capillary hydrostatic pressure",
"Obstruction of the pulmonary lymphatics",
"Increased pulmonary capillary permeability",
"Low plasma oncotic pressure from albumin loss"
],
"a": 1,
"e": "Waking at night gasping for breath and needing to sit up (paroxysmal nocturnal dyspnea and orthopnea), with crackles at the lung bases, means fluid in the lungs. Normal neck veins and no ankle swelling mean the systemic veins are not congested. That combination points to the left side of the heart.\n\nWhen the left ventricle fails, its end-diastolic pressure rises. That pressure backs up through the open mitral valve into the left atrium and then into the pulmonary veins and pulmonary capillaries. Pulmonary capillary hydrostatic pressure rises, and once it exceeds the forces keeping fluid in the vessels, fluid is pushed into the lung interstitium and alveoli: pulmonary edema.\n\nLying flat makes it worse, because blood that pooled in the legs during the day returns to the chest, raising pulmonary capillary pressure further. Sitting up lets it pool in the legs again. Right-sided failure, by contrast, raises systemic venous pressure and causes ankle edema, a raised JVP and hepatomegaly.\n\nTakeaway: Left heart failure raises pulmonary capillary hydrostatic pressure, causing pulmonary edema.",
"w": [
"Raised systemic venous pressure is right-sided failure, which causes ankle edema and a raised JVP; she has neither.",
"",
"Pulmonary lymphatic obstruction is rare and would not explain nocturnal dyspnea relieved by sitting up.",
"Increased permeability, as in ARDS, is not suggested; her picture is a pressure problem from the left heart.",
"Low albumin would cause generalized edema, including the ankles, not isolated pulmonary congestion."
],
"fig": [
"figs/lib/edema-mechanisms.svg",
"figs/crs/mc-lhf"
],
"viz": false,
"xp": {
"ask": "The stem describes breathlessness at night relieved by sitting up, with lung crackles but no ankle swelling or raised neck veins, and asks which pressure change is responsible. It is testing how left heart failure causes pulmonary edema.",
"core": "When the left ventricle cannot pump forward well, blood backs up behind it. Behind the left ventricle are the left atrium, the pulmonary veins and the lung capillaries. Pressure rises all the way back, and when lung capillary pressure gets high enough, fluid is pushed out into the lungs.\n\nLying down makes it worse: blood that had settled in the legs returns to the chest, adding to the load. Sitting up lets some of it pool again, so breathing eases. That is why these patients sleep on several pillows or wake up gasping.\n\nThe other side of the heart behaves the same way. When the right ventricle fails, blood backs up into the body's veins, causing ankle swelling and raised neck veins, which this patient does not have.",
"pick": [
"Raised systemic venous pressure is the right-heart story. It is tempting because both sides can fail together, but this patient has normal neck veins and no ankle edema, so her right side is coping.",
"",
"Lymphatic obstruction is tempting because lymph drains the lungs. But it is rare and would not cause breathlessness that comes on lying down and eases on sitting up.",
"Leaky capillaries are tempting because pulmonary edema also occurs in ARDS. But nothing here suggests sepsis or lung injury, and the positional breathlessness points to a pressure problem from the heart.",
"Low albumin is tempting because it causes edema. But it lowers oncotic pressure everywhere, so the ankles would swell too."
]
}
},
{
"t": "Lecture 11 · Microcirculation, Lymphatics & Edema",
"s": "A 60-year-old man with cor pulmonale has a raised JVP, tender hepatomegaly, ascites and pitting ankle edema. His lungs are clear. Which sequence explains his ankle edema?",
"c": [
"Low albumin from his liver lowers πp",
"Leaky capillaries release protein into legs",
"Blocked lymph nodes trap fluid in the legs",
"Raised systemic venous pressure raises Pc",
"Raised pulmonary pressure leaks into the legs"
],
"a": 3,
"e": "Cor pulmonale is right ventricular failure caused by lung disease. Chronic lung disease (and the hypoxic pulmonary vasoconstriction it triggers) raises pulmonary artery pressure, and the right ventricle eventually fails against it.\n\nWhen the right ventricle fails, blood backs up into the right atrium and the venae cavae, raising systemic venous pressure. That is visible as a raised JVP. Higher venous pressure is transmitted back to the capillaries, raising capillary hydrostatic pressure throughout the body. Fluid is pushed out where pressure is highest: in the legs because of gravity (pitting ankle edema), in the congested liver (tender hepatomegaly) and in the portal circulation and peritoneum (ascites).\n\nHis lungs are clear because the left side of the heart is working, so pulmonary capillary pressure is not raised.\n\nTakeaway: Right heart failure → raised systemic venous pressure → raised capillary pressure → dependent edema, hepatomegaly and ascites.",
"w": [
"The liver is congested, not failing to make albumin; his edema follows his raised venous pressure.",
"Nothing suggests leaky capillaries; this is a low-protein transudate from raised pressure.",
"Lymph node blockage would cause local, protein-rich swelling, not bilateral ankle edema with a raised JVP.",
"",
"Fluid does not travel from the lungs to the legs; high pulmonary pressure acts by causing right heart failure."
],
"fig": [
"figs/lib/edema-mechanisms.svg",
"figs/crs/mc-rhf"
],
"viz": false,
"xp": {
"ask": "The stem describes cor pulmonale with a raised JVP, liver enlargement, ascites and ankle edema but clear lungs, and asks how the ankle edema develops. It is testing how right heart failure leads to systemic congestion.",
"core": "The right ventricle pumps blood into the lungs. In lung disease the pulmonary arteries tighten and stiffen, so the right ventricle has to push much harder, and eventually it fails.\n\nWhen it fails, blood backs up behind it: into the right atrium, the big veins and then every vein in the body. You can see it in the neck as a raised jugular venous pressure. That higher venous pressure is passed back into the capillaries, which then push fluid out into the tissues.\n\nGravity makes the legs swell first. The liver, which drains straight into the vena cava, becomes swollen and tender, and fluid collects in the abdomen. The lungs stay clear because the left side of the heart is fine.",
"pick": [
"Low albumin is tempting because the liver is involved and ascites is present. But his liver is congested with backed-up blood, not failing to make protein. The swelling follows the raised venous pressure.",
"Leaky capillaries are tempting because edema is the common feature. But there is no inflammation or burn here, and his fluid is from pressure, not from permeability.",
"Blocked lymph nodes are tempting because lymphatics clear fluid from the legs. But that causes firm, often one-sided swelling, not two swollen ankles with a raised JVP and a big liver.",
"",
"This choice imagines fluid moving from the lungs to the legs. High lung pressure matters only because it makes the right ventricle fail. The leg fluid comes from raised systemic venous pressure."
]
}
},
{
"t": "Lecture 11 · Microcirculation, Lymphatics & Edema",
"s": "A woman who had an axillary lymph node dissection develops a swollen arm. Compared with heart failure edema, what is a typical feature of her edema fluid?",
"c": [
"A higher red cell count",
"A lower water content",
"A much lower protein content",
"A lower sodium content",
"A higher protein content"
],
"a": 4,
"e": "Capillaries normally leak a small amount of protein into the interstitium every day, along with filtered fluid. The lymphatics are the only route by which that protein returns to the blood.\n\nAfter an axillary lymph node dissection, lymph from the arm cannot drain normally. Fluid collects, but so does the protein that lymph should have carried away. The interstitial protein concentration rises, which raises interstitial oncotic pressure and draws still more fluid out of the capillaries. Over time the protein-rich fluid triggers fibrosis and fat deposition, so lymphedema becomes firm and often non-pitting.\n\nHeart failure edema is different: high capillary pressure pushes out fluid that is mostly water and salt, with little protein, a low-protein transudate. Its lymphatics are working, carrying protein away.\n\nTakeaway: Lymphedema fluid is protein-rich because lymph is the only route for returning leaked protein.",
"w": [
"Edema fluid of either type is not rich in red cells.",
"Both kinds of edema are mostly water; lymphedema is not drier.",
"A lower protein content describes the transudate of heart failure, not lymphedema.",
"Sodium concentration is similar to plasma in both and does not separate them.",
""
],
"fig": [
"figs/lib/edema-mechanisms.svg",
"figs/crs/mc-lymph"
],
"viz": false,
"xp": {
"ask": "The stem describes arm swelling after removal of axillary lymph nodes and asks how its fluid differs from heart failure edema. It is testing the role of lymphatics in returning protein.",
"core": "Every day a little protein leaks out of the capillaries into the tissues. Veins cannot take it back, because protein does not cross back through capillary walls easily. Lymphatic vessels are the clean-up crew: they collect that protein along with extra fluid and return it to the blood.\n\nTake out the lymph nodes draining the arm and that clean-up stops. Fluid builds up, and so does protein. The protein outside the capillaries pulls even more water out, and over months the tissue becomes thick and firm.\n\nIn heart failure the clean-up crew still works. The swelling there comes from high capillary pressure pushing out water and salt, so the fluid has little protein.",
"pick": [
"A higher red cell count is tempting if you think of blocked drainage causing bleeding. Neither type of edema contains many red cells.",
"Lower water content is tempting if you think lymphedema is more solid because it is firm. The firmness comes from fibrosis over time; the fluid itself is still mostly water.",
"This is the direction mix-up. Low protein describes heart failure edema. Lymphedema traps protein.",
"A lower sodium content is tempting if you link heart failure with salt retention. But edema fluid of both types has sodium close to plasma levels; protein is what differs.",
""
]
}
},
{
"t": "Lecture 11 · Microcirculation, Lymphatics & Edema",
"s": "Which capillary bed is best suited to filter a large volume of fluid because of its very high filtration coefficient?",
"c": [
"Pulmonary capillaries",
"Skeletal muscle capillaries",
"Glomerular capillaries",
"Cerebral capillaries",
"Retinal capillaries"
],
"a": 2,
"e": "How much fluid a capillary bed filters depends on two things: the net filtration pressure and the filtration coefficient, Kf. Kf combines how permeable the capillary wall is to water and how much surface area there is. A bed with a high Kf filters a lot of fluid even at a modest pressure.\n\nGlomerular capillaries have the highest Kf in the body. Their endothelium is fenestrated, full of large pores, the filtration barrier is extremely permeable to water, and the two kidneys together have an enormous capillary surface area. They also have an unusually high capillary pressure, held up by the efferent arteriole. The result is about 180 L of filtrate a day, far more than any other capillary bed.\n\nCerebral and retinal capillaries are the opposite: tight junctions form the blood–brain and blood–retina barriers, giving a very low Kf. Skeletal muscle has continuous capillaries with moderate Kf, and pulmonary capillaries are kept relatively dry by low pressure.\n\nTakeaway: Kf = permeability × surface area; it is highest in the glomerulus and lowest in the brain.",
"w": [
"Pulmonary capillaries filter relatively little because pulmonary pressure is low and their Kf is moderate.",
"Skeletal muscle has continuous capillaries with a moderate Kf, far below the glomerulus.",
"",
"Cerebral capillaries have tight junctions (blood–brain barrier) and the lowest Kf.",
"Retinal capillaries also have tight junctions (blood–retina barrier) and a very low Kf."
],
"fig": [
"figs/lib/starling-capillary.svg",
"figs/crs/mc-transport"
],
"viz": false,
"xp": {
"ask": "The question asks which capillary bed filters the most fluid because of its filtration coefficient. It is testing what Kf means and how capillary structure differs between organs.",
"core": "The filtration coefficient, Kf, measures how easily water can get through a capillary bed. It depends on how leaky each capillary wall is and how much total wall there is.\n\nCapillaries come in different types. Continuous capillaries, as in muscle, have a solid wall with small gaps between cells. Brain and retinal capillaries are sealed by tight junctions, forming a barrier, so they barely leak. Fenestrated capillaries have actual holes through the cells.\n\nThe glomerulus has fenestrated capillaries, a very water-permeable filter and a huge surface area, so its Kf is far higher than anywhere else. That is how the kidneys filter about 180 litres of plasma a day.",
"pick": [
"Pulmonary capillaries are tempting because the lungs have a huge surface area. But the pulmonary circulation runs at low pressure and filtration is kept low to keep the alveoli dry. Their Kf is nowhere near the glomerulus.",
"Skeletal muscle is tempting because muscle is a large tissue with many capillaries. But muscle capillaries are continuous, with only small gaps, so their Kf is moderate.",
"",
"Cerebral capillaries are the opposite extreme. Their tight junctions form the blood–brain barrier, giving the lowest Kf in the body.",
"Retinal capillaries are tempting if you think of fine, delicate vessels as leaky. Like brain capillaries, they are sealed by tight junctions, so they filter very little."
]
}
},
{
"t": "Lecture 12 · Special Circulation",
"s": "During a treadmill test, a man's heart rate rises from 70 to 160/min. Which change most limits the time available for left ventricular coronary perfusion?",
"c": [
"Lower ventricular wall tension",
"Shortened systole",
"Higher aortic systolic pressure",
"More adenosine production",
"Shortened diastole"
],
"a": 4,
"e": "Blood flow to the left ventricular muscle has a peculiar timing. During systole, the contracting ventricle squeezes the coronary vessels that run through its wall, especially in the inner layers, and flow almost stops. Most left ventricular coronary flow therefore happens during diastole, when the muscle relaxes and the vessels open.\n\nWhen heart rate rises from 70 to 160/min, each cardiac cycle gets shorter, and nearly all of the lost time comes out of diastole. Systole shortens only a little. So the time available for perfusing the left ventricle shrinks just as the heart's oxygen demand rises with the faster rate. That mismatch is why tachycardia can provoke angina in someone with coronary disease, and why slowing the heart rate (with β-blockers or ivabradine) helps.\n\nAdenosine and other metabolites do dilate coronary arterioles during exercise, which helps, but they cannot create extra perfusion time.\n\nTakeaway: Tachycardia shortens diastole, the period when the left ventricle is perfused.",
"w": [
"Wall tension rises, not falls, during exercise and further compresses the coronary vessels.",
"Systole shortens only slightly; and coronary flow to the LV happens mainly in diastole.",
"A higher aortic pressure would tend to increase coronary perfusion pressure, not limit it.",
"Adenosine dilates coronary arterioles and increases flow; it does not limit perfusion time.",
""
],
"fig": [
"figs/lib/wiggers-diagram.svg",
"figs/crs/sc-coronary"
],
"viz": false,
"xp": {
"ask": "The stem raises heart rate from 70 to 160 during a treadmill test and asks what most limits the time for left ventricular coronary perfusion. It is testing the timing of coronary flow within the cardiac cycle.",
"core": "The coronary arteries run along the outside of the heart and send branches into the muscle. When the left ventricle contracts, it squeezes those branches shut, so very little blood flows into its own muscle during systole. The left ventricle gets most of its blood supply during diastole, when it relaxes.\n\nA faster heart rate means shorter cycles, and almost all of the time saved comes from diastole. So at 160 beats per minute, the ventricle has much less relaxation time in which to be perfused, at the very moment it needs more oxygen.\n\nThat is why fast heart rates are dangerous in coronary artery disease, and why slowing the heart relieves angina.",
"pick": [
"Lower wall tension is tempting if you think the heart relaxes more during exercise. In fact wall tension rises with harder contraction, squeezing the vessels even more during systole.",
"Shorter systole is tempting because the whole cycle is shorter. But systole shortens much less than diastole, and the left ventricle is perfused mainly in diastole.",
"Higher aortic pressure is tempting because pressure rises during exercise. But a higher pressure pushes more blood into the coronaries, helping perfusion rather than limiting it.",
"Adenosine is tempting because it is the main coronary vasodilator in exercise. It increases flow; it does not shorten the time available for flow.",
""
]
}
},
{
"t": "Lecture 12 · Special Circulation",
"s": "A 30-year-old woman hyperventilates during a panic attack and feels lightheaded with tingling fingers. What is the main reason for her lightheadedness?",
"c": [
"Low PaCO₂ constricts cerebral arterioles",
"High PaCO₂ dilates cerebral arterioles",
"Low PaO₂ constricts the cerebral arterioles",
"Low blood glucose reaches the brain",
"High pH dilates cerebral arterioles"
],
"a": 0,
"e": "During a panic attack she breathes too fast and too deeply, blowing off more CO₂ than her body makes. Her arterial PaCO₂ falls (and her blood becomes alkaline).\n\nCerebral blood flow is controlled mainly by PaCO₂. CO₂ crosses the blood–brain barrier freely and changes the pH around cerebral arterioles. High PaCO₂ makes the fluid more acidic and dilates them; low PaCO₂ makes it more alkaline and constricts them. So when she hyperventilates, her cerebral arterioles constrict and cerebral blood flow falls. That reduced brain perfusion is why she feels lightheaded and dizzy.\n\nThe tingling in her fingers comes from the alkalosis: a higher pH makes albumin bind more calcium, lowering ionized calcium and making nerves more excitable. The same CO₂ effect is used deliberately in brief hyperventilation to lower intracranial pressure.\n\nTakeaway: Hyperventilation lowers PaCO₂, which constricts cerebral arterioles and reduces brain blood flow.",
"w": [
"",
"Hyperventilation lowers PaCO₂; high PaCO₂ would come from hypoventilation.",
"Hyperventilation does not lower PaO₂, and low PaO₂ dilates, not constricts, cerebral vessels.",
"Panic attacks do not lower blood glucose; the symptoms come from low CO₂.",
"The alkalosis is real, but its effect on cerebral arterioles is constriction, not dilation."
],
"fig": [
"figs/crs/sc-cbf"
],
"viz": false,
"xp": {
"ask": "The stem describes hyperventilation during a panic attack with lightheadedness and tingling, and asks why she feels lightheaded. It is testing how carbon dioxide controls blood flow to the brain.",
"core": "The brain's blood vessels watch carbon dioxide closely. More CO₂ in the blood makes them widen and brings more blood; less CO₂ makes them narrow and brings less. This keeps the brain's chemistry stable.\n\nWhen she breathes fast and deep, she blows off CO₂ faster than she makes it. Her CO₂ level drops, her brain's arterioles tighten, and less blood reaches her brain. She feels lightheaded.\n\nThe tingling has a separate cause. Losing CO₂ makes the blood alkaline, and in alkaline blood more calcium sticks to proteins, leaving less free calcium. Low free calcium makes nerves twitchy, causing pins and needles around the mouth and fingers.",
"pick": [
"",
"High CO₂ dilating vessels is a true fact, but it describes the opposite situation, too little breathing. She is breathing too much, so her CO₂ is low.",
"Low oxygen is tempting because breathing problems are linked to oxygen. But hyperventilation keeps oxygen normal or high, and low oxygen would dilate brain vessels anyway.",
"Low glucose is tempting because it also causes lightheadedness and tingling. But a panic attack does not lower blood sugar; the symptoms come from blowing off CO₂.",
"This choice gets the alkalosis right but the vessel response wrong. Alkalosis from low CO₂ constricts brain arterioles."
]
}
},
{
"t": "Lecture 12 · Special Circulation",
"s": "A 50-year-old man with a cerebellar hemorrhage becomes drowsy. His BP climbs to 210/115 mmHg, pulse falls to 44/min and breathing becomes irregular. Which receptors directly mediate the fall in heart rate?",
"c": [
"Atrial stretch receptors",
"Central chemoreceptors in the medulla",
"Peripheral chemoreceptors",
"Carotid and aortic baroreceptors",
"Juxtaglomerular cells"
],
"a": 3,
"e": "The combination of rising blood pressure, a falling pulse and irregular breathing in a patient with a brain bleed is the Cushing triad, a sign that intracranial pressure is high and the brainstem is in danger. The question asks which receptors cause the slow heart rate.\n\nAs intracranial pressure rises, cerebral perfusion pressure (mean arterial pressure minus intracranial pressure) falls and the brainstem becomes ischemic. The vasomotor center responds with a massive sympathetic discharge that raises arterial pressure, trying to force blood into the brain. That very high arterial pressure then stretches the carotid sinus and aortic arch baroreceptors, which signal the medulla to increase vagal output, and the heart slows. So the bradycardia is a baroreflex response to the hypertension. The irregular breathing comes from pressure on the brainstem's respiratory centers.\n\nTakeaway: In the Cushing reflex, the bradycardia is mediated by carotid and aortic baroreceptors responding to the hypertension.",
"w": [
"Atrial stretch receptors respond to volume, not to the sudden arterial hypertension of the Cushing reflex.",
"Central chemoreceptors respond to CSF pH and drive breathing; they do not mediate the bradycardia.",
"Peripheral chemoreceptors sense low PaO₂ and tend to raise heart rate and pressure.",
"",
"Juxtaglomerular cells release renin and do not control heart rate."
],
"fig": [
"figs/crs/sc-cushing"
],
"viz": false,
"xp": {
"ask": "The stem describes the Cushing triad in a patient with a brain bleed and asks which receptors slow the heart. It is testing the sequence of events in the Cushing reflex.",
"core": "When pressure inside the skull rises, the brain's blood supply is squeezed. The brainstem senses that it is short of blood and fires the sympathetic nervous system as hard as it can, sending blood pressure very high to force blood into the brain.\n\nThe body's normal pressure sensors, the baroreceptors in the carotid sinus and aortic arch, then detect that very high pressure. They do their usual job: tell the brainstem to slow the heart through the vagus nerve. So the slow pulse is a consequence of the high blood pressure.\n\nMeanwhile, pressure on the brainstem disrupts breathing. High blood pressure, slow pulse and irregular breathing together warn that the brain is about to herniate.",
"pick": [
"Atrial stretch receptors are tempting because they are another cardiovascular sensor feeding the vagus. But they sense blood volume in the atria, not the sudden arterial pressure surge that drives this reflex.",
"Central chemoreceptors are tempting because the problem is in the brain and the medulla is involved. But they sense CSF acidity and control breathing, not heart rate.",
"Peripheral chemoreceptors are tempting because they also affect heart rate. They respond to low oxygen, and they tend to speed the heart up, not slow it.",
"",
"Juxtaglomerular cells are tempting as a blood pressure sensor. They respond to kidney perfusion by releasing renin and have no direct effect on heart rate."
]
}
},
{
"t": "Lecture 12 · Special Circulation",
"s": "A patient with a right lower lobe pneumonia is placed with the affected lung down, and his oxygen saturation falls. Which normal mechanism is partly overcome by gravity in this position?",
"c": [
"Cerebral autoregulation of blood flow",
"Skin sympathetic constriction",
"Hypoxic pulmonary vasoconstriction",
"Renal tubuloglomerular feedback",
"Coronary metabolic vasodilation"
],
"a": 2,
"e": "In the lung, low oxygen in an alveolus makes the arterioles supplying it constrict. This hypoxic pulmonary vasoconstriction is the lung's way of matching blood flow to ventilation: blood is steered away from poorly ventilated alveoli toward well-ventilated ones, so less blood passes through the lung without picking up oxygen.\n\nIn this patient, the right lower lobe is filled with pneumonia and barely ventilated. Hypoxic vasoconstriction there normally limits how much blood goes through it. But gravity pulls blood toward the lowest parts of the lung. When he lies with the diseased lung down, gravity sends more blood into exactly the region that cannot oxygenate it, partly overriding the vasoconstriction. More blood bypasses gas exchange (a larger shunt), so his saturation falls. Turning him with the healthy lung down puts gravity on the side of the good lung and improves oxygenation (\"good lung down\").\n\nTakeaway: Hypoxic pulmonary vasoconstriction diverts blood from poorly ventilated alveoli; positioning the bad lung down partly overcomes it.",
"w": [
"Cerebral autoregulation keeps brain flow constant and has nothing to do with lung perfusion.",
"Skin sympathetic constriction controls heat loss, not ventilation–perfusion matching.",
"",
"Tubuloglomerular feedback regulates GFR in the kidney.",
"Coronary metabolic vasodilation matches heart muscle flow to its oxygen use, not lung perfusion."
],
"fig": [
"figs/crs/sc-hpv"
],
"viz": false,
"xp": {
"ask": "The stem describes worsening oxygenation when a patient with lobar pneumonia lies with that lung down, and asks which normal lung mechanism gravity is overriding. It is testing hypoxic pulmonary vasoconstriction.",
"core": "In most of the body, low oxygen makes blood vessels open up to bring more blood. The lung does the opposite. When an alveolus is not getting air, the small arteries feeding it tighten, sending blood elsewhere. That way, blood goes to the parts of the lung that can actually load oxygen.\n\nIn pneumonia, the infected lobe is filled with fluid and gets little air, so its vessels constrict and blood is redirected to healthy lung. This limits the drop in oxygen.\n\nGravity can undo some of that. Blood flows toward the lowest part of the lung, so lying with the sick side down pulls blood into the region that cannot oxygenate it. More blood passes through unventilated lung and oxygen saturation falls. Lying with the healthy lung down does the opposite.",
"pick": [
"Cerebral autoregulation is tempting as a famous local control mechanism. But it controls blood flow to the brain, not how the lungs match blood to air.",
"Skin sympathetic constriction is tempting because it involves vessels responding to conditions. It controls heat loss and has nothing to do with oxygenation.",
"",
"Tubuloglomerular feedback is tempting as another local feedback loop. It controls filtration in the kidney.",
"Coronary metabolic vasodilation is tempting because it also responds to oxygen. But it widens vessels in the heart; the lung's special response to low oxygen is constriction."
]
}
},
{
"t": "Lecture 12 · Special Circulation",
"s": "Which statement best contrasts the response to hypoxia in the lung with that in other vascular beds?",
"c": [
"Both lung and systemic vessels constrict",
"Lung vessels dilate, systemic ones constrict",
"Lung vessels constrict, systemic ones dilate",
"Both lung and systemic vessels dilate",
"Neither bed responds to hypoxia"
],
"a": 2,
"e": "Almost every vascular bed in the body answers low oxygen the same way: its arterioles dilate. Hypoxia, along with the metabolites that build up when tissue is short of oxygen (adenosine, CO₂, H⁺, lactate), relaxes arteriolar smooth muscle so more blood arrives. That makes sense for an organ that needs oxygen: more flow means more delivery.\n\nThe lung is the exception, because its job is the opposite. Pulmonary blood is not there to feed the lung; it is there to pick up oxygen. Sending more blood to a poorly ventilated alveolus would waste it, since that blood cannot load oxygen there. So low alveolar oxygen closes K⁺ channels in pulmonary arteriolar smooth muscle, depolarizing it and opening Ca²⁺ channels: the vessels constrict, and blood is redirected to ventilated alveoli.\n\nWhen the whole lung is hypoxic, as at high altitude or in chronic lung disease, this constriction happens everywhere at once, raising pulmonary artery pressure and eventually straining the right ventricle.\n\nTakeaway: Hypoxia dilates systemic arterioles but constricts pulmonary arterioles.",
"w": [
"Systemic arterioles dilate in hypoxia to increase oxygen delivery; only the lung constricts.",
"This reverses both responses: lung vessels constrict and systemic vessels dilate.",
"",
"Lung vessels do not dilate in hypoxia; they constrict to divert blood to ventilated alveoli.",
"Both beds respond strongly to hypoxia; it is one of the main local controls of flow."
],
"fig": [
"figs/crs/sc-hpv"
],
"viz": false,
"xp": {
"ask": "The question asks how the lung's blood vessels respond to low oxygen compared with the rest of the body. It is testing a basic contrast that underlies ventilation–perfusion matching.",
"core": "In muscle, brain, heart and gut, a lack of oxygen tells the small arteries to open up. The tissue is hungry, so it calls for more blood.\n\nThe lung plays by different rules because it is not using the blood for itself; it is loading the blood with oxygen. If one part of the lung is not getting air, sending blood there is pointless, because the blood will leave still short of oxygen. So in the lung, low oxygen makes the small arteries tighten, and blood is sent to areas that are breathing well.\n\nThis works well when only a patch of lung is affected. When the whole lung is low on oxygen, the vessels tighten everywhere, pulmonary pressure rises, and the right ventricle has to work harder.",
"pick": [
"Both constricting is tempting if you remember only the lung's response and apply it everywhere. The rest of the body dilates when short of oxygen.",
"This is the classic mix-up, swapping the two beds. Remember that systemic tissues want more blood when hypoxic, while the lung wants to avoid wasting blood on unventilated alveoli.",
"",
"Both dilating is tempting because dilation is the usual response to hypoxia. The lung is the one place where hypoxia does the opposite.",
"No response is tempting if you think oxygen control is only neural. Local oxygen levels are actually a powerful controller of vessel diameter in both beds."
]
}
},
{
"t": "Lecture 12 · Special Circulation",
"s": "In the fetus, which pathway takes the most oxygenated blood to the fetal brain?",
"c": [
"Pulmonary veins to the left atrium",
"Umbilical arteries to the aortic arch",
"SVC to right ventricle, through the ductus",
"IVC to RA, then through the foramen ovale",
"Portal vein to the right ventricle"
],
"a": 3,
"e": "Before birth the placenta does the work of the lungs. Oxygenated blood returns from the placenta in the umbilical vein, and most of it bypasses the liver through the ductus venosus into the inferior vena cava. So the IVC carries the best-oxygenated blood in the fetus into the right atrium.\n\nIn the right atrium, the shape of the atrial wall (the crista dividens and the eustachian valve) directs that IVC stream straight across the foramen ovale into the left atrium. From there it goes to the left ventricle and out the ascending aorta. The first branches of the aorta are the coronary arteries and the vessels to the head and arms, so the heart and brain receive the richest blood.\n\nBlood from the SVC, which is poorly oxygenated blood returning from the head, takes a different route: down through the tricuspid valve into the right ventricle and pulmonary trunk, then through the ductus arteriosus into the descending aorta, past the brain, to the lower body and back to the placenta.\n\nTakeaway: IVC → right atrium → foramen ovale → left heart → ascending aorta delivers the most oxygenated blood to the brain.",
"w": [
"Fetal lungs are not ventilated and receive little blood, so pulmonary veins carry little, poorly oxygenated blood.",
"Umbilical arteries carry deoxygenated blood from the fetus to the placenta, not to the aortic arch.",
"SVC blood crosses the ductus into the descending aorta, which supplies the lower body, not the brain.",
"",
"The portal vein does not connect to the right ventricle; umbilical blood bypasses the liver via the ductus venosus."
],
"fig": [
"figs/crs/sc-fetal"
],
"xp": {
"ask": "The question asks which route carries the best-oxygenated blood to the fetal brain. It is testing the layout of the fetal circulation and its shunts.",
"core": "A fetus gets its oxygen from the placenta, not the lungs. Oxygen-rich blood travels from the placenta in the umbilical vein, skips most of the liver through a shortcut called the ductus venosus, and enters the inferior vena cava, heading for the right atrium.\n\nInside the right atrium, that stream is aimed at a hole in the wall between the atria, the foramen ovale. It crosses into the left atrium, then the left ventricle, and is pumped into the ascending aorta. The first arteries off the ascending aorta go to the heart and the head, so the brain gets the best blood.\n\nBlood returning from the head through the superior vena cava goes the other way, into the right ventricle and through the ductus arteriosus to the lower body.",
"pick": [
"The pulmonary veins are the oxygen source after birth, which makes this tempting. In the fetus the lungs are filled with fluid and not breathing, so they add no oxygen.",
"Umbilical arteries are tempting because they are umbilical vessels. But they carry used blood away from the fetus to the placenta; the umbilical vein brings oxygenated blood in.",
"This route is real, but it carries the less oxygenated SVC blood, and the ductus joins the aorta beyond the head vessels, so it supplies the lower body.",
"",
"The portal vein is tempting because the umbilical vein runs near the liver. But oxygenated blood mostly bypasses the liver through the ductus venosus, and the portal vein does not reach the right ventricle."
]
}
},
{
"t": "Lecture 12 · Special Circulation",
"s": "A premature infant has a continuous machine-like murmur and bounding pulses. Which treatment closes the abnormal vessel?",
"c": [
"A beta-blocker such as propranolol",
"An ACE inhibitor such as captopril",
"An NSAID such as indomethacin",
"Supplemental oxygen alone",
"Prostaglandin E₁ infusion"
],
"a": 2,
"e": "A continuous \"machine-like\" murmur, heard through both systole and diastole, with bounding pulses in a premature infant is a patent ductus arteriosus. After birth, aortic pressure is higher than pulmonary pressure throughout the whole cycle, so blood flows from the aorta into the pulmonary artery continuously, making a continuous murmur. Blood leaking out of the aorta in diastole lowers diastolic pressure, widening the pulse pressure and giving bounding pulses.\n\nIn the fetus the ductus is held open by prostaglandin E₂, made by the placenta and the ductus itself, along with low oxygen tension. At birth the rise in oxygen and the loss of placental prostaglandins normally close it within days. Premature infants often keep it open because their ductus is less responsive to oxygen.\n\nIndomethacin (or ibuprofen) is an NSAID that blocks cyclooxygenase, lowering prostaglandin production and letting the ductus close. Prostaglandin E₁ (alprostadil) does the reverse and is used to keep the ductus open in duct-dependent congenital heart disease.\n\nTakeaway: Indomethacin closes a PDA; prostaglandin E₁ keeps it open.",
"w": [
"β-blockers lower heart rate and contractility but do not affect the prostaglandins holding the ductus open.",
"ACE inhibitors lower afterload but have no effect on ductal closure.",
"",
"Oxygen helps the ductus close naturally, but on its own it is not the treatment used to close a PDA.",
"Prostaglandin E₁ keeps the ductus open, the opposite of what is needed here."
],
"fig": [
"figs/crs/sc-fetal"
],
"xp": {
"ask": "The stem describes a premature infant with a continuous machine-like murmur and bounding pulses and asks which drug closes the abnormal vessel. It is testing recognition of a PDA and the role of prostaglandins in keeping it open.",
"core": "Before birth, a short vessel called the ductus arteriosus lets blood skip the lungs by joining the pulmonary artery to the aorta. Prostaglandins keep it open.\n\nAfter birth, oxygen levels rise and prostaglandin levels fall, so the ductus normally shuts within a few days. In premature babies it often stays open. Then blood leaks from the high-pressure aorta into the lower-pressure pulmonary artery all the time, causing a murmur that runs right through systole and diastole, like machinery.\n\nBecause prostaglandins hold the ductus open, the fix is a drug that blocks prostaglandin production. Indomethacin, an NSAID, does exactly that. Giving prostaglandin E₁ would do the opposite and keep it open.",
"pick": [
"Propranolol is tempting because a fast, bounding circulation sounds like something to slow down. It treats the heart rate, not the prostaglandins that keep the ductus open.",
"Captopril is tempting because it lowers afterload in heart failure. It does nothing to close the ductus.",
"",
"Oxygen is tempting because rising oxygen is one trigger for natural closure. But oxygen alone is not how a persistent PDA is closed; blocking prostaglandins is.",
"Prostaglandin E₁ is the drug you remember for the ductus, which makes it tempting. It keeps the ductus open, used when a baby depends on it; here we want it closed."
]
}
},
{
"t": "Lecture 12 · Special Circulation",
"s": "A 68-year-old man with bilateral renal artery stenosis starts an ARB and his GFR falls sharply. What normally maintained his GFR before the drug?",
"c": [
"Angiotensin II constricting efferent arterioles",
"Sympathetic dilation of efferent arterioles",
"Angiotensin II dilating afferent arterioles",
"Adenosine dilating efferent arterioles",
"Prostaglandins constricting afferent arterioles"
],
"a": 0,
"e": "GFR depends mostly on the pressure inside the glomerular capillaries. That pressure is set by two arterioles: the afferent arteriole that brings blood in and the efferent arteriole that carries it out. Constricting the efferent arteriole is like pinching the outflow of a hose: pressure builds up in the glomerulus behind it, and filtration is maintained.\n\nWith bilateral renal artery stenosis, the pressure reaching both kidneys is low. The kidneys sense this and release renin, so angiotensin II levels rise. Angiotensin II preferentially constricts the efferent arteriole, propping up glomerular capillary pressure and keeping GFR close to normal despite the reduced inflow.\n\nAn ARB blocks angiotensin II at its AT1 receptor. The efferent arteriole relaxes, glomerular pressure collapses, and GFR falls sharply, often with a rise in creatinine. That is why ACE inhibitors and ARBs are avoided in bilateral renal artery stenosis.\n\nTakeaway: In renal artery stenosis, GFR depends on angiotensin II constricting the efferent arteriole.",
"w": [
"",
"Sympathetic stimulation constricts renal arterioles; it does not dilate the efferent arteriole.",
"Angiotensin II acts mainly on the efferent arteriole, and it constricts rather than dilates.",
"Efferent dilation would lower glomerular pressure, and adenosine acts mainly on the afferent arteriole.",
"Prostaglandins dilate, not constrict, afferent arterioles, which is why NSAIDs can also lower GFR."
],
"fig": [
"figs/crs/sc-renal"
],
"viz": false,
"xp": {
"ask": "The stem describes bilateral renal artery stenosis and a sharp fall in GFR after starting an ARB, and asks what had been keeping GFR up. It is testing how angiotensin II controls glomerular pressure.",
"core": "Each glomerulus sits between two small arteries: one feeding blood in, the afferent arteriole, and one draining it out, the efferent arteriole. Filtration depends on the pressure in between. Squeezing the outflow vessel raises that pressure, like partly closing the end of a hose.\n\nWhen both renal arteries are narrowed, less pressure reaches the kidneys. The kidneys respond by making angiotensin II, which squeezes the efferent arterioles. That keeps pressure in the glomeruli high enough to filter, so GFR stays near normal.\n\nAn ARB blocks angiotensin II. The efferent arterioles relax, pressure in the glomeruli drops, and filtration falls. That is why these drugs are risky when both renal arteries are narrowed.",
"pick": [
"",
"Sympathetic input is tempting because it does change renal blood flow. But sympathetic nerves constrict renal arterioles, and the drug in the stem blocks angiotensin, not nerves.",
"This names the right hormone but the wrong vessel and action. Angiotensin II mainly constricts the outflow arteriole.",
"Adenosine is tempting as a local renal regulator. But it mainly constricts the afferent arteriole, and dilating the efferent arteriole would lower glomerular pressure, not maintain it.",
"Prostaglandins are tempting because they also protect GFR. But they do it by dilating the afferent arteriole, and the drug here blocks angiotensin II, not prostaglandins."
]
}
},
{
"t": "Lecture 13 · Heart Sounds & Murmurs",
"s": "A 25-year-old man's S2 splits on inspiration and becomes single on expiration. What causes the split?",
"c": [
"Delayed pulmonic valve closure",
"Delayed aortic valve cusp closure",
"Early pulmonic valve closure",
"Early tricuspid valve closure",
"Delayed mitral valve closure"
],
"a": 0,
"e": "The second heart sound has two parts: A2, the aortic valve closing, and P2, the pulmonic valve closing. At rest in expiration they close almost together and S2 sounds single.\n\nDuring inspiration, intrathoracic pressure falls. More blood is drawn into the right side of the heart, so the right ventricle fills more and takes longer to eject it. At the same time, the expanding lungs lower pulmonary vascular resistance and increase the capacitance of the pulmonary bed, so pulmonic pressure falls more slowly and the valve stays open a little longer. Both effects delay P2. The left side gets slightly less blood (it pools in the expanded lungs), so A2 comes marginally earlier. The gap between A2 and P2 widens and the split becomes audible.\n\nOn expiration everything reverses and the two sounds merge. This is normal, physiologic splitting, best heard at the left upper sternal border.\n\nTakeaway: Inspiration delays P2, producing normal physiologic splitting of S2.",
"w": [
"",
"A2 comes slightly earlier, not later, on inspiration, because left ventricular filling falls a little.",
"P2 comes later, not earlier, on inspiration; an early P2 would narrow the split.",
"The tricuspid valve closes at S1, not S2, so it cannot cause S2 splitting.",
"The mitral valve closes at S1, not S2; it plays no part in splitting of the second sound."
],
"fig": [
"figs/lib/wiggers-diagram.svg",
"figs/crs/hs-splitting"
],
"xp": {
"ask": "The stem describes S2 that splits on inspiration and becomes single on expiration in a healthy young man, and asks what causes the split. It is testing the physiology of normal S2 splitting.",
"core": "The second heart sound is made by two valves shutting at the end of systole: the aortic valve (A2) and the pulmonic valve (P2). Usually they close almost together.\n\nWhen you breathe in, the chest pressure drops and pulls extra blood into the right side of the heart. The right ventricle has more to pump out, so it takes a little longer, and the pulmonic valve shuts later. The lungs also expand, letting blood flow through them more easily, which keeps the pulmonic valve open a bit longer still.\n\nSo with each breath in, P2 drifts away from A2 and you hear two sounds. When you breathe out, they come back together. This is normal and is called physiologic splitting.",
"pick": [
"",
"A delayed aortic valve is tempting because splitting means one valve closes late. But in normal inspiration it is the pulmonic valve that is late; A2 actually comes slightly earlier.",
"This gets the valve right but the timing backwards. An early P2 would bring the two sounds closer together.",
"The tricuspid valve is tempting because it is on the right side, which fills more in inspiration. But it closes at S1, not S2.",
"Mitral closure is tempting as another valve sound, but it is part of S1, so it cannot split S2."
]
}
},
{
"t": "Lecture 13 · Heart Sounds & Murmurs",
"s": "A healthy 19-year-old has a soft low-pitched sound just after S2 heard at the apex in the left lateral position. What is the best interpretation?",
"c": [
"A paradoxically split S2",
"An opening snap of mitral stenosis",
"A pericardial friction rub",
"A pathologic S4 from a stiff ventricle",
"A normal S3 from rapid filling"
],
"a": 4,
"e": "A soft, low-pitched sound just after S2, best heard at the apex with the patient on the left side, is a third heart sound (S3). It occurs in early diastole, right after the mitral valve opens, when blood rushes from the atrium into the ventricle during rapid filling. The sound comes from that blood decelerating as it hits the ventricular wall.\n\nIn children, teenagers, athletes and pregnant women, rapid filling is vigorous and the ventricle is compliant, so an S3 is common and normal. In adults over about 40, an S3 usually means the ventricle is volume overloaded and dilated, as in systolic heart failure or severe mitral regurgitation, and it is then pathologic.\n\nHis age and good health make this a normal finding. An S4 would come just before S1, from the atrial kick against a stiff ventricle, and is usually pathologic at any age.\n\nTakeaway: S3 is a rapid-filling sound in early diastole: normal in the young, pathologic in older adults.",
"w": [
"Paradoxical splitting is a change in S2 itself, not an extra sound after it, and suggests LBBB or aortic stenosis.",
"An opening snap is a sharp, high-pitched sound and comes with a diastolic rumble in mitral stenosis.",
"A friction rub is a scratchy sound with up to three components, not a single soft diastolic thud.",
"S4 comes just before S1 in late diastole, not just after S2.",
""
],
"fig": [
"figs/lib/murmur-timing.svg",
"figs/crs/hs-wiggers"
],
"xp": {
"ask": "The stem describes a soft, low-pitched sound right after S2 at the apex in a healthy 19-year-old and asks what it represents. It is testing the timing and meaning of extra heart sounds.",
"core": "After the second heart sound, the mitral valve opens and blood pours from the left atrium into the ventricle. In a young, healthy heart that early rush is fast and strong. When the blood hits the ventricle wall and slows down, it can make a soft thud: the third heart sound, S3.\n\nIt is easiest to hear at the apex with the bell, with the person turned on their left side. In children, teenagers and athletes it is normal.\n\nIn older adults it usually means trouble: a big, overfilled ventricle, as in heart failure. The fourth heart sound is different. It comes just before S1, when the atrium pushes blood into a stiff ventricle.",
"pick": [
"Paradoxical splitting is tempting because it involves S2. But it changes how S2's two parts separate, rather than adding a new sound after S2, and it points to left bundle branch block or aortic stenosis.",
"An opening snap is tempting because it also follows S2 at the apex. But it is sharp and high-pitched, followed by a rumble, and the patient has no history of rheumatic disease.",
"A friction rub is tempting as another extra sound. But it is scratchy and often has several parts tied to atrial and ventricular movement, and it comes with chest pain from pericarditis.",
"S4 is the other extra heart sound, so it is easy to swap with S3. S4 comes right before S1; this sound comes right after S2.",
""
]
}
},
{
"t": "Lecture 13 · Heart Sounds & Murmurs",
"s": "A 74-year-old man with hypertension has an S4. Which echocardiographic finding is most likely?",
"c": [
"A dilated aortic root",
"A large left-to-right atrial shunt",
"A thickened, rumbling mitral valve",
"Concentric left ventricular hypertrophy",
"A dilated, thin-walled left ventricle cavity"
],
"a": 3,
"e": "S4 is a low-pitched sound in late diastole, just before S1. It is made when the atrium contracts and pushes its final bolus of blood into a ventricle that is too stiff to accept it easily. The blood decelerates abruptly against the stiff wall and produces the sound. Because it needs an atrial contraction, S4 disappears in atrial fibrillation.\n\nLong-standing hypertension means the left ventricle has been pumping against a high pressure for years. It adapts by laying down new sarcomeres in parallel, thickening the wall without enlarging the cavity: concentric hypertrophy. A thick wall is a stiff wall, so diastolic filling depends more on the atrial kick, and an S4 appears. The same picture is seen in aortic stenosis and hypertrophic cardiomyopathy.\n\nTakeaway: S4 = atrial kick into a stiff ventricle, usually from concentric left ventricular hypertrophy.",
"w": [
"A dilated aortic root causes aortic regurgitation with an early diastolic murmur, not an S4.",
"An atrial septal defect causes wide fixed splitting of S2, not an S4.",
"A thickened rumbling mitral valve is mitral stenosis, which prevents rather than produces an S4.",
"",
"A dilated, thin-walled ventricle from volume overload produces an S3, not an S4."
],
"fig": [
"figs/lib/murmur-timing.svg",
"figs/crs/hs-wiggers"
],
"xp": {
"ask": "The stem describes an S4 in an elderly man with hypertension and asks what the echocardiogram would show. It is testing what an S4 means about ventricular structure.",
"core": "Just before the ventricle contracts, the atrium gives a final squeeze to top it up. If the ventricle wall is stiff, the blood hits it abruptly and makes a sound: S4.\n\nYears of high blood pressure make the left ventricle push against a heavy load. Like a weightlifter's muscle, its wall gets thicker, but the chamber inside does not get bigger. This is called concentric hypertrophy. A thick wall is a stiff wall, and a stiff ventricle produces an S4.\n\nIn contrast, a big, floppy, dilated ventricle from too much volume tends to give an S3.",
"pick": [
"A dilated aortic root is tempting because it is linked with hypertension and age. But it causes aortic regurgitation and a diastolic murmur, not a stiff ventricle.",
"A shunt between the atria is tempting because S4 involves the atrium. But an ASD causes wide fixed splitting of S2, not an S4.",
"Mitral stenosis is tempting because it involves atrial pressure. But a narrowed mitral valve limits atrial emptying, so the atrial kick cannot slam into the ventricle and an S4 does not occur.",
"",
"This is the S3 picture. It is easy to mix up the two extra sounds, but a dilated, thin ventricle comes from volume overload, while S4 points to a thick, stiff one."
]
}
},
{
"t": "Lecture 13 · Heart Sounds & Murmurs",
"s": "A 78-year-old man has exertional syncope and a harsh late-peaking systolic murmur at the right second intercostal space radiating to the neck. Which pressure finding at catheterization is expected?",
"c": [
"Large v waves in the LA tracing",
"LV systolic pressure far above aortic",
"LA pressure far above LV in diastole",
"Equal LV and aortic pressures",
"Aortic diastolic pressure is very low"
],
"a": 1,
"e": "Syncope on exertion in an elderly man with a harsh, crescendo-decrescendo systolic murmur at the right second intercostal space radiating to the carotids is aortic stenosis, usually from age-related calcification of the valve. The later the murmur peaks, the more severe the narrowing.\n\nA narrowed valve is a fixed obstruction to outflow. To push blood through it, the left ventricle must generate a much higher systolic pressure than the aorta receives. At catheterization this appears as a large systolic pressure gradient: LV systolic pressure might be 200 mmHg while aortic systolic pressure is only 120 mmHg. Normally the two are almost equal during ejection because the open valve offers almost no resistance.\n\nThe fixed obstruction explains the symptoms too. During exercise the muscles' arterioles dilate, but cardiac output cannot rise across the stenosis, so blood pressure falls and he faints. The thick, hypertrophied ventricle also needs more oxygen, causing angina.\n\nTakeaway: Aortic stenosis creates a systolic pressure gradient between the left ventricle and the aorta.",
"w": [
"Large v waves in the left atrium are a sign of mitral regurgitation.",
"",
"A diastolic gradient from left atrium to left ventricle is mitral stenosis.",
"Equal LV and aortic pressures in systole are normal and rule out aortic stenosis.",
"Very low aortic diastolic pressure is a feature of aortic regurgitation."
],
"fig": [
"figs/lib/murmur-timing.svg",
"figs/crs/hs-phono"
],
"xp": {
"ask": "The stem describes exertional syncope and a harsh systolic murmur radiating to the neck in an elderly man and asks what catheterization would show. It is testing how aortic stenosis changes pressures across the valve.",
"core": "Normally, when the aortic valve opens, the left ventricle and the aorta share almost the same pressure, because blood flows freely between them.\n\nIn aortic stenosis the valve opening is narrowed by calcium. To force blood through that small hole, the ventricle must squeeze much harder. So the pressure inside the ventricle climbs well above the pressure in the aorta beyond the valve. That difference is the pressure gradient, and it grows as the stenosis worsens.\n\nThe narrow valve also limits how much the heart can increase its output. During exercise, the body's vessels open up, but the heart cannot pump enough through the narrowed valve, blood pressure falls and he faints.",
"pick": [
"Big v waves are tempting because they are a classic pressure-tracing finding. They come from blood leaking back into the left atrium in systole, which is mitral regurgitation, a different lesion.",
"",
"Left atrial pressure above ventricular pressure in diastole is the mitral stenosis pattern. It is tempting because it is another obstruction, but it affects filling, not ejection.",
"Equal pressures are what you expect in a normal heart. In aortic stenosis the valve causes a large gap between them.",
"Very low diastolic pressure is tempting because valve disease changes aortic pressure. But that pattern comes from aortic regurgitation, where blood leaks back into the ventricle."
]
}
},
{
"t": "Lecture 13 · Heart Sounds & Murmurs",
"s": "Four days after a myocardial infarction, a 63-year-old woman develops sudden pulmonary edema and a new holosystolic murmur at the apex radiating to the axilla. What is the most likely cause?",
"c": [
"Dressler syndrome",
"Ventricular free wall rupture",
"Papillary muscle rupture",
"Aortic valve calcification",
"Rheumatic mitral stenosis"
],
"a": 2,
"e": "A few days after a myocardial infarction, the dead muscle is at its softest: neutrophils and macrophages are clearing the necrotic tissue before scar tissue has formed. That is the window, roughly 3–7 days, for mechanical rupture.\n\nThe papillary muscles anchor the mitral valve leaflets through the chordae tendineae. The posteromedial papillary muscle has a single blood supply (usually from the right coronary artery), making it vulnerable after an inferior MI. If it ruptures, the mitral leaflet flails and the valve leaks wide open in systole: acute mitral regurgitation.\n\nA new holosystolic murmur at the apex radiating to the axilla is the mitral regurgitation murmur. Because it is sudden, the left atrium has not had time to enlarge. Its pressure shoots up, backs into the pulmonary veins, and causes sudden pulmonary edema.\n\nTakeaway: Sudden pulmonary edema and a new apical holosystolic murmur days after an MI = papillary muscle rupture.",
"w": [
"Dressler syndrome is autoimmune pericarditis weeks after an MI, with a friction rub, not a holosystolic murmur.",
"Free wall rupture causes tamponade and sudden collapse, not a new murmur.",
"",
"Aortic valve calcification develops over years and gives a systolic ejection murmur at the right upper sternal border.",
"Rheumatic mitral stenosis is chronic and causes a diastolic rumble, not a new holosystolic murmur."
],
"fig": [
"figs/lib/murmur-timing.svg",
"figs/crs/hs-mr-vwave"
],
"xp": {
"ask": "The stem describes sudden pulmonary edema and a new apical holosystolic murmur radiating to the axilla four days after an MI, and asks for the cause. It is testing the timing and features of post-MI mechanical complications.",
"core": "A few days after a heart attack, the damaged muscle is being cleared away by white blood cells, and the scar has not formed yet. This is when the weakened tissue is most likely to tear.\n\nThe papillary muscles are small muscles inside the left ventricle that hold the mitral valve leaflets in place through string-like chordae. If one tears, a leaflet flops back into the atrium with each heartbeat, so the valve leaks during systole. That leak produces a murmur that lasts all through systole, heard at the apex and spreading toward the armpit.\n\nBecause it happens suddenly, the left atrium cannot stretch to accommodate the leak. Pressure backs up into the lungs, and fluid floods them.",
"pick": [
"Dressler syndrome is tempting because it is a famous post-MI complication. But it is an inflammation of the pericardium weeks later, causing a scratchy rub rather than a holosystolic murmur.",
"Free wall rupture happens in the same time window, which makes it tempting. But blood fills the pericardial sac, causing tamponade and collapse, not a new murmur with pulmonary edema.",
"",
"Aortic valve calcification is tempting because it causes a systolic murmur in older patients. It develops over years, and its murmur is crescendo-decrescendo at the right upper sternal border, radiating to the neck.",
"Rheumatic mitral stenosis also involves the mitral valve. But it is a chronic disease, and stenosis gives a diastolic rumble, not a sudden holosystolic murmur."
]
}
},
{
"t": "Lecture 13 · Heart Sounds & Murmurs",
"s": "A 35-year-old woman with fatigue has a holosystolic blowing murmur at the apex radiating to the axilla. How does this lesion load the left ventricle?",
"c": [
"No change in left ventricular load",
"Volume overload with eccentric hypertrophy",
"Reduced preload and a small cavity",
"Pressure overload of the right ventricle only",
"Pressure overload with concentric hypertrophy"
],
"a": 1,
"e": "A holosystolic, blowing murmur at the apex radiating to the axilla is mitral regurgitation. With every systole, part of the left ventricular stroke volume goes backward into the left atrium instead of out the aorta.\n\nThat regurgitated blood does not disappear. In the next diastole it returns to the left ventricle along with the normal pulmonary venous return. So the ventricle must hold more blood at the end of diastole: its preload is raised. The problem is extra volume, not extra pressure.\n\nThe heart adapts to volume overload by adding sarcomeres in series, lengthening the muscle fibers and enlarging the chamber. This is eccentric hypertrophy: a larger cavity with a wall that thickens only in proportion. For a while the bigger ventricle maintains forward output, but over years it can dilate further and fail, causing fatigue and breathlessness.\n\nTakeaway: Regurgitant valve lesions cause volume overload and eccentric hypertrophy; stenotic outflow lesions cause pressure overload and concentric hypertrophy.",
"w": [
"Mitral regurgitation definitely adds load: the regurgitated blood returns to the ventricle every beat.",
"",
"Preload is raised, not reduced, because the regurgitated volume comes back each diastole.",
"The main load falls on the left ventricle; right-sided effects appear only late with pulmonary hypertension.",
"Pressure overload with concentric hypertrophy is the pattern of aortic stenosis or hypertension."
],
"fig": [
"figs/lib/murmur-timing.svg",
"figs/crs/hs-mr"
],
"xp": {
"ask": "The stem describes the murmur of mitral regurgitation and asks what kind of load it places on the left ventricle. It is testing the difference between volume and pressure overload.",
"core": "In mitral regurgitation, some of the blood the ventricle pumps leaks backward into the left atrium. In the next filling phase that same blood flows back into the ventricle, on top of the usual amount returning from the lungs.\n\nSo the ventricle is handling extra volume every beat. Over time it stretches to make room, adding length to its muscle cells so the chamber gets bigger. This is called eccentric hypertrophy, and it is the heart's response to too much volume.\n\nCompare that with aortic stenosis or high blood pressure, where the problem is pushing against resistance. There the wall thickens inward, a pattern called concentric hypertrophy.",
"pick": [
"No change in load is tempting if you think the leaked blood is simply lost. It is not; it returns to the ventricle and adds to each fill.",
"",
"Reduced preload is tempting if you focus on the lower forward output. But the backward leak comes back to the ventricle, so filling increases.",
"The right ventricle is tempting because high left atrial pressure can eventually raise lung pressures. That is a late effect; the direct load is on the left ventricle.",
"Concentric hypertrophy is the other famous pattern, so it is easy to mix them up. It comes from pressure overload, as in aortic stenosis, not from a leaking valve."
]
}
},
{
"t": "Lecture 13 · Heart Sounds & Murmurs",
"s": "A 66-year-old man has a BP of 170/50 mmHg, head bobbing with each heartbeat and visible nail bed pulsations. Which murmur is expected?",
"c": [
"Early diastolic decrescendo at the left sternal border",
"Mid-diastolic rumble at the apex after an opening snap",
"Continuous machine-like murmur below the clavicle",
"Holosystolic blowing murmur at the apex",
"Crescendo-decrescendo systolic at the right upper sternal border"
],
"a": 0,
"e": "A blood pressure of 170/50 mmHg means a pulse pressure of 120 mmHg, far above normal. Head bobbing with each beat (de Musset sign) and visible pulsation in the nail beds (Quincke pulse) are signs of a hyperdynamic, wide pulse pressure circulation, and together they point to aortic regurgitation.\n\nIn aortic regurgitation the aortic valve does not seal in diastole, so blood leaks back from the aorta into the left ventricle. Aortic pressure falls fast during diastole, giving the very low diastolic pressure. The ventricle then has to eject both the normal stroke volume and the volume that leaked back, so systolic pressure and stroke volume are large. The large stroke volume followed by a quick runoff produces the bounding pulses and visible pulsations.\n\nThe murmur comes from that backflow: it begins right after S2, when aortic pressure is highest, and fades as the pressure difference narrows, an early diastolic, high-pitched, blowing decrescendo murmur, best heard at the left sternal border with the patient leaning forward.\n\nTakeaway: Wide pulse pressure with bounding pulse signs + early diastolic decrescendo murmur at the left sternal border = aortic regurgitation.",
"w": [
"",
"An opening snap and mid-diastolic rumble at the apex is mitral stenosis, which narrows rather than widens pulse pressure.",
"A continuous machine-like murmur is a PDA, usually found in infants.",
"A holosystolic apical murmur is mitral regurgitation, which does not cause a wide pulse pressure.",
"A crescendo-decrescendo systolic murmur at the right upper sternal border is aortic stenosis, with a narrow pulse pressure."
],
"fig": [
"figs/lib/murmur-timing.svg",
"figs/crs/hs-ar"
],
"xp": {
"ask": "The stem describes a wide pulse pressure with head bobbing and nail bed pulsations and asks which murmur you would hear. It is testing recognition of aortic regurgitation from its physical signs.",
"core": "Start with the blood pressure: 170 over 50. The gap between the top and bottom numbers is huge. A low bottom number means blood is draining out of the aorta very quickly between beats.\n\nThat happens when the aortic valve leaks. After each beat, some blood flows back into the left ventricle. The ventricle then has extra blood to push out next time, so the top number rises. The big swing between high and low pressure makes the pulse bound so strongly that the head nods and the nail beds pulse.\n\nThe leak happens in diastole, right after the valve should have closed, when the pressure difference is greatest. So the murmur starts right after S2 and fades: an early diastolic decrescendo murmur at the left sternal border.",
"pick": [
"",
"Mitral stenosis is tempting because it also has a diastolic murmur. But its rumble comes later in diastole after an opening snap, and it does not widen pulse pressure.",
"A PDA is tempting because it also causes bounding pulses and a wide pulse pressure. But it occurs in infants and gives a continuous murmur, not one confined to diastole.",
"Mitral regurgitation is tempting as another leaky valve. But it leaks in systole, gives a holosystolic murmur at the apex, and does not cause this wide pulse pressure.",
"Aortic stenosis is tempting because it is the other aortic valve disease in older adults. It narrows the pulse pressure and gives a systolic murmur, the opposite of this picture."
]
}
},
{
"t": "Lecture 13 · Heart Sounds & Murmurs",
"s": "A 40-year-old woman who had rheumatic fever as a child develops atrial fibrillation. Which murmur is most likely present?",
"c": [
"Early diastolic decrescendo at the left sternal border",
"Late systolic murmur after a midsystolic click",
"High-pitched holosystolic murmur at the apex",
"Opening snap then a low-pitched diastolic rumble",
"Crescendo-decrescendo murmur to the carotids"
],
"a": 3,
"e": "Rheumatic fever in childhood can damage heart valves through an autoimmune reaction to streptococcal antigens. Years later the most common consequence is mitral stenosis: the leaflets thicken and their edges fuse, narrowing the opening.\n\nWith a narrow mitral valve, blood cannot leave the left atrium easily in diastole. Left atrial pressure rises, and over time the atrium dilates. A large, stretched atrium has disorganized electrical activity, which leads to atrial fibrillation. That is the link in this stem: rheumatic fever → mitral stenosis → left atrial enlargement → AF.\n\nThe sounds come from the stiff valve. When left ventricular pressure falls below the high left atrial pressure, the stiff leaflets snap open, producing an opening snap just after S2. Blood then flows turbulently through the narrow opening, giving a low-pitched mid-diastolic rumble, best heard at the apex with the bell and the patient on the left side.\n\nTakeaway: Rheumatic fever → mitral stenosis → left atrial enlargement → atrial fibrillation; opening snap followed by a diastolic rumble.",
"w": [
"An early diastolic decrescendo murmur is aortic regurgitation, a less common rheumatic lesion that does not dilate the left atrium the same way.",
"A midsystolic click with a late systolic murmur is mitral valve prolapse, which is not rheumatic.",
"Mitral regurgitation can be rheumatic, but stenosis is the most common rheumatic lesion and the classic cause of AF.",
"",
"A crescendo-decrescendo murmur to the carotids is aortic stenosis, usually calcific in older patients."
],
"fig": [
"figs/lib/murmur-timing.svg",
"figs/crs/hs-ms"
],
"xp": {
"ask": "The stem describes a woman with childhood rheumatic fever who now has atrial fibrillation, and asks which murmur she most likely has. It is testing the link between rheumatic mitral disease and atrial enlargement.",
"core": "Rheumatic fever can scar the heart valves years after a strep infection. The mitral valve is hit most often, and the usual result is stenosis: the leaflets stiffen and stick together, leaving a narrow opening.\n\nWith a narrow valve, the left atrium struggles to empty into the ventricle. Pressure builds up and the atrium stretches over time. A stretched atrium is prone to chaotic electrical activity, so atrial fibrillation develops.\n\nOn listening, the stiff valve makes a snap as it is forced open early in diastole, then blood rumbles through the narrow opening. So you hear an opening snap followed by a low diastolic rumble at the apex.",
"pick": [
"Aortic regurgitation is tempting because rheumatic disease can affect the aortic valve too. But mitral stenosis is far more common and is the lesion that enlarges the left atrium and triggers AF.",
"Mitral valve prolapse is tempting because it is another mitral lesion with a distinctive sound. It is a connective tissue problem, not rheumatic, and rarely leads to AF in this way.",
"Mitral regurgitation is tempting because it also enlarges the left atrium and can be rheumatic. But stenosis is the classic rheumatic lesion, and the question asks for the most likely one.",
"",
"Aortic stenosis is tempting as a common valve disease. In older adults it is usually calcific, not rheumatic, and it does not dilate the left atrium."
]
}
}
]
},
{
"course": "crs",
"subject": "Respiratory & Blood Physiology",
"name": "CRS Physiology · Respiratory & Blood NBME",
"prefix": "ncr1",
"note": "NBME-style questions for the blood and respiratory physiology lectures · grows each lecture",
"qs": [
{
"id": "ncp1110",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "A 4-year-old boy is brought in after a fall at preschool. His right knee is swollen, warm and painful, and he has had similar episodes after minor bumps. His mother's brother had the same problem. Studies show a prolonged aPTT, a normal prothrombin time, a normal platelet count and a normal bleeding time. Which of the following is the most likely cause?",
"c": [
"Factor VIII deficiency",
"Factor VII deficiency",
"Von Willebrand factor deficiency",
"Immune platelet destruction",
"Vitamin K deficiency"
],
"a": 0,
"e": "Start with the bleeding pattern. Bleeding into a joint (hemarthrosis) after minor trauma, recurring since early childhood, is deep-tissue bleeding, the signature of a clotting-factor problem rather than a platelet problem. Platelet problems cause surface bleeding: petechiae, nosebleeds, gum bleeding.\n\nNext, the family history. An affected maternal uncle in a boy means the mother is a carrier of an X-linked recessive trait. The two X-linked bleeding disorders are hemophilia A (factor VIII) and hemophilia B (factor IX).\n\nThe labs confirm it. The aPTT measures the intrinsic and common pathways, so a prolonged aPTT with a normal PT puts the defect in the intrinsic arm: factors XII, XI, IX or VIII. A normal platelet count and bleeding time show the platelet plug forms normally. Of the X-linked options, factor VIII deficiency is about five times more common than factor IX deficiency, so hemophilia A is the most likely answer.\n\nTakeaway: Hemarthrosis + X-linked pattern + isolated long aPTT = hemophilia A (factor VIII).",
"w": [
"",
"Factor VII deficiency prolongs the PT, not the aPTT, because factor VII is in the extrinsic pathway.",
"von Willebrand disease is autosomal and prolongs the bleeding time, causing mucosal rather than joint bleeding.",
"Immune platelet destruction lowers the platelet count and prolongs the bleeding time, both of which are normal here.",
"Vitamin K deficiency prolongs the PT as well as the aPTT and is not X-linked."
],
"fig": [
"figs/lib/bleeding-labs.svg",
"figs/crs/hm-disorders"
],
"xp": {
"ask": "The stem describes a boy with joint bleeding after minor falls, an affected maternal uncle, and an isolated prolonged aPTT, and asks for the cause. It is testing how bleeding pattern, inheritance and lab tests together locate a clotting defect.",
"core": "Bleeding problems come in two flavors. If platelets are the problem, you get bleeding from skin and mucous membranes: tiny red spots, nosebleeds, bleeding gums. If clotting factors are the problem, you get bleeding deep inside: into joints and muscles. This boy's swollen, painful knee points to a clotting factor.\n\nHis uncle on his mother's side had the same thing. That pattern, passed through carrier mothers to sons, is X-linked. The X-linked bleeding disorders are hemophilia A (factor VIII) and B (factor IX).\n\nThe aPTT checks the intrinsic pathway, where factors VIII and IX sit; the PT checks the extrinsic pathway. Only his aPTT is long, so the problem is intrinsic. Factor VIII deficiency is far more common, so hemophilia A fits best.",
"pick": [
"",
"Factor VII is tempting because it is another single-factor deficiency. But factor VII belongs to the extrinsic pathway, so it would prolong the PT, which is normal here.",
"von Willebrand disease is tempting because it can prolong the aPTT too. But it is autosomal, causes mucosal bleeding, and prolongs the bleeding time, which is normal here.",
"Immune platelet destruction is tempting for a child who bleeds. But it lowers the platelet count and causes petechiae, and his platelets are normal.",
"Vitamin K deficiency is tempting as a cause of factor deficiency. But it affects factors II, VII, IX and X together, so the PT would be long too, and it is not inherited."
]
}
},
{
"id": "ncp1111",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "A 62-year-old woman is started on an intravenous anticoagulant after a pulmonary embolism. Her aPTT is used to adjust the dose, and the effect begins within minutes of starting the infusion. Which mechanism best explains this drug's action?",
"c": [
"It blocks vitamin K epoxide reductase",
"It increases antithrombin III activity",
"It irreversibly inhibits platelet cyclooxygenase",
"It converts plasminogen into active plasmin",
"It directly inhibits factor Xa after oral dosing"
],
"a": 1,
"e": "Three clues identify the drug: it is given intravenously, it works within minutes, and its dose is adjusted using the aPTT. That is unfractionated heparin.\n\nHeparin is not an anticoagulant on its own. It works by binding antithrombin III, a natural inhibitor that circulates in plasma. Binding changes antithrombin's shape and speeds up its inactivation of thrombin (IIa) and factor Xa by 1,000-fold or more. Because antithrombin is already present in the blood, the effect begins as soon as heparin arrives. Thrombin and Xa sit in the common pathway and the intrinsic pathway feeds into them, so the aPTT is used to monitor the dose. Its effect is reversed with protamine sulfate.\n\nWarfarin is the contrast: an oral drug that blocks vitamin K epoxide reductase, so it only lowers new factor synthesis and takes days to work, and it is monitored with the PT/INR.\n\nTakeaway: Heparin activates antithrombin III; it works immediately, is monitored by the aPTT and reversed with protamine.",
"w": [
"Blocking vitamin K epoxide reductase is warfarin's action, which is oral, slow and monitored by the PT.",
"",
"Irreversible COX inhibition is aspirin, an antiplatelet drug that prolongs the bleeding time, not the aPTT.",
"Converting plasminogen to plasmin is how thrombolytics such as alteplase dissolve clots.",
"Direct oral Xa inhibitors are given by mouth and are not titrated by the aPTT."
],
"fig": [
"figs/lib/coag-cascade.svg",
"figs/crs/hm-labs-drugs"
],
"xp": {
"ask": "The stem describes an IV anticoagulant that acts within minutes and is adjusted using the aPTT, and asks how it works. It is testing recognition of heparin and its mechanism.",
"core": "Your blood carries its own brake on clotting, a protein called antithrombin III. On its own it works slowly.\n\nHeparin attaches to antithrombin and makes it work about a thousand times faster. Antithrombin then shuts down thrombin and factor Xa, the two most important enzymes near the end of the clotting cascade.\n\nBecause the brake protein is already in the blood, heparin works as soon as it is infused. Doctors follow its effect with the aPTT and can reverse it quickly with protamine. Warfarin works differently: it stops the liver from making new clotting factors, so it takes days.",
"pick": [
"Vitamin K blockade is tempting because it is the other classic anticoagulant. But warfarin is oral, takes days to work, and is followed with the PT, not the aPTT.",
"",
"Aspirin is tempting because it also prevents clots. But it works on platelets, does not affect the aPTT, and is used to prevent arterial clots rather than treat a pulmonary embolism by IV infusion.",
"Plasmin activation is tempting because the patient has a clot to dissolve. That is what thrombolytics do; heparin prevents new clotting rather than dissolving existing clot.",
"Factor Xa inhibition is tempting because heparin does reduce Xa activity. But this choice describes oral direct inhibitors, and heparin acts through antithrombin, not directly."
]
}
},
{
"id": "ncp1112",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "A 70-year-old man with sepsis develops oozing from his intravenous sites and gums. Laboratory studies show a prolonged prothrombin time, a prolonged aPTT, a platelet count of 48,000 per microliter, a markedly elevated D-dimer and a low fibrinogen level. Which process best explains these findings?",
"c": [
"Isolated deficiency of plasma factor VIII",
"Impaired gamma-carboxylation in the liver",
"Consumption of clotting factors",
"Antibody-mediated platelet destruction",
"Defective platelet adhesion to collagen"
],
"a": 2,
"e": "Oozing from IV sites and gums in a septic patient means he is bleeding from many places at once. The labs explain why.\n\nSepsis releases tissue factor from damaged endothelium and monocytes, switching on the clotting cascade throughout the body. Tiny clots form in small vessels everywhere. Each of those clots uses up clotting factors, fibrinogen and platelets faster than the liver and marrow can replace them. That is disseminated intravascular coagulation (DIC): clotting and bleeding at the same time.\n\nThe lab pattern follows. With factors used up in both pathways, the PT and aPTT are prolonged. Platelets fall (48,000/µL) because they are trapped in microclots. Fibrinogen falls because it is converted into fibrin. And because the body's plasmin system keeps breaking down those cross-linked fibrin clots, the D-dimer, a fragment only produced from cross-linked fibrin, is markedly raised.\n\nTakeaway: DIC = long PT and aPTT, low platelets, low fibrinogen, high D-dimer, from consumption of clotting factors.",
"w": [
"Isolated factor VIII deficiency prolongs only the aPTT and does not lower platelets or fibrinogen.",
"Impaired γ-carboxylation (vitamin K deficiency) prolongs the PT and aPTT but leaves platelets, fibrinogen and D-dimer normal.",
"",
"Antibody-mediated platelet destruction lowers platelets but leaves the PT, aPTT and fibrinogen normal.",
"Defective platelet adhesion (von Willebrand disease) does not lower platelets or fibrinogen or raise D-dimer."
],
"fig": [
"figs/lib/bleeding-labs.svg",
"figs/crs/hm-disorders",
"figs/crs/hm-labs-drugs"
],
"xp": {
"ask": "The stem describes a septic patient bleeding from many sites, with every clotting test abnormal and a very high D-dimer, and asks which process explains it. It is testing recognition of disseminated intravascular coagulation.",
"core": "In severe infection, the body switches on clotting in small vessels everywhere at once. Thousands of tiny clots form.\n\nMaking all those clots uses up the ingredients: clotting factors, fibrinogen and platelets. Once they run low, the patient can no longer form clots where they are needed, so he oozes from needle sites and gums. That is why it is called a consumption problem.\n\nEach lab fits. Both clotting times are long because factors from both pathways are used up. Platelets and fibrinogen are low because they went into the clots. And the body keeps breaking those clots down, releasing D-dimer, which rises sharply.",
"pick": [
"Factor VIII deficiency is tempting because the aPTT is prolonged. But it would not affect the PT, platelets or fibrinogen, and nothing explains a high D-dimer.",
"Vitamin K deficiency is tempting because both clotting times are long. But it lowers only the factors the liver makes, leaving platelets, fibrinogen and D-dimer normal.",
"",
"Antibody destruction of platelets is tempting because the platelet count is low. But that would leave the clotting times and fibrinogen normal.",
"A platelet adhesion defect is tempting for mucosal bleeding like gum oozing. But it does not lower the platelet count, use up fibrinogen or raise the D-dimer."
]
}
},
{
"id": "ncp1113",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "A 25-year-old woman reports frequent nosebleeds, bleeding gums after brushing and heavy menstrual periods. Her father has similar symptoms. Her platelet count and prothrombin time are normal, but her bleeding time and aPTT are both prolonged. Which of the following is the most likely diagnosis?",
"c": [
"Hemophilia A",
"Immune thrombocytopenic purpura",
"Vitamin K deficiency",
"Von Willebrand disease",
"Factor XIII deficiency"
],
"a": 3,
"e": "Nosebleeds, bleeding gums and heavy periods are mucocutaneous bleeding, which points to a problem with the platelet plug. Her father has the same problem, so the trait passes from father to daughter: autosomal, most often dominant.\n\nThe labs narrow it to von Willebrand factor. A normal platelet count with a prolonged bleeding time means platelets are present but are not forming a plug properly. von Willebrand factor is the bridge that lets platelets stick to exposed collagen: it binds collagen on one end and platelet GpIb on the other. Without enough of it, adhesion fails.\n\nvWF has a second job: it carries factor VIII in plasma and protects it from breakdown. When vWF is low, factor VIII is cleared faster and its level falls, so the aPTT can be prolonged too. The PT stays normal because the extrinsic pathway does not use factor VIII.\n\nTakeaway: von Willebrand disease prolongs the bleeding time and often the aPTT, because vWF both anchors platelets and carries factor VIII.",
"w": [
"Hemophilia A is X-linked, causes joint bleeding and has a normal bleeding time.",
"ITP lowers the platelet count, which is normal here.",
"Vitamin K deficiency prolongs the PT, which is normal here, and is not inherited.",
"",
"Factor XIII deficiency leaves all screening tests normal, including the bleeding time and aPTT."
],
"fig": [
"figs/lib/bleeding-labs.svg",
"figs/crs/hm-disorders"
],
"xp": {
"ask": "The stem describes mucosal bleeding in a woman whose father has the same problem, with a normal platelet count, a long bleeding time and a long aPTT. It asks for the diagnosis, testing how von Willebrand factor links platelets and the clotting cascade.",
"core": "Bleeding from the nose, gums and uterus is surface bleeding, which usually means platelets are not plugging small vessel injuries well. She has a normal number of platelets, so the problem is how they stick.\n\nPlatelets need a bridge to stick to a damaged vessel wall: von Willebrand factor. It holds onto collagen in the wall with one end and onto platelets with the other. Without enough of it, the plug forms slowly and the bleeding time is long.\n\nvon Willebrand factor also carries factor VIII around the blood and protects it. When vWF is low, factor VIII falls too, which is why the aPTT can be prolonged. Her father having it fits, because the gene is not on the X chromosome.",
"pick": [
"Hemophilia A is tempting because the aPTT is long. But it is X-linked, so it would not pass from father to daughter as a disease, and it causes joint bleeding with a normal bleeding time.",
"ITP is tempting for mucosal bleeding in a young woman. But ITP means a low platelet count, and hers is normal.",
"Vitamin K deficiency is tempting because it causes bleeding with abnormal clotting tests. But it prolongs the PT, which is normal here, and it does not run in families.",
"",
"Factor XIII deficiency is tempting as a rare inherited bleeding disorder. But it leaves every screening test normal, and here two are abnormal."
]
}
},
{
"id": "ncp1114",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "During an operation, a surgeon packs a bleeding wound with a thromboplastin-rich tissue preparation and the blood clots within about 15 seconds. Which sequence of events explains this rapid clotting?",
"c": [
"Collagen activates XII, then XI and then IX",
"Thrombin activates XIII to cross-link fibrin",
"Plasmin digests fibrin into degradation products",
"Protein C and protein S degrade Va and VIIIa",
"Tissue factor binds VII and activates X"
],
"a": 4,
"e": "Thromboplastin is tissue factor: the membrane protein released from damaged tissue that starts the extrinsic pathway. Packing a wound with it floods the blood with tissue factor.\n\nTissue factor binds circulating factor VII in the presence of calcium, forming the TF–VIIa complex. That complex cleaves factor X to Xa directly, skipping the intrinsic steps (XII, XI, IX, VIII). Factor Xa then joins factor Va, platelet phospholipid and calcium to form prothrombinase, which converts prothrombin to thrombin, and thrombin converts fibrinogen to fibrin.\n\nBecause it has so few steps, the extrinsic pathway is fast: a clot can form in about 15 seconds, compared with minutes for the intrinsic pathway. The same reaction is what the PT test measures: adding tissue factor and calcium to plasma and timing the clot.\n\nTakeaway: Tissue factor + factor VII activates factor X directly; the extrinsic pathway clots in seconds.",
"w": [
"Collagen activating XII, XI and IX is the intrinsic pathway, which takes minutes, not seconds.",
"Thrombin activating XIII is the last stabilizing step, not the trigger for rapid clotting.",
"Plasmin digesting fibrin is fibrinolysis, which dissolves clots rather than forming them.",
"Protein C and S degrade Va and VIIIa, slowing clotting rather than speeding it.",
""
],
"fig": [
"figs/lib/coag-cascade.svg",
"figs/crs/hm-extrinsic"
],
"xp": {
"ask": "The stem describes a wound packed with a thromboplastin-rich preparation that clots in about 15 seconds, and asks which sequence explains the speed. It is testing the extrinsic pathway.",
"core": "There are two ways into the clotting cascade. The intrinsic route starts when blood touches collagen and passes through several factors in turn, which takes minutes. The extrinsic route is a shortcut.\n\nDamaged tissue releases tissue factor, also called thromboplastin. Tissue factor grabs factor VII from the blood, and together they switch on factor X directly. Factor X then helps turn prothrombin into thrombin, and thrombin turns fibrinogen into fibrin.\n\nWith so few steps, the extrinsic route can make a clot in about 15 seconds. A handy memory trick: tissue factor is factor III, and 3 plus 7 equals 10.",
"pick": [
"The intrinsic sequence is tempting because it is the other main way to start clotting. But it involves more steps and takes minutes, and the trigger here is tissue factor, not collagen.",
"Factor XIII activation is tempting because it is part of making a firm clot. But it is the final step, stabilizing fibrin, not what starts clotting quickly.",
"Plasmin is tempting as another enzyme acting on fibrin. But it breaks clots down rather than building them.",
"Protein C and S are tempting because they act on factors in the cascade. But they shut clotting down; they would slow, not speed, clot formation.",
""
]
}
},
{
"id": "ncp1115",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "A 10-day-old infant who was born at home and received no injections at birth presents with bleeding from the umbilical stump and bruising. Laboratory studies show a prolonged prothrombin time and a prolonged aPTT with a normal platelet count and normal fibrinogen. Which group of factors is most likely deficient?",
"c": [
"Factors II, VII, IX and X",
"Factors V and VIII only",
"Factors XI and XII only",
"Fibrinogen and factor XIII",
"Von Willebrand factor and factor VIII"
],
"a": 0,
"e": "Bleeding from the umbilical stump and bruising in a 10-day-old born at home without birth injections is vitamin K deficiency bleeding of the newborn. Babies are born with low vitamin K: little crosses the placenta, breast milk contains little, and the gut has not yet been colonized by the bacteria that make it. That is why hospitals give an intramuscular vitamin K injection at birth.\n\nThe liver needs vitamin K to γ-carboxylate glutamate residues on factors II, VII, IX and X, and proteins C and S. Carboxylation lets these factors bind calcium and anchor to platelet phospholipid membranes. Without it, they are made but cannot work.\n\nThe labs follow. Factor VII is in the extrinsic pathway, so the PT is prolonged; factor IX is in the intrinsic pathway and factors II and X in the common pathway, so the aPTT is prolonged as well. Platelets and fibrinogen are not vitamin K dependent, so they stay normal.\n\nTakeaway: Missing the vitamin K shot leaves factors II, VII, IX and X (and proteins C and S) non-functional, prolonging both the PT and aPTT.",
"w": [
"",
"Factors V and VIII are not vitamin K dependent; their lack would point to liver failure or a combined inherited defect.",
"Factors XI and XII would prolong only the aPTT and are not vitamin K dependent.",
"Fibrinogen is normal here, and factor XIII deficiency does not prolong the PT or aPTT.",
"vWF and factor VIII deficiency is von Willebrand disease, which does not prolong the PT."
],
"fig": [
"figs/lib/coag-cascade.svg",
"figs/crs/hm-labs-drugs"
],
"xp": {
"ask": "The stem describes bleeding in a home-born newborn who did not receive birth injections, with both the PT and aPTT prolonged, and asks which factors are deficient. It is testing the vitamin K dependent factors.",
"core": "Newborns start life with very little vitamin K. Not much crosses the placenta, breast milk has little, and the gut bacteria that make it have not moved in yet. That is why newborns get a vitamin K shot.\n\nThe liver uses vitamin K to finish making certain clotting factors, adding a chemical group that lets them grab calcium and stick to platelet surfaces. Those factors are II, VII, IX and X, plus the anticlotting proteins C and S. Without vitamin K they are made but do not work.\n\nFactor VII affects the PT, factor IX affects the aPTT, and factors II and X affect both, so both tests are prolonged. Platelets and fibrinogen do not need vitamin K, so they stay normal.",
"pick": [
"",
"Factors V and VIII are tempting because they are well-known clotting factors. But vitamin K is not needed to make them, so its lack does not affect them.",
"Factors XI and XII are tempting as other cascade factors. But they are not vitamin K dependent, and their absence would prolong only the aPTT.",
"Fibrinogen and factor XIII are tempting because both are needed for a stable clot. But fibrinogen is normal here, and neither needs vitamin K.",
"von Willebrand factor with factor VIII is tempting as a common bleeding cause. But that would not prolong the PT, and missing a vitamin K shot would not cause it."
]
}
},
{
"id": "ncp1116",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "A 33-year-old woman has had two unprovoked deep vein thromboses, and her mother had a clot during pregnancy. Testing shows normal thrombin generation and normal thrombomodulin, but very low levels of the protein that the thrombin-thrombomodulin complex normally activates. Which factors remain active longer than normal in this patient?",
"c": [
"Factors IXa and XIa",
"Factors Va and VIIIa",
"Thrombin and factor Xa",
"Tissue factor and factor VIIa",
"Factors XIIa and XIIIa"
],
"a": 1,
"e": "Two unprovoked DVTs and a mother who clotted in pregnancy suggest an inherited tendency to clot (thrombophilia). The stem then describes the missing protein by its activation: normal thrombin, normal thrombomodulin, but very low levels of what the thrombin–thrombomodulin complex activates. That protein is protein C.\n\nThrombin is a pro-clotting enzyme, but when it binds thrombomodulin on intact endothelium, it switches roles and activates protein C. Activated protein C, with protein S as its cofactor, cleaves and inactivates factors Va and VIIIa. Those two are cofactors that speed up the key steps: VIIIa in the tenase complex (activating X) and Va in prothrombinase (making thrombin).\n\nWith protein C deficient, Va and VIIIa stay active longer than they should, more thrombin is produced, and clots form in veins. Factor V Leiden causes a similar picture from the other side: factor V is altered so activated protein C cannot cleave it.\n\nTakeaway: Activated protein C and protein S inactivate factors Va and VIIIa; deficiency leaves them active and causes venous thrombosis.",
"w": [
"IXa and XIa are not substrates of activated protein C.",
"",
"Thrombin and Xa are inactivated mainly by antithrombin, not protein C.",
"TF–VIIa is inhibited by tissue factor pathway inhibitor, not protein C.",
"XIIa and XIIIa are not targets of protein C."
],
"fig": [
"figs/lib/coag-cascade.svg",
"figs/crs/hm-anticoag"
],
"xp": {
"ask": "The stem describes recurrent clots and a low level of the protein activated by the thrombin–thrombomodulin complex, and asks which factors stay active too long. It is testing the protein C pathway.",
"core": "Clotting needs brakes, or clots would spread through the whole circulation. One important brake starts with thrombin itself.\n\nWhen thrombin lands on healthy vessel wall, it binds a receptor called thrombomodulin. That changes its job: instead of making clots, it activates protein C. Activated protein C, with its helper protein S, chops up factors Va and VIIIa. Those two factors normally speed up clotting a lot, so cutting them slows the cascade down.\n\nIf protein C is missing, Va and VIIIa keep working longer than they should, more thrombin is made, and clots form too easily, especially in veins.",
"pick": [
"IXa and XIa are tempting because they are intrinsic pathway factors near VIIIa. But protein C does not attack them.",
"",
"Thrombin and Xa are tempting because they are the main clotting enzymes. But their brake is antithrombin, the protein heparin enhances, not protein C.",
"Tissue factor and VIIa are tempting because they start clotting. Their brake is a different protein, tissue factor pathway inhibitor.",
"XIIa and XIIIa are tempting as the first and last factors. Neither is controlled by protein C."
]
}
},
{
"id": "ncp1117",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "A 12-year-old boy has bled for days from his umbilical stump as a newborn and now bleeds again hours after minor injuries, though bleeding stops normally at first. His prothrombin time, aPTT, platelet count and bleeding time are all normal. Which protein is most likely deficient?",
"c": [
"Von Willebrand factor",
"Antihemophilic factor",
"Fibrin-stabilizing factor",
"Tissue thromboplastin",
"Prothrombin from the liver"
],
"a": 2,
"e": "Prolonged bleeding from the umbilical stump at birth and bleeding that starts again hours after minor injuries, even though it stops normally at first, describe clots that form but do not hold.\n\nEvery screening test is normal. A normal platelet count and bleeding time show the platelet plug forms well. A normal PT and aPTT show the cascade runs all the way to fibrin, since those tests end when fibrin strands first appear. So whatever is missing must act after fibrin forms.\n\nThat is factor XIII, the fibrin-stabilizing factor. Thrombin activates it to XIIIa, a transglutaminase that forms covalent cross-links between fibrin monomers. Cross-linking turns a soft gel into a tough mesh that resists stress and plasmin. Without it, the clot forms on time but falls apart or is digested within hours, so bleeding returns later. A special test, clot solubility in urea, is needed to find it.\n\nTakeaway: Delayed rebleeding with all routine tests normal suggests factor XIII deficiency.",
"w": [
"von Willebrand factor deficiency prolongs the bleeding time and often the aPTT.",
"Antihemophilic factor is factor VIII, whose deficiency prolongs the aPTT.",
"",
"Tissue thromboplastin is tissue factor; its absence would prolong the PT.",
"Low prothrombin would prolong both the PT and the aPTT."
],
"fig": [
"figs/lib/bleeding-labs.svg",
"figs/crs/hm-common"
],
"xp": {
"ask": "The stem describes bleeding that stops normally and then starts again hours later, with every routine clotting test normal, and asks which protein is missing. It is testing the final, stabilizing step of clot formation.",
"core": "The routine clotting tests measure how quickly a clot first appears. The PT and aPTT stop the clock as soon as fibrin strands form. The bleeding time checks the platelet plug. So if all of them are normal, the clot is forming on time.\n\nBut a freshly formed fibrin clot is soft, like jelly. To become strong, its strands need to be stitched together. Factor XIII does that stitching, linking fibrin strands with strong chemical bonds.\n\nWithout factor XIII, the clot forms on schedule but is weak. Over the next few hours it breaks down, and bleeding starts again. That is the pattern in this boy, and it is also why the newborn umbilical stump bled for days.",
"pick": [
"von Willebrand factor is tempting as the most common inherited bleeding disorder. But it would prolong the bleeding time, which is normal here.",
"Antihemophilic factor (factor VIII) is tempting because hemophilia causes bleeding after injury. But it would prolong the aPTT.",
"",
"Tissue thromboplastin is tempting because it starts clotting after injury. But without it the PT would be long.",
"Prothrombin is tempting because thrombin is central to clotting. But a low level would prolong both the PT and the aPTT."
]
}
},
{
"id": "ncp1118",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "A 58-year-old man is given alteplase two hours after the onset of an acute ischemic stroke. Which of the following best describes how this drug dissolves the occluding thrombus?",
"c": [
"It increases antithrombin III activity",
"It blocks vitamin K dependent carboxylation",
"It blocks platelet GpIIb and IIIa receptors",
"It converts plasminogen into plasmin",
"It irreversibly inhibits platelet cyclooxygenase"
],
"a": 3,
"e": "Alteplase is recombinant tissue plasminogen activator (t-PA), the same enzyme the endothelium releases naturally to clear clots.\n\nWhen a clot forms, plasminogen, an inactive enzyme from plasma, is trapped inside it, bound to the fibrin strands. t-PA binds fibrin as well and converts that bound plasminogen into plasmin right where it is needed. Plasmin then digests the fibrin mesh, breaking the clot into fibrin degradation products and D-dimers and reopening the artery. Plasmin can also break down fibrinogen and factors V and VIII, which adds to the bleeding risk.\n\nBecause brain tissue dies quickly without blood, alteplase must be given within a few hours of stroke onset, after a CT has excluded hemorrhage.\n\nTakeaway: Alteplase (t-PA) converts plasminogen into plasmin, which digests fibrin and dissolves the clot.",
"w": [
"Enhancing antithrombin III is how heparin works; it prevents new clot but does not dissolve existing clot.",
"Blocking vitamin K dependent carboxylation is warfarin, which takes days and does not dissolve clots.",
"GpIIb/IIIa blockers such as abciximab stop platelet aggregation but do not break down fibrin.",
"",
"Irreversible COX inhibition is aspirin, an antiplatelet drug that prevents rather than dissolves clots."
],
"fig": [
"figs/crs/hm-fibrinolysis"
],
"xp": {
"ask": "The question asks how alteplase dissolves the clot in an acute ischemic stroke. It is testing the fibrinolytic system.",
"core": "Your body has a built-in clot-dissolving system. Its key enzyme is plasmin, which chops up fibrin. Plasmin normally circulates in an inactive form, plasminogen, and some of it gets trapped inside every clot as it forms.\n\nBlood vessel walls release an activator called tissue plasminogen activator, t-PA. It switches the trapped plasminogen into plasmin, and the plasmin then breaks the clot apart from within.\n\nAlteplase is t-PA made in the lab. Given early in a stroke, it dissolves the clot blocking the brain artery. Drugs like heparin, warfarin and aspirin only prevent new clots; they cannot remove one already there.",
"pick": [
"Heparin's mechanism is tempting because heparin is a well-known anticoagulant used in clots. But it stops clots from growing; it does not break down existing fibrin.",
"Warfarin's mechanism is tempting as another anticoagulant. It lowers clotting factor production over days and has no effect on a clot that has already formed.",
"GpIIb/IIIa blockade is tempting because platelets are part of the clot. These drugs stop platelets clumping but cannot break the fibrin mesh.",
"",
"Aspirin is tempting because it is used in stroke. It reduces future platelet clumping but does not dissolve the clot causing this stroke."
]
}
},
{
"id": "ncp1119",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "A researcher incubates normal plasma in a plastic tube with a calcium chelator and adds purified collagen. Factor XII is converted to factor XIIa and factor XI to factor XIa, but no further activation occurs. Which step is blocked?",
"c": [
"Conversion of factor XII to factor XIIa",
"Conversion of factor XI to factor XIa",
"Release of tissue factor from damaged cells",
"Binding of von Willebrand factor to collagen",
"Cleavage of factor IX by factor XIa"
],
"a": 4,
"e": "Ionic calcium (factor IV) is needed for nearly every step of the coagulation cascade, because the vitamin K dependent factors use calcium to bind the phospholipid surfaces where reactions happen. A calcium chelator such as citrate or EDTA removes it, which is how blood collection tubes stop blood from clotting.\n\nThere is one exception. The first two steps of the intrinsic pathway, contact activation of factor XII to XIIa and XIIa's cleavage of XI to XIa, do not need calcium. They happen on negatively charged surfaces like glass or collagen without it.\n\nThe next step is where calcium becomes essential: factor XIa cleaves factor IX to IXa only in the presence of ionic calcium. So in this tube XIIa and XIa appear, but the cascade stops at the activation of IX, and nothing downstream (IXa, Xa, thrombin, fibrin) is made.\n\nTakeaway: Only XII → XIIa and XIIa → XIa proceed without calcium; XIa cleaving IX is the first calcium-dependent step.",
"w": [
"XII → XIIa occurred, as the stem says, and does not need calcium.",
"XI → XIa also occurred and does not need calcium.",
"Tissue factor release is part of the extrinsic pathway and is not involved in this collagen-triggered reaction.",
"vWF binding to collagen concerns platelet adhesion, which is not tested in this plasma system.",
""
],
"fig": [
"figs/lib/coag-cascade.svg",
"figs/crs/hm-intrinsic-steps"
],
"xp": {
"ask": "The stem describes plasma with a calcium chelator where XII and XI are activated but nothing further happens, and asks which step is blocked. It is testing which cascade steps need calcium.",
"core": "Most clotting reactions happen on the surface of platelets, and calcium acts like glue that holds the clotting factors onto that surface. Remove the calcium and most reactions stop. That is how blood tubes with citrate or EDTA keep blood liquid.\n\nThe first two steps of the intrinsic pathway are different. When factor XII touches a charged surface like collagen or glass, it activates itself and then activates factor XI, and neither step needs calcium.\n\nThe very next step, factor XIa activating factor IX, does need calcium. So in this tube the cascade gets as far as XIa and then stops.",
"pick": [
"Activation of XII is tempting because it is the first step. But the stem says XIIa formed, and this step does not need calcium.",
"Activation of XI is tempting as the step just before the block. But the stem says XIa formed, and this step also works without calcium.",
"Tissue factor release is tempting because it is how clotting begins in a wound. But this experiment uses collagen and plasma, which run the intrinsic pathway.",
"vWF binding is tempting because collagen is involved. But that step attaches platelets, and the question asks about clotting factor activation.",
""
]
}
},
{
"id": "ncp1120",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "A 28-year-old woman with immune thrombocytopenia has a platelet count of 12,000 per microliter and petechiae over both shins. A sample of her blood forms a clot, but over the next hour the clot neither shrinks nor expresses serum. Which normal process has failed?",
"c": [
"Clot retraction by platelet contraction",
"Conversion of fibrinogen into fibrin monomers",
"Cross-linking of fibrin by factor XIIIa",
"Digestion of fibrin fibers by plasmin",
"Activation of protein C by thrombomodulin"
],
"a": 0,
"e": "A normal clot does not just sit there. Within 20 to 60 minutes it shrinks and squeezes out serum. That clot retraction pulls the edges of a damaged vessel together and makes the plug denser.\n\nRetraction is done by platelets. Activated platelets send out spicules that attach to the fibrin strands. Inside the platelets, contractile proteins (thrombosthenin, actin and myosin) contract, pulling on the fibrin like a hand closing on a net. More platelets mean more contraction.\n\nWith a platelet count of 12,000/µL, there are far too few platelets to pull the fibrin together. Her blood still clots, because fibrin formation depends on clotting factors, which are normal, but the clot stays loose and does not express serum. The same lack of platelets explains her petechiae.\n\nTakeaway: Clot retraction is performed by platelets and fails in severe thrombocytopenia.",
"w": [
"",
"Fibrinogen-to-fibrin conversion occurred, since her blood did clot.",
"Factor XIII cross-linking strengthens fibrin but does not shrink the clot or squeeze out serum.",
"Plasmin digests clots over hours to days; a failure of it would not stop the clot from shrinking.",
"Protein C activation is an anticoagulant pathway and is not involved in retraction."
],
"fig": [
"figs/lib/bleeding-labs.svg",
"figs/crs/hm-fibrinolysis"
],
"xp": {
"ask": "The stem describes a patient with very low platelets whose blood clots but does not shrink or release serum, and asks which process failed. It is testing the role of platelets in clot retraction.",
"core": "After blood clots, the clot slowly tightens. Within an hour it shrinks and squeezes out a clear fluid, serum. This pulls the edges of a cut vessel together.\n\nPlatelets do the squeezing. They latch onto the fibrin strands with tiny arms, then their internal muscle-like proteins contract, drawing the strands closer together.\n\nWith very few platelets, there is not enough pulling force. The blood still clots, because the clotting factors make fibrin normally, but the clot stays loose and swollen. Her low platelets also explain the tiny red spots on her shins.",
"pick": [
"",
"Fibrin formation is tempting because it is the core of clotting. But her blood did clot, so fibrin was made.",
"Factor XIII cross-linking is tempting because it strengthens the clot. But it does not make the clot shrink; platelets do.",
"Plasmin digestion is tempting because it acts on clots afterward. But it breaks clots down over a longer time and does not cause shrinkage.",
"Protein C is tempting as part of clot regulation. But it turns off clotting factors and has no role in pulling the clot tight."
]
}
},
{
"id": "ncp1121",
"t": "Lecture 14 · Hemostasis & Blood Coagulation",
"s": "A patient takes low-dose aspirin daily. Which laboratory test is most likely to be abnormal as a result of this medication?",
"c": [
"Prothrombin time",
"Bleeding time",
"Activated partial thromboplastin time",
"Platelet count",
"Fibrinogen concentration"
],
"a": 1,
"e": "Aspirin irreversibly acetylates cyclooxygenase-1 in platelets. Platelets have no nucleus, so they cannot make new enzyme, and the effect lasts for the rest of each platelet's 8–12 day life.\n\nCOX-1 is needed to make thromboxane A₂, the signal an activated platelet releases to recruit and activate more platelets and to constrict the vessel. Without thromboxane, platelets still stick to collagen, but they do not recruit neighbors or aggregate well, so the platelet plug forms slowly.\n\nThe bleeding time tests exactly that: how long a small standard cut takes to stop bleeding, which depends on the platelet plug. So aspirin prolongs the bleeding time. The PT and aPTT measure the clotting factor cascade in plasma, which aspirin does not touch. Platelet count and fibrinogen are also unchanged.\n\nTakeaway: Aspirin blocks platelet thromboxane A₂ and prolongs the bleeding time, leaving PT and aPTT normal.",
"w": [
"The PT measures extrinsic and common factors, which aspirin does not affect.",
"",
"The aPTT measures intrinsic and common factors, which aspirin does not affect.",
"Aspirin impairs platelet function, not platelet numbers.",
"Aspirin has no effect on fibrinogen."
],
"fig": [
"figs/lib/bleeding-labs.svg",
"figs/crs/hm-labs-drugs"
],
"xp": {
"ask": "The question asks which lab test daily aspirin will make abnormal. It is testing what each coagulation test measures and how aspirin works.",
"core": "Clotting has two parts: the platelet plug and the clotting factor cascade. Each lab test looks at one of them. The PT and aPTT time how fast plasma makes fibrin, so they test clotting factors. The bleeding time times how long a small cut takes to stop, which depends on platelets plugging it.\n\nAspirin acts on platelets. It permanently disables an enzyme, COX-1, that platelets need to make thromboxane, the chemical signal that calls other platelets in and makes them clump. Without it, the plug forms slowly.\n\nSo the bleeding time gets longer, while the clotting factor tests stay normal. The platelet count is also normal: the platelets are there, they just do not work as well.",
"pick": [
"The PT is tempting because people often think of aspirin as a blood thinner like warfarin. But aspirin does not affect clotting factors, so the PT stays normal.",
"",
"The aPTT is tempting because it is the test used for heparin, another blood thinner. Aspirin acts on platelets, not the factors the aPTT measures.",
"Platelet count is tempting because aspirin is an antiplatelet drug. But it disables platelets without lowering their number.",
"Fibrinogen is tempting as part of clotting. Aspirin has no effect on how much fibrinogen the liver makes."
]
}
},
{
"id": "ncp1122",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "A 26-year-old woman with type B blood is transfused with type A red cells after a postpartum hemorrhage. Fifteen minutes later she has fever, chills and back pain, and her urine is red-brown. Which of the following is the immediate mechanism of red cell destruction?",
"c": [
"IgM binding with complement attack",
"IgG opsonization with splenic macrophage phagocytosis",
"Direct lysis by donor cytotoxic T lymphocytes",
"Osmotic swelling of donor cells in hypotonic plasma",
"Mechanical shearing of cells by fibrin strands"
],
"a": 0,
"e": "A type B person's red cells carry B antigen, and her plasma already contains anti-A. These \"naturally occurring\" antibodies form in infancy after exposure to gut bacteria with A- and B-like sugars, so no previous transfusion is needed. They are mainly IgM.\n\nWhen type A cells enter her circulation, her anti-A IgM binds them within minutes. IgM is a pentamer with ten binding sites, so one molecule grips many A antigens on the same cell. That close cluster of bound antibody is exactly what complement protein C1q needs to attach, so the classical complement pathway is triggered at once. Complement builds the membrane attack complex (C5b–9), which punches holes in the donor cells and destroys them inside the blood vessels: intravascular hemolysis.\n\nFree hemoglobin then spills into the plasma and urine (red-brown urine), and complement fragments and cytokines cause fever, chills, back pain and hypotension. Severe cases develop DIC and acute kidney injury.\n\nTakeaway: ABO-incompatible transfusion = preformed IgM + complement → rapid intravascular hemolysis.",
"w": [
"",
"IgG opsonization with splenic clearance is extravascular hemolysis, typical of delayed reactions to minor antigens.",
"Donor T cells cause transfusion-associated GVHD, which develops over weeks, not minutes.",
"Transfused red cells are suspended in isotonic solution; osmotic swelling does not cause this reaction.",
"Mechanical shearing by fibrin occurs in microangiopathic hemolysis, not an ABO-mismatched transfusion."
],
"fig": [
"figs/lib/transfusion-reactions.svg",
"figs/crs/bg-igm-mac"
],
"xp": {
"ask": "The stem describes a type B woman given type A blood who within 15 minutes has fever, back pain and dark urine, and asks how the red cells are destroyed. It is testing the mechanism of acute hemolytic transfusion reaction.",
"core": "Everyone with type B blood already carries antibodies against type A cells. They form in infancy without any transfusion, and they are mostly IgM, a large antibody shaped like a five-pointed star.\n\nWhen type A cells arrive, those IgM antibodies latch onto them right away. IgM is especially good at switching on complement, a set of blood proteins that drill holes in the cells they target. The donor cells burst inside the blood vessels.\n\nThe burst cells release hemoglobin, which turns the urine dark. The immune reaction causes fever, chills and back pain. This all happens within minutes, which is why ABO errors are so dangerous.",
"pick": [
"",
"IgG with splenic clearance is tempting because it is how many antibody-coated cells are removed. But that is slower, happens outside blood vessels, and usually involves antibodies to minor antigens days later.",
"Donor T cells are tempting because they also attack after transfusion. But that is graft-versus-host disease, which takes weeks and attacks the patient's tissues.",
"Osmotic swelling is tempting because it can burst red cells. But stored blood is isotonic, and the timing and ABO mismatch point to antibodies.",
"Mechanical shearing is tempting as a cause of intravascular hemolysis. But it occurs in conditions like TTP or faulty heart valves, not in a mismatched transfusion."
]
}
},
{
"id": "ncp1123",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "A 30-year-old primigravida who is Rh-negative has a negative antibody screen at 28 weeks. Which of the following is the most appropriate next step?",
"c": [
"Repeat the antibody screen at 36 weeks only",
"Plan intrauterine transfusion of the fetus",
"Administer anti-D immunoglobulin now",
"Begin maternal plasmapheresis",
"Administer anti-D only if the fetus is anemic"
],
"a": 2,
"e": "An Rh-negative mother can make anti-D antibodies if Rh-positive fetal red cells enter her circulation. Small fetal-maternal bleeds occur during the third trimester and especially at delivery. Once she makes anti-D (IgG), it can cross the placenta in later pregnancies and destroy the red cells of an Rh-positive fetus: hemolytic disease of the newborn.\n\nA negative antibody screen at 28 weeks tells you she has not yet been sensitized. That is the window for prevention. Giving anti-D immunoglobulin (RhoGAM) now coats and clears any fetal Rh-positive cells that enter her blood before her immune system can respond, so she never makes her own anti-D. A second dose is given within 72 hours of delivery if the baby is Rh positive, and after any event that could cause fetal-maternal bleeding (amniocentesis, trauma, miscarriage).\n\nTakeaway: Rh-negative, unsensitized mother: give anti-D immunoglobulin at 28 weeks and again after delivery if the baby is Rh positive.",
"w": [
"Waiting until 36 weeks misses the period when sensitization can occur in the third trimester.",
"Intrauterine transfusion treats a fetus already anemic from maternal antibodies, which she does not have.",
"",
"Plasmapheresis removes existing antibodies; she has none.",
"Waiting for fetal anemia defeats the purpose; anti-D works only before sensitization."
],
"fig": [
"figs/crs/bg-rhogam"
],
"xp": {
"ask": "The stem describes an Rh-negative first-time pregnant woman with a negative antibody screen at 28 weeks, and asks for the next step. It is testing prevention of Rh sensitization.",
"core": "If a mother is Rh negative and her baby is Rh positive, a few of the baby's red cells can leak into her blood, mostly late in pregnancy and at birth. Her immune system may see them as foreign and make anti-D antibodies.\n\nThose antibodies are IgG, which can cross the placenta. In a later pregnancy they can attack the next baby's red cells. The first baby is usually spared because the antibodies form too late.\n\nA negative screen means she has not made any antibodies yet. Giving her anti-D immunoglobulin now clears any leaked fetal cells before her immune system notices them, so she never becomes sensitized. She gets another dose after delivery if the baby is Rh positive.",
"pick": [
"Waiting and rescreening is tempting because her screen is negative. But the risk of sensitization rises in the third trimester, so prevention at 28 weeks is standard.",
"Intrauterine transfusion is tempting as an Rh disease treatment. It is used when a fetus is already anemic from maternal antibodies; this mother has none.",
"",
"Plasmapheresis is tempting because it removes antibodies. But there are no antibodies to remove.",
"Giving anti-D only after anemia appears is tempting as a cautious approach. But once she has made antibodies, anti-D can no longer prevent it."
]
}
},
{
"id": "ncp1124",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "A 45-year-old man develops dyspnea 2 hours after a plasma transfusion. He is febrile and hypotensive, the chest x-ray shows bilateral infiltrates, and the BNP is normal. Which of the following is the most appropriate management?",
"c": [
"Intravenous furosemide and fluid restriction",
"Immediate exchange transfusion",
"Intravenous epinephrine and antihistamines",
"Intravenous sodium bicarbonate and mannitol",
"Supportive oxygen without diuretics"
],
"a": 4,
"e": "Breathing trouble within six hours of a transfusion with bilateral infiltrates on chest x-ray means fluid in the lungs. There are two causes, and the rest of the picture separates them.\n\nTransfusion-related acute lung injury (TRALI) is caused by antibodies in the donor plasma, usually anti-HLA or anti-neutrophil antibodies, often from multiparous female donors. They bind the recipient's neutrophils, which gather in the lung capillaries and damage them. The capillaries leak, and protein-rich fluid floods the alveoli. Plasma-rich products like FFP carry the highest risk. Patients are hypoxic, often febrile and hypotensive, and BNP is normal because the heart is not overloaded.\n\nTransfusion-associated circulatory overload (TACO) is the contrast: too much volume too fast, with hypertension, raised JVP and a high BNP.\n\nThis patient has fever, hypotension and a normal BNP, so it is TRALI. Treatment is supportive: oxygen and ventilation if needed. Diuretics do not help, because the problem is leaky capillaries, not excess volume, and in a hypotensive patient they can worsen shock.\n\nTakeaway: TRALI = hypoxia, fever, hypotension, normal BNP → supportive oxygen, no diuretics.",
"w": [
"Furosemide is for TACO with hypertension and a high BNP; in TRALI it can worsen hypotension.",
"Exchange transfusion is not a treatment for TRALI.",
"Epinephrine and antihistamines treat anaphylaxis, which causes wheeze and shock without bilateral infiltrates and fever.",
"Bicarbonate and mannitol were used to protect the kidneys in hemolytic reactions, not lung injury.",
""
],
"fig": [
"figs/lib/transfusion-reactions.svg",
"figs/crs/bg-trali-taco"
],
"xp": {
"ask": "The stem describes breathlessness, fever, hypotension and bilateral lung infiltrates two hours after plasma, with a normal BNP, and asks how to treat it. It is testing the difference between TRALI and TACO.",
"core": "Two transfusion reactions fill the lungs with fluid. In TACO, the patient simply got too much volume too fast. The heart cannot keep up, pressures rise, blood pressure is high and BNP, a heart-strain marker, is high. Diuretics fix it.\n\nIn TRALI, antibodies in the donor's plasma attack the patient's white blood cells, which then damage the lung capillaries. Fluid leaks into the lungs because the vessels are injured, not because there is too much volume. Patients often have fever and low blood pressure, and BNP is normal.\n\nThis patient has fever, low blood pressure and a normal BNP, so it is TRALI. Treatment is oxygen and support while the lungs heal. Diuretics will not help and may drop the blood pressure further.",
"pick": [
"Diuretics are tempting because the lungs are full of fluid. That works in TACO, but here the fluid comes from leaky vessels, and a low blood pressure makes diuretics risky.",
"Exchange transfusion is tempting as a way to remove the bad blood. But the lung damage is already done and this does not treat it.",
"Epinephrine is tempting because the patient is hypotensive after a transfusion. But anaphylaxis causes wheeze and hives, not fever and bilateral infiltrates.",
"Bicarbonate and mannitol are tempting as a transfusion reaction treatment. They were used for hemolytic reactions to protect the kidneys, not for lung injury.",
""
]
}
},
{
"id": "ncp1125",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "A 28-year-old man requires red cells and his antibody screen is positive. Which of the following best describes what the antibody screen detected?",
"c": [
"Anti-A or anti-B in his own plasma",
"An antibody to a non-ABO red cell antigen",
"Antibodies on the surface of his own red cells",
"HLA antibodies in the donor plasma",
"A deficiency of complement regulatory proteins"
],
"a": 1,
"e": "Before a transfusion, the lab runs a type and screen. The type finds the patient's ABO and Rh group. ABO antibodies (anti-A, anti-B) are expected from the type itself, so they are not what the screen looks for.\n\nThe antibody screen mixes the patient's plasma with reagent red cells of group O that carry many known minor antigens: Kell, Duffy, Kidd, other Rh antigens such as c and E, and so on. If the plasma reacts, the patient has an unexpected alloantibody against a non-ABO red cell antigen, usually formed after a previous transfusion or pregnancy. The lab then identifies which antigen, and the patient receives units that lack it. Missing such an antibody can cause a hemolytic reaction, often a delayed one.\n\nTakeaway: A positive antibody screen means the patient's plasma contains an antibody to a non-ABO red cell antigen.",
"w": [
"Anti-A and anti-B are expected and are detected by typing, not by the antibody screen.",
"",
"Antibodies on the patient's own red cells are detected by the direct Coombs test.",
"The antibody screen tests the recipient's plasma, not the donor plasma, and uses red cells, not HLA.",
"Complement regulatory protein deficiency (PNH) is found by flow cytometry, not an antibody screen."
],
"fig": [
"figs/crs/bg-pretx"
],
"xp": {
"ask": "The question asks what a positive antibody screen means in a patient needing red cells. It is testing what pretransfusion tests detect.",
"core": "Before blood is given, the lab checks two things. First the blood type: A, B, AB or O, and Rh. A type tells you which ABO antibodies the patient already has, because those come naturally.\n\nSecond, the antibody screen. The lab mixes the patient's plasma with test red cells that carry many other, smaller blood group antigens, such as Kell, Duffy and Kidd. People only make antibodies to these after being exposed, through an earlier transfusion or pregnancy.\n\nA positive screen means the patient has one of those unexpected antibodies. The lab then works out which one and chooses blood that lacks that antigen.",
"pick": [
"Anti-A or anti-B is tempting because they are the best-known red cell antibodies. But they are expected from the blood type, and the screen uses group O cells precisely to avoid detecting them.",
"",
"Antibodies coating his own cells is tempting because it also involves red cell antibodies. That is what the direct Coombs test looks for; the screen tests antibodies free in the plasma.",
"Donor HLA antibodies are tempting because they cause TRALI. But the screen tests the recipient's plasma against red cells, not donor plasma.",
"Complement regulator deficiency is tempting as a cause of red cell destruction. That is PNH, diagnosed by flow cytometry, not by an antibody screen."
]
}
},
{
"id": "ncp1126",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "A newborn of an Rh-negative mother has jaundice at 8 hours of life, hepatosplenomegaly and nucleated red cells on the smear. Which of the following is the most likely direct cause of the hepatosplenomegaly?",
"c": [
"Bilirubin deposition in hepatocytes",
"Portal venous congestion from heart failure",
"Bacterial sepsis with reticuloendothelial activation",
"Extramedullary hematopoiesis in the liver and spleen",
"Storage of unconjugated bilirubin in macrophages"
],
"a": 3,
"e": "Jaundice in the first 24 hours of life in the baby of an Rh-negative mother is hemolytic disease of the newborn until proven otherwise. Maternal anti-D IgG crossed the placenta and has been destroying the baby's Rh-positive red cells.\n\nAs the red cells are destroyed, the baby becomes anemic. The fetal marrow cannot keep up, so the body turns to the organs that made blood earlier in fetal life: the liver and spleen. They resume making red cells, called extramedullary hematopoiesis, and they enlarge. The rushed production releases immature nucleated red cells into the blood, which is why they appear on the smear.\n\nThe spleen also enlarges because it is removing antibody-coated red cells. The jaundice itself comes from the unconjugated bilirubin released by hemolysis, which the immature liver cannot clear quickly.\n\nTakeaway: Hemolytic disease of the newborn causes hepatosplenomegaly through extramedullary hematopoiesis in the liver and spleen.",
"w": [
"Bilirubin causes jaundice and, in the brain, kernicterus, but it does not enlarge the liver.",
"Heart failure (hydrops) can occur in severe cases, but the direct cause of organ enlargement is blood production.",
"Nothing suggests sepsis; the timing, Rh-negative mother and nucleated red cells point to hemolysis.",
"",
"Macrophages do process bilirubin from broken cells, but storing it does not explain organ enlargement."
],
"fig": [
"figs/crs/bg-hdn"
],
"xp": {
"ask": "The stem describes a newborn of an Rh-negative mother with early jaundice, an enlarged liver and spleen and nucleated red cells, and asks what directly enlarges the organs. It is testing the consequences of fetal hemolysis.",
"core": "The mother's antibodies have been destroying the baby's red cells before birth. The baby becomes anemic and needs to make red cells much faster than the bone marrow can manage.\n\nBefore the bone marrow took over, the fetal liver and spleen were the main blood-making organs. Under this pressure they start making blood again. That extra work makes them swell, and the rush releases immature red cells that still have a nucleus.\n\nThe jaundice comes from bilirubin released when red cells break down. It is a sign of hemolysis, but it is not what enlarges the liver and spleen.",
"pick": [
"Bilirubin in liver cells is tempting because jaundice is the most visible problem. But bilirubin turns the skin yellow without making the liver bigger.",
"Heart failure is tempting because severe fetal anemia can cause hydrops. But the stem points to blood production, shown by the nucleated red cells.",
"Sepsis is tempting because it can cause jaundice and an enlarged spleen. But the timing and the Rh-negative mother point to antibody-driven hemolysis.",
"",
"Bilirubin in macrophages is tempting because macrophages do process broken red cells. But that does not explain why the liver and spleen grow."
]
}
},
{
"id": "ncp1127",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "Which of the following patients is at greatest risk of transfusion-associated graft-versus-host disease if the unit is not irradiated?",
"c": [
"A child on chemotherapy receiving blood from a sibling",
"An adult with iron deficiency anemia receiving a random unit",
"A pregnant woman receiving a unit before delivery",
"A patient with sickle cell disease on chronic transfusion",
"A man with hemophilia A receiving factor concentrate"
],
"a": 0,
"e": "Transfusion-associated graft-versus-host disease happens when living T lymphocytes in a donor unit survive in the recipient, multiply, and attack the recipient's tissues. It is almost always fatal, with rash, diarrhea, liver injury and marrow failure.\n\nNormally the recipient's immune system recognizes donor T cells as foreign and destroys them. Two situations stop that from happening. One is an immunocompromised recipient, such as a child on chemotherapy, who cannot reject the donor cells. The other is a donor who is a close relative. Relatives may share an HLA haplotype, so the recipient's immune system does not see the donor cells as foreign, while the donor T cells still see the recipient's other haplotype as foreign and attack.\n\nA child on chemotherapy receiving blood from a sibling combines both risks. Irradiating the unit, which stops donor lymphocytes from dividing, prevents it.\n\nTakeaway: TA-GVHD risk is highest in immunocompromised recipients and with blood from relatives; irradiate the unit.",
"w": [
"",
"An immunocompetent adult receiving an unrelated unit will destroy donor lymphocytes.",
"Pregnancy does not suppress immunity enough to allow TA-GVHD.",
"Chronic transfusion raises the risk of alloantibodies and iron overload, but not TA-GVHD in an immunocompetent patient.",
"Factor concentrate contains no living lymphocytes."
],
"fig": [
"figs/lib/transfusion-reactions.svg",
"figs/crs/bg-processing"
],
"xp": {
"ask": "The question asks which patient is most at risk of transfusion-associated graft-versus-host disease. It is testing what allows donor lymphocytes to survive and attack.",
"core": "A unit of blood contains a few of the donor's white blood cells, including T cells. Usually the recipient's immune system spots them as foreign and kills them.\n\nTwo things can stop that. A recipient whose immune system is suppressed, such as a child on chemotherapy, cannot destroy them. And a donor who is a close relative may share tissue markers with the recipient, so the recipient does not recognize the donor cells as foreign. Those surviving donor T cells then multiply and attack the recipient's skin, gut, liver and bone marrow.\n\nThe child on chemotherapy receiving a sibling's blood has both risks. Irradiating the blood stops the donor T cells from dividing and prevents this.",
"pick": [
"",
"Iron deficiency anemia is tempting because it is a common reason to transfuse. But this patient's immune system works normally, and the donor is unrelated.",
"Pregnancy is tempting because it involves some immune tolerance. But it does not weaken immunity enough to let donor T cells take hold.",
"Sickle cell disease is tempting because these patients get many transfusions. Their risk is antibodies and iron overload, not GVHD.",
"Hemophilia is tempting because these patients receive blood products often. But factor concentrate contains no living cells."
]
}
},
{
"id": "ncp1128",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "A 55-year-old man receives 12 units of red cells after a ruptured aortic aneurysm. His ionized calcium falls and the QT interval lengthens. Which of the following explains this finding?",
"c": [
"Potassium leaking from stored red cells displaces calcium",
"Dilution of albumin lowers total calcium",
"Citrate in the stored units chelates ionized calcium",
"Hypothermia shifts calcium into the cells",
"Lactate accumulation binds calcium in the plasma"
],
"a": 2,
"e": "Stored blood is kept from clotting with citrate, which binds ionized calcium. Normally the liver metabolizes citrate quickly, so a unit or two has no effect.\n\nIn a massive transfusion, like 12 units for a ruptured aneurysm, citrate arrives faster than the liver can clear it, especially when the patient is hypotensive, cold and the liver is poorly perfused. The excess citrate chelates the recipient's ionized calcium. Ionized calcium is the form that matters for heart and muscle function, so its fall causes a prolonged QT, low blood pressure, reduced cardiac contractility, tetany and paresthesias. Calcium is replaced during massive transfusion for this reason.\n\nTakeaway: Massive transfusion lowers ionized calcium because citrate in stored blood chelates it.",
"w": [
"Stored blood does leak potassium, which can cause hyperkalemia, but potassium does not displace calcium.",
"Lower albumin reduces total calcium, but ionized calcium, which is what fell, stays normal.",
"",
"Hypothermia is a real risk of massive transfusion, but it does not shift calcium into cells.",
"Lactate does not bind enough calcium to cause hypocalcemia; citrate is the chelator."
],
"fig": [
"figs/crs/bg-components"
],
"xp": {
"ask": "The stem describes a man who received 12 units of red cells and now has low ionized calcium and a long QT, and asks why. It is testing a complication of massive transfusion.",
"core": "Blood bags contain citrate to stop the blood from clotting in storage. Citrate works by grabbing calcium, which clotting needs.\n\nWhen a patient gets one or two units, the liver breaks the citrate down quickly. When they get many units quickly, citrate builds up in their blood and starts grabbing their own calcium.\n\nFree calcium is what the heart and muscles need. When it falls, the QT interval lengthens, the heart pumps less forcefully and muscles twitch. That is why calcium is given during massive transfusions.",
"pick": [
"Potassium is tempting because stored blood does leak potassium, and high potassium affects the heart. But it does not lower calcium, and the ECG change would be peaked T waves, not a long QT.",
"Albumin dilution is tempting because it lowers total calcium. But it leaves ionized calcium normal, and here ionized calcium fell.",
"",
"Hypothermia is tempting because cold blood is a known problem. It causes arrhythmias and bleeding but does not shift calcium into cells.",
"Lactate is tempting because it rises in shock. It does not bind calcium enough to explain this."
]
}
},
{
"id": "ncp1129",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "A patient with a hemoglobin of 6.8 g/dL and no active bleeding is admitted to the intensive care unit. According to the restrictive transfusion strategy, what is the appropriate target range after transfusion?",
"c": [
"10 to 12 g/dL",
"9 to 10 g/dL",
"12 to 14 g/dL",
"Above 11 g/dL in all patients",
"7 to 9 g/dL"
],
"a": 4,
"e": "For most stable hospitalized patients, including ICU patients without active bleeding, a restrictive transfusion strategy is standard. Red cells are given when hemoglobin falls below 7 g/dL, and the goal is to bring it into the 7–9 g/dL range.\n\nLarge trials comparing restrictive with liberal thresholds (transfusing at 9–10 g/dL) found that the restrictive approach is at least as safe and avoids unnecessary transfusion risks: infection, TRALI, TACO, alloimmunization and iron overload. Healthy tissues tolerate a hemoglobin of 7 g/dL well because cardiac output and oxygen extraction increase to compensate.\n\nSome patients use a slightly higher threshold, such as 8 g/dL for those with coronary artery disease or undergoing cardiac or orthopedic surgery, but this patient fits the standard rule.\n\nTakeaway: Restrictive strategy: transfuse below 7 g/dL and aim for 7–9 g/dL.",
"w": [
"A 10–12 g/dL target is the old liberal approach, which adds transfusion risk without benefit.",
"9–10 g/dL was the liberal threshold in the trials; it is not the restrictive target.",
"12–14 g/dL is a normal range and far above any transfusion target.",
"No guideline aims for above 11 g/dL in all patients.",
""
],
"fig": [
"figs/crs/bg-components"
],
"xp": {
"ask": "The question asks the hemoglobin target after transfusion in a stable ICU patient using the restrictive strategy. It is testing current transfusion thresholds.",
"core": "Doctors used to transfuse blood until hemoglobin was back near 10 g/dL. Large studies showed that waiting until hemoglobin falls below 7 g/dL, and then aiming for 7 to 9, works just as well for most stable patients.\n\nThe body copes with moderate anemia by pumping more blood and pulling more oxygen from each red cell. Every unit of blood carries risks, from reactions to infections to fluid overload, so giving less is safer.\n\nThat is the restrictive strategy: transfuse below 7 and target 7 to 9 g/dL.",
"pick": [
"10–12 g/dL is tempting because it feels closer to normal. But aiming that high means more transfusions without better outcomes.",
"9–10 g/dL is tempting because it is close to the right range. It was the liberal threshold that the restrictive strategy was tested against.",
"12–14 g/dL is tempting because it is a normal hemoglobin. Transfusion is not meant to restore normal levels.",
"Above 11 in everyone is tempting as a simple rule. No guideline recommends it, and it would mean many needless transfusions.",
""
]
}
},
{
"id": "ncp1130",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "A kidney transplanted from a deceased donor becomes mottled and fails within minutes of reperfusion. Which of the following is the most likely cause?",
"c": [
"T lymphocyte-mediated attack on donor HLA",
"Preformed antibodies against the graft",
"Calcineurin inhibitor nephrotoxicity",
"Recurrence of the original glomerular disease",
"Donor lymphocytes attacking recipient tissue"
],
"a": 1,
"e": "A kidney that turns mottled and stops working within minutes of the clamps coming off is hyperacute rejection.\n\nIt is caused by antibodies the recipient already had before the transplant, most often against the donor's ABO antigens or HLA molecules, formed after earlier transfusions, pregnancies or transplants. As soon as donor blood vessels fill with the recipient's blood, these antibodies bind the graft endothelium. They activate complement immediately, the endothelium is damaged, platelets aggregate and thrombi plug the small vessels. The kidney becomes ischemic, mottled and cyanotic, and has to be removed.\n\nThis is why ABO matching and a pre-transplant crossmatch, which tests the recipient's serum against donor cells, are done. A positive crossmatch means the transplant should not go ahead.\n\nTakeaway: Hyperacute rejection within minutes = preformed recipient antibodies against the graft.",
"w": [
"T-cell attack on donor HLA causes acute cellular rejection over days to weeks.",
"",
"Calcineurin inhibitor toxicity develops over days to months of drug use, not minutes after reperfusion.",
"Recurrent glomerular disease takes months to years to appear in a transplant.",
"Donor lymphocytes attacking the recipient is graft-versus-host disease, which affects the host's tissues, not the graft."
],
"fig": [
"figs/crs/bg-transplant"
],
"xp": {
"ask": "The stem describes a transplanted kidney that becomes mottled and fails within minutes of reperfusion and asks for the cause. It is testing the types of transplant rejection by timing.",
"core": "Transplant rejection is sorted by how fast it happens, and the timing tells you the mechanism.\n\nRejection within minutes means the immune attack was ready before surgery. The recipient already had antibodies against the donor tissue, for example from blood type mismatch or from earlier pregnancies or transfusions. As soon as the new kidney fills with the recipient's blood, those antibodies stick to its blood vessels and trigger complement and clotting. The small vessels clot off and the kidney dies.\n\nRejection over days to weeks is usually T cells. Rejection over months to years is chronic damage to the vessels. A crossmatch before surgery is done to catch preformed antibodies.",
"pick": [
"T-cell attack is tempting because it is the most common form of rejection. But it needs days to build up, not minutes.",
"",
"Drug toxicity is tempting because calcineurin inhibitors damage the kidney. But that takes days or longer, and the drug has barely been given.",
"Recurrent disease is tempting because some kidney diseases return in the new kidney. That happens over months or years.",
"Donor lymphocytes are tempting because they are part of the transplant. But they attack the recipient's body, not the transplanted kidney."
]
}
},
{
"id": "ncp1131",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "A transplant recipient is started on a drug that binds cyclophilin and blocks calcineurin. Which of the following adverse effects is most characteristic of this drug?",
"c": [
"Bone marrow suppression with megaloblastic change",
"Hemorrhagic cystitis",
"Pulmonary fibrosis",
"Nephrotoxicity and gum overgrowth",
"Peripheral neuropathy with foot drop"
],
"a": 3,
"e": "A drug that binds cyclophilin and blocks calcineurin is cyclosporine. (Tacrolimus also blocks calcineurin but binds FKBP-12 instead.)\n\nCalcineurin is a phosphatase that activates the transcription factor NFAT in T cells after antigen recognition. Activated NFAT enters the nucleus and switches on interleukin-2, the growth signal T cells need to multiply. Blocking calcineurin stops IL-2 production, so T cells cannot expand and the graft is protected.\n\nCyclosporine's characteristic toxicity is nephrotoxicity: it constricts the afferent arterioles, lowering GFR, and causes interstitial fibrosis with long use. Other typical effects are gingival hyperplasia, hirsutism, hypertension, hyperkalemia and tremor. Tacrolimus shares the nephrotoxicity but causes more neurotoxicity and diabetes, without the gum and hair changes.\n\nTakeaway: Cyclosporine (cyclophilin, calcineurin) → nephrotoxicity, gingival hyperplasia and hirsutism.",
"w": [
"Megaloblastic marrow suppression is typical of methotrexate.",
"Hemorrhagic cystitis is caused by cyclophosphamide.",
"Pulmonary fibrosis is typical of bleomycin or busulfan.",
"",
"Peripheral neuropathy is caused by vincristine."
],
"fig": [
"figs/crs/bg-transplant"
],
"xp": {
"ask": "The stem describes a transplant drug that binds cyclophilin and blocks calcineurin, and asks for its characteristic side effect. It is testing recognition of cyclosporine.",
"core": "T cells need a signal to multiply after they recognize a foreign graft. That signal depends on an enzyme called calcineurin, which turns on the gene for interleukin-2, the T-cell growth factor.\n\nCyclosporine binds a protein called cyclophilin, and together they block calcineurin. Without IL-2, T cells cannot expand and the graft is protected.\n\nIts signature side effects are kidney damage, from tightening of the small arteries supplying the glomeruli, and overgrowth of the gums. It can also cause excess hair growth, high blood pressure and high potassium.",
"pick": [
"Megaloblastic marrow suppression is tempting because many immunosuppressants affect the marrow. It is the hallmark of methotrexate, which blocks folate metabolism.",
"Hemorrhagic cystitis is tempting as a well-known drug toxicity. It comes from cyclophosphamide's metabolite, acrolein.",
"Pulmonary fibrosis is tempting as another classic toxicity. It belongs to bleomycin and busulfan.",
"",
"Peripheral neuropathy is tempting as another drug side effect. It is the hallmark of vincristine."
]
}
},
{
"id": "ncp1132",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "An infant born to a mother with type O blood develops mild jaundice within 24 hours of birth. The infant is type A. The direct Coombs test is weakly positive. Which of the following best explains this presentation?",
"c": [
"Maternal anti-A IgG crossing the placenta",
"Maternal anti-A IgM crossing the placenta",
"Physiologic jaundice of the newborn",
"Glucose-6-phosphate dehydrogenase deficiency",
"Biliary atresia presenting in the first day"
],
"a": 0,
"e": "A type O mother naturally makes anti-A and anti-B antibodies. Unlike type A or B individuals, whose ABO antibodies are mostly IgM, type O people make a significant amount of IgG anti-A and anti-B. IgG is the only antibody class that crosses the placenta.\n\nHer IgG anti-A crosses to her type A baby and coats the baby's red cells, causing mild hemolysis. That explains jaundice within the first 24 hours and a weakly positive direct Coombs test (antibody on the baby's cells). It is usually mild because fetal red cells express A and B antigens weakly, and because A and B antigens on other fetal tissues soak up some antibody. ABO disease can occur in a first pregnancy, since the antibodies exist without prior exposure.\n\nTakeaway: Type O mother + type A or B baby → maternal IgG anti-A/B crosses the placenta → mild hemolytic disease, even in a first pregnancy.",
"w": [
"",
"IgM cannot cross the placenta because it is too large.",
"Physiologic jaundice appears after 24 hours and does not give a positive Coombs test.",
"G6PD deficiency causes hemolysis without antibodies, so the Coombs test is negative.",
"Biliary atresia causes conjugated jaundice after the first weeks, not hemolysis on day one."
],
"fig": [
"figs/crs/bg-abo-table"
],
"xp": {
"ask": "The stem describes a type A baby of a type O mother with jaundice in the first day and a weakly positive Coombs test, and asks for the explanation. It is testing ABO hemolytic disease of the newborn.",
"core": "Everyone makes antibodies against the ABO antigens they lack. Type O people lack both A and B, so they make anti-A and anti-B. In type O people, some of these antibodies are IgG.\n\nIgG is small enough to cross the placenta. So the mother's anti-A crosses to her type A baby, sticks to the baby's red cells and breaks some of them down. That causes jaundice on the first day and a positive Coombs test, which detects antibody on the baby's red cells.\n\nIt is usually mild because babies' red cells carry only weak A and B antigens. It can happen in a first pregnancy, since the mother already has these antibodies.",
"pick": [
"",
"IgM is tempting because most ABO antibodies are IgM. But IgM is too big to cross the placenta, so it cannot reach the baby.",
"Physiologic jaundice is tempting because it is so common. But it appears after the first day and the Coombs test is negative.",
"G6PD deficiency is tempting as a cause of newborn hemolysis. But it is not antibody-driven, so the Coombs test would be negative.",
"Biliary atresia is tempting as a cause of newborn jaundice. But it causes conjugated jaundice after a few weeks, not hemolysis on day one."
]
}
},
{
"id": "ncp1133",
"t": "Lecture 15 · Blood Groups & Transfusion",
"s": "A patient with known selective IgA deficiency and anti-IgA antibodies requires red cells. Which modification of the unit is most appropriate?",
"c": [
"Irradiated red cells",
"Leukoreduced red cells",
"Washed red cells",
"Volume-reduced red cells",
"Fresh units less than 7 days old"
],
"a": 2,
"e": "People with selective IgA deficiency can make antibodies against IgA, because their immune system has never seen it as self. If they receive a blood product containing donor plasma, the donor IgA binds their anti-IgA and can trigger anaphylaxis within minutes: hypotension, wheeze and shock, without fever.\n\nThe danger lies in the plasma, not the red cells. Washing red cells with saline removes almost all the residual plasma proteins, including IgA, so the unit can be given safely. Blood from IgA-deficient donors is the alternative for plasma products.\n\nThe other modifications target different risks: irradiation stops donor lymphocytes from dividing (prevents TA-GVHD), leukoreduction removes white cells (prevents febrile reactions, CMV transmission and HLA sensitization).\n\nTakeaway: IgA deficiency with anti-IgA → give washed red cells to remove plasma IgA and prevent anaphylaxis.",
"w": [
"Irradiation inactivates donor lymphocytes to prevent TA-GVHD; it does not remove IgA.",
"Leukoreduction removes white cells but leaves plasma proteins, including IgA, in the unit.",
"",
"Volume reduction removes some plasma but not enough to prevent anaphylaxis to IgA.",
"Fresh units still contain plasma IgA."
],
"fig": [
"figs/lib/transfusion-reactions.svg",
"figs/crs/bg-processing"
],
"xp": {
"ask": "The stem describes a patient with IgA deficiency and anti-IgA antibodies who needs red cells, and asks how to modify the unit. It is testing which blood product modification prevents which reaction.",
"core": "People who make no IgA at all may see IgA as foreign and form antibodies against it. Donor blood contains a little plasma, and that plasma contains IgA. If it meets the patient's anti-IgA, it can trigger anaphylaxis.\n\nThe fix is to remove the plasma. Washing the red cells with saline rinses away nearly all of it, IgA included.\n\nThe other modifications solve different problems. Irradiation stops donor white cells from multiplying, preventing graft-versus-host disease. Leukoreduction filters out white cells to prevent fevers and infections. Neither removes IgA.",
"pick": [
"Irradiation is tempting as the most familiar blood modification. But it targets donor lymphocytes and leaves IgA in the plasma.",
"Leukoreduction is tempting because it removes part of the unit. But it filters white cells, not plasma proteins.",
"",
"Volume reduction is tempting because it removes some plasma. But it leaves enough IgA to cause a reaction.",
"Fresh blood is tempting if you think older blood is riskier. Fresh units still contain plasma IgA."
]
}
},
{
"id": "ncp1134",
"t": "Lecture 16 · Introduction to Respiratory Physiology",
"s": "A 34-year-old man is stabbed in the right chest. He is short of breath, and breath sounds are absent on the right. Which set of pressure changes on the injured side best explains why the right lung collapses?",
"c": [
"Intrapleural pressure rises to 0 and transpulmonary pressure falls to 0",
"Alveolar and intrapleural pressures both fall to −7.5",
"Alveolar pressure rises to +5 and transpulmonary pressure rises to +5",
"Intrapleural pressure falls to −10 and transpulmonary pressure rises to +10",
"Intrapleural pressure stays at −5 and alveolar pressure falls to −5"
],
"a": 0,
"e": "The lungs are elastic and always trying to recoil inward, like a stretched balloon. The chest wall tends to spring outward. The thin fluid-filled pleural space between them is pulled from both sides, so its pressure is below atmospheric, about −5 cmH₂O at the end of a quiet expiration.\n\nWhat keeps the lung open is the transpulmonary pressure: alveolar pressure minus pleural pressure. At rest, with no airflow, alveolar pressure is 0, so transpulmonary pressure is 0 − (−5) = +5 cmH₂O. That positive distending pressure balances the lung's elastic recoil.\n\nA stab wound opens the right pleural space to the atmosphere. Air rushes in until pleural pressure on that side equals atmospheric pressure: 0. Alveolar pressure is still 0, so transpulmonary pressure becomes 0 − 0 = 0. Nothing is left to hold the lung open against its recoil, so it collapses toward the hilum, and breath sounds disappear on that side. The chest wall, freed from the lung's inward pull, springs slightly outward.\n\nTakeaway: Pneumothorax raises pleural pressure to 0, transpulmonary pressure falls to 0, and the lung recoils shut.",
"w": [
"",
"A more negative pleural pressure would hold the lung open, not collapse it.",
"A rise in transpulmonary pressure would expand the lung, the opposite of collapse.",
"Pleural pressure of −10 occurs during deep inspiration and keeps the lung inflated.",
"If pleural pressure stayed at −5 the lung would remain inflated; air in the pleural space raises it to 0."
],
"fig": [
"figs/lib/pleural-pressures.svg",
"figs/crs/rph-pressures",
"figs/crs/rph-cycle"
],
"xp": {
"ask": "The stem describes a stab wound to the chest with absent breath sounds, and asks which pressure changes collapse the lung. It is testing pleural and transpulmonary pressure.",
"core": "The lung is like a stretched balloon that always wants to shrink. The chest wall is springy and wants to pull outward. The thin space between them, the pleural space, is caught in the middle, so its pressure is slightly below the air outside: about −5.\n\nThat suction is what keeps the lung inflated. The pressure across the lung wall, inside minus outside, is 0 minus −5, or +5. That positive pressure holds the lung open.\n\nWhen a knife opens the pleural space, air rushes in and the pressure there rises to 0, the same as the air outside. Now the pressure across the lung wall is 0 minus 0, which is zero. Nothing holds the lung open, so it springs shut.",
"pick": [
"",
"Both pressures falling to −7.5 is tempting if you think of a big breath. But air entering the pleural space makes its pressure rise, not fall.",
"A positive alveolar pressure is tempting if you imagine air being pushed into the lung. But a rise in transpulmonary pressure would inflate the lung, not collapse it.",
"A more negative pleural pressure is tempting because pressures swing during breathing. But a pressure of −10 is a deep inspiration and keeps the lung wide open.",
"Unchanged pleural pressure is tempting if you forget that air enters the pleural space. Once it is open to the atmosphere, its pressure can no longer stay negative."
]
}
},
{
"id": "ncp1135",
"t": "Lecture 16 · Introduction to Respiratory Physiology",
"s": "A 66-year-old man with a 50-pack-year smoking history has progressive dyspnea, a barrel chest and prolonged expiration. Pulmonary function tests are most likely to show which pattern?",
"c": [
"FEV1/FVC 0.88, increased TLC and high compliance",
"FEV1/FVC 0.52, increased TLC and high compliance",
"FEV1/FVC 0.80, normal TLC and normal compliance",
"FEV1/FVC 0.88, decreased TLC and low compliance",
"FEV1/FVC 0.52, decreased TLC and low compliance"
],
"a": 1,
"e": "A heavy smoker with a barrel chest, progressive dyspnea and prolonged expiration has emphysema. Smoke-driven inflammation releases elastase from neutrophils and macrophages, which destroys the alveolar walls and their elastic fibers.\n\nLosing elastic tissue has two effects. First, the lung's recoil falls, so compliance (change in volume per change in pressure) rises: the lung is floppy and easy to inflate. Second, the small airways lose the radial traction from surrounding tissue that normally holds them open. During forced expiration they collapse early, trapping air.\n\nThat gives the PFT pattern. Air trapping makes the lungs over-inflated, so TLC (and RV) rise. Airflow during forced expiration is slow, so FEV₁ falls much more than FVC and the FEV₁/FVC ratio drops below 0.70, here 0.52.\n\nRestrictive disease, like fibrosis, is the mirror image: a stiff lung with low compliance, low TLC and a normal or high FEV₁/FVC.\n\nTakeaway: Emphysema = low FEV₁/FVC, high TLC and high compliance.",
"w": [
"An FEV₁/FVC of 0.88 is not obstructive and does not fit a smoker with prolonged expiration.",
"",
"These values are normal and would not explain progressive dyspnea and a barrel chest.",
"A normal-to-high ratio with low TLC and compliance is the restrictive pattern of fibrosis.",
"A low ratio with low TLC would be a mixed picture; emphysema raises TLC and compliance."
],
"fig": [
"figs/lib/lung-volumes-loops.svg",
"figs/crs/rph-emphysema",
"figs/crs/rph-compliance"
],
"xp": {
"ask": "The stem describes a long-time smoker with a barrel chest and prolonged expiration and asks which PFT pattern to expect. It is testing the lung mechanics of emphysema.",
"core": "In emphysema, smoking destroys the walls between alveoli and the elastic fibers in them. Without that elastic tissue, the lung is floppy: easy to fill, but weak at springing back. That is high compliance.\n\nThe elastic tissue also holds small airways open from the outside, like guy-ropes. Without it, those airways collapse when the person breathes out hard, and air gets stuck behind them. The lungs stay overfilled, so total lung capacity rises and the chest becomes barrel-shaped.\n\nAir comes out slowly, so the first second of a forced breath (FEV₁) is small compared with the total breath (FVC). The ratio falls well below 0.70.",
"pick": [
"A high ratio with high TLC is tempting because it gets the big lungs right. But a ratio of 0.88 means air comes out quickly, which rules out obstruction.",
"",
"Normal values are tempting if you think early disease may look normal. But this patient has a barrel chest and progressive symptoms, so his tests will be clearly abnormal.",
"This is the restrictive pattern. It is tempting because fibrosis also causes dyspnea, but it shrinks and stiffens the lungs, the opposite of emphysema.",
"This gets the low ratio right but the lung size and stiffness wrong. Emphysema makes the lungs larger and floppier, not smaller and stiffer."
]
}
},
{
"id": "ncp1136",
"t": "Lecture 16 · Introduction to Respiratory Physiology",
"s": "A premature infant born at 29 weeks has grunting, nasal flaring and intercostal retractions shortly after birth. Chest x-ray shows diffuse ground-glass opacities. Which physical change in the alveoli best explains his respiratory failure?",
"c": [
"Low surface tension lowering compliance of large alveoli",
"Increased alveolar radius lowering collapsing pressure",
"High surface tension collapsing small alveoli",
"Thickened respiratory membrane slowing CO2 diffusion",
"Excess elastic fibers increasing tissue recoil"
],
"a": 2,
"e": "A baby born at 29 weeks with grunting, nasal flaring, retractions and a ground-glass chest x-ray has neonatal respiratory distress syndrome. Type II pneumocytes do not make enough surfactant until about 34–35 weeks.\n\nAlveoli are lined by a thin layer of fluid, and the surface tension of that fluid pulls the alveolus inward. By the law of Laplace, the pressure needed to keep an alveolus open is P = 2T/r: higher surface tension (T) or a smaller radius (r) means a greater tendency to collapse.\n\nSurfactant lowers surface tension, especially as alveoli get smaller, so small alveoli stay open and are not emptied into larger ones. Without it, surface tension is high, and the smallest alveoli collapse at the end of each breath (atelectasis). The lungs become stiff (low compliance), each breath takes great effort, and collapsed alveoli cause hypoxemia. The grunting is the baby closing the glottis to keep end-expiratory pressure up.\n\nTakeaway: Without surfactant, high surface tension collapses small alveoli (P = 2T/r) and lowers compliance.",
"w": [
"Surface tension is high, not low, without surfactant, and low surface tension would raise compliance.",
"Alveoli get smaller, not larger; a smaller radius raises collapsing pressure.",
"",
"The membrane is not thickened, and CO₂ diffuses easily; the problem is alveolar collapse.",
"Premature lungs have fewer elastic fibers, not more; the stiffness comes from surface tension."
],
"fig": [
"figs/crs/rph-surfactant"
],
"xp": {
"ask": "The stem describes a 29-week premature infant with respiratory distress and a ground-glass x-ray and asks which physical change explains it. It is testing surfactant and surface tension.",
"core": "The inside of each alveolus is coated with a thin film of water. Water molecules pull on each other, and in a curved bubble that pull squeezes the alveolus inward. The smaller the alveolus, the stronger the squeeze.\n\nSurfactant is a detergent made by type II cells. It breaks up that pull, especially when alveoli are small, so they do not collapse at the end of each breath. The lungs do not make enough surfactant until about 34 weeks.\n\nThis baby, born at 29 weeks, does not have enough. The small alveoli collapse each time he breathes out and are hard to reopen. His lungs are stiff, breathing takes huge effort, and he cannot get enough oxygen.",
"pick": [
"Low surface tension is tempting because surface tension is the key word. But without surfactant, surface tension is high, not low.",
"A larger radius is tempting because the law of Laplace involves radius. But without surfactant the alveoli shrink and collapse; a larger radius would protect them.",
"",
"A thickened membrane is tempting because some diseases slow diffusion this way. But the problem here is collapsed alveoli, and CO₂ diffuses very easily anyway.",
"Extra elastic fibers are tempting as an explanation for stiff lungs. But premature lungs have fewer, not more, and the stiffness comes from surface tension."
]
}
},
{
"id": "ncp1137",
"t": "Lecture 16 · Introduction to Respiratory Physiology",
"s": "A climber at an altitude where barometric pressure is 380 mmHg breathes room air. What is the PO2 of his fully humidified tracheal air?",
"c": [
"About 80 mmHg",
"About 150 mmHg",
"About 60 mmHg",
"About 70 mmHg",
"About 100 mmHg"
],
"a": 3,
"e": "Dalton's law says each gas in a mixture contributes a partial pressure equal to its fraction times the total pressure. Air is 21% oxygen at any altitude; what changes on a mountain is the total pressure.\n\nBut air entering the trachea is warmed to body temperature and fully saturated with water vapor. At 37 °C water vapor exerts 47 mmHg regardless of altitude, and it takes up part of the total pressure, diluting the other gases. So the oxygen fraction applies only to the dry part:\n\nPO₂ = (PB − PH₂O) × FiO₂ = (380 − 47) × 0.21 = 333 × 0.21 ≈ 70 mmHg.\n\nAt sea level the same calculation gives (760 − 47) × 0.21 ≈ 150 mmHg, so at this altitude the climber inhales about half the oxygen pressure he would at sea level.\n\nTakeaway: Inspired tracheal PO₂ = (PB − 47) × 0.21.",
"w": [
"80 mmHg is 380 × 0.21, forgetting to subtract water vapor pressure.",
"150 mmHg is the tracheal PO₂ at sea level, not at 380 mmHg.",
"60 mmHg would need a larger subtraction than water vapor alone.",
"",
"100 mmHg is the normal sea-level alveolar PO₂, not the tracheal value at altitude."
],
"fig": [
"figs/crs/rph-dalton"
],
"xp": {
"ask": "The question asks for the PO₂ of humidified tracheal air at a barometric pressure of 380 mmHg. It is a calculation using Dalton's law and water vapor pressure.",
"core": "Air is always about 21% oxygen. Its partial pressure is 21% of the total air pressure. At altitude the total pressure is lower, so oxygen's pressure falls too.\n\nBut inside the airway, air is warmed and becomes full of water vapor. Water vapor at body temperature always takes up 47 mmHg, at any altitude. That leaves less room for the other gases.\n\nSo subtract the water first, then take 21%: 380 minus 47 is 333, and 21% of 333 is about 70 mmHg.",
"pick": [
"80 mmHg is tempting because it is 21% of 380. That skips the water vapor step; once the air is humidified, the dry gas pressure is only 333.",
"150 mmHg is tempting because it is the famous tracheal PO₂. But that is at sea level, with a total pressure of 760.",
"60 mmHg is tempting if you subtract too much. Only water vapor, 47 mmHg, is subtracted before taking 21%.",
"",
"100 mmHg is tempting because it is the normal alveolar PO₂. But that is at sea level and after CO₂ is added in the alveoli."
]
}
},
{
"id": "ncp1138",
"t": "Lecture 16 · Introduction to Respiratory Physiology",
"s": "A 25-year-old woman with asthma is wheezing in the emergency department. She receives an inhaled drug that blocks the receptor through which vagal acetylcholine constricts her airways. Which receptor and second-messenger pathway does this drug block?",
"c": [
"β2 receptor coupled to Gs and cAMP",
"Leukotriene receptor coupled to Gq",
"H1 receptor coupled to Gq, IP3 and Ca²⁺",
"M2 receptor coupled to Gi lowering cAMP",
"M3 receptor coupled to Gq, IP3 and Ca²⁺"
],
"a": 4,
"e": "The vagus nerve releases acetylcholine onto airway smooth muscle. Acetylcholine acts on M3 muscarinic receptors, which are coupled to Gq. Gq activates phospholipase C, which splits PIP₂ into IP₃ and DAG; IP₃ releases Ca²⁺ from the sarcoplasmic reticulum, and calcium–calmodulin activates myosin light-chain kinase. The muscle contracts and the airway narrows. M3 receptors also increase mucus secretion.\n\nAn inhaled drug that blocks this receptor is an antimuscarinic such as ipratropium (short-acting) or tiotropium (long-acting). By blocking M3, it removes the vagal constrictor tone and relaxes the airway. In acute asthma, ipratropium is added to a β₂ agonist.\n\nM2 receptors sit on the vagal nerve endings and inhibit further acetylcholine release; they are not the main contraction receptor.\n\nTakeaway: Vagal bronchoconstriction = ACh on M3 (Gq → IP₃ → Ca²⁺); ipratropium blocks it.",
"w": [
"β₂ receptors relax airways through Gs and cAMP; blocking them would worsen asthma.",
"Leukotriene receptors also cause bronchoconstriction, but they respond to leukotrienes, not vagal acetylcholine.",
"H1 receptors use Gq too, but they respond to histamine from mast cells, not vagal acetylcholine.",
"M2 receptors on nerve terminals reduce acetylcholine release; they are not the main contractile receptor.",
""
],
"fig": [
"figs/crs/rph-innervation",
"figs/crs/rph-mediators"
],
"xp": {
"ask": "The stem describes an inhaled drug for asthma that blocks the receptor through which vagal acetylcholine constricts the airways, and asks which receptor and pathway it blocks. It is testing airway smooth muscle signaling.",
"core": "The vagus nerve tightens the airways by releasing acetylcholine. Acetylcholine binds a muscarinic receptor called M3 on the smooth muscle.\n\nM3 works through a G protein called Gq. Gq starts a chain that releases calcium inside the muscle cell, and calcium makes the muscle contract. The airway narrows and more mucus is made.\n\nDrugs like ipratropium block M3. Acetylcholine can no longer squeeze the airway, so it relaxes. That is why it is added to albuterol in an asthma attack.",
"pick": [
"β₂ is tempting because it is the main airway receptor in asthma treatment. But β₂ relaxes the airway, and drugs stimulate it, not block it.",
"Leukotriene receptors are tempting because they cause bronchoconstriction and are blocked by montelukast. But they respond to leukotrienes, not the vagus nerve.",
"H1 is tempting because it uses the same Gq pathway. But it responds to histamine, not acetylcholine from the vagus.",
"M2 is tempting because it is also a muscarinic receptor in the lung. But it sits on the nerve endings and limits acetylcholine release; M3 on the muscle causes the contraction.",
""
]
}
},
{
"id": "ncp1139",
"t": "Lecture 16 · Introduction to Respiratory Physiology",
"s": "A healthy man has a tidal volume of 500 mL, an anatomical dead space of 150 mL and a respiratory rate of 12 per minute. He is placed on a ventilator that delivers the same tidal volume and rate but adds 100 mL of tubing dead space. What is his new alveolar ventilation?",
"c": [
"3.0 L/min",
"4.2 L/min",
"6.0 L/min",
"1.8 L/min",
"5.2 L/min"
],
"a": 0,
"e": "Not all inspired air reaches the alveoli. The first part of each breath fills the conducting airways, the anatomical dead space, where no gas exchange occurs. Only what is left over ventilates alveoli:\n\nAlveolar ventilation = (tidal volume − dead space) × respiratory rate.\n\nBefore: (500 − 150) × 12 = 350 × 12 = 4,200 mL/min = 4.2 L/min.\n\nThe ventilator tubing between the Y-piece and his mouth adds 100 mL of dead space, because air in it moves in and out without reaching the alveoli. Total dead space is now 250 mL:\n\n(500 − 250) × 12 = 250 × 12 = 3,000 mL/min = 3.0 L/min.\n\nHis minute ventilation is unchanged at 6.0 L/min, but alveolar ventilation falls by about a quarter, so his PaCO₂ would rise unless the ventilator settings are adjusted.\n\nTakeaway: Alveolar ventilation = (VT − VD) × RR; added dead space lowers it even when minute ventilation is unchanged.",
"w": [
"",
"4.2 L/min is his alveolar ventilation before the tubing dead space was added.",
"6.0 L/min is minute ventilation (500 × 12), which ignores dead space.",
"1.8 L/min would require a dead space of 350 mL.",
"5.2 L/min comes from subtracting only the 100 mL of tubing and forgetting the anatomical dead space."
],
"fig": [
"figs/crs/rph-zones"
],
"xp": {
"ask": "The stem gives tidal volume, dead space and rate, adds 100 mL of tubing dead space, and asks for the new alveolar ventilation. It is a calculation testing the concept of dead space.",
"core": "With each breath, the first air in only fills the pipes: the nose, trachea and bronchi. It never reaches the alveoli, so it does not take part in gas exchange. That wasted volume is the dead space.\n\nTo find how much fresh air reaches the alveoli each minute, subtract the dead space from each breath and multiply by the breathing rate.\n\nVentilator tubing that air moves back and forth in acts as extra dead space. So his dead space is now 150 + 100 = 250 mL. Each breath gives 500 − 250 = 250 mL to the alveoli, and 250 × 12 = 3.0 L per minute.",
"pick": [
"",
"4.2 L/min is tempting because it is the correct answer before the change. The question asks for the value after the tubing adds dead space.",
"6.0 L/min is tempting because it is the total air moved per minute. But dead space air never reaches the alveoli.",
"1.8 L/min is tempting if you subtract too much. Total dead space is 250 mL, which leaves 250 mL per breath, not 150.",
"5.2 L/min is tempting if you subtract only the 100 mL of tubing. The body's own 150 mL of dead space still counts."
]
}
},
{
"id": "ncp1140",
"t": "Lecture 16 · Introduction to Respiratory Physiology",
"s": "Pressure-volume curves are recorded from isolated lungs of three patients. Lung X needs a 2.5 cmH2O change in transpulmonary pressure to take in 500 mL, lung Y needs 5 cmH2O, and lung Z needs 1.25 cmH2O. Which pairing of lung to condition is most likely?",
"c": [
"X normal, Y IRDS, Z normal",
"X normal, Y fibrosis, Z emphysema",
"X normal, Y emphysema, Z fibrosis",
"X emphysema, Y fibrosis, Z normal",
"X fibrosis, Y normal, Z emphysema"
],
"a": 1,
"e": "Compliance is the change in lung volume per change in transpulmonary pressure: C = ΔV/ΔP. A compliant lung takes in a lot of volume for a small pressure change; a stiff lung needs a large pressure change.\n\nCalculate each lung for 500 mL:\nLung X: 500 / 2.5 = 200 mL/cmH₂O, which is normal lung compliance.\nLung Y: 500 / 5 = 100 mL/cmH₂O, half normal: a stiff lung.\nLung Z: 500 / 1.25 = 400 mL/cmH₂O, double normal: a floppy lung.\n\nPulmonary fibrosis lays down collagen in the interstitium, stiffening the lung and lowering compliance, so Y is fibrosis. Emphysema destroys elastic fibers, so the lung inflates easily with little recoil and compliance rises: Z is emphysema.\n\nTakeaway: Compliance = ΔV/ΔP; fibrosis lowers it, emphysema raises it.",
"w": [
"Z has double normal compliance, which cannot be a normal lung, and IRDS fits a stiff lung only.",
"",
"This reverses the diseases: emphysema raises compliance and fibrosis lowers it.",
"X has normal compliance (200 mL/cmH₂O), not the high compliance of emphysema.",
"X needs 2.5 cmH₂O for 500 mL, which is normal, not stiff like fibrosis."
],
"fig": [
"figs/crs/rph-compliance",
"figs/crs/rph-pv"
],
"xp": {
"ask": "The stem gives how much pressure each of three lungs needs to take in 500 mL and asks which disease goes with which lung. It is testing lung compliance.",
"core": "Compliance measures how easily a lung stretches: how much volume you get for each unit of pressure. Divide volume by pressure.\n\nLung X takes 500 mL for 2.5, so 200 mL per cmH₂O. That is normal. Lung Y needs twice the pressure for the same volume, so it is stiff, with half normal compliance. Lung Z needs half the pressure, so it is floppy, with double compliance.\n\nFibrosis fills the lung with scar tissue, making it stiff: that is Y. Emphysema destroys the elastic fibers, so the lung stretches too easily and does not spring back: that is Z.",
"pick": [
"Calling Z normal is tempting if you think easy inflation is healthy. But Z stretches twice as easily as normal, which is abnormal.",
"",
"This is the classic swap. Remember that fibrosis means scar, which is stiff, and emphysema means lost elastic fibers, which makes the lung floppy.",
"Calling X emphysema is tempting if you mix up the numbers. X's 200 mL/cmH₂O is normal compliance.",
"Calling X fibrosis is tempting if you think 2.5 cmH₂O is a lot of pressure. It is the normal amount; Y needs double that."
]
}
},
{
"id": "ncp1141",
"t": "Lecture 16 · Introduction to Respiratory Physiology",
"s": "A 50-year-old man has a PaCO2 of 40 mmHg and a PaO2 of 100 mmHg. Using solubilities of 0.07 and 0.003 mL/100 mL/mmHg, which statement best compares the gases dissolved in his plasma?",
"c": [
"Both gases dissolve equally because their pressures are similar",
"Dissolved CO2 is 28 mL/dL, about ninety times the dissolved O2",
"Dissolved CO2 is 2.8 mL/dL, about nine times the dissolved O2",
"Dissolved CO2 is 0.12 mL/dL, less than the dissolved O2",
"Dissolved O2 is 2.8 mL/dL, about nine times the dissolved CO2"
],
"a": 2,
"e": "Henry's law says the amount of gas dissolved in a liquid equals its partial pressure times its solubility.\n\nDissolved CO₂ = 40 mmHg × 0.07 mL/100 mL/mmHg = 2.8 mL/100 mL (2.8 mL/dL).\nDissolved O₂ = 100 mmHg × 0.003 mL/100 mL/mmHg = 0.3 mL/dL.\n\nSo even though O₂ has the higher partial pressure, about nine times more CO₂ than O₂ is dissolved (2.8 ÷ 0.3 ≈ 9), because CO₂ is about 20–24 times more soluble.\n\nThis is why dissolved oxygen is too small to meet the body's needs, so hemoglobin is essential, and why CO₂ diffuses across the alveolar membrane so easily even though its pressure gradient is small.\n\nTakeaway: Dissolved gas = partial pressure × solubility; CO₂'s high solubility makes it far more dissolved than O₂.",
"w": [
"Partial pressures differ (40 versus 100), and solubilities differ about 20-fold, so amounts are not equal.",
"28 mL/dL comes from a decimal error, multiplying 40 by 0.7.",
"",
"0.12 mL/dL comes from using O₂'s solubility for CO₂ (40 × 0.003).",
"This swaps the two gases: O₂ is the one with low solubility."
],
"fig": [
"figs/crs/rph-henry"
],
"xp": {
"ask": "The stem gives arterial PCO₂ and PO₂ with their solubilities and asks how much of each is dissolved. It is a Henry's law calculation.",
"core": "How much gas dissolves in a liquid depends on two things: how hard it is pushed in (its partial pressure) and how willing it is to dissolve (its solubility). Multiply them.\n\nCO₂: 40 × 0.07 = 2.8 mL per 100 mL of blood. O₂: 100 × 0.003 = 0.3 mL per 100 mL.\n\nSo even though oxygen's pressure is higher, about nine times more CO₂ is dissolved, because CO₂ is far more soluble. That tiny amount of dissolved oxygen is why we need hemoglobin to carry most of it.",
"pick": [
"Equal amounts is tempting if you look only at pressures. But solubility matters, and CO₂ is much more soluble.",
"28 mL/dL is tempting if a decimal slips. 40 × 0.07 is 2.8, not 28.",
"",
"0.12 mL/dL is tempting if you use the wrong solubility for CO₂. Each gas has its own.",
"This swaps the gases. Oxygen is the poorly soluble one, so less of it dissolves."
]
}
},
{
"id": "ncp1142",
"t": "Lecture 17 · Lung Volumes and Capacities",
"s": "A 68-year-old man with a 50-pack-year history has pulmonary function tests. Helium dilution gives an FRC of 3.1 L; body plethysmography gives 4.6 L. FEV1/FVC is 48%. Which statement best explains the two FRC values?",
"c": [
"The difference reflects normal test variation",
"Plethysmography also counts trapped gas",
"Helium was absorbed into the pulmonary circulation",
"Helium dilution overestimates FRC in emphysema",
"Plethysmography measures residual volume instead of FRC"
],
"a": 1,
"e": "FRC cannot be measured by simple spirometry because it includes the residual volume, which is never exhaled. Two methods are used, and they measure slightly different things.\n\nHelium dilution: the patient breathes from a spirometer containing a known concentration of helium until it equilibrates with the gas in his lungs. Helium only reaches spaces that communicate with the airways. Body plethysmography: the patient sits in a sealed box and pants against a closed shutter. Boyle's law (P₁V₁ = P₂V₂) is used to calculate the volume of all gas compressed in the chest, whether or not it connects with the airways.\n\nIn a healthy lung the two agree. In emphysema, with an FEV₁/FVC of 48%, airways collapse and trap gas in bullae and poorly ventilated areas that helium cannot reach during the test. Plethysmography still counts that trapped gas. So plethysmography gives a larger FRC (4.6 L) than helium (3.1 L); the 1.5 L difference is trapped gas.\n\nTakeaway: Plethysmography measures all thoracic gas; helium dilution misses trapped gas, so in COPD plethysmography reads higher.",
"w": [
"A 1.5 L difference is far too large for test variation, especially with obstruction.",
"",
"Helium is chosen because it is barely absorbed into the blood.",
"Helium dilution underestimates, not overestimates, FRC when gas is trapped.",
"Plethysmography measures FRC (thoracic gas volume at end of expiration), not RV."
],
"fig": [
"figs/crs/rph2-helium",
"figs/crs/rph2-pleth"
],
"xp": {
"ask": "The stem gives two FRC values in a smoker with obstruction, one from helium dilution and a larger one from plethysmography, and asks why they differ. It is testing how each method measures lung volume.",
"core": "Helium dilution works by letting helium mix with the air in the lungs. You only measure the air the helium can reach, which means air connected to open airways.\n\nBody plethysmography works differently. The patient sits in a sealed box and pants against a closed valve. The changes in pressure let you calculate all the gas inside the chest, whether it is connected to the airways or not.\n\nIn emphysema, some air is trapped behind collapsed airways or in large air sacs. Helium never reaches it, so helium dilution gives a smaller number. Plethysmography counts everything, so it reads higher. The difference is the trapped gas.",
"pick": [
"Test variation is tempting because no test is perfect. But 1.5 L is a big gap, and it follows a known pattern in obstruction.",
"",
"Helium absorption is tempting as a reason for a low helium reading. But helium is used precisely because it barely dissolves in blood.",
"This gets the direction backward. Helium reads lower, not higher, because it cannot reach trapped gas.",
"This confuses which volume each test measures. Plethysmography gives the thoracic gas volume at FRC."
]
}
},
{
"id": "ncp1143",
"t": "Lecture 17 · Lung Volumes and Capacities",
"s": "A 45-year-old woman presents with sudden pleuritic chest pain and dyspnea. Her tidal volume is 450 mL, PaCO2 is 36 mmHg and mixed expired PCO2 is 18 mmHg. What is her physiological dead space?",
"c": [
"180 mL",
"90 mL",
"405 mL",
"225 mL",
"150 mL"
],
"a": 3,
"e": "Physiological dead space is all the inspired air that does not take part in gas exchange: the anatomical dead space of the conducting airways plus any alveoli that are ventilated but not perfused. Sudden pleuritic chest pain and dyspnea suggest a pulmonary embolism, which creates exactly that: alveoli whose blood supply is blocked.\n\nThe Bohr equation measures it. Only gas from perfused alveoli carries CO₂, so expired CO₂ is diluted by gas from dead space. The more dilution, the larger the dead space:\n\nVD = VT × (PaCO₂ − PECO₂) / PaCO₂\nVD = 450 × (36 − 18) / 36 = 450 × 0.5 = 225 mL.\n\nHalf of each breath is dead space, much more than the normal anatomical dead space of about 150 mL (about 30% of tidal volume). The extra is alveolar dead space from the embolus.\n\nTakeaway: Bohr equation: VD = VT × (PaCO₂ − PECO₂)/PaCO₂; a PE increases dead space.",
"w": [
"180 mL would require a ratio of 0.4, not the 0.5 given by these numbers.",
"90 mL would mean a dead space fraction of 0.2, below even normal.",
"405 mL would mean almost all of each breath was dead space.",
"",
"150 mL is a typical normal anatomical dead space, not the value calculated here."
],
"fig": [
"figs/crs/rph2-deadspace"
],
"xp": {
"ask": "The stem gives tidal volume, arterial PCO₂ and mixed expired PCO₂ in a woman with likely pulmonary embolism, and asks for the physiological dead space. It is a Bohr equation calculation.",
"core": "Air that reaches alveoli with good blood flow picks up CO₂. Air in dead space, the airways or alveoli without blood flow, comes back out with no CO₂. When you breathe out, the two mix, so the dead space air dilutes the CO₂.\n\nThe Bohr equation uses that dilution. Compare the CO₂ in arterial blood, which matches well-perfused alveoli, with the CO₂ in the breath you exhale. If exhaled CO₂ is half the arterial value, half of each breath was dead space.\n\nHere, 36 versus 18 means half: 450 × 0.5 = 225 mL. A blood clot in the lungs blocks blood flow to some alveoli, adding to the dead space.",
"pick": [
"180 mL is tempting if the arithmetic slips. Work it through: (36 − 18)/36 is 0.5, and half of 450 is 225.",
"90 mL is tempting if you divide by the wrong value. The ratio uses arterial PCO₂ as the denominator.",
"405 mL is tempting if you use 18/36 differently. It would mean nine-tenths of each breath is wasted.",
"",
"150 mL is tempting because it is the textbook normal dead space. But this question asks you to calculate hers, which is larger because of the clot."
]
}
},
{
"id": "ncp1144",
"t": "Lecture 17 · Lung Volumes and Capacities",
"s": "A 30-year-old man takes a large dose of a sedative. His CO2 production is unchanged, and his alveolar ventilation falls to one-third of normal. If his baseline PaCO2 was 40 mmHg, what is his new PaCO2?",
"c": [
"About 13 mmHg",
"Unchanged at 40 mmHg",
"About 60 mmHg",
"About 80 mmHg",
"About 120 mmHg"
],
"a": 4,
"e": "Arterial PCO₂ is set by the balance between CO₂ production and its removal by alveolar ventilation:\n\nPaCO₂ ∝ VCO₂ / VA.\n\nCO₂ production (VCO₂) is unchanged. If alveolar ventilation (VA) falls to one-third, PaCO₂ rises threefold:\n40 mmHg × 3 = 120 mmHg.\n\nThe relationship is inverse: halving ventilation doubles PaCO₂, and cutting it to a third triples it. Sedatives depress the medullary respiratory center, producing this kind of hypoventilation, with respiratory acidosis and, if severe, CO₂ narcosis.\n\nTakeaway: PaCO₂ is inversely proportional to alveolar ventilation; one-third the ventilation means three times the PaCO₂.",
"w": [
"13 mmHg comes from dividing instead of multiplying; less ventilation raises PaCO₂.",
"PaCO₂ cannot stay at 40 mmHg if ventilation falls and CO₂ production is unchanged.",
"60 mmHg is a 50% rise, which would follow only a one-third fall in ventilation.",
"80 mmHg is double, which would follow halving ventilation, not cutting it to a third.",
""
],
"fig": [
"figs/crs/rph2-deadspace"
],
"xp": {
"ask": "The stem describes a sedative overdose that cuts alveolar ventilation to one-third with unchanged CO₂ production, and asks for the new PaCO₂. It is testing the inverse relationship between ventilation and PaCO₂.",
"core": "The body makes CO₂ at a steady rate, and breathing removes it. The CO₂ level in the blood depends on the balance between the two.\n\nIf he breathes less, CO₂ builds up. The relationship is simple: if alveolar ventilation falls to half, PaCO₂ doubles. If it falls to a third, PaCO₂ triples.\n\nSo 40 × 3 = 120 mmHg. Sedatives suppress the breathing center in the brainstem, which is why overdoses cause this.",
"pick": [
"13 mmHg is tempting if you divide 40 by 3. But less breathing raises CO₂, so you multiply.",
"Unchanged is tempting if you think CO₂ production alone sets the level. Removal matters just as much.",
"60 mmHg is tempting as a modest rise. That would fit a smaller drop in ventilation.",
"80 mmHg is tempting because doubling is the familiar example. But one-third ventilation means three times the CO₂.",
""
]
}
},
{
"id": "ncp1145",
"t": "Lecture 17 · Lung Volumes and Capacities",
"s": "A healthy volunteer performs three forced expirations with increasing effort. Peak flow rises each time, but the curves overlap after the first 20% of the breath. What is the mechanism of the overlap?",
"c": [
"Dynamic airway compression",
"Expiratory muscle fatigue after the peak",
"Negative pleural pressure opening the airways",
"Rising airway resistance from mucus",
"Loss of surfactant at low lung volumes"
],
"a": 0,
"e": "During a forced expiration, flow early in the breath, near TLC, depends on effort: blowing harder raises peak flow. But after the first part of the breath, the curves overlap no matter how hard the person blows. That effort-independent flow is caused by dynamic airway compression.\n\nWhen someone blows out hard, the expiratory muscles raise pleural pressure well above atmospheric, and it squeezes both the alveoli and the airways. Inside the airways, pressure falls from the alveoli toward the mouth because of resistance. At some point, the equal pressure point, airway pressure equals pleural pressure. Beyond it, toward the mouth, pleural pressure exceeds airway pressure and compresses the airway.\n\nBlowing harder raises pleural pressure, which raises alveolar driving pressure but compresses the airway equally, so flow does not increase. Flow is then set by the lung's elastic recoil and airway resistance upstream of the compression point. In emphysema, loss of recoil moves the equal pressure point toward the alveoli and airways collapse early, trapping air.\n\nTakeaway: Dynamic airway compression makes forced expiratory flow effort-independent after the early part of the breath.",
"w": [
"",
"Muscle fatigue would vary from breath to breath and would not produce identical overlapping curves.",
"Pleural pressure is positive, not negative, during forced expiration; it compresses rather than opens airways.",
"There is no mucus in a healthy volunteer, and mucus would not explain the effort-independent overlap.",
"Surfactant is not lost at low volumes in normal lungs; the overlap is a pressure effect."
],
"fig": [
"figs/crs/rph2-effort",
"figs/crs/rph2-fvloop"
],
"xp": {
"ask": "The stem describes forced expirations with increasing effort: peak flow rises, but the curves overlap after the first part of the breath. It asks why. It is testing effort-independent flow and dynamic airway compression.",
"core": "When you blow out as hard as you can, your chest muscles squeeze the whole lung, including the airways. Pressure in the airways drops along their length toward the mouth.\n\nSomewhere along the airway, the squeezing pressure outside becomes greater than the pressure inside, and the airway narrows. The harder you blow, the more it narrows. So extra effort pushes air harder but also pinches the airway more, and the two cancel out.\n\nThat is why, after the very beginning of the breath, flow is the same no matter how hard you try. In COPD this pinching happens early and traps air.",
"pick": [
"",
"Muscle fatigue is tempting because the breaths are repeated forceful efforts. But fatigue would make curves differ, not overlap exactly.",
"Negative pleural pressure is tempting because it does open airways during inspiration. In forced expiration pleural pressure is positive and squeezes them.",
"Mucus is tempting as a cause of resistance. But this is a healthy volunteer, and mucus would not explain why effort stops mattering.",
"Surfactant loss is tempting because low lung volumes are involved. In normal lungs surfactant works fine; the overlap comes from airway compression."
]
}
},
{
"id": "ncp1146",
"t": "Lecture 17 · Lung Volumes and Capacities",
"s": "A 55-year-old woman has FEV1 1.9 L, FVC 2.3 L and TLC 62% of predicted. Her flow-volume loop is tall, narrow and shifted to low volumes. Which condition fits best?",
"c": [
"Chronic obstructive pulmonary disease",
"Centriacinar emphysema",
"Idiopathic pulmonary fibrosis",
"Normal lung function",
"Moderate persistent asthma"
],
"a": 2,
"e": "Work through the numbers. FEV₁/FVC = 1.9 / 2.3 ≈ 0.83, which is normal or high, so there is no obstruction. TLC is 62% of predicted, well under 80%, so the lungs are small: a restrictive pattern.\n\nThe flow-volume loop fits. A restrictive lung starts and ends at low volumes, so the loop is shifted to the right on the volume axis. It is narrow because vital capacity is small. It is tall relative to its width because the stiff, fibrotic lung recoils strongly and pulls the airways open (radial traction), so flow at any given lung volume is high.\n\nIdiopathic pulmonary fibrosis is the classic restrictive lung disease: collagen in the interstitium makes the lung stiff, low in compliance and small. Emphysema, COPD and asthma all lower the FEV₁/FVC and shift the loop toward high volumes with a scooped expiratory limb.\n\nTakeaway: Normal or high FEV₁/FVC + low TLC + narrow loop at low volumes = restrictive disease such as pulmonary fibrosis.",
"w": [
"COPD lowers FEV₁/FVC below 0.70 and raises TLC; both are the opposite here.",
"Emphysema is obstructive with a high TLC and a scooped loop at high volumes.",
"",
"A TLC of 62% of predicted is clearly abnormal.",
"Asthma is obstructive, lowering FEV₁/FVC, and does not reduce TLC."
],
"fig": [
"figs/lib/lung-volumes-loops.svg",
"figs/crs/rph2-loops",
"figs/crs/rph2-matrix"
],
"xp": {
"ask": "The stem gives FEV₁, FVC, TLC and a narrow flow-volume loop at low volumes, and asks which condition fits. It is testing how PFTs separate obstructive from restrictive disease.",
"core": "Start with the ratio: 1.9 divided by 2.3 is about 0.83, which is normal. So air is not having trouble getting out; there is no obstruction.\n\nNext, lung size. TLC is only 62% of what it should be, so the lungs are small. Small lungs with a normal ratio means restriction.\n\nThe flow-volume loop matches: small and shifted toward low volumes, but tall, because stiff scarred lungs spring back hard and push air out quickly. Pulmonary fibrosis is the textbook restrictive lung disease.",
"pick": [
"COPD is tempting because it is the most common chronic lung disease. But it lowers the FEV₁/FVC ratio and enlarges the lungs.",
"Emphysema is tempting because it is a structural lung disease. But it makes the lungs larger and causes obstruction.",
"",
"Normal is tempting because the FEV₁/FVC ratio is normal. But the lungs are much too small.",
"Asthma is tempting as a common cause of abnormal PFTs. But it is obstructive and does not shrink the lungs."
]
}
},
{
"id": "ncp1147",
"t": "Lecture 17 · Lung Volumes and Capacities",
"s": "A man has inspiratory capacity 3.5 L, expiratory reserve volume 1.0 L and residual volume 1.3 L. What is his total lung capacity?",
"c": [
"2.3 L",
"4.5 L",
"4.8 L",
"5.8 L",
"6.8 L"
],
"a": 3,
"e": "Lung capacities are sums of the basic volumes. Start from the top of a full breath and work down.\n\nInspiratory capacity (IC) is the most you can breathe in from the resting end-expiratory position: tidal volume plus inspiratory reserve volume. It spans from FRC up to TLC.\n\nFunctional residual capacity (FRC) is what is left in the lungs at the end of a normal breath out: expiratory reserve volume plus residual volume.\n\nSo total lung capacity is IC + FRC = IC + ERV + RV:\nTLC = 3.5 + 1.0 + 1.3 = 5.8 L.\n\nTakeaway: TLC = IC + ERV + RV (IC + FRC).",
"w": [
"2.3 L is ERV + RV, which is FRC, not TLC.",
"4.5 L is IC + ERV, which is vital capacity; it omits residual volume.",
"4.8 L is IC + RV; it omits expiratory reserve volume.",
"",
"6.8 L adds an extra liter, possibly counting ERV twice."
],
"fig": [
"figs/lib/lung-volumes-loops.svg",
"figs/crs/rph2-spirogram"
],
"xp": {
"ask": "The question gives IC, ERV and RV and asks for total lung capacity. It is testing how lung volumes add up to capacities.",
"core": "Picture a full breath in as far as you can, then out as far as you can. The total air in the lungs at the top is the total lung capacity.\n\nBreak it into pieces. From the resting level, the most you can breathe in is the inspiratory capacity. Below the resting level, the extra you can push out is the expiratory reserve volume. And even after that, some air always stays in, the residual volume.\n\nAdd the three pieces: 3.5 + 1.0 + 1.3 = 5.8 L.",
"pick": [
"2.3 L is tempting because it is a real capacity, the FRC. But it is only the air left after a normal breath out, not the whole lung.",
"4.5 L is tempting because it is the vital capacity. But TLC also includes the residual volume that can never be breathed out.",
"4.8 L is tempting if you skip one piece. Remember the expiratory reserve volume sits between the resting level and the residual volume.",
"",
"6.8 L is tempting if you add one piece twice. Use each volume once: IC, ERV and RV."
]
}
}
]
}
];
