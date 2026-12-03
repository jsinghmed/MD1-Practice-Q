// Medical Library: every figure and topic write-up JJ QBank generates (admin-only view for now)
window.MEDLIB = [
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
}
];
