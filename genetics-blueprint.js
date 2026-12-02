// Genetics final exam blueprint (Fall 2026): the 9 tested topics and their objectives,
// plus genBp(q), which files every Genetics question under one blueprint topic.
window.GEN_BLUEPRINT = [
 {k:1, name:"Regulation of Gene Expression", short:"Gene regulation", objs:[
  "General overview of gene expression regulation, including transcriptional and post-transcriptional control",
  "Lac operon and trp operon in prokaryotic gene regulation and their relevance to metabolic control",
  "Eukaryotic gene regulation via histone modification",
  "Stability of mRNA and its influence on gene expression levels",
  "Transcription factors and signaling pathways regulating gene expression across cell types",
  "Regulatory RNAs: siRNAs and miRNAs",
  "Homeobox genes and their role in early embryonic development"]},
 {k:2, name:"Cell Signaling & Signal Transduction", short:"Cell signaling", objs:[
  "Main types of signaling: contact-dependent, local, long-distance",
  "Common steroid hormones and nuclear receptor mechanisms",
  "GPCRs and RTKs",
  "Intracellular receptors",
  "Ras/Raf/MAPK pathway in proliferation, development and survival",
  "PI3K/AKT/mTOR pathway in growth and metabolism",
  "cAMP and Ca²⁺ as second messengers",
  "Signal transduction via kinases and phosphatases",
  "Dysregulated signaling in metabolic, endocrine and neoplastic disease: RET mutations, tuberous sclerosis"]},
 {k:3, name:"DNA Methylation, Imprinting & X-Inactivation", short:"Methylation & imprinting", objs:[
  "Bacterial methylation and its role in DNA protection",
  "DNA methylation and its effects on gene regulation",
  "Allelic phenomena that regulate gene dosage: imprinting and X-inactivation",
  "Genomic imprinting in eukaryotes and its impact on gene expression",
  "Defective imprinting: Prader-Willi, Angelman and Beckwith-Wiedemann syndromes",
  "X-chromosome inactivation, dosage compensation in females, and Rett syndrome"]},
 {k:4, name:"Gene Mutation", short:"Gene mutation", objs:[
  "Causes of gene mutations: spontaneous and induced",
  "How the consequences of a mutation depend on various factors",
  "Types of mutation: silent, missense, nonsense, in-frame, frameshift, splice site, promoter",
  "Germline vs somatic mutations: achondroplasia, McCune-Albright, Sturge-Weber",
  "Mosaicism and its implications in genetic disease",
  "Mutations in specific disorders: hemoglobinopathies, thalassemia, cystic fibrosis, Duchenne and Becker muscular dystrophy"]},
 {k:5, name:"Trinucleotide Repeat Disorders", short:"Trinucleotide repeats", objs:[
  "Trinucleotide repeats, DNA slippage and dynamic mutation",
  "Anticipation and premutation in repeat expansion disorders",
  "Mechanisms of Huntington disease, fragile X, myotonic dystrophy and Friedreich ataxia",
  "Repeat expansion in disease progression and severity"]},
 {k:6, name:"Chromosomal Abnormalities", short:"Chromosomal abnormalities", objs:[
  "Aneuploidy, somatic and sex-linked",
  "Aneuploidy disorders: Down, Edwards, Patau, Klinefelter, Turner",
  "Structural abnormalities and their causes",
  "Deletions and duplications: cri-du-chat and Williams syndrome",
  "Types of translocations and their genetic and clinical significance",
  "Cytogenetic methods: karyotyping and FISH",
  "Balanced vs unbalanced translocations and their effects on reproduction and development"]},
 {k:7, name:"Population Genetics", short:"Population genetics", objs:[
  "Genotype frequency and allele frequency",
  "Hardy-Weinberg calculations of allele and genotype frequencies",
  "Hardy-Weinberg criteria",
  "Genetic drift, gene flow and migration",
  "Bottlenecks and founder effects",
  "Other disruptions: non-random mating, consanguinity, natural selection",
  "Population genetics of autosomal recessive and X-linked disorders"]},
 {k:8, name:"Molecular Methods", short:"Molecular methods", objs:[
  "Vectors, DNA cloning and restriction enzymes",
  "Gel electrophoresis: DNA/RNA gels and SDS-PAGE",
  "Hybridization: Southern, Northern, Western blots",
  "Sanger DNA sequencing",
  "PCR and RT-PCR",
  "Microarrays",
  "FISH"]},
 {k:9, name:"Patterns of Inheritance", short:"Inheritance patterns", objs:[
  "Autosomal dominant: progeria, neurofibromatosis, Huntington disease",
  "Autosomal recessive: cystic fibrosis, phenylketonuria, sickle cell anemia",
  "X-linked recessive: color blindness, hemophilia, Duchenne",
  "X-linked dominant: Rett syndrome, fragile X",
  "Mitochondrial disorders and cellular energy metabolism",
  "Multifactorial inheritance: diabetes, hypertension",
  "Pedigrees to identify inheritance patterns"]}
];
(function(){
  // Lecture topics map straight onto the blueprint; review and new questions carry their own topic or bp field.
  const BY_TOPIC = [
    [/^(Constitutive|Prokaryotic|Eukaryotic|miRNA|Iron Regulation)/, 1],
    [/^(Signal Types|GPCRs|RTKs)/, 2],
    [/Imprinting|Methylation|X-Inactivation/i, 3],
    [/^(Mutation Basics|Somatic vs Germline|Mutations & the Central Dogma|Missense)/, 4],
    [/Trinucleotide/, 5],
    [/Chromosom/, 6],
    [/Population/, 7],
    [/Molecular Methods/, 8],
    [/Inheritance/, 9]
  ];
  // A question whose correct answer is a lab method counts toward Molecular Methods.
  const METHOD = /^(Northern|Southern|Western|Southwestern) blot|^(RT-)?PCR\b|polymerase chain reaction|Sanger|microarray|^FISH\b|fluorescence in situ|gel electrophoresis|SDS-PAGE|restriction (enzyme|endonuclease)|CRISPR/i;
  window.genBp = function(q){
    if (!q) return 0;
    if (q.bp) return q.bp;
    const ans = q.c && q.c[q.a] || "";
    if (METHOD.test(ans)) return 8;
    for (const [re, k] of BY_TOPIC) if (re.test(q.t||"")) return k;
    return 0;
  };
})();
