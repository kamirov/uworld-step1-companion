export type AntiarrhythmicClass = "Ia" | "Ib" | "Ic" | "II" | "III" | "IV";

export interface MedicationEntry {
  id: string;
  name: string;
  etymology: string;
  mnemonic?: string;
  aliases: string[];
  drugClass: string;
  mechanism: string;
  indications: string[];
  adverseEffects: string[];
  boardsPearls: string[];
  antiarrhythmicClass?: AntiarrhythmicClass;
}

type Step1MedicationTemplate = Pick<
  MedicationEntry,
  "drugClass" | "mechanism" | "indications" | "adverseEffects" | "boardsPearls"
>;

interface Step1MnemonicDrug {
  name: string;
  mnemonic?: string;
  aliases?: string[];
}

const DEFAULT_STEP1_MEDICATION_TEMPLATE: Step1MedicationTemplate = {
  drugClass: "Step 1 pharmacology drug",
  mechanism:
    "High-yield mechanism depends on the drug class; use this direct card to avoid routing the drug name to a broader class card.",
  indications: [
    "Step 1 pharmacology recognition and mechanism/adverse-effect vignettes",
  ],
  adverseEffects: [
    "Class-specific adverse effects are tested with the parent pharmacology group",
  ],
  boardsPearls: [
    "Direct entry added so this drug resolves to its own card rather than a class or related-drug alias",
  ],
};

const STEP1_TEMPLATE_BY_KEY: Record<string, Step1MedicationTemplate> = {
  "beta-lactam": {
    drugClass: "β-lactam antibiotic",
    mechanism:
      "Binds PBPs/transpeptidases → inhibits peptidoglycan cross-linking → bactericidal cell-wall failure.",
    indications: [
      "Bacterial infections based on generation/spectrum",
      "Serious Step 1 cell-wall antibiotic vignettes",
    ],
    adverseEffects: [
      "Hypersensitivity reactions",
      "Diarrhea / C. difficile",
      "Interstitial nephritis (rare)",
    ],
    boardsPearls: [
      "β-lactams do not cover Mycoplasma because Mycoplasma lacks a cell wall",
    ],
  },
  cephalosporin: {
    drugClass: "Cephalosporin (β-lactam)",
    mechanism:
      "Binds PBPs/transpeptidases → inhibits bacterial peptidoglycan cross-linking.",
    indications: [
      "Generation-specific Gram-positive/Gram-negative coverage",
      "Meningitis, pneumonia, UTI, or skin infection depending on agent",
    ],
    adverseEffects: [
      "Hypersensitivity",
      "C. difficile",
      "Some agents cause disulfiram-like reaction or hypoprothrombinemia",
    ],
    boardsPearls: [
      "Later generations generally gain Gram-negative coverage; ceftaroline covers MRSA via PBP2a binding",
    ],
  },
  carbapenem: {
    drugClass: "Carbapenem (broad-spectrum β-lactam)",
    mechanism:
      "Binds PBPs → inhibits cell-wall cross-linking; resistant to many β-lactamases.",
    indications: [
      "Severe polymicrobial infection",
      "ESBL-producing Gram-negative infection",
      "Broad empiric hospital coverage",
    ],
    adverseEffects: [
      "GI upset",
      "Hypersensitivity",
      "Seizures at high levels or renal dysfunction",
    ],
    boardsPearls: [
      "Imipenem is paired with cilastatin to block renal dehydropeptidase metabolism",
    ],
  },
  "beta-lactamase-inhibitor": {
    drugClass: "β-lactamase inhibitor",
    mechanism:
      "Inhibits bacterial β-lactamases as a suicide substrate → protects partner β-lactam from hydrolysis.",
    indications: [
      "Combined with penicillins for β-lactamase-producing organisms",
    ],
    adverseEffects: [
      "Partner β-lactam adverse effects",
      "GI upset",
      "Hypersensitivity",
    ],
    boardsPearls: [
      "Clavulanate pairs with amoxicillin; sulbactam with ampicillin; tazobactam with piperacillin",
    ],
  },
  macrolide: {
    drugClass: "Macrolide antibiotic",
    mechanism:
      "Binds 50S ribosomal subunit → blocks translocation → inhibits bacterial protein synthesis.",
    indications: [
      "Atypical pneumonia",
      "Pertussis",
      "Chlamydia",
      "H. pylori regimens or MAC depending on agent",
    ],
    adverseEffects: [
      "QT prolongation",
      "GI upset",
      "Cholestatic hepatitis",
      "CYP inhibition with erythromycin/clarithromycin",
    ],
    boardsPearls: [
      "Azithromycin has minimal CYP inhibition compared with erythromycin and clarithromycin",
    ],
  },
  aminoglycoside: {
    drugClass: "Aminoglycoside antibiotic",
    mechanism:
      "Binds 30S ribosomal subunit → causes mRNA misreading; bactericidal and oxygen-dependent.",
    indications: [
      "Serious aerobic Gram-negative infections",
      "Synergy with β-lactams",
      "Agent-specific TB or topical/luminal use",
    ],
    adverseEffects: ["Nephrotoxicity", "Ototoxicity", "Neuromuscular blockade"],
    boardsPearls: ["Inactive against anaerobes because uptake requires oxygen"],
  },
  fluoroquinolone: {
    drugClass: "Fluoroquinolone antibiotic",
    mechanism:
      "Inhibits DNA gyrase/topoisomerase II and topoisomerase IV → blocks bacterial DNA replication.",
    indications: [
      "Complicated UTI",
      "Pneumonia for respiratory agents",
      "GI infections",
      "Pseudomonas coverage with ciprofloxacin",
    ],
    adverseEffects: [
      "Tendon rupture",
      "QT prolongation",
      "Cartilage toxicity",
      "CNS effects",
      "Glucose dysregulation",
    ],
    boardsPearls: [
      "Avoid in pregnancy and children unless benefits outweigh cartilage-risk concerns",
    ],
  },
  "tb-drug": {
    drugClass: "Antimycobacterial drug",
    mechanism:
      "Targets mycobacterial replication or cell-wall function; pair with other TB drugs to prevent resistance.",
    indications: [
      "Tuberculosis or atypical mycobacterial infection depending on agent",
    ],
    adverseEffects: [
      "Hepatotoxicity or agent-specific toxicity",
      "Drug interactions for rifamycins",
    ],
    boardsPearls: [
      "TB therapy requires multidrug regimens because resistance emerges quickly with monotherapy",
    ],
  },
  antimuscarinic: {
    drugClass: "Muscarinic antagonist",
    mechanism:
      "Competitive blockade of muscarinic acetylcholine receptors → decreases parasympathetic end-organ effects.",
    indications: [
      "Motion sickness, bronchodilation, bradycardia, or anticholinergic use depending on agent",
    ],
    adverseEffects: [
      "Dry mouth",
      "Urinary retention",
      "Constipation",
      "Mydriasis",
      "Confusion",
    ],
    boardsPearls: ["Anticholinergic toxidrome: hot, dry, blind, mad, full"],
  },
  adrenergic: {
    drugClass: "Adrenergic autonomic drug",
    mechanism:
      "Acts at adrenergic receptors or catecholamine handling to change sympathetic tone.",
    indications: [
      "Shock, asthma, ADHD, hypertension, urinary retention, or obstetric uses depending on agent",
    ],
    adverseEffects: [
      "Tachycardia or bradycardia depending on receptor",
      "Hypertension/hypotension",
      "CNS effects",
    ],
    boardsPearls: [
      "Know receptor selectivity: α1 vasoconstricts, α2 decreases NE release, β1 increases cardiac activity, β2 bronchodilates/relaxes uterus",
    ],
  },
  "alpha-blocker": {
    drugClass: "α-adrenergic antagonist",
    mechanism:
      "Blocks α receptors → vasodilation; α1-selective drugs also relax prostate/bladder neck smooth muscle.",
    indications: [
      "Hypertension",
      "BPH for α1-selective agents",
      "Pheochromocytoma for nonselective/irreversible agents",
    ],
    adverseEffects: [
      "Orthostatic hypotension",
      "Reflex tachycardia",
      "Dizziness",
      "Nasal congestion",
    ],
    boardsPearls: ["Give α-blockade before β-blockade in pheochromocytoma"],
  },
  "beta-blocker": {
    drugClass: "β-adrenergic antagonist",
    mechanism:
      "Blocks β receptors → decreased cardiac rate/contractility, renin release, or aqueous humor production depending on selectivity.",
    indications: [
      "Hypertension",
      "Angina",
      "Arrhythmias",
      "Heart failure for selected agents",
      "Glaucoma for timolol",
    ],
    adverseEffects: [
      "Bradycardia",
      "AV block",
      "Bronchospasm with nonselective agents",
      "Masking hypoglycemia",
    ],
    boardsPearls: [
      "β1-selective agents include metoprolol, atenolol, esmolol, betaxolol, acebutolol",
    ],
  },
  antifungal: {
    drugClass: "Antifungal drug",
    mechanism:
      "Targets fungal ergosterol, cell membrane, or cell wall synthesis depending on agent.",
    indications: ["Fungal infections based on spectrum and route"],
    adverseEffects: [
      "Hepatotoxicity for azoles",
      "Nephrotoxicity for amphotericin B",
      "Agent-specific toxicity",
    ],
    boardsPearls: [
      "Azoles inhibit ergosterol synthesis via fungal CYP450 inhibition; echinocandins inhibit β-glucan cell wall synthesis",
    ],
  },
  "gi-drug": {
    drugClass: "Gastrointestinal pharmacology drug",
    mechanism:
      "Acts locally or systemically to change acid secretion, motility, stool water, ammonia, or gut microbes depending on agent.",
    indications: [
      "GERD/PUD, constipation, diarrhea, hepatic encephalopathy, or bowel decontamination depending on agent",
    ],
    adverseEffects: [
      "GI upset",
      "Electrolyte changes or motility effects depending on agent",
    ],
    boardsPearls: [
      "Direct card prevents broad GI class aliases from swallowing this drug name",
    ],
  },
  diabetes: {
    drugClass: "Diabetes pharmacology drug",
    mechanism:
      "Changes insulin secretion, insulin sensitivity, incretin signaling, glucose absorption, renal glucose wasting, or insulin replacement depending on agent.",
    indications: ["Type 1 or type 2 diabetes mellitus depending on agent"],
    adverseEffects: [
      "Hypoglycemia for insulin/secretagogues",
      "Weight change",
      "Class-specific GI, edema, or genitourinary effects",
    ],
    boardsPearls: [
      "Insulin and sulfonylureas cause hypoglycemia; metformin rarely does as monotherapy",
    ],
  },
  endocrine: {
    drugClass: "Endocrine pharmacology drug",
    mechanism:
      "Modulates hormone synthesis, receptor signaling, or hormone replacement depending on agent.",
    indications: ["Endocrine Step 1 vignettes based on hormone axis"],
    adverseEffects: ["Hormone-axis and class-specific adverse effects"],
    boardsPearls: [
      "Tie mechanism to feedback physiology; endocrine drugs often test receptor agonism/antagonism",
    ],
  },
  sedative: {
    drugClass: "Sedative-hypnotic / anesthetic drug",
    mechanism:
      "Enhances inhibitory signaling or produces anesthesia through drug-specific CNS targets.",
    indications: [
      "Anxiety, seizures, insomnia, induction/maintenance anesthesia, or procedural sedation depending on agent",
    ],
    adverseEffects: [
      "CNS depression",
      "Respiratory depression",
      "Dependence/withdrawal",
      "Agent-specific anesthesia toxicity",
    ],
    boardsPearls: [
      "Benzodiazepines increase GABA-A opening frequency; barbiturates increase duration",
    ],
  },
  opioid: {
    drugClass: "Opioid agonist/antagonist",
    mechanism:
      "Acts at μ opioid receptors as agonist, partial agonist, or antagonist depending on agent.",
    indications: [
      "Analgesia, anesthesia adjunct, opioid use disorder, or overdose reversal depending on agent",
    ],
    adverseEffects: [
      "Respiratory depression",
      "Miosis",
      "Constipation",
      "Sedation",
      "Dependence or precipitated withdrawal",
    ],
    boardsPearls: [
      "Naloxone reverses acute opioid overdose; naltrexone is longer-acting for relapse prevention",
    ],
  },
  anticoagulant: {
    drugClass: "Anticoagulant / anticoagulant reversal drug",
    mechanism:
      "Inhibits thrombin or factor Xa directly/indirectly, or reverses heparin depending on agent.",
    indications: [
      "VTE treatment/prophylaxis",
      "Atrial fibrillation stroke prevention",
      "Heparin reversal depending on agent",
    ],
    adverseEffects: [
      "Bleeding",
      "HIT for heparin products",
      "Agent-specific renal/hepatic considerations",
    ],
    boardsPearls: [
      "Heparins work through antithrombin; direct oral agents inhibit Xa or thrombin directly",
    ],
  },
  psych: {
    drugClass: "Psychiatric pharmacology drug",
    mechanism:
      "Modulates monoamine signaling, dopamine receptors, serotonin receptors, or reuptake depending on agent.",
    indications: [
      "Depression, anxiety, psychosis, bipolar disorder, or serotonin syndrome depending on agent",
    ],
    adverseEffects: [
      "Serotonin syndrome, QT prolongation, EPS, anticholinergic effects, or metabolic effects depending on class",
    ],
    boardsPearls: [
      "Match class toxicity: SSRIs/SNRIs serotonergic; TCAs anticholinergic/cardiotoxic; antipsychotics dopamine blockade/metabolic effects",
    ],
  },
  cardiovascular: {
    drugClass: "Cardiovascular pharmacology drug",
    mechanism:
      "Changes vascular tone, cardiac ion channels, RAAS signaling, preload/afterload, or lipid handling depending on agent.",
    indications: [
      "Hypertension, angina, arrhythmia, heart failure, hyperlipidemia, or acute hemodynamic control depending on agent",
    ],
    adverseEffects: [
      "Hypotension",
      "Electrolyte changes",
      "Arrhythmia or agent-specific toxicity",
    ],
    boardsPearls: [
      "Connect mechanism to hemodynamics: arterioles affect afterload; veins affect preload; nodal drugs slow AV conduction",
    ],
  },
  antiviral: {
    drugClass: "Antiviral drug",
    mechanism:
      "Blocks viral replication, entry/fusion, integration, protease processing, or nucleoside synthesis depending on agent.",
    indications: [
      "HIV, hepatitis C, CMV/herpesvirus, or other viral infection depending on agent",
    ],
    adverseEffects: [
      "Bone marrow, renal, hepatic, mitochondrial, or drug-interaction toxicity depending on agent",
    ],
    boardsPearls: [
      "Know HIV drug suffixes: -vudine NRTIs, -virapine NNRTIs, -tegravir integrase inhibitors",
    ],
  },
};

const STEP1_MNEMONIC_DRUGS: Step1MnemonicDrug[] = [
  {
    name: "Tubocurarine",
    mnemonic: "CRAYONS stuck in circuit breakers (end plate) outside store",
  },
  {
    name: "Parathion",
    mnemonic:
      "THIOL spray - guy spraying organophosphate insecticide on a community gym",
  },
  {
    name: "Malathion",
    mnemonic:
      "THIOL spray - guy spraying organophosphate insecticide on a community gym",
  },
  {
    name: "Echothiophate",
    mnemonic:
      "THIOL spray - guy spraying organophosphate insecticide on a community gym",
  },
  { name: "Galantamine", mnemonic: "alzheimer's gala in local community" },
  {
    name: "Dicloxacillin",
    mnemonic: "(personal) a DYKE holding a purple lightsaber",
  },
  {
    name: "Clavulanate",
    mnemonic: "distracting clarinet (distracts β-lactamase)",
  },
  {
    name: "Tazobactam",
    mnemonic:
      "Tay Zonday BACK-to-BACK with SAUL Goodman (sulbactam); tambourine players distract β-lactamase",
  },
  { name: "Piperacillin", mnemonic: "2 aliens playing a pipe" },
  { name: "Ticarcillin", mnemonic: "tiger stripes on alien outfits" },
  { name: "Cephalexin", mnemonic: "octopus in 1st gen Lex shirt, FLEXing" },
  {
    name: "Cefazolin",
    mnemonic: "octopus in 1st gen Lex shirt, wearing a FEZ",
  },
  {
    name: "Cefuroxime",
    mnemonic: "octopus in 2nd gen Fox shirt, FURIOUSly pounding table",
  },
  {
    name: "Cefotetan",
    mnemonic: "octopus in 2nd gen Fox shirt, drinking tea cup",
  },
  { name: "Cefoxitin", mnemonic: "octopus in 2nd gen FOX shirt" },
  {
    name: "Ceftriaxone",
    mnemonic: "octopus in 3rd gen taz shirt, wearing THREE AXES",
  },
  {
    name: "Cefotaxime",
    mnemonic: "octopus in 3rd gen taz shirt, (personal) paying his TAXes",
  },
  { name: "Ceftazidime", mnemonic: "octopus in 3rd gen TAZ shirt" },
  { name: "Cefepime", mnemonic: "octopus in 4th gen PRIME shirt" },
  {
    name: "Ceftaroline",
    mnemonic:
      "octopus in 5th gen TARA shirt, (personal) playing with tarot cards",
  },
  { name: "Aztreonam", mnemonic: "ONE EYE robot called AZ-3M" },
  { name: "Imipenem", mnemonic: "AMY the mechanic fixing the space CAR" },
  { name: "Ertapenem", mnemonic: "a space CAR (carbapenem)" },
  { name: "Meropenem", mnemonic: "a space CAR (carbapenem)" },
  { name: "Doripenem", mnemonic: "a space CAR (carbapenem)" },
  {
    name: "Clarithromycin",
    mnemonic: "Claire Bennett holding a crow for maCROlide",
  },
  { name: "Erythromycin", mnemonic: "red CROW (for maCROlide)" },
  {
    name: "Neomycin",
    mnemonic: "new NINJUTSU master holding a SAI (for aminoglycoSIde)",
  },
  {
    name: "Streptomycin",
    mnemonic: "woodland SAI master holding a SAI (for aminoglycoSIde)",
  },
  {
    name: "Tobramycin",
    mnemonic: "COBRA master holding a SAI (for aminoglycoSIde)",
  },
  {
    name: "Amikacin",
    mnemonic: "my FRIEND KAtana master holding a SAI (for aminoglycoSIde)",
  },
  { name: "Rifabutin", mnemonic: "BUTTES - isolated tall hills in Arizona" },
  {
    name: "Levofloxacin",
    mnemonic:
      "flowers = fluoroquinolone; “fluoroquinolones hurt attachments to your bones” → tendons/cartilage.",
  },
  {
    name: "Moxifloxacin",
    mnemonic:
      "flowers = fluoroquinolone; “fluoroquinolones hurt attachments to your bones” → tendons/cartilage.",
  },
  {
    name: "Scopolamine",
    mnemonic: "seasick sailor holding a SCOPE to treat motion sickness",
  },
  {
    name: "Ipratropium",
    mnemonic: "IP-hacking Rara fighting to get her tio out of Alice",
  },
  { name: "Tiotropium", mnemonic: "Ale's TIO tripping in Alice in Wonderland" },
  {
    name: "Nitrofurantoin",
    mnemonic:
      "(personal) on halloween guy FURIOUS driving through trick-or-treating street using NITRO",
  },
  {
    name: "Norepinephrine",
    mnemonic:
      "scout holding a NORTH compass on the alpha side of camp, blowing ONE BETA bugle",
  },
  {
    name: "Dobutamine",
    mnemonic:
      "girl on the beta side of camp just DOing BUGling with a beta-1 bugle (B1 > B2)",
  },
  {
    name: "Ritodrine",
    mnemonic:
      "pregnant girl sleeping on beta side of camp, DREAMING, preventing her premature labor",
  },
  {
    name: "Terbutaline",
    mnemonic:
      "pregnant girl sleeping on the beta side of camp, a do not disTURB sign under her",
  },
  {
    name: "Metyrosine",
    mnemonic: "guy behind camp shouting 'those are MY TIRES'",
  },
  {
    name: "α-Methyldopa",
    mnemonic:
      "alpha shaped rope (DOPE rope) beside pregnant girl holding 2 alpha candles",
    aliases: ["α-methyldopa", "alpha-methyldopa", "methyldopa"],
  },
  {
    name: "Tizanidine",
    mnemonic:
      "to christine (CROSS-tine = X-tine). A letter on a relaxing chair, lit by 2 alpha candles",
  },
  {
    name: "Prazosin",
    mnemonic:
      "opera singer PRAYing beside one put-out candle (alpha 1 antagonist). (-osin = alpha 1 antagonist)",
  },
  {
    name: "Betaxolol",
    mnemonic: "A-BEAM light on the B1-bugle-blocked player",
  },
  {
    name: "Acebutolol",
    mnemonic: "A-BEAM light on the B1-bugle-blocked player",
  },
  {
    name: "Carvedilol",
    mnemonic:
      "spotlight on angel playing harp on heart, CARVED candleholder with 1 extinguished candle",
  },
  {
    name: "Timolol",
    mnemonic:
      "beta-2 tuba player has tube blocked; block looks like eye-ball, draining aqueous humor from it",
  },
  {
    name: "Pindolol",
    mnemonic:
      "audience member playing single bugle holding heart balloon with a PIN",
  },
  {
    name: "Echinocandins",
    mnemonic: "Echino-CANADIAN fur cap. They're all FUN GUYS (-fungin suffix)",
    aliases: [
      "echinocandin",
      "echinocandins",
      "caspofungin",
      "micafungin",
      "anidulafungin",
    ],
  },
  { name: "Midodrine" },
  {
    name: "Ranitidine",
    mnemonic:
      "TYE DYE (-tidine) shirt on young guy holding TWO swatters (2nd gen)",
  },
  {
    name: "Nizatidine",
    mnemonic:
      "TYE DYE (-tidine) shirt on young guy holding TWO swatters (2nd gen)",
  },
  {
    name: "Lansoprazole",
    mnemonic: "Girl pulling in to the neighborhood with a PRIZE (-prazole) car",
  },
  {
    name: "Rabeprazole",
    mnemonic: "Girl pulling in to the neighborhood with a PRIZE (-prazole) car",
  },
  {
    name: "Lactulose",
    mnemonic:
      "Worker pouring sugar (lactose) into relaxing spa bath (osmotic laxative).",
  },
  {
    name: "Milk of magnesia",
    mnemonic: "Magnets being used in relaxing spa (osmotic laxative).",
    aliases: ["milk of magnesia", "magnesium hydroxide"],
  },
  { name: "Docusate", mnemonic: "Water penetrating canoe at the DOCK." },
  {
    name: "Loperamide",
    mnemonic:
      "Lop-eared rabbit hopping on guy getting a μssage at Utopia relaxing spa.",
  },
  {
    name: "Diphenoxylate",
    mnemonic: "Dolphin fountain in the Utopia massage parlor.",
  },
  { name: "Insulin lispro" },
  { name: "Insulin glulisine" },
  { name: "Insulin aspart" },
  { name: "NPH insulin", aliases: ["nph insulin", "isophane insulin"] },
  { name: "Insulin detemir" },
  { name: "Glimepiride" },
  { name: "Glipizide" },
  { name: "Tolbutamide" },
  { name: "Chlorpropamide" },
  { name: "Nateglinide" },
  { name: "Exenatide" },
  { name: "Liraglutide" },
  { name: "Sitagliptin" },
  { name: "Saxagliptin" },
  { name: "Linagliptin" },
  {
    name: "Pramlintide",
    mnemonic: "AMY and LYNN 2nd grade sisters holding a PRAM",
  },
  { name: "Canagliflozin", mnemonic: "2nd grade teacher flossing teeth" },
  { name: "Dapagliflozin", mnemonic: "2nd grade teacher flossing teeth" },
  {
    name: "Rosiglitazone",
    mnemonic:
      "2nd grade student covered in GLITTER (-glitazone = thiazolidinedione)",
  },
  {
    name: "Alendronate",
    mnemonic:
      "DONATE (-dronate suffix for bisphosphonates) box with 2 P coins in it beside T-rex skull with osteoclast child stuck in it",
  },
  {
    name: "Pamidronate",
    mnemonic:
      "DONATE (-dronate suffix for bisphosphonates) box with 2 P coins in it beside T-rex skull with osteoclast child stuck in it",
  },
  {
    name: "Zoledronate",
    mnemonic:
      "DONATE (-dronate suffix for bisphosphonates) box with 2 P coins in it beside T-rex skull with osteoclast child stuck in it",
  },
  {
    name: "Calcitonin",
    mnemonic:
      'museum curator saying "TONE IT DOWN" and grabbing osteoclast child.',
  },
  {
    name: "Calcitriol",
    mnemonic: "robot CALCITRON at the dig site adds 1 head",
  },
  {
    name: "Sevelamer",
    mnemonic: "SHOVELer in dig site moving phosphate out of GI tract",
  },
  {
    name: "Fludrocortisone",
    mnemonic: "STONE henge (-sone suffix for glucocorticoids)",
  },
  { name: "Mecasermin", mnemonic: "man giving a SERMON to the beanstalk" },
  {
    name: "Vasopressin",
    mnemonic: "Guy pressing vases on the golf coarse, stressing himself out",
  },
  {
    name: "Letrozole",
    mnemonic:
      "LETTUCE in the garden preventing the aroma of other things nearby",
  },
  {
    name: "Clomiphene",
    mnemonic:
      "Clothespin on nose on girl in garden, prevents estrogen feedback on hypothalamus",
  },
  {
    name: "Flutamide",
    mnemonic:
      "Guy on stage playing the FLUTE while a sound technician wearing anti-androgen earcaps adjusts the audio.",
  },
  {
    name: "Chlordiazepoxide",
    mnemonic:
      "long tapering flag (long acting benzo). (personal) putting CHLORINE on a ZIPPO LIGHTER at Ben's diner",
  },
  {
    name: "Triazolam",
    mnemonic: "ALL A.M sign at Ben's diner (-olam = short acting benzo)",
  },
  {
    name: "Midazolam",
    mnemonic: "ALL A.M sign at Ben's diner (-olam = short acting benzo)",
  },
  {
    name: "Nesiritide",
    mnemonic:
      "Poster with BUMP the grump written on it (BNP synthetic) at the school dance, NESSRINE is on the poster eating a tide pod",
  },
  {
    name: "Thiopental",
    mnemonic:
      "Alejandra's TIO intubating with a PEN in a barber shop. 'THE OL quick shave' says the TIO",
  },
  {
    name: "Phenobarbital",
    mnemonic:
      "Coming out of the barbershop going 'PHENOmenal barbering' to your barber",
  },
  {
    name: "Primidone",
    mnemonic: "PERM is DONE says the lady in the barber shop",
  },
  {
    name: "Nitrous oxide",
    mnemonic: "Laughing gas put into balloon animal by clown on front yard",
  },
  {
    name: "Enflurane",
    mnemonic:
      "Person in front yard swimming in lil pool filled with FLUORINE IN it",
  },
  {
    name: "Naltrexone",
    mnemonic:
      "guy with shirt saying 'NO TRICKS ZONE' preventing people from relaxing at the μtopia resort",
  },
  {
    name: "Buprenorphine",
    mnemonic:
      "BLUEPRINT beside spa at μtopia resort, long tapering flag above it. Guy holding BLUEFIN menu (bu-phin in names means partial μ opioid agonist)",
  },
  {
    name: "Nalbuphine",
    mnemonic:
      "Guy holding BLUEFIN menu (bu-phin in names means partial μ opioid agonist)",
  },
  {
    name: "Butorphanol",
    mnemonic:
      "Guy holding BLUEFIN menu (bu-phin in names means partial μ opioid agonist)",
  },
  {
    name: "Dexmedetomidine",
    mnemonic:
      "the DEXter METHOD - dexter (killer) standing in the alley with all the other anesthetics explaining his method holding a 2x lit candle",
  },
  {
    name: "Meperidine",
    mnemonic:
      "at the μtopia resort, a guy with dillated eyes going MY PURRing cat named DEAN while he holds his cat relaxed",
  },
  {
    name: "Unfractionated heparin",
    mnemonic:
      "HEPPY hunter father holding trap with 3 bars on it (binds antithrombin III). In the cage is a foX (factor X) and a beaver (thrombin (throm-BEAVER))",
    aliases: ["unfractionated heparin", "ufh", "heparin"],
  },
  {
    name: "Protamine sulfate",
    mnemonic:
      "PROTected area in forest deterring hunter (heparin) from entering",
  },
  {
    name: "Low molecular weight heparin",
    mnemonic:
      "HEPPY hunter daughter (smaller) holding smaller cage (foX in it, but no thrombeaver = factor Xa only)",
    aliases: [
      "low molecular weight heparin",
      "lmwh",
      "enoxaparin",
      "dalteparin",
    ],
  },
  {
    name: "Bivalirudin",
    mnemonic: "Sign in forest saying 'No intRUDIN' with picture of gators",
  },
  { name: "Argatroban", mnemonic: "Big GATOR eating beavers (thrombin)" },
  {
    name: "Cyproheptadine",
    mnemonic:
      "SILLY pranks PROHIBITED sign in hand of serotonin syndrome man in Express Trips travel agency (5HT-2 blocker)",
  },
  { name: "Abacavir", mnemonic: "Wizard ABRACADABRA at the NRTI table" },
  {
    name: "Didanosine",
    mnemonic:
      "Sir DAN sitting at the NRTI table, awaiting phosphorylation, holding a squeezed sponge shaped like a pancreas",
  },
  {
    name: "Stavudine",
    mnemonic:
      "Sir STEVE DINING on a feast (-dine suffix) at NRTI table, awaiting phosphorilation from the phosphorylation scroll (nucleoside, not tide)",
  },
  {
    name: "Nortriptyline",
    mnemonic:
      'Kid on a tricycle TRIPPING, yelling "NAUR!" in an Australian accent as he falls.',
  },
  {
    name: "Tranylcypromine",
    mnemonic: '"TRY a SIP" poster on a wine bottle in a wine cellar.',
  },
  {
    name: "Isocarboxazid",
    mnemonic: "BOXED wine standing in the wine cellar.",
  },
  {
    name: "Selegiline",
    mnemonic:
      "SLEDGE hammer in the wine cellar used to hit black (MAO-B) mice.",
  },
  {
    name: "Nicardipine",
    mnemonic:
      "Beside the DIPPIN station in the Calci-Yum ice cream parlor (-dipine = dihydropyridine).",
  },
  {
    name: "Clevidipine",
    mnemonic:
      "Beside the DIPPIN station in the Calci-Yum ice cream parlor (-dipine = dihydropyridine).",
  },
  {
    name: "Diclofenac",
    mnemonic: 'baseball fan with sign saying "go bLAC sox" (for -ac)',
  },
  {
    name: "Ketorolac",
    mnemonic: 'baseball fan with sign saying "go bLAC sox" (for -ac)',
  },
  { name: "Meloxicam", mnemonic: 'baseball "sox CAM" in the audience' },
  { name: "Piroxicam", mnemonic: 'baseball "sox CAM" in the audience' },
  { name: "Febuxostat", mnemonic: "XO note stopped from being passed" },
  { name: "Probenecid", mnemonic: "Probation officer CID in CMV MEGA market" },
  {
    name: "Pegloticase",
    mnemonic: "JUST IN CASE sign with a table on PEGs with holy water",
  },
  {
    name: "Eplerenone",
    mnemonic:
      "APPLE holding lady at amusement park antagonizing mineral court man (antagonizes mineralcorticoid receptor)",
  },
  {
    name: "Ethacrynic acid",
    mnemonic: "Code of ETHICS chart beside roller coaster cart",
  },
  {
    name: "Fenoldopam",
    mnemonic:
      "OLD LADY PAM swinging from SINGLE ROPE (D1 receptor agonist). Pam has dilated red sleeves (arterioles)",
  },
  {
    name: "Chlorpromazine",
    mnemonic:
      "Color-Pro paints used for Starry Night; GAZING (-azine suffix for FGAs)",
  },
  {
    name: "Trifluoperazine",
    mnemonic:
      "lil kid TRYING to FLY over the Starry Night painting; GAZING (-azine suffix for FGAs)",
  },
  {
    name: "Thioridazine",
    mnemonic:
      "Color THEORY used in painting of Starry Night; GAZING (-azine suffix for FGAs)",
  },
  {
    name: "Fluphenazine",
    mnemonic:
      "lil kid TRYING to FLY over the Starry Night painting; Starry night GAZING (-azine suffix for FGAs)",
  },
  {
    name: "Ziprasidone",
    mnemonic: "ZIPPER on back of fancy woman's outfit in the art museum",
  },
  {
    name: "Colestipol",
    mnemonic:
      "choLOBSTERamine - a golden lobster preventing bile from returning",
  },
  {
    name: "Colesevelam",
    mnemonic:
      "choLOBSTERamine - a golden lobster preventing bile from returning",
  },
  {
    name: "Sotalol",
    mnemonic:
      "man at 3 amigos show drinking SODA and playing a muted bugle (B blocker symbol)",
  },
  {
    name: "Dofetilide",
    mnemonic:
      'lady at 3 amigos show holding "Till I Die" paper (-tilide suffix)',
  },
  {
    name: "Ibutilide",
    mnemonic:
      'lady at 3 amigos show holding "Till I Die" paper (-tilide suffix)',
  },
  {
    name: "Magnesium",
    mnemonic:
      "At the disco club DJ'd by DJ Foxglove (Digoxin), man with MAGNETS on his feet",
  },
  {
    name: "Nevirapine",
    mnemonic:
      "Forest outside of Camelot - Nevirapine - NEVER RAPING (not happening in this forest)",
  },
  {
    name: "Delavirdine",
    mnemonic: "Princess DELAVIR in the nevirapine elf forest",
  },
  { name: "Ribavirin", mnemonic: "RIBS being brought in the hep C cure tent" },
  {
    name: "Sofosbuvir",
    mnemonic: "SOFA with nucleoside pattern in the hep C cure tent",
  },
  {
    name: "Simeprevir",
    mnemonic: "a man simmering a soup outside the hep C cure tent",
  },
  {
    name: "Valganciclovir",
    mnemonic: "sample platter with VALUE sign in CMV MEGA market",
  },
];

function slugifyMedicationName(name: string): string {
  return name
    .toLowerCase()
    .replace(
      /[αβμ]/g,
      (match) => ({ α: "alpha", β: "beta", μ: "mu" })[match] ?? match,
    )
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function medicationStemEtymology(name: string): string {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("cef"))
    return "cef- = cephalosporin naming stem + β-lactam ring = cell-wall antibiotic scaffold";
  if (lowerName.endsWith("cillin"))
    return "-cillin = penicillin derivative suffix from Penicillium mold";
  if (lowerName.endsWith("penem"))
    return "-penem = carbapenem β-lactam naming suffix";
  if (lowerName.endsWith("mycin"))
    return "-mycin = antibiotic suffix originally tied to microbial natural products";
  if (lowerName.endsWith("floxacin"))
    return "-floxacin = fluoroquinolone antibiotic naming suffix";
  if (lowerName.endsWith("dipine"))
    return "-dipine = dihydropyridine calcium-channel blocker suffix";
  if (lowerName.endsWith("olol")) return "-olol = β-blocker naming suffix";
  if (lowerName.endsWith("tidine"))
    return "-tidine = H2 histamine receptor antagonist suffix";
  if (lowerName.endsWith("prazole"))
    return "-prazole = proton pump inhibitor suffix";
  if (lowerName.endsWith("gliflozin"))
    return "-gliflozin = SGLT2 inhibitor suffix";
  if (lowerName.endsWith("gliptin")) return "-gliptin = DPP-4 inhibitor suffix";
  if (lowerName.endsWith("glitazone"))
    return "-glitazone = thiazolidinedione / PPARγ agonist suffix";
  if (lowerName.endsWith("dronate"))
    return "-dronate = bisphosphonate suffix for bone-resorption inhibitors";
  if (
    lowerName.endsWith("zepoxide") ||
    lowerName.endsWith("zolam") ||
    lowerName.endsWith("zepam")
  ) {
    return "-zepam/-zolam = benzodiazepine-related sedative naming stem";
  }
  if (lowerName.endsWith("vir") || lowerName.endsWith("vudine"))
    return "-vir/-vudine = antiviral drug naming stem";
  return `${name} = drug-name stem; concise name etymology used for Step 1 recognition`;
}

function templateForStep1Medication(name: string): Step1MedicationTemplate {
  const lowerName = name.toLowerCase();
  if (/cef|ceph/.test(lowerName)) return STEP1_TEMPLATE_BY_KEY.cephalosporin;
  if (/(cillin|aztreonam)/.test(lowerName))
    return STEP1_TEMPLATE_BY_KEY["beta-lactam"];
  if (/penem/.test(lowerName)) return STEP1_TEMPLATE_BY_KEY.carbapenem;
  if (/(clavulanate|tazobactam)/.test(lowerName))
    return STEP1_TEMPLATE_BY_KEY["beta-lactamase-inhibitor"];
  if (/(clarithromycin|erythromycin)/.test(lowerName))
    return STEP1_TEMPLATE_BY_KEY.macrolide;
  if (/(neomycin|streptomycin|tobramycin|amikacin)/.test(lowerName))
    return STEP1_TEMPLATE_BY_KEY.aminoglycoside;
  if (/floxacin/.test(lowerName)) return STEP1_TEMPLATE_BY_KEY.fluoroquinolone;
  if (
    /(rifabutin|dapsone|clofazimine|isoniazid|ethambutol|pyrazinamide|rifampin)/.test(
      lowerName,
    )
  )
    return STEP1_TEMPLATE_BY_KEY["tb-drug"];
  if (/(scopolamine|ipratropium|tiotropium)/.test(lowerName))
    return STEP1_TEMPLATE_BY_KEY.antimuscarinic;
  if (
    /(norepinephrine|dobutamine|ritodrine|terbutaline|metyrosine|methyldopa|tizanidine|midodrine|fenoldopam)/.test(
      lowerName,
    )
  )
    return STEP1_TEMPLATE_BY_KEY.adrenergic;
  if (/(prazosin|phentolamine|phenoxybenzamine)/.test(lowerName))
    return STEP1_TEMPLATE_BY_KEY["alpha-blocker"];
  if (/(olol|carvedilol|timolol|pindolol|sotalol)/.test(lowerName))
    return STEP1_TEMPLATE_BY_KEY["beta-blocker"];
  if (
    /(echinocandin|azole|terbinafine|nystatin|amphotericin|griseofulvin|flucytosine)/.test(
      lowerName,
    )
  )
    return STEP1_TEMPLATE_BY_KEY.antifungal;
  if (
    /(ranitidine|nizatidine|prazole|lactulose|magnesia|docusate|loperamide|diphenoxylate|psyllium|senna)/.test(
      lowerName,
    )
  )
    return STEP1_TEMPLATE_BY_KEY["gi-drug"];
  if (
    /(insulin|glip|gly|tolbutamide|chlorpropamide|nateglinide|exenatide|liraglutide|gliptin|pramlintide|gliflozin|glitazone)/.test(
      lowerName,
    )
  )
    return STEP1_TEMPLATE_BY_KEY.diabetes;
  if (
    /(calcitonin|calcitriol|sevelamer|fludrocortisone|mecasermin|vasopressin|letrozole|clomiphene|flutamide|alendronate|pamidronate|zoledronate|eplerenone)/.test(
      lowerName,
    )
  )
    return STEP1_TEMPLATE_BY_KEY.endocrine;
  if (
    /(zepoxide|zolam|thiopental|phenobarbital|primidone|nitrous oxide|enflurane|dexmedetomidine)/.test(
      lowerName,
    )
  )
    return STEP1_TEMPLATE_BY_KEY.sedative;
  if (
    /(naltrexone|buprenorphine|nalbuphine|butorphanol|meperidine)/.test(
      lowerName,
    )
  )
    return STEP1_TEMPLATE_BY_KEY.opioid;
  if (/(heparin|protamine|bivalirudin|argatroban)/.test(lowerName))
    return STEP1_TEMPLATE_BY_KEY.anticoagulant;
  if (
    /(mirtazapine|cyproheptadine|abacavir|nortriptyline|tranylcypromine|isocarboxazid|selegiline|chlorpromazine|trifluoperazine|thioridazine|fluphenazine|ziprasidone)/.test(
      lowerName,
    )
  )
    return STEP1_TEMPLATE_BY_KEY.psych;
  if (
    /(nicardipine|clevidipine|diclofenac|ketorolac|meloxicam|piroxicam|aspirin|febuxostat|probenecid|pegloticase|ethacrynic acid|colestipol|colesevelam|dofetilide|ibutilide|magnesium|nesiritide)/.test(
      lowerName,
    )
  )
    return STEP1_TEMPLATE_BY_KEY.cardiovascular;
  if (
    /(vir|vudine|ribavirin|sofosbuvir|simeprevir|valganciclovir)/.test(
      lowerName,
    )
  )
    return STEP1_TEMPLATE_BY_KEY.antiviral;
  return DEFAULT_STEP1_MEDICATION_TEMPLATE;
}

const ADDITIONAL_STEP1_MNEMONIC_MEDICATIONS: MedicationEntry[] =
  STEP1_MNEMONIC_DRUGS.map((drug) => {
    const template = templateForStep1Medication(drug.name);
    return {
      id: slugifyMedicationName(drug.name),
      name: drug.name,
      etymology: medicationStemEtymology(drug.name),
      ...(drug.mnemonic ? { mnemonic: drug.mnemonic } : {}),
      aliases: drug.aliases ?? [drug.name.toLowerCase()],
      ...template,
    };
  });

export const MEDICATIONS: MedicationEntry[] = [
  {
    id: "digoxin",
    name: "Digoxin",
    etymology: "Digitalis = foxglove genus + -in = chemical substance suffix",
    mnemonic: "DJ Foxglove table at the school dance",
    aliases: ["digoxin", "lanoxin"],
    drugClass: "Cardiac glycoside",
    mechanism:
      "Inhibits Na⁺/K⁺-ATPase → ↑ intracellular Ca²⁺ → positive inotropy; ↑ vagal tone → slows AV conduction.",
    indications: [
      "Symptomatic HFrEF",
      "Rate control in atrial fibrillation (especially with heart failure)",
    ],
    adverseEffects: [
      "Nausea, vomiting, anorexia",
      "Visual disturbances (yellow-green halos, blurred vision)",
      "Arrhythmias (PVCs, bradycardia, AV block, ventricular tachycardia)",
      "Narrow therapeutic window / toxicity",
    ],
    boardsPearls: [
      "Hypokalemia, hypomagnesemia, hypercalcemia, and renal failure increase toxicity",
      "Amiodarone, verapamil, and quinidine increase digoxin levels",
      "Toxicity antidote: digoxin-specific Fab fragments (binds free digoxin)",
    ],
  },
  {
    id: "cardiac-glycosides",
    name: "Cardiac Glycoside",
    etymology:
      "Greek kardia = heart + glycos = sweet + -ide = compound class — plant-derived steroids (digitalis) that inhibit the Na⁺/K⁺-ATPase in cardiac myocytes",
    aliases: [
      "cardiac glycoside",
      "cardiac glycosides",
      "digitalis",
      "digitalis glycoside",
      "cardiac glycoside drug",
      "cardiac glycoside drugs",
      "digoxin class",
      "na+/k+-atpase inhibitor",
    ],
    drugClass: "Cardiac glycoside drug class",
    mechanism:
      "Inhibit Na⁺/K⁺-ATPase on cardiac myocytes → ↑ intracellular Na⁺ → reduced forward-mode Na⁺/Ca²⁺ exchanger (NCX) activity → ↑ intracellular Ca²⁺ → enhanced sarcomere contraction (positive inotropy); also ↑ parasympathetic (vagal) tone → slowed AV nodal conduction.",
    indications: [
      "Symptomatic heart failure with reduced ejection fraction (digoxin)",
      "Rate control in atrial fibrillation/flutter (especially with concurrent heart failure)",
      "Historical/digitalis toxicity vignettes on boards (narrow therapeutic index)",
    ],
    adverseEffects: [
      "Nausea, vomiting, anorexia, abdominal pain",
      "Visual disturbances — yellow-green halos, blurred vision, photophobia",
      "Arrhythmias — PVCs, bradycardia, AV block, bidirectional VT, any arrhythmia in toxicity",
      "Narrow therapeutic window — toxicity worsened by hypokalemia, hypomagnesemia, hypercalcemia, renal failure",
    ],
    boardsPearls: [
      "Cardiac glycosides = digoxin, digitoxin, ouabain — Na⁺/K⁺-ATPase inhibitors",
      "Mechanism chain: inhibit pump → ↑ Na⁺ᵢ → ↓ NCX Ca²⁺ export → ↑ Ca²⁺ᵢ → ↑ contractility",
      "Also ↑ vagal tone → ↓ AV conduction (rate control in AF)",
      "Hypokalemia worsens toxicity — K⁺ competes at ATPase binding site",
      "Toxicity: GI + visual + any arrhythmia; treat with digoxin-specific Fab",
      "WPW + AF — avoid AV nodal blockers including digoxin alone (prefer procainamide/cardioversion)",
      "vs β-blockers/CCBs — glycosides ↑ inotropy; AV nodal agents do not increase contractility",
      "Amiodarone, verapamil, quinidine — ↑ digoxin levels",
    ],
  },
  {
    id: "loop-diuretics",
    name: "Loop Diuretic",
    etymology:
      "Latin di- = apart + urina = urine + Latin loop = nephron loop of Henle site of action",
    aliases: [
      "loop diuretic",
      "high ceiling diuretic",
      "high-ceiling diuretic",
      "loop of henle diuretic",
      "nkcc2 inhibitor",
      "bumetanide",
      "torsemide",
      "ethacrynic acid",
    ],
    drugClass: "Loop diuretic class",
    mechanism:
      "Inhibit Na⁺/K⁺/2Cl⁻ cotransporter (NKCC2) in the thick ascending limb of the loop of Henle → block medullary salt reabsorption → potent natriuresis and diuresis; impair medullary concentrating gradient over time.",
    indications: [
      "Acute pulmonary edema and severe volume overload",
      "Heart failure edema (symptom relief, not mortality benefit)",
      "Edema from renal, hepatic (often with spironolactone), or cardiac disease",
      "Hypertension when thiazides ineffective (especially advanced CKD / GFR <30)",
      "Hypercalcemia (with IV saline — ↑ urinary Ca²⁺ excretion)",
    ],
    adverseEffects: [
      "Hypokalemia, hypomagnesemia, metabolic alkalosis (contraction alkalosis + K⁺/H⁺ loss)",
      "Ototoxicity — especially rapid IV infusion and with aminoglycosides",
      "Dehydration, hypotension, prerenal azotemia",
      "Hyperuricemia and gout flares",
      "↑ Ca²⁺ and Mg²⁺ urinary loss (worsens hypocalcemia risk with aggressive use)",
    ],
    boardsPearls: [
      "Site: thick ascending limb — NKCC2 (Na⁺/K⁺/2Cl⁻ cotransporter)",
      "Most potent diuretic class — loop > thiazide > K⁺-sparing",
      "↑ urinary Ca²⁺ and Mg²⁺ excretion (vs thiazides which ↓ Ca²⁺ excretion)",
      "Effective when GFR low — thiazides fail below ~30 mL/min",
      "Bartter syndrome mimics loop diuretic physiology (NKCC2 defect)",
      "Aminoglycosides + loop diuretics → synergistic ototoxicity and nephrotoxicity",
      "Ethacrynic acid — non-sulfonamide loop diuretic for sulfa allergy (still ototoxic)",
      "Relieve HF congestion but do not ↓ mortality (unlike ACE-I, β-blocker, MRA)",
      "↓ NaCl delivery to macula densa → activates RAAS (↑ renin)",
      "Hypokalemia predisposes to digoxin toxicity",
    ],
  },
  {
    id: "furosemide",
    name: "Furosemide",
    etymology:
      "furfuryl = furan ring side chain + sulfamoyl = sulfonamide group + -ide = compound suffix",
    mnemonic: "FURIOUS kid sitting on roller coaster cart",
    aliases: ["furosemide", "lasix"],
    drugClass: "Loop diuretic",
    mechanism:
      "Inhibits Na⁺/K⁺/2Cl⁻ cotransporter in the thick ascending limb of the loop of Henle → potent natriuresis and diuresis.",
    indications: [
      "Acute pulmonary edema / volume overload",
      "Heart failure",
      "Edema (renal, hepatic, or cardiac)",
      "Hypertension (adjunct)",
    ],
    adverseEffects: [
      "Hypokalemia, hypomagnesemia, metabolic alkalosis",
      "Ototoxicity (especially with aminoglycosides)",
      "Dehydration, hypotension",
      "Hyperuricemia / gout",
    ],
    boardsPearls: [
      "Sulfonamide allergy: cross-reactivity possible but often still used cautiously",
      "Low ceiling effect compared with thiazides for HTN monotherapy",
      "Hypokalemia increases digoxin toxicity",
    ],
  },
  {
    id: "lisinopril",
    name: "Lisinopril",
    etymology: "lysine = amino-acid side chain + -pril = ACE inhibitor suffix",
    mnemonic:
      'Lisa in the casino saying "Oh no, it\'s APRIL!" then develops a dry cough (-pril ACE inhibitor).',
    aliases: ["lisinopril"],
    drugClass: "ACE inhibitor",
    mechanism:
      "Blocks angiotensin-converting enzyme → ↓ angiotensin II and ↓ aldosterone → vasodilation, ↓ afterload, ↓ preload.",
    indications: [
      "Hypertension",
      "Heart failure (↓ mortality)",
      "Post-MI LV dysfunction",
      "Diabetic nephropathy",
    ],
    adverseEffects: [
      "Dry cough (bradykinin accumulation)",
      "Hyperkalemia",
      "Angioedema",
      "Teratogenic — contraindicated in pregnancy",
      "↑ creatinine / bilateral RAS can precipitate renal failure",
    ],
    boardsPearls: [
      "Contraindicated in pregnancy",
      "Avoid with bilateral renal artery stenosis",
      "Dry cough from bradykinin accumulation — ARBs do not inhibit kininase II",
    ],
  },
  {
    id: "enalapril",
    name: "Enalapril",
    etymology:
      "enal- = ACE-inhibitor naming element + -pril = ACE inhibitor suffix",
    aliases: ["enalapril"],
    drugClass: "ACE inhibitor",
    mechanism:
      "Prodrug converted to enalaprilat; inhibits ACE → ↓ angiotensin II and aldosterone → vasodilation and afterload reduction.",
    indications: [
      "Hypertension",
      "Heart failure",
      "Asymptomatic LV dysfunction",
    ],
    adverseEffects: [
      "Dry cough, hyperkalemia, angioedema",
      "Teratogenic — contraindicated in pregnancy",
      "Hypotension (first-dose effect)",
    ],
    boardsPearls: [
      "Same class pearls as other ACE inhibitors",
      "Prodrug requiring hepatic conversion (consider in liver disease)",
    ],
  },
  {
    id: "ramipril",
    name: "Ramipril",
    etymology:
      "rami- = ACE-inhibitor naming element + -pril = ACE inhibitor suffix",
    aliases: ["ramipril", "altace"],
    drugClass: "ACE inhibitor",
    mechanism:
      "Prodrug converted to ramiprilat; inhibits angiotensin-converting enzyme → ↓ angiotensin II and aldosterone → vasodilation, ↓ afterload, ↓ intraglomerular pressure.",
    indications: [
      "Hypertension",
      "Heart failure post-MI (↓ mortality)",
      "High cardiovascular risk (HOPE trial population)",
      "Diabetic nephropathy / proteinuric chronic kidney disease",
    ],
    adverseEffects: [
      "Dry cough (bradykinin accumulation)",
      "Hyperkalemia",
      "Angioedema",
      "Teratogenic — contraindicated in pregnancy",
      "↑ creatinine; bilateral renal artery stenosis → acute renal failure",
    ],
    boardsPearls: [
      "ACE inhibitor — same class as lisinopril and enalapril",
      "HOPE trial: ramipril ↓ CV events in high-risk patients",
      "Renoprotective in diabetic nephropathy — ↓ intraglomerular hypertension",
      "Dry cough from bradykinin — switch to ARB if intolerable",
      "Contraindicated in pregnancy and bilateral renal artery stenosis",
    ],
  },
  {
    id: "ace-inhibitors",
    name: "Ace Inhibitor",
    etymology: "ACE = angiotensin-converting enzyme + inhibitor = blocker",
    aliases: [
      "ace inhibitor",
      "acei",
      "ace-i",
      "angiotensin-converting enzyme inhibitors",
      "angiotensin converting enzyme inhibitors",
    ],
    drugClass: "Drug class",
    mechanism:
      "Block angiotensin-converting enzyme (kininase II) → ↓ angiotensin II → ↓ systemic vasoconstriction and ↓ efferent arteriole constriction (relative vasodilation) → ↓ afterload and ↓ intraglomerular pressure; ↓ aldosterone → natriuresis (↓ preload); ↑ bradykinin (cough, angioedema).",
    indications: [
      "Hypertension",
      "Heart failure (↓ mortality in HFrEF)",
      "Post-MI LV dysfunction",
      "Diabetic nephropathy / proteinuric CKD",
    ],
    adverseEffects: [
      "Dry cough (bradykinin)",
      "Hyperkalemia",
      "Angioedema",
      "Teratogenic — contraindicated in pregnancy",
      "↑ creatinine; bilateral renal artery stenosis → acute renal failure",
    ],
    boardsPearls: [
      "Examples: lisinopril, enalapril, captopril, ramipril",
      "RAAS vasomotor logic: Ang II constricts systemic arterioles (↑ SVR) and preferentially constricts efferent arteriole (maintains GFR when renal perfusion is low); ACE inhibitors block Ang II → systemic vasodilation + efferent arteriole dilation",
      "Renal failure pearl: in bilateral renal artery stenosis (or severe bilateral kidney hypoperfusion), kidneys depend on Ang II–mediated efferent constriction — ACE-I removes that support → ↓ GFR → ↑ creatinine and possible acute renal failure",
      "Moderate ↑ creatinine (≤30%) after starting ACE-I can be expected from ↓ intraglomerular hypertension; dangerous when perfusion is Ang II–dependent",
      "Prostaglandins dilate afferent arteriole; NSAIDs constrict afferent flow — combining NSAIDs with ACE-I/ARB worsens renal risk",
      "Mortality benefit in HFrEF — cornerstone with β-blocker and MRA",
      "Contraindicated in pregnancy and bilateral renal artery stenosis",
      "Dry cough → switch to ARB (no kininase II inhibition)",
    ],
  },
  {
    id: "arbs",
    name: "Arb",
    etymology: "ARB = angiotensin receptor blocker + -s = plural class suffix",
    aliases: [
      "arb",
      "angiotensin receptor blocker",
      "angiotensin ii receptor blocker",
      "angiotensin 2 receptor blocker",
      "at1 receptor blocker",
    ],
    drugClass: "Drug class",
    mechanism:
      "Block angiotensin II at AT₁ receptors → ↓ systemic vasoconstriction and ↓ efferent arteriole constriction (relative vasodilation) → ↓ afterload and ↓ intraglomerular pressure; ↓ aldosterone → natriuresis (↓ preload); do not inhibit kininase II (no bradykinin accumulation).",
    indications: [
      "Hypertension",
      "Heart failure (when ACE inhibitor not tolerated — e.g., cough)",
      "Diabetic nephropathy / proteinuric CKD",
      "Post-MI LV dysfunction",
    ],
    adverseEffects: [
      "Hyperkalemia",
      "Teratogenic — contraindicated in pregnancy",
      "↑ creatinine; bilateral renal artery stenosis → acute renal failure",
      "Dizziness, hypotension",
    ],
    boardsPearls: [
      "Examples: losartan, valsartan, candesartan, irbesartan",
      "RAAS vasomotor logic: Ang II constricts systemic arterioles (↑ SVR) and preferentially constricts efferent arteriole (maintains GFR when renal perfusion is low); ARBs block Ang II at AT₁ → systemic vasodilation + efferent arteriole dilation",
      "Renal failure pearl: in bilateral renal artery stenosis, kidneys depend on Ang II–mediated efferent constriction — ARBs remove that support → ↓ GFR → ↑ creatinine and possible acute renal failure (same risk as ACE inhibitors)",
      "Moderate ↑ creatinine after initiation can reflect expected ↓ intraglomerular pressure; dangerous when renal perfusion is Ang II–dependent",
      "Prostaglandins dilate afferent arteriole; NSAIDs impair afferent dilation — avoid combining with ARB/ACE-I in high-risk kidneys",
      "No bradykinin-mediated dry cough (unlike ACE inhibitors); otherwise similar hemodynamic and renal effects",
      "Contraindicated in pregnancy and bilateral renal artery stenosis",
      "Do not combine ACE-I + ARB routinely (↑ adverse renal/K⁺ effects without proven benefit)",
    ],
  },
  {
    id: "neprilysin-inhibitor",
    name: "Neprilysin Inhibitor",
    etymology:
      "Greek nephros = kidney + lysis = loosening + -in = enzyme + inhibitor = blocker — drug class inhibiting neutral endopeptidase (neprilysin) that degrades natriuretic peptides and vasoactive mediators",
    aliases: [
      "neprilysin inhibitor",
      "neprilysin inhibitors",
      "neutral endopeptidase inhibitor",
      "neutral endopeptidase inhibitors",
      "neprilysin inhibitor class",
      "arni component neprilysin",
      "sacubitril class",
    ],
    drugClass: "Heart failure drug class (often combined with ARB as ARNI)",
    mechanism:
      "Inhibits neprilysin (neutral endopeptidase) → ↓ degradation of BNP, ANP, and bradykinin → enhanced natriuresis, vasodilation, and antifibrotic signaling; sacubitril (prodrug to active sacubitrilat) is combined with valsartan in ARNI (angiotensin receptor–neprilysin inhibitor) to simultaneously block RAAS (AT₁) and augment beneficial natriuretic peptide pathways in HFrEF.",
    indications: [
      "Heart failure with reduced ejection fraction (HFrEF) — sacubitril/valsartan (Entresto) ↓ mortality and hospitalization vs enalapril",
      "Substitute for ACE inhibitor or ARB in chronic symptomatic HFrEF when tolerated",
    ],
    adverseEffects: [
      "Hypotension and dizziness",
      "Hyperkalemia",
      "Angioedema — especially if combined with ACE inhibitor (contraindicated)",
      "Renal dysfunction (↑ creatinine)",
      "Cough less common than ACE inhibitors but can occur",
    ],
    boardsPearls: [
      "Sacubitril/valsartan (Entresto) = ARNI — neprilysin inhibitor + ARB for HFrEF",
      "Neprilysin degrades BNP — inhibition ↑ natriuretic peptide signaling → ↓ preload/afterload and remodeling",
      "Cannot combine with ACE inhibitor — dual RAAS blockade + ↑ bradykinin → angioedema; 36-hour washout required",
      "vs ACE inhibitor alone — PARADIGM-HF showed mortality benefit of sacubitril/valsartan over enalapril",
      "vs ARB alone — ARNI adds neprilysin inhibition to AT₁ blockade",
      "Sacubitril is a prodrug; active metabolite sacubitrilat inhibits neprilysin",
      "Contraindicated in pregnancy; monitor K⁺ and creatinine like RAAS inhibitors",
      "Peds: HFrEF pharmacotherapy in children differs; sacubitril/valsartan not routine pediatric boards focus",
    ],
    distinguishFrom: [
      "ACE inhibitors — inhibit kininase II and block Ang II formation; cannot combine with neprilysin inhibitor",
      "ARBs — block AT₁ only; ARNI pairs neprilysin inhibition with valsartan",
      "Spironolactone/eplerenone — mineralocorticoid receptor antagonists; complementary in HFrEF but different mechanism",
      "Beta-blockers — ↓ mortality in HFrEF via sympathetic blockade, not natriuretic peptide pathway",
      "Loop diuretics — relieve congestion symptomatically; do not ↓ mortality like ARNI/ACE-I/β-blocker/MRA",
    ],
  },
  {
    id: "beta-blockers",
    name: "Beta Blocker",
    etymology:
      "Greek beta = second letter/receptor class + blocker = antagonist",
    aliases: [
      "beta blocker",
      "beta-blocker",
      "β blockers",
      "β-blocker",
      "bb",
      "beta-adrenergic blocker",
      "beta adrenergic blocker",
      "β-adrenergic blocker",
      "adrenergic beta blocker",
      "β adrenergic blocker",
    ],
    drugClass: "Drug class",
    mechanism:
      "Antagonize β-adrenergic receptors → ↓ heart rate, contractility, and renin release; reduce myocardial O₂ demand.",
    indications: [
      "Hypertension",
      "Angina",
      "Heart failure (chronic, stabilized HFrEF)",
      "Post-MI",
      "Rate control in atrial fibrillation",
      "Migraine prophylaxis, essential tremor (propranolol)",
    ],
    adverseEffects: [
      "Bradycardia, AV block, acute HF exacerbation",
      "Bronchospasm (especially nonselective agents)",
      "Masks hypoglycemia symptoms",
      "Fatigue, depression, impotence",
      "Rebound tachycardia/ischemia if withdrawn abruptly",
    ],
    boardsPearls: [
      "Examples: metoprolol, atenolol (β1-selective); propranolol (nonselective)",
      "Contraindicated in acute decompensated HF",
      "β1-selective preferred in asthma but still use caution",
      "Rate control in AF; avoid in WPW + AF (use procainamide instead)",
    ],
    distinguishFrom: [
      "Calcium channel blockers — vasodilation and rate control via L-type Ca²⁺ channels, not β-receptors",
      "Alpha blockers — α-adrenergic antagonists; orthostatic hypotension, not β-mediated bradycardia",
      "Central sympatholytics — ↓ central sympathetic outflow (clonidine); different mechanism from peripheral β-blockade",
      "Non-dihydropyridine CCB (verapamil, diltiazem) — also ↓ HR but via slow Ca²⁺ channel, not β-receptor",
    ],
  },
  {
    id: "central-sympatholytic",
    name: "Central Sympatholytic",
    etymology:
      "Latin centrum = center + Greek sym = together + pathos = feeling + lysis = loosening — antihypertensive agents that reduce central sympathetic outflow from the brainstem",
    aliases: [
      "central sympatholytic",
      "central sympatholytic agent",
      "central alpha-2 agonist",
      "central alpha 2 agonist",
      "centrally acting sympatholytic",
      "centrally acting antihypertensive",
      "central adrenergic inhibitor",
    ],
    drugClass: "Central α₂-adrenergic agonist (antihypertensive drug class)",
    mechanism:
      "Activate presynaptic α₂-adrenergic receptors in the brainstem (vasomotor center) → ↓ sympathetic efferent outflow → ↓ norepinephrine release → ↓ peripheral vascular resistance, heart rate, and blood pressure.",
    indications: [
      "Hypertension (especially clonidine, methyldopa)",
      "ADHD — guanfacine extended-release (adjunct)",
      "Opioid withdrawal symptom control (clonidine)",
      "Tourette syndrome and tic disorders (guanfacine, clonidine)",
    ],
    adverseEffects: [
      "Sedation, dry mouth, fatigue",
      "Bradycardia and orthostatic hypotension",
      "Rebound hypertension if stopped abruptly — must taper",
      "Methyldopa — positive Coombs test, hemolytic anemia, hepatotoxicity",
      "Sexual dysfunction, depression",
    ],
    boardsPearls: [
      "Examples: clonidine, methyldopa, guanfacine — central α₂ agonists",
      "↓ sympathetic outflow from brainstem — not peripheral receptor blockade",
      "Clonidine also used in opioid withdrawal (autonomic hyperactivity)",
      "Methyldopa — safe in pregnancy for hypertension; Coombs-positive hemolytic anemia",
      "Abrupt cessation → rebound hypertension (same class risk as β-blocker withdrawal)",
      "vs α₁-blockers (prazosin) — peripheral vasodilation, not central sympathoinhibition",
      "vs β-blockers — peripheral β-antagonism; central sympatholytics act in CNS",
    ],
    distinguishFrom: [
      "Alpha-1 blocker — peripheral postsynaptic α₁ antagonism (prazosin, tamsulosin)",
      "Beta blocker — peripheral β-adrenergic antagonism",
      "Clonidine — specific central sympatholytic agent within this class",
      "Sympathomimetic — ↑ sympathetic activity; opposite effect",
      "Guanfacine — related α₂ agonist used in ADHD within this class",
    ],
    pediatrics:
      "Guanfacine and clonidine ER are used for ADHD when stimulants contraindicated or as adjunct — sedation and hypotension limit use. Methyldopa remains a pregnancy hypertension option. Taper centrally acting agents to avoid rebound hypertension in children as in adults.",
  },
  {
    id: "methyldopa",
    name: "Methyldopa",
    etymology:
      "methyl = single carbon alkyl group + dopa = dihydroxyphenylalanine — α-methylated dopa analog that becomes a false sympathetic neurotransmitter",
    mnemonic:
      "alpha shaped rope (DOPE rope) beside pregnant girl holding 2 alpha candles",
    aliases: [
      "methyldopa",
      "alpha methyldopa",
      "α-methyldopa",
      "alpha-methyldopa",
      "aldomet",
      "l-dopa methyl ester analog",
      "methyl dopa",
    ],
    drugClass:
      "Central antihypertensive (false neurotransmitter / central α₂ agonist)",
    mechanism:
      "Converted to α-methylnorepinephrine in adrenergic neurons → stored and released as a false neurotransmitter with weak agonist activity → ↓ central sympathetic outflow and ↓ peripheral vascular resistance; also has central α₂-adrenergic agonist effects.",
    indications: [
      "Hypertension in pregnancy — preferred agent when antihypertensive needed",
      "Chronic hypertension (less common now; largely replaced by other agents)",
    ],
    adverseEffects: [
      "Sedation, fatigue, depression",
      "Positive direct Coombs test → autoimmune hemolytic anemia",
      "Hepatotoxicity (hepatitis, hepatic necrosis — rare)",
      "Bradycardia, orthostatic hypotension",
      "Hyperprolactinemia, galactorrhea, sexual dysfunction",
      "Diarrhea",
    ],
    boardsPearls: [
      "Safe antihypertensive in pregnancy — classic boards association",
      "Positive Coombs test and hemolytic anemia — monitor CBC",
      "False neurotransmitter mechanism — α-methylnorepinephrine replaces norepinephrine in vesicles",
      "vs clonidine — both central sympatholytics; methyldopa unique Coombs+ anemia and pregnancy use",
      "vs hydralazine — hydralazine is direct vasodilator with drug-induced lupus risk, not false NT",
      "vs labetalol — labetalol is α/β-blocker; no Coombs hemolysis",
      "Abrupt withdrawal → rebound hypertension (taper like other central sympatholytics)",
    ],
    distinguishFrom: [
      "Central sympatholytic — drug class that includes methyldopa, clonidine, guanfacine",
      "Clonidine — central α₂ agonist without false neurotransmitter mechanism; opioid withdrawal use",
      "Hydralazine — direct arteriolar vasodilator; anti-histone drug-induced lupus",
      "Labetalol — combined α₁ and β-blocker for pregnancy HTN",
      "Levodopa — dopamine precursor for Parkinson disease; different methyl-dopa isomer and indication",
    ],
    pediatrics:
      "Used in pregnancy for maternal hypertension — crosses placenta; neonatal hypotension and bradycardia possible if mother on high doses near delivery. Not a routine pediatric antihypertensive.",
  },
  {
    id: "clonidine",
    name: "Clonidine",
    etymology:
      "chloro- = chlorine substituent + -idine = imidazoline ring suffix — central α₂-adrenergic agonist that reduces sympathetic outflow from the brainstem vasomotor center",
    mnemonic: "guy with CLAW weapon and 2 lit alpha candles",
    aliases: [
      "clonidine",
      "catapres",
      "clonidine patch",
      "clonidine transdermal",
      "clonidine hcl",
      "clonidine hydrochloride",
      "central alpha-2 agonist clonidine",
      "alpha-2 agonist clonidine",
    ],
    drugClass: "Central α₂-adrenergic agonist (central sympatholytic)",
    mechanism:
      "Activates presynaptic α₂-adrenergic receptors in the brainstem (vasomotor center) and imidazoline receptors → ↓ sympathetic efferent outflow → ↓ norepinephrine release → ↓ blood pressure, heart rate, and autonomic hyperactivity; also used topically/transdermally with similar central and peripheral effects.",
    indications: [
      "Hypertension — oral or transdermal patch",
      "Opioid withdrawal — attenuates autonomic symptoms (tachycardia, hypertension, diaphoresis)",
      "ADHD — extended-release formulation when stimulants contraindicated or as adjunct",
      "Tourette syndrome and tic disorders",
      "Growth hormone stimulation test (historical provocative agent)",
    ],
    adverseEffects: [
      "Sedation, dry mouth, fatigue, dizziness",
      "Bradycardia and orthostatic hypotension",
      "Rebound hypertension if stopped abruptly — must taper",
      "Constipation, sexual dysfunction, depression",
      "Transdermal — local skin irritation",
    ],
    boardsPearls: [
      "Clonidine = central α₂ agonist → ↓ sympathetic outflow from brainstem",
      "Opioid withdrawal — clonidine treats autonomic hyperactivity (not craving directly)",
      "Abrupt cessation → rebound hypertension (taper required)",
      "ADHD — clonidine/guanfacine ER when stimulants not tolerated",
      "vs methyldopa — both central sympatholytics; methyldopa safe in pregnancy, Coombs+ anemia",
      "vs prazosin — peripheral α₁ blocker; orthostatic hypotension without central mechanism",
      "vs β-blockers — peripheral β-antagonism; clonidine acts centrally",
      "Growth hormone test — clonidine provocative stimulus (with arginine in pediatrics)",
    ],
    distinguishFrom: [
      "Central sympatholytic — drug class including clonidine, methyldopa, guanfacine",
      "Methyldopa — false neurotransmitter; pregnancy HTN; Coombs-positive hemolysis",
      "Guanfacine — dedicated entry; longer-acting selective central α₂A agonist; ADHD and tics",
      "Prazosin — peripheral α₁ antagonist for BPH and PTSD nightmares",
      "Dexmedetomidine — IV sedative α₂ agonist in ICU",
      "Apraclonidine — topical α₂ agonist for glaucoma and Horner pupil testing",
    ],
    pediatrics:
      "Clonidine ER approved for ADHD when stimulants contraindicated — sedation and hypotension limit use. Used in neonatal abstinence syndrome (opioid withdrawal) in some protocols. Never stop abruptly in children — rebound hypertension risk. Growth hormone stimulation testing uses clonidine as provocative agent.",
  },
  {
    id: "dexmedetomidine",
    name: "Dexmedetomidine",
    etymology:
      "dex- = dextrorotatory stereoisomer + medetomidine = parent imidazole α₂-adrenergic agonist — selective central α₂ agonist sedative",
    mnemonic: "(mnemonic not yet written)",
    aliases: [
      "dexmedetomidine",
      "precedex",
      "dexmedetomidine hcl",
      "dexmedetomidine hydrochloride",
      "iv dexmedetomidine",
      "alpha-2 agonist dexmedetomidine",
      "central alpha-2 agonist dexmedetomidine",
    ],
    drugClass: "Central α₂-adrenergic agonist (IV sedative-analgesic)",
    mechanism:
      "Highly selective α₂-adrenergic agonist acting in the locus coeruleus and brainstem → ↓ norepinephrine release and sympathetic outflow → sedation, anxiolysis, and mild analgesia while often preserving spontaneous respiration; does not reliably produce unconsciousness at typical doses.",
    indications: [
      "ICU sedation of mechanically ventilated patients (short-term infusion)",
      "Procedural sedation requiring cooperative patient (e.g., awake fiberoptic intubation adjunct)",
      "Adjunct anxiolysis for regional anesthesia or minor procedures",
      "Alcohol/opioid withdrawal adjunct in selected protocols",
    ],
    adverseEffects: [
      "Bradycardia and hypotension — dose-dependent sympathetic suppression",
      "Dry mouth",
      "Rebound hypertension/tachycardia if stopped abruptly after prolonged infusion",
      "Sedation without guaranteed amnesia at light doses",
      "AV block risk in susceptible patients",
    ],
    boardsPearls: [
      "Dexmedetomidine = selective central α₂ agonist IV sedative (Precedex)",
      "Cooperative sedation — patient arousable; maintains spontaneous ventilation at typical doses",
      "Awake fiberoptic intubation — topical lidocaine + dexmedetomidine anxiolysis without paralysis",
      "vs propofol — dexmedetomidine less respiratory depression; propofol causes hypotension and apnea",
      "vs clonidine — both central α₂ agonists; dexmedetomidine is IV short-acting ICU/procedural sedative",
      "vs midazolam — benzodiazepine amnesia; dexmedetomidine less respiratory depression",
      "Bradycardia/hypotension — avoid or reduce in shock, heart block, or severe bradycardia",
      "Does not replace analgesia for painful surgery — provides sedation/anxiolysis",
    ],
    distinguishFrom: [
      "Clonidine — oral/transdermal central α₂ agonist; hypertension, ADHD, opioid withdrawal",
      "Guanfacine — selective central α₂A agonist; ADHD and tics",
      "Propofol — GABA_A hypnotic; rapid unconsciousness; significant hypotension and apnea",
      "Midazolam — benzodiazepine; amnesia and anxiolysis; respiratory depression",
      "Ketamine — NMDA dissociative anesthetic; preserves hemodynamics; different mechanism",
    ],
    pediatrics:
      "Dexmedetomidine used for procedural sedation and ICU sedation in children with weight-based dosing. Bradycardia and hypotension require monitoring. Useful when spontaneous ventilation must be preserved (e.g., selected airway procedures). Not a substitute for adequate analgesia in painful procedures.",
  },
  {
    id: "guanfacine",
    name: "Guanfacine",
    etymology:
      "guan- = guanidine-related naming element + -facine = pharmaceutical suffix — selective central α₂A-adrenergic agonist",
    aliases: [
      "guanfacine",
      "guanfacine hcl",
      "guanfacine hydrochloride",
      "tenex",
      "intuniv",
      "guanfacine er",
      "guanfacine extended release",
      "central alpha-2a agonist guanfacine",
    ],
    drugClass: "Central α₂A-adrenergic agonist (selective sympatholytic)",
    mechanism:
      "Selective α₂A-adrenergic agonism in prefrontal cortex and brainstem → ↓ sympathetic outflow and enhances prefrontal cortical regulation of attention and impulse control → ↓ blood pressure and improves ADHD symptoms with less sedation than clonidine.",
    indications: [
      "ADHD — extended-release formulation (Intuniv) when stimulants contraindicated or as adjunct",
      "Hypertension — immediate-release Tenex (less common now)",
      "Tourette syndrome and tic disorders",
    ],
    adverseEffects: [
      "Sedation, fatigue, dizziness",
      "Hypotension and bradycardia",
      "Dry mouth, constipation",
      "Rebound hypertension if stopped abruptly — must taper",
      "Less sedation than clonidine at equipotent doses (more selective α₂A)",
    ],
    boardsPearls: [
      "Guanfacine = central α₂A agonist — ADHD (non-stimulant) and hypertension",
      "vs clonidine — guanfacine longer half-life, more selective α₂A, less sedation",
      "vs methylphenidate — guanfacine is non-stimulant α₂ agonist; stimulants block DAT/NET",
      "vs atomoxetine — NET inhibitor; both non-stimulant ADHD options",
      "Abrupt stop → rebound hypertension (taper required)",
      "Intuniv ER — once-daily ADHD formulation",
      "Peds: FDA-approved non-stimulant ADHD option; monitor BP and heart rate",
    ],
  },
  {
    id: "calcium-channel-blockers",
    name: "Calcium Channel Blocker",
    etymology:
      "Latin calx = lime/calcium + channel = pore + blocker = antagonist",
    aliases: ["calcium channel blocker", "calcium-channel blocker", "ccb"],
    drugClass: "Drug class",
    mechanism:
      "Block L-type voltage-gated Ca²⁺ channels → reduced Ca²⁺ influx; effects depend on subclass (cardiac vs vascular selectivity).",
    indications: [
      "Hypertension",
      "Angina (stable and vasospastic)",
      "Rate control in AF/flutter (nondihydropyridines only)",
      "Supraventricular tachycardia (nondihydropyridines)",
    ],
    adverseEffects: [
      "Peripheral edema (especially dihydropyridines)",
      "Bradycardia and AV block (nondihydropyridines)",
      "Constipation (verapamil)",
      "Gingival hyperplasia",
      "Hypotension, reflex tachycardia (dihydropyridines)",
    ],
    boardsPearls: [
      "Two subclasses: dihydropyridines (vascular) vs nondihydropyridines (cardiac/AV nodal)",
      "Dihydropyridines: amlodipine, nifedipine — HTN/angina, not AV nodal rate control",
      "Nondihydropyridines: diltiazem, verapamil — rate control, AV nodal effects",
      "Avoid nondihydropyridine + β-blocker + digoxin combination (AV nodal depression)",
    ],
  },
  {
    id: "nondihydropyridine-calcium-channel-blockers",
    name: "Nondihydropyridine Calcium Channel Blocker",
    etymology:
      "non- = not + dihydropyridine = two-hydrogen pyridine ring + calcium channel blocker = Ca2+ pore antagonist",
    aliases: [
      "nondihydropyridine calcium channel blocker",
      "nondihydropyridine ccb",
      "nondihydropyridine",
      "non-dihydropyridine",
      "non dihydropyridine ccb",
      "non dihydropyridines",
    ],
    drugClass: "Drug subclass",
    mechanism:
      "Block L-type Ca²⁺ channels in cardiac SA/AV node and vascular smooth muscle → ↓ AV nodal conduction and contractility; moderate vasodilation.",
    indications: [
      "Rate control in atrial fibrillation/flutter",
      "Supraventricular tachycardia",
      "Hypertension and angina",
    ],
    adverseEffects: [
      "Bradycardia, AV block, heart failure exacerbation",
      "Constipation (verapamil > diltiazem)",
      "Peripheral edema, hypotension",
      "Gingival hyperplasia (verapamil)",
    ],
    boardsPearls: [
      "Examples: diltiazem, verapamil (Class IV antiarrhythmics)",
      "Cardiac/AV nodal effects dominate — used for AF rate control",
      "Contraindicated in WPW + AF (shortens accessory pathway refractory period)",
      "Additive AV nodal depression with β-blockers and digoxin",
    ],
  },
  {
    id: "dihydropyridine-calcium-channel-blockers",
    name: "Dihydropyridine Calcium Channel Blocker",
    etymology:
      "di- = two + hydro = hydrogen + pyridine = nitrogen ring + calcium channel blocker = Ca2+ pore antagonist",
    aliases: [
      "dihydropyridine calcium channel blocker",
      "dihydropyridine ccb",
      "dihydropyridine",
      "dhp ccb",
    ],
    drugClass: "Drug subclass",
    mechanism:
      "Block L-type Ca²⁺ channels predominantly in vascular smooth muscle → arteriolar vasodilation with minimal direct SA/AV nodal depression.",
    indications: [
      "Hypertension",
      "Chronic stable angina",
      "Vasospastic (Prinzmetal) angina",
      "Raynaud phenomenon",
    ],
    adverseEffects: [
      "Peripheral edema (arteriolar dilation → ↑ capillary hydrostatic pressure)",
      "Flushing, headache, dizziness",
      "Reflex tachycardia (more with short-acting nifedipine)",
      "Gingival hyperplasia (nifedipine)",
    ],
    boardsPearls: [
      "Examples: amlodipine, nifedipine, felodipine, nicardipine",
      "Vascular selectivity — not first-line for AF rate control",
      "Peripheral edema often not fixed by diuretics alone",
      "Safer to combine with β-blockers than nondihydropyridines (less AV nodal depression)",
    ],
  },
  {
    id: "metoprolol",
    name: "Metoprolol",
    etymology:
      "meto- = beta-blocker naming element + -olol = beta-blocker drug suffix",
    mnemonic: "A-BEAM light on the B1-bugle-blocked player",
    aliases: ["metoprolol", "lopressor"],
    drugClass: "Beta-1 selective blocker",
    mechanism:
      "Antagonizes β1 receptors → ↓ heart rate, contractility, and renin release; reduces myocardial O₂ demand.",
    indications: [
      "Hypertension",
      "Angina",
      "Heart failure (chronic, stabilized)",
      "Post-MI",
      "Rate control in atrial fibrillation",
    ],
    adverseEffects: [
      "Bradycardia, AV block, heart failure exacerbation (acute decompensated HF)",
      "Bronchospasm (less than nonselective β-blockers)",
      "Fatigue, depression, impotence",
      "Masks hypoglycemia symptoms",
    ],
    boardsPearls: [
      "Contraindicated in acute decompensated HF (↓ contractility worsens pump failure)",
      "Avoid abrupt withdrawal → rebound tachycardia / ischemia",
      "β1-selective but still use caution in asthma",
    ],
  },
  {
    id: "atenolol",
    name: "Atenolol",
    etymology:
      "aten- = cardioselective beta-blocker naming element + -olol = beta-blocker drug suffix",
    mnemonic: "A-BEAM light on the B1-bugle-blocked player",
    aliases: ["atenolol", "tenormin"],
    drugClass: "Beta-1 selective blocker",
    mechanism:
      "Antagonizes β1 receptors → ↓ heart rate, contractility, and renin release; hydrophilic β-blocker with minimal CNS penetration.",
    indications: [
      "Hypertension",
      "Angina",
      "Post-MI",
      "Rate control in atrial fibrillation",
    ],
    adverseEffects: [
      "Bradycardia, AV block, heart failure exacerbation (acute decompensated HF)",
      "Bronchospasm (less than nonselective β-blockers)",
      "Fatigue, cold extremities",
      "Masks hypoglycemia symptoms",
    ],
    boardsPearls: [
      "Hydrophilic β1-blocker — renally excreted; reduce dose in renal failure",
      "Less CNS side effects than lipophilic agents (propranolol, metoprolol)",
      "β1-selective but still use caution in asthma/COPD",
      "Avoid abrupt withdrawal → rebound tachycardia / ischemia",
    ],
  },
  {
    id: "amiodarone",
    name: "Amiodarone",
    etymology:
      "amio- = antiarrhythmic naming element + iod- = iodine + -arone = benzofuran antiarrhythmic suffix",
    mnemonic: "3 AMIGOS performing a show",
    aliases: ["amiodarone", "pacerone"],
    drugClass: "Class III antiarrhythmic (multichannel blocker)",
    antiarrhythmicClass: "III",
    mechanism:
      "Blocks K⁺, Na⁺, and Ca²⁺ channels and has noncompetitive β-blockade → prolongs action potential and refractory period.",
    indications: [
      "Ventricular arrhythmias",
      "Atrial fibrillation/flutter (rate and rhythm control)",
      "Refractory supraventricular tachycardias",
    ],
    adverseEffects: [
      "Pulmonary fibrosis / pneumonitis",
      "Hepatotoxicity, corneal microdeposits, photosensitivity",
      "Hypo- or hyperthyroidism",
      "QT prolongation, bradycardia, heart block",
      "Blue-gray skin discoloration (long-term)",
    ],
    boardsPearls: [
      "Many drug interactions via CYP inhibition; increases digoxin levels",
      "~37% iodine by weight → massive iodine load; monitor TSH at baseline and periodically",
      "Hypothyroidism (type 2) — Wolff-Chaikoff effect / destructive thyroiditis; more common in iodine-replete areas",
      "Hyperthyroidism (type 1) — Jod-Basedow in abnormal gland (nodular goiter, latent Graves); more common in iodine-deficient areas",
      "Amiodarone-induced thyrotoxicosis: type 1 → thionamides; type 2 → glucocorticoids",
      "Long-term toxicities: pulmonary fibrosis, hepatotoxicity, corneal deposits",
    ],
  },
  {
    id: "adenosine",
    name: "Adenosine",
    etymology:
      "adenine = purine base + ribose = sugar nucleoside + -ine = substance suffix",
    mnemonic: "Swing Dancing with nucleoside-shaped block at the disco club",
    aliases: ["adenosine", "adenocard"],
    drugClass: "Purine nucleoside / antiarrhythmic",
    mechanism:
      "Activates A1 receptors → ↑ K⁺ efflux → hyperpolarization and transient AV nodal block; very short half-life (seconds).",
    indications: [
      "Paroxysmal supraventricular tachycardia (AV nodal block)",
      "Diagnostic maneuver in wide-complex tachycardia (transient AV block)",
    ],
    adverseEffects: [
      "Transient flushing, chest discomfort, dyspnea",
      "Brief asystole or bradycardia (expected)",
      "Bronchospasm (use caution in asthma/COPD)",
    ],
    boardsPearls: [
      "Half-life ~10 seconds — terminated by RBC/endothelial uptake",
      "Ineffective orally or as slow infusion (degraded before reaching AV node)",
      "Methylxanthines (caffeine, theophylline) antagonize effect",
      "Pediatrics: same mechanism in SVT; blocked by methylxanthines",
    ],
  },
  {
    id: "diltiazem",
    name: "Diltiazem",
    etymology:
      "dil- = benzothiazepine naming element + thiazepine = sulfur-nitrogen ring",
    mnemonic:
      "DELICIOUS DARK chocolate ice cream (non-dairy → non-dihydropyridine); medium-sized nozzle for some vasodilation.",
    aliases: ["diltiazem", "cardizem"],
    drugClass:
      "Class IV antiarrhythmic / nondihydropyridine calcium channel blocker",
    antiarrhythmicClass: "IV",
    mechanism:
      "Blocks L-type Ca²⁺ channels in cardiac SA/AV node and vascular smooth muscle → ↓ AV nodal conduction and contractility; peripheral vasodilation.",
    indications: [
      "Rate control in atrial fibrillation/flutter",
      "Supraventricular tachycardia",
      "Hypertension and angina",
    ],
    adverseEffects: [
      "Bradycardia, AV block, heart failure exacerbation",
      "Peripheral edema, constipation",
      "Hypotension",
      "Gingival hyperplasia (less common than verapamil)",
    ],
    boardsPearls: [
      "Nondihydropyridine CCB — cardiac effects dominate (vs amlodipine/nifedipine)",
      "Avoid with β-blockers or digoxin → additive AV nodal depression",
      "Contraindicated in WPW with AF (shortens refractory period in accessory pathway → ↑ ventricular rate)",
      "Pediatrics: same AV nodal effects; used cautiously for SVT rate control",
    ],
  },
  {
    id: "verapamil",
    name: "Verapamil",
    etymology:
      "vera- = true + -pamil = phenylalkylamine calcium-channel blocker suffix",
    mnemonic: "VERY vanilla ice cream (non-dairy → non-dihydropyridine).",
    aliases: [
      "verapamil",
      "verapamil hydrochloride",
      "calan",
      "isoptin",
      "verelan",
    ],
    drugClass:
      "Class IV antiarrhythmic / nondihydropyridine calcium channel blocker",
    antiarrhythmicClass: "IV",
    mechanism:
      "Blocks L-type Ca²⁺ channels with greatest effect on cardiac SA/AV node → ↓ AV nodal conduction, ↓ contractility, and moderate vasodilation; inhibits P-glycoprotein → ↑ serum digoxin levels.",
    indications: [
      "Rate control in atrial fibrillation/flutter",
      "Supraventricular tachycardia (IV termination)",
      "Hypertension and angina",
      "Cluster headache prophylaxis",
      "Hypertrophic cardiomyopathy symptom relief (outflow obstruction)",
    ],
    adverseEffects: [
      "Bradycardia, AV block, heart failure exacerbation (strong negative inotropy)",
      "Constipation (most common nondihydropyridine side effect — verapamil > diltiazem)",
      "Gingival hyperplasia",
      "Hypotension, peripheral edema",
      "↑ Digoxin toxicity risk (P-glycoprotein inhibition)",
    ],
    boardsPearls: [
      "Class IV antiarrhythmic — blocks cardiac L-type Ca²⁺ channels at AV node",
      "Most cardiac-selective nondihydropyridine — constipation and AV block hallmark",
      "↑ Digoxin levels — avoid or monitor closely",
      "Contraindicated in WPW + AF — preferentially blocks AV node, accelerates conduction down accessory pathway",
      "Avoid combining with β-blockers or digoxin — additive AV nodal depression",
      "Cluster headache prophylaxis — check ECG for heart block before starting",
      "vs diltiazem — verapamil more negative inotropy and more constipation",
      "Peds: same AV nodal cautions; IV used for SVT in selected pediatric cases",
    ],
  },
  {
    id: "amlodipine",
    name: "Amlodipine",
    etymology:
      "amlo- = dihydropyridine naming element + -dipine = calcium-channel blocker suffix",
    mnemonic:
      "Beside the DIPPIN station in the Calci-Yum ice cream parlor (-dipine).",
    aliases: ["amlodipine", "norvasc"],
    drugClass: "Dihydropyridine calcium channel blocker",
    mechanism:
      "Blocks L-type Ca²⁺ channels in vascular smooth muscle → arteriolar vasodilation with minimal direct cardiac conduction effects (peripheral > cardiac selectivity).",
    indications: [
      "Hypertension",
      "Chronic stable angina",
      "Vasospastic (Prinzmetal) angina",
      "Coronary artery disease",
    ],
    adverseEffects: [
      "Peripheral edema (arteriolar dilation → capillary hydrostatic pressure)",
      "Flushing, headache, dizziness",
      "Reflex tachycardia (less than immediate-release nifedipine)",
      "Gingival hyperplasia (less common than nifedipine)",
    ],
    boardsPearls: [
      "Dihydropyridine CCB — vascular effects dominate (vs diltiazem/verapamil)",
      "Peripheral edema is common — not relieved by diuretics alone (arteriolar dilation mechanism)",
      "Does not significantly depress AV nodal conduction — safer with β-blockers than nondihydropyridines",
      "Long half-life → once-daily dosing",
    ],
  },
  {
    id: "nifedipine",
    name: "Nifedipine",
    etymology:
      "nife- = dihydropyridine naming element + -dipine = calcium-channel blocker suffix",
    mnemonic:
      "Pregnant lady with a large KNIFE beside the DIPPIN station in the Calci-Yum ice cream parlor (-dipine).",
    aliases: [
      "nifedipine",
      "procardia",
      "adalat",
      "nifedipine er",
      "nifedipine xl",
      "extended release nifedipine",
      "dihydropyridine ccb",
      "calcium channel blocker nifedipine",
    ],
    drugClass: "Dihydropyridine calcium channel blocker",
    mechanism:
      "Blocks L-type Ca²⁺ channels in vascular smooth muscle → potent arteriolar vasodilation; immediate-release formulation causes rapid hypotension and reflex tachycardia.",
    indications: [
      "Hypertension (extended-release preferred)",
      "Chronic stable angina",
      "Vasospastic (Prinzmetal) angina",
      "Raynaud phenomenon",
      "Tocolysis (acute preterm labor — specific formulations)",
    ],
    adverseEffects: [
      "Reflex tachycardia (especially immediate-release)",
      "Hypotension, flushing, headache",
      "Peripheral edema",
      "Gingival hyperplasia (classic association)",
    ],
    boardsPearls: [
      "Immediate-release nifedipine: avoid for HTN emergencies — unpredictable hypotension and reflex tachycardia",
      "Extended-release preferred for chronic HTN/angina",
      "Dihydropyridine CCB — not used for AF rate control (unlike diltiazem/verapamil)",
      "Gingival hyperplasia more common than with amlodipine",
    ],
  },
  {
    id: "nimodipine",
    name: "Nimodipine",
    etymology:
      "nimo- = nimodipine dihydropyridine naming element + -dipine = calcium-channel blocker suffix — lipophilic dihydropyridine CCB with high CNS penetration",
    mnemonic:
      'Sign saying "NEED MO DIPPIN" for berry brain ice cream beside the DIPPIN station in the Calci-Yum ice cream parlor (-dipine = dihydropyridine).',
    aliases: [
      "nimodipine",
      "nimotop",
      "nimodipine oral",
      "nimodipine capsule",
      "dihydropyridine ccb nimodipine",
      "calcium channel blocker nimodipine",
    ],
    drugClass: "Dihydropyridine calcium channel blocker (cerebroselective)",
    mechanism:
      "Blocks L-type voltage-gated Ca²⁺ channels — lipophilic dihydropyridine with preferential CNS penetration after oral administration; in subarachnoid hemorrhage, improves neurologic outcome likely via neuroprotection and attenuation of calcium-mediated injury rather than primarily reversing angiographic vasospasm.",
    indications: [
      "Subarachnoid hemorrhage — improve neurologic outcome and reduce ischemic deficits from delayed cerebral vasospasm (oral only)",
      "Not first-line for systemic hypertension (unlike other dihydropyridines)",
      "Not administered IV for SAH (IV nimodipine causes hypotension; use oral formulation)",
    ],
    adverseEffects: [
      "Hypotension — especially if given IV (avoid IV for SAH indication)",
      "Reflex tachycardia, flushing, headache",
      "Gastrointestinal upset",
      "Peripheral edema (less prominent than nifedipine at SAH doses)",
    ],
    boardsPearls: [
      "Nimodipine = oral CCB for aneurysmal SAH — ↓ poor neurologic outcome",
      "Give to all SAH patients after aneurysm securing (or while awaiting) — days 3–14 vasospasm window",
      "Oral nimodipine only for SAH — IV causes dangerous hypotension",
      "Improves outcome despite limited angiographic vasodilation — neuroprotective mechanism",
      "vs nifedipine — nimodipine is CNS-penetrant for SAH; nifedipine for HTN/angina",
      "vs nicardipine IV — IV antihypertensive; not SAH neuroprotection substitute",
      "Pair with euvolemia and induced hypertension if symptomatic vasospasm after aneurysm treated",
      "SAH thunderclap headache → CT → secure aneurysm + nimodipine",
    ],
    distinguishFrom: [
      "Nifedipine — systemic dihydropyridine for HTN/angina; not SAH-specific",
      "Amlodipine — long-acting systemic CCB; no SAH indication",
      "Nicardipine — IV dihydropyridine for hypertensive emergency",
      "Verapamil/diltiazem — nondihydropyridine; rate control, not SAH",
      "Cerebral vasospasm — pathologic process; nimodipine is treatment to reduce ischemic injury",
      "Triple-H therapy — hemodynamic augmentation for symptomatic vasospasm; adjunct to nimodipine",
    ],
    pediatrics:
      "Pediatric aneurysmal SAH is rare; nimodipine used weight-based in specialized centers following same neuroprotective rationale. Oral administration only — avoid IV formulation.",
  },
  {
    id: "procainamide",
    name: "Procainamide",
    etymology: "procaine = anesthetic parent + amide = carbonyl-nitrogen group",
    mnemonic: "1st floor PROM KING reading newspaper",
    aliases: ["procainamide", "pronestyl"],
    drugClass: "Class Ia antiarrhythmic",
    antiarrhythmicClass: "Ia",
    mechanism:
      "Blocks fast Na⁺ channels → moderate Na⁺ channel blockade, ↑ action potential duration and effective refractory period; active metabolite N-acetylprocainamide (NAPA) prolongs repolarization.",
    indications: [
      "Ventricular arrhythmias",
      "Supraventricular arrhythmias (atrial fibrillation/flutter, WPW)",
    ],
    adverseEffects: [
      "Drug-induced lupus (positive ANA, anti-histone antibodies)",
      "Hypotension (especially with IV loading)",
      "QT prolongation / torsades de pointes",
      "Agranulocytosis (rare)",
      "Negative inotropy",
    ],
    boardsPearls: [
      "Class Ia: moderate Na⁺ channel block + ↑ APD (quinidine-like)",
      "Classic drug-induced lupus — slow acetylators at higher risk; reversible on discontinuation",
      "NAPA metabolite has Class III–like repolarization effects",
      "Pediatrics: rarely used; lupus risk and hemodynamic effects limit routine use",
    ],
  },
  {
    id: "quinidine",
    name: "Quinidine",
    etymology: "quinine = cinchona alkaloid + -idine = alkaloid-related suffix",
    mnemonic: "1st floor, dining prom QUEEN",
    aliases: ["quinidine", "quinidex", "quinora"],
    drugClass: "Class Ia antiarrhythmic",
    antiarrhythmicClass: "Ia",
    mechanism:
      "Blocks fast Na⁺ channels and K⁺ channels → moderate Na⁺ blockade with ↑ action potential duration and effective refractory period; also α-adrenergic blockade.",
    indications: [
      "Atrial fibrillation/flutter (rhythm control)",
      "Ventricular arrhythmias",
      "Malaria (historical)",
    ],
    adverseEffects: [
      "Cinchonism (tinnitus, headache, nausea, blurred vision)",
      "QT prolongation / torsades de pointes",
      "Diarrhea (common — limits long-term use)",
      "Thrombocytopenia, hemolytic anemia",
      "Drug-induced lupus (less common than procainamide)",
    ],
    boardsPearls: [
      "Class Ia: moderate Na⁺ channel block + ↑ APD",
      "Increases digoxin levels — displaces digoxin from tissue binding and ↓ renal clearance",
      "Contraindicated in myasthenia gravis — worsens neuromuscular blockade",
      "Pediatrics: rarely first-line; cinchonism and GI intolerance limit use",
    ],
  },
  {
    id: "disopyramide",
    name: "Disopyramide",
    etymology:
      "diso- = class Ia antiarrhythmic naming element + pyramide = pyridine-amide structure",
    mnemonic: '1st floor prom king reading newspaper saying "DISAPPEARS" on it',
    aliases: ["disopyramide", "norpace"],
    drugClass: "Class Ia antiarrhythmic",
    antiarrhythmicClass: "Ia",
    mechanism:
      "Blocks fast Na⁺ channels and has antimuscarinic activity → ↑ action potential duration and effective refractory period; negative inotropy.",
    indications: [
      "Ventricular arrhythmias",
      "Supraventricular arrhythmias (selected cases)",
    ],
    adverseEffects: [
      "Anticholinergic effects (dry mouth, urinary retention, constipation)",
      "Negative inotropy → heart failure exacerbation",
      "QT prolongation / torsades de pointes",
      "Hypoglycemia (especially in diabetics)",
    ],
    boardsPearls: [
      "Class Ia: moderate Na⁺ channel block + ↑ APD (quinidine-like)",
      "Strong anticholinergic and negative inotropic effects — avoid in HFrEF",
      "Use with caution in structural heart disease",
      "Pediatrics: rarely first-line; anticholinergic and inotropic effects limit use",
    ],
  },
  {
    id: "flecainide",
    name: "Flecainide",
    etymology:
      "flec- = class Ic antiarrhythmic naming element + -ainide = amide antiarrhythmic suffix",
    mnemonic: "3rd floor guy eating FLAKES in his bed",
    aliases: ["flecainide", "tambocor"],
    drugClass: "Class Ic antiarrhythmic",
    antiarrhythmicClass: "Ic",
    mechanism:
      "Strong block of fast Na⁺ channels → markedly slows conduction (↓ Vmax) with minimal effect on action potential duration.",
    indications: [
      "Supraventricular arrhythmias (including atrial fibrillation/flutter in structurally normal hearts)",
      "Life-threatening ventricular arrhythmias (selected patients without structural heart disease)",
    ],
    adverseEffects: [
      "Proarrhythmia (new or worsened ventricular arrhythmias)",
      "Bradycardia, heart block",
      "Dizziness, visual disturbances",
      "Negative inotropy",
    ],
    boardsPearls: [
      'Class Ic: strong Na⁺ block, minimal APD change — "can organize" AF into slow atrial flutter with 1:1 conduction',
      "Contraindicated in structural heart disease (post-MI, CAD, HFrEF) — CAST trial ↑ mortality",
      "Useful for rhythm control in lone AF with normal heart",
      "Pediatrics: reserved for refractory SVT in structurally normal hearts under specialist care",
    ],
  },
  {
    id: "propafenone",
    name: "Propafenone",
    etymology:
      "propa- = propyl-containing naming element + phenone = phenyl-ketone structure",
    mnemonic: "3rd floor PURPLE PHONE in window",
    aliases: ["propafenone", "rythmol"],
    drugClass: "Class Ic antiarrhythmic",
    antiarrhythmicClass: "Ic",
    mechanism:
      "Strong block of fast Na⁺ channels → markedly slows conduction (↓ Vmax) with minimal effect on action potential duration; weak β-adrenergic blockade.",
    indications: [
      "Supraventricular arrhythmias (including atrial fibrillation/flutter in structurally normal hearts)",
      "Ventricular arrhythmias (selected patients without structural heart disease)",
    ],
    adverseEffects: [
      "Proarrhythmia (new or worsened ventricular arrhythmias)",
      "Bradycardia, heart block",
      "Metallic taste, dizziness, nausea",
      "Negative inotropy",
      "Bronchospasm (weak β-blockade)",
    ],
    boardsPearls: [
      "Class Ic: strong Na⁺ block, minimal APD change — like flecainide",
      "Contraindicated in structural heart disease (CAD, post-MI, HFrEF) — proarrhythmia risk",
      "Intrinsic β-blocking activity — additive bradycardia with other nodal depressants",
      "Pediatrics: reserved for refractory SVT in structurally normal hearts under specialist care",
    ],
  },
  {
    id: "lidocaine",
    name: "Lidocaine",
    etymology:
      "lido- = acetanilide anesthetic naming element + -caine = local anesthetic suffix",
    mnemonic: "2nd floor girl with you LIED posted on her window",
    aliases: ["lidocaine", "xylocaine"],
    drugClass: "Class Ib antiarrhythmic / local anesthetic",
    antiarrhythmicClass: "Ib",
    mechanism:
      "Blocks fast Na⁺ channels preferentially in depolarized or ischemic tissue → shortens action potential duration; minimal effect on normal tissue.",
    indications: [
      "Ventricular arrhythmias (especially post-MI)",
      "Local/regional anesthesia",
    ],
    adverseEffects: [
      "CNS toxicity (perioral numbness, seizures, confusion)",
      "Cardiovascular depression at high doses",
      "Drowsiness, tinnitus",
    ],
    boardsPearls: [
      "Class Ib: preferentially binds inactivated Na⁺ channels in ischemic myocardium",
      "IV antiarrhythmic use largely replaced by amiodarone, but classic post-MI VT/VF drug",
      "CNS toxicity before cardiovascular collapse — perioral numbness is early warning",
      "Pediatrics: same ischemia-selective binding; toxicity risk ↑ with liver dysfunction",
    ],
  },
  {
    id: "mexiletine",
    name: "Mexiletine",
    etymology:
      "mexil- = lidocaine-like antiarrhythmic naming element + -etine = amine drug suffix",
    mnemonic: "MEXIcan flag on 2nd floor window",
    aliases: ["mexiletine", "mexitil"],
    drugClass: "Class Ib antiarrhythmic",
    antiarrhythmicClass: "Ib",
    mechanism:
      "Blocks fast Na⁺ channels preferentially in depolarized or ischemic tissue → shortens action potential duration; oral analog of lidocaine.",
    indications: [
      "Ventricular arrhythmias (chronic oral therapy)",
      "Neuropathic pain (off-label)",
    ],
    adverseEffects: [
      "GI upset (nausea, vomiting)",
      "CNS effects (tremor, ataxia, dizziness, confusion)",
      "Bradycardia, heart block (less common)",
      "Hepatotoxicity (rare)",
    ],
    boardsPearls: [
      "Class Ib: preferentially binds inactivated Na⁺ channels — lidocaine-like but oral",
      "Useful for chronic oral suppression of ventricular arrhythmias when IV lidocaine is not practical",
      "CNS toxicity before cardiovascular collapse — dose-reduce in liver disease",
      "Pediatrics: rarely used; CNS and GI side effects limit routine use",
    ],
  },
  {
    id: "propranolol",
    name: "Propranolol",
    etymology: "pro- = forward/before + -olol = beta-blocker drug suffix",
    aliases: ["propranolol", "inderal"],
    drugClass: "Nonselective β-blocker (Class II antiarrhythmic)",
    antiarrhythmicClass: "II",
    mechanism:
      "Antagonizes β1 and β2 receptors → ↓ heart rate, contractility, and AV nodal conduction; ↓ renin release.",
    indications: [
      "Hypertension, angina, migraine prophylaxis",
      "Rate control in atrial fibrillation",
      "Thyrotoxicosis / thyroid storm",
      "Infantile hemangioma",
      "Essential tremor, performance anxiety",
    ],
    adverseEffects: [
      "Bronchospasm (β2 blockade)",
      "Bradycardia, AV block, heart failure exacerbation",
      "Masks hypoglycemia symptoms",
      "Fatigue, vivid dreams, impotence",
    ],
    boardsPearls: [
      "Nonselective β-blocker — avoid in asthma/COPD (unlike metoprolol/atenolol)",
      "Class II antiarrhythmic: ↓ cAMP → ↓ Ca²⁺ influx in nodal tissue",
      "Treats thyrotoxic symptoms (↓ peripheral T4→T3 conversion)",
      "Pediatrics: first-line for infantile hemangioma; bronchospasm risk limits use in reactive airway disease",
    ],
  },
  {
    id: "labetalol",
    name: "Labetalol",
    etymology:
      "lab- = acetyl group naming element + -etalol = combined α/β-blocker suffix",
    mnemonic:
      "pregnant piano player playing all Bs, 1 extinguished candle on her piano",
    aliases: ["labetalol", "labetalol hydrochloride", "normodyne", "trandate"],
    drugClass: "α₁- and nonselective β-blocker",
    mechanism:
      "Competitive antagonism of α₁ receptors (vasodilation) and β₁/β₂ receptors (↓ heart rate and contractility) — ratio ~1:7 α:β blockade at lower doses with more α effect at higher doses; IV formulation provides rapid balanced afterload and heart rate reduction.",
    indications: [
      "Hypertensive emergency (especially pregnancy — preferred IV agent)",
      "Chronic hypertension (oral)",
      "Rate control with concurrent afterload reduction in selected acute settings",
    ],
    adverseEffects: [
      "Orthostatic hypotension, dizziness",
      "Bradycardia, heart block, heart failure exacerbation",
      "Bronchospasm (β₂ blockade — less than propranolol at low doses but still caution in asthma)",
      "Hepatotoxicity (rare — oral use)",
      "Fatigue, scalp tingling (IV)",
      "Masks hypoglycemia symptoms",
    ],
    boardsPearls: [
      "α + β blocker — ↓ BP via vasodilation and ↓ cardiac output",
      "First-line IV antihypertensive in pregnancy (preeclampsia/eclampsia)",
      "vs pure β-blockers in cocaine toxicity — labetalol has α-blockade; still prefer benzodiazepines/nitrates/phentolamine on boards for cocaine",
      "vs hydralazine in pregnancy — labetalol more predictable hemodynamics; hydralazine also used",
      "IV onset minutes; oral for chronic HTN",
      "Avoid in acute decompensated HF, severe bradycardia, asthma (relative)",
      "Peds: used in pediatric hypertensive emergencies under specialist guidance; pregnancy pearl most high-yield",
    ],
  },
  {
    id: "esmolol",
    name: "Esmolol",
    etymology:
      "es- = ester-containing beta-blocker naming element + -molol = ultra-short-acting β-blocker suffix",
    mnemonic: "A-BEAM light on the B1-bugle-blocked player",
    aliases: [
      "esmolol",
      "esmolol hydrochloride",
      "brevibloc",
      "ultra-short acting beta blocker",
      "ultra short acting beta blocker",
      "ultra-short-acting beta blocker",
    ],
    drugClass: "Ultra-short-acting IV β₁-selective blocker",
    mechanism:
      "Competitive β₁-receptor antagonism → ↓ heart rate, contractility, and AV nodal conduction; rapid hydrolysis by red blood cell esterases gives very short half-life (~9 minutes), allowing tight IV titration.",
    indications: [
      "Perioperative or postoperative tachycardia and hypertension",
      "Supraventricular tachycardia — acute rate control",
      "Atrial fibrillation/flutter with rapid ventricular response (acute setting)",
      "Aortic dissection — IV rate and afterload control (with other agents)",
      "Thyroid storm — adjunct rate control",
      "Intraoperative sympathetic surge / reflex tachycardia",
    ],
    adverseEffects: [
      "Bradycardia, AV block, hypotension",
      "Heart failure exacerbation in reduced EF",
      "Bronchospasm (β₁-selective but caution in asthma/COPD)",
      "Fatigue, dizziness",
      "Masks hypoglycemia symptoms",
    ],
    boardsPearls: [
      "Ultra-short IV β₁-blocker — t₁/₂ ~9 min; metabolized by plasma esterases",
      "Titratable infusion — effect wears off quickly after stopping (vs metoprolol/labetalol)",
      "Perioperative HTN/tachycardia and acute SVT rate control — classic use",
      "Aortic dissection boards: IV β-blocker (esmolol or labetalol) before vasodilator to prevent reflex tachycardia",
      "β₁-selective but still avoid in decompensated HF and severe reactive airway disease",
      "vs labetalol — esmolol is β₁-selective and ultra-short; labetalol adds α-blockade and longer action",
      "vs adenosine — adenosine terminates reentrant SVT; esmolol slows AV conduction for rate control",
    ],
  },
  {
    id: "topiramate",
    name: "Topiramate",
    etymology:
      "topo- = structural/topological naming element + -iramate = sulfamate anticonvulsant suffix",
    aliases: ["topiramate", "topamax"],
    drugClass: "Anticonvulsant / migraine prophylactic",
    mechanism:
      "Blocks voltage-gated Na⁺ channels, augments GABA-A activity, and antagonizes AMPA/kainate glutamate receptors → ↓ neuronal excitability and trigeminovascular activation.",
    indications: [
      "Migraine prophylaxis",
      "Epilepsy (focal and generalized seizures)",
      "Adjunct weight loss (selected patients)",
    ],
    adverseEffects: [
      "Cognitive slowing, word-finding difficulty, sedation",
      "Paresthesias (tingling in fingers/toes)",
      "Weight loss, anorexia",
      "Nephrolithiasis (kidney stones)",
      "Metabolic acidosis (carbonic anhydrase inhibition)",
      "Acute angle-closure glaucoma",
      "Teratogenic — cleft lip/palate risk",
    ],
    boardsPearls: [
      "Migraine prophylaxis with propranolol, amitriptyline, valproate — topiramate is classic boards choice",
      "Weight loss (vs valproate weight gain)",
      'Paresthesias and cognitive side effects are common — "dope-a-max" mnemonic',
      "Teratogenic — avoid in pregnancy; use contraception",
      "Carbonic anhydrase effect → metabolic acidosis and kidney stones",
      "vs sumatriptan — topiramate is daily prophylaxis, not acute abortive therapy",
    ],
  },
  {
    id: "alteplase",
    name: "Alteplase",
    etymology: "altered tissue plasminogen activator + -ase = enzyme suffix",
    aliases: ["alteplase", "tpa", "t-pa", "activase"],
    drugClass: "Thrombolytic (tissue plasminogen activator)",
    mechanism:
      "Converts plasminogen to plasmin → fibrinolysis and clot dissolution.",
    indications: [
      "Acute ischemic stroke",
      "STEMI (fibrinolysis)",
      "Massive pulmonary embolism with hemodynamic instability",
    ],
    adverseEffects: [
      "Intracranial hemorrhage",
      "Systemic bleeding",
      "Reperfusion arrhythmias",
    ],
    boardsPearls: [
      "Contraindications: recent stroke/surgery, active bleeding, uncontrolled HTN",
      "Converts plasminogen → plasmin; major risk is intracranial hemorrhage",
      "Tenecteplase: modified tPA with longer half-life (fibrin-specific)",
    ],
  },
  {
    id: "streptokinase",
    name: "Streptokinase",
    etymology:
      "Strepto- = Streptococcus bacterial genus + -kinase = enzyme that activates kinases — bacterial protein that activates plasminogen",
    aliases: ["streptokinase", "sk", "streptase"],
    drugClass: "Thrombolytic (indirect plasminogen activator)",
    mechanism:
      "Bacterial protein that binds plasminogen nonenzymatically → conformational change exposes active site → plasminogen converted to plasmin → fibrinolysis and clot dissolution; not fibrin-specific (systemic plasmin generation).",
    indications: [
      "STEMI — fibrinolysis when primary PCI unavailable within time window",
      "Massive pulmonary embolism with hemodynamic instability (selected settings)",
      "Deep vein thrombosis / arterial thrombosis (historical; largely replaced by direct tPAs)",
    ],
    adverseEffects: [
      "Intracranial hemorrhage",
      "Systemic bleeding (surgical sites, GI)",
      "Allergic reactions — antigenic bacterial protein; fever, hypotension, anaphylaxis",
      "Reperfusion arrhythmias after coronary recanalization",
      "Cannot reuse after prior streptokinase exposure — antibody formation",
    ],
    boardsPearls: [
      "Indirect plasminogen activator — forms complex with plasminogen to generate plasmin",
      "Antigenic — prior streptokinase exposure → antibodies; do not readminister",
      "vs alteplase/tPA — streptokinase is non-fibrin-specific, more systemic fibrinolysis",
      "STEMI fibrinolysis when PCI unavailable — door-to-needle time matters",
      "Major contraindication: active bleeding, recent stroke, intracranial pathology",
      "Produced by streptococci — same organism class that makes streptokinase as virulence factor for spread",
    ],
  },
  {
    id: "fibrinolytic",
    name: "Fibrinolytic",
    etymology:
      "Latin fibra = fiber + Greek lysis = loosening + -ic = relating to — drug class that promotes enzymatic breakdown of fibrin clots",
    aliases: [
      "fibrinolytic",
      "fibrinolytic agent",
      "fibrinolytic drug",
      "thrombolytic",
      "thrombolytic agent",
      "thrombolytic drug",
      "clot buster",
    ],
    drugClass: "Thrombolytic / fibrinolytic drug class",
    mechanism:
      "Activate plasminogen → plasmin → cleavage of fibrin and fibrinogen → clot dissolution; direct tPAs (alteplase, tenecteplase) preferentially act on fibrin-bound plasminogen; streptokinase forms indirect activator complex.",
    indications: [
      "STEMI — when primary PCI unavailable within reperfusion window",
      "Acute ischemic stroke — IV alteplase within 4.5 hours (selected patients)",
      "Massive pulmonary embolism with hemodynamic instability",
      "Loculated parapneumonic effusion/empyema — intrapleural tPA (often with DNase)",
    ],
    adverseEffects: [
      "Intracranial hemorrhage — most feared complication",
      "Systemic bleeding (GI, surgical sites, retroperitoneal)",
      "Reperfusion arrhythmias after coronary recanalization",
      "Allergic reactions (streptokinase — antigenic bacterial protein)",
    ],
    boardsPearls: [
      "Fibrinolytic = thrombolytic — amplifies plasmin generation to dissolve clots",
      "Agents: alteplase (tPA), tenecteplase, streptokinase, reteplase",
      "STEMI: PCI preferred; fibrinolysis if PCI unavailable",
      "Contraindications: hemorrhagic stroke, active bleeding, recent major surgery/trauma",
      "vs anticoagulation — anticoagulants prevent new clot; fibrinolytics actively lyse existing thrombus",
      "vs antifibrinolytic (tranexamic acid) — opposite effect; stabilizes fibrin clot",
      "Streptokinase antigenic — do not readminister after prior exposure",
    ],
  },
  {
    id: "anticholinergics",
    name: "Anticholinergic",
    etymology:
      "Greek anti- = against + chole = bile (historical) + ergon = work + -ic = relating to",
    aliases: [
      "anticholinergic",
      "anticholinergic agent",
      "anticholinergic drug",
      "antimuscarinic",
      "antimuscarinic agent",
    ],
    drugClass: "Drug class",
    mechanism:
      "Competitive antagonists at muscarinic acetylcholine receptors (M1–M5) → block parasympathetic effects on smooth muscle, glands, heart, and CNS.",
    indications: [
      "Motion sickness and vertigo (scopolamine)",
      "Overactive bladder (oxybutynin, tolterodine)",
      "COPD bronchospasm (ipratropium, tiotropium — inhaled, less systemic)",
      "Organophosphate poisoning adjunct (atropine)",
      "Cycloplegia and mydriasis (ophthalmic atropine)",
      "Symptomatic bradycardia (atropine)",
    ],
    adverseEffects: [
      "Dry mouth, dry skin, urinary retention, constipation",
      "Tachycardia, blurred vision, mydriasis",
      "Confusion, delirium, hyperthermia (especially elderly — anticholinergic toxidrome)",
      "Acute angle-closure glaucoma risk",
      "Cognitive impairment and falls in older adults (Beers criteria)",
    ],
    boardsPearls: [
      "Toxidrome mnemonic: hot as a hare, dry as a bone, mad as a hatter, blind as a bat",
      "Examples: atropine, scopolamine, diphenhydramine, TCAs, oxybutynin, benztropine, trihexyphenidyl",
      "Physostigmine antidote for pure anticholinergic CNS toxicity — contraindicated in TCA overdose",
      "Avoid in elderly, BPH, glaucoma, ileus — worsens urinary retention and constipation",
      "TCA overdose: anticholinergic effects plus QRS widening — use sodium bicarbonate, not physostigmine",
      "Inhaled anticholinergics (ipratropium) have fewer systemic anticholinergic effects than oral agents",
    ],
    distinguishFrom: [
      "Cholinergic agonists (pilocarpine) — opposite effects: salivation, lacrimation, urination, defecation",
      "Antihistamines without antimuscarinic activity (loratadine) — less anticholinergic burden",
      "Sympathomimetics — tachycardia but may cause diaphoresis, not dry skin",
      "Neuroleptic malignant syndrome — rigidity and hyperthermia with dopamine blockade, not pure anticholinergic dry toxidrome",
    ],
  },
  {
    id: "oxybutynin",
    name: "Oxybutynin",
    etymology:
      "oxy- = hydroxy group + but- = four-carbon chain + -yn = triple bond (chemical scaffold) + -in = drug suffix — tertiary amine antimuscarinic with direct smooth muscle relaxant properties",
    aliases: ["oxybutynin", "ditropan", "oxybutynin chloride"],
    drugClass: "Antimuscarinic (M3-preferring)",
    mechanism:
      "Competitive antagonist at muscarinic receptors (especially M3 on detrusor smooth muscle) → ↓ parasympathetic-mediated bladder contractions → ↑ functional bladder capacity; also has direct smooth muscle relaxant activity independent of muscarinic blockade.",
    indications: [
      "Overactive bladder — urgency, frequency, urge incontinence",
      "Neurogenic bladder (spina bifida, spinal cord injury — adjunct under specialist care)",
      "Pediatric enuresis/nocturnal enuresis in selected cases",
    ],
    adverseEffects: [
      "Dry mouth (most common)",
      "Constipation, urinary retention",
      "Blurred vision, dry eyes, tachycardia",
      "Confusion, delirium, cognitive impairment — especially elderly (Beers criteria)",
      "Acute angle-closure glaucoma risk",
      "Avoid in significant BPH with retention risk",
    ],
    boardsPearls: [
      "Oxybutynin — antimuscarinic for overactive bladder (urge incontinence, frequency, urgency)",
      "Anticholinergic burden: dry mouth, constipation, urinary retention, confusion in elderly",
      "vs Tolterodine — both antimuscarinics; tolterodine somewhat more bladder-selective",
      "vs Mirabegron — β3-agonist relaxes detrusor without anticholinergic side effects",
      "vs Inhaled ipratropium — systemic anticholinergic effects much greater with oral oxybutynin",
      "Contraindicated in angle-closure glaucoma and caution in BPH",
      "Peds: commonly used for neurogenic bladder in children; monitor retention and constipation",
    ],
  },
  {
    id: "tolterodine",
    name: "Tolterodine",
    etymology:
      "tol- (proprietary stem) + terodine = antimuscarinic suffix pattern — competitive M3-predominant muscarinic antagonist for overactive bladder",
    aliases: ["tolterodine", "detrol", "detrol la", "tolterodine tartrate"],
    drugClass: "Antimuscarinic (overactive bladder agent)",
    mechanism:
      "Competitive antagonist at muscarinic acetylcholine receptors (M3 predominant on detrusor smooth muscle) → inhibits parasympathetic-mediated detrusor contraction → ↑ bladder capacity and ↓ urge frequency — reduces overactive bladder symptoms.",
    indications: [
      "Overactive bladder — urge incontinence, urinary frequency, urgency",
      "Neurogenic bladder symptoms (adjunct; not first-line for all etiologies)",
    ],
    adverseEffects: [
      "Dry mouth (most common)",
      "Constipation, urinary retention",
      "Blurred vision, dry eyes",
      "Drowsiness, confusion — especially in elderly (anticholinergic burden)",
      "Tachycardia",
      "Avoid in narrow-angle glaucoma, BPH with retention risk, gastric ileus",
    ],
    boardsPearls: [
      "Tolterodine — antimuscarinic for overactive bladder (urge incontinence, frequency)",
      "Same class as oxybutynin — M3-mediated detrusor relaxation",
      "Anticholinergic side effects: dry mouth, constipation, urinary retention, confusion in elderly",
      "Contraindicated in angle-closure glaucoma and significant BPH/retention",
      "vs Oxybutynin — both antimuscarinics; tolterodine somewhat more bladder-selective",
      "vs Mirabegron — β3-agonist relaxes detrusor without anticholinergic effects",
      "Beers criteria — avoid anticholinergics in elderly when possible (falls, delirium)",
    ],
    pediatrics:
      "Overactive bladder antimuscarinics are used in select pediatric neurogenic bladder conditions under specialist care; oxybutynin more commonly studied in children than tolterodine. Monitor for urinary retention and constipation.",
  },
  {
    id: "mirabegron",
    name: "Mirabegron",
    etymology:
      "mira- (proprietary stem) + -begron (β3-adrenergic agonist naming suffix) — selective β3-adrenergic receptor agonist that relaxes detrusor smooth muscle for overactive bladder",
    mnemonic:
      "(personal) MIRA from Latin Groove BEGging at the camp helping people relax their bladders (B3)",
    aliases: [
      "mirabegron",
      "myrbetriq",
      "mirabegron hydrochloride",
      "beta-3 agonist mirabegron",
      "β3 agonist mirabegron",
    ],
    drugClass: "β3-adrenergic agonist (overactive bladder agent)",
    mechanism:
      "Selective agonist at β3-adrenergic receptors on detrusor smooth muscle → activates adenylyl cyclase → ↑ cAMP → detrusor relaxation during bladder storage phase → ↑ functional capacity and ↓ urgency/frequency without muscarinic blockade.",
    indications: [
      "Overactive bladder — urinary urgency, frequency, and urge incontinence",
      "Alternative to antimuscarinics when anticholinergic effects are undesirable (elderly, cognitive impairment)",
    ],
    adverseEffects: [
      "Hypertension (most distinctive vs antimuscarinics)",
      "Urinary retention (less common than antimuscarinics but possible)",
      "Nasopharyngitis, UTI",
      "Headache, constipation (milder anticholinergic burden than oxybutynin)",
      "Avoid uncontrolled severe hypertension",
    ],
    boardsPearls: [
      "Mirabegron = β3-agonist for overactive bladder — relaxes detrusor without anticholinergic effects",
      "vs oxybutynin/tolterodine — antimuscarinics cause dry mouth, confusion, retention; mirabegron avoids anticholinergic toxidrome",
      "Preferred in elderly with cognitive impairment — Beers criteria warn against antimuscarinics",
      "Hypertension is key adverse effect — monitor BP",
      "Mechanism: β3 receptor → ↑ cAMP → detrusor relaxation (storage phase)",
      "Does not block M3 muscarinic receptors — different pathway than tolterodine",
    ],
    distinguishFrom: [
      "Oxybutynin — antimuscarinic M3 antagonist; anticholinergic side effects",
      "Tolterodine — antimuscarinic; same class as oxybutynin",
      "Anticholinergic drug class — muscarinic blockade; mirabegron is β3-agonist",
      "Inhaled tiotropium — antimuscarinic for COPD; not bladder indication",
      "α1-blockers (tamsulosin) — prostate/urethral smooth muscle; BPH, not detrusor overactivity",
    ],
    pediatrics:
      "Mirabegron primarily studied in adults; pediatric overactive bladder more often treated with oxybutynin under specialist care. β3-agonist mechanism is boards-relevant for elderly patients who cannot tolerate anticholinergics.",
  },
  {
    id: "cholinesterase-inhibitors",
    name: "Cholinesterase Inhibitor",
    etymology:
      "Greek chole = bile (historical) + ester = organic compound + -ase = enzyme + inhibitor = blocker — agents that block acetylcholinesterase (AChE)",
    aliases: [
      "cholinesterase inhibitor",
      "cholinesterase inhibitor class",
      "cholinesterase inhibitor drug class",
      "cholinerase inhibitor",
      "acetylcholinesterase inhibitor",
      "ache inhibitor",
      "acetylcholinesterase inhibitor class",
      "anti-cholinesterase",
      "anticholinesterase",
    ],
    drugClass: "Drug class",
    mechanism:
      "Inhibit acetylcholinesterase at synaptic cleft → ↓ ACh hydrolysis → ↑ acetylcholine at muscarinic and nicotinic receptors; reversible inhibitors (carbamates, tertiary/quaternary amines) bind transiently; irreversible organophosphates phosphorylate AChE and can age into a form resistant to pralidoxime reactivation.",
    indications: [
      "Alzheimer disease and Lewy body dementia (donepezil, rivastigmine, galantamine)",
      "Myasthenia gravis (pyridostigmine, neostigmine)",
      "Anticholinergic toxicity with CNS delirium (physostigmine — reversible, crosses BBB)",
      "Reversal of nondepolarizing neuromuscular blockade (neostigmine + antimuscarinic adjunct)",
      "Organophosphate poisoning — pralidoxime reactivates inhibited AChE (not a classic inhibitor itself but antidote to irreversible inhibition)",
    ],
    adverseEffects: [
      "Cholinergic toxidrome — SLUDGE, miosis, bronchorrhea, bradycardia",
      "Cholinergic crisis with excessive dosing (especially pyridostigmine in myasthenia gravis)",
      "Nausea, vomiting, diarrhea, salivation",
      "Bronchospasm and respiratory failure from secretions and NMJ effects",
      "Seizures (physostigmine overdose or organophosphate poisoning)",
      "Bradycardia and hypotension",
    ],
    boardsPearls: [
      "Examples — reversible: donepezil, rivastigmine, galantamine, pyridostigmine, neostigmine, physostigmine; irreversible: organophosphates (parathion, sarin)",
      "Therapeutic in Alzheimer — ↑ cortical ACh; minimal peripheral SLUDGE at standard doses",
      "Myasthenia gravis — pyridostigmine improves weakness; overdose → cholinergic crisis (SLUDGE + miosis) vs myasthenic crisis (weakness without cholinergic excess)",
      "Physostigmine antidote for pure anticholinergic CNS delirium — contraindicated in TCA overdose (QRS widening)",
      "Organophosphate poisoning → atropine + pralidoxime; pralidoxime must be given before AChE ages",
      "Neostigmine reverses nondepolarizing block — give with glycopyrrolate/atropine to block muscarinic side effects",
      "Succinylcholine metabolism requires pseudocholinesterase (butyrylcholinesterase) — deficiency prolongs paralysis",
    ],
    distinguishFrom: [
      "Anticholinergics — block muscarinic receptors; opposite toxidrome (dry skin, mydriasis)",
      "Direct muscarinic agonists (pilocarpine, bethanechol) — receptor agonism without requiring AChE inhibition",
      "Indirect sympathomimetics (amphetamines, cocaine) — ↑ catecholamines, not ACh",
      "Acetylcholine receptor antibodies (myasthenia gravis) — postsynaptic blockade; AChE inhibitors treat but do not cause the autoimmune disease",
      "Pralidoxime — reactivates phosphorylated AChE; not a cholinesterase inhibitor itself",
    ],
  },
  {
    id: "neostigmine",
    name: "Neostigmine",
    etymology:
      "neo- = new + Greek stigma = mark/puncture + -ine = alkaloid suffix — synthetic quaternary carbamate acetylcholinesterase inhibitor",
    mnemonic:
      "neon sign store over graffiti word STIGMA beside myasthenia gravis graffiti",
    aliases: [
      "neostigmine",
      "neostigmine methylsulfate",
      "prostigmin",
      "neostigminie",
    ],
    drugClass:
      "Reversible acetylcholinesterase inhibitor (quaternary carbamate)",
    mechanism:
      "Quaternary ammonium carbamate binds acetylcholinesterase active site → reversible carbamylation → ↓ ACh hydrolysis → ↑ acetylcholine at nicotinic (NMJ) and muscarinic synapses; does not cross blood-brain barrier well (charged molecule).",
    indications: [
      "Myasthenia gravis (often pyridostigmine preferred orally; neostigmine used parenterally)",
      "Reversal of nondepolarizing neuromuscular blockade after surgery (with glycopyrrolate or atropine)",
      "Postoperative ileus and acute colonic pseudo-obstruction (Ogilvie syndrome) — off-label/stimulation of GI motility",
      "Urinary retention (less common than bethanechol for this indication)",
    ],
    adverseEffects: [
      "Cholinergic toxidrome — SLUDGE (salivation, lacrimation, urination, defecation, GI upset, emesis)",
      "Miosis, bronchorrhea, bronchospasm, bradycardia",
      "Cholinergic crisis with overdose — weakness plus SLUDGE (vs myasthenic crisis: weakness without cholinergic excess)",
      "Nausea, vomiting, abdominal cramps",
    ],
    boardsPearls: [
      "Quaternary AChE inhibitor — does not cross BBB (vs physostigmine tertiary amine)",
      "Reverses nondepolarizing NMB (rocuronium, vecuronium) — always give with antimuscarinic (glycopyrrolate/atropine) to block muscarinic SLUDGE while preserving nicotinic NMJ effect",
      "Myasthenia gravis — ↑ ACh at NMJ overcomes antibody blockade; pyridostigmine is longer-acting oral alternative (dedicated entry)",
      "Cholinergic crisis — too much neostigmine → SLUDGE + miosis + weakness; hold drug, support respiration",
      "vs edrophonium — ultra-short AChE inhibitor for Tensilon test in myasthenia diagnosis",
      "vs physostigmine — physostigmine crosses BBB for anticholinergic delirium; neostigmine peripheral",
      "vs direct agonists (pilocarpine, bethanechol) — neostigmine ↑ endogenous ACh via AChE inhibition",
      "Ogilvie syndrome — neostigmine can stimulate colonic motility in acute colonic pseudo-obstruction",
    ],
  },
  {
    id: "pyridostigmine",
    name: "Pyridostigmine",
    etymology:
      "pyrid- = pyridine ring + -ostigmine = neostigmine-related carbamate suffix — synthetic quaternary acetylcholinesterase inhibitor",
    mnemonic: "community PRIDE (guy covering up myasthenia gravis graffiti)",
    aliases: [
      "pyridostigmine",
      "pyridostigmine bromide",
      "mestinon",
      "pyridostigmine oral",
      "oral anticholinesterase pyridostigmine",
    ],
    drugClass:
      "Reversible acetylcholinesterase inhibitor (quaternary carbamate)",
    mechanism:
      "Quaternary ammonium carbamate inhibits acetylcholinesterase → ↓ ACh hydrolysis → ↑ acetylcholine at nicotinic neuromuscular junction and muscarinic synapses → overcomes postsynaptic ACh receptor blockade in myasthenia gravis; longer duration and better oral bioavailability than neostigmine; does not cross blood-brain barrier well.",
    indications: [
      "Myasthenia gravis — first-line symptomatic oral therapy",
      "Pyridostigmine reversal prophylaxis in patients with myasthenia undergoing surgery (maintain NMJ transmission)",
      "Postural orthostatic tachycardia syndrome (POTS) — off-label in some protocols",
    ],
    adverseEffects: [
      "Cholinergic crisis with overdose — SLUDGE + miosis + weakness (cannot distinguish from myasthenic crisis without edrophonium/Tensilon test historically)",
      "Abdominal cramps, diarrhea, nausea",
      "Bradycardia, bronchorrhea, salivation",
      "Muscle twitching and weakness at toxic doses",
    ],
    boardsPearls: [
      "Pyridostigmine = oral AChE inhibitor for myasthenia gravis maintenance",
      "vs neostigmine — pyridostigmine longer acting, preferred oral agent; neostigmine used IV for NMB reversal",
      "Cholinergic crisis (too much drug) vs myasthenic crisis (too little) — both cause weakness; cholinergic crisis has SLUDGE/miosis",
      "Quaternary amine — poor CNS penetration (vs physostigmine for anticholinergic toxicity)",
      "vs edrophonium — ultra-short diagnostic test drug; pyridostigmine is chronic therapy",
      "Myasthenia = antibodies against ACh receptor; pyridostigmine ↑ ACh to compete with antibody blockade",
    ],
  },
  {
    id: "edrophonium",
    name: "Edrophonium",
    etymology:
      "e- (ethyl) + dro- (from droperidol stem) + -phonium = quaternary ammonium cation + -ium = ion suffix — ultra-short-acting synthetic quaternary acetylcholinesterase inhibitor used diagnostically as the Tensilon test",
    mnemonic:
      "PHONE booth beside myasthenia gravis graffiti with tense phone wire (Tensilon test)",
    aliases: [
      "edrophonium",
      "edrophonium chloride",
      "tensilon",
      "tensilon test drug",
      "tensilon test",
      "edrophonium tensilon test",
      "edrophonium test",
      "edrophonium challenge",
      "edrophonium challenge test",
      "enlon",
    ],
    drugClass:
      "Reversible acetylcholinesterase inhibitor (ultra-short-acting quaternary ammonium)",
    mechanism:
      "Quaternary ammonium binds acetylcholinesterase active site → rapid reversible inhibition → transient ↑ acetylcholine at nicotinic (NMJ) and muscarinic synapses; very short duration (~10 minutes) due to rapid dissociation; does not cross blood-brain barrier well.",
    indications: [
      "Diagnostic Tensilon test for myasthenia gravis — transient improvement in fatigable ptosis/weakness after IV bolus",
      "Historical differentiation of myasthenic vs cholinergic crisis (improves myasthenic crisis; may worsen cholinergic crisis)",
    ],
    adverseEffects: [
      "Cholinergic toxidrome if overdosed — SLUDGE, miosis, bronchorrhea, bradycardia",
      "Transient worsening of weakness in cholinergic crisis",
      "Bradycardia, hypotension, syncope (atropine often available as antidote during test)",
      "Nausea, vomiting, diaphoresis",
    ],
    boardsPearls: [
      "Edrophonium = Tensilon test for myasthenia gravis diagnosis",
      "Fatigable ptosis/weakness → IV edrophonium → brief improvement supports myasthenia gravis",
      "Ultra-short AChE inhibitor — diagnostic only; pyridostigmine/neostigmine used therapeutically",
      "Atropine should be at bedside during test — treats bradycardia from muscarinic excess",
      "Anti-AChR antibodies are more common confirmatory test today; edrophonium still classic boards vignette",
      "vs neostigmine — edrophonium shorter acting; neostigmine for treatment and NMB reversal",
      "Cholinergic crisis — excessive AChE inhibitor → SLUDGE + weakness; edrophonium can worsen",
      "vs Lambert-Eaton — improves with exercise (presynaptic Ca²⁺ channel antibodies), not classic Tensilon pattern",
    ],
    distinguishFrom: [
      "Neostigmine — longer-acting therapeutic AChE inhibitor; reverses NMB",
      "Pyridostigmine — oral maintenance therapy for myasthenia gravis",
      "Physostigmine — crosses BBB for anticholinergic delirium",
      "Acetylcholine — direct agonist; not used for Tensilon test",
      "Ice pack test — cold applied to eyelid improves ptosis in myasthenia; non-pharmacologic alternative",
    ],
    pediatrics:
      "Juvenile myasthenia gravis may be diagnosed with anti-AChR antibodies; edrophonium test used cautiously in children with atropine available. Neonatal myasthenia is transient from maternal antibodies — not diagnosed with edrophonium. Congenital myasthenic syndromes are genetic NMJ defects without antibody-mediated response pattern.",
  },
  {
    id: "atropine",
    name: "Atropine",
    etymology: "Atropa belladonna plant + -ine = alkaloid suffix",
    mnemonic:
      "Alice in Wonderland drinking Jimson weed tea and covered in Atropa Belladona (nightshade)",
    aliases: ["atropine"],
    drugClass: "Antimuscarinic (anticholinergic)",
    mechanism:
      "Competitive muscarinic (M) receptor antagonist → blocks vagal effects on SA/AV node and smooth muscle.",
    indications: [
      "Symptomatic bradycardia",
      "Organophosphate/carbamate poisoning (with pralidoxime)",
      "Cycloplegia / mydriasis (ophthalmic)",
    ],
    adverseEffects: [
      "Tachycardia, dry mouth, urinary retention",
      "Confusion, hyperthermia (especially elderly)",
      "Mydriasis, acute angle-closure glaucoma risk",
      "Paradoxical bradycardia at low doses",
    ],
    boardsPearls: [
      "Muscarinic antagonist → ↑ HR via M2 blockade on SA/AV node",
      "Not effective for high-degree (type II second-degree or third-degree) AV block",
      "Organophosphate poisoning → atropine + pralidoxime (reactivates acetylcholinesterase)",
      "Pediatrics: bradycardia in infants often from hypoxia — address airway first",
    ],
  },
  {
    id: "atovaquone-proguanil",
    name: "Atovaquone-Proguanil",
    etymology:
      "atovaquone = ato- + va- (valeric acid moiety) + quinone ring + proguanil = pro- + guanidine antifolate precursor",
    aliases: [
      "atovaquone-proguanil",
      "atovaquone proguanil",
      "atovaquone/proguanil",
      "malarone",
      "atovaquone and proguanil",
    ],
    drugClass: "Antimalarial combination",
    mechanism:
      "Atovaquone inhibits Plasmodium mitochondrial cytochrome bc1 complex → blocks electron transport and pyrimidine synthesis; proguanil is metabolized to cycloguanil, which inhibits plasmodial dihydrofolate reductase — dual blockade of parasite nucleotide metabolism.",
    indications: [
      "Malaria prophylaxis in travelers to chloroquine-resistant P. falciparum areas",
      "Treatment of uncomplicated P. falciparum malaria (with artesunate in some regimens)",
      "Alternative malaria prophylaxis when doxycycline or mefloquine unsuitable",
    ],
    adverseEffects: [
      "Nausea, vomiting, abdominal pain, diarrhea",
      "Headache, dizziness, insomnia",
      "Rash, oral ulcers (uncommon)",
      "Contraindicated or dose-adjust in severe renal impairment (proguanil/cycloguanil accumulation)",
    ],
    boardsPearls: [
      "Malarone = atovaquone + proguanil — common Step 1 malaria prophylaxis for chloroquine-resistant regions",
      "Take with fatty food — ↑ atovaquone absorption",
      "Start 1–2 days before travel, continue 7 days after leaving endemic area",
      "vs chloroquine — chloroquine only where P. falciparum remains sensitive; atovaquone-proguanil for resistance zones",
      "vs doxycycline — doxycycline photosensitivity and GI upset; atovaquone-proguanil better tolerated but costlier",
      "Proguanil component is a biguanide prodrug — not the same as pyrimethamine (used with sulfadiazine for toxoplasma)",
      "Peds: weight-based dosing available for prophylaxis in children; tablets can be crushed and mixed with food",
    ],
  },
  {
    id: "bethanechol",
    name: "Bethanechol",
    etymology:
      "Benzoic acid derivative + choline ester — synthetic muscarinic agonist named from chemical structure",
    mnemonic: "beth standing drinking cola",
    aliases: [
      "bethanechol",
      "bethanechol chloride",
      "urecholine",
      "bethanecholine",
    ],
    drugClass: "Direct muscarinic agonist (cholinomimetic)",
    mechanism:
      "Direct M3 muscarinic receptor agonist on smooth muscle → stimulates detrusor contraction and GI motility without requiring acetylcholine release; resistant to acetylcholinesterase hydrolysis (unlike acetylcholine).",
    indications: [
      "Postoperative or postpartum urinary retention (non-obstructive)",
      "Neurogenic atonic bladder (selected cases)",
      "Historically postoperative ileus (largely replaced by other agents)",
    ],
    adverseEffects: [
      "Salivation, sweating, nausea, diarrhea (SLUDGE muscarinic effects)",
      "Bronchospasm, bronchorrhea — caution in asthma/COPD",
      "Bradycardia, hypotension",
      "Abdominal cramping, urgency to defecate",
    ],
    boardsPearls: [
      "Direct muscarinic agonist — SLUDGE: salivation, lacrimation, urination, defecation, GI upset, emesis",
      "Used for urinary retention — stimulates detrusor via M3 receptors",
      "vs atropine — opposite effects (bethanechol wet, atropine dry)",
      "vs neostigmine — bethanechol agonizes receptor directly; neostigmine ↑ ACh via AChE inhibition",
      "Contraindicated in asthma, COPD, bradycardia, peptic ulcer disease",
      "Cholinergic toxidrome overlap if overdosed — miosis, bronchorrhea, diarrhea",
    ],
    distinguishFrom: [
      "Pilocarpine — also direct muscarinic agonist; used for glaucoma and xerostomia, not primary urinary retention drug",
      "Carbachol — muscarinic and nicotinic agonist; ophthalmic use",
      "Neostigmine/pyridostigmine — indirect via AChE inhibition; used in myasthenia gravis",
      "Atropine — muscarinic antagonist; antidote for cholinergic excess",
    ],
    pediatrics:
      "Rarely used in pediatrics; cholinergic adverse effects (bronchorrhea, bradycardia) are dangerous in infants. Urinary retention in children warrants structural evaluation before cholinergic agonists.",
  },
  {
    id: "pilocarpine",
    name: "Pilocarpine",
    etymology:
      "Pilocarpus jaborandi plant alkaloid + -ine suffix — imidazole alkaloid muscarinic agonist",
    mnemonic: "pile of carp",
    aliases: [
      "pilocarpine",
      "pilocarpine hydrochloride",
      "pilocarpine nitrate",
      "pilocarbine",
      "salagen",
      "isopto carpine",
    ],
    drugClass: "Direct muscarinic agonist (cholinomimetic)",
    mechanism:
      "Direct muscarinic receptor agonist — M3 on iris sphincter → miosis and ↑ trabecular meshwork outflow (↓ IOP in glaucoma); M3 on salivary glands → ↑ salivation; stimulates eccrine sweating when applied iontophoretically (CF sweat test).",
    indications: [
      "Open-angle glaucoma and ocular hypertension (topical drops)",
      "Xerostomia from Sjögren syndrome or head/neck radiation (oral)",
      "Diagnostic sweat stimulation — pilocarpine iontophoresis sweat chloride test for cystic fibrosis",
    ],
    adverseEffects: [
      "Miosis, brow ache, blurred vision (night vision difficulty)",
      "Salivation, sweating, nausea, diarrhea (systemic muscarinic effects)",
      "Bronchospasm — avoid in uncontrolled asthma",
      "Bradycardia, hypotension with systemic absorption",
    ],
    boardsPearls: [
      "Muscarinic agonist → miosis (opposite of atropine mydriasis)",
      "Glaucoma — contracts sphincter pupillae, opens trabecular outflow pathway",
      "Sjögren xerostomia — oral pilocarpine ↑ salivation (opposite of anticholinergic dry mouth)",
      "CF sweat test — pilocarpine iontophoresis stimulates localized sweating for chloride measurement",
      "Cholinergic toxidrome features if systemic overdose — SLUDGE + miosis",
      "vs bethanechol — pilocarpine ophthalmic/sialogogue; bethanechol for urinary retention",
      "vs neostigmine — pilocarpine directly agonizes muscarinic receptors; neostigmine ↑ ACh via AChE inhibition",
    ],
    distinguishFrom: [
      "Atropine — muscarinic antagonist; mydriasis, dry mouth (opposite toxidrome)",
      "Bethanechol — direct muscarinic agonist for urinary retention, not first-line glaucoma",
      "Latanoprost — prostaglandin analog for glaucoma; no miosis mechanism",
      "Organophosphates — indirect cholinergic excess via AChE inhibition; treat with atropine + pralidoxime",
    ],
    pediatrics:
      "Pilocarpine iontophoresis sweat test is standard CF confirmation in infants after positive newborn screen. Topical pilocarpine glaucoma use is uncommon in pediatrics; systemic cholinergic effects require caution.",
  },
  {
    id: "pralidoxime",
    name: "Pralidoxime",
    etymology:
      "Pyridin(e) + ald(oxime) + oxime = pyridine aldoxime compound — oxime nucleophile that reactivates phosphorylated acetylcholinesterase",
    mnemonic: "dumpster closing the LID on TOXIC sprays",
    aliases: [
      "pralidoxime",
      "pralidoxime chloride",
      "pralidoxime iodide",
      "2-pam",
      "2 pam",
      "2pam",
      "pam",
      "pam chloride",
      "protopam",
      "pyridine aldoxime",
      "pyridine aldoxime methiodide",
      "cholinesterase reactivator",
      "ache reactivator",
      "acetylcholinesterase reactivator",
    ],
    drugClass: "Cholinesterase reactivator (organophosphate antidote)",
    mechanism:
      "Oxime nucleophile binds anionic site of phosphorylated acetylcholinesterase → displaces organophosphate from serine active site → restores AChE activity at muscarinic, nicotinic, and CNS synapses; ineffective once enzyme has aged (irreversible bond). Does not block muscarinic receptors — does not treat SLUDGE alone.",
    indications: [
      "Organophosphate poisoning — adjunct to atropine",
      "Selected carbamate poisonings (less predictable benefit; enzyme recovers spontaneously)",
      "Nerve agent exposure (sarin, soman, tabun, VX) — early administration critical",
    ],
    adverseEffects: [
      "Tachycardia, hypertension if infused too rapidly",
      "Dizziness, headache, blurred vision",
      "Muscle weakness or fasciculations if given without adequate atropine (transient ↑ ACh at NMJ during reactivation)",
      "Less effective or ineffective after AChE aging — clinical deterioration despite dosing",
    ],
    boardsPearls: [
      "Organophosphate antidote paired with atropine — atropine treats muscarinic SLUDGE; pralidoxime reactivates AChE for nicotinic/CNS effects",
      "Give early — phosphorylated AChE ages within hours (especially soman) → permanent inactivation resistant to oximes",
      "Atropine first/titrate to dry secretions — pralidoxime does not replace muscarinic blockade",
      "Reverses NMJ fasciculations and weakness by restoring AChE; atropine alone does not fix nicotinic paralysis",
      "vs physostigmine — physostigmine inhibits AChE (worsens organophosphate poisoning); never use as antidote here",
      "Pediatrics: same atropine + pralidoxime regimen in symptomatic organophosphate exposure; weight-based dosing",
    ],
  },
  {
    id: "analgesics",
    name: "Analgesic",
    etymology: "Greek an- = without + algos = pain + -ic = pertaining to",
    aliases: ["analgesic", "pain reliever", "pain medication", "painkiller"],
    drugClass: "Drug class",
    mechanism:
      "Reduce pain perception via diverse mechanisms — opioid receptor agonism (μ, κ, δ), cyclooxygenase inhibition (↓ prostaglandins), central COX/serotonergic effects (acetaminophen), or combined weak opioid plus monoamine reuptake inhibition (tramadol).",
    indications: [
      "Mild to moderate pain (acetaminophen, NSAIDs)",
      "Moderate to severe pain (opioids)",
      "Neuropathic and chronic pain syndromes (SNRIs, gabapentinoids, selected opioids)",
      "Fever (acetaminophen, NSAIDs)",
      "Inflammatory pain (NSAIDs)",
    ],
    adverseEffects: [
      "Opioids — respiratory depression, constipation, dependence",
      "NSAIDs — GI ulceration, renal impairment, platelet dysfunction",
      "Acetaminophen — hepatotoxicity in overdose",
      "Tramadol — seizures, serotonin syndrome with serotonergic drugs",
    ],
    boardsPearls: [
      "Classes: opioids (μ-agonists), NSAIDs (COX inhibitors), acetaminophen (central analgesic/antipyretic), tramadol (weak opioid + SNRI activity)",
      "Acetaminophen overdose → N-acetylcysteine within 8–10 h",
      "NSAIDs contraindicated in third-trimester pregnancy (ductus closure) and significant renal disease",
      "Opioid toxidrome: miosis + ↓ respirations — naloxone reversal",
      "Combine analgesic classes carefully — watch total acetaminophen dose in opioid/APAP combinations",
    ],
    distinguishFrom: [
      "Anesthetics — produce unconsciousness/amnesia, not primarily analgesia at subanesthetic doses",
      "Local anesthetics — block Na⁺ channels at nerve site",
      "Antidepressants with analgesic properties (duloxetine, amitriptyline) — primary indication may be mood or neuropathic pain",
      "Muscle relaxants — reduce spasm, not primary nociceptive pathway analgesia",
    ],
  },
  {
    id: "antipyretics",
    name: "Antipyretic",
    etymology: "Greek anti- = against + pyretos = fever + -ic = pertaining to",
    aliases: [
      "antipyretic",
      "fever reducer",
      "fever medication",
      "febrile treatment",
    ],
    drugClass: "Drug class",
    mechanism:
      "Lower elevated body temperature by inhibiting hypothalamic prostaglandin E₂ synthesis (acetaminophen, NSAIDs) → reset hypothalamic thermoregulatory set point toward normal; do not treat the underlying infection but improve comfort and reduce metabolic demand.",
    indications: [
      "Fever from infection, inflammation, or post-vaccination reaction",
      "Discomfort in febrile illness (children and adults)",
      "Postoperative fever when infectious workup underway",
    ],
    adverseEffects: [
      "Acetaminophen — hepatotoxicity in overdose",
      "NSAIDs — GI ulceration, renal impairment, platelet dysfunction",
      "Aspirin — Reye syndrome risk in children with viral illness",
      "Masking fever curve may delay diagnosis if used without clinical evaluation",
    ],
    boardsPearls: [
      "Acetaminophen and NSAIDs are main antipyretics — both ↓ central PGE₂",
      "Avoid aspirin in children with viral illness — Reye syndrome",
      "Antipyretics treat symptom, not cause — still evaluate for serious infection",
      "Acetaminophen preferred in pregnancy over NSAIDs (especially third trimester)",
      "vs cooling blankets alone — antipyretics reset hypothalamic set point; physical cooling adjunctive",
      "Ibuprofen and acetaminophen can be alternated in children per weight-based dosing guidelines",
    ],
  },
  {
    id: "anti-inflammatory",
    name: "Anti-inflammatory",
    etymology:
      "Greek anti- = against + Latin inflammare = to set on fire + -ory = pertaining to",
    aliases: [
      "anti-inflammatory",
      "anti inflammatory",
      "anti-inflammatory agent",
      "anti-inflammatory drug",
      "antiinflammatory",
    ],
    drugClass: "Drug class",
    mechanism:
      "Reduce tissue inflammation via diverse mechanisms — cyclooxygenase inhibition (↓ prostaglandins and thromboxanes), glucocorticoid receptor–mediated transcriptional suppression of cytokines and leukocyte migration, microtubule disruption in neutrophils (colchicine), or targeted immune pathway blockade (conventional and biologic DMARDs).",
    indications: [
      "Inflammatory arthritis (RA, gout flares, spondyloarthropathies)",
      "Autoimmune and systemic inflammation (lupus, vasculitis, IBD)",
      "Acute asthma/COPD exacerbations (systemic or inhaled corticosteroids)",
      "Pericarditis, serositis, and other sterile inflammatory conditions",
      "Soft-tissue inflammatory pain (tendinitis, bursitis, dysmenorrhea)",
    ],
    adverseEffects: [
      "NSAIDs — GI ulceration, renal impairment, platelet dysfunction, cardiovascular thrombotic risk",
      "Corticosteroids — immunosuppression, hyperglycemia, osteoporosis, adrenal suppression",
      "DMARDs/biologics — infection, myelosuppression, hepatotoxicity (agent-specific)",
      "Colchicine — diarrhea, narrow therapeutic index; toxicity with CYP3A4/P-gp inhibitors",
    ],
    boardsPearls: [
      "Major classes: NSAIDs (COX inhibition), corticosteroids (broad transcriptional anti-inflammatory + immunosuppression), colchicine (gout/pericarditis), DMARDs/biologics (disease-modifying in autoimmune disease)",
      "Acetaminophen and opioids are analgesics but not anti-inflammatory",
      "NSAIDs: COX-1 (platelets, gastric mucosa) vs COX-2 (inflamed tissue); selective COX-2 ↓ GI ulcers but ↑ CV risk",
      "Acute gout flare — NSAIDs, colchicine, or corticosteroids; urate-lowering therapy does not treat acute inflammation",
      "RA: NSAIDs for symptom control; DMARDs (methotrexate anchor) modify disease course",
      "Low-dose aspirin — antiplatelet (irreversible COX-1), not used primarily as anti-inflammatory at 81 mg",
      "Corticosteroids mask infection and impair wound healing — taper after chronic use",
    ],
    distinguishFrom: [
      "Analgesics — relieve pain; not all analgesics are anti-inflammatory (acetaminophen, opioids)",
      "Antipyretics — lower fever; overlap with NSAIDs but distinct therapeutic goal",
      "Antibiotics — treat infection; do not directly suppress sterile inflammation",
      "Immunosuppressants — overlap with steroids/DMARDs/biologics but broader concept (transplant rejection, chemotherapy)",
      "DMARDs — subset focused on modifying autoimmune rheumatic disease course, not acute prostaglandin-mediated inflammation",
      "NSAIDs — one major anti-inflammatory class; umbrella term is broader",
    ],
  },
  {
    id: "opioids",
    name: "Opioid",
    etymology: "Greek opion = poppy juice + -oid = resembling",
    aliases: [
      "opioid",
      "opiate",
      "narcotic",
      "opioid analgesic",
      "μ-opioid agonist",
      "mu-opioid agonist",
    ],
    drugClass: "Drug class",
    mechanism:
      "Agonists at μ-opioid receptors (primary analgesic effect) with variable κ and δ activity → ↑ analgesia, sedation, and respiratory depression; ↓ sympathetic tone and GI motility.",
    indications: [
      "Moderate to severe acute pain",
      "Chronic pain (selected cases)",
      "Acute pulmonary edema (morphine)",
      "Perioperative analgesia and sedation",
    ],
    adverseEffects: [
      "Respiratory depression — leading toxicity",
      "Miosis, sedation, constipation, urinary retention",
      "Nausea, vomiting, pruritus",
      "Physical dependence, tolerance, and withdrawal",
      "Hypotension and bradycardia",
    ],
    boardsPearls: [
      "Examples: morphine, oxycodone, fentanyl, hydromorphone, codeine, methadone, buprenorphine (partial agonist)",
      "Toxidrome: pinpoint pupils + ↓ respirations + altered mental status — treat with naloxone",
      "Naloxone shorter half-life than most opioids → renarcotization risk",
      "Buprenorphine partial agonist — ceiling effect on respiratory depression; harder to reverse fully",
      "Meperidine + MAO inhibitor → serotonin syndrome (avoid combination)",
      "Constipation is nearly universal — stool softeners/laxatives often needed",
    ],
    distinguishFrom: [
      "NSAIDs — COX inhibition, no miosis or respiratory depression",
      "Benzodiazepines — sedation without miosis; flumazenil reversal",
      "Naloxone/naltrexone — opioid receptor antagonists, not agonists",
      "Tramadol — weak μ-agonism plus serotonin/norepinephrine reuptake inhibition",
    ],
  },
  {
    id: "tramadol",
    name: "Tramadol",
    etymology:
      "tra- = tramadol proprietary stem + -adol = opioid analgesic suffix",
    mnemonic:
      "distant TRAM at the μtopia resort (distant because weak agonist)",
    aliases: ["tramadol", "tramadol hcl", "tramadol hydrochloride", "ultram"],
    drugClass: "Analgesic (weak opioid + SNRI activity)",
    mechanism:
      "Weak μ-opioid receptor agonism plus inhibition of serotonin and norepinephrine reuptake → analgesia with lower classic opioid respiratory depression at therapeutic doses; active metabolite (O-desmethyltramadol) contributes μ-agonism (CYP2D6 dependent).",
    indications: [
      "Moderate pain when nonopioid analgesics insufficient",
      "Selected chronic pain syndromes (short-term or specialist-guided use)",
    ],
    adverseEffects: [
      "Nausea, dizziness, constipation (less than potent opioids)",
      "Seizure risk — especially with SSRIs, SNRIs, or in epilepsy",
      "Serotonin syndrome with MAOIs, SSRIs, SNRIs, triptans, linezolid",
      "Physical dependence and withdrawal (weaker than morphine but present)",
      "Respiratory depression in overdose (especially with other CNS depressants)",
    ],
    boardsPearls: [
      "Not a pure opioid — dual weak μ-agonism + monoamine reuptake inhibition",
      "Serotonin syndrome risk when combined with SSRIs/SNRIs/MAOIs — boards favorite interaction",
      "Lowers seizure threshold — avoid in epilepsy or with bupropion",
      "CYP2D6 poor metabolizers have less analgesic effect from active metabolite",
      "vs morphine — less respiratory depression at equianalgesic doses but more serotonergic toxicity",
      "Peds: not routinely first-line; respiratory depression and serotonin toxicity reported",
    ],
  },
  {
    id: "morphine",
    name: "Morphine",
    etymology: "Morpheus = Greek god of dreams + -ine = alkaloid suffix",
    mnemonic:
      "μtopia μssage parlor, sign says fantasy massage, MORE fun, less pain",
    aliases: ["morphine", "ms contin"],
    drugClass: "Opioid agonist (μ-receptor)",
    mechanism:
      "Agonist at μ-opioid receptors (and κ, δ) → ↑ analgesia, sedation, and respiratory depression; ↓ sympathetic outflow.",
    indications: [
      "Moderate to severe pain (acute and chronic)",
      "Acute pulmonary edema (reduces preload and sympathetic surge)",
      "Acute coronary syndrome / MI-related chest pain",
    ],
    adverseEffects: [
      "Respiratory depression",
      "Nausea, vomiting, constipation",
      "Miosis, sedation, urinary retention",
      "Hypotension and bradycardia",
      "Physical dependence and withdrawal",
    ],
    boardsPearls: [
      "Reversed by naloxone; shorter naloxone half-life → risk of renarcotization",
      "Avoid in severe asthma, COPD, or undiagnosed head injury (↑ CO₂ retention / ↑ ICP)",
      "Active metabolite morphine-6-glucuronide accumulates in renal failure → prolonged toxicity",
      "Pediatrics: respiratory depression is leading toxicity; same μ-receptor mechanism",
    ],
  },
  {
    id: "meperidine",
    name: "Meperidine",
    etymology:
      "me- = methyl + -peridine = phenylpiperidine opioid scaffold suffix — synthetic μ-opioid agonist (pethidine)",
    mnemonic: "(mnemonic not yet written)",
    aliases: [
      "meperidine",
      "meperidine hcl",
      "meperidine hydrochloride",
      "demerol",
      "pethidine",
      "pethidine hcl",
      "synthetic opioid meperidine",
    ],
    drugClass: "Synthetic opioid agonist (μ-receptor; phenylpiperidine)",
    mechanism:
      "Agonist at μ-opioid receptors → analgesia, sedation, and respiratory depression; hepatic metabolism to normeperidine — a neurotoxic active metabolite that accumulates in renal failure and can cause CNS excitation (tremor, myoclonus, seizures).",
    indications: [
      "Moderate to severe acute pain (historical use — largely replaced by safer opioids)",
      "Shivering in postoperative hypothermia (perioperative adjunct in some settings)",
    ],
    adverseEffects: [
      "Respiratory depression",
      "Normeperidine accumulation — seizures, myoclonus, CNS excitation (especially renal failure or repeated dosing)",
      "Serotonin syndrome with MAO inhibitors — contraindicated combination",
      "Miosis, sedation, constipation, nausea",
      "Physical dependence and withdrawal",
      "Hypotension",
    ],
    boardsPearls: [
      "Meperidine (Demerol) = phenylpiperidine μ-agonist; normeperidine metabolite causes seizures",
      "Avoid in renal failure — normeperidine accumulates → CNS toxicity",
      "Meperidine + MAOI → serotonin syndrome — classic boards interaction",
      "Also avoid with SSRIs/SNRIs/triptans/linezolid — serotonergic toxicity risk",
      "vs morphine — morphine preferred; meperidine shorter duration but toxic metabolite",
      "vs fentanyl — both synthetic phenylpiperidines; fentanyl far more potent, no normeperidine issue",
      "Largely replaced by morphine, hydromorphone, or fentanyl in modern practice",
    ],
    distinguishFrom: [
      "Morphine — gold-standard μ-agonist; morphine-6-glucuronide active metabolite (renal caution)",
      "Fentanyl — ultrapotent phenylpiperidine; no normeperidine metabolite",
      "Tramadol — weak μ-agonism plus SNRI activity; also serotonin syndrome risk with MAOIs",
      "Methadone — long-acting maintenance opioid; QT prolongation",
      "Normeperidine — toxic excitatory metabolite, not a therapeutic drug",
    ],
    pediatrics:
      "Meperidine is not recommended in pediatrics due to normeperidine seizure risk and unpredictable metabolism. Codeine and tramadol also have pediatric restrictions; morphine or fentanyl preferred when opioid analgesia needed under specialist guidance.",
  },
  {
    id: "heroin",
    name: "Heroin",
    etymology:
      "German Heroisch = heroic + -in suffix — diacetylmorphine, semisynthetic opioid prodrug rapidly converted to morphine after crossing the blood-brain barrier",
    aliases: [
      "heroin",
      "diacetylmorphine",
      "diamorphine",
      "smack",
      "illicit opioid heroin",
      "street heroin",
    ],
    drugClass: "Illicit opioid agonist (μ-receptor; morphine prodrug)",
    mechanism:
      "Diacetylmorphine crosses blood-brain barrier more readily than morphine → rapid deacetylation to 6-monoacetylmorphine and morphine → μ-opioid receptor agonism → analgesia, euphoria, sedation, respiratory depression, and miosis.",
    indications: [
      "Boards focus: illicit use, overdose, and withdrawal — not standard clinical indication in US",
      "Diamorphine used medically in some countries for severe pain",
    ],
    adverseEffects: [
      "Respiratory depression — leading cause of overdose death",
      "Miosis, sedation, constipation, urinary retention",
      "Physical dependence and withdrawal (flu-like, GI distress, autonomic hyperactivity)",
      "Infectious complications — HIV, hepatitis C, endocarditis from needle sharing",
      "Pulmonary edema (noncardiogenic) in overdose",
      "Fetal/neonatal opioid dependence with maternal use",
      "Contaminated supply — fentanyl adulteration increases overdose risk",
    ],
    boardsPearls: [
      "Heroin = diacetylmorphine → morphine in CNS → μ-opioid effects",
      "Toxidrome: pinpoint pupils + ↓ respirations + altered mental status",
      "Treat overdose with naloxone — shorter half-life than heroin → renarcotization risk",
      "vs morphine — heroin is more lipophilic prodrug with faster CNS entry",
      "vs fentanyl — synthetic potent μ-agonist; often contaminates heroin supply",
      "Withdrawal not life-threatening unlike alcohol/benzodiazepines — but intensely uncomfortable",
      "Neonatal abstinence syndrome with maternal heroin use",
    ],
    distinguishFrom: [
      "Morphine — parent opioid; heroin is diacetylated prodrug",
      "Fentanyl — synthetic opioid; much higher potency per dose",
      "Opioids (drug class) — umbrella including prescription and illicit agents",
      "Methadone — dedicated entry; long-acting oral μ-agonist for maintenance therapy",
      "Naloxone — opioid antagonist reversal agent, not opioid agonist",
      "Codeine — weaker oral opioid prodrug",
    ],
    pediatrics:
      "Neonatal abstinence syndrome from maternal heroin use — irritability, tremor, poor feeding, seizures; treat with morphine or methadone taper per protocol. Adolescent overdose presents like adult opioid toxidrome — naloxone rescue.",
  },
  {
    id: "methadone",
    name: "Methadone",
    etymology:
      "meth- = methyl group + -adone = synthetic opioid suffix (related to amidone) — long-acting synthetic μ-opioid agonist",
    aliases: [
      "methadone",
      "methadone hcl",
      "methadone hydrochloride",
      "dolophine",
      "methadose",
      "opioid maintenance methadone",
    ],
    drugClass: "Opioid agonist (μ-receptor); long-acting synthetic opioid",
    mechanism:
      "Full μ-opioid receptor agonist with long half-life and oral bioavailability → sustained analgesia and suppression of opioid withdrawal; NMDA receptor antagonism at higher doses may contribute to analgesia in chronic pain; QT prolongation via hERG/KCNH2 blockade.",
    indications: [
      "Opioid use disorder maintenance therapy — prevents withdrawal and reduces craving",
      "Chronic severe pain (second-line when other opioids inadequate)",
      "Neonatal abstinence syndrome — tapering opioid for infants with in utero opioid exposure",
    ],
    adverseEffects: [
      "Respiratory depression — especially with initiation or dose escalation",
      "QT prolongation and torsades de pointes — monitor ECG",
      "Constipation, sedation, miosis",
      "Physical dependence and withdrawal if stopped abruptly",
      "Drug interactions via CYP450 (variable metabolism)",
      "Neonatal abstinence if used in pregnancy without coordinated care (still preferred to illicit opioids in OUD)",
    ],
    boardsPearls: [
      "Methadone = long-acting oral μ-agonist for opioid maintenance therapy",
      "QT prolongation — ECG monitoring; risk of torsades",
      "vs buprenorphine — partial μ-agonist; lower overdose risk; office-based prescribing",
      "vs heroin — methadone legal maintenance; prevents withdrawal and reduces illicit use",
      "Neonatal abstinence syndrome from maternal methadone or heroin — treat infant with morphine/methadone taper",
      "Full agonist — naloxone reverses overdose but renarcotization risk due to long half-life",
      "vs fentanyl — fentanyl ultrapotent short-acting; methadone long-acting maintenance",
    ],
  },
  {
    id: "buprenorphine",
    name: "Buprenorphine",
    etymology:
      "bu- = butyl substituent + pre- = precursor to + -orphine = morphinan opioid scaffold — semisynthetic partial μ-opioid receptor agonist",
    mnemonic: "(mnemonic not yet written)",
    aliases: [
      "buprenorphine",
      "buprenorphine hcl",
      "buprenorphine hydrochloride",
      "subutex",
      "suboxone component",
      "partial opioid agonist buprenorphine",
      "buprenorphine maintenance",
    ],
    drugClass: "Partial μ-opioid receptor agonist (opioid use disorder therapy)",
    mechanism:
      "Partial agonist at μ-opioid receptors — produces analgesia and suppresses withdrawal at low-moderate doses with ceiling effect on respiratory depression; high receptor affinity and slow dissociation → long duration and blocks full agonists; κ-receptor antagonist activity may contribute to mood effects.",
    indications: [
      "Opioid use disorder maintenance therapy — office-based prescribing (DATA waiver historically required)",
      "Chronic pain in selected patients (transdermal patch, buccal film)",
      "Neonatal abstinence syndrome — maternal maintenance still causes NAS but stabilizes maternal OUD",
    ],
    adverseEffects: [
      "Ceiling on respiratory depression — safer than full agonists but not risk-free in polydrug overdose",
      "Precipitated withdrawal if given to opioid-dependent patient before mild withdrawal onset",
      "Constipation, nausea, headache, insomnia",
      "Hepatotoxicity (rare; monitor in liver disease)",
      "QT prolongation at high doses (less than methadone concern)",
      "Difficult to fully reverse with naloxone due to high receptor affinity",
    ],
    boardsPearls: [
      "Buprenorphine = partial μ-agonist for opioid maintenance — ceiling on respiratory depression",
      "Suboxone = buprenorphine + naloxone (sublingual; naloxone deters IV misuse)",
      "Must be in mild withdrawal before induction — full agonist on receptor → precipitated withdrawal",
      "vs methadone — buprenorphine partial agonist; lower overdose risk; office-based Rx",
      "vs naloxone — antagonist precipitates withdrawal; buprenorphine partial agonist treats withdrawal",
      "Naloxone may not fully reverse buprenorphine overdose — high μ-receptor affinity",
      "High affinity — displaces heroin/fentanyl from receptors",
      "Neonatal abstinence syndrome still occurs with maternal buprenorphine — often milder than methadone",
    ],
    distinguishFrom: [
      "Methadone — full μ-agonist; clinic-based maintenance; QT prolongation",
      "Naloxone — opioid antagonist; precipitates withdrawal in dependent patients",
      "Naltrexone — opioid antagonist for relapse prevention; requires full detox first",
      "Pentazocine — mixed agonist-antagonist; different partial agonist profile",
      "Morphine/heroin — full μ-agonists; no ceiling on respiratory depression",
      "Suboxone — combination product; not synonymous with buprenorphine alone",
    ],
    pediatrics:
      "Buprenorphine is not standard pediatric analgesic. Maternal buprenorphine maintenance in pregnancy causes neonatal abstinence syndrome — often delayed onset and sometimes milder than methadone-associated NAS. Accidental buccal/film exposure in toddlers causes respiratory depression — secure storage.",
  },
  {
    id: "fentanyl",
    name: "Fentanyl",
    etymology:
      "fent- = proprietary opioid stem + -anyl = phenylpiperidine derivative suffix — synthetic lipophilic μ-opioid agonist",
    mnemonic:
      "μtopia μssage parlor, sign says FANTASY massage, more fun, less pain",
    aliases: [
      "fentanyl",
      "fentanyl citrate",
      "sublimaze",
      "duragesic",
      "fentanyl patch",
      "fentanyl patches",
      "transdermal fentanyl",
      "illicit fentanyl",
      "synthetic fentanyl",
    ],
    drugClass: "Synthetic opioid agonist (μ-receptor)",
    mechanism:
      "Potent full μ-opioid receptor agonist with high lipophilicity → rapid CNS penetration and strong analgesia, sedation, and respiratory depression; ~50–100× morphine potency by weight; short IV context offset vs long-acting transdermal depot.",
    indications: [
      "Intraoperative and procedural analgesia/anesthesia adjunct (IV)",
      "Chronic severe pain — transdermal patch (slow release)",
      "Breakthrough cancer pain — transmucosal/buccal formulations",
      "Boards focus: overdose toxidrome and illicit supply contamination of heroin",
    ],
    adverseEffects: [
      "Respiratory depression — leading toxicity; rapid onset with IV or inhaled illicit use",
      "Miosis, sedation, constipation",
      'Chest wall rigidity (high IV bolus — "wooden chest")',
      "Physical dependence, tolerance, and withdrawal",
      "Hypotension and bradycardia",
      "Transdermal patch — delayed peak; heat exposure ↑ absorption; accidental pediatric exposure",
    ],
    boardsPearls: [
      "Synthetic opioid ~50–100× morphine potency — small doses cause fatal respiratory depression",
      "Toxidrome: pinpoint pupils + ↓ respirations + altered mental status — naloxone reversal",
      "Illicit fentanyl often contaminates heroin/stimulant supply → outbreak overdose deaths",
      "Naloxone may require repeat dosing — fentanyl lipophilia and potency can outlast single naloxone dose",
      "Transdermal patch provides steady analgesia; not for opioid-naïve acute pain",
      "vs morphine — fentanyl more lipophilic and potent; faster CNS entry when IV",
      "vs heroin — fentanyl is fully synthetic; not a morphine prodrug",
      "vs methadone — methadone long half-life for maintenance; fentanyl ultrapotent acute analgesic",
    ],
    distinguishFrom: [
      "Morphine — natural opioid; lower potency; morphine-6-glucuronide active metabolite",
      "Heroin — diacetylmorphine prodrug; illicit use; often adulterated with fentanyl",
      "Methadone — long-acting oral maintenance opioid; QT prolongation risk",
      "Buprenorphine — partial μ-agonist with ceiling on respiratory depression",
      "Naloxone — opioid antagonist reversal agent, not agonist",
      "Sufentanil, remifentanil — related ultrapotent fentanyl analogs used in anesthesia",
    ],
    pediatrics:
      "Accidental transdermal patch exposure in toddlers causes life-threatening respiratory depression — dispose patches properly (fold adhesive inward). Neonatal abstinence syndrome possible with maternal fentanyl use. Naloxone rescue same as other opioids; monitor for renarcotization.",
  },
  {
    id: "oxycodone",
    name: "Oxycodone",
    etymology:
      "oxy- = oxygen substituent + codeine = opium alkaloid parent + -one = ketone suffix",
    aliases: [
      "oxycodone",
      "oxycodone hcl",
      "oxycodone hydrochloride",
      "oxycontin",
      "percocet component",
    ],
    drugClass: "Opioid agonist (μ-receptor)",
    mechanism:
      "Agonist at μ-opioid receptors → analgesia, sedation, and respiratory depression; often combined with acetaminophen (Percocet) or as extended-release formulation.",
    indications: [
      "Moderate to severe acute pain",
      "Chronic pain requiring opioid analgesia (extended-release)",
      "Postoperative pain",
    ],
    adverseEffects: [
      "Respiratory depression",
      "Constipation, nausea, sedation",
      "Miosis, urinary retention",
      "Physical dependence, tolerance, and withdrawal",
      "Hypotension",
      "Overdose — pinpoint pupils, ↓ respirations, coma",
    ],
    boardsPearls: [
      "μ-opioid agonist — reversed by naloxone; renarcotization risk as naloxone wears off",
      "Percocet = oxycodone + acetaminophen — watch total acetaminophen dose for hepatotoxicity",
      "Extended-release oxycodone (OxyContin) — do not crush (dose dumping)",
      "vs morphine — oxycodone similar μ-agonist profile; oral bioavailability differs",
      "Avoid in severe respiratory disease or undiagnosed ↑ ICP",
      "Peds: opioid overdose same toxidrome; accidental ingestion is emergency",
    ],
  },
  {
    id: "percocet",
    name: "Percocet",
    etymology:
      "per- = thorough + coc- from codeine root + -et = diminutive (brand of oxycodone + acetaminophen combination)",
    aliases: [
      "percocet",
      "oxycodone acetaminophen",
      "oxycodone/acetaminophen",
      "oxycodone apap",
      "oxycodone and acetaminophen",
      "endocet",
      "tylox",
    ],
    drugClass: "Opioid + acetaminophen combination analgesic",
    mechanism:
      "Fixed-dose combination of oxycodone (μ-opioid receptor agonist → analgesia, sedation, respiratory depression) and acetaminophen (central COX inhibition → analgesic and antipyretic adjunct).",
    indications: [
      "Moderate to severe acute pain when opioid analgesia indicated",
      "Postoperative pain",
      "Short-term musculoskeletal or injury-related pain",
    ],
    adverseEffects: [
      "Opioid effects — respiratory depression, constipation, sedation, miosis, dependence",
      "Acetaminophen hepatotoxicity if total daily APAP from all sources exceeds 4 g",
      "Nausea, vomiting, dizziness",
      "Hypotension and urinary retention",
    ],
    boardsPearls: [
      "Percocet = oxycodone + acetaminophen — count ALL acetaminophen sources for hepatotoxicity risk",
      "Opioid toxidrome — miosis + ↓ respirations; naloxone reverses oxycodone component",
      "N-acetylcysteine for acetaminophen overdose even if opioid component present",
      "Schedule II controlled substance — abuse and diversion risk",
      "vs oxycodone alone — combination adds APAP hepatotoxicity concern",
      "Avoid combining with other acetaminophen-containing products (Vicodin is hydrocodone/APAP)",
      "Peds: opioid combinations not routine in children; APAP overdose risk with weight-based errors",
    ],
  },
  {
    id: "naloxone",
    name: "Naloxone",
    etymology:
      "N-allyl = antagonist side chain + oxymorphone parent + -one = ketone suffix",
    mnemonic:
      "guy with shirt saying 'NO LAX zone' preventing people from relaxing at the μtopia resort",
    aliases: ["naloxone", "narcan"],
    drugClass: "Opioid antagonist",
    mechanism:
      "Competitive antagonist at μ, κ, and δ opioid receptors → reverses opioid-induced CNS and respiratory depression.",
    indications: [
      "Opioid overdose (respiratory depression, altered mental status)",
    ],
    adverseEffects: [
      "Acute opioid withdrawal (agitation, vomiting, diarrhea, tachycardia)",
      "Pulmonary edema (rare)",
      "Recurrent depression as naloxone wears off (shorter half-life than many opioids)",
    ],
    boardsPearls: [
      "Pinpoint pupils + ↓ respirations → opioid toxicity; competitive μ-receptor antagonist",
      "Shorter half-life than most opioids → renarcotization risk as naloxone wears off",
      "Precipitates acute withdrawal in opioid-dependent patients",
      "Pediatrics: same toxidrome; accidental ingestion or iatrogenic overdose",
    ],
  },
  {
    id: "naltrexone",
    name: "Naltrexone",
    etymology:
      "N-allyl = antagonist side chain + trexone = opioid antagonist naming element — long-acting competitive μ-opioid receptor antagonist",
    mnemonic: "(mnemonic not yet written)",
    aliases: [
      "naltrexone",
      "naltrexone hcl",
      "naltrexone hydrochloride",
      "revia",
      "vivitrol",
      "naltrexone injection",
      "extended-release naltrexone",
      "opioid antagonist naltrexone",
    ],
    drugClass: "Opioid receptor antagonist (long-acting)",
    mechanism:
      "Competitive antagonist at μ-opioid receptors (and κ/δ at higher doses) — blocks euphoric and reinforcing effects of opioids and alcohol; long oral half-life and monthly IM depot formulation provide sustained receptor blockade without intrinsic agonist activity.",
    indications: [
      "Opioid use disorder — relapse prevention after complete detoxification (opioid-free period required)",
      "Alcohol use disorder — reduces craving and heavy drinking (mechanism partly via endogenous opioid modulation)",
      "Extended-release IM (Vivitrol) for OUD maintenance when adherence to daily oral dosing is difficult",
    ],
    adverseEffects: [
      "Precipitated opioid withdrawal if given while opioids still on board — must be opioid-free ~7–10 days (longer for methadone/buprenorphine)",
      "Hepatotoxicity — monitor LFTs; contraindicated in acute hepatitis or liver failure",
      "Nausea, headache, anxiety, insomnia",
      "Injection-site reactions with depot formulation",
      "Loss of opioid analgesia — patients cannot use opioids for pain while antagonized",
    ],
    boardsPearls: [
      "Naltrexone = long-acting opioid antagonist for relapse prevention (not acute overdose)",
      "vs naloxone — naloxone short-acting rescue for overdose; naltrexone maintenance therapy",
      "vs buprenorphine — buprenorphine partial agonist treats withdrawal; naltrexone requires full detox first",
      "Precipitated withdrawal if opioids still present — opposite of buprenorphine induction timing issue",
      "Also used for alcohol use disorder — ↓ craving and relapse",
      "Vivitrol = monthly IM naltrexone for OUD",
      "Contraindicated on chronic opioids or acute withdrawal — patient must be opioid-free",
      "Blocks opioid analgesia — warn before surgery or acute pain management",
    ],
    distinguishFrom: [
      "Naloxone — short-acting emergency overdose reversal (Narcan)",
      "Buprenorphine — partial μ-agonist maintenance; treats withdrawal",
      "Methadone — full μ-agonist maintenance",
      "Nalmefene — similar long-acting opioid antagonist",
      "Disulfiram — alcohol aversion therapy via acetaldehyde accumulation, not opioid blockade",
      "Acamprosate — glutamate modulator for alcohol use disorder",
    ],
    pediatrics:
      "Naltrexone is not standard in pediatric OUD; adolescent protocols exist in specialized addiction medicine. Must ensure opioid-free status before initiation to avoid precipitated withdrawal.",
  },
  {
    id: "physostigmine",
    name: "Physostigmine",
    etymology:
      "Physostigma = Calabar bean genus + -mine = amine compound suffix",
    mnemonic: "PHYS ED center, central to the community",
    aliases: ["physostigmine", "antilirium"],
    drugClass: "Reversible acetylcholinesterase inhibitor",
    mechanism:
      "Crosses blood-brain barrier; inhibits acetylcholinesterase → ↑ synaptic ACh at muscarinic and nicotinic sites.",
    indications: ["Anticholinergic (antimuscarinic) toxicity with CNS effects"],
    adverseEffects: [
      "Bradycardia, salivation, bronchorrhea, seizures",
      "Cholinergic crisis if overdosed",
      "Contraindicated in TCA overdose (may worsen cardiac conduction)",
    ],
    boardsPearls: [
      "Antidote for pure anticholinergic toxidrome: hot as a hare, dry as a bone, mad as a hatter, blind as a bat",
      "Contraindicated in QRS widening / TCA ingestion — use sodium bicarbonate instead",
      "Atropine treats peripheral cholinergic excess; physostigmine treats central anticholinergic delirium",
      "Pediatrics: accidental diphenhydramine or scopolamine ingestion — same contraindications apply",
    ],
  },
  {
    id: "heparin",
    name: "Heparin",
    etymology: "Greek hepar = liver + -in = substance suffix",
    mnemonic:
      "HEPPY hunter father holding trap with 3 bars on it (binds antithrombin III). In the cage is a foX (factor X) and a beaver (thrombin (throm-BEAVER))",
    aliases: ["heparin", "unfractionated heparin", "ufh"],
    drugClass: "Anticoagulant (indirect thrombin inhibitor)",
    mechanism:
      "Binds antithrombin III → markedly ↑ inhibition of factor Xa and thrombin (IIa).",
    indications: [
      "Acute venous thromboembolism",
      "Acute coronary syndromes",
      "Atrial fibrillation",
      "DIC (selected cases)",
    ],
    adverseEffects: [
      "Bleeding",
      "Heparin-induced thrombocytopenia (HIT)",
      "Osteoporosis (prolonged use)",
      "Hyperkalemia (suppressed aldosterone)",
    ],
    boardsPearls: [
      "Binds antithrombin III → potentiates inhibition of thrombin (IIa) and factor Xa",
      "HIT: immune-mediated anti-PF4 antibodies → thrombocytopenia + thrombosis",
      "Protamine sulfate reverses UFH (cationic protein binds acidic heparin)",
    ],
  },
  {
    id: "protamine",
    name: "Protamine",
    etymology:
      "Greek protos = first + Latin amine = nitrogen compound — strongly basic (cationic) protein isolated from fish sperm that binds acidic heparin",
    mnemonic:
      "PROTected area in forest deterring hunter (heparin) from entering",
    aliases: [
      "protamine",
      "protamine sulfate",
      "protamine sulphate",
      "protamine sulfate reversal",
      "heparin reversal agent",
      "heparin antidote",
    ],
    drugClass: "Heparin reversal agent (cationic antidote protein)",
    mechanism:
      "Positively charged protamine sulfate binds negatively charged heparin → inactive heparin–protamine complex → rapid neutralization of unfractionated heparin anticoagulant effect.",
    indications: [
      "Reversal of unfractionated heparin (UFH) after surgery or serious bleeding",
      "Heparin overdose",
      "Cardiopulmonary bypass — neutralize systemic heparin after procedure",
    ],
    adverseEffects: [
      "Hypotension and bradycardia (rapid IV infusion)",
      "Anaphylaxis — especially in prior protamine or fish allergy, NPH insulin exposure (contains protamine)",
      "Pulmonary hypertension and acute right heart failure (rare)",
      "Paradoxical anticoagulation and bleeding if excessive protamine dose",
      "Noncardiogenic pulmonary edema (rare)",
    ],
    boardsPearls: [
      "Protamine reverses UFH — cationic protein binds anionic heparin",
      "1 mg protamine neutralizes ~100 units UFH (approximate; check institutional protocol)",
      "Only partial reversal of LMWH anti-Xa activity — not reliable sole antidote for enoxaparin",
      "DOACs (apixaban, rivaroxaban) — no protamine reversal; use andexanet or PCC in selected bleeding",
      "Give slowly IV — rapid infusion → hypotension/anaphylaxis",
      "NPH insulin allergy risk — protamine in insulin preparation",
      "vs vitamin K/PCC — protamine is for heparin, not warfarin",
    ],
  },
  {
    id: "warfarin",
    name: "Warfarin",
    etymology:
      "Wisconsin Alumni Research Foundation + coumarin anticoagulant suffix; Coumadin = historic brand name from coumarin-class rodenticide derivative",
    aliases: [
      "warfarin",
      "warfarin sodium",
      "coumadin",
      "coumadin anticoagulant",
      "jantoven",
      "vitamin k antagonist warfarin",
      "oral anticoagulant warfarin",
    ],
    drugClass: "Vitamin K antagonist (oral anticoagulant)",
    mechanism:
      "Inhibits vitamin K epoxide reductase → impairs hepatic γ-carboxylation and synthesis of vitamin K–dependent factors II, VII, IX, X and anticoagulant proteins C & S.",
    indications: [
      "Atrial fibrillation stroke prevention (when DOAC not used)",
      "Mechanical heart valves (especially mitral) — warfarin required; DOACs contraindicated",
      "Venous thromboembolism treatment and long-term prevention",
      "Antiphospholipid syndrome with thrombosis (often warfarin over DOAC on boards)",
    ],
    adverseEffects: [
      "Bleeding (intracranial, GI, soft tissue)",
      "Skin necrosis days 3–8 (protein C deficiency — short t½ falls before factors II/X)",
      "Teratogenic — fetal warfarin syndrome (nasal hypoplasia, stippled epiphyses, CNS anomalies); contraindicated in pregnancy",
      "Purple toe syndrome (cholesterol microemboli)",
      "Drug and dietary interactions (CYP2C9, vitamin K–rich foods)",
    ],
    boardsPearls: [
      "Coumadin = warfarin — vitamin K antagonist monitored by INR",
      "Inhibits vitamin K epoxide reductase → ↓ factors II, VII, IX, X and proteins C & S",
      "1972 mnemonic: vitamin K–dependent clotting factors",
      "Factor VII shortest half-life → PT/INR prolongs first when starting warfarin",
      "Bridge with heparin/LMWH until therapeutic INR when initiating (overlap ~5 days)",
      "Vitamin K (phytonadione) reverses warfarin; FFP or PCC for serious bleeding",
      "Skin necrosis early in therapy → think congenital protein C (or S) deficiency",
      "Teratogenic — use LMWH in pregnancy instead",
      "Narrow therapeutic window; CYP2C9 inhibitors (amiodarone, metronidazole) and ↓ dietary vitamin K ↑ INR",
      "Mechanical mitral valve → warfarin, not DOAC",
    ],
  },
  {
    id: "apixaban",
    name: "Apixaban",
    etymology:
      "api- = factor Xa inhibitor naming element + -xaban = factor Xa inhibitor suffix",
    mnemonic: "sign saying FoXes (factor Xa) are BANNED",
    aliases: ["apixaban", "eliquis"],
    drugClass: "Direct factor Xa inhibitor (DOAC)",
    mechanism:
      "Directly inhibits factor Xa → ↓ thrombin generation without requiring antithrombin.",
    indications: [
      "Nonvalvular atrial fibrillation (stroke prevention)",
      "VTE treatment and prophylaxis",
    ],
    adverseEffects: ["Bleeding"],
    boardsPearls: [
      "Direct factor Xa inhibitor — inhibits thrombin generation without antithrombin",
      "Contraindicated with mechanical heart valves (thrombosis risk)",
      "Renally cleared — accumulation risk with impaired kidney function",
    ],
  },
  {
    id: "aripiprazole",
    name: "Aripiprazole",
    etymology:
      "Ari- (proprietary prefix) + pip- (piperazine ring) + -prazole (azole heterocycle naming element) — atypical antipsychotic with unique partial dopamine agonism",
    mnemonic:
      "Sign in art museum saying 'quiet please, only whispering is APPROPRIATE'",
    aliases: [
      "aripiprazole",
      "abilify",
      "aripiprazole oral",
      "aripiprazole tablets",
    ],
    drugClass:
      "Second-generation (atypical) antipsychotic; dopamine-serotonin system stabilizer",
    mechanism:
      "Partial agonist at dopamine D2 and serotonin 5-HT1A receptors; antagonist at 5-HT2A receptors — D2 partial agonism provides antipsychotic effect with lower risk of hyperprolactinemia and extrapyramidal symptoms than full D2 antagonists; 5-HT2A antagonism contributes to atypical profile.",
    indications: [
      "Schizophrenia and schizoaffective disorder",
      "Bipolar I disorder — acute mania/mixed episodes and maintenance",
      "Major depressive disorder — adjunct to antidepressants",
      "Autism spectrum disorder — irritability (aggression, self-injury, tantrums) in children and adolescents",
      "Tourette disorder (selected pediatric/adult use)",
    ],
    adverseEffects: [
      "Akathisia and activation (anxiety, insomnia) — common early effect of partial D2 agonism",
      "Headache, nausea",
      "Less weight gain and metabolic dysfunction than clozapine/olanzapine (generally)",
      "Lower hyperprolactinemia risk than risperidone (partial agonist at D2)",
      "Extrapyramidal symptoms possible but less than typical antipsychotics",
      "Neuroleptic malignant syndrome (all antipsychotics)",
      "Orthostatic hypotension (mild, dose-dependent)",
    ],
    boardsPearls: [
      "Aripiprazole = partial D2 agonist + 5-HT2A antagonist — unique among many antipsychotics",
      "D2 partial agonist → antipsychotic efficacy with less hyperprolactinemia and EPS than full blockers",
      "Akathisia is classic early side effect — boards vignette clue",
      "Second-generation antipsychotic — lower EPS than haloperidol; generally less metabolic toxicity than olanzapine/clozapine",
      "Adjunct for MDD when SSRI alone insufficient",
      "Pediatric autism irritability — FDA-approved indication with weight/metabolic monitoring",
      "vs haloperidol — aripiprazole partial D2 agonist; haloperidol full D2 antagonist with more EPS",
    ],
  },
  {
    id: "rivaroxaban",
    name: "Rivaroxaban",
    etymology:
      "riva- = factor Xa inhibitor naming element + -xaban = factor Xa inhibitor suffix",
    mnemonic: "sign saying FoXes (factor Xa) are BANNED",
    aliases: ["rivaroxaban", "xarelto"],
    drugClass: "Direct factor Xa inhibitor (DOAC)",
    mechanism:
      "Directly inhibits factor Xa → ↓ thrombin generation without requiring antithrombin.",
    indications: [
      "Nonvalvular atrial fibrillation (stroke prevention)",
      "VTE treatment and prophylaxis (including post-orthopedic surgery)",
    ],
    adverseEffects: ["Bleeding", "GI upset"],
    boardsPearls: [
      "Direct factor Xa inhibitor — once-daily dosing (food ↑ absorption)",
      "Contraindicated with mechanical heart valves",
      "Renally cleared — dose adjustment with impaired kidney function",
    ],
  },
  {
    id: "dabigatran",
    name: "Dabigatran",
    etymology:
      "dabi- = thrombin-inhibitor naming element + -gatran = direct thrombin inhibitor suffix",
    mnemonic: "GATOR dabbing eating beavers (thrombin)",
    aliases: ["dabigatran", "pradaxa"],
    drugClass: "Direct thrombin inhibitor (DOAC)",
    mechanism:
      "Directly inhibits thrombin (factor IIa) → prevents fibrin formation.",
    indications: [
      "Nonvalvular atrial fibrillation (stroke prevention)",
      "VTE treatment",
    ],
    adverseEffects: ["Bleeding", "Dyspepsia"],
    boardsPearls: [
      "Only oral direct thrombin inhibitor among DOACs",
      "Reversal agent: idarucizumab (Fab fragment)",
      "Contraindicated with mechanical heart valves",
    ],
  },
  {
    id: "lmwh",
    name: "Low-Molecular-Weight Heparin (LMWH)",
    etymology:
      "low molecular weight = smaller chains + heparin = liver-derived anticoagulant name",
    mnemonic:
      "HEPPY hunter daughter (smaller) holding smaller cage (foX in it, but no thrombeaver = factor Xa only)",
    aliases: [
      "lmwh",
      "low molecular weight heparin",
      "low-molecular-weight heparin",
    ],
    drugClass: "Anticoagulant (indirect factor Xa inhibitor)",
    mechanism:
      "Short heparin chains bind antithrombin III → preferential inhibition of factor Xa over thrombin (higher anti-Xa:anti-IIa ratio than unfractionated heparin).",
    indications: [
      "VTE treatment and prophylaxis",
      "Acute coronary syndromes",
      "Bridging anticoagulation",
    ],
    adverseEffects: [
      "Bleeding",
      "Heparin-induced thrombocytopenia (less common than with UFH)",
      "Injection-site hematoma",
    ],
    boardsPearls: [
      "LMWH (e.g., enoxaparin, dalteparin) — mainly anti-Xa activity; subcutaneous, predictable PK",
      "Renally cleared — avoid or reduce dose if CrCl <30",
      "Protamine only partially reverses anti-Xa effect",
      "UFH inhibits Xa and IIa more equally; LMWH has less anti-IIa activity",
    ],
  },
  {
    id: "enoxaparin",
    name: "Enoxaparin",
    etymology:
      "enoxa- = low-molecular-weight heparin naming element + -parin = heparin-like anticoagulant suffix",
    aliases: ["enoxaparin", "lovenox"],
    drugClass: "Low-molecular-weight heparin (LMWH)",
    mechanism:
      "Binds antithrombin III → preferentially inhibits factor Xa over thrombin (higher anti-Xa:anti-IIa ratio than UFH).",
    indications: [
      "VTE treatment and prophylaxis",
      "Acute coronary syndromes",
      "Bridging anticoagulation",
    ],
    adverseEffects: [
      "Bleeding",
      "Heparin-induced thrombocytopenia (HIT, less common than UFH)",
      "Injection-site hematoma",
    ],
    boardsPearls: [
      "LMWH — mainly anti-Xa activity; subcutaneous dosing, predictable PK (no routine monitoring)",
      "Renally cleared — avoid or reduce dose if CrCl <30",
      "Protamine partially reverses anti-Xa effect (less complete than for UFH)",
      "HIT still possible — switch to argatroban or fondaparinux if suspected",
    ],
  },
  {
    id: "fondaparinux",
    name: "Fondaparinux",
    etymology:
      "fonda- = synthetic pentasaccharide naming element + -parinux = heparin-like Xa inhibitor suffix",
    mnemonic:
      "FIDO with PAIR of foXES in forest carrying 2 cages with antithrombin 3 cage lines + a foX (Xa) in each)",
    aliases: ["fondaparinux", "arixtra"],
    drugClass: "Synthetic factor Xa inhibitor",
    mechanism:
      "Synthetic pentasaccharide that binds antithrombin III → selective factor Xa inhibition (no direct thrombin inhibition).",
    indications: [
      "VTE prophylaxis and treatment",
      "HIT (alternative anticoagulant when heparin contraindicated)",
    ],
    adverseEffects: ["Bleeding", "Injection-site reactions"],
    boardsPearls: [
      "Synthetic pentasaccharide — selective anti-Xa without anti-IIa activity",
      "Safe in HIT (no PF4-heparin complex formation)",
      "Renally cleared — contraindicated if CrCl <30",
      "No protamine reversal — long half-life",
    ],
  },
  {
    id: "clopidogrel",
    name: "Clopidogrel",
    etymology:
      "clopido- = thienopyridine naming element + -grel = platelet P2Y12 inhibitor suffix",
    aliases: ["clopidogrel", "plavix"],
    drugClass: "P2Y12 ADP receptor antagonist (thienopyridine)",
    mechanism:
      "Irreversible P2Y12 ADP receptor blockade on platelets → ↓ GPIIb/IIIa activation and platelet aggregation.",
    indications: [
      "Acute coronary syndrome",
      "Post-PCI stent thrombosis prevention",
      "Secondary stroke prevention",
      "Peripheral arterial disease",
    ],
    adverseEffects: [
      "Bleeding",
      "Thrombotic thrombocytopenic purpura (rare)",
      "Rash, diarrhea",
    ],
    boardsPearls: [
      "Prodrug — requires CYP2C19 activation; poor metabolizers have ↓ efficacy",
      "Irreversible P2Y12 blockade — effect lasts platelet lifespan (~7–10 days)",
      "Combined with aspirin in ACS/PCI (dual antiplatelet therapy)",
      "Omeprazole may ↓ activation via CYP2C19 inhibition (clinical significance debated)",
    ],
  },
  {
    id: "ticagrelor",
    name: "Ticagrelor",
    etymology:
      "tica- = triazolotriazine naming element + -grelor = P2Y12 inhibitor suffix",
    aliases: ["ticagrelor", "brilinta"],
    drugClass: "P2Y12 ADP receptor antagonist (cyclopentyltriazolopyrimidine)",
    mechanism:
      "Reversible, noncompetitive P2Y12 ADP receptor blockade → ↓ platelet aggregation.",
    indications: [
      "Acute coronary syndrome",
      "Post-PCI (dual antiplatelet therapy with aspirin)",
    ],
    adverseEffects: [
      "Bleeding",
      "Dyspnea (common, usually benign)",
      "Bradycardia (transient)",
    ],
    boardsPearls: [
      "Reversible P2Y12 inhibitor — faster onset/offset than clopidogrel",
      "Active drug (not a prodrug) — no CYP2C19 dependence",
      "Twice-daily dosing; avoid >100 mg/day aspirin (↓ efficacy)",
    ],
  },
  {
    id: "prasugrel",
    name: "Prasugrel",
    etymology:
      "prasu- = thienopyridine naming element + -grel = platelet P2Y12 inhibitor suffix",
    aliases: ["prasugrel", "effient"],
    drugClass: "P2Y12 ADP receptor antagonist (thienopyridine)",
    mechanism:
      "Irreversible P2Y12 ADP receptor blockade → more potent and faster-acting than clopidogrel.",
    indications: ["Acute coronary syndrome undergoing PCI"],
    adverseEffects: [
      "Bleeding (higher than clopidogrel)",
      "Thrombotic thrombocytopenic purpura (rare)",
    ],
    boardsPearls: [
      "More potent thienopyridine than clopidogrel — faster onset",
      "Contraindicated with prior stroke/TIA (↑ ICH risk)",
      "Contraindicated if age ≥75 or weight <60 kg (bleeding risk)",
    ],
  },
  {
    id: "eptifibatide",
    name: "Eptifibatide",
    etymology:
      "epti- = seven-residue peptide naming element + -fibatide = fibrinogen-receptor inhibitor suffix",
    aliases: ["eptifibatide", "integrilin"],
    drugClass: "Glycoprotein IIb/IIIa inhibitor",
    mechanism:
      "Blocks fibrinogen binding to GPIIb/IIIa receptor on activated platelets → inhibits final common pathway of platelet aggregation.",
    indications: [
      "High-risk ACS undergoing PCI",
      "PCI with glycoprotein IIb/IIIa inhibitor bailout",
    ],
    adverseEffects: ["Bleeding (major risk)", "Thrombocytopenia"],
    boardsPearls: [
      "Blocks final common pathway of platelet aggregation (GPIIb/IIIa)",
      "IV use only — short half-life; used in cath lab setting",
      "Contraindicated with severe thrombocytopenia or active bleeding",
      "Abciximab and tirofiban are other GPIIb/IIIa inhibitors",
    ],
  },
  {
    id: "cilostazol",
    name: "Cilostazol",
    etymology:
      "cilo- = quinolinone naming element + -stazol = PDE inhibitor suffix",
    aliases: ["cilostazol", "pletal"],
    drugClass: "Phosphodiesterase-3 inhibitor / antiplatelet agent",
    mechanism:
      "Inhibits PDE-3 → ↑ cAMP in platelets and vascular smooth muscle → antiplatelet effect and vasodilation.",
    indications: [
      "Intermittent claudication (peripheral arterial disease)",
      "Secondary stroke prevention (selected patients)",
    ],
    adverseEffects: [
      "Headache, diarrhea, palpitations",
      "Contraindicated in heart failure (PDE-3 inhibitors ↑ mortality in HF)",
    ],
    boardsPearls: [
      "PDE-3 inhibitor — antiplatelet + vasodilator for claudication",
      "Contraindicated in heart failure (same class as milrinone — ↑ mortality)",
      "Improves walking distance in PAD; not first-line for ACS",
    ],
  },
  {
    id: "milrinone",
    name: "Milrinone",
    etymology:
      "mil- = milrinone proprietary stem + -inone = inodilator (inotropic + vasodilator) suffix",
    mnemonic:
      "Poster with MILLION people rallying for a CAMPaign (cAMP breakdown prevention) in the school dance",
    aliases: [
      "milrinone",
      "milrinone lactate",
      "primacor",
      "pde-3 inhibitor milrinone",
      "phosphodiesterase-3 inhibitor milrinone",
    ],
    drugClass: "Phosphodiesterase-3 inhibitor / inodilator",
    mechanism:
      "Selective PDE-3 inhibition in cardiomyocytes and vascular smooth muscle → ↓ cAMP degradation → ↑ intracellular cAMP → enhanced Ca²⁺ influx and contractility (inotropy) plus vasodilation (afterload reduction).",
    indications: [
      "Acute decompensated heart failure with low cardiac output (short-term IV inotrope)",
      "Cardiogenic shock bridge when inotropic support needed",
      "Pulmonary hypertension with RV failure in selected perioperative/ICU settings",
    ],
    adverseEffects: [
      "Hypotension from vasodilation",
      "Arrhythmias (ventricular ectopy, tachycardia)",
      "Thrombocytopenia with prolonged infusion",
      "Chronic oral PDE-3 inhibitors ↑ mortality in heart failure — milrinone is short-term IV only",
    ],
    boardsPearls: [
      "PDE-3 inhibitor → ↑ cAMP in heart → inotropy + vasodilation (inodilator)",
      "Acute HF/cardiogenic shock — IV milrinone when inotropic support needed",
      "Same PDE-3 class as cilostazol — chronic oral PDE-3 inhibitors contraindicated in HF (↑ mortality)",
      "vs dobutamine — dobutamine is β₁ agonist (Gs/cAMP); milrinone bypasses receptor via PDE inhibition",
      "vs digoxin — milrinone ↑ cAMP; digoxin ↑ Ca²⁺ via Na⁺/K⁺-ATPase inhibition",
    ],
  },
  {
    id: "inamrinone",
    name: "Inamrinone",
    etymology:
      "ina- = inamrinone proprietary stem + -m- + -rinone = bipyridine inodilator suffix — former USAN name for amrinone",
    aliases: [
      "inamrinone",
      "amrinone",
      "amrinone lactate",
      "inocor",
      "pde-3 inhibitor inamrinone",
      "phosphodiesterase-3 inhibitor inamrinone",
    ],
    drugClass: "Phosphodiesterase-3 inhibitor / inodilator",
    mechanism:
      "Nonselective PDE-3 inhibition in cardiomyocytes and vascular smooth muscle → ↓ cAMP degradation → ↑ intracellular cAMP → enhanced Ca²⁺ influx and contractility (positive inotropy) plus arteriolar vasodilation (afterload reduction) — predecessor to milrinone in the same drug class.",
    indications: [
      "Short-term IV inotropic support in acute decompensated heart failure (historical; largely replaced by milrinone)",
      "Cardiogenic shock bridge when inotropic support needed",
    ],
    adverseEffects: [
      "Hypotension from vasodilation",
      "Arrhythmias (ventricular ectopy, tachycardia)",
      "Thrombocytopenia",
      "GI upset, hepatotoxicity (more than milrinone)",
      "Chronic oral PDE-3 inhibitors ↑ mortality in heart failure — acute IV use only",
    ],
    boardsPearls: [
      "Inamrinone = amrinone = PDE-3 inhibitor inodilator (same class as milrinone)",
      "↑ cAMP in heart → inotropy + vasodilation",
      "vs milrinone — milrinone is more selective PDE-3 inhibitor with better tolerability; largely supplanted amrinone",
      "vs dobutamine — dobutamine is β₁ agonist; inamrinone bypasses receptor via PDE inhibition",
      "Chronic oral PDE-3 inhibition contraindicated in HF (↑ mortality) — same class warning as milrinone/cilostazol context",
      "Thrombocytopenia — class adverse effect of PDE-3 inhibitors",
    ],
  },
  {
    id: "acetaminophen",
    name: "Acetaminophen",
    etymology:
      "acetyl = CH3CO group + amino = nitrogen group + phenol = benzene-OH",
    mnemonic: "ICY medicine spray on assistant coach (inhibits COX-2)",
    aliases: [
      "acetaminophen",
      "paracetamol",
      "tylenol",
      "apap",
      "n-acetyl-p-aminophenol",
    ],
    drugClass: "Analgesic / antipyretic",
    mechanism:
      "Centrally acting analgesic and antipyretic; inhibits prostaglandin synthesis in the CNS (weak peripheral COX inhibition). Exact mechanism incompletely defined — may involve COX-3, serotonergic pathways, and endocannabinoid system.",
    indications: [
      "Mild-to-moderate pain",
      "Fever",
      "Osteoarthritis (first-line analgesic when NSAIDs contraindicated)",
      "Preferred analgesic in pregnancy (short-term, therapeutic doses)",
    ],
    adverseEffects: [
      "Hepatotoxicity and acute liver failure in overdose (NAPQI metabolite depletes glutathione)",
      "Chronic high-dose use — hepatotoxicity even without single massive overdose",
      "Generally minimal GI, renal, and platelet effects at therapeutic doses",
    ],
    boardsPearls: [
      "Not an NSAID — no significant anti-inflammatory effect; does not inhibit platelet aggregation",
      "Overdose antidote: N-acetylcysteine (replenishes glutathione) — most effective within 8–10 h",
      "Max ~4 g/day in adults (lower in liver disease, alcohol use, malnutrition)",
      "Rumack-Matthew nomogram guides NAC treatment after acute ingestion",
      "vs ibuprofen — acetaminophen safer for GI/renal/platelet issues but hepatotoxic in overdose",
      "Peds: weight-based dosing; single most common cause of pediatric drug overdose",
    ],
  },
  {
    id: "nsaid",
    name: "NSAID",
    etymology: "NSAID = nonsteroidal anti-inflammatory drug",
    aliases: [
      "nsaid",
      "nonsteroidal anti-inflammatory drug",
      "non-steroidal anti-inflammatory drug",
    ],
    drugClass: "Nonsteroidal anti-inflammatory drug (NSAID)",
    mechanism:
      "Inhibits cyclooxygenase (COX) → ↓ prostaglandin and thromboxane A₂ synthesis → analgesic, antipyretic, anti-inflammatory effects; COX-1 inhibition also ↓ platelet aggregation and protects gastric mucosa.",
    indications: [
      "Pain, fever, inflammation (arthritis, dysmenorrhea, headache)",
      "Aspirin at low dose used for antiplatelet effect (irreversible COX-1 inhibition)",
    ],
    adverseEffects: [
      "GI bleeding and peptic ulcer disease (↓ protective PGE₂)",
      "Renal insufficiency (afferent arteriole vasoconstriction when prostaglandins blunted)",
      "Hypertension, fluid retention",
      "Cardiovascular thrombotic risk with chronic use (except low-dose aspirin)",
    ],
    boardsPearls: [
      "COX-1: platelets, gastric mucosa; COX-2: inflamed tissue — selective COX-2 inhibitors ↓ GI ulcer risk but ↑ CV risk",
      "Aspirin irreversibly acetylates COX-1; other NSAIDs reversibly inhibit COX",
      "NSAIDs ↓ renal blood flow — avoid in CKD, heart failure, dehydration",
      "Combine with PPI if GI risk; avoid NSAIDs in active PUD",
    ],
  },
  {
    id: "naproxen",
    name: "Naproxen",
    etymology:
      "naphtyl = fused aromatic ring + propionic acid = NSAID acid core",
    mnemonic: 'baseball cam saying "aPPROXimately 110mph"',
    aliases: [
      "naproxen",
      "aleve",
      "naprosyn",
      "naproxen sodium",
      "anaprox",
      "naproxens",
    ],
    drugClass: "NSAID",
    mechanism:
      "Reversibly inhibits COX-1 and COX-2 → ↓ prostaglandin synthesis → analgesic, antipyretic, anti-inflammatory effects; COX-1 inhibition also ↓ thromboxane A₂.",
    indications: [
      "Pain, fever, inflammation (arthritis, dysmenorrhea)",
      "Not used as primary antiplatelet agent",
    ],
    adverseEffects: [
      "GI bleeding and peptic ulcer disease",
      "Renal insufficiency (afferent arteriole vasoconstriction)",
      "Hypertension, fluid retention",
      "Cardiovascular risk with chronic use",
    ],
    boardsPearls: [
      "NSAID — reversible COX inhibition (unlike aspirin’s irreversible COX-1 blockade)",
      "↑ cardiovascular thrombotic risk with chronic NSAID use",
      "Avoid in CKD, heart failure, active GI bleeding",
      "Pediatrics: avoid in dehydration (renal toxicity); not for fever in viral illness if aspirin alternatives preferred",
    ],
  },
  {
    id: "ibuprofen",
    name: "Ibuprofen",
    etymology: "iso-butyl = side chain + propionic acid = NSAID acid core",
    aliases: ["ibuprofen", "advil", "motrin", "nuprin"],
    drugClass: "NSAID",
    mechanism:
      "Reversibly inhibits COX-1 and COX-2 → ↓ prostaglandin and thromboxane A₂ synthesis → analgesic, antipyretic, and anti-inflammatory effects.",
    indications: [
      "Pain, fever, inflammation (arthritis, dysmenorrhea, headache)",
      "Acute gout flares (with colchicine or corticosteroids)",
      "Patent ductus arteriosus closure in premature infants",
      "Juvenile idiopathic arthritis",
    ],
    adverseEffects: [
      "GI bleeding and peptic ulcer disease",
      "Renal insufficiency (↓ prostaglandin-mediated afferent arteriole dilation)",
      "Hypertension, fluid retention",
      "Cardiovascular thrombotic risk with chronic use",
      "Aplastic anemia and interstitial nephritis (rare idiosyncratic)",
    ],
    boardsPearls: [
      "NSAID — anti-inflammatory unlike acetaminophen; reversible COX inhibition (unlike aspirin)",
      "First-line with colchicine/steroids for acute gout; also used to close PDA in prematurity",
      "Avoid in CKD, heart failure, active PUD, third trimester (ductus closure risk in fetus)",
      "vs acetaminophen — ibuprofen has GI/renal/platelet risks but anti-inflammatory for arthritis",
      "Peds: weight-based dosing; avoid in dehydration; do not confuse with aspirin (Reye syndrome)",
    ],
  },
  {
    id: "indomethacin",
    name: "Indomethacin",
    etymology:
      "indole = bicyclic aromatic ring core + meth- = methyl + -acin = NSAID/acetic acid suffix",
    mnemonic: 'baseball fan with sign saying "don\'t mess with INDIgo sox"',
    aliases: ["indomethacin", "indometacin", "indocin"],
    drugClass: "NSAID",
    mechanism:
      "Nonselective COX inhibitor → ↓ prostaglandin synthesis → anti-inflammatory, analgesic, antipyretic effects; ↓ PGE₂ closes patent ductus arteriosus in premature infants.",
    indications: [
      "Patent ductus arteriosus closure in premature infants",
      "Acute gout attack",
      "Inflammatory arthritis (ankylosing spondylitis, osteoarthritis)",
      "Tocolysis in preterm labor (selected cases — fetal ductus risk)",
    ],
    adverseEffects: [
      "GI bleeding and peptic ulcer disease",
      "Renal insufficiency and ↓ renal blood flow (especially neonates and dehydration)",
      "Headache and vertigo (common with indomethacin)",
      "Premature fetal ductus closure if used in third trimester",
      "Bleeding, oliguria, intestinal perforation in neonates (PDA treatment monitoring)",
    ],
    boardsPearls: [
      "Indomethacin closes PDA in premature infants by ↓ PGE₂ — opposite of alprostadil (PGE₁) which keeps ductus open",
      "Ductal-dependent cyanotic lesions need prostaglandin infusion until surgery; indomethacin contraindicated",
      "Ibuprofen also closes PDA in prematurity — similar NSAID mechanism",
      "Classic NSAID risks: GI ulcer, renal afferent vasoconstriction, avoid in CKD/HF/dehydration",
      "Acute gout — NSAIDs (indomethacin historically) with colchicine or steroids",
      "NSAIDs blunt loop diuretic natriuresis — avoid combination when possible",
    ],
  },
  {
    id: "aspirin",
    name: "Aspirin",
    etymology: "a- = acetyl + Spiraea = meadowsweet plant + -in = drug suffix",
    mnemonic:
      "ASA umpire on the baseball team permanently ejecting (irreversible)",
    aliases: ["aspirin", "aspirin (asa)", "asa", "acetylsalicylic acid"],
    drugClass: "NSAID / antiplatelet agent",
    mechanism:
      "Irreversibly inhibits cyclooxygenase (COX-1 >> COX-2) → ↓ thromboxane A₂ synthesis → inhibits platelet aggregation; at higher doses also ↓ prostaglandins → analgesic, antipyretic, anti-inflammatory effects.",
    indications: [
      "Acute coronary syndrome (antiplatelet)",
      "Secondary prevention of MI, stroke, and cardiovascular events",
      "Kawasaki disease (with IVIG)",
      "Analgesia, fever, inflammation (higher doses)",
    ],
    adverseEffects: [
      "GI bleeding and peptic ulcer disease",
      "Bleeding (prolonged platelet dysfunction ~7–10 days)",
      "Tinnitus and salicylate toxicity (high doses)",
      "Reye syndrome in children with viral illness",
      "Asthma exacerbation (aspirin-exacerbated respiratory disease)",
    ],
    boardsPearls: [
      "Irreversible COX-1 inhibition → antiplatelet effect lasts platelet lifespan (~7–10 days)",
      "Contraindicated in children with febrile viral illness (Reye syndrome)",
      "Low-dose: antiplatelet; high-dose: analgesic/antipyretic/anti-inflammatory",
      "Pediatrics: avoid for fever in varicella/influenza; used in Kawasaki disease",
    ],
  },
  {
    id: "biguanides",
    name: "Biguanide",
    etymology:
      "bi- = two + guanidine = iminourea nitrogenous base — class of compounds with two linked guanidine groups; metformin is the major antidiabetic biguanide",
    aliases: [
      "biguanide",
      "biguanides",
      "biguanide drug",
      "biguanide drugs",
      "biguanide class",
    ],
    drugClass: "Biguanide (oral antidiabetic class)",
    mechanism:
      "Metformin (primary agent) ↓ hepatic gluconeogenesis, improves peripheral insulin sensitivity, and activates AMPK — does not stimulate insulin secretion; proguanil (antimalarial biguanide) is a dihydrofolate reductase inhibitor prodrug with distinct antimicrobial mechanism.",
    indications: [
      "Type 2 diabetes mellitus — metformin first-line oral agent",
      "PCOS — metformin for insulin resistance and ovulatory dysfunction",
      "Prediabetes — metformin for prevention in selected high-risk adults",
      "Malaria prophylaxis — proguanil component of atovaquone-proguanil (Malarone)",
    ],
    adverseEffects: [
      "GI upset — nausea, diarrhea (metformin; dose-related)",
      "Lactic acidosis — metformin (rare; renal impairment, contrast, hypoxia); phenformin withdrawn for this",
      "Vitamin B12 deficiency — chronic metformin use",
      "Metformin does not cause hypoglycemia as monotherapy",
    ],
    boardsPearls: [
      "Biguanides — metformin is boards-favorite; first-line T2DM after lifestyle",
      "Metformin ↓ hepatic gluconeogenesis + ↑ insulin sensitivity; no insulin secretion",
      "Contraindicated eGFR <30 — lactic acidosis risk",
      "vs sulfonylureas — biguanides do not close K_ATP channels; no hypoglycemia alone",
      "vs proguanil — same chemical class name but proguanil is antimalarial (DHFR), not antidiabetic",
      "Phenformin — withdrawn biguanide; lactic acidosis risk higher than metformin",
    ],
  },
  {
    id: "metformin",
    name: "Metformin",
    etymology:
      "met- = methyl + form = from biguanide/formamidine chemistry + -in = drug suffix",
    mnemonic: "kid in 2nd grade giving a METaphor (biguanide)",
    aliases: ["metformin"],
    drugClass: "Biguanide",
    mechanism:
      "↓ hepatic gluconeogenesis and improves peripheral insulin sensitivity; does not stimulate insulin secretion.",
    indications: ["Type 2 diabetes mellitus", "PCOS", "Prediabetes"],
    adverseEffects: [
      "GI upset (nausea, diarrhea)",
      "Lactic acidosis (rare, especially with renal failure)",
      "Vitamin B12 deficiency (chronic use)",
    ],
    boardsPearls: [
      "↓ hepatic gluconeogenesis; does not stimulate insulin secretion",
      "Contraindicated in eGFR <30 (lactic acidosis risk)",
      "Does not cause hypoglycemia as monotherapy",
    ],
  },
  {
    id: "insulin",
    name: "Insulin",
    etymology: "Latin insula = island; named for pancreatic islets",
    aliases: ["insulin"],
    drugClass: "Hormone / hypoglycemic agent",
    mechanism:
      "Binds insulin receptor → promotes glucose uptake, glycogenesis, lipogenesis; inhibits gluconeogenesis and lipolysis.",
    indications: [
      "Type 1 diabetes mellitus",
      "Type 2 diabetes (when oral agents insufficient)",
      "Hyperkalemia (with glucose)",
      "Diabetic ketoacidosis / hyperosmolar hyperglycemic state",
    ],
    adverseEffects: [
      "Hypoglycemia (most serious)",
      "Weight gain",
      "Lipohypertrophy at injection sites",
      "Hypokalemia (insulin drives K⁺ intracellularly during DKA correction)",
    ],
    boardsPearls: [
      "Drives K⁺ intracellularly — given with glucose for hyperkalemia",
      "β-blockers mask hypoglycemia symptoms (tachycardia, tremor)",
      "Formulations differ by onset and duration (rapid, NPH, glargine, etc.)",
    ],
  },
  {
    id: "insulin-glargine",
    name: "Insulin Glargine",
    etymology:
      "Latin insula = island + glycine/arginine substitutions in long-acting analog",
    aliases: [
      "insulin glargine",
      "glargine",
      "glargine insulin",
      "lantus",
      "basaglar",
    ],
    drugClass: "Long-acting insulin analog (basal)",
    mechanism:
      "Insulin analog with amino acid substitutions → forms microprecipitates at the injection site after subcutaneous administration → slow, prolonged absorption with relatively peakless basal insulin effect over ~24 hours.",
    indications: [
      "Basal glucose control in type 1 and type 2 diabetes mellitus",
      "Once-daily background insulin paired with prandial rapid-acting insulin or oral agents",
    ],
    adverseEffects: [
      "Hypoglycemia (especially nocturnal if dose excessive)",
      "Weight gain",
      "Injection-site reactions and lipohypertrophy",
    ],
    boardsPearls: [
      "Long-acting basal insulin — once daily, relatively peakless profile (~24 h duration)",
      "vs NPH — glargine has flatter pharmacokinetics; NPH has more pronounced peak and often BID dosing",
      "vs rapid insulin (lispro, aspart) — glargine is basal, not meal-time",
      "Do not mix with other insulins in the same syringe",
      "Peds: basal insulin in type 1 diabetes; same hypoglycemia precautions and weight-based dosing",
    ],
  },
  {
    id: "levothyroxine",
    name: "Levothyroxine",
    etymology: "levo- = left-handed isomer + thyroxine = thyroid hormone T4",
    aliases: ["levothyroxine", "synthroid"],
    drugClass: "Synthetic T4 (thyroid hormone)",
    mechanism:
      "Peripheral conversion to T3 → binds nuclear receptors → regulates metabolic gene transcription.",
    indications: [
      "Hypothyroidism",
      "Thyroid cancer suppression therapy",
      "Myxedema coma",
    ],
    adverseEffects: [
      "Symptoms of hyperthyroidism if overdosed (palpitations, weight loss, heat intolerance)",
      "Atrial fibrillation in elderly if over-replaced",
    ],
    boardsPearls: [
      "T4 prodrug → peripheral conversion to active T3",
      "Many drug interactions (Ca²⁺, Fe, PPIs ↓ absorption)",
      "Pregnancy ↑ thyroid hormone requirements; TSH guides adequacy",
    ],
  },
  {
    id: "liothyronine",
    name: "Liothyronine",
    etymology:
      "lio- (thyroid hormone naming prefix) + tri- = three + iodine + -ine = hormone suffix — synthetic L-triiodothyronine (T3)",
    aliases: [
      "liothyronine",
      "l-t3",
      "lt3",
      "t3 hormone replacement",
      "synthetic t3",
      "triiodothyronine",
      "cytomel",
    ],
    drugClass: "Synthetic T3 (thyroid hormone)",
    mechanism:
      "Active thyroid hormone — binds nuclear thyroid hormone receptors (TRα/TRβ) → alters gene transcription → ↑ basal metabolic rate, oxygen consumption, and thermogenesis; does not require peripheral deiodination (unlike T4).",
    indications: [
      "Myxedema coma — often combined with IV levothyroxine for rapid restoration of euthyroid state",
      "Severe hypothyroidism when faster T3 effect needed (selected cases)",
      "Adjunct thyroid hormone replacement when T4 alone insufficient (rare; endocrine specialist use)",
      "Thyroid hormone suppression testing (historical; largely replaced by rhTSH)",
    ],
    adverseEffects: [
      "Symptoms of hyperthyroidism if overdosed — palpitations, tremor, weight loss, heat intolerance",
      "Atrial fibrillation and angina in elderly or cardiac disease if excessive dosing",
      "Bone loss with chronic overtreatment",
    ],
    boardsPearls: [
      "Liothyronine = synthetic T3 — biologically active thyroid hormone (T4 is prodrug → T3)",
      "Faster onset and shorter half-life than levothyroxine (T4)",
      "Myxedema coma — IV levothyroxine ± liothyronine + hydrocortisone + supportive care",
      "vs levothyroxine — T4 converted peripherally by 5′-deiodinase to T3; liothyronine skips this step",
      "T3 has greater β-adrenergic sensitivity — more arrhythmia risk if overdosed",
      "Routine hypothyroidism maintenance usually T4 (levothyroxine) alone — more stable levels",
    ],
  },
  {
    id: "prednisone",
    name: "Prednisone",
    etymology: "pred- = corticosteroid naming element + -one = ketone suffix",
    mnemonic: "STONE henge (-sone suffix for glucocorticoids)",
    aliases: ["prednisone"],
    drugClass: "Glucocorticoid",
    mechanism:
      "Binds glucocorticoid receptor → alters gene transcription → anti-inflammatory, immunosuppressive, and metabolic effects.",
    indications: [
      "Autoimmune and inflammatory disorders",
      "Asthma/COPD exacerbations",
      "Adrenal insufficiency",
      "Transplant rejection",
      "Allergic reactions",
    ],
    adverseEffects: [
      "Cushingoid features, hyperglycemia, hypertension",
      "Osteoporosis, avascular necrosis",
      "Immunosuppression, poor wound healing",
      "Adrenal suppression with prolonged use",
    ],
    boardsPearls: [
      "Taper after chronic use to avoid adrenal crisis",
      "Worsens infections; can mask fever",
      "Hyperglycemia and psychosis are classic acute effects",
    ],
  },
  {
    id: "corticosteroids",
    name: "Corticosteroid",
    etymology:
      "Latin cortex = bark/outer adrenal layer + steroid = sterol-like compound",
    aliases: [
      "corticosteroid",
      "glucocorticoid",
      "systemic corticosteroids",
      "systemic glucocorticoids",
      "steroid",
    ],
    drugClass: "Drug class",
    mechanism:
      "Bind intracellular glucocorticoid receptor → translocate to nucleus → alter gene transcription → ↓ inflammatory cytokines (IL-1, IL-6, TNF-α), ↓ phospholipase A₂, stabilize lysosomal membranes, ↓ leukocyte migration, and suppress cell-mediated immunity.",
    indications: [
      "Autoimmune and inflammatory diseases (RA, lupus, IBD, vasculitis)",
      "Asthma/COPD exacerbations; allergic reactions",
      "Adrenal insufficiency replacement (hydrocortisone)",
      "Transplant rejection and immunosuppression (with calcineurin inhibitors)",
      "Cerebral edema (dexamethasone); croup, preterm lung maturity (dexamethasone)",
      "Inhaled corticosteroids — chronic asthma maintenance (fluticasone, budesonide)",
    ],
    adverseEffects: [
      "Cushingoid facies, moon facies, buffalo hump, striae, weight gain",
      "Hyperglycemia, hypertension, hypokalemia, osteoporosis, avascular necrosis",
      "Immunosuppression, impaired wound healing, cataracts, glaucoma",
      "Adrenal suppression (HPA axis) with chronic use — adrenal crisis if stopped abruptly",
      "Psychiatric effects (mania, psychosis), mood changes",
      "Peptic ulcer disease risk (especially with NSAIDs)",
    ],
    boardsPearls: [
      "Examples: hydrocortisone (most mineralocorticoid activity), prednisone/prednisolone, methylprednisolone, dexamethasone (most potent, no mineralocorticoid activity)",
      "Taper after >2–3 weeks chronic use — exogenous steroids suppress ACTH → adrenal atrophy",
      "Stress-dose steroids needed perioperatively if chronic use (prevent adrenal crisis)",
      "Inhaled/topical forms ↓ systemic side effects but still suppress HPA at high doses",
      "Dexamethasone crosses BBB well — cerebral edema, meningitis adjunct",
      "vs anabolic androgens — corticosteroids are anti-inflammatory glucocorticoids, not testosterone analogs",
    ],
  },
  {
    id: "fluticasone",
    name: "Fluticasone",
    etymology:
      "fluorinated corticosteroid synthetic naming + -asone = glucocorticoid suffix",
    aliases: [
      "fluticasone",
      "fluticasone propionate",
      "fluticasone furoate",
      "flovent",
      "flonase",
      "inhaled fluticasone",
      "nasal fluticasone",
      "ics fluticasone",
    ],
    drugClass: "Inhaled / intranasal glucocorticoid",
    mechanism:
      "Topical glucocorticoid receptor agonist in airway or nasal mucosa → ↓ local inflammation, eosinophilic infiltration, and airway hyperresponsiveness with minimal systemic absorption at standard doses (high lipophilicity and first-pass/hepatic clearance limit systemic exposure).",
    indications: [
      "Chronic asthma maintenance (inhaled fluticasone ± long-acting β₂ agonist)",
      "Allergic rhinitis (intranasal fluticasone)",
      "COPD maintenance in selected patients (higher-dose combinations)",
    ],
    adverseEffects: [
      "Oral candidiasis (thrush) — rinse mouth after inhalation",
      "Hoarseness, dysphonia from laryngeal deposition",
      "Epistaxis, nasal irritation (intranasal)",
      "HPA-axis suppression and growth effects at high doses or with drug interactions (CYP3A4 inhibitors)",
      "Cataracts, glaucoma with chronic high systemic exposure",
    ],
    boardsPearls: [
      "Inhaled corticosteroid — controller therapy for persistent asthma, not acute rescue",
      "Use spacer and rinse mouth to ↓ thrush",
      "Potent ICS; systemic absorption increases with dose and CYP3A4 inhibition",
      "vs albuterol — bronchodilator rescue, not anti-inflammatory maintenance",
      "vs oral prednisone — much lower systemic steroid burden at standard inhaled doses",
    ],
  },
  {
    id: "budesonide",
    name: "Budesonide",
    etymology: "budes- = corticosteroid stem + -onide = glucocorticoid suffix",
    aliases: [
      "budesonide",
      "pulmicort",
      "rhinocort",
      "entocort",
      "inhaled budesonide",
      "nasal budesonide",
      "oral budesonide",
      "ics budesonide",
      "budesonide formoterol",
    ],
    drugClass: "Inhaled / intranasal / enteric glucocorticoid",
    mechanism:
      "Glucocorticoid receptor agonist with high topical anti-inflammatory potency and extensive first-pass hepatic metabolism → effective local therapy in airways, nose, or gut with relatively low systemic bioavailability when used as inhaled or enteric-coated formulations.",
    indications: [
      "Chronic asthma maintenance (inhaled budesonide ± formoterol)",
      "Allergic rhinitis (intranasal)",
      "Mild-to-moderate Crohn disease (enteric-coated oral budesonide — ileal/right colon)",
      "Croup (nebulized budesonide — pediatric alternative to dexamethasone)",
    ],
    adverseEffects: [
      "Oral thrush and hoarseness (inhaled)",
      "HPA-axis suppression at high doses or prolonged systemic exposure",
      "Growth velocity reduction in children with high-dose chronic ICS",
      "Minimal systemic effects with enteric budesonide vs prednisone in Crohn disease",
    ],
    boardsPearls: [
      "Inhaled budesonide — asthma controller; nebulized form used for croup in children",
      "Enteric budesonide — topical steroid effect in Crohn ileum with less systemic toxicity than prednisone",
      "First-pass metabolism ↓ systemic steroid load compared with oral glucocorticoids",
      "vs fluticasone — both ICS; budesonide also used in IBD and croup nebulization",
      "Rinse mouth after inhaler to prevent candidiasis",
    ],
  },
  {
    id: "bortezomib",
    name: "Bortezomib",
    etymology:
      "bor- = boronic acid pharmacophore + -tez- + -omib = proteasome inhibitor suffix (Velcade brand name)",
    aliases: [
      "bortezomib",
      "velcade",
      "proteasome inhibitor bortezomib",
      "26s proteasome inhibitor",
    ],
    drugClass: "Proteasome inhibitor (anticancer)",
    mechanism:
      "Reversibly inhibits the 26S proteasome (20S catalytic subunit) → blocks ubiquitin–proteasome degradation of regulatory proteins → accumulation of pro-apoptotic factors and misfolded proteins in malignant plasma cells → ER stress and apoptosis; also prevents IκB degradation → ↓ NF-κB signaling.",
    indications: [
      "Multiple myeloma (initial and relapsed disease, often with dexamethasone ± other agents)",
      "Mantle cell lymphoma",
      "AL amyloidosis (selected regimens)",
    ],
    adverseEffects: [
      "Peripheral neuropathy (dose-limiting — sensory, often painful)",
      "Thrombocytopenia and neutropenia",
      "Fatigue, nausea, diarrhea",
      "Reactivation of herpes zoster (prophylaxis often given)",
      "Rare: posterior reversible encephalopathy syndrome (PRES)",
    ],
    boardsPearls: [
      "Proteasome inhibitor — blocks degradation of ubiquitinated proteins in myeloma cells",
      "Multiple myeloma classic drug — paired with dexamethasone; CRAB features guide diagnosis",
      "Peripheral neuropathy is hallmark toxicity — dose modify or hold if severe",
      "Also ↓ NF-κB by preventing IκB proteasomal degradation",
      "vs carfilzomib/ixazomib — newer proteasome inhibitors with different binding kinetics",
      "vs lenalidomide/thalidomide — immunomodulatory drugs (IMiDs), different mechanism",
    ],
  },
  {
    id: "methotrexate",
    name: "Methotrexate",
    etymology:
      "metho- = methyl-related antifolate naming element + -trexate = folate antagonist suffix",
    aliases: ["methotrexate", "mtx", "amethopterin"],
    drugClass: "Antimetabolite / DMARD",
    mechanism:
      "Folic acid analog that inhibits dihydrofolate reductase → ↓ tetrahydrofolate → impaired purine and thymidine synthesis → ↓ DNA synthesis in rapidly dividing cells; at low weekly doses in RA, also has adenosine-mediated anti-inflammatory effects.",
    indications: [
      "Rheumatoid arthritis and psoriatic arthritis (anchor DMARD)",
      "Psoriasis",
      "Inflammatory bowel disease (Crohn disease, ulcerative colitis)",
      "Ectopic pregnancy (with misoprostol)",
      "ALL maintenance therapy; gestational trophoblastic disease",
      "Mycosis fungoides / cutaneous T-cell lymphoma (low-dose weekly)",
    ],
    adverseEffects: [
      "Myelosuppression (leukopenia, thrombocytopenia)",
      "Hepatotoxicity (fibrosis/cirrhosis with chronic use)",
      "Stomatitis, mucositis, nausea",
      "Pulmonary fibrosis / pneumonitis",
      "Teratogenic — absolute contraindication in pregnancy",
    ],
    boardsPearls: [
      "Weekly dosing in RA/psoriasis — daily dosing is for oncology; confusion is a classic error",
      "Supplement folic acid (or folinic acid rescue in high-dose oncology) to reduce toxicity",
      "Monitor CBC and LFTs; avoid alcohol; teratogenic — contraception required",
      "Co-therapy with anti-TNF biologics ↓ anti-drug antibody formation and improves durability",
      "Ectopic pregnancy: methotrexate IM if stable, low β-hCG, unruptured",
    ],
  },
  {
    id: "tamoxifen",
    name: "Tamoxifen",
    etymology:
      "Tam- from chemical scaffold + -oxifen = triphenylethylene selective estrogen receptor modulator suffix",
    mnemonic:
      "TIME to relax says the poster at the all woman garden. TAMMY has small breasts, likes to fuck and workout",
    aliases: [
      "tamoxifen",
      "tamoxifen citrate",
      "nolvadex",
      "serm tamoxifen",
      "selective estrogen receptor modulator tamoxifen",
    ],
    drugClass: "Selective estrogen receptor modulator (SERM)",
    mechanism:
      "Competitive estrogen receptor antagonist in breast tissue (blocks estrogen-driven proliferation) but partial agonist in endometrium and bone — does not inhibit aromatase; requires CYP2D6 metabolism to active metabolite endoxifen for full efficacy.",
    indications: [
      "Estrogen receptor–positive (ER+) breast cancer — adjuvant and neoadjuvant therapy",
      "Breast cancer risk reduction in high-risk women",
      "McCune-Albright precocious puberty (off-label/guideline-selected use)",
    ],
    adverseEffects: [
      "Hot flashes and vaginal discharge",
      "↑ Endometrial hyperplasia and endometrial cancer risk (agonist effect in uterus)",
      "Thromboembolism (DVT/PE) — especially with surgery and immobilization",
      "Retinopathy (rare)",
    ],
    boardsPearls: [
      "SERM — antagonist in breast, partial agonist in endometrium and bone",
      "ER+ breast cancer adjuvant therapy; premenopausal and postmenopausal use",
      "CYP2D6 converts tamoxifen → endoxifen — CYP2D6 inhibitors (fluoxetine, paroxetine) ↓ efficacy",
      "vs aromatase inhibitors (anastrozole, letrozole) — block estrogen synthesis; preferred postmenopausal ER+ disease",
      "↑ endometrial cancer risk — monitor abnormal uterine bleeding",
      "Does not cause osteoporosis like aromatase inhibitors — partial agonist in bone",
    ],
  },
  {
    id: "raloxifene",
    name: "Raloxifene",
    etymology:
      "Ral- from benzothiophene scaffold + -oxifene = triphenylethylene selective estrogen receptor modulator suffix",
    mnemonic:
      "TIME to RELAX says the poster at the all woman garden. RALLY has small breasts, prefers going to rallies than fucking, but works out to stay in shape for the rallies",
    aliases: [
      "raloxifene",
      "raloxifene hydrochloride",
      "evista",
      "serm raloxifene",
    ],
    drugClass: "Selective estrogen receptor modulator (SERM)",
    mechanism:
      "Estrogen receptor modulator — antagonist in breast and uterus (no endometrial proliferation) but agonist in bone → ↓ bone resorption; does not inhibit aromatase.",
    indications: [
      "Postmenopausal osteoporosis — prevention and treatment",
      "Breast cancer risk reduction in postmenopausal women at high risk",
    ],
    adverseEffects: [
      "Hot flashes (antiestrogenic vasomotor effect)",
      "Leg cramps",
      "Thromboembolism (DVT/PE) — contraindicated with active VTE or prolonged immobilization",
    ],
    boardsPearls: [
      "SERM — antiestrogenic in breast and uterus; estrogenic (agonist) in bone",
      "vs tamoxifen — raloxifene does not ↑ endometrial cancer risk (antagonist in uterus); tamoxifen treats ER+ breast cancer, raloxifene mainly osteoporosis/risk reduction",
      "Postmenopausal only — no indication in premenopausal women",
      "↑ thromboembolism risk like tamoxifen — avoid with active DVT/PE",
      "Does not treat hot flashes — may worsen them (antiestrogenic)",
      "Partial agonist in bone → prevents postmenopausal osteoporosis without uterine stimulation",
    ],
  },
  {
    id: "serms",
    name: "Selective Estrogen Receptor Modulator",
    etymology:
      "Selective = tissue-dependent + estrogen receptor + modulator = substance that alters receptor activity — drugs with agonist or antagonist effects depending on target tissue",
    aliases: [
      "serm",
      "selective estrogen receptor modulator",
      "selective oestrogen receptor modulator",
      "estrogen receptor modulator",
    ],
    drugClass: "Drug class",
    mechanism:
      "Bind estrogen receptors (ERα/ERβ) with tissue-selective effects — antagonist in some tissues, partial agonist in others; do not inhibit aromatase (unlike aromatase inhibitors); require CYP metabolism for some agents (tamoxifen → endoxifen).",
    indications: [
      "ER+ breast cancer adjuvant therapy (tamoxifen)",
      "Breast cancer risk reduction (tamoxifen, raloxifene)",
      "Postmenopausal osteoporosis prevention/treatment (raloxifene)",
      "Ovulation induction in anovulatory infertility (clomiphene — antiestrogenic at hypothalamus)",
    ],
    adverseEffects: [
      "Hot flashes (antiestrogenic vasomotor effect)",
      "Thromboembolism (DVT/PE) — tamoxifen and raloxifene",
      "↑ Endometrial hyperplasia/cancer risk with tamoxifen (uterine agonism)",
      "Leg cramps (raloxifene)",
    ],
    boardsPearls: [
      "SERM = tissue-selective ER modulator — not pure antiestrogen everywhere",
      "Tamoxifen — antagonist breast; partial agonist endometrium and bone; treats ER+ breast cancer",
      "Raloxifene — antagonist breast and uterus; agonist bone; no endometrial cancer risk like tamoxifen",
      "Clomiphene — SERM blocking hypothalamic estrogen feedback → ↑ GnRH → ovulation",
      "vs aromatase inhibitors (anastrozole, letrozole) — block estrogen synthesis; preferred postmenopausal ER+ disease",
      "vs fulvestrant — pure ER antagonist with receptor degradation; not a SERM",
      "Tamoxifen ↑ endometrial cancer; raloxifene does not — key boards contrast",
      "CYP2D6 converts tamoxifen → endoxifen — fluoxetine/paroxetine ↓ efficacy",
    ],
  },
  {
    id: "hydroxychloroquine",
    name: "Hydroxychloroquine",
    etymology:
      "hydroxy = OH group + chloro = chlorine + quinoline = ring scaffold",
    aliases: ["hydroxychloroquine", "hcq", "plaquenil", "hydroxychloroquin"],
    drugClass: "Antimalarial / DMARD",
    mechanism:
      "Weak base accumulates in lysosomes → ↑ lysosomal pH → ↓ antigen processing and TLR signaling; also accumulates in melanin-rich tissues and may ↓ UV-driven inflammation.",
    indications: [
      "Systemic lupus erythematosus (maintenance, skin/joint disease)",
      "Rheumatoid arthritis",
      "Sjögren syndrome",
      "Malaria prophylaxis and treatment (less preferred than chloroquine where sensitive)",
    ],
    adverseEffects: [
      "Retinopathy with bull's-eye maculopathy (irreversible)",
      "Pruritus (especially in darker skin tones)",
      "Myopathy and cardiomyopathy (rare)",
      "GI upset, headache",
      "Hemolysis in G6PD deficiency",
    ],
    boardsPearls: [
      "Baseline and annual ophthalmologic screening for retinopathy — high-yield SLE drug",
      "Antimalarial DMARD — cornerstone of SLE maintenance; also treats joint and cutaneous lupus",
      "QT prolongation — caution with other QT-prolonging drugs",
      "vs chloroquine — hydroxychloroquine has less retinal toxicity but still requires eye exams",
      "Peds: used in juvenile SLE; same retinopathy monitoring; weight-based dosing",
    ],
  },
  {
    id: "sulfasalazine",
    name: "Sulfasalazine",
    etymology: "sulfa = sulfonamide + salazine = salicylate-azo compound",
    aliases: ["sulfasalazine", "sulphasalazine", "azulfidine"],
    drugClass: "5-ASA / sulfa DMARD",
    mechanism:
      "Colonic bacteria cleave azo bond → releases 5-aminosalicylic acid (mesalamine, topical gut anti-inflammatory) and sulfapyridine; in RA, sulfapyridine moiety may have anti-inflammatory/DMARD effects (exact mechanism incompletely defined).",
    indications: [
      "Ulcerative colitis (induction and maintenance)",
      "Crohn colitis",
      "Rheumatoid arthritis",
    ],
    adverseEffects: [
      "GI upset, nausea, headache",
      "Orange discoloration of urine and tears",
      "Reversible oligospermia",
      "Hypersensitivity rash (sulfa moiety)",
      "Bone marrow suppression, hepatotoxicity (rare)",
    ],
    boardsPearls: [
      "UC maintenance drug — 5-ASA released in colon after bacterial cleavage",
      "Sulfa component → caution in sulfa allergy and G6PD deficiency (hemolysis)",
      "Interferes with folate absorption — supplement folic acid in RA",
      "Orange body fluids are benign but classic boards detail",
      "vs mesalamine — sulfasalazine includes sulfa carrier; mesalamine is 5-ASA alone",
    ],
  },
  {
    id: "mesalamine",
    name: "Mesalamine",
    etymology:
      "meso- = middle + salicylic acid derivative (5-aminosalicylic acid, 5-ASA) — topical anti-inflammatory aminosalicylate acting on colonic mucosa",
    aliases: [
      "mesalamine",
      "mesalazine",
      "5-asa",
      "5 asa",
      "5-aminosalicylic acid",
      "5 aminosalicylic acid",
      "aminosalicylate",
      "asa enema",
      "mesalamine enema",
      "mesalamine suppository",
      "pentasa",
      "asacol",
      "lialda",
      "apriso",
      "canasa",
      "rowasa",
    ],
    drugClass: "5-ASA / aminosalicylate",
    mechanism:
      "Topical anti-inflammatory drug acting on colonic epithelium — inhibits local prostaglandin and leukotriene synthesis and modulates mucosal immune responses; delivered via pH-dependent or time-release formulations to release 5-ASA in terminal ileum and colon (oral) or directly to rectum/sigmoid (enema, suppository).",
    indications: [
      "Ulcerative colitis — mild to moderate active disease and maintenance therapy",
      "Distal ulcerative colitis — rectal formulations (enema, suppository) for proctitis/proctosigmoiditis",
      "Crohn disease — limited role for ileal/colonic mild disease; not primary therapy for small-bowel Crohn",
      "Maintenance of remission in UC after induction with steroids or biologics",
    ],
    adverseEffects: [
      "Headache, nausea, abdominal pain",
      "Flatulence and diarrhea (especially oral formulations)",
      "Rare hypersensitivity — pericarditis, myocarditis, interstitial nephritis, pancreatitis",
      "Sulfasalazine-like effects NOT expected — no sulfa moiety (unlike sulfasalazine)",
      "Hair loss and rash (uncommon)",
    ],
    boardsPearls: [
      "Mesalamine = 5-ASA without sulfa carrier — first-line mild-moderate UC",
      "UC always involves rectum — topical mesalamine (enema/suppository) for distal disease",
      "vs sulfasalazine — mesalamine lacks sulfa; better tolerated; no orange urine; safer in sulfa allergy",
      "vs sulfasalazine mechanism — sulfasalazine requires colonic bacteria to cleave azo bond releasing 5-ASA",
      "vs corticosteroids — mesalamine for maintenance and mild flares; steroids for moderate-severe induction",
      "vs azathioprine/biologics — mesalamine first-line mild UC; step up for refractory disease",
      "Oral formulations designed for ileal/colonic release — know concept for boards, not brand trivia",
      "Rare 5-ASA-induced nephritis — monitor renal function with chronic use",
    ],
    pediatrics:
      "Pediatric ulcerative colitis often treated with mesalamine for mild disease; weight-based dosing. Sulfasalazine used in juvenile arthritis but mesalamine preferred for GI disease when sulfa intolerance exists. Monitor growth, nutrition, and disease activity in children with IBD.",
  },
  {
    id: "colchicine",
    name: "Colchicine",
    etymology: "Colchicum autumnale plant + -ine = alkaloid suffix",
    mnemonic: "CHOIR SINGing in church",
    aliases: ["colchicine"],
    drugClass: "Antigout / anti-inflammatory",
    mechanism:
      "Binds β-tubulin → inhibits microtubule polymerization in neutrophils → ↓ chemotaxis, phagocytosis, and inflammasome activation; blocks urate crystal–induced inflammation.",
    indications: [
      "Acute gout flares",
      "Gout flare prophylaxis when initiating urate-lowering therapy",
      "Familial Mediterranean fever",
      "Recurrent pericarditis",
    ],
    adverseEffects: [
      "Diarrhea, nausea, vomiting (common; dose-limiting)",
      "Myelosuppression and hepatotoxicity at toxic doses",
      "Myopathy and rhabdomyolysis (especially with statins or CYP3A4/P-gp inhibitors)",
      "Peripheral neuropathy with chronic toxicity",
    ],
    boardsPearls: [
      "Acute gout: colchicine, NSAIDs, or corticosteroids — start within 12–24 h of flare for best effect",
      "Narrow therapeutic window — diarrhea often precedes serious toxicity",
      "Drug interactions: strong CYP3A4 inhibitors (azole antifungals, macrolides) and P-gp inhibitors ↑ toxicity",
      "Do not use in severe renal or hepatic impairment without dose adjustment",
      "vs allopurinol/febuxostat — colchicine treats flare, does not lower uric acid",
    ],
  },
  {
    id: "tetracycline",
    name: "Tetracycline",
    etymology:
      "tetra- = four + -cycline = fused ring antibiotic suffix — class named from the four-ring polycyclic naphthacene core shared by tetracycline antibiotics",
    aliases: [
      "tetracycline",
      "tetracycline antibiotic",
      "tetracycline antibiotics",
      "tetracyclines",
      "tetracycline class",
      "sumycin",
      "achromycin",
    ],
    drugClass: "Drug class",
    mechanism:
      "Bind bacterial 30S ribosomal subunit → block aminoacyl-tRNA attachment to A site → bacteriostatic inhibition of protein synthesis; also chelated and inactivated by divalent/trivalent cations (Ca²⁺, Mg²⁺, Fe²⁺/Fe³⁺, Al³⁺) in gut.",
    indications: [
      "Atypical pneumonia (Mycoplasma, Chlamydia pneumoniae, Legionella)",
      "Rickettsial diseases (Rocky Mountain spotted fever, typhus)",
      "Lyme disease, ehrlichiosis, anaplasmosis",
      "Chlamydia (urogenital, LGV)",
      "Acne vulgaris",
      "Malaria prophylaxis (doxycycline)",
      "Brucellosis, cholera, H. pylori (part of combination regimens)",
    ],
    adverseEffects: [
      "Teeth discoloration and enamel hypoplasia in children",
      "Inhibited bone growth in children",
      "Photosensitivity",
      "Pseudotumor cerebri (benign intracranial hypertension)",
      "GI upset; esophageal ulceration if taken recumbent",
      "Fanconi syndrome from expired/degraded tetracyclines (proximal tubule toxicity)",
      "Teratogenic — contraindicated in pregnancy",
      "Drug-induced lupus (especially minocycline)",
    ],
    boardsPearls: [
      "Tetracyclines = 30S ribosome inhibitors — bacteriostatic; mnemonic Buy AT 30 (aminoglycosides, tetracyclines at 30S)",
      "Examples: tetracycline, doxycycline, minocycline, demeclocycline",
      "Contraindicated in pregnancy and children <8 — teeth discoloration and bone growth inhibition",
      "Chelation — separate from antacids, dairy, iron, calcium by 2–4 hours (↓ absorption)",
      "First-line for Lyme, RMSF, atypical pneumonia, Chlamydia",
      "Photosensitivity — counsel sun protection",
      "Expired tetracyclines → Fanconi syndrome (renal proximal tubule dysfunction)",
      "vs macrolides — 50S ribosome; vs fluoroquinolones — DNA gyrase",
      "Doxycycline exception for RMSF in children when benefit outweighs dental risk",
    ],
    pediatrics:
      "Generally avoid in children <8 due to permanent teeth discoloration and bone effects — doxycycline used for RMSF and Lyme when benefit outweighs risk. Never use in pregnancy.",
  },
  {
    id: "minocycline",
    name: "Minocycline",
    etymology:
      "mino- = modified tetracycline naming element + -cycline = tetracycline antibiotic suffix",
    aliases: ["minocycline", "minocin"],
    drugClass: "Tetracycline antibiotic / DMARD",
    mechanism:
      "Binds 30S ribosomal subunit → ↓ bacterial protein synthesis; in RA, additional anti-inflammatory effects (↓ metalloproteinases, neutrophil function) independent of antimicrobial activity.",
    indications: [
      "Acne vulgaris",
      "Rheumatoid arthritis (DMARD adjunct)",
      "Lyme disease, rickettsial infections",
      "MRSA skin infections (community-acquired)",
      "Nocardia and atypical mycobacteria (specialist use)",
    ],
    adverseEffects: [
      "Blue-gray hyperpigmentation (skin, nails, sclera, teeth)",
      "Drug-induced lupus (anti-histone antibodies; usually resolves after stopping)",
      "Vestibular toxicity (dizziness, ataxia)",
      "Hepatotoxicity, autoimmune hepatitis (rare)",
      "Photosensitivity; pseudotumor cerebri (like other tetracyclines)",
    ],
    boardsPearls: [
      "Tetracycline class — contraindicated in pregnancy and children <8 (teeth discoloration, bone growth inhibition)",
      "Drug-induced lupus from minocycline — positive anti-histone, negative anti-dsDNA typically",
      "Hyperpigmentation is classic minocycline-specific adverse effect",
      "vs doxycycline — minocycline more vestibular toxicity and pigmentation; better MRSA skin coverage",
      "RA: used as DMARD when conventional agents contraindicated or as adjunct",
    ],
  },
  {
    id: "abortifacient",
    name: "Abortifacient",
    etymology:
      "Latin abortus = miscarriage + facere = to make — agent that terminates pregnancy",
    aliases: [
      "abortifacient",
      "abortifacient drug",
      "abortifacient agent",
      "pregnancy termination drug",
      "medical abortion drug",
    ],
    drugClass: "Drug class (pregnancy termination)",
    mechanism:
      "Varies by agent — progesterone receptor antagonism (mifepristone) sensitizes uterus to prostaglandins; prostaglandin analogs (misoprostol) cause myometrial contractions and cervical ripening; antimetabolites (methotrexate) inhibit rapidly dividing trophoblast/fetal tissues in ectopic pregnancy protocols.",
    indications: [
      "Medical abortion — mifepristone + misoprostol in early intrauterine pregnancy (clinical context on boards as mechanism pairing)",
      "Ectopic pregnancy — methotrexate IM when stable, unruptured, low β-hCG (often with misoprostol adjunct in some protocols)",
      "Incomplete abortion or cervical ripening — misoprostol uterotonic effects (obstetric contexts)",
    ],
    adverseEffects: [
      "Heavy vaginal bleeding and cramping",
      "Incomplete abortion requiring surgical evacuation",
      "Uterine rupture risk (especially with prior cesarean — misoprostol caution)",
      "Methotrexate — hepatotoxicity, myelosuppression, teratogenicity if pregnancy continues",
      "Mifepristone — bleeding, infection, retained products",
    ],
    boardsPearls: [
      "Abortifacient = drug terminating pregnancy — know key examples and mechanisms",
      "Mifepristone (progesterone antagonist) + misoprostol (PGE₁ analog) — medical abortion regimen",
      "Methotrexate — antifolate abortifacient for ectopic pregnancy; teratogenic; monitor β-hCG fall",
      "Misoprostol alone — uterotonic; contraindicated in wanted pregnancy except obstetric indications",
      "vs contraceptive — prevents conception; abortifacient ends established pregnancy",
      "Methotrexate is teratogenic — absolute contraindication in wanted intrauterine pregnancy",
    ],
    distinguishFrom: [
      "Contraceptive — prevents ovulation/fertilization/implantation; does not terminate established pregnancy",
      "Oxytocin — uterotonic for labor induction and postpartum hemorrhage, not primary medical abortion agent",
      "Emergency contraception (levonorgestrel, ulipristal) — primarily pre-implantation; distinct from mifepristone abortion protocol",
      "Mifepristone — specific progesterone receptor antagonist abortifacient example",
      "Misoprostol — prostaglandin analog with abortifacient and ulcer-prophylaxis roles",
    ],
    pediatrics:
      "Not a pediatric prescribing topic on Step 1; adolescent pregnancy management is clinical. Methotrexate teratogenicity and misoprostol Möbius sequence risk if pregnancy continues are high-yield embryology/toxicology links.",
  },
  {
    id: "misoprostol",
    name: "Misoprostol",
    etymology:
      "mis- = chemical prefix + prost- = prostaglandin + -ol = alcohol derivative + -ol drug suffix",
    aliases: [
      "misoprostol",
      "cytotec",
      "prostaglandin e1 analog",
      "prostaglandin e1 analogue",
      "pge1 analog",
      "pge1 analogue",
    ],
    drugClass: "Prostaglandin E₁ analog",
    mechanism:
      "Synthetic PGE₁ analog → binds prostaglandin receptors → ↑ gastric mucus and bicarbonate, ↓ acid secretion; at uterus → ↑ myometrial contractions and cervical ripening.",
    indications: [
      "NSAID-induced gastric ulcer prophylaxis (with chronic NSAID use)",
      "Medical abortion (with mifepristone)",
      "Cervical ripening and labor induction (off-label/obstetric use)",
      "Postpartum hemorrhage (uterotonic)",
      "Adjunct to methotrexate in ectopic pregnancy (selected protocols)",
    ],
    adverseEffects: [
      "Diarrhea, abdominal cramping, nausea",
      "Uterine contractions — contraindicated in wanted pregnancy",
      "Teratogenic if pregnancy continues (Möbius sequence risk)",
      "Fever, chills",
    ],
    boardsPearls: [
      "PGE₁ analog — protects gastric mucosa when patient requires NSAIDs",
      "Contraindicated in pregnancy unless terminating pregnancy or obstetric indication",
      "Combined with mifepristone for medical abortion",
      "Uterotonic for postpartum hemorrhage when oxytocin insufficient",
      "vs omeprazole — misoprostol is prostaglandin mucosal protection; PPI blocks acid secretion",
    ],
  },
  {
    id: "sucralfate",
    name: "Sucralfate",
    etymology:
      "sucrose + aluminum hydroxide + sulfate — basic aluminum salt of sucrose octasulfate that polymerizes in acid to form a protective mucosal paste",
    aliases: [
      "sucralfate",
      "carafate",
      "sucralfate tablet",
      "basic aluminum sucrose octasulfate",
    ],
    drugClass: "Mucosal protective agent (cytoprotective)",
    mechanism:
      "In acidic gastric environment (pH <4) polymerizes into a viscous gel that binds to positively charged proteins in ulcer base and inflamed mucosa → forms physical barrier protecting against acid, pepsin, and bile; also stimulates local prostaglandin and bicarbonate production and binds bile acids.",
    indications: [
      "Active duodenal ulcer healing",
      "Stress ulcer prophylaxis (largely supplanted by PPIs in critical care)",
      "Adjunct in GERD or gastritis (limited role vs PPIs)",
    ],
    adverseEffects: [
      "Constipation (common)",
      "Aluminum accumulation and toxicity in renal failure — avoid in CKD/ESRD",
      "Bezoar formation (especially with altered gastric motility or tube feeds)",
      "Dry mouth, nausea",
      "Drug binding — must separate from other oral medications by 2 hours",
    ],
    boardsPearls: [
      "Sucralfate — local mucosal barrier; requires acidic stomach to polymerize (avoid concurrent PPI/H2 if possible)",
      "Does not significantly reduce acid secretion — unlike PPI/H2RA",
      "Aluminum content — avoid in renal failure; chelates/binds other drugs",
      "Take on empty stomach; separate from fluoroquinolones, tetracyclines, thyroxine, phenytoin",
      "vs misoprostol — both mucosal protection; misoprostol is PGE₁ analog with uterotonic effects",
      "vs PPI — sucralfate coats ulcer; PPI blocks H⁺/K⁺-ATPase",
      "Constipation classic side effect",
    ],
  },
  {
    id: "alprostadil",
    name: "Alprostadil (Prostaglandin E1, PGE1)",
    etymology:
      "alprostadil = prostaglandin analog naming + prostaglandin E1 = endogenous eicosanoid mediator",
    aliases: [
      "alprostadil",
      "prostaglandin e1",
      "pge1",
      "prostaglandin e-1",
      "prostin vr pediatric",
      "ductal patency infusion",
    ],
    drugClass: "Prostaglandin E1 analog",
    mechanism:
      "Activates prostaglandin E receptors in ductal smooth muscle -> vasodilation and maintained patency of the ductus arteriosus; also relaxes vascular and cavernosal smooth muscle.",
    indications: [
      "Maintain ductus arteriosus patency in ductal-dependent congenital heart disease (bridge to definitive repair)",
      "Critical cyanotic CHD physiology such as pulmonary atresia or transposition while awaiting intervention",
      "Erectile dysfunction (intracavernosal/intraurethral formulations in adult practice)",
    ],
    adverseEffects: [
      "Apnea (especially neonates) requiring airway monitoring",
      "Hypotension, flushing, fever",
      "Bradycardia or tachycardia",
      "Long infusion: cortical hyperostosis and edema (rare in prolonged neonatal use)",
    ],
    boardsPearls: [
      "PGE1 keeps ductus arteriosus open in ductal-dependent lesions",
      "Use in neonatal cyanotic CHD until surgical/catheter correction",
      "Opposite board pair: indomethacin/ibuprofen close PDA by lowering prostaglandin signaling",
      "If a cyanotic neonate worsens as PDA closes, start PGE1 promptly",
    ],
  },
  {
    id: "haloperidol",
    name: "Haloperidol",
    etymology:
      "halo- = halogenated + peri- = piperidine-related naming element + -dol = butyrophenone antipsychotic suffix",
    mnemonic: "HALO over the Starry Night moon",
    aliases: ["haloperidol", "haldol"],
    drugClass: "Typical (first-generation) antipsychotic",
    mechanism:
      "Dopamine D2 receptor antagonism in mesolimbic pathway → ↓ positive psychotic symptoms.",
    indications: [
      "Schizophrenia",
      "Acute agitation / psychosis",
      "Tourette syndrome",
      "Severe nausea/vomiting",
    ],
    adverseEffects: [
      "Extrapyramidal symptoms (dystonia, akathisia, parkinsonism, tardive dyskinesia)",
      "Hyperprolactinemia",
      "QT prolongation",
      "Neuroleptic malignant syndrome",
    ],
    boardsPearls: [
      "High-potency typical antipsychotic → more EPS, less sedation/anticholinergic effects",
      "NMS: rigidity, fever, autonomic instability, ↑ CK — dopamine blockade toxicity",
      "Avoid in Lewy body dementia (severe sensitivity)",
    ],
  },
  {
    id: "clozapine",
    name: "Clozapine",
    etymology:
      "clo- = chlorinated dibenzodiazepine naming element + -zapine = atypical antipsychotic suffix",
    mnemonic: "CLOSED doors over art piece in museum",
    aliases: ["clozapine", "clozaril", "atypical antipsychotic clozapine"],
    drugClass: "Atypical (second-generation) antipsychotic",
    mechanism:
      "Low D2 receptor affinity with relatively greater 5-HT2A antagonism and broad receptor profile — effective in treatment-resistant schizophrenia; exact superior efficacy mechanism incompletely defined but may involve glutamatergic and GABAergic modulation beyond classic D2 blockade.",
    indications: [
      "Treatment-resistant schizophrenia (after failure of ≥2 antipsychotic trials)",
      "Schizophrenia with high suicide risk (reduces suicidality vs other antipsychotics)",
      "Severe treatment-resistant psychosis when EPS limits other agents",
    ],
    adverseEffects: [
      "Agranulocytosis — mandatory ANC monitoring (weekly initially)",
      "Myocarditis and cardiomyopathy (early weeks of therapy)",
      "Seizures (dose-related lowering of seizure threshold)",
      "Metabolic syndrome — weight gain, hyperglycemia, dyslipidemia",
      "Sialorrhea (hypersalivation), sedation, orthostatic hypotension",
      "Rare: ileus, NMS",
    ],
    boardsPearls: [
      "Clozapine = gold standard for treatment-resistant schizophrenia — requires ANC monitoring for agranulocytosis",
      "Only antipsychotic with evidence for ↓ suicide risk in schizophrenia",
      "Low D2 occupancy relative to typicals → less EPS but more metabolic and hematologic toxicity",
      "CYP1A2 substrate — smoking induces metabolism; fluvoxamine/ciprofloxacin ↑ levels",
      "vs olanzapine — both cause weight gain/metabolic syndrome; only clozapine requires WBC monitoring for agranulocytosis",
      "vs haloperidol — clozapine far less EPS but agranulocytosis and seizures are unique risks",
    ],
  },
  {
    id: "olanzapine",
    name: "Olanzapine",
    etymology:
      "ola- = thienobenzodiazepine naming element + -zapine = atypical antipsychotic suffix",
    mnemonic:
      "Sign in art museum saying 'quiet please, ONLY whispering is appropriate'",
    aliases: ["olanzapine", "zyprexa", "olanzapine-fluoxetine", "symbyax"],
    drugClass: "Atypical (second-generation) antipsychotic",
    mechanism:
      "Antagonizes dopamine D2 and serotonin 5-HT2A receptors (5-HT2A blockade relative to D2 contributes to lower EPS than typical antipsychotics); also blocks H1, M1, and α1 receptors → sedation, anticholinergic effects, and orthostasis.",
    indications: [
      "Schizophrenia",
      "Acute mania in bipolar disorder",
      "Bipolar depression (with fluoxetine as Symbyax)",
      "Agitation associated with schizophrenia or bipolar mania (IM formulation)",
    ],
    adverseEffects: [
      "Metabolic syndrome — significant weight gain, hyperglycemia, dyslipidemia (among highest of antipsychotics)",
      "Sedation and anticholinergic effects (dry mouth, constipation)",
      "Hyperprolactinemia (less than typical antipsychotics but possible)",
      "Orthostatic hypotension",
      "Rare: NMS, agranulocytosis (less than clozapine)",
    ],
    boardsPearls: [
      "Olanzapine — high metabolic risk (weight gain, diabetes, dyslipidemia) with relatively low EPS",
      "D2 blockade in mesolimbic pathway treats psychosis; tuberoinfundibular block → hyperprolactinemia",
      "CYP1A2 substrate — smoking ↓ levels; fluvoxamine ↑ levels (like clozapine)",
      "vs haloperidol — olanzapine more metabolic toxicity, less EPS",
      "vs clozapine — olanzapine does not require routine ANC monitoring; clozapine for treatment-resistant disease",
      "vs quetiapine — both atypicals with metabolic effects; olanzapine generally more weight gain",
    ],
  },
  {
    id: "risperidone",
    name: "Risperidone",
    etymology:
      "risper- from chemical scaffold + -idone = benzisoxazole atypical antipsychotic suffix",
    mnemonic:
      "Sign in art museum saying 'quiet please, only WHISPERING is appropriate'",
    aliases: [
      "risperidone",
      "risperdal",
      "risperdal consta",
      "risperidone antipsychotic",
      "atypical antipsychotic risperidone",
    ],
    drugClass: "Atypical (second-generation) antipsychotic",
    mechanism:
      "Antagonizes dopamine D2 and serotonin 5-HT2A receptors; relatively high D2 affinity among atypicals → more extrapyramidal symptoms and hyperprolactinemia than olanzapine or quetiapine; also blocks α1 and H1 receptors.",
    indications: [
      "Schizophrenia and schizophreniform disorder",
      "Acute manic or mixed episodes in bipolar I disorder",
      "Irritability associated with autism spectrum disorder (pediatric)",
    ],
    adverseEffects: [
      "Extrapyramidal symptoms — dose-related; higher EPS risk than many atypicals",
      "Hyperprolactinemia — galactorrhea, amenorrhea, gynecomastia (strong tuberoinfundibular D2 blockade)",
      "Orthostatic hypotension and sedation",
      "Weight gain and metabolic effects (moderate vs olanzapine/clozapine)",
      "QT prolongation at high doses; rare NMS",
    ],
    boardsPearls: [
      "Risperidone — atypical with relatively high D2 potency → EPS and hyperprolactinemia more than olanzapine",
      "5-HT2A blockade partially offsets D2 EPS in mesolimbic pathway",
      "Long-acting injectable (Risperdal Consta) for adherence",
      "vs haloperidol — risperidone less EPS at equipotent antipsychotic doses but still causes EPS",
      "vs olanzapine — risperidone less metabolic toxicity, more prolactin elevation and EPS",
      "Peds: FDA-approved for irritability in autism; monitor weight and prolactin",
    ],
  },
  {
    id: "antipsychotics",
    name: "Antipsychotic",
    etymology:
      "Greek anti- = against + psyche = mind + -otic = condition-related",
    aliases: [
      "antipsychotic",
      "neuroleptic",
      "typical antipsychotics",
      "first-generation antipsychotics",
    ],
    drugClass: "Dopamine/serotonin receptor antagonists or partial agonists",
    mechanism:
      "Reduce psychosis mainly through dopamine D2 receptor blockade or partial agonism in mesolimbic pathways; many atypicals also antagonize 5-HT2A receptors.",
    indications: [
      "Schizophrenia and other psychotic disorders",
      "Acute agitation/mania",
      "Bipolar disorder",
      "Delusional disorder when medication accepted",
      "Tourette syndrome (selected agents)",
      "Antiemesis (selected D2 blockers)",
    ],
    adverseEffects: [
      "Extrapyramidal symptoms: acute dystonia, akathisia, parkinsonism, tardive dyskinesia",
      "Neuroleptic malignant syndrome",
      "Hyperprolactinemia (D2 blockade in tuberoinfundibular pathway)",
      "QT prolongation",
      "Metabolic syndrome and weight gain (especially atypicals: clozapine/olanzapine)",
      "Anticholinergic effects, sedation, orthostatic hypotension (agent-dependent)",
    ],
    boardsPearls: [
      "Typical antipsychotics: stronger D2 blockade → more EPS/hyperprolactinemia",
      "Atypicals: more 5-HT2A effects → less EPS but more metabolic toxicity",
      "Clozapine: agranulocytosis, myocarditis, seizures; best for treatment-resistant schizophrenia",
      "NMS: fever, rigidity, autonomic instability, ↑ CK — stop drug + dantrolene/bromocriptine/support",
      "Acute dystonia: treat with benztropine or diphenhydramine",
      "Peds: monitor weight, glucose, lipids, EPS, and prolactin; antipsychotics can affect growth/puberty through hyperprolactinemia",
    ],
  },
  {
    id: "second-generation-antipsychotic",
    name: "Second-Generation Antipsychotic",
    etymology:
      "second = later-developed + generation = drug cohort + Greek anti- = against + psyche = mind — atypical antipsychotics with broader receptor profile than first-generation agents",
    aliases: [
      "second-generation antipsychotic",
      "second generation antipsychotic",
      "sga",
      "atypical antipsychotic",
      "atypical neuroleptic",
      "2nd generation antipsychotic",
    ],
    drugClass: "Atypical (second-generation) antipsychotic drug class",
    mechanism:
      "Antagonize dopamine D2 receptors (with generally lower occupancy or faster dissociation than typical antipsychotics) and serotonin 5-HT2A receptors — 5-HT2A blockade relative to D2 contributes to antipsychotic efficacy with lower extrapyramidal symptom risk; aripiprazole and brexpiprazole are partial D2 agonists.",
    indications: [
      "Schizophrenia and schizoaffective disorder",
      "Bipolar disorder (mania, depression, maintenance — agent-specific)",
      "Major depressive disorder (adjunct — quetiapine, lurasidone, olanzapine-fluoxetine)",
      "Treatment-resistant schizophrenia (clozapine after failed trials)",
      "Autism-associated irritability (risperidone, aripiprazole — selected pediatric indications)",
    ],
    adverseEffects: [
      "Metabolic syndrome — weight gain, hyperglycemia, dyslipidemia (especially clozapine, olanzapine)",
      "Extrapyramidal symptoms — less than typical antipsychotics but not absent (especially risperidone at high dose)",
      "Hyperprolactinemia (D2 blockade in tuberoinfundibular pathway — risperidone notable)",
      "Sedation, orthostatic hypotension, anticholinergic effects (agent-dependent)",
      "QT prolongation (ziprasidone, iloperidone)",
      "Clozapine-specific: agranulocytosis, myocarditis, seizures",
      "NMS (all antipsychotics)",
    ],
    boardsPearls: [
      "Second-generation = atypical antipsychotics — clozapine, olanzapine, quetiapine, risperidone, ziprasidone, aripiprazole, lurasidone",
      "More 5-HT2A antagonism relative to D2 → less EPS than haloperidol/fluphenazine (typicals)",
      "Trade-off: more metabolic toxicity (weight gain, diabetes) especially clozapine/olanzapine",
      "Clozapine for treatment-resistant schizophrenia — ANC monitoring required",
      "Aripiprazole — partial D2 agonist; less hyperprolactinemia and metabolic effects than some peers",
      "D2 blockade: mesolimbic (↓ psychosis), nigrostriatal (EPS), tuberoinfundibular (↑ prolactin)",
      "vs first-generation antipsychotics — SGAs less EPS, more metabolic syndrome",
    ],
  },
  {
    id: "anxiolytics",
    name: "Anxiolytic",
    etymology:
      "Latin anxietas = distress + Greek lysis = loosening (agents that reduce anxiety)",
    aliases: [
      "anxiolytic",
      "anxiolytic drug",
      "anxiolytic agent",
      "anti-anxiety medication",
      "anti anxiety drug",
    ],
    drugClass: "Drug class",
    mechanism:
      "Reduce anxiety via enhanced GABAergic inhibition (benzodiazepines), partial 5-HT₁A agonism (buspirone), or increased synaptic serotonin after chronic SSRI/SNRI use — distinct onset and dependence profiles across subclasses.",
    indications: [
      "Generalized anxiety disorder",
      "Panic disorder",
      "Acute situational anxiety (short-term)",
      "Alcohol withdrawal (benzodiazepines)",
      "Adjunct in depression with anxiety (SSRIs/SNRIs)",
    ],
    adverseEffects: [
      "Benzodiazepines — sedation, dependence, withdrawal, respiratory depression with opioids",
      "Buspirone — dizziness, headache; no sedation or dependence",
      "SSRIs/SNRIs — activation, sexual dysfunction, serotonin syndrome risk",
      "Paradoxical agitation (rare with benzos)",
    ],
    boardsPearls: [
      "Classes: benzodiazepines (GABA-A PAM), buspirone (5-HT₁A partial agonist), SSRIs/SNRIs (first-line chronic anxiety)",
      "Benzodiazepines — fast onset, tolerance/dependence; short-term or PRN use",
      "Buspirone — no cross-tolerance with benzos; delayed onset (2+ weeks); no sedation",
      "SSRIs/SNRIs first-line for GAD, panic disorder, PTSD — no abuse potential",
      "Flumazenil reverses benzodiazepines only — not buspirone or SSRIs",
      "Avoid long-term benzos in elderly (falls, confusion) and with opioids",
    ],
    distinguishFrom: [
      "Benzodiazepines — specific GABA-A modulator subclass with dependence risk",
      "Antipsychotics — used for agitation/psychosis, not first-line anxiety",
      "Beta-blockers — block peripheral adrenergic symptoms (performance anxiety), not CNS anxiolysis",
      "Barbiturates — older GABAergic sedatives; narrower safety margin than benzos",
      "Antidepressants — treat anxiety but primary class label is antidepressant",
    ],
  },
  {
    id: "hypnotic",
    name: "Hypnotic",
    etymology:
      "Greek hypnos = sleep + -ic = pertaining to (drugs promoting sleep)",
    aliases: [
      "hypnotic",
      "hypnotic drug",
      "sedative-hypnotic",
      "sedative hypnotic",
      "sleep-inducing drug",
    ],
    drugClass: "Sedative-hypnotic drug class",
    mechanism:
      "Promote sleep by enhancing inhibitory neurotransmission (most commonly GABA-A receptor positive allosteric modulation by benzodiazepines, barbiturates, and Z-drugs) or by acting on circadian/orexin pathways (ramelteon, suvorexant) — ↓ CNS arousal and facilitate sleep onset or maintenance.",
    indications: [
      "Short-term treatment of insomnia (sleep-onset or sleep-maintenance difficulty)",
      "Preprocedure sedation with amnestic component (benzodiazepines)",
      "Adjunct in alcohol withdrawal (benzodiazepines — prevent seizures, not primary hypnotic indication)",
    ],
    adverseEffects: [
      "Sedation, confusion, ataxia — especially in elderly",
      "Respiratory depression — potentiated by opioids, alcohol, and other CNS depressants",
      "Dependence, tolerance, and rebound insomnia with chronic GABAergic hypnotic use",
      "Anterograde amnesia (benzodiazepines, Z-drugs)",
      "Complex sleep behaviors — sleepwalking, sleep-driving (Z-drugs)",
      "Falls and hip fractures in elderly",
    ],
    boardsPearls: [
      "Hypnotic = drug whose primary intended effect is sleep induction/maintenance",
      "GABAergic hypnotics — benzodiazepines, barbiturates, Z-drugs (zolpidem, zaleplon, eszopiclone)",
      "Barbiturates ↑ duration of GABA-A Cl⁻ opening; benzos ↑ frequency — barbiturates narrower safety margin",
      "Z-drugs — more α1-selective GABA-A modulators; still dependence and respiratory depression risk",
      "Non-GABA hypnotics — ramelteon (melatonin MT1/MT2 agonist), suvorexant (orexin/OX1/OX2 antagonist)",
      "Sedative-hypnotic toxidrome — somnolence, slurred speech, ataxia, respiratory depression",
      "Flumazenil reverses benzodiazepines only — not barbiturates, Z-drugs, or alcohol",
      "Avoid chronic hypnotics in elderly (falls, delirium); CBT-I first-line for chronic insomnia",
      "vs anxiolytic — same drug class overlap (benzodiazepines); hypnotic dosing targets sleep, anxiolytic targets daytime anxiety",
    ],
  },
  {
    id: "barbiturates",
    name: "Barbiturate",
    etymology:
      "barbitur- from barbituric acid (uric acid derivative) + -ate = salt/ester suffix",
    aliases: [
      "barbiturate",
      "barbituate",
      "phenobarbital",
      "thiopental",
      "pentobarbital",
    ],
    drugClass:
      "GABA-A receptor positive allosteric modulators (sedative-hypnotic class)",
    mechanism:
      "Bind barbiturate site on GABA-A receptor → ↑ duration of Cl⁻ channel opening (and at high doses directly gate the channel even without GABA) → enhanced inhibitory neurotransmission and dose-dependent CNS depression from sedation to anesthesia.",
    indications: [
      "Status epilepticus (phenobarbital)",
      "Induction of anesthesia (thiopental — limited modern use)",
      "Sedation/hypnosis (historical; largely replaced by benzodiazepines)",
    ],
    adverseEffects: [
      "Respiratory depression — narrow therapeutic index; overdose can be fatal",
      "Sedation, ataxia, confusion",
      "Physical dependence and dangerous withdrawal (seizures, delirium)",
      "Enzyme induction (CYP450) — drug interactions",
      "Porcelain gallbladder with chronic phenobarbital use",
    ],
    boardsPearls: [
      "Barbiturates ↑ duration of GABA-A Cl⁻ channel opening; benzos ↑ frequency",
      "High doses directly activate GABA-A channel without GABA — explains narrow safety margin",
      "Flumazenil does NOT reverse barbiturate overdose",
      "Phenobarbital induces CYP450 — lowers levels of oral contraceptives, warfarin",
      "vs benzodiazepines — barbiturates narrower safety margin, more respiratory depression in overdose",
      "Thiopental — ultra-short-acting IV anesthetic; redistributes quickly from brain",
      "Barbiturate + benzo/alcohol → synergistic respiratory depression",
    ],
  },
  {
    id: "benzodiazepines",
    name: "Benzodiazepine",
    etymology:
      "benz- = fused benzene ring + -azepine = seven-member diazepine ring + -am = amide/lactam suffix",
    aliases: ["benzodiazepine", "benzo", "bzd"],
    drugClass: "GABA-A receptor positive allosteric modulators",
    mechanism:
      "Bind benzodiazepine site on GABA-A receptor → ↑ frequency (or duration for some agents) of Cl⁻ channel opening in response to GABA → enhanced inhibitory neurotransmission and CNS depression.",
    indications: [
      "Anxiety and panic disorder (short-term/adjunct)",
      "Alcohol withdrawal (prevent seizures and delirium tremens)",
      "Status epilepticus (lorazepam, diazepam, midazolam)",
      "Preprocedure sedation and amnesia",
      "Muscle spasm (diazepam)",
      "Insomnia (short-term; temazepam, triazolam)",
    ],
    adverseEffects: [
      "Sedation, confusion, anterograde amnesia (especially elderly)",
      "Respiratory depression — potentiated by alcohol and opioids",
      "Dependence, tolerance, and withdrawal (rebound anxiety, seizures)",
      "Ataxia and falls in elderly",
      "Paradoxical agitation (rare)",
    ],
    boardsPearls: [
      "Enhance GABA-A signaling — cross-tolerant with alcohol (treats withdrawal)",
      "Flumazenil reverses overdose but may precipitate seizures in chronic users",
      "Short acting (triazolam, alprazolam) → more withdrawal; long acting (diazepam, clonazepam) → smoother taper",
      "Lorazepam preferred in hepatic failure (no active metabolites)",
      "Avoid with opioids — respiratory depression",
      "Physical dependence develops with chronic use — taper slowly",
      "vs barbiturates — benzos safer overdose margin (flumazenil reversal available)",
    ],
  },
  {
    id: "flumazenil",
    name: "Flumazenil",
    etymology:
      "flu- = fluorinated benzodiazepine antagonist naming element + -mazenil = benzodiazepine receptor modulator suffix",
    mnemonic: "FLUFFY MUZZLED dog attacking people in the ZZZ mattress store",
    aliases: ["flumazenil", "romazicon"],
    drugClass: "Benzodiazepine receptor antagonist",
    mechanism:
      "Competitive antagonist at the benzodiazepine binding site on GABA-A receptors → reverses sedation, respiratory depression, and amnesia from benzodiazepines (not barbiturates or alcohol).",
    indications: [
      "Reversal of benzodiazepine sedation in procedural settings",
      "Suspected isolated benzodiazepine overdose (selected cases)",
    ],
    adverseEffects: [
      "Seizures — especially in chronic benzodiazepine users or mixed overdose",
      "Withdrawal symptoms (anxiety, agitation) in dependent patients",
      "Nausea, dizziness, flushing",
      "Resedation as flumazenil wears off (short half-life)",
    ],
    boardsPearls: [
      "Reverses benzo overdose — does NOT reverse barbiturates, alcohol, or opioids",
      "Contraindicated or use with extreme caution if chronic benzo use, TCA co-ingestion, or seizure risk",
      "May precipitate seizures in alcohol/benzo-dependent patients",
      "Short half-life — resedation possible; monitor closely",
      "Supportive care is mainstay of overdose; flumazenil is adjunct not routine in unknown ingestions",
    ],
  },
  {
    id: "lorazepam",
    name: "Lorazepam",
    etymology:
      "lora- = benzodiazepine naming element + -zepam = benzodiazepine suffix",
    mnemonic: "PAM cakes (-pam suffix) served at BEN's diner (benzodiazepams)",
    aliases: ["lorazepam", "ativan"],
    drugClass: "Benzodiazepine",
    mechanism:
      "Enhances GABA-A receptor activity → ↑ Cl⁻ influx → neuronal hyperpolarization and CNS depression.",
    indications: [
      "Anxiety",
      "Alcohol withdrawal",
      "Status epilepticus",
      "Preprocedure sedation",
    ],
    adverseEffects: [
      "Sedation, confusion (especially elderly)",
      "Respiratory depression (with opioids)",
      "Dependence and withdrawal",
      "Ataxia",
    ],
    boardsPearls: [
      "Alcohol withdrawal: GABA facilitation prevents seizures and delirium tremens",
      "Flumazenil reverses overdose but may precipitate seizures",
      "Avoid combining with alcohol/opioids",
    ],
  },
  {
    id: "alprazolam",
    name: "Alprazolam",
    etymology:
      "alpra- = triazole benzodiazepine naming element + -zolam = benzodiazepine suffix",
    mnemonic: "ALL A.M sign at Ben's diner (-olam = short acting benzo)",
    aliases: ["alprazolam", "xanax", "alprazolam tablets"],
    drugClass: "Benzodiazepine (short/intermediate acting)",
    mechanism:
      "Binds benzodiazepine site on GABA-A receptor → ↑ frequency of Cl⁻ channel opening → enhanced GABAergic inhibition and CNS depression.",
    indications: [
      "Generalized anxiety disorder",
      "Panic disorder",
      "Short-term anxiety relief",
    ],
    adverseEffects: [
      "Sedation, cognitive impairment, amnesia",
      "Dependence and withdrawal (rebound anxiety, seizures if abrupt stop)",
      "Respiratory depression with opioids/alcohol",
      "Falls and hip fractures in elderly",
    ],
    boardsPearls: [
      "Short/intermediate half-life → higher abuse potential than long-acting agents",
      "Benzodiazepine withdrawal can cause seizures — taper slowly",
      "Flumazenil reverses overdose; contraindicated if chronic benzo use (precipitates withdrawal seizures)",
      "Beers criteria — avoid chronic use in elderly (falls, delirium)",
      "vs diazepam/clonazepam — alprazolam shorter acting, more interdose anxiety",
    ],
  },
  {
    id: "diazepam",
    name: "Diazepam",
    etymology:
      "di- = two + azepine = seven-member ring + -am = benzodiazepine suffix",
    mnemonic: "PAM cakes (-pam suffix) served at BEN's diner (benzodiazepams)",
    aliases: ["diazepam", "valium", "diazepam rectal gel"],
    drugClass: "Benzodiazepine (long acting)",
    mechanism:
      "Enhances GABA-A receptor chloride conductance → CNS depression; long half-life with active metabolites (desmethyldiazepam, oxazepam).",
    indications: [
      "Alcohol withdrawal (prevents seizures and delirium tremens)",
      "Anxiety",
      "Muscle spasm (e.g., tetanus, spasticity)",
      "Status epilepticus (adjunct; lorazepam often preferred IV)",
      "Preprocedure sedation",
    ],
    adverseEffects: [
      "Sedation, ataxia, confusion",
      "Dependence and withdrawal",
      "Respiratory depression (especially with opioids)",
      "Neonatal sedation/withdrawal if used in pregnancy near delivery",
    ],
    boardsPearls: [
      "Long-acting benzo with active metabolites — prolonged effect in liver disease and elderly",
      "Alcohol withdrawal: benzos are treatment of choice (not phenytoin for primary prevention)",
      "Eclampsia: magnesium sulfate is anticonvulsant of choice — not diazepam first-line",
      "Flumazenil for acute overdose reversal",
      "Peds: rectal diazepam for febrile seizures (selected cases); caution respiratory depression",
    ],
  },
  {
    id: "oxazepam",
    name: "Oxazepam",
    etymology:
      "oxa- = oxazepine ring oxygen substituent + -zepam = benzodiazepine suffix",
    mnemonic:
      "Fast OX running under a sign saying PAM cakes (-pam suffix) served at BEN's diner (benzodiazepams)",
    aliases: ["oxazepam", "serax"],
    drugClass: "Benzodiazepine (intermediate acting)",
    mechanism:
      "Enhances GABA-A receptor chloride conductance → CNS depression; 3-hydroxy benzodiazepine with no active metabolites — conjugated and renally excreted.",
    indications: [
      "Anxiety (short-term)",
      "Alcohol withdrawal",
      "Adjunct sedation",
    ],
    adverseEffects: [
      "Sedation, ataxia, confusion (especially elderly)",
      "Dependence and withdrawal with chronic use",
      "Respiratory depression with opioids or alcohol",
    ],
    boardsPearls: [
      "Active metabolite of diazepam and chlordiazepoxide — also used as parent drug",
      "No active metabolites — preferred in hepatic failure (with lorazepam)",
      "Less lipophilic than diazepam — slower onset, lower abuse potential than short-acting agents",
      "Alcohol withdrawal: benzos are treatment of choice",
      "vs diazepam — oxazepam is a metabolite; safer in liver disease",
    ],
  },
  {
    id: "temazepam",
    name: "Temazepam",
    etymology:
      "tema- = methylated benzodiazepine naming element + -zepam = benzodiazepine suffix",
    aliases: ["temazepam", "restoril"],
    drugClass: "Benzodiazepine hypnotic (intermediate acting)",
    mechanism:
      "Binds benzodiazepine site on GABA-A receptor → ↑ Cl⁻ channel opening → CNS depression and sleep promotion; metabolized to oxazepam (active metabolite).",
    indications: [
      "Insomnia (short-term)",
      "Preprocedure sedation (selected settings)",
    ],
    adverseEffects: [
      "Sedation, hangover, anterograde amnesia",
      "Dependence and rebound insomnia on withdrawal",
      "Respiratory depression with opioids or alcohol",
      "Falls and cognitive impairment in elderly",
    ],
    boardsPearls: [
      "Benzodiazepine hypnotic — intermediate acting; metabolized to oxazepam",
      "Short-term insomnia only — tolerance and dependence with chronic use",
      "Flumazenil reverses overdose; avoid in chronic benzo users (withdrawal seizures)",
      "Beers criteria — avoid chronic hypnotic benzos in elderly (falls, delirium)",
      "vs zolpidem (Z-drug) — temazepam is full benzodiazepine with broader CNS effects",
    ],
  },
  {
    id: "baclofen",
    name: "Baclofen",
    etymology:
      "β-(p-chlorophenyl)-GABA derivative named from its chemical structure as a GABA analog — -fen common drug suffix",
    aliases: [
      "baclofen",
      "lioresal",
      "gablofen",
      "baclofen tablet",
      "intrathecal baclofen",
      "itb",
      "baclofen pump",
    ],
    drugClass: "Skeletal muscle relaxant (GABA-B receptor agonist)",
    mechanism:
      "Agonist at presynaptic and postsynaptic GABA-B receptors in spinal cord → ↑ K⁺ conductance and ↓ Ca²⁺ influx → inhibited release of excitatory neurotransmitters and ↓ α-motor neuron excitability → reduced spasticity without paralysis at therapeutic doses.",
    indications: [
      "Spasticity from multiple sclerosis, spinal cord injury, cerebral palsy",
      "Intractable hiccups (adjunct)",
      "Intrathecal baclofen pump for severe spasticity refractory to oral therapy",
      "Alcohol use disorder (off-label, emerging use — not primary Step 1 indication)",
    ],
    adverseEffects: [
      "Sedation, drowsiness, weakness",
      "Hypotonia and impaired coordination",
      "Nausea, constipation",
      "Abrupt withdrawal — seizures, hallucinations, hyperthermia, rebound spasticity, rhabdomyolysis",
      "Intrathecal overdose — respiratory depression, coma",
      "Avoid in epilepsy if seizures worsen (lowers seizure threshold in some patients)",
    ],
    boardsPearls: [
      "Baclofen = GABA-B receptor agonist — reduces spasticity at spinal level",
      "vs benzodiazepines — benzos act on GABA-A; baclofen on GABA-B",
      "Do NOT stop abruptly — withdrawal can cause seizures and autonomic instability",
      "Intrathecal pump delivers drug directly to CSF for severe spasticity",
      "Overdose → CNS depression, flaccidity, respiratory depression",
      "Used for MS and spinal cord injury spasticity",
      "Dantrolene — dedicated entry; RyR antagonist for malignant hyperthermia and spasticity",
      "vs succinylcholine — NMJ depolarizing blocker; not antispasticity oral agent",
    ],
  },
  {
    id: "clonazepam",
    name: "Clonazepam",
    etymology:
      "chloro- = chlorine substituent + -azepam = benzodiazepine suffix",
    aliases: ["clonazepam", "klonopin", "clonazepam tablets"],
    drugClass: "Benzodiazepine (long acting)",
    mechanism:
      "Potentiates GABA-A receptor inhibitory neurotransmission → neuronal hyperpolarization; high potency with long duration from active metabolites.",
    indications: [
      "Seizure disorders (absence, myoclonic, Lennox-Gastaut)",
      "Panic disorder",
      "Akathisia (adjunct)",
    ],
    adverseEffects: [
      "Sedation, cognitive slowing",
      "Dependence and withdrawal seizures",
      "Salivary hypersecretion (drooling in children)",
      "Paradoxical behavioral disinhibition (rare)",
    ],
    boardsPearls: [
      "Long-acting high-potency benzo — used for epilepsy and panic disorder",
      "Abrupt discontinuation → withdrawal seizures — taper gradually",
      "vs lorazepam — clonazepam longer acting, more maintenance anticonvulsant use",
      "Avoid combining with other CNS depressants",
      "Peds: used in pediatric epilepsy syndromes; monitor behavior and drooling",
    ],
  },
  {
    id: "tricyclic-antidepressants",
    name: "Tricyclic Antidepressant",
    etymology:
      "tri = three + cyclic = ringed structure + anti = against + depressant/depression",
    aliases: ["tricyclic antidepressant", "tca", "tricyclics", "tca class"],
    drugClass: "Antidepressant class (tricyclics)",
    mechanism:
      "Inhibit presynaptic norepinephrine and serotonin reuptake (NET/SERT blockade) and also antagonize muscarinic, histamine H1, and alpha-1 receptors; at toxic levels block fast cardiac sodium channels causing QRS widening and malignant arrhythmias.",
    indications: [
      "Major depressive disorder (less first-line than SSRIs/SNRIs due to toxicity profile)",
      "Neuropathic pain and chronic pain syndromes",
      "Migraine prophylaxis",
      "Selected uses such as nocturnal enuresis (imipramine, selected cases)",
    ],
    adverseEffects: [
      "Anticholinergic effects: dry mouth, constipation, urinary retention, blurred vision, confusion",
      "Sedation and orthostatic hypotension",
      "Weight gain and sexual dysfunction",
      "Cardiotoxicity/seizures in overdose (sodium channel blockade, QRS prolongation)",
    ],
    boardsPearls: [
      "TCA overdose with wide QRS -> treat with sodium bicarbonate",
      "Classic toxicity triad: coma, convulsions, cardiotoxicity",
      "TCAs are more lethal in overdose than SSRIs",
      "Examples: amitriptyline, nortriptyline, imipramine, desipramine, clomipramine",
      "Avoid combining with MAOIs due to serotonin toxicity/hypertensive interaction risk",
    ],
  },
  {
    id: "amitriptyline",
    name: "Amitriptyline",
    etymology:
      "ami- = amine substituent + tri- = three rings + -ptyline = tricyclic antidepressant suffix",
    mnemonic: 'Kid on a tricycle TRIPPING, saying "AM I TRIPPING right now?"',
    aliases: [
      "amitriptyline",
      "amitriptyline hcl",
      "elavil",
      "tca amitriptyline",
    ],
    drugClass: "Tricyclic antidepressant (TCA)",
    mechanism:
      "Inhibits presynaptic reuptake of norepinephrine and serotonin; also blocks muscarinic, histamine H1, and α1-adrenergic receptors; quinidine-like fast sodium channel blockade at high levels → cardiac toxicity.",
    indications: [
      "Major depressive disorder (less first-line today)",
      "Neuropathic pain (diabetic neuropathy, postherpetic neuralgia)",
      "Migraine prophylaxis",
      "Tension-type headache prophylaxis",
      "Enuresis (off-label historical use)",
    ],
    adverseEffects: [
      "Anticholinergic effects (dry mouth, constipation, urinary retention, blurred vision, confusion)",
      "Sedation and orthostatic hypotension",
      "Cardiotoxicity in overdose — wide QRS, arrhythmias, seizures (sodium channel blockade)",
      "Weight gain",
      "Sexual dysfunction",
    ],
    boardsPearls: [
      "TCA overdose: QRS widening → give sodium bicarbonate (sodium channel blockade like quinidine)",
      "Do NOT give physostigmine for TCA overdose with QRS prolongation or seizures",
      "3 C's of TCA toxicity: Convulsions, Coma, Cardiotoxicity",
      "Also blocks reuptake of NE/5-HT — takes weeks for antidepressant effect",
      "vs SSRIs — TCAs more anticholinergic and lethal in overdose",
      "Peds: rarely first-line for depression; migraine prophylaxis in adolescents per specialist guidance",
    ],
  },
  {
    id: "imipramine",
    name: "Imipramine",
    etymology:
      "imi- = iminodibenzyl naming element + -pramine = tricyclic antidepressant suffix",
    aliases: [
      "imipramine",
      "imipramine hcl",
      "imipramine hydrochloride",
      "tofranil",
      "tca imipramine",
    ],
    drugClass: "Tricyclic antidepressant (TCA)",
    mechanism:
      "Inhibits presynaptic reuptake of norepinephrine and serotonin; also blocks muscarinic, histamine H1, and α1-adrenergic receptors; hepatic demethylation produces desipramine (more NE-selective metabolite); quinidine-like sodium channel blockade at toxic doses.",
    indications: [
      "Major depressive disorder (historical first TCA; less first-line today)",
      "Nocturnal enuresis in children (after behavioral therapy)",
      "Panic disorder and chronic pain (selected cases)",
    ],
    adverseEffects: [
      "Anticholinergic effects (dry mouth, constipation, urinary retention, blurred vision)",
      "Sedation and orthostatic hypotension",
      "Cardiotoxicity in overdose — wide QRS, arrhythmias, seizures",
      "Weight gain and sexual dysfunction",
    ],
    boardsPearls: [
      "Prototype TCA — metabolized to desipramine (more noradrenergic)",
      "FDA-approved for childhood enuresis — one of few TCAs with pediatric indication",
      "TCA overdose: sodium bicarbonate for QRS widening",
      "vs clomipramine — imipramine less serotonergic; clomipramine preferred for OCD",
      "Avoid with MAOIs — serotonin syndrome/hypertensive crisis risk",
      "Peds: enuresis indication; monitor cardiac effects; not first-line for pediatric depression",
    ],
  },
  {
    id: "clomipramine",
    name: "Clomipramine",
    etymology:
      "chloro- = chlorine substituent + imipramine = parent tricyclic structure",
    mnemonic:
      "CLONE of a child riding a tricycle getting hit (IMPRINTED) by a dodgeball.",
    aliases: [
      "clomipramine",
      "clomipramine hcl",
      "clomipramine hydrochloride",
      "anafranil",
      "tca clomipramine",
    ],
    drugClass: "Tricyclic antidepressant (TCA)",
    mechanism:
      "Potent inhibitor of serotonin reuptake among TCAs (strong SERT blockade) with additional NET inhibition; also anticholinergic, antihistaminic, and α1-blocking effects; sodium channel blockade at overdose.",
    indications: [
      "Obsessive-compulsive disorder (historically first-line before SSRIs)",
      "Major depressive disorder",
      "Panic disorder and chronic pain syndromes (selected cases)",
    ],
    adverseEffects: [
      "Anticholinergic toxicity (constipation, urinary retention, confusion)",
      "Sedation, orthostatic hypotension, weight gain",
      "Sexual dysfunction",
      "Seizure risk (higher than some TCAs)",
      "Cardiotoxicity in overdose — wide QRS, arrhythmias",
    ],
    boardsPearls: [
      "Most serotonergic TCA — classic for OCD before SSRIs (now fluoxetine/fluvoxamine often preferred)",
      "Strong SERT inhibition → serotonin syndrome risk with MAOIs, SSRIs, linezolid",
      "TCA overdose management — sodium bicarbonate for QRS prolongation",
      "vs imipramine — clomipramine more anti-OCD serotonergic activity",
      "vs SSRIs — clomipramine more anticholinergic and lethal in overdose",
      "Peds: FDA-approved for OCD in children ≥10; ECG monitoring; suicidality warning",
    ],
  },
  {
    id: "quetiapine",
    name: "Quetiapine",
    etymology:
      "que- = quinazoline/dibenzothiazepine naming element + -tiapine = atypical antipsychotic suffix",
    mnemonic:
      "Sign in art museum saying 'QUIET please, only whispering is appropriate'",
    aliases: [
      "quetiapine",
      "quetiapine fumarate",
      "seroquel",
      "low-dose quetiapine",
    ],
    drugClass: "Atypical (second-generation) antipsychotic",
    mechanism:
      "Antagonizes dopamine D2 and serotonin 5-HT2A receptors (ratio favors 5-HT2A blockade at low doses); also blocks H1 and α1 receptors → sedation and orthostasis; weak anticholinergic activity.",
    indications: [
      "Schizophrenia",
      "Bipolar disorder (mania and depression)",
      "Major depressive disorder (adjunct)",
      "Insomnia (low-dose off-label — H1 sedation)",
    ],
    adverseEffects: [
      "Sedation and orthostatic hypotension",
      "Metabolic syndrome — weight gain, hyperglycemia, dyslipidemia",
      "Hyperprolactinemia (less than typical antipsychotics)",
      "QT prolongation (dose-related)",
      "Rare: agranulocytosis, NMS",
    ],
    boardsPearls: [
      "Atypical antipsychotic — less EPS than haloperidol but significant metabolic effects",
      "Low-dose quetiapine used for sleep via H1 blockade (not FDA-approved for insomnia alone)",
      "Monitor glucose, lipids, weight — metabolic syndrome risk",
      "vs haloperidol — quetiapine more sedating/metabolic, less EPS",
      "Elderly with dementia-related psychosis — increased mortality with antipsychotics",
      "Peds: FDA indications for schizophrenia/bipolar in adolescents; metabolic monitoring essential",
    ],
  },
  {
    id: "ramelteon",
    name: "Ramelteon",
    etymology:
      "ramel- = melatonin receptor agonist naming element + -teon = hypnotic suffix",
    mnemonic: "MELT away sign above a mattress at the ZZZ store",
    aliases: ["ramelteon", "rozerem", "melatonin receptor agonist ramelteon"],
    drugClass: "Melatonin receptor agonist (MT1/MT2)",
    mechanism:
      "Selectively agonizes melatonin MT1 and MT2 receptors in the suprachiasmatic nucleus → promotes sleep onset without GABA receptor activity; no significant abuse potential.",
    indications: ["Insomnia characterized by difficulty with sleep onset"],
    adverseEffects: [
      "Dizziness, fatigue",
      "Worsening insomnia (rare)",
      "No significant respiratory depression or dependence",
      "Avoid with fluvoxamine (CYP1A2 inhibition ↑ levels)",
    ],
    boardsPearls: [
      "Melatonin receptor agonist — not a benzodiazepine or Z-drug",
      "No DEA scheduled abuse potential unlike benzos",
      "Does not cause rebound insomnia or withdrawal like GABAergic hypnotics",
      "vs diphenhydramine — ramelteon no anticholinergic toxidrome",
      "vs zolpidem — ramelteon acts on circadian sleep-onset pathway, not GABA-A",
      "Peds: not routinely used; melatonin sometimes used in pediatric circadian disorders under specialist care",
    ],
  },
  {
    id: "suvorexant",
    name: "Suvorexant",
    etymology:
      "suv- = suvorexant proprietary stem + -orexant = orexin receptor antagonist suffix",
    aliases: [
      "suvorexant",
      "belsomra",
      "dual orexin receptor antagonist",
      "dora suvorexant",
      "orexin receptor antagonist suvorexant",
      "orexin antagonist suvorexant",
    ],
    drugClass: "Dual orexin receptor antagonist (DORA)",
    mechanism:
      "Antagonizes orexin-1 (OX1R) and orexin-2 (OX2R) receptors → blocks lateral hypothalamic hypocretin/orexin wake-promoting signal → ↓ arousal and facilitates sleep without direct GABA-A receptor modulation.",
    indications: [
      "Insomnia characterized by difficulty with sleep onset and/or sleep maintenance",
    ],
    adverseEffects: [
      "Somnolence and next-day impairment (dose-related)",
      "Abnormal dreams, sleep paralysis (rare)",
      "Headache, dizziness",
      "No significant respiratory depression as monotherapy (unlike GABAergic hypnotics)",
      "CYP3A4 interactions — avoid with strong inhibitors",
    ],
    boardsPearls: [
      "DORA — dual orexin receptor antagonist; blocks wake-promoting orexin/hypocretin pathway",
      "Non-GABA hypnotic — unlike benzodiazepines and Z-drugs; no flumazenil reversal",
      "vs ramelteon — suvorexant blocks orexin wake signal; ramelteon agonizes melatonin MT1/MT2",
      "vs zolpidem — Z-drugs modulate GABA-A; suvorexant targets OX1R/OX2R",
      "Narcolepsy link — orexin neuron loss causes wake instability; suvorexant pharmacologically opposes orexin signaling",
      "Schedule IV controlled substance — some abuse potential",
      "Elderly — increased somnolence; use lowest effective dose",
    ],
  },
  {
    id: "zolpidem",
    name: "Zolpidem",
    etymology:
      "zol- = hypnotic naming element + -pidem = imidazopyridine sedative-hypnotic suffix",
    mnemonic: "ZZZ mattress store, a PEDO sitting on a mattress",
    aliases: [
      "zolpidem",
      "zolpidem tartrate",
      "ambien",
      "z-drug zolpidem",
      "imidazopyridine hypnotic",
    ],
    drugClass: "Nonbenzodiazepine hypnotic (Z-drug)",
    mechanism:
      "Selectively binds benzodiazepine site on GABA-A receptors with preference for α1 subunits → enhances GABAergic inhibition → rapid sleep onset with less anxiolytic/muscle-relaxant effect than classic benzodiazepines at hypnotic doses.",
    indications: ["Short-term treatment of insomnia (sleep-onset difficulty)"],
    adverseEffects: [
      "Sedation, dizziness, headache",
      "Complex sleep behaviors (sleepwalking, sleep-driving, amnesia)",
      "Dependence and withdrawal insomnia with chronic use",
      "Respiratory depression when combined with CNS depressants",
      "Falls and cognitive impairment in elderly",
    ],
    boardsPearls: [
      "Z-drug — GABA-A modulator like benzos but more α1-selective hypnotic profile",
      "Short acting — rebound insomnia and dependence with prolonged use",
      "vs benzodiazepines — less muscle relaxation/anxiolysis at hypnotic dose but still GABAergic",
      "vs ramelteon — zolpidem is GABAergic; ramelteon is melatonin receptor agonist",
      "Elderly — increased fall risk; use lowest dose",
      "Schedule IV controlled substance — abuse potential",
    ],
  },
  {
    id: "zaleplon",
    name: "Zaleplon",
    etymology:
      "zale- = pyrazolopyrimidine hypnotic naming element + -plon = nonbenzodiazepine sedative-hypnotic suffix",
    mnemonic: "ZZZ mattress store, a LEPRECHAUN sitting on a mattress",
    aliases: [
      "zaleplon",
      "sonata",
      "z-drug zaleplon",
      "pyrazolopyrimidine hypnotic",
    ],
    drugClass: "Nonbenzodiazepine hypnotic (Z-drug)",
    mechanism:
      "Selectively binds benzodiazepine site on GABA-A receptors with α1 subunit preference → enhances GABAergic inhibition → very rapid sleep onset; ultra-short half-life limits residual sedation.",
    indications: [
      "Short-term treatment of insomnia (especially sleep-onset or middle-of-the-night awakening with ≥4 h remaining before wake time)",
    ],
    adverseEffects: [
      "Sedation, dizziness, headache",
      "Complex sleep behaviors (sleepwalking, amnesia)",
      "Dependence and rebound insomnia with chronic use",
      "Respiratory depression when combined with CNS depressants",
      "Falls and cognitive impairment in elderly",
    ],
    boardsPearls: [
      "Z-drug — GABA-A α1-selective modulator like zolpidem/eszopiclone",
      "Ultra-short half-life (~1 h) — least next-morning sedation of Z-drugs; can redose for middle-of-night awakening",
      "vs zolpidem — zaleplon shorter acting; better when residual sedation is concern",
      "vs eszopiclone — zaleplon for sleep-onset; eszopiclone better for sleep maintenance (longer half-life)",
      "Still Schedule IV — dependence and complex sleep behaviors possible",
      "Flumazenil does not reliably reverse Z-drug overdose",
      "Elderly — increased fall risk; use lowest effective dose",
    ],
  },
  {
    id: "eszopiclone",
    name: "Eszopiclone",
    etymology:
      "es- = S-enantiomer prefix + zopiclone = cyclopyrrolone sedative-hypnotic stem + -one = ketone/lactam suffix",
    mnemonic:
      "ZZZ mattress store, a man in a PICKLE outfit sitting on a mattress",
    aliases: [
      "eszopiclone",
      "lunesta",
      "z-drug eszopiclone",
      "cyclopyrrolone hypnotic",
      "s-zopiclone",
    ],
    drugClass: "Nonbenzodiazepine hypnotic (Z-drug)",
    mechanism:
      "S-enantiomer of zopiclone; binds benzodiazepine site on GABA-A receptors with α1 subunit preference → enhances GABAergic inhibition → sleep onset and maintenance with intermediate duration of action.",
    indications: [
      "Short-term treatment of insomnia (sleep-onset and sleep-maintenance difficulty)",
    ],
    adverseEffects: [
      "Unpleasant taste (metallic/bitter) — classic adverse effect",
      "Sedation, dizziness, headache",
      "Complex sleep behaviors (sleepwalking, sleep-driving, amnesia)",
      "Dependence and withdrawal insomnia with chronic use",
      "Respiratory depression when combined with CNS depressants",
      "Falls and next-day impairment in elderly",
    ],
    boardsPearls: [
      "Z-drug — GABA-A α1-selective modulator; active S-enantiomer of racemic zopiclone",
      "Metallic/unpleasant taste — distinctive boards adverse effect",
      "Longer half-life than zaleplon — useful for sleep maintenance; more next-day sedation risk than zaleplon",
      "vs zolpidem — similar GABAergic Z-drug profile; eszopiclone emphasizes maintenance + taste side effect",
      "vs ramelteon — eszopiclone is GABAergic; ramelteon is melatonin receptor agonist without dependence",
      "Schedule IV controlled substance — abuse potential",
      "Elderly — increased fall and cognitive impairment risk",
    ],
  },
  {
    id: "trazodone",
    name: "Trazodone",
    etymology:
      "tra- = triazolopyridine naming element + -zodone = antidepressant/sedative suffix",
    mnemonic:
      "TROMBONIST holding a single extinguished candle (α1 antagonist).",
    aliases: ["trazodone", "trazodone hcl", "desyrel", "oleptro"],
    drugClass:
      "Serotonin antagonist and reuptake inhibitor (SARI); atypical antidepressant",
    mechanism:
      "Weak serotonin reuptake inhibition plus potent 5-HT2A (and H1, α1) receptor antagonism → antidepressant effects at higher doses; strong H1 blockade at low doses → sedation and hypnotic use without anticholinergic burden of TCAs.",
    indications: [
      "Major depressive disorder (often adjunct or when sedation desired)",
      "Insomnia (low-dose off-label)",
      "Anxiety with depression (selected cases)",
    ],
    adverseEffects: [
      "Sedation and orthostatic hypotension",
      "Priapism — medical emergency (α1 blockade)",
      "Dry mouth, dizziness",
      "Serotonin syndrome with MAOIs or other serotonergic drugs",
      "Rare cardiac arrhythmias at high doses (QT prolongation)",
    ],
    boardsPearls: [
      "Trazodone — 5-HT2A antagonist + weak SERT inhibition; very sedating at low doses",
      "Priapism is classic boards adverse effect — urologic emergency",
      "Often used off-label for insomnia at low dose (25–100 mg)",
      "vs SSRIs — less sexual dysfunction but more sedation and orthostasis",
      "vs TCAs — less anticholinergic; still avoid MAOIs",
      "Peds: not routinely first-line; priapism risk applies to adolescents",
    ],
  },
  {
    id: "mirtazapine",
    name: "Mirtazapine",
    etymology:
      "mir- = proprietary stem + taz- = triazolobenzodiazepine-like ring + -epine = antidepressant suffix — tetracyclic noradrenergic and specific serotonergic antidepressant (NaSSA)",
    mnemonic: "(mnemonic not yet written)",
    aliases: [
      "mirtazapine",
      "mirtazapine hcl",
      "remeron",
      "nassa",
      "noradrenergic and specific serotonergic antidepressant",
    ],
    drugClass:
      "Tetracyclic antidepressant (NaSSA — noradrenergic and specific serotonergic antidepressant)",
    mechanism:
      "Central α2-adrenergic autoreceptor and heteroreceptor antagonism → disinhibition of presynaptic NE and 5-HT release → ↑ synaptic norepinephrine and serotonin; also antagonizes 5-HT2A/2C, 5-HT3, and H1 receptors — net antidepressant effect with prominent sedation and appetite stimulation from H1 blockade.",
    indications: [
      "Major depressive disorder (especially with insomnia, anorexia, or nausea)",
      "Adjunct in refractory depression (off-label combinations)",
      "Appetite stimulation in cachexia or anorexia (off-label)",
    ],
    adverseEffects: [
      "Sedation and increased appetite → weight gain",
      "Dry mouth, dizziness, constipation",
      "Orthostatic hypotension (α1 effects at higher doses)",
      "Agranulocytosis (rare)",
      "Serotonin syndrome with MAOIs or other serotonergic drugs",
      "Elevated cholesterol/triglycerides with chronic use",
    ],
    boardsPearls: [
      "Mirtazapine — α2 antagonist → ↑ NE and 5-HT release (not reuptake inhibition)",
      "Also blocks 5-HT2A/2C and H1 → sedation and weight gain are classic",
      "Lower doses often more sedating than higher doses (H1 vs α2 balance)",
      "vs SSRIs — less sexual dysfunction and GI upset; more weight gain and sedation",
      "vs trazodone — both sedating atypicals; mirtazapine ↑ appetite more prominently",
      "vs TCAs — less anticholinergic and cardiotoxic in overdose",
      "Useful depression vignette: elderly patient with insomnia, poor appetite, weight loss",
      "Peds: not routinely first-line; same serotonergic precautions apply in adolescents",
    ],
    distinguishFrom: [
      "SSRIs — SERT reuptake inhibition without α2 antagonism",
      "Trazodone — SARI with priapism risk; similar sedation but different receptor profile",
      "Olanzapine — antipsychotic also causing weight gain; not primary antidepressant mechanism",
      "Cyproheptadine — H1/5-HT2 antagonist used for appetite stimulation, not antidepressant",
      "TCAs — reuptake blockade plus anticholinergic and Na⁺ channel toxicity",
    ],
  },
  {
    id: "ssris",
    name: "Ssri",
    etymology:
      "serotonin = 5-hydroxytryptamine + reuptake + inhibitor = blocker of presynaptic transporter",
    aliases: [
      "ssri",
      "ssri's",
      "selective serotonin reuptake inhibitor",
      "serotonin reuptake inhibitor",
      "serotonergic antidepressant",
    ],
    drugClass: "Drug class",
    mechanism:
      "Selectively block presynaptic serotonin transporter (SERT) → ↓ 5-HT reuptake → ↑ synaptic serotonin → antidepressant, anxiolytic, and anti-obsessional effects over weeks; minimal direct NE reuptake blockade at therapeutic doses.",
    indications: [
      "Major depressive disorder",
      "Generalized anxiety disorder",
      "Panic disorder, OCD, PTSD",
      "Bulimia nervosa (fluoxetine)",
      "Premenstrual dysphoric disorder",
    ],
    adverseEffects: [
      "GI upset, sexual dysfunction, insomnia or activation",
      "Serotonin syndrome (especially with MAOIs or other serotonergics)",
      "Bleeding risk, hyponatremia (SIADH in elderly)",
      "Discontinuation syndrome (especially paroxetine)",
      "FDA boxed warning — increased suicidality in young adults early in treatment",
    ],
    boardsPearls: [
      "Examples: fluoxetine, sertraline, paroxetine, citalopram, escitalopram",
      "First-line for depression and anxiety on Step 1 — rule out bipolar before starting",
      "Never combine with MAOIs — serotonin syndrome; washout periods required (fluoxetine longest)",
      "Serotonin syndrome: hyperthermia, clonus, agitation, autonomic instability",
      "vs SNRIs — SSRIs do not significantly block NET; SNRIs better for some pain syndromes",
      "vs TCAs — SSRIs safer in overdose, fewer anticholinergic effects",
      "Peds: fluoxetine approved for pediatric MDD/OCD; monitor for activation and suicidality",
    ],
    distinguishFrom: [
      "SNRIs — also inhibit norepinephrine reuptake (duloxetine, venlafaxine)",
      "TCAs — nonselective reuptake blockade plus anticholinergic and Na⁺ channel effects",
      "MAO inhibitors — prevent monoamine breakdown; dangerous combination with SSRIs",
      "Bupropion — dopamine/NE reuptake inhibitor without serotonergic activity",
    ],
  },
  {
    id: "fluoxetine",
    name: "Fluoxetine",
    etymology:
      "flu- = fluorinated naming element + -oxetine = SSRI antidepressant suffix",
    mnemonic:
      "FLY OUT poster on Express Trips travel agency wall (SSRI) Class effects: serotonin syndrome, SIADH, discontinuation syndrome (least with fluoxetine).",
    aliases: [
      "fluoxetine",
      "fluoxetine hcl",
      "fluoxetine hydrochloride",
      "prozac",
      "ssri fluoxetine",
    ],
    drugClass: "SSRI",
    mechanism:
      "Selectively inhibits presynaptic serotonin (5-HT) reuptake transporter (SERT) → ↑ synaptic serotonin → antidepressant, anxiolytic, and anti-obsessional effects.",
    indications: [
      "Major depressive disorder",
      "OCD, panic disorder, bulimia nervosa",
      "PTSD",
      "Premenstrual dysphoric disorder",
    ],
    adverseEffects: [
      "GI upset, sexual dysfunction, insomnia or activation",
      "Serotonin syndrome (with MAOIs, other serotonergic drugs)",
      "Bleeding risk (↓ platelet serotonin)",
      "Hyponatremia (SIADH, especially elderly)",
      "Increased suicidality in young adults early in treatment (FDA boxed warning)",
    ],
    boardsPearls: [
      "Long half-life and active metabolite norfluoxetine — long washout; fewer withdrawal symptoms than short-acting SSRIs",
      "Do not combine with MAOIs — wait washout period (5 weeks after fluoxetine before MAOI)",
      "Serotonin syndrome: hyperthermia, clonus, agitation, autonomic instability",
      "FDA-approved high-dose fluoxetine for bulimia nervosa",
      "CYP2D6 inhibitor — drug interactions (e.g., ↑ TCA levels, ↓ tamoxifen activation)",
      "vs paroxetine — fluoxetine longer acting, less anticholinergic",
      "Peds: FDA-approved for MDD in children ≥8 and OCD in children ≥7; monitor for activation/suicidality",
    ],
  },
  {
    id: "citalopram",
    name: "Citalopram",
    etymology:
      "cital- = phthalane naming element + -opram = SSRI antidepressant suffix",
    mnemonic:
      "CITY poster on Express Trips travel agency wall (SSRI) Class effects: serotonin syndrome, SIADH, discontinuation syndrome (least with fluoxetine).",
    aliases: [
      "citalopram",
      "citalopram hcl",
      "citalopram hydrobromide",
      "celexa",
      "ssri citalopram",
    ],
    drugClass: "SSRI",
    mechanism:
      "Selectively inhibits presynaptic serotonin reuptake transporter (SERT) → ↑ synaptic serotonin; racemic mixture of R- and S-enantiomers (escitalopram is S-enantiomer alone).",
    indications: [
      "Major depressive disorder",
      "Generalized anxiety disorder",
      "Panic disorder",
    ],
    adverseEffects: [
      "GI upset, sexual dysfunction, insomnia or activation",
      "QT prolongation at high doses — dose ceiling in elderly",
      "Serotonin syndrome with MAOIs or other serotonergics",
      "Hyponatremia (SIADH) in elderly",
      "Discontinuation syndrome if stopped abruptly",
    ],
    boardsPearls: [
      "SSRI with FDA dose limit due to QT prolongation — especially >40 mg/day or in elderly/CYP2C19 poor metabolizers",
      "Racemic drug — escitalopram is active S-enantiomer with similar efficacy at lower dose",
      "vs escitalopram — citalopram is racemic; escitalopram is purified S-isomer",
      "Do not combine with MAOIs — serotonin syndrome",
      "vs TCAs — safer in overdose",
      "Peds: not primary pediatric SSRI vs fluoxetine/sertraline; use specialist guidance",
    ],
  },
  {
    id: "escitalopram",
    name: "Escitalopram",
    etymology:
      "Es- = S-enantiomer + cital- = phthalane naming element + -opram = SSRI antidepressant suffix — purified S-isomer of citalopram racemate",
    aliases: [
      "escitalopram",
      "escitalopram oxalate",
      "lexapro",
      "s-citalopram",
      "s citalopram",
      "ssri escitalopram",
    ],
    drugClass: "SSRI (selective serotonin reuptake inhibitor)",
    mechanism:
      "Selectively inhibits presynaptic serotonin transporter (SERT) → ↑ synaptic serotonin → antidepressant, anxiolytic, and anti-obsessional effects; S-enantiomer of citalopram racemate — generally effective at lower doses than racemic citalopram with less QT concern at equivalent therapeutic dose.",
    indications: [
      "Major depressive disorder",
      "Generalized anxiety disorder",
      "Panic disorder",
      "Social anxiety disorder (social phobia)",
    ],
    adverseEffects: [
      "GI upset, nausea (often transient)",
      "Sexual dysfunction (delayed orgasm, decreased libido)",
      "Insomnia or somnolence",
      "Activation/agitation early in treatment (monitor suicidality in youth)",
      "Serotonin syndrome with MAOIs, linezolid, tramadol, or other serotonergics",
      "Hyponatremia (SIADH) especially in elderly",
      "Discontinuation syndrome if stopped abruptly",
      "Less QT prolongation than high-dose racemic citalopram at standard doses",
    ],
    boardsPearls: [
      "Escitalopram = S-enantiomer of citalopram — active isomer alone",
      "SSRI first-line for MDD, GAD, panic disorder, social anxiety",
      "vs citalopram — escitalopram is S-isomer only; lower dose often equivalent; less QT issue",
      "Do not combine with MAOIs — serotonin syndrome",
      "Takes 4–6 weeks for full antidepressant effect; may worsen anxiety briefly at start",
      "vs paroxetine — escitalopram less anticholinergic and less CYP2D6 inhibition",
      "Peds: used off-label in adolescents for anxiety/depression with suicidality monitoring; not first-line vs fluoxetine for all pediatric indications",
    ],
  },
  {
    id: "paroxetine",
    name: "Paroxetine",
    etymology:
      "par- = phenylpiperidine naming element + -oxetine = SSRI antidepressant suffix",
    mnemonic:
      "PARROT AIR poster on Express Trips travel agency wall (SSRI) Class effects: serotonin syndrome, SIADH, discontinuation syndrome (least with fluoxetine).",
    aliases: [
      "paroxetine",
      "paroxetine hcl",
      "paroxetine hydrochloride",
      "paxil",
      "ssri paroxetine",
    ],
    drugClass: "SSRI",
    mechanism:
      "Potent selective serotonin reuptake inhibition; also weak muscarinic antagonism among SSRIs → some anticholinergic effects; strong CYP2D6 inhibition.",
    indications: [
      "Major depressive disorder",
      "Generalized anxiety disorder, panic disorder, social anxiety disorder",
      "OCD and PTSD",
      "Premenstrual dysphoric disorder",
    ],
    adverseEffects: [
      "Sexual dysfunction, weight gain",
      "Sedation and anticholinergic effects (dry mouth, constipation) — more than other SSRIs",
      "Discontinuation syndrome — worst among SSRIs (short half-life)",
      "Serotonin syndrome with MAOIs",
      "Teratogenic concerns in first trimester (cardiac defects — clinical context)",
    ],
    boardsPearls: [
      "Most anticholinergic SSRI — sedating; significant discontinuation syndrome if stopped abruptly",
      "Potent CYP2D6 inhibitor — ↑ TCA levels, ↓ tamoxifen activation to endoxifen (see tamoxifen entry)",
      "Short half-life — missed doses cause withdrawal-like symptoms",
      "vs fluoxetine — paroxetine shorter acting, more discontinuation issues",
      "Never combine with MAOIs",
      "Peds: approved for OCD in children ≥8; monitor suicidality",
    ],
  },
  {
    id: "fluvoxamine",
    name: "Fluvoxamine",
    etymology:
      "flu- = fluorinated naming element + vox- = voice/expression naming element + -amine = amine antidepressant suffix",
    aliases: [
      "fluvoxamine",
      "fluvoxamine maleate",
      "luvox",
      "ssri fluvoxamine",
      "fluvoxamine cr",
      "fluvoxamine er",
    ],
    drugClass: "SSRI",
    mechanism:
      "Selectively inhibits presynaptic serotonin reuptake transporter (SERT) → ↑ synaptic serotonin; among SSRIs, notable for potent inhibition of CYP1A2 (and CYP2C19/CYP3A4 to lesser degrees) → many drug–drug interactions.",
    indications: [
      "Obsessive-compulsive disorder (FDA-approved; often high-dose SSRI of choice with fluoxetine)",
      "Social anxiety disorder",
      "Major depressive disorder (outside US in some regions)",
    ],
    adverseEffects: [
      "Nausea, GI upset, sexual dysfunction",
      "Sedation (often taken at bedtime)",
      "Serotonin syndrome with MAOIs or other serotonergics",
      "Hyponatremia (SIADH), especially in elderly",
      "Discontinuation syndrome if stopped abruptly",
      "Drug interactions via CYP1A2 inhibition (caffeine, clozapine, olanzapine, theophylline)",
    ],
    boardsPearls: [
      "SSRI with strong FDA OCD indication — used at higher doses similar to fluoxetine for OCD",
      "Potent CYP1A2 inhibitor — ↑ levels of caffeine, clozapine, olanzapine, theophylline, tizanidine",
      "vs fluoxetine — fluvoxamine shorter half-life, more CYP1A2 interactions, more sedating",
      "vs sertraline — fluvoxamine more CYP1A2 inhibition and sedation",
      "Never combine with MAOIs — serotonin syndrome",
      "OCD often requires higher SSRI doses and longer trial than depression",
      "Peds: FDA-approved for OCD in children ≥8; monitor activation and suicidality",
    ],
  },
  {
    id: "sertraline",
    name: "Sertraline",
    etymology:
      "ser- = serotonin-related naming element + -traline = SSRI antidepressant suffix",
    mnemonic:
      "DESERT AIRLINE poster on Express Trips travel agency wall (SSRI) Class effects: serotonin syndrome, SIADH, discontinuation syndrome (least with fluoxetine).",
    aliases: [
      "sertraline",
      "sertraline hcl",
      "sertraline hydrochloride",
      "zoloft",
      "ssri sertraline",
      "sertraline hydrochloride tablet",
    ],
    drugClass: "SSRI",
    mechanism:
      "Selectively inhibits presynaptic serotonin reuptake transporter (SERT) → ↑ synaptic serotonin; weak dopamine reuptake inhibition at higher doses; moderate CYP2D6 inhibition.",
    indications: [
      "Major depressive disorder",
      "OCD, panic disorder, PTSD, social anxiety disorder",
      "Premenstrual dysphoric disorder",
      "Post-MI depression and anxiety with cardiac disease (evidence for safety in CAD)",
    ],
    adverseEffects: [
      "GI upset (nausea, diarrhea) — often improves with food",
      "Sexual dysfunction, insomnia or activation",
      "Serotonin syndrome with MAOIs or other serotonergics",
      "Hyponatremia (SIADH) in elderly",
      "Bleeding risk with NSAIDs/anticoagulants (↓ platelet serotonin)",
      "Discontinuation syndrome if stopped abruptly",
    ],
    boardsPearls: [
      "Broad-spectrum SSRI — depression, OCD, panic, PTSD, social anxiety, PMDD",
      "Often first-line SSRI with fluoxetine and escitalopram for many indications",
      "Moderate CYP2D6 inhibitor — may ↑ TCA levels and ↓ tamoxifen activation",
      "vs fluoxetine — sertraline shorter half-life than fluoxetine but still intermediate; fewer CYP1A2 issues than fluvoxamine",
      "vs paroxetine — sertraline less anticholinergic, less discontinuation syndrome",
      "Safe in cardiovascular disease compared with TCAs — studied post-MI",
      "Do not use SSRI monotherapy in bipolar depression without mood stabilizer",
      "Peds: FDA-approved for MDD in children ≥6 and OCD in children ≥6; monitor suicidality",
    ],
  },
  {
    id: "bupropion",
    name: "Bupropion",
    etymology:
      "bu- = butanone naming element + propion = propionic acid derivative",
    mnemonic:
      'PRO basketball player; graffiti "NET DAT" ball pro (inhibits NET and DAT).',
    aliases: [
      "bupropion",
      "bupropion hcl",
      "bupropion hydrochloride",
      "wellbutrin",
      "zyban",
      "ndri bupropion",
    ],
    drugClass:
      "Norepinephrine-dopamine reuptake inhibitor (NDRI); atypical antidepressant",
    mechanism:
      "Inhibits presynaptic norepinephrine and dopamine reuptake with minimal direct serotonin reuptake inhibition → antidepressant and smoking-cessation effects without typical SSRI serotonergic profile; lowers seizure threshold.",
    indications: [
      "Major depressive disorder",
      "Seasonal affective disorder",
      "Smoking cessation (bupropion SR as Zyban)",
      "ADHD (off-label in adults)",
    ],
    adverseEffects: [
      "Insomnia, agitation, anxiety (activating)",
      "Seizures — dose-dependent risk; contraindicated in bulimia/anorexia and seizure disorders",
      "Hypertension",
      "Dry mouth",
      "No significant sexual dysfunction (vs SSRIs)",
    ],
    boardsPearls: [
      "NDRI — ↑ NE and DA, not primary serotonergic drug",
      "Used for depression and smoking cessation",
      "Lowers seizure threshold — avoid in eating disorders, alcohol withdrawal, with other proconvulsants",
      "Do not combine with MAOIs",
      "vs SSRIs — less sexual dysfunction and weight gain; more activating",
      "Can be added to SSRIs for depression with sexual side effects (watch serotonin syndrome if adding serotonergic agents)",
      "Peds: not first-line pediatric antidepressant; seizure risk limits use",
    ],
  },
  {
    id: "varenicline",
    name: "Varenicline",
    etymology:
      "vareni- = proprietary stem + -cline = pharmaceutical suffix — partial nicotinic receptor agonist for smoking cessation",
    mnemonic: "1-800-VERY-CLEAN poster beside smoker",
    aliases: [
      "varenicline",
      "varenicline tartrate",
      "chantix",
      "champix",
      "partial nicotinic agonist varenicline",
      "alpha-4 beta-2 nicotinic agonist varenicline",
    ],
    drugClass: "Partial α4β2 nicotinic acetylcholine receptor agonist",
    mechanism:
      "Partial agonist at α4β2 nicotinic receptors → moderate dopamine release in mesolimbic reward pathway (reduces craving and withdrawal) while competitively blocking nicotine binding → blunts reward from smoking relapse; highest efficacy smoking cessation pharmacotherapy in trials.",
    indications: [
      "Smoking cessation aid — first-line pharmacotherapy alongside counseling",
      "Nicotine dependence",
    ],
    adverseEffects: [
      "Nausea (most common — dose with food)",
      "Vivid dreams, insomnia",
      "Headache",
      "Neuropsychiatric symptoms (mood changes, agitation — monitor; boxed warning history)",
      "Cardiovascular events debated in high-risk populations",
    ],
    boardsPearls: [
      "Varenicline = partial α4β2 nicotinic agonist — reduces craving and blocks nicotine reward",
      "Smoking cessation triad: counseling + NRT or bupropion or varenicline",
      "vs nicotine replacement — NRT is full agonist at nicotinic receptor; patches/gum/lozenge",
      "vs bupropion (Zyban) — NDRI antidepressant; also aids quit attempts",
      "Partial agonist — stimulates receptor enough to reduce withdrawal but blocks full nicotine effect",
      "Nausea limits tolerability — start low and titrate",
    ],
  },
  {
    id: "snris",
    name: "Snri",
    etymology:
      "serotonin + norepinephrine + reuptake + inhibitor = dual transporter blockade",
    aliases: [
      "snri",
      "snri's",
      "serotonin norepinephrine reuptake inhibitor",
      "serotonin-norepinephrine reuptake inhibitor",
      "dual reuptake inhibitor",
    ],
    drugClass: "Drug class",
    mechanism:
      "Inhibit presynaptic serotonin transporter (SERT) and norepinephrine transporter (NET) → ↑ synaptic 5-HT and NE → antidepressant, anxiolytic, and analgesic effects; ascending NE may raise blood pressure.",
    indications: [
      "Major depressive disorder",
      "Generalized anxiety disorder",
      "Diabetic peripheral neuropathy pain",
      "Fibromyalgia",
      "Chronic musculoskeletal pain",
    ],
    adverseEffects: [
      "Nausea, dry mouth, sexual dysfunction",
      "Hypertension (especially venlafaxine at higher doses)",
      "Serotonin syndrome with MAOIs, SSRIs, tramadol, triptans, linezolid",
      "Hepatotoxicity (duloxetine — avoid substantial alcohol use or liver disease)",
      "Discontinuation syndrome if stopped abruptly",
    ],
    boardsPearls: [
      "Examples: duloxetine, venlafaxine, desvenlafaxine, levomilnacipran",
      "vs SSRIs — SNRIs also ↑ NE → better for neuropathic pain and fibromyalgia; monitor BP",
      "Duloxetine FDA-approved for GAD, fibromyalgia, and diabetic neuropathy",
      "Serotonin syndrome boards pearl: SNRI + MAOI or SNRI + SSRI + tramadol",
      "vs TCAs — SNRIs less anticholinergic and safer in overdose",
      "Peds: not routine first-line; specialist use for selected pain/psychiatric indications",
    ],
    distinguishFrom: [
      "SSRIs — selective SERT inhibition without significant NET blockade",
      "TCAs — broader receptor blockade (H1, muscarinic, α1) and Na⁺ channel toxicity",
      "Tramadol — weak opioid with incidental SNRI-like activity, not antidepressant class",
      "Bupropion — DA/NE reuptake inhibitor without serotonergic reuptake blockade",
    ],
  },
  {
    id: "duloxetine",
    name: "Duloxetine",
    etymology:
      "dul- = thiophene naming element + -oxetine = antidepressant suffix (SNRI class)",
    mnemonic:
      "Dual copier/scanner in Express Trips travel agency (SNRI); map with N-S compass visible beside Diasweeties machine",
    aliases: [
      "duloxetine",
      "duloxetine hcl",
      "duloxetine hydrochloride",
      "cymbalta",
      "snri duloxetine",
    ],
    drugClass: "SNRI (serotonin-norepinephrine reuptake inhibitor)",
    mechanism:
      "Inhibits presynaptic reuptake of serotonin and norepinephrine → ↑ synaptic 5-HT and NE → analgesic and antidepressant effects; also weakly inhibits dopamine reuptake.",
    indications: [
      "Major depressive disorder",
      "Generalized anxiety disorder",
      "Diabetic peripheral neuropathy pain",
      "Fibromyalgia",
      "Chronic musculoskeletal pain",
    ],
    adverseEffects: [
      "Nausea, dry mouth, constipation",
      "Sexual dysfunction",
      "Hypertension (NE reuptake inhibition)",
      "Serotonin syndrome (with MAOIs, other serotonergics)",
      "Hepatotoxicity (avoid in substantial alcohol use or liver disease)",
      "Discontinuation syndrome if stopped abruptly",
    ],
    boardsPearls: [
      "SNRI — blocks both SERT and NET; used for depression and neuropathic pain",
      "vs SSRIs — duloxetine also ↑ NE → better for some pain syndromes; monitor BP",
      "vs amitriptyline — duloxetine less anticholinergic and safer in overdose",
      "Do not combine with MAOIs",
      "Serotonin syndrome risk with triptans, linezolid, tramadol, other SSRIs/SNRIs",
      "Peds: not routinely first-line in children; specialist use for selected pain/psychiatric indications",
    ],
  },
  {
    id: "venlafaxine",
    name: "Venlafaxine",
    etymology:
      "ven- = chemical prefix + la- + fax- + -ine = antidepressant naming (SNRI class)",
    mnemonic:
      "Fax machine in Express Trips travel agency (SNRI); map with N-S compass visible beside Diasweeties machine",
    aliases: [
      "venlafaxine",
      "venlafaxine hcl",
      "venlafaxine hydrochloride",
      "effexor",
      "effexor xr",
      "snri venlafaxine",
    ],
    drugClass: "SNRI (serotonin-norepinephrine reuptake inhibitor)",
    mechanism:
      "Inhibits presynaptic serotonin transporter (SERT) at all doses; norepinephrine transporter (NET) inhibition increases at higher doses → ↑ synaptic 5-HT and NE → antidepressant and anxiolytic effects.",
    indications: [
      "Major depressive disorder",
      "Generalized anxiety disorder",
      "Social anxiety disorder",
      "Panic disorder",
      "Neuropathic pain (off-label)",
    ],
    adverseEffects: [
      "Nausea, dizziness, insomnia",
      "Hypertension — dose-dependent from NET inhibition at higher doses",
      "Sexual dysfunction",
      "Serotonin syndrome with MAOIs, SSRIs, tramadol, triptans, linezolid",
      "Discontinuation syndrome if stopped abruptly",
    ],
    boardsPearls: [
      "SNRI — SERT inhibition at low dose; NET inhibition increases at higher doses",
      "Monitor blood pressure — venlafaxine more hypertensive than duloxetine at high doses",
      "vs SSRIs — dual reuptake → broader anxiety and pain applications",
      "Do not combine with MAOIs — serotonin syndrome risk",
      "Desvenlafaxine is active metabolite of venlafaxine",
      "Peds: not routine first-line; monitor BP and suicidality if used",
    ],
  },
  {
    id: "gabapentinoids",
    name: "Gabapentinoid",
    etymology: "gabapentin + -oid = resembling (class named after gabapentin)",
    aliases: [
      "gabapentinoid",
      "gabapentinoid class",
      "gabapentin analog",
      "gabapentin analogue",
      "alpha-2-delta ligand",
      "α2δ ligand",
    ],
    drugClass: "Drug class",
    mechanism:
      "Bind α2δ subunit of voltage-gated calcium channels → ↓ excitatory neurotransmitter release (glutamate, substance P, CGRP) in hyperexcitable pain pathways; do not act at GABA-A receptors despite structural similarity to GABA.",
    indications: [
      "Postherpetic neuralgia",
      "Diabetic peripheral neuropathy pain",
      "Fibromyalgia (pregabalin)",
      "Partial seizures (adjunct)",
      "Generalized anxiety disorder (pregabalin — some regions)",
    ],
    adverseEffects: [
      "Sedation, dizziness, ataxia",
      "Peripheral edema",
      "Weight gain",
      "Do not stop abruptly — seizure risk in epilepsy patients",
      "Respiratory depression risk with opioids/CNS depressants (FDA warning)",
    ],
    boardsPearls: [
      "Gabapentinoids = gabapentin and pregabalin — bind α2δ Ca²⁺ channel subunit",
      "First-line neuropathic pain agents with gabapentin or pregabalin",
      "NOT GABA agonists — name is misleading; no GABA-A activity",
      "Renally cleared — dose-adjust in CKD",
      "Pregabalin is schedule V controlled substance (abuse potential)",
      "vs opioids — no miosis or respiratory depression alone at therapeutic doses but risk increases with polypharmacy",
    ],
    distinguishFrom: [
      "Benzodiazepines — GABA-A positive allosteric modulators, not α2δ ligands",
      "SNRIs (duloxetine) — transporter reuptake inhibition, different mechanism",
      "TCAs — sodium channel and receptor blockade",
      "Opioids — μ-receptor agonists",
    ],
  },
  {
    id: "gabapentin",
    name: "Gabapentin",
    etymology:
      "gamma-aminobutyric acid + -pent- + -in = GABA analogue (cyclohexyl structural analog)",
    aliases: ["gabapentin", "neurontin", "gabapentin enacarbil"],
    drugClass: "Gabapentinoid / α2δ calcium channel ligand",
    mechanism:
      "Binds α2δ-1 subunit of voltage-gated calcium channels → ↓ presynaptic calcium influx and neurotransmitter release in hyperexcitable nociceptive pathways; structurally related to GABA but does not bind GABA receptors.",
    indications: [
      "Postherpetic neuralgia",
      "Diabetic peripheral neuropathy pain",
      "Partial seizures (adjunct)",
      "Restless legs syndrome (gabapentin enacarbil prodrug)",
    ],
    adverseEffects: [
      "Sedation, dizziness, fatigue",
      "Ataxia and blurred vision",
      "Peripheral edema",
      "Do not discontinue abruptly in epilepsy — seizure risk",
    ],
    boardsPearls: [
      "Gabapentin — α2δ ligand for neuropathic pain and seizures; NOT a GABA agonist",
      "First-line with pregabalin for postherpetic neuralgia",
      "Renally excreted unchanged — reduce dose in CKD",
      "vs pregabalin — gabapentin has lower bioavailability and more variable absorption",
      "Caution with opioids — increased respiratory depression risk",
      "Peds: adjunctive seizure therapy in children ≥3 years; weight-based dosing",
    ],
  },
  {
    id: "capsaicin",
    name: "Capsaicin",
    etymology:
      "Latin capsa = box + -icin = compound suffix — active pungent alkaloid from Capsicum (chili pepper) peppers",
    aliases: [
      "capsaicin",
      "capsaicin cream",
      "capsaicin patch",
      "capsaicin topical",
      "zostrix",
      "qutenza",
      "trpv1 agonist",
    ],
    drugClass: "Topical TRPV1 agonist (neuropathic pain)",
    mechanism:
      "Activates transient receptor potential vanilloid 1 (TRPV1) on nociceptive C-fibers → initial depolarization and burning sensation → with repeated application, substance P depletion and defunctionalization of sensory nerve terminals → reduced pain transmission.",
    indications: [
      "Postherpetic neuralgia (topical cream or high-concentration patch)",
      "Diabetic peripheral neuropathy pain (topical)",
      "Osteoarthritis joint pain (topical adjunct)",
    ],
    adverseEffects: [
      "Local burning, stinging, erythema on application (often transient)",
      "Cough reflex if inhaled during application — caution with aerosolized capsaicin",
      "Must wash hands after application; avoid contact with eyes and mucous membranes",
    ],
    boardsPearls: [
      "Capsaicin — TRPV1 agonist; repeated use depletes substance P from nociceptors",
      "Initial burning then analgesia — counsel patients on expected transient irritation",
      "vs aprepitant — aprepitant blocks NK₁/substance P receptor centrally for CINV; capsaicin depletes substance P peripherally for neuropathic pain",
      "vs gabapentin/pregabalin — systemic α2δ ligands; capsaicin is topical peripheral desensitization",
      "vs lidocaine patch — sodium channel block; capsaicin works via TRPV1/substance P depletion",
      "High-concentration patch (Qutenza) — single application for postherpetic neuralgia by clinician",
    ],
    pediatrics:
      "Topical capsaicin is primarily used in adults for neuropathic pain; pediatric neuropathic pain more often managed with gabapentinoids or amitriptyline per specialist guidance.",
  },
  {
    id: "pregabalin",
    name: "Pregabalin",
    etymology:
      "pre- = before + gaba- from GABA analog parent + -lin = drug suffix",
    aliases: ["pregabalin", "lyrica", "pregabalin cr"],
    drugClass: "Gabapentinoid / α2δ calcium channel ligand",
    mechanism:
      "High-affinity binding to α2δ subunit of voltage-gated calcium channels → ↓ excitatory neurotransmitter release; more predictable oral absorption than gabapentin.",
    indications: [
      "Diabetic peripheral neuropathy pain",
      "Postherpetic neuralgia",
      "Fibromyalgia",
      "Partial seizures (adjunct)",
      "Generalized anxiety disorder (approved in some countries)",
    ],
    adverseEffects: [
      "Dizziness, somnolence, peripheral edema",
      "Weight gain, blurred vision",
      "Angioedema (rare)",
      "Schedule V — abuse and dependence potential",
      "Do not stop abruptly in epilepsy",
    ],
    boardsPearls: [
      "Pregabalin — gabapentinoid α2δ ligand; first-line neuropathic pain and fibromyalgia",
      "Better bioavailability and linear pharmacokinetics than gabapentin",
      "Schedule V controlled substance — diversion and misuse risk",
      "Renally cleared — dose-adjust in CKD",
      "vs duloxetine — pregabalin is Ca²⁺ channel modulator; duloxetine is SNRI",
      "Peds: approved adjunct for partial seizures in children ≥1 month (weight-based)",
    ],
  },
  {
    id: "aminoglycosides",
    name: "Aminoglycoside",
    etymology:
      "amino = NH₂ group + glycoside = sugar-linked compound (aminocyclitol linked to amino sugars)",
    aliases: [
      "aminoglycoside",
      "aminoglycoside antibiotic",
      "aminoglycoside class",
      "aminocyclitol glycoside",
      "amikacin",
      "tobramycin",
      "streptomycin",
      "neomycin",
      "kanamycin",
    ],
    drugClass: "Aminoglycoside antibiotic class",
    mechanism:
      "Bind bacterial 30S ribosomal subunit → misreading of mRNA and faulty protein synthesis → concentration-dependent bactericidal killing; require oxygen-dependent active transport into bacteria (poor activity against anaerobes).",
    indications: [
      "Serious aerobic Gram-negative rod infections (often combined with β-lactam)",
      "Enterococcal endocarditis synergy with ampicillin/penicillin (cell-wall agent + protein synthesis inhibitor)",
      "Pseudomonas infections (tobramycin, amikacin) — often with antipseudomonal β-lactam",
      "Neonatal sepsis/meningitis empiric regimens (with ampicillin)",
      "Tuberculosis — streptomycin (second-line in multidrug regimens)",
      "Topical neomycin — cutaneous (high sensitization risk; not systemic)",
    ],
    adverseEffects: [
      "Nephrotoxicity — proximal tubular injury",
      "Ototoxicity — cochlear (hearing loss, tinnitus) and/or vestibular (vertigo, ataxia)",
      "Neuromuscular blockade — worsened with Mg²⁺, Ca²⁺ channel blockers, anesthesia (avoid in myasthenia gravis and botulism)",
    ],
    boardsPearls: [
      "30S ribosomal subunit → misreading of mRNA (same target as tetracyclines but different mechanism)",
      "Synergy with β-lactams for enterococcal endocarditis and serious Gram-negative infections",
      "Concentration-dependent killing — once-daily dosing; monitor trough levels",
      "Nephrotoxic and ototoxic — risk ↑ with loop diuretics, vancomycin, and renal insufficiency",
      "Require oxygen for bacterial uptake — ineffective against anaerobes",
      "Streptomycin — classic vestibular ototoxicity; used in TB",
      "Neomycin — oral non-absorbed bowel prep; topical contact dermatitis/sensitization",
      "Avoid in myasthenia gravis and botulism — precipitates neuromuscular blockade",
    ],
  },
  {
    id: "gentamicin",
    name: "Gentamicin",
    etymology:
      "Micromonospora gentamicin-producing organism + -micin = antibiotic suffix",
    mnemonic: "GENTLE judo master holding a SAI (for aminoglycoSIde)",
    aliases: ["gentamicin"],
    drugClass: "Aminoglycoside antibiotic",
    mechanism:
      "Binds 30S ribosomal subunit → misreading of mRNA → bactericidal against aerobic Gram-negative rods.",
    indications: [
      "Serious Gram-negative infections (often combined with β-lactam)",
      "Endocarditis (synergy with cell-wall agents)",
      "Uncomplicated UTI (selected cases)",
    ],
    adverseEffects: [
      "Nephrotoxicity",
      "Ototoxicity (vestibular and cochlear)",
      "Neuromuscular blockade",
    ],
    boardsPearls: [
      "Binds 30S ribosomal subunit → misreading of mRNA (concentration-dependent killing)",
      "Synergistic with β-lactams for enterococcal endocarditis (cell-wall + protein synthesis)",
      "Nephrotoxic and ototoxic — risk ↑ with loop diuretics and vancomycin",
    ],
  },
  {
    id: "vancomycin",
    name: "Vancomycin",
    etymology: "vanquish = defeat + -mycin = antibiotic suffix",
    aliases: ["vancomycin"],
    drugClass: "Glycopeptide antibiotic",
    mechanism:
      "Inhibits cell wall peptidoglycan polymerization by binding D-Ala-D-Ala → bactericidal against Gram-positive cocci.",
    indications: [
      "MRSA infections",
      "Serious Gram-positive infections (endocarditis, meningitis)",
      "C. difficile colitis (oral formulation)",
    ],
    adverseEffects: [
      "Nephrotoxicity",
      "Vancomycin infusion reaction (rapid IV infusion — see dedicated entry)",
      "Ototoxicity",
      "Thrombophlebitis",
    ],
    boardsPearls: [
      "Binds D-Ala-D-Ala → inhibits peptidoglycan polymerization (Gram-positive)",
      "Vancomycin infusion reaction from rapid infusion — histamine release, not true allergy (see dedicated entry)",
      "Oral vancomycin not absorbed — treats C. difficile in gut lumen only",
    ],
  },
  {
    id: "fidaxomicin",
    name: "Fidaxomicin",
    etymology:
      "fida- = macrocyclic antibiotic naming element + -xomicin = macrolide-like RNA polymerase inhibitor suffix",
    aliases: [
      "fidaxomicin",
      "fidaxomicin tablets",
      "dificid",
      "fidaxomycin",
      "lipiarmycin",
    ],
    drugClass: "Macrocyclic antibiotic (C. difficile–targeted)",
    mechanism:
      "Binds bacterial RNA polymerase with high selectivity for Clostridioides difficile → inhibits transcription → bactericidal against C. difficile; minimal activity against normal colonic anaerobes and poor systemic absorption → preserves microbiome more than broad-spectrum agents.",
    indications: [
      "Clostridioides difficile infection (CDI) — initial episode and recurrence",
      "Alternative first-line to oral vancomycin for non-severe CDI per guidelines",
    ],
    adverseEffects: [
      "Nausea, vomiting, abdominal pain",
      "Minimal systemic absorption — few systemic toxicities",
      "Hemoglobin/ALT abnormalities (uncommon)",
    ],
    boardsPearls: [
      "Oral only — acts in gut lumen; not for systemic infections",
      "Narrow spectrum — primarily C. difficile; ↓ disruption of normal flora vs vancomycin",
      "Lower recurrence rate than vancomycin in some trials — preserves colonization resistance",
      "vs oral vancomycin — both first-line for CDI; fidaxomicin more expensive, less recurrence",
      "vs metronidazole — metronidazole inferior for severe CDI and higher recurrence; IV metronidazole does not reach colon",
      "Stop inciting antibiotic when treating CDI",
    ],
  },
  {
    id: "sildenafil",
    name: "Sildenafil",
    etymology:
      "silden- = PDE-5 inhibitor naming element + -afil = PDE-5 inhibitor suffix",
    aliases: ["sildenafil", "viagra", "revatio"],
    drugClass: "Phosphodiesterase type 5 (PDE-5) inhibitor",
    mechanism:
      "Inhibits PDE-5 → prevents cGMP degradation → ↑ cGMP in vascular smooth muscle → vasodilation (systemic and pulmonary).",
    indications: [
      "Erectile dysfunction",
      "Pulmonary arterial hypertension (PAH)",
    ],
    adverseEffects: [
      "Headache, flushing, dyspepsia",
      "Hypotension (especially with nitrates or α-blockers)",
      "Visual disturbances (blue tinge; PDE-6 cross-reactivity in retina)",
      "Priapism (rare)",
    ],
    boardsPearls: [
      "Absolute contraindication with nitrates (e.g., nitroglycerin) → life-threatening hypotension",
      "Also inhibits PDE-6 in retina → blue-tinged vision",
      "Metabolized by CYP3A4 — levels ↑ with ritonavir and grapefruit",
      "Same drug as Revatio; PAH dosing differs from erectile dysfunction dosing",
      "Pediatrics: approved for PAH in children ≥1 year (weight-based dosing)",
    ],
  },
  {
    id: "tadalafil",
    name: "Tadalafil",
    etymology:
      "tadal- = PDE-5 inhibitor naming element + -afil = PDE-5 inhibitor suffix",
    aliases: ["tadalafil", "cialis", "adcirca"],
    drugClass: "Phosphodiesterase type 5 (PDE-5) inhibitor",
    mechanism:
      "Inhibits PDE-5 → prevents cGMP degradation → ↑ cGMP in vascular and smooth muscle → vasodilation (systemic, pulmonary, and prostatic/ bladder smooth muscle).",
    indications: [
      "Erectile dysfunction",
      "Pulmonary arterial hypertension (PAH)",
      "Benign prostatic hyperplasia (BPH) — lower urinary tract symptoms",
    ],
    adverseEffects: [
      "Headache, flushing, dyspepsia, back pain, myalgia",
      "Hypotension (especially with nitrates or α-blockers)",
      "Priapism (rare)",
      "Visual disturbances (less common than sildenafil; PDE-6 cross-reactivity possible)",
    ],
    boardsPearls: [
      "Same class as sildenafil — PDE-5 inhibitor ↑ cGMP → vasodilation",
      "Absolute contraindication with nitrates (nitroglycerin) → life-threatening hypotension",
      "Longer half-life than sildenafil — allows once-daily dosing (ED and PAH)",
      "Also used for BPH/LUTS — smooth muscle relaxation in prostate and bladder neck",
      "Metabolized by CYP3A4 — levels ↑ with strong inhibitors (ritonavir, ketoconazole)",
      "vs sildenafil — longer duration; tadalafil additionally labeled for BPH",
    ],
  },
  {
    id: "vardenafil",
    name: "Vardenafil",
    etymology:
      "varden- = PDE-5 inhibitor naming element + -afil = PDE-5 inhibitor suffix",
    aliases: ["vardenafil", "levitra", "staxyn"],
    drugClass: "Phosphodiesterase type 5 (PDE-5) inhibitor",
    mechanism:
      "Inhibits PDE-5 → prevents cGMP degradation → ↑ cGMP in vascular smooth muscle → penile and systemic vasodilation.",
    indications: ["Erectile dysfunction"],
    adverseEffects: [
      "Headache, flushing, dyspepsia, nasal congestion",
      "Hypotension (especially with nitrates or α-blockers)",
      "Visual disturbances (PDE-6 cross-reactivity possible, generally less than sildenafil)",
      "Priapism (rare)",
      "QT prolongation at high doses (boards association with other -afil drugs)",
    ],
    boardsPearls: [
      "PDE-5 inhibitor — same cGMP mechanism as sildenafil and tadalafil",
      "Absolute contraindication with nitrates → life-threatening hypotension",
      "Shorter duration of action similar to sildenafil (not long-acting like tadalafil)",
      "Metabolized by CYP3A4 — avoid strong inhibitors and grapefruit excess",
      "vs tadalafil — vardenafil not used for BPH or PAH on boards",
      "vs sildenafil — similar ED indication and nitrate contraindication; vardenafil may have slightly greater PDE-5 selectivity",
    ],
  },
  {
    id: "sulfonamides",
    name: "Sulfonamide",
    etymology:
      "Latin sulfur = brimstone + amine = nitrogen-containing group + -ide = compound suffix — antibacterial class with sulfonamide (-SO₂NH₂) pharmacophore that inhibits bacterial folate synthesis",
    mnemonic:
      "rotten SULFA eggs → sulfonamide; “sulfa” smells rotten and can cause nasty hypersensitivity/SJS.",
    aliases: [
      "sulfonamide",
      "sulfa drug",
      "sulfa antibiotic",
      "sulfa",
      "sulfonamide antibiotic",
      "sulfonamide class",
      "sulfamethoxazole",
      "sulfadiazine",
      "sulfasalazine",
      "sulfisoxazole",
    ],
    drugClass:
      "Antibacterial folate synthesis inhibitor (dihydropteroate synthase inhibitor)",
    mechanism:
      "Structural analog of para-aminobenzoic acid (PABA) → competitive inhibition of bacterial dihydropteroate synthase → blocks tetrahydrofolate synthesis → impairs bacterial DNA and RNA production; human cells use dietary folate, so selective toxicity for bacteria synthesizing folate de novo.",
    indications: [
      "Uncomplicated UTI (sulfamethoxazole with trimethoprim — TMP-SMX)",
      "Pneumocystis jirovecii pneumonia prophylaxis and treatment (TMP-SMX)",
      "Toxoplasmosis (sulfadiazine + pyrimethamine + leucovorin)",
      "Nocardia infections (TMP-SMX or sulfonamide monotherapy)",
      "MRSA skin infections (TMP-SMX in community settings)",
    ],
    adverseEffects: [
      "Hypersensitivity — rash, Stevens-Johnson syndrome / toxic epidermal necrolysis",
      "Hemolytic anemia in G6PD deficiency",
      "Kernicterus risk in neonates and near-term infants (displaces bilirubin from albumin)",
      "Crystalluria and nephrotoxicity (maintain hydration — especially sulfadiazine)",
      "Megaloblastic anemia (folate antagonism; worsened with trimethoprim combination)",
      "Hyperkalemia when combined with trimethoprim (TMP ENaC blockade)",
    ],
    boardsPearls: [
      "Sulfonamides inhibit dihydropteroate synthase — PABA analog blocks folate synthesis",
      "TMP-SMX = sequential blockade: sulfonamide (dihydropteroate synthase) + trimethoprim (DHFR)",
      "Avoid in third trimester/neonates — kernicterus from bilirubin displacement",
      "G6PD deficiency → sulfonamide-induced hemolytic anemia",
      "Nocardia — weakly acid-fast branching filaments; sulfonamide treatment",
      "vs trimethoprim alone — sulfonamide blocks upstream folate step",
      "Sulfa allergy cross-reactivity debated for non-antibiotic sulfonamides (thiazides, furosemide)",
      "Mnemonic: Sulfa Stops folate Synthesis at dihydropteroate synthase (before DHFR)",
    ],
  },
  {
    id: "dapsone",
    name: "Dapsone",
    etymology:
      "di-aminodiphenyl + sulfone = SO₂ linking two aromatic rings — sulfone antibacterial with PABA-antagonist folate synthesis inhibition, distinct from classic sulfonamide (-SO₂NH₂) structure but same enzymatic target",
    mnemonic:
      "(personal) on halloween, sulfur egg girl DABBING up another guy going 'SON'",
    aliases: [
      "dapsone",
      "dds",
      "diaminodiphenyl sulfone",
      "diaphenylsulfone",
      "avlosulfon",
    ],
    drugClass:
      "Sulfone antibacterial / anti-inflammatory (dihydropteroate synthase inhibitor)",
    mechanism:
      "Structural analog of PABA → inhibits bacterial dihydropteroate synthase → blocks folate synthesis in Mycobacterium leprae and other susceptible organisms; also has anti-inflammatory effects useful in dermatitis herpetiformis.",
    indications: [
      "Leprosy — component of WHO multidrug therapy with rifampin (± clofazimine for multibacillary disease)",
      "Dermatitis herpetiformis — IgA-mediated cutaneous celiac manifestation; dapsone for symptomatic skin control (plus gluten-free diet)",
      "Pneumocystis jirovecii prophylaxis — alternative when TMP-SMX not tolerated (often with pyrimethamine or trimethoprim)",
      "Malaria prophylaxis — combination regimens (less common boards focus)",
    ],
    adverseEffects: [
      "Hemolytic anemia — especially in G6PD deficiency (oxidant stress on RBCs)",
      "Methemoglobinemia — dapsone hydroxylamine metabolite oxidizes hemoglobin",
      "Agranulocytosis — monitor CBC",
      "Peripheral neuropathy (prolonged use)",
      "Hypersensitivity reactions (DRESS)",
      "Hepatitis (rare)",
    ],
    boardsPearls: [
      "Dapsone inhibits dihydropteroate synthase — same folate step as sulfonamides (PABA analog)",
      "Leprosy MDT: rifampin + dapsone + clofazimine (multibacillary)",
      "G6PD deficiency → dapsone hemolytic anemia — avoid or monitor closely",
      "Methemoglobinemia — classic dapsone toxicity",
      "Dermatitis herpetiformis — celiac-associated pruritic vesicles; dapsone + gluten-free diet",
      "vs Sulfonamides — both DHPS inhibitors; dapsone is sulfone not sulfonamide",
      "vs Clofazimine — clofazimine causes skin pigmentation; dapsone causes hemolysis/methemoglobin",
      "PCP prophylaxis alternative when sulfa allergic",
    ],
    pediatrics:
      "Leprosy MDT includes dapsone in children per WHO weight-based regimens. Screen G6PD before dapsone when feasible. Dermatitis herpetiformis occurs in children with celiac disease; gluten-free diet is essential with dapsone for symptom control.",
  },
  {
    id: "trimethoprim",
    name: "Trimethoprim",
    etymology:
      "tri- = three + methoxy = OCH₃ substituents + pyrimidine = six-membered nitrogen heterocycle — trimethoxypyrimidine antifolate",
    mnemonic:
      "toilet paper (TP) → TMP; “TMP Treats Marrow Poorly” = megaloblastic anemia/leukopenia/granulocytopenia.",
    aliases: [
      "trimethoprim",
      "trimethoprim (tmp)",
      "tmp",
      "trimethoprim antibiotic",
      "dihydrofolate reductase inhibitor trimethoprim",
    ],
    drugClass: "Antibacterial antifolate (dihydrofolate reductase inhibitor)",
    mechanism:
      "Inhibits bacterial dihydrofolate reductase (DHFR) → blocks tetrahydrofolate synthesis → impairs bacterial DNA and RNA production; at human doses also blocks epithelial sodium channels (ENaC) in the renal collecting duct → hyperkalemia.",
    indications: [
      "Uncomplicated UTI (usually as trimethoprim-sulfamethoxazole combination)",
      "Pneumocystis jirovecii pneumonia (with sulfamethoxazole — TMP-SMX)",
      "MRSA skin infections (TMP-SMX)",
      "Toxoplasmosis prophylaxis (TMP-SMX in HIV)",
      "Rarely used alone when sulfa allergy precludes combination (limited utility)",
    ],
    adverseEffects: [
      "Hyperkalemia (ENaC blockade in collecting duct — especially in elderly, with ACEi/ARBs, or renal impairment)",
      "Megaloblastic anemia (folate antagonism; worsened with folate deficiency)",
      "↑ serum creatinine without true ↓ GFR (inhibits tubular creatinine secretion)",
      "Rash, Stevens-Johnson syndrome / TEN (especially in TMP-SMX combination)",
      "Hemolytic anemia in G6PD deficiency (with sulfonamide component in TMP-SMX)",
    ],
    boardsPearls: [
      "Bacterial DHFR inhibitor — blocks folate synthesis downstream of sulfonamides",
      "TMP-SMX = sequential blockade: sulfamethoxazole (dihydropteroate synthase) + trimethoprim (DHFR)",
      "Hyperkalemia classic adverse effect — think TMP in elderly on ACE inhibitor",
      "↑ creatinine artifact — trimethoprim reduces creatinine secretion; GFR may be unchanged",
      "vs methotrexate — MTX inhibits human DHFR at chemotherapeutic doses; trimethoprim targets bacterial DHFR",
      "vs pyrimethamine — pyrimethamine for Toxoplasma/Plasmodium DHFR, not routine UTI",
      "Avoid TMP-SMX near term and in neonates (kernicterus/displacement of bilirubin from albumin)",
    ],
  },
  {
    id: "tmp-smx",
    name: "Trimethoprim-Sulfamethoxazole",
    etymology:
      "tri-methoxy-pyrimidine = trimethoprim core + sulfa = sulfonamide + methoxazole = methoxy-isoxazole",
    aliases: [
      "trimethoprim-sulfamethoxazole",
      "tmp-smx",
      "tmp/smx",
      "bactrim",
      "septra",
    ],
    drugClass: "Sulfonamide + folate synthesis inhibitor",
    mechanism:
      "Sulfamethoxazole inhibits dihydropteroate synthase; trimethoprim inhibits dihydrofolate reductase → blocks bacterial folate synthesis.",
    indications: [
      "Uncomplicated UTI",
      "Pneumocystis jirovecii pneumonia (prophylaxis and treatment)",
      "MRSA skin infections (community)",
      "Toxoplasmosis prophylaxis",
    ],
    adverseEffects: [
      "Hyperkalemia (trimethoprim blocks ENaC)",
      "Stevens-Johnson syndrome / TEN",
      "Hemolytic anemia in G6PD deficiency",
      "Crystalluria, nephrotoxicity",
    ],
    boardsPearls: [
      "Avoid in third trimester and near term (kernicterus risk)",
      "Classic cause of hyperkalemia in elderly",
      "Increase warfarin effect",
    ],
  },
  {
    id: "sulfamethoxazole",
    name: "Sulfamethoxazole",
    etymology:
      "sulfa = sulfonamide pharmacophore + methoxy = OCH₃ substituent + oxazole = five-membered heterocycle containing N and O — sulfonamide antibiotic combined with trimethoprim as TMP-SMX",
    mnemonic:
      "rotten SULFA eggs → sulfonamide; “sulfa” smells rotten and can cause nasty hypersensitivity/SJS.",
    aliases: [
      "sulfamethoxazole",
      "sulfamethoxazole (smx)",
      "sulphamethoxazole",
      "methoxazole",
      "smx",
      "sulfamethoxazole antibiotic",
      "sulfamethoxazole drug",
    ],
    drugClass: "Sulfonamide antibacterial (dihydropteroate synthase inhibitor)",
    mechanism:
      "Structural analog of para-aminobenzoic acid (PABA) → competitive inhibition of bacterial dihydropteroate synthase → blocks synthesis of dihydropteroic acid and downstream tetrahydrofolate → impairs bacterial DNA and RNA production; human cells use dietary folate rather than de novo synthesis, providing selective bacterial toxicity.",
    indications: [
      "Uncomplicated UTI — almost always prescribed with trimethoprim as TMP-SMX (Bactrim, Septra)",
      "Pneumocystis jirovecii pneumonia — with trimethoprim (TMP-SMX is first-line treatment and prophylaxis)",
      "Nocardia infections — TMP-SMX or sulfonamide-based regimens",
      "Toxoplasmosis — sulfadiazine preferred historically; TMP-SMX used in some prophylaxis contexts",
      "MRSA skin infections — TMP-SMX combination in community settings",
    ],
    adverseEffects: [
      "Hypersensitivity rash — Stevens-Johnson syndrome / toxic epidermal necrolysis",
      "Hemolytic anemia in G6PD deficiency",
      "Kernicterus risk in neonates and third-trimester pregnancy (displaces bilirubin from albumin)",
      "Crystalluria and nephrotoxicity — maintain hydration",
      "Megaloblastic anemia when combined with trimethoprim (dual folate pathway blockade)",
      "Hyperkalemia when combined with trimethoprim (TMP blocks ENaC in collecting duct)",
    ],
    boardsPearls: [
      "Sulfamethoxazole = sulfa component of TMP-SMX — inhibits dihydropteroate synthase (PABA analog)",
      "TMP-SMX = sequential folate blockade: SMX (dihydropteroate synthase) + trimethoprim (DHFR)",
      "Avoid in third trimester and neonates — kernicterus from bilirubin displacement",
      "G6PD deficiency → sulfonamide hemolytic anemia",
      "Nocardia — weakly acid-fast branching filaments; sulfonamide/TMP-SMX treatment",
      "vs trimethoprim alone — SMX blocks upstream folate step; combination synergistic",
      "vs sulfasalazine — same sulfonamide class but used for IBD, not primarily as antibiotic",
      "Mnemonic: Sulfa Stops folate Synthesis at dihydropteroate synthase",
    ],
  },
  {
    id: "tacrolimus",
    name: "Tacrolimu",
    etymology:
      "Tsukuba macrolide immunosuppressant + -imus = immunosuppressant suffix",
    aliases: ["tacrolimus", "fk506", "prograf", "advagraf", "astagraf"],
    drugClass: "Calcineurin inhibitor (immunosuppressant)",
    mechanism:
      "Binds FKBP-12 → inhibits calcineurin → blocks NFAT dephosphorylation → ↓ IL-2 transcription → ↓ T-cell activation and proliferation.",
    indications: [
      "Solid organ transplant rejection prophylaxis (kidney, liver, heart, lung)",
      "Topical formulation for atopic dermatitis (lower systemic exposure)",
      "Steroid-sparing immunosuppression in some autoimmune diseases",
    ],
    adverseEffects: [
      "Nephrotoxicity (vasoconstriction, acute and chronic kidney injury)",
      "Neurotoxicity (tremor, headache, posterior reversible encephalopathy syndrome)",
      "Hyperglycemia / new-onset diabetes after transplant",
      "Hypertension, hyperkalemia, hypomagnesemia",
      "Increased infection and malignancy risk (EBV → PTLD)",
    ],
    boardsPearls: [
      "Calcineurin inhibitor — same pathway as cyclosporine; tacrolimus more potent",
      "Binds FKBP-12 (see FKBP entry) before calcineurin inhibition",
      "Monitor trough levels; nephrotoxicity is dose- and level-dependent",
      "CYP3A4 substrate — levels ↑ with azoles, macrolides, grapefruit; ↓ with rifampin",
      "vs cyclosporine — both inhibit calcineurin; tacrolimus more commonly used in modern transplant regimens",
      "Peds: used in pediatric transplant; growth and infection monitoring essential",
    ],
  },
  {
    id: "rituximab",
    name: "Rituximab",
    etymology:
      "ritu- = CD20 antibody naming element + -xi- = chimeric + -mab = monoclonal antibody",
    aliases: ["rituximab", "rituxan", "mabthera"],
    drugClass: "Anti-CD20 monoclonal antibody",
    mechanism:
      "Chimeric monoclonal antibody against CD20 on B cells → complement- and antibody-mediated B-cell depletion → ↓ autoantibody production and malignant B-cell burden.",
    indications: [
      "CD20⁺ non-Hodgkin lymphoma and CLL",
      "Rheumatoid arthritis (TNF-inhibitor refractory)",
      "ANCA-associated vasculitis (alternative to cyclophosphamide for induction)",
      "Autoimmune hemolytic anemia and ITP (refractory)",
      "Post-transplant lymphoproliferative disorder (PTLD)",
      "Pemphigus vulgaris and other antibody-mediated autoimmune diseases",
    ],
    adverseEffects: [
      "Infusion reactions (fever, rigors, hypotension — premedicate)",
      "Reactivation of hepatitis B and other latent infections",
      "Progressive multifocal leukoencephalopathy (PML) with prolonged immunosuppression",
      "Hypogammaglobulinemia and recurrent infections",
      "Tumor lysis syndrome (high tumor burden lymphomas)",
    ],
    boardsPearls: [
      "Anti-CD20 → depletes B cells; does not affect plasma cells (already differentiated)",
      "ANCA vasculitis — rituximab noninferior to cyclophosphamide for induction",
      "Screen for hepatitis B before use; HBV reactivation can be fatal",
      "PTLD (EBV-driven) — reduce immunosuppression ± rituximab",
      "Peds: used in refractory pediatric autoimmune cytopenias and CD20⁺ lymphomas; live vaccines contraindicated during and after therapy",
    ],
  },
  {
    id: "ivig",
    name: "IVIG",
    etymology: "IVIG = intravenous immunoglobulin",
    aliases: [
      "ivig",
      "iv ig",
      "intravenous immunoglobulin",
      "intravenous immune globulin",
      "immune globulin intravenous",
      "iv immune globulin",
      "pooled immunoglobulin",
      "gamma globulin infusion",
      "iv gamma globulin",
    ],
    drugClass: "Immune globulin / immunomodulatory biologic",
    mechanism:
      "Pooled polyclonal human IgG from thousands of donors — replaces deficient antibody (replacement therapy) and modulates immunity by saturating Fc receptors on macrophages, neutralizing autoantibodies, inhibiting complement, and altering cytokine networks (exact mechanism varies by disease).",
    indications: [
      "Kawasaki disease (with aspirin) — ↓ coronary aneurysm risk when given within 10 days of fever onset",
      "Immune thrombocytopenia (ITP) — rapid ↑ platelet count",
      "Guillain-Barré syndrome and chronic inflammatory demyelinating polyneuropathy (CIDP)",
      "Myasthenia gravis exacerbation",
      "Common variable immunodeficiency (CVID) and other hypogammaglobulinemia (IgG replacement)",
      "Autoimmune hemolytic anemia (refractory)",
      "Toxic epidermal necrolysis (supportive, controversial)",
      "Neonatal alloimmune thrombocytopenia",
    ],
    adverseEffects: [
      "Headache and aseptic meningitis",
      "Thrombosis and hyperviscosity (especially with risk factors or high dose)",
      "Acute kidney injury (risk with sucrose-stabilized products, dehydration, CKD)",
      "Hemolysis from donor anti-A/anti-B isoagglutinins",
      "Anaphylaxis in IgA-deficient patients with anti-IgA antibodies",
      "Volume overload and heart failure exacerbation",
    ],
    boardsPearls: [
      "Kawasaki disease = high-dose IVIG + aspirin — give within first 10 days of illness",
      "ITP: IVIG blocks Fc receptors on splenic macrophages → ↓ platelet destruction; faster than steroids alone",
      "Guillain-Barré after Campylobacter — IVIG or plasmapheresis for severe disease",
      "Replacement vs immunomodulation — same product, different diseases (CVID vs ITP)",
      "vs Rho(D) immune globulin (anti-D) — specific antibody for Rh sensitization prophylaxis, not pooled IVIG",
      "vs rituximab — IVIG is pooled polyclonal IgG; rituximab depletes B cells",
      "vs SCIG — subcutaneous route for maintenance IgG replacement in CVID",
      "Live vaccines deferred after IVIG (passive antibody may blunt response)",
    ],
  },
  {
    id: "dupilumab",
    name: "Dupilumab",
    etymology:
      "dupi- = interleukin-receptor antibody naming element + -mab = monoclonal antibody suffix",
    aliases: ["dupilumab", "dipilumab", "dupixent"],
    drugClass: "Anti–IL-4 receptor α monoclonal antibody",
    mechanism:
      "Binds IL-4 receptor α subunit → blocks signaling of both IL-4 and IL-13 → ↓ type 2 (Th2) inflammation (↓ IgE, eosinophil recruitment, barrier dysfunction).",
    indications: [
      "Moderate-to-severe atopic dermatitis",
      "Moderate-to-severe asthma with type 2 inflammation (eosinophilic or OCS-dependent)",
      "Chronic rhinosinusitis with nasal polyps",
      "Eosinophilic esophagitis",
    ],
    adverseEffects: [
      "Conjunctivitis and keratitis",
      "Injection-site reactions",
      "Eosinophilia",
      "Facial redness or dermatitis (uncommon)",
      "Paradoxical asthma worsening if systemic steroids stopped abruptly",
    ],
    boardsPearls: [
      "IL-4Rα blocker — interrupts IL-4 and IL-13 (type 2 / Th2 pathway)",
      "Atopic triad: eczema, asthma, allergic rhinitis — targets shared type 2 inflammation",
      "Conjunctivitis is the classic non-infectious adverse effect",
      "Do not abruptly discontinue systemic corticosteroids in asthma when starting dupilumab",
      "Peds: approved for atopic dermatitis in young children (age threshold varies); same type 2 mechanism as adults",
    ],
  },
  {
    id: "biologics",
    name: "Biologic",
    etymology:
      "Greek bios = life + Latin -logica + -ics = relating to — drugs produced from or derived via living organisms (recombinant proteins, antibodies)",
    aliases: [
      "biologic",
      "biologic drug",
      "biologic agent",
      "biologic therapy",
      "biological therapy",
      "biopharmaceutical",
      "biologic dmard",
      "b dmard",
    ],
    drugClass: "Biologic immunomodulatory agents (large-molecule proteins)",
    mechanism:
      "Recombinant proteins or monoclonal antibodies targeting specific cytokines, receptors, or immune cells — examples include anti–TNF-α agents, IL inhibitors, B-cell depletion (rituximab), and integrin blockade — contrast with small-molecule conventional DMARDs and JAK inhibitors.",
    indications: [
      "Rheumatoid arthritis, psoriatic arthritis, ankylosing spondylitis",
      "Inflammatory bowel disease (Crohn disease, ulcerative colitis)",
      "Plaque psoriasis and atopic dermatitis",
      "Juvenile idiopathic arthritis",
      "Severe asthma (anti–IL-5, anti–IgE biologics)",
      "Noninfectious uveitis, transplant rejection (selected agents)",
    ],
    adverseEffects: [
      "Serious infections — reactivation of latent tuberculosis, invasive fungal infections",
      "Live attenuated vaccines contraindicated during therapy",
      "Injection/infusion reactions; anti-drug antibodies reducing efficacy",
      "Malignancy risk (lymphoma debated; skin cancer)",
      "Heart failure exacerbation (anti-TNF class)",
      "Demyelination, drug-induced lupus (class-dependent)",
    ],
    boardsPearls: [
      "Biologics = targeted large-molecule therapies; screen latent TB before anti-TNF",
      "Naming: -mab = monoclonal antibody; -cept = receptor fusion decoy (etanercept)",
      "Anti-TNF examples: infliximab, adalimumab, etanercept (decoy, not mAb)",
      "vs conventional DMARDs (methotrexate) — small molecules; biologics are proteins requiring injection/infusion",
      "vs JAK inhibitors (tofacitinib) — oral small molecules targeting intracellular signaling, not biologics",
      "Live vaccines (MMR, varicella, BCG) contraindicated — use inactivated vaccines",
      "Adalimumab approved for noninfectious uveitis; dupilumab blocks IL-4Rα (type 2 pathway)",
    ],
  },
  {
    id: "immunomodulating-therapies",
    name: "Immunomodulating Therapy",
    etymology:
      "Latin immunis = exempt + Latin modulare = to regulate + Greek therapeia = treatment — drugs that alter immune system activity without necessarily causing broad cytotoxic immunosuppression",
    aliases: [
      "immunomodulating therapy",
      "immunomodulatory therapy",
      "immunomodulatory treatment",
      "immunomodulator",
      "immunomodulatory drug",
      "immunomodulatory agent",
      "immune modulating therapy",
      "immune-modulating therapy",
    ],
    drugClass: "Drug class — immune system modulators",
    mechanism:
      "Alter adaptive or innate immune responses by shifting cytokine balance, blocking costimulation, enhancing regulatory pathways, or modifying antigen-specific tolerance — includes interferons, glatiramer acetate, IMiDs, hydroxychloroquine, IVIG (immunomodulatory doses), JAK inhibitors, and biologic DMARDs; distinct from cytotoxic chemotherapy and from pure transplant immunosuppression.",
    indications: [
      "Multiple sclerosis — interferon-β, glatiramer acetate, natalizumab, fingolimod, others",
      "Rheumatoid arthritis, lupus, and other autoimmune rheumatic disease — DMARDs, biologics, JAK inhibitors",
      "Inflammatory bowel disease — anti-TNF and other targeted immunomodulators",
      "Atopic dermatitis and asthma — dupilumab, omalizumab, anti–IL-5 agents",
      "Immune thrombocytopenia — IVIG immunomodulation",
      "Multiple myeloma — immunomodulatory drugs (lenalidomide, thalidomide)",
    ],
    adverseEffects: [
      "Class-dependent — infection risk (especially biologics/JAK inhibitors), injection reactions (interferons), teratogenicity (thalidomide/lenalidomide), PML (natalizumab), hepatotoxicity, cytopenias",
      "Live attenuated vaccines contraindicated with many immunomodulating biologics",
      "Flu-like syndrome with interferon-β; depression risk",
    ],
    boardsPearls: [
      "Immunomodulating therapies shift immune activity — not all are immunosuppressive in the classic transplant sense",
      "MS: interferon-β and glatiramer acetate are immunomodulators (disease-modifying therapies)",
      "IMiDs (lenalidomide, thalidomide) — immunomodulatory drugs in multiple myeloma; thalidomide teratogenic",
      "IVIG — replacement in hypogammaglobulinemia; immunomodulation in ITP and Kawasaki disease",
      "vs biologics — biologics are a subset of targeted immunomodulating therapies (monoclonal antibodies/fusion proteins)",
      "vs immunosuppressants (azathioprine, cyclosporine) — broader cytotoxic/calcineurin inhibition for transplant and severe autoimmunity",
      "vs corticosteroids — nonspecific broad anti-inflammatory; immunomodulators are more pathway-specific",
      "Screen latent TB before anti-TNF immunomodulating biologics",
    ],
  },
  {
    id: "etanercept",
    name: "Etanercept",
    etymology:
      "etan- = TNF receptor naming element + -er- = human + -cept = receptor capture — soluble TNF receptor fusion protein",
    aliases: [
      "etanercept",
      "enbrel",
      "tnf receptor fusion protein",
      "tnf receptor fusion proteins",
    ],
    drugClass: "Anti–TNF-α soluble receptor decoy (fusion protein)",
    mechanism:
      "Recombinant fusion protein of human TNF receptor extracellular domain linked to IgG1 Fc — acts as decoy receptor that binds and neutralizes soluble TNF-α (and to a lesser extent lymphotoxin-α) → ↓ NF-κB–driven inflammation and leukocyte recruitment.",
    indications: [
      "Rheumatoid arthritis",
      "Psoriasis and psoriatic arthritis",
      "Ankylosing spondylitis",
      "Juvenile idiopathic arthritis",
    ],
    adverseEffects: [
      "Serious infections including reactivation of latent tuberculosis",
      "Injection-site reactions",
      "Malignancy risk (lymphoma, skin cancer)",
      "Heart failure exacerbation",
      "Demyelinating disease (rare)",
      "Drug-induced lupus and positive ANA",
    ],
    boardsPearls: [
      "Etanercept = decoy receptor fusion protein (-cept suffix), NOT a monoclonal antibody (-mab)",
      "Binds soluble TNF-α; does not bind membrane-bound TNF as effectively as infliximab/adalimumab mAbs",
      "Screen for latent TB (PPD/IGRA) before starting; avoid live vaccines during therapy",
      "Same class warnings as other anti-TNF agents: TB reactivation, HF, infection risk",
      "vs infliximab/adalimumab — mAbs neutralize soluble and membrane TNF; etanercept is receptor decoy",
      "Subcutaneous dosing; no IV infusion reactions like chimeric infliximab",
    ],
  },
  {
    id: "adalimumab",
    name: "Adalimumab",
    etymology:
      "adali- = TNF antibody naming element + -mab = monoclonal antibody suffix",
    aliases: ["adalimumab", "dalimumab", "humira"],
    drugClass: "Anti–TNF-α monoclonal antibody",
    mechanism:
      "Fully human monoclonal antibody that binds soluble and membrane-bound TNF-α → prevents TNF-α receptor interaction → ↓ pro-inflammatory cytokine signaling, leukocyte recruitment, and tissue destruction.",
    indications: [
      "Rheumatoid arthritis",
      "Psoriasis and psoriatic arthritis",
      "Ankylosing spondylitis",
      "Crohn disease and ulcerative colitis",
      "Hidradenitis suppurativa",
      "Noninfectious uveitis",
      "Juvenile idiopathic arthritis",
    ],
    adverseEffects: [
      "Serious infections (including reactivation of latent tuberculosis)",
      "Injection-site reactions",
      "Malignancy risk (lymphoma, skin cancer)",
      "Heart failure exacerbation",
      "Demyelinating disease (rare)",
      "Drug-induced lupus and positive ANA",
    ],
    boardsPearls: [
      "TNF-α inhibitor — screen for latent TB (PPD/IGRA) and treat before starting; avoid live vaccines",
      "Fully human mAb (vs chimeric infliximab) — lower infusion reaction risk; subcutaneous dosing",
      "Contraindicated in untreated TB and moderate-to-severe heart failure",
      "Paradoxical psoriasis and new-onset demyelination reported — stop if neurologic symptoms",
      "Peds: approved for JIA and pediatric Crohn disease; same TB screening and infection precautions as adults",
    ],
  },
  {
    id: "statins",
    name: "Statin",
    etymology: "-statin = HMG-CoA reductase inhibitor suffix; stat = stop/hold",
    aliases: [
      "statin",
      "hmg-coa reductase inhibitor",
      "atorvastatin",
      "simvastatin",
      "rosuvastatin",
      "pravastatin",
      "lovastatin",
    ],
    drugClass: "HMG-CoA reductase inhibitor",
    mechanism:
      "Competitively inhibit HMG-CoA reductase → ↓ hepatic cholesterol synthesis → ↑ LDL receptor expression → ↓ plasma LDL-C.",
    indications: [
      "Hyperlipidemia and atherosclerotic cardiovascular disease prevention",
      "Post-MI secondary prevention (↓ mortality)",
      "Familial hypercholesterolemia",
    ],
    adverseEffects: [
      "Myopathy and rhabdomyolysis (especially with fibrates or CYP3A4 inhibitors)",
      "Hepatotoxicity (transaminitis)",
      "New-onset diabetes mellitus",
    ],
    boardsPearls: [
      "Inhibit rate-limiting step of cholesterol synthesis — first-line for LDL lowering",
      "Myopathy risk ↑ with gemfibrozil, macrolides, azole antifungals, and grapefruit",
      "Check CK if muscle pain; stop if rhabdomyolysis suspected",
      "Peds: familial hypercholesterolemia — statins used in children ≥8–10 years with lifestyle measures",
    ],
  },
  {
    id: "fibrates",
    name: "Fibrate",
    etymology:
      "fibr- = fiber/fibril root in lipid drug nomenclature + -ate = ester/salt suffix — PPAR-α agonist class",
    aliases: [
      "fibrate",
      "fibrate drug",
      "fibrate class",
      "ppar-alpha agonist",
      "ppar-α agonist",
      "peroxisome proliferator-activated receptor alpha agonist",
      "gemfibrozil",
      "fenofibrate",
      "bezafibrate",
      "fibric acid derivative",
    ],
    drugClass: "Fibrate (PPAR-α agonist)",
    mechanism:
      "Activate peroxisome proliferator-activated receptor α (PPAR-α) → transcriptional upregulation of lipoprotein lipase and fatty acid oxidation genes → ↑ VLDL/triglyceride clearance and modest ↑ HDL.",
    indications: [
      "Severe hypertriglyceridemia (especially TG >500–1000 mg/dL) to reduce acute pancreatitis risk",
      "Mixed dyslipidemia with prominent hypertriglyceridemia",
      "Low HDL with high triglycerides when lifestyle measures insufficient (adjunct, not LDL-first-line)",
    ],
    adverseEffects: [
      "Myopathy and rhabdomyolysis — especially gemfibrozil + statin combination",
      "Cholesterol gallstones and biliary colic",
      "Hepatotoxicity (transaminitis)",
      "GI upset",
      "Potentiates warfarin effect (fenofibrate)",
    ],
    boardsPearls: [
      "Fibrates = PPAR-α agonists → ↑ LPL → ↓ triglycerides; best for high TG not LDL",
      "TG >500–1000 mg/dL → pancreatitis risk — treat with fibrate, diet, control diabetes",
      "Gemfibrozil + statin = high myopathy risk; fenofibrate generally safer with statins",
      "Fibrates can precipitate cholesterol gallstones — caution in gallbladder disease",
      "vs statins — statins first-line for LDL/ASCVD; fibrates for hypertriglyceridemia",
      "Niacin and omega-3 also lower TG but fibrates are classic boards class",
    ],
  },
  {
    id: "sglt2-inhibitors",
    name: "Sglt2 Inhibitor",
    etymology:
      "sodium + glucose + transporter 2 + inhibitor = blocker of renal proximal tubule cotransporter",
    aliases: [
      "sglt2 inhibitor",
      "sglt-2 inhibitor",
      "gliflozin",
      "sodium glucose cotransporter 2 inhibitor",
      "sodium-glucose cotransporter 2 inhibitor",
      "sodium-glucose cotransporter-2 inhibitor",
      "empagliflozin",
      "dapagliflozin",
      "canagliflozin",
      "ertugliflozin",
    ],
    drugClass: "SGLT2 inhibitor (gliflozin) class",
    mechanism:
      "Block SGLT2 in proximal convoluted tubule → ↓ reabsorption of filtered glucose → glucosuria and osmotic diuresis → ↓ blood glucose, mild natriuresis, and ↓ intraglomerular pressure.",
    indications: [
      "Type 2 diabetes mellitus",
      "Heart failure with reduced ejection fraction (mortality benefit independent of diabetes)",
      "Chronic kidney disease with albuminuria (renal and cardiovascular benefit)",
    ],
    adverseEffects: [
      "Genital mycotic infections (glucosuria)",
      "Urinary tract infections",
      "Euglycemic diabetic ketoacidosis (especially peri-surgery or insulin omission)",
      "Volume depletion, hypotension",
      "Fournier gangrene (rare)",
    ],
    boardsPearls: [
      "Gliflozins — empagliflozin, dapagliflozin, canagliflozin, ertugliflozin",
      "Act at proximal tubule SGLT2 → glucosuria; do not cause hypoglycemia alone",
      "HFrEF and CKD mortality/renal benefit beyond glycemic control",
      "Euglycemic DKA risk — hold perioperatively; ensure insulin not stopped abruptly in T1DM",
      "vs SGLT1 inhibitors — SGLT2 is renal; SGLT1 mainly intestinal",
      "Peds: not routine Step 1 pediatric diabetes therapy; adult T2DM and cardiorenal indications dominate boards",
    ],
  },
  {
    id: "bile-acid-binding-resins",
    name: "Bile Acid Binding Resin",
    etymology:
      "Latin bilis = bile + acid = sour substance + bind = tie + resin = sticky plant-derived polymer",
    mnemonic:
      "choLOBSTERamine - a golden lobster preventing bile from returning",
    aliases: [
      "bile acid binding resin",
      "bile acid-binding resin",
      "bile acid sequestrant",
      "bile acid resin",
      "colestipol",
      "colesevelam",
    ],
    drugClass: "Bile acid sequestrant",
    mechanism:
      "Bind negatively charged bile acids in intestinal lumen → prevent ileal reabsorption and enterohepatic recirculation → liver converts more cholesterol into bile acids and upregulates LDL receptors → ↓ LDL-C.",
    indications: [
      "Adjunct LDL lowering in hypercholesterolemia",
      "Pruritus from cholestasis (binds retained bile acids in gut)",
      "Bile acid diarrhea after ileal disease/resection or cholecystectomy",
      "Adjunct binding of some toxins/drugs in gut (e.g., digoxin) when clinically appropriate",
    ],
    adverseEffects: [
      "Constipation, bloating, nausea, abdominal discomfort",
      "Impaired absorption of fat-soluble vitamins (A, D, E, K)",
      "Drug binding and reduced absorption (warfarin, digoxin, levothyroxine, thiazides)",
      "Can increase triglycerides — avoid in severe hypertriglyceridemia",
    ],
    boardsPearls: [
      "Work only in gut lumen; not systemically absorbed",
      "Separate other oral medications by several hours to avoid binding",
      "Lower LDL but may raise VLDL/triglycerides",
      "Useful for cholestatic pruritus because bile acids drive itching",
      "Peds: can be used as adjunct in familial hypercholesterolemia; monitor adherence, constipation, and fat-soluble vitamins.",
    ],
  },
  {
    id: "cholestyramine",
    name: "Cholestyramine",
    etymology:
      "Greek chole = bile + sterol = solid alcohol + amine = nitrogen-containing compound",
    mnemonic:
      "choLOBSTERamine - a golden lobster preventing bile from returning",
    aliases: ["cholestyramine", "cholestyramine resin"],
    drugClass: "Bile acid sequestrant",
    mechanism:
      "Nonabsorbable anion-exchange resin that binds bile acids in intestinal lumen → interrupts enterohepatic recirculation → ↑ hepatic conversion of cholesterol to bile acids and ↑ LDL receptor expression → ↓ LDL-C.",
    indications: [
      "Adjunct LDL lowering in hypercholesterolemia",
      "Cholestatic pruritus",
      "Bile acid diarrhea after ileal disease/resection or cholecystectomy",
      "Adjunct GI binding for selected toxins/drugs with enterohepatic cycling",
    ],
    adverseEffects: [
      "Constipation, bloating, nausea, abdominal discomfort",
      "Impaired absorption of fat-soluble vitamins (A, D, E, K)",
      "Binds other oral drugs (warfarin, digoxin, levothyroxine, thiazides)",
      "Can increase triglycerides",
    ],
    boardsPearls: [
      "Not systemically absorbed — effects come from gut lumen binding",
      "Separate from other oral medications by several hours",
      "Can relieve pruritus from retained bile acids in cholestasis",
      "Avoid in severe hypertriglyceridemia because VLDL/TG can rise",
      "Peds: sometimes used for familial hypercholesterolemia or cholestatic pruritus; watch constipation and fat-soluble vitamin status.",
    ],
  },
  {
    id: "ursodeoxycholic-acid",
    name: "Ursodeoxycholic Acid",
    etymology:
      "Latin ursus = bear + deoxy = lacking oxygen (7β-hydroxy vs 7α) + chol = bile + -ic acid — hydrophilic secondary bile acid (UDCA) originally isolated from bear bile; ursodiol is the pharmaceutical name",
    aliases: [
      "ursodeoxycholic acid",
      "ursodiol",
      "udca",
      "ursodeoxycholate",
      "actigall",
      "urso",
      "urso forte",
      "ursodiol acid",
    ],
    drugClass: "Hydrophilic bile acid / hepatoprotective agent",
    mechanism:
      "Orally administered hydrophilic bile acid that replaces toxic hydrophobic bile acids (e.g., lithocholic acid) in the enterohepatic pool → protects hepatocytes and cholangiocytes from bile acid–mediated injury → stimulates hepatobiliary secretion (choleresis) and immunomodulatory effects in cholestatic liver disease.",
    indications: [
      "Primary biliary cholangitis (PBC) — first-line to slow progression and improve liver tests",
      "Dissolution of cholesterol gallstones (radiolucent stones in functioning gallbladder)",
      "Intrahepatic cholestasis of pregnancy (selected cases — improves pruritus and bile acids)",
      "Cystic fibrosis–associated liver disease and other cholestatic conditions",
      "Cholestatic pruritus (alternative to bile acid sequestrants in some settings)",
    ],
    adverseEffects: [
      "Diarrhea (most common — bile acid cathartic effect)",
      "Nausea, abdominal discomfort",
      "Headache",
      "Generally well tolerated; does not cause significant fat-soluble vitamin malabsorption (unlike cholestyramine)",
    ],
    boardsPearls: [
      "Ursodeoxycholic acid = ursodiol = UDCA — hydrophilic bile acid for cholestatic liver disease",
      "Primary biliary cholangitis (PBC) — anti-mitochondrial antibody (AMA); UDCA first-line therapy",
      "Protects liver by replacing toxic hydrophobic bile acids in the pool",
      "vs cholestyramine — sequestrant binds bile acids in gut; UDCA is a bile acid given orally",
      "vs chenodeoxycholic acid — CDCA also dissolves gallstones but more hepatotoxic; UDCA preferred",
      "Cholesterol gallstones — UDCA dissolves radiolucent stones when gallbladder functional",
      "Intrahepatic cholestasis of pregnancy — pruritus + ↑ bile acids; UDCA may improve symptoms",
    ],
  },
  {
    id: "ezetimibe",
    name: "Ezetimibe",
    etymology:
      "eze- = azetidinone drug root + -timibe = lipid-absorption inhibitor suffix",
    mnemonic: "Z shaped goldan EEL",
    aliases: ["ezetimibe", "zetia"],
    drugClass: "Cholesterol absorption inhibitor",
    mechanism:
      "Blocks NPC1L1 cholesterol transporter at intestinal brush border → ↓ cholesterol absorption → ↓ hepatic cholesterol stores → ↑ LDL receptor expression → ↓ LDL-C.",
    indications: [
      "Hypercholesterolemia when statin response is inadequate or statin not tolerated",
      "Adjunct to statin therapy for additional LDL lowering",
      "Familial hypercholesterolemia",
    ],
    adverseEffects: [
      "Diarrhea or abdominal pain",
      "Transaminitis, especially with statins",
      "Myalgias (less common than statins)",
    ],
    boardsPearls: [
      "Target = NPC1L1 transporter on enterocytes",
      "↓ cholesterol absorption, not bile acid binding",
      "Often added to statin because mechanisms are complementary",
      "Does not meaningfully treat severe hypertriglyceridemia",
      "Peds: used in heterozygous familial hypercholesterolemia in older children/adolescents when lifestyle/statin therapy insufficient.",
    ],
  },
  {
    id: "gemfibrozil",
    name: "Gemfibrozil",
    etymology:
      "gem- = paired methyl groups + fibr- = fibrate class root + -zil = drug suffix",
    aliases: ["gemfibrozil", "lopid"],
    drugClass: "Fibrate (PPAR-α agonist)",
    mechanism:
      "Activates PPAR-α → ↑ lipoprotein lipase activity and fatty acid oxidation → ↑ VLDL catabolism → ↓ triglycerides and modest ↑ HDL.",
    indications: [
      "Severe hypertriglyceridemia to reduce pancreatitis risk",
      "Mixed dyslipidemia with high triglycerides",
      "Low HDL with high TG when lifestyle and primary therapy are inadequate",
    ],
    adverseEffects: [
      "Myopathy and rhabdomyolysis risk, especially with statins",
      "Cholesterol gallstones",
      "GI upset",
      "Transaminitis",
    ],
    boardsPearls: [
      "Fibrates are best for high triglycerides, not first-line LDL lowering",
      "PPAR-α → ↑ LPL → ↓ VLDL/TG",
      "Gemfibrozil + statin has higher myopathy risk than many alternatives",
      "Contraindicated or used cautiously in severe liver/gallbladder disease",
      "Peds: severe familial hypertriglyceridemia can present early with pancreatitis risk; specialist-directed therapy.",
    ],
  },
  {
    id: "fenofibrate",
    name: "Fenofibrate",
    etymology:
      "feno- = phenoxy/fibrate class root + fibr- = fiber/lipid drug nomenclature + -ate = ester suffix — prodrug converted to active fenofibric acid",
    aliases: [
      "fenofibrate",
      "fenofibric acid",
      "tricor",
      "lipofen",
      "fenofibrate micronized",
    ],
    drugClass: "Fibrate (PPAR-α agonist)",
    mechanism:
      "Prodrug hydrolyzed to fenofibric acid → activates PPAR-α → transcriptional upregulation of lipoprotein lipase and fatty acid oxidation → ↑ VLDL/triglyceride clearance and modest ↑ HDL.",
    indications: [
      "Severe hypertriglyceridemia (TG >500–1000 mg/dL) to reduce acute pancreatitis risk",
      "Mixed dyslipidemia with prominent hypertriglyceridemia",
      "Adjunct when statin alone insufficient for high TG/low HDL pattern",
    ],
    adverseEffects: [
      "Myopathy and rhabdomyolysis — lower risk with statins than gemfibrozil but still possible",
      "Cholesterol gallstones and biliary colic",
      "Hepatotoxicity (transaminitis)",
      "GI upset",
      "Potentiates warfarin anticoagulant effect — monitor INR",
    ],
    boardsPearls: [
      "Fenofibrate = PPAR-α agonist fibrate → ↑ LPL → ↓ triglycerides",
      "Fenofibrate + statin generally safer than gemfibrozil + statin for myopathy risk",
      "TG >500–1000 mg/dL → pancreatitis risk — fibrate first-line class for severe hypertriglyceridemia",
      "Potentiates warfarin — ↑ INR; monitor closely",
      "vs statins — statins first for LDL/ASCVD; fenofibrate for hypertriglyceridemia",
      "vs gemfibrozil — both fibrates; gemfibrozil has higher statin interaction risk",
      "Can precipitate cholesterol gallstones — caution with gallbladder disease",
    ],
    pediatrics:
      "Severe familial hypertriglyceridemia in children may require specialist-directed fibrate therapy when pancreatitis risk is high; same PPAR-α mechanism as in adults.",
  },
  {
    id: "niacin",
    name: "Niacin",
    etymology:
      "nicotinic acid vitamin = ni-acin abbreviation; related to nicotine chemistry but not tobacco effect",
    aliases: [
      "niacin",
      "nicotinic acid",
      "extended-release niacin",
      "niacin er",
    ],
    drugClass: "Nicotinic acid lipid-lowering agent",
    mechanism:
      "Inhibits hepatic VLDL synthesis and adipose lipolysis → ↓ VLDL secretion, ↓ LDL, ↓ triglycerides, and ↑ HDL by reducing HDL clearance.",
    indications: [
      "Hypertriglyceridemia or mixed dyslipidemia (less used now due outcome/adverse effect limits)",
      "Low HDL as historical therapy",
      "Pellagra prevention/treatment as vitamin B3 replacement (nutrition context)",
    ],
    adverseEffects: [
      "Flushing and pruritus from prostaglandin release",
      "Hepatotoxicity",
      "Hyperglycemia / worsened insulin resistance",
      "Hyperuricemia and gout",
      "GI upset",
    ],
    boardsPearls: [
      "Flushing improves with aspirin/NSAID pretreatment because prostaglandins mediate it",
      "Raises HDL more than most lipid drugs but outcome benefit is limited in modern statin era",
      "Can worsen diabetes and gout",
      "Pellagra = dermatitis, diarrhea, dementia from niacin deficiency",
      "Peds: pellagra is rare but can occur with severe malnutrition or Hartnup disease; lipid use in children is uncommon.",
    ],
  },
  {
    id: "nitrate",
    name: "Nitrate",
    etymology:
      "Latin nitrum = saltpeter + -ate = ester/salt — organic nitrate esters that donate nitric oxide to vascular smooth muscle",
    aliases: [
      "nitrate",
      "nitrate vasodilator",
      "organic nitrate",
      "nitric oxide donor",
      "no donor",
      "nitrate drug",
      "nitrate medication",
    ],
    drugClass: "Nitrate vasodilator drug class",
    mechanism:
      "Converted to nitric oxide (NO) in vascular smooth muscle → activates guanylate cyclase → ↑ cGMP → venous and arterial smooth muscle relaxation — predominant venodilation → ↓ preload and myocardial O₂ demand; also dilates coronary arteries.",
    indications: [
      "Angina pectoris — acute and chronic prophylaxis",
      "Acute pulmonary edema — ↓ preload (with other agents)",
      "Heart failure with reduced ejection fraction — isosorbide dinitrate + hydralazine (BiDil strategy)",
      "Hypertensive urgency (selected cases)",
    ],
    adverseEffects: [
      "Headache (most common — vasodilation)",
      "Flushing, hypotension, dizziness",
      "Reflex tachycardia",
      "Tolerance with continuous exposure — requires nitrate-free interval",
      "Methemoglobinemia (high doses, rare)",
    ],
    boardsPearls: [
      "Nitrates = NO donors → ↑ cGMP → venodilation → ↓ preload",
      "Examples: nitroglycerin (sublingual, patch), isosorbide dinitrate, isosorbide mononitrate",
      "Absolute contraindication with PDE-5 inhibitors (sildenafil, tadalafil) — fatal hypotension",
      "Tolerance develops — remove patch overnight or schedule nitrate-free periods",
      "Cornerstone of angina relief — sublingual NTG for acute chest pain",
      "vs calcium channel blockers — different mechanism; CCBs block L-type Ca²⁺ channels",
      "vs sodium nitroprusside — IV arteriolar and venous dilator for hypertensive emergency",
    ],
    distinguishFrom: [
      "Nitroglycerin — specific short-acting nitrate agent within this class",
      "Isosorbide dinitrate / mononitrate — longer-acting oral nitrates",
      "PDE-5 inhibitor — sildenafil; dangerous combination with nitrates",
      "Calcium channel blocker — L-type channel antagonism, not NO/cGMP pathway",
      "Nitroprusside — metabolizes to NO but IV hypertensive emergency drug, not oral angina nitrate class",
      "Nitrite — different nitrogen-oxygen anion; sodium nitrite for cyanide poisoning antidote",
    ],
    pediatrics:
      "Oral nitrates rarely used in children; same NO/cGMP mechanism applies. Pediatric pulmonary hypertension may use inhaled nitric oxide (distinct from organic nitrate drugs) under specialist care.",
  },
  {
    id: "nitroglycerin",
    name: "Nitroglycerin",
    etymology: "nitro = nitrate ester + glycerin = glycerol backbone",
    mnemonic: "DYNAMITE (symbol for nitrates)",
    aliases: [
      "nitroglycerin",
      "nitroglycerine",
      "ntg",
      "glyceryl trinitrate",
      "nitro",
    ],
    drugClass: "Nitrate vasodilator",
    mechanism:
      "Converted to nitric oxide (NO) → activates guanylate cyclase → ↑ cGMP → venodilation (>> arteriolar) → ↓ preload and myocardial O₂ demand.",
    indications: [
      "Acute angina / chest pain",
      "Acute pulmonary edema (with preload reduction)",
      "Hypertensive emergency (selected cases)",
    ],
    adverseEffects: [
      "Headache, flushing, hypotension",
      "Reflex tachycardia",
      "Tolerance with continuous use (requires nitrate-free interval)",
      "Methemoglobinemia (high doses, rare)",
    ],
    boardsPearls: [
      "Venodilator → ↓ preload; cornerstone of angina relief",
      "Absolute contraindication with PDE-5 inhibitors (sildenafil) → life-threatening hypotension",
      "Tolerance develops — nitrate-free interval (e.g., remove patch overnight)",
      "Peds: same NO/cGMP mechanism; used rarely in pediatric pulmonary hypertension under specialist care",
    ],
  },
  {
    id: "isosorbide-dinitrate",
    name: "Isosorbide Dinitrate",
    etymology:
      "iso = equal/isomeric + sorbide = sugar alcohol derivative + di = two + nitrate = nitrate ester",
    aliases: [
      "isosorbide dinitrate",
      "isdn",
      "isordil",
      "isosorbide",
      "long-acting nitrate",
    ],
    drugClass: "Nitrate vasodilator",
    mechanism:
      "Donates nitric oxide (NO) in vascular smooth muscle -> activates guanylate cyclase -> ↑ cGMP -> predominant venodilation with some arteriolar dilation -> ↓ preload and myocardial oxygen demand.",
    indications: [
      "Chronic angina prophylaxis",
      "Heart failure with reduced ejection fraction in combination with hydralazine (especially when RAAS blockade not tolerated or as BiDil strategy)",
      "Symptomatic preload reduction in selected volume-overload states",
    ],
    adverseEffects: [
      "Headache, flushing, hypotension",
      "Reflex tachycardia",
      "Dizziness/syncope",
      "Tolerance with continuous exposure (requires nitrate-free interval)",
    ],
    boardsPearls: [
      "Nitrates are primarily venodilators -> ↓ preload and ↓ myocardial O2 demand",
      "Hydralazine + isosorbide dinitrate improves outcomes in selected HFrEF populations",
      "Absolute contraindication with PDE-5 inhibitors due to severe hypotension risk",
      "Nitrate tolerance occurs with continuous dosing; schedule nitrate-free period",
    ],
  },
  {
    id: "phenylephrine",
    name: "Phenylephrine",
    etymology: "phenyl = benzene ring + ephedrine-related naming root",
    mnemonic:
      "a FRIEnd in a FLANnel shirt holding a single lit candle on the alpha side of camp",
    aliases: [
      "phenylephrine",
      "neo-synephrine",
      "neosynephrine",
      "alpha-1 agonist",
      "a1 agonist",
      "alpha agonist vasopressor",
    ],
    drugClass: "Selective alpha-1 adrenergic agonist",
    mechanism:
      "Selective alpha-1 receptor activation -> peripheral vasoconstriction -> ↑ systemic vascular resistance and blood pressure; no direct beta-1 stimulation, so heart rate may decrease via baroreflex.",
    indications: [
      "Hypotension and distributive shock requiring pure vasoconstrictor support",
      "Nasal decongestant (topical/systemic formulations)",
      "Mydriasis for ophthalmic exam (without cycloplegia)",
      "Support of blood pressure in anesthesia-related vasodilation",
    ],
    adverseEffects: [
      "Hypertension and reflex bradycardia",
      "Peripheral/mesenteric ischemia with excessive vasoconstriction",
      "Urinary retention (alpha-1 effect at bladder neck/prostate)",
      "Rebound congestion with prolonged topical nasal use (rhinitis medicamentosa)",
    ],
    boardsPearls: [
      "Phenylephrine is pure alpha-1 agonism: ↑ SVR/MAP with reflex slowing of heart rate",
      "Unlike epinephrine/norepinephrine, it has no direct beta-1 inotropic effect",
      "Can worsen afterload-sensitive low-output states if used inappropriately",
      "Topical overuse causes rebound nasal congestion",
      "Peds: decongestant formulations can cause toxicity in young children; dosing and use are limited by age-specific guidance",
    ],
  },
  {
    id: "decongestant",
    name: "Decongestant",
    etymology:
      "Latin de- = removal + Latin congerere = to heap together + Latin -ant = causing — sympathomimetic drug class that reduces nasal mucosal edema by α-adrenergic vasoconstriction",
    aliases: [
      "decongestant",
      "nasal decongestant",
      "systemic decongestant",
      "topical decongestant",
      "oral decongestant",
      "alpha agonist decongestant",
      "sympathomimetic decongestant",
      "rhinal decongestant",
    ],
    drugClass:
      "Sympathomimetic α-adrenergic agonist (nasal vasoconstrictor class)",
    mechanism:
      "Activate α₁-adrenergic receptors on nasal venous capacitance vessels → vasoconstriction → ↓ mucosal edema and turbinate engorgement → improved nasal airflow; systemic agents (pseudoephedrine) also raise BP and may cause CNS stimulation; topical agents (oxymetazoline, phenylephrine spray) act locally with greater rhinitis medicamentosa risk with overuse.",
    indications: [
      "Short-term relief of nasal congestion from allergic rhinitis, viral URI, or sinusitis",
      "Adjunct in eustachian tube dysfunction and otitis media with congestion (limited evidence)",
      "Topical formulations for rapid symptomatic relief (limit duration ≤3 days)",
    ],
    adverseEffects: [
      "Rebound nasal congestion (rhinitis medicamentosa) with prolonged topical use",
      "Hypertension, tachycardia, palpitations (systemic pseudoephedrine)",
      "Insomnia, anxiety, urinary retention (α-adrenergic effects)",
      "Contraindicated or use caution in hypertension, BPH, hyperthyroidism, MAO inhibitor use",
      "Pediatric toxicity — systemic absorption from topical sprays in young children",
      "Medication habituation to repeated nasal spray use",
    ],
    boardsPearls: [
      "Decongestants = α-agonist vasoconstriction of nasal mucosa",
      "Topical (oxymetazoline, phenylephrine) — limit to ≤3 days to avoid rhinitis medicamentosa",
      "Systemic pseudoephedrine — hypertension, insomnia; behind pharmacy counter in U.S.",
      "vs antihistamines — block histamine; do not directly vasoconstrict turbinates",
      "vs intranasal corticosteroids — anti-inflammatory; first line for allergic rhinitis",
      "Rebound congestion when topical decongestant wears off → rhinitis medicamentosa",
      "MAO inhibitors + sympathomimetic decongestants — hypertensive crisis risk",
      "Phenylephrine — also IV vasopressor; see dedicated entry",
    ],
  },
  {
    id: "pseudoephedrine",
    name: "Pseudoephedrine",
    etymology:
      "pseudo- = false + ephedrine — diastereomer of ephedrine with greater indirect sympathomimetic α-adrenergic activity for nasal decongestion",
    aliases: [
      "pseudoephedrine",
      "pseudoephedrine hcl",
      "pseudoephedrine hydrochloride",
      "sudafed",
      "systemic decongestant pseudoephedrine",
      "oral decongestant pseudoephedrine",
    ],
    drugClass: "Systemic α-adrenergic agonist / oral nasal decongestant",
    mechanism:
      "Indirect sympathomimetic — promotes norepinephrine release and has direct α-adrenergic agonist activity → vasoconstriction of nasal mucosal capacitance vessels → ↓ turbinate edema and improved airflow; systemic absorption also causes CNS stimulation and cardiovascular effects.",
    indications: [
      "Short-term relief of nasal congestion from allergic rhinitis or viral URI",
      "Adjunct in sinus pressure and eustachian tube dysfunction (limited)",
    ],
    adverseEffects: [
      "Insomnia, anxiety, restlessness (CNS stimulation)",
      "Hypertension, tachycardia, palpitations",
      "Urinary retention — caution in BPH",
      "Contraindicated with MAO inhibitors — hypertensive crisis risk",
      "Use caution in hypertension, hyperthyroidism, coronary artery disease",
      "Illicit use as precursor in methamphetamine synthesis — behind pharmacy counter in U.S.",
    ],
    boardsPearls: [
      "Pseudoephedrine = systemic oral decongestant — α-agonist vasoconstriction of nasal mucosa",
      "vs phenylephrine — phenylephrine is direct α₁ agonist; used IV as vasopressor and in topical sprays",
      "vs oxymetazoline — topical nasal spray; pseudoephedrine is systemic oral agent",
      "MAO inhibitors + sympathomimetics → hypertensive crisis",
      "Rebound congestion — more classic with topical decongestants; systemic less rhinitis medicamentosa",
      "Hypertension and insomnia — key systemic adverse effects",
      "Peds: avoid in young children; FDA warnings on cough/cold products in pediatrics",
    ],
  },
  {
    id: "mineralocorticoid-receptor-antagonist",
    name: "Mineralocorticoid Receptor Antagonist (MRA)",
    etymology:
      "Latin mineralis = pertaining to minerals + Latin cortex = bark + Greek -oid = like + Latin receptor = receiver + Latin antagonist = opponent",
    aliases: [
      "mineralocorticoid receptor antagonist",
      "mineralocorticoid receptor antagonist (mra)",
      "mineralocorticoid antagonist",
      "mra",
      "aldosterone antagonist",
      "aldosterone receptor antagonist",
      "eplerenone",
      "inspra",
      "finerenone",
      "kerendia",
    ],
    drugClass: "Mineralocorticoid receptor antagonist class",
    mechanism:
      "Competitive antagonism at mineralocorticoid (aldosterone) receptors in renal collecting duct → ↓ ENaC-mediated Na⁺ reabsorption and ↓ K⁺/H⁺ secretion → natriuresis with potassium retention; spironolactone also antagonizes androgen receptors (antiandrogenic); eplerenone and finerenone are more selective for mineralocorticoid receptor.",
    indications: [
      "Heart failure with reduced ejection fraction (↓ mortality — spironolactone RALES, eplerenone EPHASIS-HF)",
      "Primary hyperaldosteronism — bilateral adrenal hyperplasia",
      "Ascites in cirrhosis (often first-line diuretic with loop diuretic)",
      "Resistant hypertension",
      "Diabetic chronic kidney disease with albuminuria (finerenone — FIDELIO/DFIGURE)",
      "Post-MI LV dysfunction with heart failure (eplerenone)",
    ],
    adverseEffects: [
      "Hyperkalemia — especially with ACE inhibitors, ARBs, or renal insufficiency",
      "Gynecomastia and breast tenderness (spironolactone — antiandrogenic)",
      "Menstrual irregularities (spironolactone)",
      "Metabolic acidosis (type 4 RTA pattern)",
      "Dizziness, hypotension",
    ],
    boardsPearls: [
      "Blocks aldosterone at mineralocorticoid receptor in collecting duct — K⁺-sparing diuretic class",
      "Spironolactone — RALES trial: ↓ mortality in HFrEF; gynecomastia from antiandrogen activity",
      "Eplerenone — more selective MRA; EPHASIS-HF mortality benefit post-MI HFrEF; less gynecomastia",
      "HFrEF mortality drugs: ACE-I/ARB + β-blocker + MRA + SGLT2 inhibitor",
      "vs amiloride — MRA blocks aldosterone receptor; amiloride directly blocks ENaC (not an MRA)",
      "Primary hyperaldosteronism: unilateral adenoma → adrenalectomy; bilateral disease → spironolactone/eplerenone",
      "Hyperkalemia risk ↑ with ACE-I, ARB, K⁺ supplements, or CKD — monitor K⁺ and eGFR",
      "Finerenone — nonsteroidal MRA for diabetic CKD with albuminuria",
      "Peds: hyperkalemia monitoring essential; used in pediatric heart failure and hyperaldosteronism",
    ],
  },
  {
    id: "spironolactone",
    name: "Spironolactone",
    etymology: "spiro = twisted ring + lactone = cyclic ester",
    mnemonic:
      "SPIRAL bound notebook on health inspector at amusement park, questioning mineral court man",
    aliases: ["spironolactone", "aldactone"],
    drugClass:
      "Potassium-sparing diuretic / mineralocorticoid receptor antagonist (MRA)",
    mechanism:
      "Competitive aldosterone antagonist at mineralocorticoid receptor in collecting duct → ↓ Na⁺ reabsorption and ↓ K⁺/H⁺ secretion; also competitively antagonizes androgen receptors in peripheral tissues (including breast) → removes testosterone/DHT inhibition of mammary glandular proliferation → unopposed estrogen-driven breast tissue growth → gynecomastia; steroid-like structure causes off-target antiandrogen activity (unlike selective MRAs).",
    indications: [
      "Heart failure with reduced ejection fraction (↓ mortality with ACE-I/β-blocker)",
      "Primary hyperaldosteronism",
      "Ascites in cirrhosis",
      "Resistant hypertension",
      "Hirsutism / acne (off-label antiandrogen)",
    ],
    adverseEffects: [
      "Hyperkalemia (especially with ACE-I/ARBs or renal insufficiency)",
      "Gynecomastia and breast tenderness — androgen receptor antagonism in breast tissue tips estrogen:androgen balance toward glandular proliferation",
      "Menstrual irregularities",
      "Metabolic acidosis (type 4 RTA pattern)",
    ],
    boardsPearls: [
      "MRA — mortality benefit in HFrEF (RALES trial); hyperkalemia is main risk",
      "Gynecomastia — competitive AR blockade → loss of androgen brake on breast tissue → estrogen-predominant glandular growth; eplerenone more MRA-selective → less gynecomastia",
      "Avoid with eGFR <30 or K⁺ >5.0 unless closely monitored",
      "Eplerenone is more selective MRA with less gynecomastia",
      "Peds: hyperkalemia risk same; used in pediatric heart failure and hyperaldosteronism with monitoring",
    ],
  },
  {
    id: "amiloride",
    name: "Amiloride",
    etymology:
      "ami- = amine-containing + -loride = diuretic naming suffix (pyrazine derivative)",
    mnemonic:
      "ALMOND vendor dumping peanuts (Na) into waterway in amusement park",
    aliases: ["amiloride", "midamor", "amiloride hydrochloride"],
    drugClass: "Potassium-sparing diuretic (ENaC blocker)",
    mechanism:
      "Directly blocks epithelial Na⁺ channels (ENaC) in the cortical collecting duct → ↓ Na⁺ reabsorption and ↓ K⁺/H⁺ secretion independent of aldosterone; weak diuretic alone, often combined with thiazide or loop diuretic to offset hypokalemia.",
    indications: [
      "Hypokalemia prevention when combined with thiazide or loop diuretic",
      "Lithium-induced nephrogenic diabetes insipidus (blocks lithium entry via ENaC)",
      "Liddle syndrome (constitutively active ENaC)",
      "Resistant hypertension (often with HCTZ)",
    ],
    adverseEffects: [
      "Hyperkalemia (especially with ACE inhibitors, ARBs, or renal insufficiency)",
      "Metabolic acidosis (type 4 RTA pattern)",
      "Nausea, diarrhea",
      "No antiandrogenic effects (unlike spironolactone)",
    ],
    boardsPearls: [
      "K⁺-sparing diuretic — blocks ENaC in collecting duct, not aldosterone receptor",
      "vs spironolactone — no gynecomastia; direct ENaC blockade not MRA",
      "Lithium-induced nephrogenic DI — amiloride blocks ENaC-mediated lithium uptake in collecting duct",
      "Liddle syndrome — gain-of-function ENaC; amiloride is specific treatment",
      "Hyperkalemia risk with ACE-I/ARB/renal failure — same caution as spironolactone",
      "Weak diuretic alone — usually paired with thiazide or loop diuretic",
      "Peds: same ENaC mechanism; hyperkalemia monitoring essential with RAAS blockade",
    ],
  },
  {
    id: "triamterene",
    name: "Triamterene",
    etymology:
      "tri- = three + amine = nitrogen-containing groups + -terene = pteridine-related diuretic scaffold",
    mnemonic: "TANGERINE vendor at the amusement park",
    aliases: [
      "triamterene",
      "dyrenium",
      "triamterene hydrochloride",
      "potassium-sparing diuretic triamterene",
      "hctz-triamterene",
      "hctz triamterene",
      "hydrochlorothiazide-triamterene",
      "hydrochlorothiazide triamterene",
      "dyazide",
      "maxzide",
    ],
    drugClass: "Potassium-sparing diuretic (ENaC blocker)",
    mechanism:
      "Directly blocks epithelial Na⁺ channels (ENaC) in the cortical collecting duct → ↓ Na⁺ reabsorption and ↓ K⁺/H⁺ secretion independent of aldosterone; weak diuretic alone — classically combined with hydrochlorothiazide (Dyazide, Maxzide) to offset thiazide-induced hypokalemia.",
    indications: [
      "Hypokalemia prevention when combined with thiazide diuretic",
      "Hypertension or edema (combination with HCTZ more common than monotherapy)",
      "Resistant hypertension with thiazide component",
    ],
    adverseEffects: [
      "Hyperkalemia (especially with ACE inhibitors, ARBs, spironolactone, or renal insufficiency)",
      "Metabolic acidosis (type 4 RTA pattern)",
      "Nephrolithiasis — triamterene is poorly soluble; can precipitate in urine",
      "Nausea, photosensitivity",
    ],
    boardsPearls: [
      "K⁺-sparing diuretic — blocks ENaC like amiloride, not aldosterone receptor",
      "Often combined with HCTZ — thiazide causes hypokalemia; triamterene offsets K⁺ loss",
      "vs spironolactone — no gynecomastia; direct ENaC blockade not MRA",
      "Trimethoprim also blocks ENaC → additive hyperkalemia risk with triamterene",
      "Weak diuretic alone — combination with thiazide is classic boards pairing",
      "Hyperkalemia caution with RAAS inhibitors and renal dysfunction",
    ],
    distinguishFrom: [
      "Spironolactone — aldosterone receptor antagonist; gynecomastia risk",
      "Amiloride — also ENaC blocker; used for Liddle syndrome and lithium-induced NDI",
      "Hydrochlorothiazide — thiazide on NCC; causes hypokalemia triamterene counteracts",
      "Eplerenone — selective MRA, not ENaC blocker",
    ],
    pediatrics:
      "Potassium-sparing diuretics used cautiously in children; hyperkalemia risk with concurrent ACE inhibitors. Combination HCTZ-triamterene is uncommon in pediatrics compared with loop or thiazide monotherapy.",
  },
  {
    id: "hydrochlorothiazide",
    name: "Hydrochlorothiazide",
    etymology:
      "hydro-chloro = hydrogen/chlorine substitutions + thiazide = sulfur-nitrogen diuretic ring",
    mnemonic: "CHLORO THIGHS on Thalia - a diver in a swimming pool",
    aliases: [
      "hydrochlorothiazide",
      "hctz",
      "hct",
      "microzide",
      "thiazide diuretic",
    ],
    drugClass: "Thiazide diuretic",
    mechanism:
      "Inhibits NaCl cotransporter (NCC) in distal convoluted tubule → ↓ Na⁺ reabsorption → mild natriuresis and diuresis; also causes vasodilation with chronic use.",
    indications: [
      "Hypertension (first-line)",
      "Mild edema",
      "Nephrogenic diabetes insipidus (paradoxical antidiuretic effect)",
      "Calcium nephrolithiasis prophylaxis (↓ urinary Ca²⁺)",
    ],
    adverseEffects: [
      "Hypokalemia, hyponatremia, metabolic alkalosis",
      "Hyperuricemia / gout flares",
      "Hyperglycemia, hyperlipidemia",
      "Photosensitivity",
      "Sulfa allergy cross-reactivity (debated)",
    ],
    boardsPearls: [
      "First-line HTN agent — ineffective if GFR <30 (use loop diuretic instead)",
      "Hyponatremia especially in elderly — SIADH-like effect",
      "Thiazides ↓ Ca²⁺ excretion (vs loop diuretics which ↑ Ca²⁺ loss)",
      "Hyperuricemia and gout flares — ↓ renal urate excretion; avoid starting allopurinol alone in acute gout",
      "Peds: used in pediatric HTN; same electrolyte monitoring; avoid in infants with hyperbilirubinemia (kernicterus risk with sulfonamides)",
    ],
  },
  {
    id: "chlorthalidone",
    name: "Chlorthalidone",
    etymology:
      "chlor- = chlorine substitution + thalidone = thiazide-like diuretic chemical suffix",
    mnemonic: "CHLORO thighs on THALIA - a diver in a swimming pool",
    aliases: ["chlorthalidone", "chlortalidone", "thalitone", "hygroton"],
    drugClass: "Thiazide-like diuretic",
    mechanism:
      "Long-acting inhibitor of NaCl cotransporter (NCC) in the distal convoluted tubule → natriuresis and diuresis; prolonged duration compared with hydrochlorothiazide; chronic use causes vasodilation.",
    indications: [
      "Hypertension (first-line; often preferred over HCTZ for 24-h BP control in trials)",
      "Mild edema",
      "Calcium nephrolithiasis prophylaxis (↓ urinary Ca²⁺ excretion)",
    ],
    adverseEffects: [
      "Hypokalemia, hyponatremia, metabolic alkalosis",
      "Hyperuricemia / gout flares",
      "Hyperglycemia, hyperlipidemia",
      "Photosensitivity",
      "Sulfa allergy cross-reactivity (debated)",
    ],
    boardsPearls: [
      "Thiazide-like diuretic — acts on DCT NCC like HCTZ but longer half-life",
      "ALLHAT and other HTN trials often used chlorthalidone as thiazide-class agent",
      "Ineffective if GFR <30 — use loop diuretic in advanced CKD",
      "Thiazides ↓ Ca²⁺ excretion — useful in hypercalciuric nephrolithiasis (vs loop diuretics ↑ Ca²⁺ loss)",
      "Same electrolyte risks as HCTZ — hyponatremia in elderly",
      "vs HCTZ — chlorthalidone longer acting; both DCT diuretics on boards",
    ],
  },
  {
    id: "metolazone",
    name: "Metolazone",
    etymology:
      "met- = methyl group substitution + -olazone = quinazoline thiazide-like diuretic chemical suffix",
    aliases: [
      "metolazone",
      "zaroxolyn",
      "mykrox",
      "metolazone diuretic",
      "quinazoline diuretic",
    ],
    drugClass: "Thiazide-like diuretic",
    mechanism:
      "Inhibits NaCl cotransporter (NCC) in the distal convoluted tubule → natriuresis and diuresis; long-acting thiazide-like agent that blocks sodium reabsorption distal to the loop of Henle, synergizing with loop diuretics when added for refractory edema.",
    indications: [
      "Refractory edema in heart failure, cirrhosis, or nephrotic syndrome — often added to loop diuretic",
      "Hypertension (less common first-line than HCTZ/chlorthalidone)",
      "Metabolic alkalosis with chloride depletion in diuretic-treated patients (promote distal NaCl excretion)",
    ],
    adverseEffects: [
      "Hypokalemia, hyponatremia, metabolic alkalosis",
      "Hypomagnesemia (especially with loop diuretic co-therapy)",
      "Hyperuricemia / gout flares",
      "Hyperglycemia, hyperlipidemia",
      "Ototoxicity not typical (unlike loop diuretics)",
    ],
    boardsPearls: [
      "Metolazone + furosemide — classic sequential nephron blockade for diuretic-resistant edema",
      "Thiazide-like DCT diuretic — acts distal to loop → synergistic natriuresis even when GFR low",
      "Give metolazone ~30 min before loop diuretic for maximal synergy (boards pearl)",
      "Hypokalemia and alkalosis common with combination therapy — monitor electrolytes",
      "vs HCTZ — metolazone longer acting and more potent in advanced CKD/refractory states",
      "Ineffective alone for acute pulmonary edema — loop diuretic is first-line; metolazone is adjunct",
    ],
  },
  {
    id: "diuretics",
    name: "Diuretic",
    etymology: "Latin di- = apart + urina = urine + -etic = promoting",
    aliases: ["diuretic"],
    drugClass: "Drug class",
    mechanism:
      "Inhibit renal tubular Na⁺ (and often water) reabsorption at specific nephron segments → natriuresis and diuresis; site of action determines potency and electrolyte effects (loop > thiazide > K⁺-sparing).",
    indications: [
      "Edema (heart failure, cirrhosis, nephrotic syndrome, renal disease)",
      "Hypertension (thiazides first-line)",
      "Hypercalcemia (loop diuretics + saline)",
      "Nephrogenic diabetes insipidus (thiazides — paradoxical antidiuresis)",
      "Ascites in cirrhosis (spironolactone ± loop diuretic)",
    ],
    adverseEffects: [
      "Hypokalemia, hypomagnesemia, metabolic alkalosis (loop and thiazide)",
      "Hyperkalemia (K⁺-sparing diuretics, especially with ACE-I/ARB)",
      "Hyponatremia (thiazides, especially elderly)",
      "Ototoxicity (loop diuretics, especially with aminoglycosides)",
      "Hyperuricemia and gout flares",
      "Hyperglycemia and dyslipidemia (thiazides)",
      "Gynecomastia (spironolactone antiandrogen effect)",
    ],
    boardsPearls: [
      "Four main classes: loop (furosemide), thiazide (HCTZ, chlorthalidone), K⁺-sparing (spironolactone, amiloride), osmotic (mannitol)",
      "Loop diuretics — thick ascending limb NKCC2; most potent; ↑ Ca²⁺ and Mg²⁺ loss",
      "Thiazides — DCT NCC; first-line HTN; ineffective if GFR <30; ↓ Ca²⁺ excretion",
      "K⁺-sparing — collecting duct; hyperkalemia risk with ACE-I/ARB/renal insufficiency",
      "Bartter syndrome mimics loop diuretic; Gitelman mimics thiazide",
      "Diuretics activate RAAS via macula densa ↓ NaCl sensing → ↑ renin",
      "Loop diuretics relieve HF congestion but do not ↓ mortality (unlike ACE-I, β-blocker, MRA)",
    ],
  },
  {
    id: "losartan",
    name: "Losartan",
    etymology:
      "lo- = angiotensin-receptor-blocker naming element + -sartan = ARB suffix",
    mnemonic:
      'Guy shouting "Hey LOSER, SORRY TAKEN!" in the casino (-sartan ARB).',
    aliases: ["losartan", "cozaar"],
    drugClass: "Angiotensin II receptor blocker (ARB)",
    mechanism:
      "Selectively blocks AT₁ receptors → ↓ angiotensin II–mediated systemic vasoconstriction and ↓ efferent arteriole constriction (relative vasodilation) → ↓ afterload and ↓ intraglomerular pressure; ↓ aldosterone without inhibiting kininase II (no bradykinin accumulation).",
    indications: [
      "Hypertension",
      "Heart failure (intolerant of ACE inhibitor cough)",
      "Diabetic nephropathy",
      "Post-MI LV dysfunction",
    ],
    adverseEffects: [
      "Hyperkalemia",
      "Teratogenic — contraindicated in pregnancy",
      "↑ creatinine / bilateral RAS can precipitate renal failure",
      "Dizziness, hypotension",
    ],
    boardsPearls: [
      "ARB — no dry cough (unlike ACE inhibitors); see ARBs class entry for efferent arteriole/renal failure pearls",
      "Ang II normally constricts efferent arteriole to preserve GFR; losartan blocks this → ↓ intraglomerular pressure → possible ↑ creatinine",
      "Contraindicated in pregnancy and bilateral renal artery stenosis",
      "Do not combine ACE-I + ARB routinely (↑ adverse effects without benefit)",
      "Peds: used in pediatric HTN and proteinuric kidney disease; same pregnancy contraindication",
    ],
  },
  {
    id: "aliskiren",
    name: "Aliskiren",
    etymology:
      "ali- = proprietary prefix + -skiren = direct renin inhibitor suffix",
    mnemonic: "HIGH RISK slots played by Asian ALICE in the casino.",
    aliases: [
      "aliskiren",
      "tekturna",
      "direct renin inhibitor",
      "renin inhibitor",
      "dri",
    ],
    drugClass: "Direct renin inhibitor",
    mechanism:
      "Directly inhibits renin → blocks conversion of angiotensinogen to angiotensin I → ↓ angiotensin II and aldosterone downstream; acts at the most proximal step of the RAAS cascade.",
    indications: ["Hypertension (monotherapy or combination)"],
    adverseEffects: [
      "Hyperkalemia",
      "Diarrhea",
      "Angioedema (rare)",
      "Teratogenic — contraindicated in pregnancy",
      "↑ creatinine; caution in bilateral renal artery stenosis",
    ],
    boardsPearls: [
      "Direct renin inhibitor — blocks angiotensinogen → Ang I step",
      "RAAS order: renin → Ang I → (ACE) → Ang II → AT₁ receptor",
      "Do NOT combine with ACE inhibitor or ARB — ↑ hyperkalemia, renal dysfunction, and stroke (ALTITUDE trial)",
      "Same pregnancy and bilateral RAS cautions as ACE-I/ARB",
      "vs ACE-I — no bradykinin-mediated cough; vs ARB — blocks upstream of Ang II formation",
      "Peds: not routinely used in pediatric HTN; same pregnancy contraindication",
    ],
  },
  {
    id: "terazosin",
    name: "Terazosin",
    etymology:
      "tera- = fourfold/quaternary amine structure + -zosin = α1-blocker suffix",
    aliases: ["terazosin", "terazosin hydrochloride", "hytrin"],
    drugClass: "α₁-adrenergic antagonist",
    mechanism:
      "Selective α₁-receptor blockade → ↓ smooth muscle tone in arteriolar and venous beds and in prostate/bladder neck → ↓ peripheral vascular resistance and improved urinary outflow in BPH.",
    indications: ["Hypertension", "Benign prostatic hyperplasia (BPH)"],
    adverseEffects: [
      "First-dose orthostatic hypotension and syncope",
      "Dizziness, fatigue",
      "Reflex tachycardia",
      "Nasal congestion",
      "Priapism (rare)",
    ],
    boardsPearls: [
      "α₁-blocker — vasodilation + BPH symptom relief",
      "First-dose syncope — start low dose at bedtime",
      "vs tamsulosin — terazosin less uroselective; more orthostatic hypotension",
      "Prazosin, terazosin, doxazosin — same α₁ class; doxazosin longer half-life",
      "Not first-line HTN on most guidelines — orthostasis limits use",
      "Peds: rarely used for pediatric HTN; same orthostatic hypotension risk",
    ],
  },
  {
    id: "doxazosin",
    name: "Doxazosin",
    etymology: "dox- = dioxane ring substituent + -azosin = α1-blocker suffix",
    aliases: [
      "doxazosin",
      "doxazosin mesylate",
      "doaxazosin",
      "cardura",
      "carduran",
    ],
    drugClass: "α₁-adrenergic antagonist",
    mechanism:
      "Selective α₁-receptor antagonist → arterial and venous vasodilation and relaxation of prostate/bladder neck smooth muscle; longer half-life than terazosin allowing once-daily dosing.",
    indications: ["Hypertension", "Benign prostatic hyperplasia (BPH)"],
    adverseEffects: [
      "First-dose orthostatic hypotension and syncope",
      "Dizziness, fatigue",
      "Reflex tachycardia",
      "Peripheral edema",
      "Nasal congestion",
    ],
    boardsPearls: [
      "α₁-blocker like terazosin/prazosin — longer duration (once daily)",
      "ALLHAT α-blocker arm stopped early — ↑ heart failure vs chlorthalidone",
      "First-dose hypotension — initiate low dose at bedtime",
      "BPH and HTN — relaxes bladder outlet obstruction",
      "vs tamsulosin — doxazosin causes more systemic vasodilation and orthostasis",
      "Peds: not first-line pediatric antihypertensive; orthostatic risk same",
    ],
  },
  {
    id: "phentolamine",
    name: "Phentolamine",
    etymology:
      "phen- = phenyl ring + -tol- = methyl substituent + -amine = amine — imidazoline-derived adrenergic antagonist",
    mnemonic: "PHANTOM of the alpha, beside put-out single and double candles",
    aliases: [
      "phentolamine",
      "phentolamine mesylate",
      "regitine",
      "phentolamine mesilate",
    ],
    drugClass: "Nonselective α-adrenergic antagonist (competitive/reversible)",
    mechanism:
      "Reversible antagonism of α₁ and α₂ receptors → arteriolar and venous vasodilation; α₂ blockade also ↑ presynaptic NE release (can worsen tachycardia) — short-acting IV agent.",
    indications: [
      "Cocaine-associated hypertension/coronary vasospasm (with benzodiazepines/nitrates — avoids unopposed α stimulation)",
      "Pheochromocytoma — adjunct to phenoxybenzamine or for acute hypertensive crisis (β-blockers only after α-blockade)",
      "Extravasation of vasopressor infusions (norepinephrine, phenylephrine, dopamine) — local infiltration",
      "Diagnostic provocation for pheochromocytoma (historical — superseded by biochemical testing)",
    ],
    adverseEffects: [
      "Hypotension, reflex tachycardia, angina",
      "Nasal congestion, flushing",
      "Arrhythmias",
      "Paradoxical ↑ BP if used alone in pheochromocytoma without adequate α-blockade (catecholamine surge)",
    ],
    boardsPearls: [
      "Reversible nonselective α-blocker — short IV half-life",
      "Cocaine toxicity: β-blockers alone → unopposed α → worse vasoconstriction; phentolamine (or nitrates/BZDs) preferred",
      "Pheochromocytoma: α-blockade BEFORE β-blockade — β-blocker first can cause hypertensive crisis",
      "vs phenoxybenzamine — irreversible α-blocker for chronic pheochromocytoma prep",
      "vs prazosin/terazosin — selective α₁ oral agents for BPH/HTN; phentolamine is IV nonselective",
      "Treat vasopressor extravasation with local phentolamine injection",
      "Peds: same cocaine/pheochromocytoma physiology; phentolamine rarely used in children",
    ],
  },
  {
    id: "phenoxybenzamine",
    name: "Phenoxybenzamine",
    etymology:
      "phenoxy- = phenoxy ring substituent + benz- = benzene + -amine = amine — long-acting irreversible α-adrenergic antagonist",
    mnemonic:
      "PHOENIX tattoo (irreversible) on phantom of the alpha; beside put-out single and double candles",
    aliases: [
      "phenoxybenzamine",
      "phenoxybenzamine hydrochloride",
      "dibenzyline",
      "pbo",
    ],
    drugClass: "Nonselective α-adrenergic antagonist (irreversible)",
    mechanism:
      "Covalent alkylation of α₁ and α₂ receptors → irreversible noncompetitive α-blockade → vasodilation and prevention of catecholamine-mediated vasoconstriction; long duration until new receptor synthesis.",
    indications: [
      "Preoperative preparation for pheochromocytoma — α-blockade before β-blocker and surgery",
      "Chronic management of catecholamine excess from pheochromocytoma",
      "Selected hypertensive emergencies with catecholamine surge when long-acting α-blockade needed",
    ],
    adverseEffects: [
      "Orthostatic hypotension, reflex tachycardia",
      "Nasal congestion, miosis",
      "Sedation, fatigue",
      "Failure to achieve adequate α-blockade before β-blockade → hypertensive crisis",
      "Intraoperative hypotension after tumor removal (loss of catecholamine source with persistent α-blockade)",
    ],
    boardsPearls: [
      "Irreversible nonselective α-blocker — classic preop pheochromocytoma drug",
      "α-blockade BEFORE β-blocker — unopposed α vasoconstriction if β blocked first → hypertensive crisis",
      "Volume expansion with salt loading after α-blockade before surgery",
      "vs phentolamine — reversible, short-acting IV; phenoxybenzamine oral/long-acting for chronic prep",
      "vs prazosin — selective reversible α₁; phenoxybenzamine irreversible nonselective",
      "Pheochromocytoma triad: episodic headache, sweating, tachycardia/hypertension",
      "Peds: same α-before-β rule in pediatric pheochromocytoma (MEN2, NF1 associations)",
    ],
  },
  {
    id: "tamsulosin",
    name: "Tamsulosin",
    etymology:
      "tam- = synthetic naming element + -sulosin = α1A-selective blocker suffix",
    aliases: [
      "tamsulosin",
      "tamsulosin hydrochloride",
      "flomax",
      "uroselective alpha blocker",
      "alpha-1a blocker tamsulosin",
    ],
    drugClass: "α₁A-selective adrenergic antagonist",
    mechanism:
      "Selective antagonism of α₁A/D receptors in prostate and bladder neck smooth muscle → ↓ tone at the bladder outlet → improved urinary flow with less systemic vasodilation than nonselective α₁-blockers; minimal effect on vascular α₁B receptors at therapeutic doses.",
    indications: [
      "Benign prostatic hyperplasia (BPH) — lower urinary tract symptoms (LUTS)",
      "Ureteral stone expulsion (adjunct — relaxes ureteral smooth muscle in some protocols)",
    ],
    adverseEffects: [
      "Dizziness, headache (less orthostatic hypotension than terazosin/doxazosin)",
      "Abnormal ejaculation (retrograde or decreased ejaculate — α₁A-mediated)",
      "Intraoperative floppy iris syndrome (IFIS) during cataract surgery — inform ophthalmologist",
      "Nasal congestion, rhinitis",
      "Priapism (rare)",
    ],
    boardsPearls: [
      "Uroselective α₁A blocker for BPH — rapid symptom relief via bladder outlet relaxation",
      "Less first-dose orthostatic hypotension than terazosin/doxazosin (more prostate-selective)",
      "vs 5α-reductase inhibitors — tamsulosin does not shrink prostate; finasteride/dutasteride ↓ DHT and volume over months",
      "Often combined with finasteride or dutasteride for BPH (symptom relief + size reduction)",
      "IFIS risk with cataract surgery — disclose α-blocker use preoperatively",
      "Does not treat hypertension as primary indication (unlike terazosin/doxazosin)",
    ],
    distinguishFrom: [
      "Terazosin/doxazosin — nonselective α₁-blockers; more orthostatic hypotension; also used for HTN",
      "Alfuzosin — α₁-blocker for BPH with intermediate uroselectivity; still causes orthostasis",
      "Finasteride/dutasteride — shrink prostate by ↓ DHT; slower onset than α-blockers",
      "5α-reductase inhibitors — different mechanism (hormonal), not smooth muscle relaxation",
    ],
  },
  {
    id: "alfuzosin",
    name: "Alfuzosin",
    etymology:
      "alf- = quinazoline α-blocker naming element + -uzosin = α1-blocker suffix",
    aliases: ["alfuzosin", "alfuzosin hydrochloride", "uroxatral", "xatral"],
    drugClass: "α₁-adrenergic antagonist",
    mechanism:
      "Selective α₁-receptor antagonism → relaxation of prostate and bladder neck smooth muscle and peripheral vasodilation → improved urinary outflow in BPH; extended-release formulation allows once-daily dosing.",
    indications: [
      "Benign prostatic hyperplasia (BPH) — lower urinary tract symptoms",
    ],
    adverseEffects: [
      "Orthostatic hypotension and dizziness (first-dose effect — less than terazosin, more than tamsulosin)",
      "Fatigue, headache",
      "Nasal congestion",
      "Abnormal ejaculation",
      "Priapism (rare)",
    ],
    boardsPearls: [
      "α₁-blocker for BPH — same outlet-relaxation mechanism as tamsulosin/terazosin",
      "Extended-release once-daily dosing",
      "vs tamsulosin — alfuzosin less α₁A-selective; more orthostatic hypotension risk",
      "vs terazosin/doxazosin — alfuzosin primarily labeled for BPH, not HTN",
      "Combine with 5α-reductase inhibitor for large prostate + LUTS",
      "Caution with strong CYP3A4 inhibitors (↑ alfuzosin levels)",
    ],
    distinguishFrom: [
      "Tamsulosin — more uroselective (α₁A); less systemic hypotension",
      "Terazosin/doxazosin — nonselective α₁-blockers used for HTN and BPH",
      "Finasteride/dutasteride — ↓ DHT and prostate volume, not immediate smooth muscle relaxation",
      "Silodosin — another α₁A-selective BPH agent (high ejaculatory side effects)",
    ],
  },
  {
    id: "5alpha-reductase-inhibitors",
    name: "5Α-Reductase Inhibitor",
    etymology:
      "5 + alpha (α) + Latin reductase = reducing enzyme + inhibitor = blocking agent",
    aliases: [
      "5alpha-reductase inhibitors",
      "5alpha reductase inhibitors",
      "5-alpha-reductase inhibitors",
      "5α reductase inhibitors",
      "5-alpha reductase inhibitor",
      "5α-reductase inhibitor",
      "5ari",
      "5-aris",
      "five alpha reductase inhibitors",
    ],
    drugClass: "Drug class",
    mechanism:
      "Inhibit 5α-reductase isoforms that convert testosterone to dihydrotestosterone (DHT) — a more potent androgen for prostate growth and androgenetic alopecia → ↓ intraprostatic and follicular DHT → gradual reduction in prostate volume and slowed male-pattern hair loss; serum testosterone may rise slightly as less is converted.",
    indications: [
      "Benign prostatic hyperplasia (BPH) — especially large prostate; reduces volume over months",
      "Androgenetic alopecia (male-pattern hair loss)",
      "Not prostate cancer therapy — androgen deprivation suppresses testicular androgens separately",
    ],
    adverseEffects: [
      "Sexual dysfunction — ↓ libido, erectile dysfunction, ↓ ejaculate volume",
      "Gynecomastia (uncommon)",
      "Teratogenicity if pregnant woman exposed — risk to male fetal external genital development",
      "Lowers PSA ~50% — must double measured value when interpreting screening",
    ],
    boardsPearls: [
      "↓ testosterone → DHT conversion in prostate and scalp",
      "Finasteride — selective type II 5α-reductase inhibitor",
      "Dutasteride — inhibits types I and II → more complete DHT suppression, longer half-life",
      "Shrink prostate over months (vs α-blockers — rapid LUTS relief via smooth muscle relaxation)",
      "Often combined with α-blocker (tamsulosin, alfuzosin) for BPH",
      "Lowers PSA ~50% — double PSA on therapy when screening",
      "vs congenital 5α-reductase deficiency — ↓ DHT causes ambiguous external genitalia in 46,XY infants",
      "Teratogenic — avoid handling broken tablets in pregnancy",
    ],
    distinguishFrom: [
      "α₁-blockers — relax bladder outlet smooth muscle; do not reduce prostate size",
      "Androgen deprivation therapy — GnRH agonists/antiandrogens for prostate cancer; systemic androgen suppression",
      "Spironolactone — antiandrogen via AR blockade; not 5α-reductase inhibition",
      "Minoxidil — topical hair growth promoter; does not block DHT synthesis",
      "5α-reductase enzyme — endogenous protein; inhibitors are drugs targeting it (finasteride, dutasteride)",
    ],
  },
  {
    id: "finasteride",
    name: "Finasteride",
    etymology:
      "fin- = synthetic steroid naming element + -asteride = 5α-reductase inhibitor suffix",
    aliases: ["finasteride", "proscar", "propecia"],
    drugClass: "5α-reductase inhibitor (type II selective)",
    mechanism:
      "Irreversible inhibitor of 5α-reductase type II → blocks conversion of testosterone to dihydrotestosterone (DHT) in prostate and hair follicles → ↓ DHT-driven stromal/glandular prostate growth and slows androgenetic alopecia; serum testosterone may rise slightly as less is converted to DHT.",
    indications: [
      "Benign prostatic hyperplasia (BPH) — reduces prostate volume over months",
      "Androgenetic alopecia (male-pattern hair loss)",
      "Not used for prostate cancer treatment (androgen deprivation therapy is separate)",
    ],
    adverseEffects: [
      "Sexual dysfunction — decreased libido, erectile dysfunction, decreased ejaculate volume",
      "Gynecomastia (uncommon)",
      "Teratogenicity — pregnant women must not handle crushed/broken tablets (risk of abnormal external genital development in male fetus)",
      "Artificially lowers PSA (~50%) — must adjust interpretation when screening for prostate cancer",
    ],
    boardsPearls: [
      "5α-reductase type II inhibitor — ↓ testosterone → DHT conversion in prostate and scalp",
      "BPH: shrinks prostate over months (vs α-blockers — rapid symptom relief via smooth muscle relaxation)",
      "Often combined with α-blocker (e.g., finasteride + doxazosin) for BPH",
      "Lowers PSA ~50% — double measured PSA when interpreting on therapy",
      "vs dutasteride — finasteride selective for type II; dutasteride inhibits types I and II (more complete DHT suppression)",
      "vs 5α-reductase deficiency — congenital ↓ DHT causes ambiguous external genitalia in 46,XY; finasteride pharmacologically reduces DHT in treated tissues",
      "DHT drives prostate growth and androgenetic alopecia — testosterone alone is insufficient for full external virilization",
      "Teratogenic if pregnant woman exposed — avoid in women of childbearing potential",
    ],
    distinguishFrom: [
      "5α-reductase inhibitors — drug class; finasteride is type II–selective member",
      "Dutasteride — inhibits 5α-reductase types I and II; broader DHT suppression",
      "α₁-blockers (terazosin, doxazosin, tamsulosin, alfuzosin) — relax prostate/bladder neck smooth muscle; do not shrink prostate",
      "Spironolactone — antiandrogen via androgen receptor blockade; used for hirsutism, not BPH",
      "Androgen deprivation therapy (GnRH agonists, antiandrogens) — prostate cancer; suppresses testicular androgens, not local 5α-reductase alone",
      "Minoxidil — topical vasodilator for hair loss; does not block DHT synthesis",
    ],
  },
  {
    id: "dutasteride",
    name: "Dutasteride",
    etymology:
      "dut- = synthetic steroid naming element + -asteride = 5α-reductase inhibitor suffix",
    aliases: [
      "dutasteride",
      "avodart",
      "dual 5-alpha reductase inhibitor",
      "type i and ii 5-alpha reductase inhibitor",
    ],
    drugClass: "5α-reductase inhibitor (types I and II)",
    mechanism:
      "Irreversible inhibitor of 5α-reductase types I and II → more complete blockade of testosterone → DHT conversion than finasteride (type II selective) → greater ↓ intraprostatic and follicular DHT → prostate shrinkage and slowed androgenetic alopecia; long half-life (~3–5 weeks) allows once-daily dosing with sustained effect.",
    indications: [
      "Benign prostatic hyperplasia (BPH) — reduces prostate volume",
      "Androgenetic alopecia (male-pattern hair loss)",
      "Not used for prostate cancer (androgen deprivation therapy is separate)",
    ],
    adverseEffects: [
      "Sexual dysfunction — decreased libido, erectile dysfunction, decreased ejaculate volume (may be more common than finasteride due to greater DHT suppression)",
      "Gynecomastia (uncommon)",
      "Teratogenicity — pregnant women must not handle capsules (risk to male fetal genital development)",
      "Lowers PSA (~50%) — double measured PSA when interpreting screening",
    ],
    boardsPearls: [
      "Inhibits 5α-reductase types I and II — more complete DHT suppression than finasteride (type II only)",
      "Long half-life — effects persist weeks after stopping",
      "BPH: shrinks prostate over months; combine with α-blocker for symptom relief",
      "Lowers PSA ~50% — double PSA on therapy",
      "vs finasteride — dutasteride blocks both isoforms; finasteride selective for type II",
      "Same teratogenicity and sexual side-effect profile as finasteride class",
      "DHT-dependent prostate growth — testosterone alone does not fully drive BPH without 5α-reduction",
    ],
    distinguishFrom: [
      "Finasteride — type II–selective 5α-reductase inhibitor; less complete DHT suppression",
      "5α-reductase inhibitors — drug class including both finasteride and dutasteride",
      "α₁-blockers — immediate LUTS relief; do not ↓ prostate volume",
      "Androgen deprivation therapy — systemic androgen suppression for prostate cancer",
      "Minoxidil — topical hair loss agent without DHT blockade",
    ],
  },
  {
    id: "epinephrine",
    name: "Epinephrine",
    etymology:
      "Greek epi = upon + nephros = kidney + -ine = substance; adrenal medulla hormone",
    aliases: ["epinephrine", "adrenaline", "epi"],
    drugClass: "Catecholamine (nonselective adrenergic agonist)",
    mechanism:
      "Agonist at α₁ (vasoconstriction), β₁ (↑ HR, contractility), and β₂ (bronchodilation, vasodilation in skeletal muscle) receptors; low-dose β₂ predominance, high-dose α₁ predominance.",
    indications: [
      "Anaphylaxis (IM first-line)",
      "Cardiac arrest (ACLS)",
      "Severe bronchospasm / asthma exacerbation",
      "Local vasoconstriction with anesthetics",
    ],
    adverseEffects: [
      "Tachycardia, arrhythmias, hypertension",
      "Anxiety, tremor, headache",
      "Tissue necrosis if extravasation (IV peripheral)",
      "Myocardial ischemia in susceptible patients",
    ],
    boardsPearls: [
      "Anaphylaxis: IM epinephrine into anterolateral thigh — not antihistamines alone",
      "β-blockers blunt β-mediated bronchodilation — may need glucagon if refractory anaphylaxis on β-blocker",
      "Low dose: β₂ > α₁; high dose: α₁ vasoconstriction dominates",
      "Peds: weight-based IM dosing (0.01 mg/kg); same first-line role in anaphylaxis",
    ],
  },
  {
    id: "erythropoiesis-stimulating-agents",
    name: "Erythropoiesis-Stimulating Agents (ESAs)",
    etymology:
      "Greek erythros = red + poiesis = making + Latin stimulare = goad + agens = doing",
    aliases: [
      "erythropoiesis-stimulating agent",
      "erythropoiesis stimulating agent",
      "esa",
      "recombinant erythropoietin",
      "recombinant erythropoetin",
      "epoetin alfa",
      "epoetin",
      "epoetin-alfa",
      "darbepoetin alfa",
      "darbepoetin",
      "epogen",
      "procrit",
      "aranesp",
      "rhu epo",
    ],
    drugClass: "Erythropoiesis-stimulating agent (ESA) class",
    mechanism:
      "Recombinant human erythropoietin (epoetin alfa) or hyperglycosylated analog (darbepoetin alfa) binds the EPO receptor on erythroid progenitors in bone marrow → JAK2/STAT5 signaling → ↑ red blood cell production, reticulocyte release, and hematocrit.",
    indications: [
      "Anemia of chronic kidney disease (↓ endogenous EPO from renal peritubular fibroblasts)",
      "Chemotherapy-associated anemia in selected patients",
      "Limited perioperative anemia reduction settings",
    ],
    adverseEffects: [
      "Hypertension and seizures (especially with rapid hematocrit rise)",
      "Arterial and venous thrombosis when hemoglobin overcorrected",
      "Pure red cell aplasia from anti-EPO antibodies (rare)",
      "Headache and flu-like infusion reactions",
      "Potential tumor promotion if hemoglobin targets exceeded in cancer (black box warning)",
    ],
    boardsPearls: [
      "ESAs replace endogenous EPO lost in CKD — produced by renal peritubular interstitial fibroblasts",
      "Target moderate hemoglobin — avoid overshooting; ↑ thrombosis and mortality with aggressive targets",
      "Iron deficiency blunts ESA response — replete ferritin and transferrin saturation first",
      "EPO receptor → JAK2/STAT5 — same JAK2 axis mutated in polycythemia vera (V617F)",
      "Darbepoetin alfa — longer half-life than epoetin alfa (more glycosylation)",
      "vs blood transfusion — ESA avoids alloimmunization but slower and carries HTN/thrombosis risk",
    ],
  },
  {
    id: "xanthine-oxidase-inhibitor",
    name: "Xanthine Oxidase Inhibitor",
    etymology:
      "Greek xanthos = yellow + -ine = purine base + Latin oxidare = make acid + inhibitor = one that restrains — drug class blocking the enzyme that converts hypoxanthine/xanthine to uric acid",
    aliases: [
      "xanthine oxidase inhibitor",
      "xanthine oxidase inhibiting drug",
      "xoi",
      "urate-lowering xanthine oxidase inhibitor",
      "allopurinol",
      "febuxostat",
      "zyloprim",
      "uloric",
    ],
    drugClass: "Xanthine oxidase inhibitor class",
    mechanism:
      "Inhibits xanthine oxidase → blocks conversion of hypoxanthine → xanthine → uric acid in purine catabolism → ↓ serum urate and ↓ uric acid production; allopurinol is a purine analog; febuxostat is a non-purine selective inhibitor.",
    indications: [
      "Chronic gout — urate-lowering therapy to prevent flares and tophi",
      "Tumor lysis syndrome prophylaxis (allopurinol) — prevent uric acid nephropathy during chemotherapy",
      "Recurrent calcium oxalate stones with hyperuricosuria (allopurinol)",
      "Febuxostat — alternative when allopurinol not tolerated (with cardiovascular risk counseling)",
    ],
    adverseEffects: [
      "Acute gout flare on initiation — mobilization of tissue urate stores (start colchicine/NSAID prophylaxis)",
      "Allopurinol hypersensitivity syndrome (DRESS, SJS/TEN) — especially with HLA-B*5801 (Asian, African ancestry)",
      "Hepatotoxicity, cytopenias (rare)",
      "Fatal myelosuppression with concurrent azathioprine or 6-mercaptopurine — xanthine oxidase normally metabolizes 6-MP",
      "Febuxostat — ↑ cardiovascular mortality signal in some trials (FDA warning)",
    ],
    boardsPearls: [
      "XO inhibitors ↓ uric acid production — do NOT treat acute gout flare alone; may precipitate flare when started",
      "Always add flare prophylaxis (colchicine, NSAID, or steroid) when initiating urate-lowering therapy",
      "NEVER combine with azathioprine or 6-MP — blocks 6-MP breakdown → fatal bone marrow suppression",
      "Allopurinol — purine analog XO inhibitor; HLA-B*5801 screens hypersensitivity risk",
      "Febuxostat — non-purine XO inhibitor alternative",
      "Tumor lysis → ↑ uric acid → urate crystal AKI; allopurinol prophylaxis or rasburicase if established",
      "vs colchicine/NSAIDs — those treat acute flare; XO inhibitors lower uric acid chronically",
    ],
  },
  {
    id: "allopurinol",
    name: "Allopurinol",
    etymology:
      "allo- = other + purine = uric-acid precursor + -ol = alcohol-like suffix",
    mnemonic: "PURE NUN",
    aliases: ["allopurinol", "zyloprim"],
    drugClass: "Xanthine oxidase inhibitor",
    mechanism:
      "Inhibits xanthine oxidase → ↓ uric acid production from purine metabolism → ↓ serum urate.",
    indications: [
      "Chronic gout (urate-lowering therapy)",
      "Tumor lysis syndrome prophylaxis",
      "Recurrent calcium oxalate stones with hyperuricosuria",
    ],
    adverseEffects: [
      "Hypersensitivity syndrome (DRESS, SJS/TEN — especially with HLA-B*5801)",
      "Acute gout flare when initiating (start colchicine/NSAID prophylaxis)",
      "Hepatotoxicity, cytopenias (rare)",
      "↑ azathioprine/6-MP toxicity (shared xanthine oxidase pathway)",
    ],
    boardsPearls: [
      "Urate-lowering therapy — does not treat acute flare; may precipitate flare on initiation",
      "Always start flare prophylaxis (colchicine, NSAID, or steroid) when initiating",
      "Contraindicated with concurrent azathioprine or 6-mercaptopurine — fatal myelosuppression",
      "See xanthine oxidase inhibitor class for mechanism and febuxostat alternative",
      "HLA-B*5801 — allopurinol hypersensitivity risk screening in at-risk populations",
      "Peds: tumor lysis prophylaxis in chemotherapy; same azathioprine interaction",
    ],
  },
  {
    id: "uricosuric",
    name: "Uricosuric",
    etymology:
      "Latin uricum = uric acid + Greek ouron = urine + -ic = pertaining to — drug class that increases renal uric acid excretion to lower serum urate",
    aliases: [
      "uricosuric",
      "uricosuric agent",
      "uricosuric drug",
      "urate-lowering uricosuric",
      "probenecid",
      "benemid",
      "lesinurad",
      "uricosuric therapy",
    ],
    drugClass: "Uricosuric agent class",
    mechanism:
      "Inhibits proximal tubule organic anion transporters (URAT1, OAT) → blocks uric acid reabsorption and promotes uricosuria → ↓ serum urate; probenecid also blocks renal secretion of weak organic acids (penicillin, cephalosporins) → ↑ antibiotic levels.",
    indications: [
      "Chronic gout with underexcretion phenotype (urate-lowering when xanthine oxidase inhibitor not preferred)",
      "Probenecid — adjunct to prolong penicillin/cephalosporin levels (historical)",
      "Lesinurad — combined with xanthine oxidase inhibitor for refractory gout (boards awareness)",
    ],
    adverseEffects: [
      "Uric acid kidney stones — uricosuria increases stone risk; contraindicated if history of nephrolithiasis",
      "Gout flare during initiation — mobilization of urate (use colchicine/NSAID prophylaxis)",
      "GI upset, rash",
      "Probenecid — ↑ penicillin toxicity if dosing not adjusted",
      "Contraindicated in chronic kidney disease (CrCl <50 mL/min for probenecid) — ineffective and risky",
    ],
    boardsPearls: [
      "Uricosurics ↑ renal uric acid excretion — opposite mechanism to xanthine oxidase inhibitors (↓ production)",
      "Probenecid blocks URAT1/OAT in proximal tubule → uricosuria",
      "Contraindicated in uric acid nephrolithiasis — worsens stone risk",
      "Probenecid + penicillin — blocks tubular secretion → ↑ penicillin levels (classic interaction)",
      "Underexcretors (24-h urine uric acid <800 mg) may benefit; overproducers need XO inhibitor",
      "vs allopurinol — XO inhibitor ↓ synthesis; uricosuric ↑ excretion",
      "Hydration and alkalinize urine if using uricosurics to reduce stone risk",
    ],
  },
  {
    id: "n-acetylcysteine",
    name: "N-Acetylcysteine",
    etymology:
      "N-acetyl = acetyl group on nitrogen + cysteine = sulfur amino acid",
    aliases: ["n-acetylcysteine", "nac", "acetylcysteine", "mucomyst"],
    drugClass: "Glutathione precursor / mucolytic",
    mechanism:
      "Replenishes hepatic glutathione stores → detoxifies NAPQI (toxic acetaminophen metabolite); also mucolytic via free sulfhydryl groups breaking disulfide bonds in mucus.",
    indications: [
      "Acetaminophen overdose (antidote)",
      "Mucolytic (inhaled/oral for thick secretions)",
    ],
    adverseEffects: [
      "Nausea, vomiting (oral loading dose)",
      "Anaphylactoid reaction (IV formulation — histamine release)",
      "Bronchospasm (inhaled)",
    ],
    boardsPearls: [
      "Acetaminophen overdose antidote — most effective within 8–10 h of ingestion",
      "Rumack-Matthew nomogram guides treatment; give NAC if above treatment line",
      "Replenishes glutathione to conjugate NAPQI before hepatocyte necrosis",
      "Peds: weight-based NAC protocol; same nomogram principles",
    ],
  },
  {
    id: "anticonvulsant",
    name: "Anticonvulsant",
    etymology:
      "Latin anti- = against + convulsio = violent pulling (agents that suppress abnormal neuronal firing and seizures)",
    aliases: [
      "anticonvulsant",
      "anticonvulsant drug",
      "anticonvulsant agent",
      "antiepileptic",
      "antiepileptic drug",
      "aed",
      "anti-seizure medication",
      "anti seizure drug",
    ],
    drugClass: "Antiepileptic drug class",
    mechanism:
      "Suppress seizures by diverse mechanisms — blockade of voltage-gated Na⁺ channels (phenytoin, carbamazepine, lamotrigine), enhancement of GABAergic inhibition (benzodiazepines, phenobarbital, valproate), blockade of T-type Ca²⁺ channels (ethosuximide for absence seizures), or multiple combined actions (valproate, topiramate).",
    indications: [
      "Epilepsy — focal, generalized tonic-clonic, and absence seizures (agent-specific)",
      "Status epilepticus (benzodiazepines, fosphenytoin/phenytoin, phenobarbital)",
      "Bipolar disorder mood stabilization (valproate, carbamazepine, lamotrigine)",
      "Neuropathic pain and migraine prophylaxis (selected agents — carbamazepine, topiramate, valproate)",
      "Eclampsia seizure prophylaxis (magnesium sulfate — not a classic AED but anticonvulsant mechanism)",
    ],
    adverseEffects: [
      "Sedation, ataxia, cognitive slowing (many agents)",
      "Teratogenicity — valproate (neural tube defects), phenytoin (fetal hydantoin syndrome), carbamazepine",
      "Stevens-Johnson syndrome / TEN — lamotrigine, carbamazepine, phenytoin",
      "Hepatotoxicity — valproate; idiosyncratic with many AEDs",
      "Drug interactions via CYP450 induction/inhibition (phenytoin, carbamazepine, valproate)",
      "SIADH/hyponatremia (carbamazepine, oxcarbazepine)",
    ],
    boardsPearls: [
      "Anticonvulsant = antiepileptic drug (AED) — same class, dual naming",
      "Absence seizures — ethosuximide (T-type Ca²⁺ block); 3-Hz spike-and-wave on EEG",
      "Focal/tonic-clonic — phenytoin, carbamazepine, valproate, lamotrigine",
      "Phenytoin — zero-order kinetics; gingival hyperplasia; potent CYP450 inducer",
      "Valproate — broad spectrum; neural tube defects; inhibits metabolism of other drugs",
      "Carbamazepine — SIADH; HLA-B*1502 screening for SJS in at-risk Asian patients",
      "Status epilepticus — lorazepam/midazolam first, then fosphenytoin or phenobarbital",
      "Eclampsia — magnesium sulfate is anticonvulsant of choice, not diazepam first-line",
      "Benzodiazepines — acute termination of seizures via GABA-A potentiation",
    ],
    distinguishFrom: [
      "Benzodiazepines — GABA-A modulators used acutely for seizures; broader sedative-hypnotic class",
      "Magnesium sulfate — ion channel effects in eclampsia; electrolyte/anticonvulsant, not classic AED",
      "Local anesthetics — block Na⁺ channels peripherally; lidocaine has antiarrhythmic use, not epilepsy first-line",
      "Muscle relaxants — baclofen on GABA-B; treat spasticity, not primary seizure disorders",
      "Antipsychotics — lower seizure threshold at high doses; not anticonvulsants",
    ],
  },
  {
    id: "phenytoin",
    name: "Phenytoin",
    etymology: "phenyl = benzene ring + hydantoin = ureide anticonvulsant ring",
    mnemonic: "FRIENDLY TOWING company on 2nd floor, guy hanging on crane",
    aliases: ["phenytoin", "dilantin"],
    drugClass: "Antiepileptic (hydantoin)",
    mechanism:
      "Blocks voltage-gated Na⁺ channels by preferentially binding inactivated channels → ↓ neuronal firing and spread of seizure activity.",
    indications: [
      "Focal (partial) seizures",
      "Generalized tonic-clonic seizures",
      "Status epilepticus (IV fosphenytoin/phenytoin)",
      "Trigeminal neuralgia",
    ],
    adverseEffects: [
      "Gingival hyperplasia, hirsutism, coarsened facies",
      "Ataxia, nystagmus, cognitive slowing",
      "Megaloblastic anemia (↓ folate)",
      "SJS/TEN, drug-induced lupus",
      "Teratogenic (fetal hydantoin syndrome)",
    ],
    boardsPearls: [
      "Zero-order (saturable) kinetics — small dose ↑ can cause large level jump and toxicity",
      "Potent CYP450 inducer → many drug interactions (OCPs, warfarin, other AEDs)",
      "Monitor free phenytoin in hypoalbuminemia or uremia",
      "Peds: same zero-order kinetics; fetal hydantoin syndrome if exposed in utero",
    ],
  },
  {
    id: "carbamazepine",
    name: "Carbamazepine",
    etymology:
      "carb- = carbon ring naming element + azepine = seven-member nitrogen ring",
    aliases: ["carbamazepine", "tegretol"],
    drugClass: "Antiepileptic / mood stabilizer",
    mechanism:
      "Blocks voltage-gated Na⁺ channels → ↓ high-frequency neuronal firing; also potentiates GABAergic transmission.",
    indications: [
      "Focal seizures",
      "Trigeminal neuralgia",
      "Bipolar disorder (mood stabilization)",
    ],
    adverseEffects: [
      "Diplopia, ataxia, sedation",
      "Agranulocytosis, aplastic anemia (rare)",
      "SIADH → hyponatremia",
      "SJS/TEN (especially with HLA-B*1502 in Asian populations)",
      "Teratogenic (neural tube defects with valproate-like risk lower but still teratogenic)",
    ],
    boardsPearls: [
      "Induces its own metabolism and other CYP enzymes — autoinduction and drug interactions",
      "SIADH/hyponatremia is classic adverse effect — check sodium",
      "Screen HLA-B*1502 in at-risk Asian patients before starting (SJS risk)",
      "Peds: used for focal seizures and trigeminal neuralgia; same HLA screening in at-risk populations",
    ],
  },
  {
    id: "ethosuximide",
    name: "Ethosuximide",
    etymology:
      "etho- = ethyl-containing naming element + succinimide = cyclic imide anticonvulsant",
    aliases: ["ethosuximide", "zarontin"],
    drugClass: "Antiepileptic (succinimide)",
    mechanism:
      "Blocks T-type Ca²⁺ channels in thalamic neurons → ↓ rhythmic burst firing underlying absence seizures.",
    indications: ["Absence seizures (childhood absence epilepsy)"],
    adverseEffects: [
      "GI upset, nausea",
      "Drowsiness, headache",
      "Stevens-Johnson syndrome (rare)",
      "Blood dyscrasias (rare)",
    ],
    boardsPearls: [
      "First-line for absence seizures — targets T-type Ca²⁺ channels in thalamus",
      "Does not treat focal or tonic-clonic seizures — may worsen generalized tonic-clonic if used alone",
      "Classic 3-Hz spike-and-wave on EEG during absence seizure",
      "Peds: drug of choice for childhood absence epilepsy",
    ],
  },
  {
    id: "valproic-acid",
    name: "Valproic Acid",
    etymology:
      "valeric/propyl chain = branched fatty-acid root + acid = proton donor",
    aliases: [
      "valproic acid",
      "valproate",
      "sodium valproate",
      "depakote",
      "depakene",
    ],
    drugClass: "Antiepileptic / mood stabilizer",
    mechanism:
      "Multiple mechanisms: ↑ GABA concentration, blocks Na⁺ channels, blocks T-type Ca²⁺ channels → broad-spectrum anticonvulsant.",
    indications: [
      "Generalized seizures (tonic-clonic, absence, myoclonic)",
      "Bipolar disorder (mood stabilization)",
      "Migraine prophylaxis",
    ],
    adverseEffects: [
      "Hepatotoxicity (especially children <2 on polytherapy)",
      "Teratogenic — neural tube defects, cognitive impairment (highest risk among AEDs)",
      "Pancreatitis",
      "Weight gain, hair loss, tremor",
      "Thrombocytopenia, hyperammonemia",
    ],
    boardsPearls: [
      "Broad-spectrum AED — treats most seizure types including absence and myoclonic",
      "Most teratogenic AED — avoid in women of childbearing potential if possible",
      "Inhibits CYP and glucuronidation → many drug interactions",
      "Monitor LFTs, platelets, and ammonia if encephalopathy",
      "Peds: ↑ hepatotoxicity risk in young children; still used for generalized epilepsy",
    ],
  },
  {
    id: "lamotrigine",
    name: "Lamotrigine",
    etymology:
      "lamo- = triazine anticonvulsant naming element + -trigine = antiepileptic suffix",
    aliases: ["lamotrigine", "lamictal", "ltg"],
    drugClass: "Antiepileptic / mood stabilizer",
    mechanism:
      "Blocks voltage-gated Na⁺ channels and inhibits glutamate release → stabilizes neuronal membranes; mood-stabilizing effect in bipolar disorder thought to involve glutamatergic modulation.",
    indications: [
      "Bipolar disorder — maintenance and acute depression (especially bipolar II)",
      "Focal and generalized epilepsy (with valproate caution for drug interaction)",
      "Lennox-Gastaut syndrome (adjunct)",
    ],
    adverseEffects: [
      "Stevens-Johnson syndrome / toxic epidermal necrolysis — especially with rapid titration or valproate co-administration",
      "Benign rash (common early — must distinguish from SJS)",
      "Headache, dizziness, ataxia",
      "No significant weight gain (advantage vs valproate/lithium/olanzapine)",
      "Aseptic meningitis (rare)",
    ],
    boardsPearls: [
      "Lamotrigine — mood stabilizer especially for bipolar depression maintenance; start low, go slow",
      "SJS/TEN risk ↑ with valproate (inhibits glucuronidation) and rapid dose escalation — halve lamotrigine dose if combined with valproate",
      "Unlike lithium/valproate, lamotrigine does not reliably treat acute mania",
      "Blocks Na⁺ channels like carbamazepine/phenytoin but distinct rash risk profile",
      "vs valproate — lamotrigine better for bipolar depression, less teratogenic; valproate treats mania and broad seizures",
      "vs lithium — lamotrigine no polyuria/thyroid issues; lithium better for acute mania and maintenance with strong evidence",
    ],
  },
  {
    id: "mao-inhibitors",
    name: "Mao Inhibitor",
    etymology:
      "monoamine = single-amine neurotransmitter + oxidase = oxygen-adding enzyme + inhibitor = blocker",
    aliases: [
      "mao inhibitor",
      "mao-i",
      "mao-i's",
      "maoi",
      "monoamine oxidase inhibitor",
      "mao-b inhibitor",
    ],
    drugClass: "Drug class",
    mechanism:
      "Inhibit mitochondrial monoamine oxidase (MAO-A and/or MAO-B) → ↓ oxidative deamination of dopamine, norepinephrine, and serotonin → ↑ cytosolic and synaptic monoamine availability.",
    indications: [
      "Atypical depression (nonselective MAO inhibitors: phenelzine, tranylcypromine)",
      "Parkinson disease adjunct (MAO-B selective: selegiline, rasagiline)",
      "Treatment-resistant depression (selected cases)",
    ],
    adverseEffects: [
      "Hypertensive crisis with tyramine-rich foods (nonselective MAO inhibitors)",
      "Serotonin syndrome — especially with SSRIs, SNRIs, meperidine, or linezolid",
      "Orthostatic hypotension, insomnia, weight gain",
      "Hepatotoxicity (phenelzine)",
    ],
    boardsPearls: [
      "Nonselective: phenelzine, tranylcypromine — avoid tyramine (aged cheese, wine, cured meats) → hypertensive crisis",
      "MAO-B selective: selegiline, rasagiline — Parkinson adjunct; less dietary tyramine risk at low doses",
      "Never combine with SSRIs/SNRIs/triptans/meperidine — serotonin syndrome",
      "MAO-A degrades NE/5-HT; MAO-B degrades dopamine — isoform selectivity matters",
      "Linezolid has MAO inhibitor activity — same serotonin syndrome precautions",
      "Washout period required when switching to/from serotonergic drugs",
    ],
    distinguishFrom: [
      "COMT inhibitors (entacapone) — peripheral catechol-O-methyltransferase, not MAO",
      "SSRIs — serotonin reuptake blockade; dangerous combination with MAO inhibitors",
      "Reserpine — depletes monoamines from vesicles, does not inhibit MAO",
      "Carbidopa — peripheral DOPA decarboxylase inhibitor, unrelated to monoamine degradation",
    ],
  },
  {
    id: "phenelzine",
    name: "Phenelzine",
    etymology:
      "phen- = phenyl ring + -elzine = hydrazine MAOI antidepressant suffix",
    mnemonic: "FUNNEL on a wine bottle in a wine cellar.",
    aliases: ["phenelzine", "phenelzine sulfate", "nardil", "maoi phenelzine"],
    drugClass: "Nonselective MAO inhibitor (MAO-A and MAO-B)",
    mechanism:
      "Irreversibly inhibits monoamine oxidase → ↓ degradation of norepinephrine, serotonin, and dopamine → ↑ synaptic and stored monoamines; hydrazine-class MAOI with dietary tyramine interaction.",
    indications: [
      "Atypical depression",
      "Treatment-resistant depression (selected cases)",
      "Social anxiety disorder (historical use)",
    ],
    adverseEffects: [
      "Hypertensive crisis with tyramine-rich foods (aged cheese, wine, cured meats, fava beans)",
      "Orthostatic hypotension, weight gain, insomnia",
      "Hepatotoxicity — monitor LFTs",
      "Serotonin syndrome with SSRIs, SNRIs, meperidine, linezolid, dextromethorphan",
    ],
    boardsPearls: [
      "Nonselective irreversible MAOI — classic tyramine hypertensive crisis vignette",
      "Avoid tyramine-rich foods and sympathomimetic decongestants",
      "Never combine with SSRIs/SNRIs — fatal serotonin syndrome risk; long washout required",
      "vs selegiline — phenelzine nonselective; dietary restrictions at therapeutic antidepressant doses",
      "Hepatotoxicity boards pearl — phenelzine can cause liver injury",
      "Effective for atypical depression with hypersomnia, hyperphagia, rejection sensitivity",
      "Peds: not used in children",
    ],
  },
  {
    id: "bromocriptine",
    name: "Bromocriptine",
    etymology:
      "bromo- = bromine-containing ergot alkaloid naming element + -criptine = dopamine agonist suffix — semisynthetic ergot-derived dopamine D₂ receptor agonist",
    mnemonic:
      "burglar with BROOMstick trying to climb up the DOUBLE ROPE (D2) to agonize the giant at the top of the beanstalk",
    aliases: ["bromocriptine", "bromocriptine mesylate", "parlodel"],
    drugClass: "Dopamine D₂ receptor agonist (ergot derivative)",
    mechanism:
      "Stimulates dopamine D₂ receptors on lactotrophs → ↓ prolactin synthesis and secretion and inhibits adenoma growth; mild GH suppression in some somatotroph adenomas; also activates striatal D₂ receptors (Parkinson disease).",
    indications: [
      "Prolactinoma — medical therapy (cabergoline often preferred for tolerability)",
      "Hyperprolactinemia — amenorrhea, galactorrhea, infertility",
      "Acromegaly/gigantism — adjunct when surgery insufficient (mild GH suppression in select cases)",
      "Parkinson disease — adjunct or early monotherapy (largely replaced by non-ergot agonists)",
      "Neuroleptic malignant syndrome (NMS) — with dantrolene and supportive care",
      "Suppress lactation (selected settings)",
    ],
    adverseEffects: [
      "Nausea, vomiting, orthostatic hypotension, dizziness",
      "Nasal congestion, headache, fatigue",
      "Psychiatric effects — confusion, hallucinations (more than cabergoline)",
      "Valvular heart disease and pulmonary/retroperitoneal fibrosis (ergot class effect with high cumulative doses)",
      "Impulse control disorders (dopamine agonist class effect)",
    ],
    boardsPearls: [
      "Bromocriptine = ergot D₂ agonist → ↓ prolactin in prolactinoma",
      "First dopamine agonist for prolactinoma; cabergoline now often preferred (better tolerated, longer half-life)",
      "NMS treatment — stop antipsychotic + dantrolene + bromocriptine + supportive care",
      "Mild GH suppression possible in acromegaly — octreotide/pegvisomant more effective",
      "vs cabergoline — both D₂ agonists; cabergoline twice weekly, generally fewer side effects",
      "vs dopamine antagonists (antipsychotics) — those ↑ prolactin; bromocriptine ↓ prolactin",
      "Ergot derivative — valvulopathy/fibrosis risk with chronic high-dose use",
    ],
  },
  {
    id: "cabergoline",
    name: "Cabergoline",
    etymology:
      "cab- = ergot-derived dopamine agonist naming element + -ergoline = ergot alkaloid suffix — long-acting D₂ receptor agonist",
    mnemonic:
      "BURGLAR with broomstick trying to climb up the DOUBLE ROPE (D2) to agonize the giant at the top of the beanstalk",
    aliases: ["cabergoline", "dostinex", "cabergoline tablet"],
    drugClass: "Dopamine D₂ receptor agonist (ergot derivative)",
    mechanism:
      "Selective dopamine D₂ receptor agonism on lactotrophs → ↓ prolactin synthesis and secretion, inhibits cell proliferation → shrinks prolactinomas; also stimulates striatal D₂ receptors (Parkinson disease).",
    indications: [
      "Prolactinoma — first-line medical therapy (with bromocriptine)",
      "Hyperprolactinemia — amenorrhea, galactorrhea, infertility",
      "Adjunct in Parkinson disease (less common than levodopa/non-ergot agonists)",
      "Suppress lactation (selected settings)",
    ],
    adverseEffects: [
      "Nausea, orthostatic hypotension, dizziness",
      "Nasal congestion, headache",
      "Valvular heart disease (ergot class effect — fibrotic valve changes with high cumulative doses)",
      "Impulse control disorders (class effect of dopamine agonists)",
      "Psychiatric effects — confusion, hallucinations (less than bromocriptine)",
    ],
    boardsPearls: [
      "D₂ agonist — ↓ prolactin; first-line for prolactinoma (often preferred over bromocriptine for tolerability)",
      "Shrinks macroadenoma and restores gonadal function — monitor prolactin and visual fields",
      "Long half-life — twice-weekly dosing vs daily bromocriptine",
      "vs bromocriptine — both D₂ agonists for prolactinoma; cabergoline generally better tolerated",
      "Ergot dopamine agonist — valvulopathy risk with chronic high-dose use",
      "vs dopamine antagonists (antipsychotics) — those ↑ prolactin; cabergoline ↓ prolactin",
      "Peds: prolactinoma rare in children; same D₂ mechanism if used",
    ],
  },
  {
    id: "carboplatin",
    name: "Carboplatin",
    etymology:
      "carbo- = carbon + platinum — second-generation platinum coordination complex with cyclobutanedicarboxylate leaving group; less nephrotoxic analog of cisplatin",
    aliases: [
      "carboplatin",
      "carboplatin injection",
      "paraplatin",
      "cbcda",
      "carboplatinum",
    ],
    drugClass: "Platinum alkylating agent (anticancer)",
    mechanism:
      "Platinum atom cross-links DNA (intra- and interstrand) → disrupts replication and transcription → apoptosis; same fundamental DNA-adduct mechanism as cisplatin but more stable leaving group → different toxicity profile.",
    indications: [
      "Ovarian cancer (often with paclitaxel)",
      "Lung cancer (small cell and non–small cell)",
      "Head and neck, bladder, and other solid tumors",
      "Conditioning/high-dose protocols in selected malignancies",
    ],
    adverseEffects: [
      "Myelosuppression (thrombocytopenia predominant — dose-limiting)",
      "Nausea/vomiting (moderately emetogenic — less than cisplatin)",
      "Nephrotoxicity (less severe than cisplatin but still monitor renal function)",
      "Ototoxicity (less than cisplatin)",
      "Peripheral neuropathy (less than cisplatin or paclitaxel combination context)",
      "Hypersensitivity reactions with repeated exposure",
    ],
    boardsPearls: [
      "Carboplatin = cisplatin analog; DNA cross-linking platinum agent",
      "Less nephrotoxic and less emetogenic than cisplatin; more myelosuppressive (especially platelets)",
      "Often paired with paclitaxel for ovarian cancer",
      "Dosed by AUC (area under curve) and GFR — Calvert formula",
      "Moderately emetogenic — 5-HT₃ antagonist + dexamethasone; less NK₁ need than cisplatin",
      "vs cisplatin — carboplatin spares kidneys more; cisplatin more emetogenic and nephrotoxic",
      "vs oxaliplatin — third platinum; cold-induced neuropathy; colorectal cancer",
      "vs alkylating agents (cyclophosphamide) — different cross-link chemistry; platinum binds DNA directly",
    ],
  },
  {
    id: "levodopa",
    name: "Levodopa",
    etymology: "levo- = left-handed isomer + DOPA = dihydroxyphenylalanine",
    aliases: ["levodopa", "l-dopa", "l dopa", "carbidopa-levodopa", "sinemet"],
    drugClass: "Dopamine precursor (antiparkinsonian)",
    mechanism:
      "Levodopa crosses blood-brain barrier → converted to dopamine in CNS → restores striatal dopamine; carbidopa (peripheral DOPA decarboxylase inhibitor) prevents peripheral conversion and ↑ CNS bioavailability.",
    indications: ["Parkinson disease (symptomatic treatment)", "Parkinsonism"],
    adverseEffects: [
      "Motor fluctuations and dyskinesias (long-term)",
      "Nausea, vomiting, orthostatic hypotension",
      "Hallucinations and psychosis",
      "On-off phenomenon",
    ],
    boardsPearls: [
      "Gold standard for Parkinson motor symptoms — dopamine cannot cross BBB directly",
      "Carbidopa prevents peripheral decarboxylation (↓ nausea, ↑ CNS levodopa)",
      "Vitamin B6 reverses carbidopa effect — avoid supplementation",
      "Peds: rarely used; juvenile parkinsonism is uncommon — dopamine deficiency mechanism same",
    ],
  },
  {
    id: "benztropine",
    name: "Benztropine",
    etymology:
      "benz- = benzyl + trop- = tropine (tropane alkaloid scaffold) + -ine = chemical suffix — synthetic antimuscarinic derived from tropine used for Parkinson disease and drug-induced dystonia",
    aliases: [
      "benztropine",
      "benztropine mesylate",
      "benztropine methanesulfonate",
      "cogentin",
      "benz tropine",
    ],
    drugClass: "Antimuscarinic antiparkinsonian / anticholinergic",
    mechanism:
      "Central muscarinic acetylcholine receptor antagonist → restores relative dopamine/acetylcholine balance in striatum after dopamine loss (Parkinson disease) or dopamine blockade (antipsychotic EPS) → ↓ cholinergic overactivity → improves tremor/rigidity and relieves acute dystonia.",
    indications: [
      "Parkinson disease — adjunct to levodopa (especially tremor-predominant; less first-line than levodopa/DA agonists)",
      "Drug-induced extrapyramidal symptoms — acute dystonic reactions from antipsychotics, metoclopramide, prochlorperazine",
      "Parkinsonism",
    ],
    adverseEffects: [
      "Anticholinergic effects — dry mouth, constipation, urinary retention, blurred vision, tachycardia",
      "Confusion, hallucinations, delirium (especially elderly)",
      "Acute angle-closure glaucoma risk",
      "Hyperthermia in overdose (anticholinergic toxidrome)",
    ],
    boardsPearls: [
      "Benztropine = antimuscarinic for Parkinson tremor and acute dystonic reactions",
      "Acute dystonia hours after starting high-potency antipsychotic → IM/IV benztropine or diphenhydramine",
      "Restores D/ACh balance in striatum — dopamine ↓ → relative ACh ↑ → anticholinergic helps",
      "vs diphenhydramine — both treat dystonia; benztropine more specific antiparkinsonian agent",
      "vs trihexyphenidyl — similar antimuscarinic antiparkinsonian; both anticholinergic class",
      "Avoid in elderly, BPH, glaucoma — anticholinergic burden (Beers criteria)",
      "Does not treat akathisia well — propranolol or switch antipsychotic preferred",
    ],
    distinguishFrom: [
      "Trihexyphenidyl — similar antimuscarinic antiparkinsonian (Artane)",
      "Diphenhydramine — H1 blocker with antimuscarinic activity; also treats acute dystonia",
      "Levodopa — dopamine precursor; more effective for Parkinson bradykinesia/rigidity",
      "Amantadine — NMDA antagonist; also used for EPS and dyskinesia",
      "Propranolol — β-blocker for akathisia, not dystonia",
    ],
    pediatrics:
      "Acute dystonic reactions in children given antiemetics or antipsychotics — benztropine or diphenhydramine provides rapid relief. Anticholinergics less favored for chronic pediatric Parkinson (rare).",
  },
  {
    id: "trihexyphenidyl",
    name: "Trihexyphenidyl",
    etymology:
      "tri- = three + hex- = six (carbon chain) + phen- = benzene ring + -idyl = chemical suffix — synthetic tertiary amine antimuscarinic (Artane) for Parkinson disease and drug-induced parkinsonism",
    aliases: [
      "trihexyphenidyl",
      "trihexyphenidyl hydrochloride",
      "trihexyphenidyl hcl",
      "artane",
      "benzhexol",
    ],
    drugClass: "Antimuscarinic antiparkinsonian / anticholinergic",
    mechanism:
      "Competitive muscarinic acetylcholine receptor antagonist in CNS → reduces striatal cholinergic activity relative to depleted dopamine in Parkinson disease → improves tremor and rigidity; also used for antipsychotic-induced parkinsonism.",
    indications: [
      "Parkinson disease — adjunct therapy (especially tremor; largely superseded by levodopa and dopamine agonists)",
      "Drug-induced parkinsonism from dopamine antagonists (antipsychotics)",
      "Extrapyramidal symptoms (less first-line for acute dystonia than benztropine/diphenhydramine)",
    ],
    adverseEffects: [
      "Anticholinergic effects — dry mouth, blurred vision, urinary retention, constipation",
      "Confusion, memory impairment, hallucinations (elderly)",
      "Tachycardia",
      "Narrow-angle glaucoma exacerbation",
    ],
    boardsPearls: [
      "Trihexyphenidyl (Artane) = antimuscarinic antiparkinsonian — same class as benztropine",
      "Used when relative cholinergic excess worsens Parkinson tremor/rigidity",
      "vs benztropine — both antimuscarinics; benztropine more classic for acute dystonia on boards",
      "vs levodopa — levodopa replaces dopamine; anticholinergics block ACh",
      "Avoid in elderly — cognitive impairment and falls",
      "Antipsychotic-induced parkinsonism — may reduce rigidity/bradykinesia; does not fix tardive dyskinesia",
    ],
    distinguishFrom: [
      "Benztropine — similar antimuscarinic; preferred for acute dystonic reactions",
      "Levodopa — dopamine precursor; mainstay for Parkinson motor symptoms",
      "Amantadine — NMDA antagonist for Parkinson and dyskinesia",
      "Diphenhydramine — antihistamine with antimuscarinic activity for dystonia",
      "Anticholinergic drug class — umbrella including trihexyphenidyl, benztropine, atropine",
    ],
    pediatrics:
      "Rarely used in children except for drug-induced EPS under specialist guidance; anticholinergic cognitive effects limit use in pediatric Parkinson syndromes.",
  },
  {
    id: "donepezil",
    name: "Donepezil",
    etymology:
      "done- (proprietary stem) + -pezil (acetylcholinesterase inhibitor suffix shared with rivastigmine, galantamine) — piperidine-derived reversible acetylcholinesterase inhibitor for Alzheimer disease",
    mnemonic: "guy is DONE with a brain PUZZLE at the alzheimer's gala",
    aliases: [
      "donepezil",
      "donepezil hydrochloride",
      "aricept",
      "aricept odt",
      "donepezil hcl",
    ],
    drugClass:
      "Reversible acetylcholinesterase inhibitor (anti-Alzheimer agent)",
    mechanism:
      "Selectively and reversibly inhibits acetylcholinesterase in the CNS → ↓ synaptic ACh hydrolysis → ↑ acetylcholine at cortical muscarinic (especially M1) and nicotinic synapses — compensates for cholinergic neuron loss in Alzheimer disease.",
    indications: [
      "Mild, moderate, and severe Alzheimer disease",
      "Dementia with Lewy bodies (cholinergic deficit; off-label/boards association)",
      "Often continued or combined with memantine in moderate–severe Alzheimer disease",
    ],
    adverseEffects: [
      "Nausea, vomiting, diarrhea, anorexia",
      "Insomnia, vivid dreams",
      "Muscle cramps, bradycardia (less than organophosphate toxicity at therapeutic doses)",
      "Syncope and urinary incontinence (cholinergic excess at higher doses)",
      "Minimal peripheral SLUDGE at standard oral doses compared to organophosphates",
    ],
    boardsPearls: [
      "Donepezil — AChE inhibitor for Alzheimer disease; ↑ cortical ACh",
      "Cholinergic hypothesis — loss of basal forebrain cholinergic neurons in AD",
      "Once-daily dosing; crosses blood-brain barrier (lipophilic piperidine)",
      "vs memantine — NMDA antagonist for moderate–severe AD; often combined",
      "vs rivastigmine — also inhibits butyrylcholinesterase; transdermal patch available",
      "vs galantamine — AChE inhibitor plus nicotinic receptor allosteric modulation",
      "vs organophosphates — irreversible AChE inhibition; atropine + pralidoxime for poisoning",
      "vs pyridostigmine — peripheral NMJ indication in myasthenia gravis, not dementia",
      "Does not reverse Alzheimer pathology — symptomatic cognitive benefit only",
    ],
    distinguishFrom: [
      "Memantine — NMDA receptor antagonist; glutamate excitotoxicity pathway",
      "Rivastigmine — dual AChE and butyrylcholinesterase inhibitor",
      "Galantamine — AChE inhibitor with nicotinic potentiation",
      "Acetylcholinesterase inhibitor (drug class) — umbrella term including donepezil",
      "Physostigmine — tertiary amine AChE inhibitor for anticholinergic delirium, not AD",
      "Organophosphates — irreversible AChE inhibitors; chemical warfare/pesticide toxicity",
    ],
    pediatrics:
      "Not indicated in children; Alzheimer disease is an adult-onset dementia. Cholinesterase inhibitors are avoided in pediatric patients outside rare research contexts.",
  },
  {
    id: "rivastigmine",
    name: "Rivastigmine",
    etymology:
      "riva- (proprietary stem) + -stigmine (acetylcholinesterase inhibitor suffix, as in neostigmine/physostigmine) — carbamate inhibitor of acetylcholinesterase and butyrylcholinesterase for Alzheimer and Parkinson dementia",
    mnemonic: "sign reading 'reverse the stigma' over alzheimer's gala",
    aliases: [
      "rivastigmine",
      "rivastigmine tartrate",
      "exelon",
      "exelon patch",
      "exelon patches",
      "rivastigmine transdermal",
      "rivastigmine transdermal patch",
      "rivastigmine patch",
      "rivastigmine patches",
      "rivastigmine capsule",
    ],
    drugClass:
      "Reversible acetylcholinesterase and butyrylcholinesterase inhibitor (anti-Alzheimer agent)",
    mechanism:
      "Carbamate ester that reversibly inhibits acetylcholinesterase and butyrylcholinesterase in the CNS → ↓ synaptic ACh hydrolysis → ↑ acetylcholine at cortical muscarinic and nicotinic synapses — compensates for cholinergic neuron loss in Alzheimer disease and dementia with Lewy bodies/Parkinson disease dementia.",
    indications: [
      "Mild to moderate Alzheimer disease",
      "Dementia associated with Parkinson disease",
      "Dementia with Lewy bodies (cholinergic deficit)",
      "Available as oral capsules and transdermal patch (slower titration, ↓ GI side effects)",
    ],
    adverseEffects: [
      "Nausea, vomiting, diarrhea, anorexia, weight loss (common on oral form; less with patch)",
      "Dizziness, headache, syncope",
      "Bradycardia and urinary incontinence from cholinergic excess",
      "Skin irritation at transdermal patch site",
      "Muscle weakness — caution in patients at risk of conduction block",
    ],
    boardsPearls: [
      "Rivastigmine — dual AChE and butyrylcholinesterase inhibitor for Alzheimer disease",
      "Transdermal patch — slower absorption, better GI tolerability than oral",
      "Cholinergic hypothesis — basal forebrain cholinergic neuron loss in AD",
      "vs donepezil — selective AChE inhibitor; once daily; rivastigmine inhibits BuChE too",
      "vs galantamine — AChE inhibitor plus nicotinic allosteric potentiation",
      "vs memantine — NMDA antagonist; often combined in moderate–severe AD",
      "vs neostigmine/pyridostigmine — peripheral NMJ agents for myasthenia, not dementia",
      "Symptomatic benefit only — does not halt Alzheimer pathology",
      "Lewy body and Parkinson dementia — prominent cholinergic deficit; rivastigmine boards association",
    ],
    distinguishFrom: [
      "Donepezil — selective AChE inhibitor; once-daily oral; no BuChE inhibition",
      "Galantamine — AChE inhibitor with nicotinic receptor allosteric modulation",
      "Memantine — NMDA receptor antagonist for moderate–severe Alzheimer disease",
      "Neostigmine — quaternary carbamate for NMJ blockade reversal and myasthenia",
      "Physostigmine — tertiary AChE inhibitor for anticholinergic toxicity, not AD",
      "Organophosphates — irreversible AChE inhibition; atropine + pralidoxime for poisoning",
      "Acetylcholinesterase inhibitor (drug class) — umbrella term including rivastigmine",
    ],
    pediatrics:
      "Not indicated in children; Alzheimer and Lewy body dementias are adult disorders. Cholinesterase inhibitors avoided in pediatrics outside research. Undiagnosed pseudocholinesterase deficiency is unrelated to rivastigmine therapy (rivastigmine is reversible carbamate, not succinylcholine metabolism).",
  },
  {
    id: "memantine",
    name: "Memantine",
    etymology:
      "Named from derivative of adamantane + amine group — adamantane-derived NMDA antagonist",
    aliases: [
      "memantine",
      "namenda",
      "namenda xr",
      "nmda antagonist memantine",
    ],
    drugClass: "NMDA receptor antagonist (anti-Alzheimer agent)",
    mechanism:
      "Uncompetitive, open-channel blocker of NMDA glutamate receptors — reduces pathologic tonic NMDA activity and excitotoxic calcium influx in Alzheimer disease without blocking normal physiologic glutamatergic transmission.",
    indications: [
      "Moderate to severe Alzheimer disease",
      "Often combined with acetylcholinesterase inhibitor (donepezil) in advanced disease",
    ],
    adverseEffects: [
      "Dizziness, headache, confusion",
      "Constipation, hypertension (usually mild)",
      "Agitation or hallucinations (uncommon)",
      "Generally better tolerated than cholinergic excess from AChE inhibitors alone",
    ],
    boardsPearls: [
      "Memantine = NMDA receptor antagonist for Alzheimer disease",
      "Uncompetitive open-channel block — allows normal synaptic glutamate but limits chronic excitotoxic signaling",
      "Used in moderate–severe AD; often paired with donepezil",
      "vs donepezil — AChE inhibitor (↑ ACh); memantine blocks NMDA",
      "vs ketamine — nonselective NMDA anesthetic; memantine is low-affinity therapeutic AD drug",
      "Glutamate excitotoxicity contributes to neuronal injury in AD",
    ],
    pediatrics:
      "Not indicated in pediatric patients; NMDA antagonism in developing brain is avoided outside research contexts.",
  },
  {
    id: "lithium",
    name: "Lithium",
    etymology: "Greek lithos = stone + -ium = element suffix",
    aliases: ["lithium", "lithium carbonate", "lithobid"],
    drugClass: "Mood stabilizer",
    mechanism:
      "Inhibits inositol monophosphatase and glycogen synthase kinase-3 → alters second-messenger signaling; exact mood-stabilizing mechanism incompletely defined.",
    indications: [
      "Bipolar disorder (acute mania and maintenance)",
      "Augmentation in treatment-resistant depression",
    ],
    adverseEffects: [
      "Nephrogenic diabetes insipidus (↓ ADH responsiveness)",
      "Hypothyroidism and goiter",
      "Tremor, ataxia, confusion (toxicity)",
      "Teratogenic — Ebstein anomaly (cardiac malformation)",
      "Narrow therapeutic window — toxicity causes coarse tremor, confusion, seizures",
    ],
    boardsPearls: [
      "Narrow therapeutic index — monitor serum levels (0.6–1.2 mEq/L maintenance)",
      "Renally cleared — dose adjust in CKD; NSAIDs and ACE-I ↑ levels",
      "Nephrogenic DI — polyuria and polydipsia; responds to amiloride",
      "Peds: used in adolescent bipolar disorder; same Ebstein anomaly teratogenicity",
    ],
  },
  {
    id: "antacid",
    name: "Antacid",
    etymology:
      "anti- = against + Latin acidus = sour — agent that neutralizes gastric hydrochloric acid to raise intragastric pH",
    aliases: [
      "antacid",
      "antacid therapy",
      "antacid agent",
      "calcium carbonate",
      "tums",
      "magnesium hydroxide",
      "milk of magnesia",
      "aluminum hydroxide",
      "sodium bicarbonate",
      "bicarbonate antacid",
      "buffered antacid",
    ],
    drugClass: "Antacid class",
    mechanism:
      "Chemical neutralization of gastric acid (raises pH) via bicarbonate, hydroxide, or carbonate salts — rapid symptomatic relief but shorter duration than acid suppression with H2 blockers or PPIs.",
    indications: [
      "Dyspepsia and heartburn (symptomatic relief)",
      "Peptic ulcer disease adjunct (symptom control; healing requires acid suppression)",
      "Hyperphosphatemia (aluminum hydroxide binds phosphate — less common now)",
      "Drug-induced GI irritation (adjunct)",
    ],
    adverseEffects: [
      "Magnesium-containing antacids — diarrhea, hypermagnesemia in renal failure",
      "Aluminum-containing antacids — constipation, hypophosphatemia, aluminum toxicity in CKD",
      "Calcium carbonate — constipation, hypercalcemia, milk-alkali syndrome with excess intake",
      "Sodium bicarbonate — sodium load, metabolic alkalosis, belching (CO₂ release)",
      "Chelation ↓ absorption of tetracyclines, fluoroquinolones, iron, levothyroxine, ketoconazole — separate dosing by 2–4 hours",
    ],
    boardsPearls: [
      "Antacids neutralize acid rapidly — symptom relief, not primary ulcer healing therapy (use PPI/H2RA)",
      "Milk-alkali syndrome — calcium antacid excess → hypercalcemia, metabolic alkalosis, renal insufficiency",
      "Mg → diarrhea; Al → constipation — classic boards pairing",
      "Avoid magnesium antacids in renal failure — hypermagnesemia",
      "Separate from fluoroquinolones and tetracyclines — chelation ↓ absorption",
      "vs PPI/H2 blocker — antacids neutralize existing acid; PPI/H2RA ↓ acid secretion",
    ],
  },
  {
    id: "histamine-2-receptor-antagonist",
    name: "Histamine-2 Receptor Antagonist",
    etymology:
      "Greek histos = tissue + amine + H₂ = second histamine receptor subtype + antagonist = one that opposes — drug class blocking H₂ receptors on gastric parietal cells to reduce acid secretion",
    aliases: [
      "histamine 2 receptor antagonist",
      "histamine-2 receptor antagonist",
      "histamine h2 receptor antagonist",
      "h2 receptor antagonist",
      "h2 receptor blocker",
      "h2 blocker",
      "histamine h2 blocker",
      "histamine-2 blocker",
      "h2ra",
      "h2 antagonist",
    ],
    drugClass: "H₂ histamine receptor antagonist (H2RA) class",
    mechanism:
      "Reversible competitive antagonism of histamine H₂ receptors on gastric parietal cells → ↓ cAMP → ↓ H⁺/K⁺-ATPase activation → decreased gastric acid secretion; blocks the histamine limb of triple acid stimulation (histamine + gastrin + ACh).",
    indications: [
      "GERD and heartburn",
      "Peptic ulcer disease",
      "Stress ulcer prophylaxis (largely supplanted by PPIs in critical care)",
      "Adjunct H₂ blockade in anaphylaxis and carcinoid flushing",
    ],
    adverseEffects: [
      "Headache, dizziness, constipation or diarrhea (class effect; varies by agent)",
      "Cimetidine-specific: CYP450 inhibition, gynecomastia, impotence, CNS confusion",
      "↓ gastric acid barrier → enteric infection risk (less than PPI)",
    ],
    boardsPearls: [
      "H2RA = -tidine suffix (cimetidine, ranitidine, famotidine, nizatidine)",
      "Block histamine (ECL → H₂) limb on parietal cells — less potent than PPIs",
      "vs PPI — H2RA reversible receptor block; PPI irreversible H⁺/K⁺-ATPase inhibition",
      "Cimetidine — CYP inhibition + antiandrogenic effects; famotidine safer interaction profile",
      "Triple acid stimulation: H₂ + gastrin + M3 — H2RAs block one pathway",
      "Ranitidine withdrawn from US market (NDMA contamination) — boards may still reference mechanism",
    ],
  },
  {
    id: "famotidine",
    name: "Famotidine",
    etymology:
      "fam- (chemical naming prefix) + -tidine = H₂-receptor antagonist suffix (shared with cimetidine, ranitidine) — competitive H₂ histamine receptor blocker",
    mnemonic:
      "TYE DYE (-tidine) shirt on young guy holding TWO swatters (2nd gen)",
    aliases: ["famotidine", "pepcid", "pepcid ac"],
    drugClass: "H₂ histamine receptor antagonist (H2RA)",
    mechanism:
      "Reversible competitive antagonist of histamine H₂ receptors on gastric parietal cells → ↓ cAMP → ↓ H⁺/K⁺-ATPase activation → decreased gastric acid secretion; less potent and shorter-acting than PPIs but faster onset than PPI for symptom relief.",
    indications: [
      "GERD and heartburn",
      "Peptic ulcer disease",
      "Stress ulcer prophylaxis (less common now than PPI)",
      "Adjunct in anaphylaxis/carcinoid (H₂ blockade for gastric acid/histamine-mediated flushing)",
    ],
    adverseEffects: [
      "Headache, dizziness, constipation or diarrhea",
      "CNS effects (confusion) — more with cimetidine; famotidine less CNS penetration",
      "↓ gastric acid barrier → theoretical ↑ enteric infection risk (less than PPI)",
      "Drug interactions minimal compared with cimetidine",
    ],
    boardsPearls: [
      "Famotidine = H₂ blocker → ↓ parietal cell acid via blocking histamine (ECL → H₂ pathway)",
      "See histamine-2 receptor antagonist class for shared mechanism",
      "H₂ blockers less potent than PPIs — reversible receptor block vs irreversible proton pump inhibition",
      "vs cimetidine — famotidine lacks significant CYP450 inhibition and antiandrogenic gynecomastia",
      "vs omeprazole/PPI — PPI irreversibly blocks H⁺/K⁺-ATPase; stronger acid suppression",
      "Triple acid stimulation on parietal cells: H₂ + gastrin + M3 — H₂ blockers block one limb",
      "Take with or without food; can use for on-demand heartburn relief",
    ],
  },
  {
    id: "cimetidine",
    name: "Cimetidine",
    etymology:
      "cime- (chemical naming prefix) + -tidine = H₂-receptor antagonist suffix — first widely used H₂ blocker; imidazole-derived",
    mnemonic:
      "TYE DYE (-tidine) shirt on young guy holding TWO swatters (2nd gen)",
    aliases: ["cimetidine", "tagamet", "tagamet hb"],
    drugClass: "H₂ histamine receptor antagonist (H2RA)",
    mechanism:
      "Reversible competitive antagonist of histamine H₂ receptors on gastric parietal cells → ↓ cAMP → ↓ gastric acid secretion; also inhibits hepatic CYP450 enzymes (especially CYP1A2, CYP2C9, CYP2D6, CYP3A4) and has antiandrogenic activity at androgen receptors.",
    indications: [
      "Peptic ulcer disease and GERD (largely replaced by PPIs and famotidine)",
      "Stress ulcer prophylaxis (historical)",
      "Adjunct in anaphylaxis (H₂ blockade with H₁ blocker)",
    ],
    adverseEffects: [
      "Gynecomastia, impotence, decreased libido (antiandrogenic)",
      "CNS confusion — especially in elderly and renal failure",
      "Drug interactions via CYP450 inhibition — ↑ levels of warfarin, phenytoin, theophylline, lidocaine, etc.",
      "Headache, diarrhea, myalgias",
      "↓ gastric acid barrier",
    ],
    boardsPearls: [
      "Cimetidine = H₂ blocker + CYP450 inhibitor + antiandrogenic (gynecomastia)",
      "Classic drug interaction vignette — cimetidine ↑ theophylline, warfarin, phenytoin levels",
      "vs famotidine — famotidine lacks significant CYP inhibition and gynecomastia",
      "vs omeprazole — PPI stronger acid suppression; cimetidine reversible H₂ block",
      "Imidazole ring — shared with other -tidine drugs but cimetidine has unique CYP/androgen effects",
      "See histamine-2 receptor antagonist class for shared acid-suppression mechanism",
    ],
  },
  {
    id: "cisplatin",
    name: "Cisplatin",
    etymology:
      "cis- = same side (geometric isomer) + platinum — platinum coordination complex with two chloride leaving groups in cis configuration that cross-link DNA after aquation",
    aliases: [
      "cisplatin",
      "cis-platin",
      "cis platinum",
      "cis-diamminedichloroplatinum",
      "cddp",
      "platinol",
    ],
    drugClass: "Platinum alkylating agent (anticancer)",
    mechanism:
      "Cisplatin aquates in cells → platinum binds guanine bases → intra- and interstrand DNA cross-links → blocks replication and transcription → triggers apoptosis; cell cycle–nonspecific.",
    indications: [
      "Testicular cancer (curative component of BEP regimen with bleomycin and etoposide)",
      "Ovarian, bladder, lung, head and neck cancers",
      "Cervical cancer (with radiation)",
      "High-dose protocols for germ cell tumors",
    ],
    adverseEffects: [
      "Nephrotoxicity (proximal tubular — dose-limiting; prevent with aggressive IV hydration)",
      "Ototoxicity (high-frequency hearing loss — irreversible)",
      "Peripheral neuropathy",
      "Severe nausea/vomiting (highly emetogenic — NK₁ + 5-HT₃ + dexamethasone)",
      "Myelosuppression",
      "Electrolyte wasting (hypomagnesemia, hypokalemia)",
    ],
    boardsPearls: [
      "Cisplatin — DNA cross-linking platinum agent; highly emetogenic and nephrotoxic",
      "Hydration + diuresis mandatory to reduce nephrotoxicity",
      "Ototoxicity — irreversible high-frequency hearing loss; audiometry monitoring",
      "Highly emetogenic — aprepitant (NK₁) + ondansetron (5-HT₃) + dexamethasone",
      "Testicular cancer BEP — bleomycin, etoposide, cisplatin; curative for germ cell tumors",
      "vs carboplatin — cisplatin more nephrotoxic/emetogenic; carboplatin more myelosuppressive",
      "vs oxaliplatin — cold-triggered neuropathy; colorectal cancer staple",
      "Amifostine — free radical scavenger sometimes used for cisplatin nephro/otoprotection",
    ],
  },
  {
    id: "etoposide",
    name: "Etoposide",
    etymology:
      "epi- = upon + podophyllotoxin (plant toxin from Podophyllum) + -ide = glycoside derivative — semisynthetic topoisomerase II inhibitor derived from podophyllotoxin",
    aliases: [
      "etoposide",
      "vp-16",
      "vp16",
      "vp 16",
      "vepesid",
      "etopophos",
      "etoposide phosphate",
      "epipodophyllotoxin",
      "topoisomerase ii inhibitor etoposide",
    ],
    drugClass: "Topoisomerase II inhibitor (anticancer)",
    mechanism:
      "Inhibits topoisomerase II → traps the cleavable complex after double-strand DNA breaks → prevents religation → accumulation of double-strand breaks → apoptosis; most effective in S and G2 phases of rapidly dividing cells.",
    indications: [
      "Testicular germ cell tumors (BEP regimen with bleomycin and cisplatin)",
      "Small cell lung cancer",
      "Hodgkin and non-Hodgkin lymphoma",
      "Acute myeloid leukemia (selected protocols)",
      "High-dose conditioning regimens",
    ],
    adverseEffects: [
      "Myelosuppression (leukopenia, thrombocytopenia — dose-limiting)",
      "Alopecia",
      "Nausea/vomiting (moderately emetogenic)",
      "Mucositis and stomatitis",
      "Secondary malignancy — therapy-related AML (often M4/M5 with 11q23 translocations) years after exposure",
      "Hypotension with rapid IV infusion (historical high-dose bolus issue)",
      "Hepatotoxicity (rare)",
    ],
    boardsPearls: [
      "Etoposide — topoisomerase II inhibitor; traps cleavable complex",
      "BEP for testicular cancer — bleomycin, etoposide, cisplatin",
      "Secondary AML risk — boards link to prior etoposide exposure",
      "vs doxorubicin — anthracycline also hits topo II but intercalates DNA + cardiotoxicity",
      "vs irinotecan — topo I inhibitor; colon cancer; diarrhea toxicity",
      "vs vincristine — microtubule inhibitor; neuropathy not myelosuppression pattern",
      "Cell cycle — most active S/G2; rapidly dividing tumors most sensitive",
    ],
  },
  {
    id: "doxorubicin",
    name: "Doxorubicin",
    etymology:
      "deoxy- = lacking oxygen + ribo- = ribose + -mycin = fungal product suffix — anthracycline antibiotic antineoplastic originally from Streptomyces peucetius; trade name Adriamycin",
    aliases: [
      "doxorubicin",
      "adriamycin",
      "doxorubicin hydrochloride",
      "hydroxydaunorubicin",
      "anthracycline doxorubicin",
      "doxorubicin chemotherapy",
      "liposomal doxorubicin",
      "doxil",
      "caelyx",
      "rubex",
    ],
    drugClass:
      "Anthracycline antineoplastic (topoisomerase II inhibitor and DNA intercalator)",
    mechanism:
      "Intercalates between DNA base pairs → blocks replication and transcription; inhibits topoisomerase II; generates free radicals (especially in myocardium with iron) → DNA damage and apoptosis in rapidly dividing cells.",
    indications: [
      "Breast cancer, Hodgkin lymphoma (ABVD component historically), non-Hodgkin lymphoma",
      "Sarcomas, Wilms tumor, neuroblastoma (pediatric solid tumors)",
      "Acute lymphoblastic leukemia protocols",
      "Kaposi sarcoma (liposomal formulation)",
      "Bladder, ovarian, thyroid, and other solid tumors",
    ],
    adverseEffects: [
      "Dose-dependent dilated cardiomyopathy (cumulative lifetime dose limit ~450–550 mg/m²)",
      "Myelosuppression",
      "Alopecia",
      "Nausea/vomiting (moderately emetogenic)",
      "Mucositis",
      "Red-orange discoloration of urine (drug metabolite — not hematuria)",
      "Extravasation → severe local tissue necrosis (vesicant)",
    ],
    boardsPearls: [
      "Doxorubicin — anthracycline; DNA intercalation + topoisomerase II + free radicals",
      "Cardiotoxicity — dose-dependent dilated cardiomyopathy; monitor ejection fraction",
      "Dexrazoxane (iron chelator) — cardioprotection with high cumulative anthracycline doses",
      "Red urine — harmless drug color; reassure patient",
      "Vesicant — extravasation causes severe tissue injury",
      "vs daunorubicin — related anthracycline; AML induction (7+3)",
      "vs etoposide — topo II without anthracycline cardiotoxicity pattern",
      "vs bleomycin — pulmonary fibrosis, not cardiomyopathy",
      "Liposomal doxorubicin (Doxil) — ↓ cardiotoxicity; Kaposi sarcoma",
    ],
  },
  {
    id: "proton-pump-inhibitor",
    name: "Proton Pump Inhibitor",
    etymology:
      "Latin proton = first/first particle + pump = active transporter + inhibitor = one that restrains — drug class blocking H⁺/K⁺-ATPase in gastric parietal cells",
    aliases: [
      "proton pump inhibitor",
      "ppi",
      "proton pump inhibiting drug",
      "h+/k+-atpase inhibitor",
      "gastric acid pump inhibitor",
      "omeprazole",
      "pantoprazole",
      "esomeprazole",
      "lansoprazole",
      "rabeprazole",
      "dexlansoprazole",
      "prilosec",
      "protonix",
      "nexium",
      "prevacid",
    ],
    drugClass: "Proton pump inhibitor class",
    mechanism:
      "Irreversibly inhibits H⁺/K⁺-ATPase (proton pump) on gastric parietal cell canalicular membrane → ↓ gastric acid secretion; effect lasts until new pumps synthesized (~24–48 h); chronic use → achlorhydria → ↑ gastrin → trophic ↑ parietal cell mass.",
    indications: [
      "GERD and erosive esophagitis",
      "Peptic ulcer disease and H. pylori eradication regimens",
      "Zollinger-Ellison syndrome",
      "Stress ulcer prophylaxis (selected ICU patients)",
      "Eosinophilic esophagitis (pediatric/adult)",
    ],
    adverseEffects: [
      "Headache, diarrhea, abdominal pain",
      "↑ C. difficile infection risk (reduced gastric acid barrier)",
      "Hypomagnesemia and B12 deficiency (chronic use)",
      "↑ fracture risk with long-term use (debated)",
      "Hypergastrinemia and parietal cell hyperplasia — rebound acid hypersecretion on withdrawal",
      "Omeprazole — CYP2C19 inhibitor may ↓ clopidogrel activation",
    ],
    boardsPearls: [
      "Irreversible proton pump blockade — acid suppression until new pumps made",
      "Target is H⁺/K⁺-ATPase on parietal cells — see dedicated protein entry",
      "Take before meals for maximal effect (activate pumps with meal)",
      "Chronic PPI → ↑ gastrin → ↑ parietal cell mass → rebound hyperacidity if stopped abruptly",
      "C. diff risk — reduced gastric acid barrier to ingested spores",
      "Omeprazole CYP2C19 interaction with clopidogrel (debated clinical significance)",
      "vs H2 blockers — PPIs more potent, irreversible pump block vs reversible H2 receptor",
      "Pantoprazole — less CYP2C19 interaction than omeprazole",
    ],
  },
  {
    id: "omeprazole",
    name: "Omeprazole",
    etymology:
      "ome- = PPI naming element + -prazole = proton pump inhibitor suffix",
    mnemonic: "Girl pulling in to the neighborhood with a PRIZE (-prazole) car",
    aliases: ["omeprazole", "prilosec"],
    drugClass: "Proton pump inhibitor (PPI)",
    mechanism:
      "Irreversibly inhibits H⁺/K⁺-ATPase (proton pump) in gastric parietal cells → ↓ gastric acid secretion.",
    indications: [
      "GERD and erosive esophagitis",
      "Peptic ulcer disease",
      "H. pylori eradication (triple/quadruple therapy)",
      "Zollinger-Ellison syndrome",
    ],
    adverseEffects: [
      "Headache, diarrhea, abdominal pain",
      "↑ C. difficile infection risk",
      "Hypomagnesemia and B12 deficiency (chronic use)",
      "↑ fracture risk (chronic use — debated)",
    ],
    boardsPearls: [
      "Irreversible proton pump blockade — acid suppression lasts until new pumps synthesized",
      "CYP2C19 inhibitor — may ↓ clopidogrel activation (clinical significance debated)",
      "Take before meals for maximal effect",
      "See proton pump inhibitor class for shared mechanism and adverse effects",
      "Peds: used for GERD and eosinophilic esophagitis; same C. diff risk with prolonged use",
    ],
  },
  {
    id: "neuraminidase-inhibitors",
    name: "Neuraminidase Inhibitor",
    etymology:
      "Greek neuron = sinew/nerve + Latin amyl = starch + -ase = enzyme + inhibitor = blocker — antiviral drugs that block influenza neuraminidase, preventing release of progeny virions from infected cells",
    aliases: [
      "neuraminidase inhibitor",
      "neuraminidase-inhibitor",
      "na inhibitor",
      "influenza neuraminidase inhibitor",
      "oseltamivir",
      "zanamivir",
      "peramivir",
      "tamiflu",
      "relenza",
      "rapivab",
    ],
    drugClass: "Drug class",
    mechanism:
      "Competitively inhibit influenza A and B neuraminidase (NA) enzyme → prevent cleavage of sialic acid residues → impaired budding and release of new virions from infected respiratory epithelium → reduced viral spread.",
    indications: [
      "Treatment of uncomplicated influenza A or B — most effective if started within 48 hours of symptom onset",
      "Post-exposure prophylaxis in high-risk contacts",
      "Outbreak control in institutional settings (nursing homes, hospitals)",
      "Not a substitute for annual influenza vaccination",
    ],
    adverseEffects: [
      "Nausea, vomiting (oseltamivir — common)",
      "Bronchospasm (zanamivir — inhaled; avoid in asthma/COPD)",
      "Headache, neuropsychiatric symptoms (rare reports with oseltamivir)",
      "Resistance emerges with widespread use — H275Y mutation in H1N1",
    ],
    boardsPearls: [
      "Neuraminidase inhibitors = oseltamivir (oral), zanamivir (inhaled), peramivir (IV)",
      "Block NA → trap virions on cell surface → ↓ viral spread",
      "Start within 48 h of symptoms for treatment benefit",
      "vs amantadine/rimantadine — M2 ion channel blockers; obsolete for influenza due to resistance",
      "vs hemagglutinin — HA mediates attachment; NA mediates release; both are subtype antigens (H1N1)",
      "Annual flu vaccine remains primary prevention",
      "Oseltamivir = Tamiflu; zanamivir = Relenza (inhaled)",
      "Not effective against non-influenza respiratory viruses",
    ],
  },
  {
    id: "oseltamivir",
    name: "Oseltamivir",
    etymology:
      "osel- = neuraminidase inhibitor naming element + -tamivir = influenza antiviral suffix (shared with zanamivir) — oral ethyl ester prodrug of oseltamivir carboxylate",
    aliases: [
      "oseltamivir",
      "oseltamivir phosphate",
      "tamiflu",
      "oseltamivir carboxylate",
    ],
    drugClass: "Neuraminidase inhibitor (influenza antiviral)",
    mechanism:
      "Oral prodrug converted by hepatic esterases to active oseltamivir carboxylate → selective competitive inhibition of influenza A and B neuraminidase → prevents virion release from infected cells.",
    indications: [
      "Treatment of influenza A and B within 48 hours of symptom onset",
      "Post-exposure prophylaxis for influenza in high-risk patients",
      "Institutional outbreak prophylaxis",
    ],
    adverseEffects: [
      "Nausea and vomiting (most common)",
      "Headache",
      "Rare neuropsychiatric events (especially reported in children in Japan — self-injury, confusion)",
      "Skin reactions (rare)",
    ],
    boardsPearls: [
      "Oseltamivir (Tamiflu) = oral neuraminidase inhibitor for influenza A and B",
      "Prodrug → active carboxylate metabolite inhibits neuraminidase",
      "Best efficacy when started within 48 h of symptom onset",
      "vs zanamivir — inhaled neuraminidase inhibitor; bronchospasm risk in asthma",
      "vs amantadine — amantadine blocks M2 ion channel, not neuraminidase; high resistance",
      "Not a vaccine substitute — prevention still primarily vaccination",
      "Avoid salicylates in children with influenza (Reye syndrome risk with varicella/influenza)",
      "Peds: weight-based dosing; approved for treatment and prophylaxis in children ≥2 weeks per guidelines",
    ],
    pediatrics:
      "Weight-based oseltamivir dosing for pediatric influenza; start early for benefit. Avoid aspirin in influenza. Annual influenza vaccine recommended ≥6 months. Neuropsychiatric monitoring discussed in some jurisdictions; benefit usually outweighs risk in high-risk children.",
  },
  {
    id: "peramivir",
    name: "Peramivir",
    etymology:
      "per- = chemical prefix + -amivir = neuraminidase inhibitor suffix (shared with oseltamivir, zanamivir) — intravenous cyclopentane neuraminidase inhibitor active against influenza A and B",
    aliases: [
      "peramivir",
      "anamivir",
      "rapivab",
      "peramivir injection",
      "iv neuraminidase inhibitor",
      "intravenous neuraminidase inhibitor",
    ],
    drugClass: "Neuraminidase inhibitor (influenza antiviral)",
    mechanism:
      "Intravenous neuraminidase inhibitor — binds and inhibits influenza A and B neuraminidase (NA) enzyme → prevents cleavage of sialic acid from budding virions and host glycoconjugates → impaired virion release and reduced viral spread.",
    indications: [
      "Treatment of acute uncomplicated influenza A or B in patients unable to take oral or inhaled antivirals",
      "Hospitalized influenza patients when enteral/inhaled routes impractical",
      "Single-dose IV regimen (unlike multi-day oral oseltamivir)",
      "Not a substitute for annual influenza vaccination",
    ],
    adverseEffects: [
      "Diarrhea, nausea",
      "Serious skin/hypersensitivity reactions (rare)",
      "Neuropsychiatric events (rare; class effect with neuraminidase inhibitors)",
      "Resistance with H275Y NA mutation (same as oseltamivir)",
    ],
    boardsPearls: [
      "Peramivir (Rapivab) = IV neuraminidase inhibitor for influenza A and B",
      "Same NA target as oseltamivir and zanamivir — blocks virion release from infected cells",
      "IV route when patient cannot tolerate oral oseltamivir or inhaled zanamivir",
      "vs oseltamivir — oral prodrug; peramivir is single IV dose",
      "vs zanamivir — inhaled; avoid zanamivir in asthma/COPD; peramivir is IV alternative",
      "vs amantadine — M2 ion channel blocker; obsolete for influenza due to resistance",
      "-mivir suffix = neuraminidase inhibitor class (oseltamivir, zanamivir, peramivir)",
      "Start antivirals within 48 h of symptom onset for treatment benefit",
    ],
    pediatrics:
      "IV peramivir available for pediatric influenza when oral/inhaled routes not feasible; weight-based dosing. Avoid aspirin in influenza (Reye syndrome). Annual influenza vaccine remains primary prevention ≥6 months.",
  },
  {
    id: "amantadine",
    name: "Amantadine",
    etymology:
      "a- = chemical prefix + mantadine = adamantane derivative naming element — tricyclic amine originally developed as antiviral, later used for Parkinson disease and dyskinesia",
    aliases: [
      "amantadine",
      "amantadine hydrochloride",
      "symmetrel",
      "adamantane amantadine",
    ],
    drugClass:
      "Antiviral (influenza M2 blocker) / NMDA receptor antagonist (antiparkinsonian)",
    mechanism:
      "Influenza A: blocks viral M2 proton channel → prevents acid-mediated conformational change of hemagglutinin and endosomal uncoating. Parkinson disease/dyskinesia: weak NMDA glutamate receptor antagonism → modulates excessive glutamatergic drive; also ↑ dopamine release and ↓ reuptake (minor).",
    indications: [
      "Parkinson disease — adjunct or early monotherapy (less effective than levodopa)",
      "Drug-induced extrapyramidal symptoms and levodopa-induced dyskinesia",
      "Historically: influenza A prophylaxis and treatment (largely obsolete due to widespread resistance)",
    ],
    adverseEffects: [
      "Livedo reticularis (mottled purplish skin discoloration)",
      "Peripheral edema",
      "Confusion, hallucinations, nightmares (especially elderly)",
      "Orthostatic hypotension",
      "Anticholinergic effects — dry mouth, urinary retention",
      "Withdrawal parkinsonism if abruptly stopped in Parkinson patients",
    ],
    boardsPearls: [
      "Amantadine = M2 ion channel blocker for influenza A — high resistance; largely replaced by neuraminidase inhibitors",
      "Also NMDA antagonist — used for Parkinson disease and levodopa-induced dyskinesia",
      "vs oseltamivir — neuraminidase inhibitor; effective for influenza A and B; amantadine only influenza A historically",
      "vs rimantadine — related M2 blocker; similar resistance limitations",
      "Livedo reticularis is classic adverse effect",
      "Can worsen psychosis — use cautiously with antipsychotics or dementia",
      "Mnemonic for influenza antivirals: Adam blocks the M2 door (amantadine/rimantadine); Osel stops release (neuraminidase)",
    ],
    distinguishFrom: [
      "Oseltamivir — neuraminidase inhibitor; current influenza antiviral of choice",
      "Rimantadine — M2 blocker analog with less CNS toxicity",
      "Levodopa — dopamine precursor; more potent for Parkinson motor symptoms",
      "Memantine — NMDA antagonist for Alzheimer disease, not influenza",
    ],
    pediatrics:
      "Historically used for influenza A prophylaxis in children; resistance and oseltamivir have largely replaced it. Reye syndrome risk with salicylates during influenza — avoid aspirin. Amantadine rarely used for pediatric movement disorders.",
  },
  {
    id: "rimantadine",
    name: "Rimantadine",
    etymology:
      "r- = chemical prefix variant + -mantadine = adamantane derivative naming element (related to amantadine) — methyl-substituted adamantane M2 ion channel blocker with reduced CNS penetration",
    aliases: [
      "rimantadine",
      "rimantadine hydrochloride",
      "flumadine",
      "adamantane rimantadine",
    ],
    drugClass: "Antiviral (influenza M2 blocker)",
    mechanism:
      "Blocks influenza A viral M2 proton channel → prevents acid-mediated conformational change of hemagglutinin in the endosome → impairs viral uncoating and replication; structurally related to amantadine but more lipophilic with less blood-brain barrier penetration → fewer CNS adverse effects.",
    indications: [
      "Historically: influenza A prophylaxis and treatment (largely obsolete due to widespread resistance)",
      "No activity against influenza B (lacks M2 channel)",
    ],
    adverseEffects: [
      "GI upset (nausea, vomiting, abdominal pain)",
      "Less CNS toxicity than amantadine (confusion, hallucinations uncommon)",
      "Insomnia, nervousness (less frequent than amantadine)",
      "Anticholinergic effects — dry mouth (milder than amantadine)",
    ],
    boardsPearls: [
      "Rimantadine = M2 ion channel blocker for influenza A — same target as amantadine",
      "vs amantadine — rimantadine has less CNS toxicity (↓ BBB penetration)",
      "Widespread influenza A resistance — both amantadine and rimantadine largely obsolete",
      "vs oseltamivir/peramivir — neuraminidase inhibitors; effective for influenza A and B",
      "Mnemonic: Adam blocks the M2 door (amantadine/rimantadine); Osel stops release (neuraminidase)",
      "Only influenza A — influenza B lacks M2 protein",
    ],
    distinguishFrom: [
      "Amantadine — related M2 blocker; more CNS effects; also used for Parkinson disease",
      "Oseltamivir — neuraminidase inhibitor; current influenza antiviral of choice",
      "Zanamivir/peramivir — other neuraminidase inhibitors",
      "Baloxavir — cap-dependent endonuclease inhibitor; different mechanism",
    ],
    pediatrics:
      "Historically used for influenza A prophylaxis in children; widespread resistance and neuraminidase inhibitors have replaced it. Avoid aspirin in influenza (Reye syndrome). Annual influenza vaccine is primary prevention.",
  },
  {
    id: "pantoprazole",
    name: "Pantoprazole",
    etymology:
      "panto- = pantothenic acid-related naming prefix + -prazole = proton pump inhibitor suffix",
    aliases: ["pantoprazole", "protonix", "pantoloc", "pantoprazole sodium"],
    drugClass: "Proton pump inhibitor (PPI)",
    mechanism:
      "Irreversibly inhibits H⁺/K⁺-ATPase (proton pump) in gastric parietal cells → ↓ gastric acid secretion; same class mechanism as omeprazole.",
    indications: [
      "GERD and erosive esophagitis",
      "Peptic ulcer disease",
      "H. pylori eradication (triple/quadruple therapy)",
      "Zollinger-Ellison syndrome",
      "Stress ulcer prophylaxis in hospitalized patients (IV formulation)",
    ],
    adverseEffects: [
      "Headache, diarrhea, abdominal pain",
      "↑ C. difficile infection risk (chronic use)",
      "Hypomagnesemia and B12 deficiency (chronic use)",
      "Hypergastrinemia and rebound acid hypersecretion on abrupt withdrawal",
    ],
    boardsPearls: [
      "PPI — irreversible H⁺/K⁺-ATPase inhibition; same class as omeprazole",
      "Less dependent on CYP2C19 metabolism than omeprazole — preferred when clopidogrel co-prescribed (boards pearl)",
      "IV pantoprazole used for GI bleeding and stress ulcer prophylaxis in hospital",
      "Chronic use → ↑ gastrin → ↑ parietal cell mass — see gastric parietal cell mass",
      "Take before meals; see proton pump inhibitor class for shared adverse effects",
      "Peds: GERD and eosinophilic esophagitis — same long-term nutrition and C. diff considerations",
    ],
  },
  {
    id: "paclitaxel",
    name: "Paclitaxel",
    etymology:
      "Latin pacificus = peaceful + tax- from Taxus (yew genus) + -ol = alcohol — diterpenoid taxane originally isolated from Pacific yew bark; stabilizes microtubules",
    aliases: [
      "paclitaxel",
      "taxol",
      "paclitaxel injection",
      "albumin-bound paclitaxel",
      "abraxane",
      "nab-paclitaxel",
    ],
    drugClass: "Taxane antimicrotubule agent (anticancer)",
    mechanism:
      "Binds β-tubulin and stabilizes microtubules against depolymerization → arrests mitosis at M phase → prevents chromosome segregation and cell division; also disrupts interphase microtubule dynamics.",
    indications: [
      "Ovarian cancer (with carboplatin — first-line)",
      "Breast cancer (adjuvant and metastatic)",
      "Non–small cell lung cancer",
      "AIDS-related Kaposi sarcoma",
      "Drug-eluting coronary stents (local antiproliferative coating)",
    ],
    adverseEffects: [
      "Peripheral neuropathy (dose-limiting — stocking-glove sensory loss)",
      "Myelosuppression (neutropenia)",
      "Alopecia",
      "Hypersensitivity reactions (Cremophor EL vehicle — premedicate with dexamethasone, diphenhydramine, H₂ blocker)",
      "Bradycardia during infusion",
      "Mucositis and diarrhea",
    ],
    boardsPearls: [
      "Paclitaxel — stabilizes microtubules → M-phase arrest",
      "vs vincristine/vinblastine/colchicine — those destabilize/prevent polymerization; paclitaxel prevents depolymerization",
      "Ovarian cancer classic — paclitaxel + carboplatin",
      "Peripheral neuropathy — major dose-limiting toxicity",
      "Premedicate for hypersensitivity (Cremophor vehicle)",
      "Albumin-bound (nab-paclitaxel/Abraxane) — less solvent-related hypersensitivity",
      "vs docetaxel — related taxane; similar microtubule stabilization",
      "Drug-eluting stent — local paclitaxel or sirolimus inhibits neointimal hyperplasia",
    ],
  },
  {
    id: "parp-inhibitor",
    name: "PARP Inhibitor",
    etymology:
      "poly(ADP-ribose) polymerase + inhibitor — drug class blocking PARP-mediated single-strand DNA break repair, causing synthetic lethality in homologous-recombination–deficient tumor cells (e.g., BRCA1/2 mutations)",
    aliases: [
      "parp inhibitor",
      "parp inhibition",
      "poly adp ribose polymerase inhibitor",
      "poly(adp-ribose) polymerase inhibitor",
      "olaparib",
      "lynparza",
      "rucaparib",
      "rubraca",
      "niraparib",
      "zejula",
    ],
    drugClass: "Anticancer — DNA damage response inhibitor (PARP inhibitor)",
    mechanism:
      "Inhibits PARP enzymes that detect and repair single-strand DNA breaks via base excision repair — in BRCA1/2-deficient (homologous recombination–deficient) tumor cells, accumulated single-strand breaks collapse into unrepaired double-strand breaks at replication forks → synthetic lethality and cell death; PARP trapping on DNA amplifies toxicity.",
    indications: [
      "BRCA1/2-mutated ovarian cancer — maintenance after platinum response (olaparib, niraparib, rucaparib)",
      "BRCA-mutated HER2-negative breast cancer (adjuvant/maintenance settings per guidelines)",
      "Metastatic castration-resistant prostate cancer with HRR gene mutations (olaparib)",
      "Homologous recombination deficiency (HRD)–positive tumors beyond BRCA alone (selected indications)",
    ],
    adverseEffects: [
      "Myelosuppression — anemia, neutropenia, thrombocytopenia (especially niraparib)",
      "Nausea, fatigue, vomiting",
      "Increased risk of myelodysplastic syndrome/acute myeloid leukemia (long-term)",
      "Embryo-fetal toxicity — teratogenic; contraception required",
    ],
    boardsPearls: [
      "PARP inhibitor — blocks single-strand break repair → synthetic lethality in BRCA1/2 (HR-deficient) cancers",
      "BRCA = homologous recombination repair; without HR, PARP inhibition is lethal to tumor cells",
      "Olaparib, rucaparib, niraparib — oral PARP inhibitors; ovarian cancer maintenance classic boards link",
      "Works best in HR-deficient tumors — BRCA mutation or HRD signature",
      "vs platinum chemotherapy — both damage DNA; PARP inhibitors exploit repair defect selectively",
      "vs BRCA gene — tumor suppressor/DNA repair gene; PARP inhibitor is therapy targeting its loss",
      "PARP trapping — inhibitor locks PARP on DNA damage sites → cytotoxic complexes",
      "Germline BRCA testing guides eligibility — hereditary breast/ovarian cancer syndromes",
    ],
  },
  {
    id: "beta-lactams",
    name: "β-Lactam",
    etymology: "Greek beta (β) = second letter + lactam = cyclic amide ring",
    aliases: [
      "β-lactam",
      "β lactam",
      "beta-lactam",
      "beta lactam",
      "b-lactam",
      "b lactam",
      "β-lactam antibiotics",
      "beta-lactam antibiotics",
      "beta lactam antibiotics",
    ],
    drugClass: "Cell wall synthesis inhibitor antibiotic class",
    mechanism:
      "Bind penicillin-binding proteins (PBPs/transpeptidases) → inhibit peptidoglycan cross-linking → bactericidal cell wall failure in actively growing bacteria.",
    indications: [
      "Penicillins, cephalosporins, carbapenems, and monobactam aztreonam",
      "Streptococcal infections, otitis media, pneumonia, meningitis, UTIs, skin/soft tissue infections, and sepsis depending on agent",
      "Broad empiric therapy when paired with β-lactamase inhibitors or used as later-generation cephalosporins/carbapenems",
    ],
    adverseEffects: [
      "Hypersensitivity reactions: rash, urticaria, anaphylaxis",
      "C. difficile colitis and diarrhea",
      "Interstitial nephritis, hemolytic anemia, serum sickness-like reaction",
      "Carbapenems: seizures at high levels or renal dysfunction",
    ],
    boardsPearls: [
      "Core target: PBPs/transpeptidase; blocks D-Ala-D-Ala peptidoglycan cross-linking",
      "Resistance: β-lactamase production, altered PBPs (MRSA PBP2a), porin loss, and efflux",
      "β-lactamase inhibitors: clavulanate, sulbactam, tazobactam, avibactam",
      "No activity against Mycoplasma because it lacks a cell wall",
      "Aztreonam covers aerobic Gram-negative rods including Pseudomonas; little Gram+ or anaerobe coverage",
      "Peds: ampicillin is key for neonatal Listeria/GBS coverage; avoid ceftriaxone in neonates due bilirubin displacement/calcium precipitation risk",
    ],
  },
  {
    id: "beta-lactamase-inhibitor",
    name: "β-Lactamase Inhibitor",
    etymology:
      "Greek beta (β) = second letter + lactam = cyclic amide + -ase = enzyme + inhibitor = blocking agent — β-lactam-derived suicide substrates that irreversibly bind and inactivate bacterial β-lactamases, protecting co-administered β-lactam antibiotics",
    aliases: [
      "beta-lactamase inhibitor",
      "β-lactamase inhibitor",
      "β lactamase inhibitor",
      "beta lactamase inhibitor",
      "b-lactamase inhibitor",
      "b lactamase inhibitor",
      "blactamase inhibitor",
    ],
    drugClass: "Antibiotic adjuvant / resistance-modifying agent",
    mechanism:
      "Structurally resemble β-lactam antibiotics and act as suicide substrates — competitively bind β-lactamase active site, become acylated, and irreversibly inactivate the enzyme — allowing co-administered penicillin or cephalosporin to reach PBPs intact; avibactam reversibly binds including some AmpC and carbapenemases.",
    indications: [
      "Combined with β-lactam antibiotics when β-lactamase–producing organisms suspected or documented",
      "Amoxicillin-clavulanate — otitis media, sinusitis, bite wounds, community infections with H. influenzae or M. catarrhalis",
      "Ampicillin-sulbactam — intra-abdominal, aspiration pneumonia, polymicrobial infections with Bacteroides",
      "Piperacillin-tazobactam — broad empiric hospital coverage including Pseudomonas and anaerobes",
      "Ceftazidime-avibactam — ESBL and some carbapenemase-producing Gram-negatives",
    ],
    adverseEffects: [
      "Inherit adverse effects of partner β-lactam (rash, diarrhea, C. difficile)",
      "Clavulanate — hepatotoxicity (cholestatic jaundice) with prolonged amoxicillin-clavulanate",
      "Diarrhea common with clavulanate-containing regimens",
      "Hypersensitivity if patient allergic to β-lactam partner drug",
    ],
    boardsPearls: [
      "β-lactamase inhibitors protect partner antibiotic — clavulanate, sulbactam, tazobactam, avibactam",
      "Suicidal mechanism — inhibitor acylates β-lactamase → enzyme permanently inactivated",
      "Classic combos: amoxicillin-clavulanate, ampicillin-sulbactam, piperacillin-tazobactam",
      "Do NOT cover MRSA (PBP2a) — only protects against β-lactamase hydrolysis, not altered PBP",
      "AmpC β-lactamases — clavulanate may induce rather than inhibit; carbapenems or avibactam combinations preferred",
      "vs β-lactamase — enzyme destroys drug; inhibitor blocks that enzyme",
      "Otitis media — amoxicillin-clavulanate when β-lactamase producers (M. catarrhalis, nontypeable H. influenzae) likely",
    ],
  },
  {
    id: "sulbactam",
    name: "Sulbactam",
    etymology:
      "sulfonyl + β-lactam — penicillanic acid sulfone derivative; β-lactamase inhibitor structurally related to penicillins with a sulfone group that enhances irreversible β-lactamase acylation",
    mnemonic:
      "Tay Zonday BACK-to-BACK with SAUL Goodman; tambourine players distract β-lactamase",
    aliases: [
      "sulbactam",
      "sulbactam sodium",
      "unasyn",
      "ampicillin-sulbactam",
      "ampicillin sulbactam",
      "sulbactam ampicillin",
    ],
    drugClass: "β-lactamase inhibitor (β-lactam-derived)",
    mechanism:
      "Irreversibly inhibits many plasmid-mediated β-lactamases (penicillinases and some cephalosporinases) as a suicide substrate — protects co-administered ampicillin from hydrolysis; weak intrinsic PBP binding adds minor direct antibacterial activity.",
    indications: [
      "Ampicillin-sulbactam (Unasyn) — polymicrobial skin/soft tissue, aspiration pneumonia, intra-abdominal infections",
      "Bacteroides fragilis and other β-lactamase–producing anaerobes in mixed infections",
      "Haemophilus influenzae and Moraxella catarrhalis when ampicillin alone would fail",
      "Bone and joint infections with susceptible β-lactamase–producing organisms",
    ],
    adverseEffects: [
      "Same as ampicillin partner — rash, diarrhea, C. difficile colitis, hypersensitivity/anaphylaxis",
      "Maculopapular rash with EBV (infectious mononucleosis) when combined with ampicillin",
      "Injection-site pain with IV ampicillin-sulbactam",
    ],
    boardsPearls: [
      "Sulbactam + ampicillin = ampicillin-sulbactam (Unasyn) — covers β-lactamase producers ampicillin misses",
      "vs clavulanate — both β-lactamase inhibitors; sulbactam paired with ampicillin, clavulanate with amoxicillin",
      "vs tazobactam — tazobactam paired with piperacillin for broader Gram-negative/Pseudomonas coverage",
      "Bacteroides β-lactamase — ampicillin alone fails; ampicillin-sulbactam or metronidazole",
      "Does not overcome MRSA (PBP2a) or ESBL/carbapenemases — know spectrum limits",
      "Weak PBP binding — sulbactam alone has limited direct antibacterial activity",
      "Peds: ampicillin-sulbactam used for polymicrobial infections when β-lactamase coverage needed; weight-based dosing",
    ],
  },
  {
    id: "penicillin-g",
    name: "Penicillin G",
    etymology:
      "Latin penicillium = brush mold + G = generic/original formulation — benzylpenicillin, the prototype natural β-lactam antibiotic",
    mnemonic:
      "purple pencil; royal G hair rolls on girl + IVY (IV) in hair; ringed planet = beta lactam ring",
    aliases: [
      "penicillin g",
      "penicillin G",
      "benzylpenicillin",
      "benzyl penicillin",
      "crystalline penicillin",
      "aqueous penicillin",
      "penicillin g potassium",
      "penicillin g sodium",
      "natural penicillin",
    ],
    drugClass: "Natural penicillin (β-lactam)",
    mechanism:
      "Binds penicillin-binding proteins (PBPs/transpeptidases) → inhibits D-Ala-D-Ala peptidoglycan cross-linking → bactericidal cell wall lysis in actively dividing bacteria; narrow spectrum vs extended-spectrum penicillins.",
    indications: [
      "Treponema pallidum (syphilis) — drug of choice at all stages",
      "Group B Streptococcus intrapartum prophylaxis — prevents early-onset neonatal sepsis",
      "Severe streptococcal infections — endocarditis, meningitis, necrotizing fasciitis (with clindamycin)",
      "Meningococcal prophylaxis for close contacts",
      "Actinomyces, Clostridium perfringens (gas gangrene with clindamycin and debridement)",
      "Neurosyphilis and congenital syphilis — high-dose IV penicillin G",
    ],
    adverseEffects: [
      "Hypersensitivity reactions — rash, urticaria, anaphylaxis",
      "Jarisch-Herxheimer reaction in syphilis treatment — transient fever, chills, headache",
      "Seizures at very high CSF levels (intrathecal overdose)",
      "Diarrhea and C. difficile colitis",
      "Acute interstitial nephritis (rare)",
    ],
    boardsPearls: [
      "Penicillin G = benzylpenicillin = IV/IM natural penicillin; acid-labile → not reliable orally",
      "Syphilis treatment of choice at every stage — penicillin G (dose/duration by stage)",
      "GBS intrapartum prophylaxis — penicillin G first line; ampicillin acceptable alternative",
      "vs penicillin V — oral phenoxymethylpenicillin for mild strep pharyngitis; G is parenteral for serious infection",
      "vs ampicillin — G lacks enhanced Gram-negative/Listeria coverage of aminopenicillins",
      "β-lactam MOA: PBP transpeptidase inhibition → cell wall cross-linking failure",
      "MSSA and streptococci covered; MRSA (PBP2a), atypicals, and most Gram-negatives not covered",
      "Peds: congenital syphilis and neonatal GBS prevention are classic Step 1 pairings with penicillin G",
    ],
  },
  {
    id: "penicillin-v",
    name: "Penicillin V",
    etymology:
      "Latin penicillium = brush mold + V = oral (historical naming) — phenoxymethylpenicillin, acid-stable oral natural penicillin",
    mnemonic: "pv winged ship in acid yellow (stable) nebula",
    aliases: [
      "penicillin v",
      "penicillin V",
      "penicillin vk",
      "penicillin v potassium",
      "phenoxymethylpenicillin",
      "phenoxymethyl penicillin",
      "oral penicillin",
      "oral natural penicillin",
    ],
    drugClass: "Natural penicillin (β-lactam)",
    mechanism:
      "Binds penicillin-binding proteins (PBPs/transpeptidases) → inhibits peptidoglycan cross-linking → bactericidal cell wall disruption; phenoxymethyl side chain improves acid stability for oral absorption vs penicillin G.",
    indications: [
      "Streptococcal pharyngitis (group A Streptococcus) — prevent rheumatic fever",
      "Dental/endocarditis prophylaxis in selected high-risk cardiac conditions",
      "Rheumatic fever secondary prophylaxis — long-term oral regimen",
      "Mild streptococcal skin/soft tissue infections (when oral therapy appropriate)",
      "Actinomyces (mild disease or step-down after IV therapy)",
    ],
    adverseEffects: [
      "Hypersensitivity reactions (rash, urticaria, anaphylaxis)",
      "Diarrhea and C. difficile colitis",
      "Maculopapular rash — especially with EBV (infectious mononucleosis); not always true allergy",
      "Acute interstitial nephritis (rare)",
    ],
    boardsPearls: [
      "Penicillin V = phenoxymethylpenicillin = oral penicillin for strep pharyngitis",
      "Strep pharyngitis → penicillin V or amoxicillin to prevent rheumatic fever — not azithromycin first line",
      "vs penicillin G — V is oral and acid-stable; G is parenteral for syphilis, meningitis, GBS intrapartum prophylaxis",
      "Narrow spectrum — streptococci and some oral anaerobes; not for serious systemic infection requiring IV therapy",
      "β-lactam MOA: PBP transpeptidase inhibition",
      "Complete full course for pharyngitis — incomplete treatment ↑ rheumatic fever risk",
      "Peds: strep pharyngitis in children treated with penicillin V or amoxicillin; weight-based dosing",
    ],
  },
  {
    id: "ampicillin",
    name: "Ampicillin",
    etymology:
      "amino = NH₂ side chain + penicillin = β-lactam antibiotic scaffold",
    mnemonic: "AMP (music)",
    aliases: [
      "ampicillin",
      "ampicillin sodium",
      "aminopenicillin",
      "extended spectrum penicillin",
    ],
    drugClass: "Aminopenicillin (β-lactam)",
    mechanism:
      "Binds penicillin-binding proteins (PBPs) → inhibits transpeptidase cross-linking of peptidoglycan → bactericidal cell wall disruption; aminopenicillin side chain improves Gram-negative and Listeria penetration vs penicillin G.",
    indications: [
      "Neonatal sepsis/meningitis empiric therapy (with gentamicin or cefotaxime — covers GBS, Listeria, E. coli)",
      "Listeria monocytogenes meningitis/bacteremia",
      "Enterococcal endocarditis (with gentamicin for synergy)",
      "Maternal GBS intrapartum prophylaxis (alternative to penicillin G)",
      "Uncomplicated UTIs and selected respiratory/GI infections (oral)",
      "Mixed anaerobic/Gram-negative infections as ampicillin-sulbactam",
    ],
    adverseEffects: [
      "Hypersensitivity reactions (rash, urticaria, anaphylaxis)",
      "Maculopapular rash — especially with EBV (infectious mononucleosis); not always true allergy",
      "Diarrhea and C. difficile colitis",
      "Interstitial nephritis (rare)",
    ],
    boardsPearls: [
      "Covers Listeria and Enterococcus — ceftriaxone alone does NOT reliably cover Listeria (classic neonatal meningitis trap)",
      "Neonatal empiric meningitis: ampicillin + gentamicin/cefotaxime",
      "Ampicillin/amoxicillin rash in mono — do not label penicillin-allergic without evaluation",
      "Enterococcal endocarditis: ampicillin + gentamicin (or ceftriaxone) for synergy",
      "β-lactamase-sensitive alone — use ampicillin-sulbactam for β-lactamase producers (Bacteroides, H. influenzae)",
      "Peds: cornerstone of neonatal sepsis/meningitis coverage; weight-based dosing; avoid ceftriaxone in neonates (kernicterus, calcium precipitation)",
    ],
  },
  {
    id: "amoxicillin",
    name: "Amoxicillin",
    etymology:
      "amino = NH2 group + penicillin = beta-lactam antibiotic scaffold",
    mnemonic: "AMMO box",
    aliases: ["amoxicillin", "amoxil", "penicillin", "aminopenicillin"],
    drugClass: "Aminopenicillin (β-lactam)",
    mechanism:
      "Binds penicillin-binding proteins (PBPs) → inhibits transpeptidase cross-linking of peptidoglycan → bactericidal cell wall disruption.",
    indications: [
      "Otitis media, sinusitis, streptococcal pharyngitis",
      "Community-acquired pneumonia (with macrolide or doxycycline)",
      "H. pylori eradication",
      "Lyme disease (early localized)",
      "Endocarditis prophylaxis (selected dental procedures)",
    ],
    adverseEffects: [
      "Hypersensitivity reactions (rash, anaphylaxis)",
      "Diarrhea (including C. difficile)",
      "Interstitial nephritis (rare)",
    ],
    boardsPearls: [
      "β-lactam — time-dependent killing; add clavulanate for β-lactamase producers",
      "Rash with amoxicillin common in EBV (infectious mononucleosis) — not always true allergy",
      "Methicillin-sensitive Staph aureus and Strep are covered; MRSA and atypicals are not",
      "Peds: first-line for otitis media and strep pharyngitis; weight-based dosing",
    ],
  },
  {
    id: "cephalosporins",
    name: "Cephalosporin",
    etymology:
      "Cephalosporium fungus + -sporin = spore-derived antibiotic suffix",
    mnemonic: "octopus in 1st gen Lex shirt, wearing a FEZ",
    aliases: [
      "cephalosporin",
      "cefazolin",
      "ceftriaxone",
      "cefepime",
      "cefotaxime",
      "ceftazidime",
    ],
    drugClass: "β-lactam antibiotic (cephalosporin)",
    mechanism:
      "Bind PBPs and inhibit peptidoglycan cross-linking → bactericidal; generations differ in Gram-negative vs Gram-positive spectrum and β-lactamase stability.",
    indications: [
      "Skin/soft tissue, respiratory, urinary, and bloodstream infections (generation-dependent)",
      "Surgical prophylaxis (cefazolin)",
      "Meningitis (ceftriaxone/cefotaxime)",
      "Pseudomonas infections (ceftazidime, cefepime)",
    ],
    adverseEffects: [
      "Hypersensitivity (cross-reactivity with penicillins ~1–2% for anaphylaxis)",
      "Diarrhea, C. difficile colitis",
      "Ceftriaxone: biliary sludging, displace bilirubin from albumin (kernicterus risk in neonates)",
    ],
    boardsPearls: [
      "1st gen (cefazolin): Gram+ cocci; 3rd gen (ceftriaxone): broad Gram−, crosses BBB; 4th/5th gen: Pseudomonas coverage",
      "~1–2% cross-reactivity with penicillin anaphylaxis — higher cross-reactivity if similar R-group",
      "Ceftriaxone displaces bilirubin — avoid in hyperbilirubinemic neonates",
      "Peds: ceftriaxone for meningitis and serious infections; kernicterus caution in neonates",
    ],
  },
  {
    id: "metronidazole",
    name: "Metronidazole",
    etymology:
      "metro- = nitroimidazole naming element + nitro = NO2 group + imidazole = azole ring",
    mnemonic: "METRO",
    aliases: ["metronidazole", "flagyl"],
    drugClass: "Nitroimidazole antibiotic / antiprotozoal",
    mechanism:
      "Reduced nitro group forms toxic free radicals → DNA strand breakage → bactericidal against anaerobes and antiprotozoal activity.",
    indications: [
      "Anaerobic infections (Bacteroides, Clostridium, intra-abdominal abscess)",
      "C. difficile colitis (oral)",
      "Trichomoniasis, giardiasis, amebiasis",
      "Bacterial vaginosis",
      "H. pylori eradication",
    ],
    adverseEffects: [
      "Metallic taste, nausea, disulfiram-like reaction with alcohol",
      "Peripheral neuropathy (prolonged use)",
      "Dark urine (benign metabolite)",
    ],
    boardsPearls: [
      "Covers anaerobes below diaphragm — classic with fluoroquinolone for diverticulitis",
      "Disulfiram-like reaction with alcohol — counsel patients",
      "Oral formulation treats C. difficile (not IV — IV does not reach colonic lumen)",
      "Peds: used for giardiasis and anaerobic infections; same alcohol interaction",
    ],
  },
  {
    id: "paromomycin",
    name: "Paromomycin",
    etymology:
      "para- + mycin = aminoglycoside antibiotic suffix — aminoglycoside derived from Streptomyces riomosus; oral non-absorbed luminal antiprotozoal agent",
    mnemonic: "PAIR of MICE holding a SAI (for aminoglycoSIde)",
    aliases: ["paromomycin", "paromomycin sulfate", "humatin", "aminosidine"],
    drugClass: "Aminoglycoside antiprotozoal (oral luminal agent)",
    mechanism:
      "Aminoglycoside that binds bacterial/protozoal 30S ribosomal subunit → inhibits protein synthesis — when given orally, minimal systemic absorption → acts locally in intestinal lumen to eradicate luminal cyst forms of Entamoeba histolytica; IM formulation used for visceral leishmaniasis.",
    indications: [
      "Amebiasis — luminal agent after metronidazole/tinidazole for tissue invasion ( eradicates cyst carriage in gut)",
      "Visceral leishmaniasis — parenteral paromomycin (regional protocols; alternative/combination therapy)",
      "Cryptosporidiosis — off-label/adjunct in immunocompromised hosts (limited efficacy)",
      "Intestinal tapeworm (Diphyllobothrium) — luminal treatment",
    ],
    adverseEffects: [
      "Oral — GI upset, nausea, diarrhea (minimal systemic toxicity due to poor absorption)",
      "Parenteral — nephrotoxicity and ototoxicity (aminoglycoside class effects)",
      "Malabsorption with prolonged oral use (rare)",
    ],
    boardsPearls: [
      "Amebiasis treatment: metronidazole (tissue) + paromomycin or iodoquinol (luminal cysts)",
      "Oral paromomycin — non-absorbed luminal agent; does not treat liver abscess alone",
      "Aminoglycoside class — 30S ribosomal inhibitor",
      "Metronidazole alone does not eradicate intestinal cyst carriage — add luminal agent",
      "vs Metronidazole — metronidazole for invasive/tissue amebiasis; paromomycin for luminal cysts",
      "vs Iodoquinol — alternative luminal amebicide",
      "Parenteral paromomycin — visceral leishmaniasis (less US boards focus than amebiasis)",
    ],
    pediatrics:
      "Pediatric amebiasis after metronidazole requires luminal agent (paromomycin or iodoquinol) to prevent relapse and transmission. Weight-based oral dosing; poor absorption limits systemic aminoglycoside toxicity with oral use.",
  },
  {
    id: "azithromycin",
    name: "Azithromycin",
    etymology:
      "aza- = nitrogen insertion + erythromycin parent + -mycin = antibiotic suffix",
    mnemonic: "Azeez Ansari holding a crow for maCROlide; birds A-Z",
    aliases: [
      "azithromycin",
      "zithromax",
      "z-pack",
      "macrolide",
      "erythromycin",
      "clarithromycin",
    ],
    drugClass: "Macrolide antibiotic",
    mechanism:
      "Binds 50S ribosomal subunit → blocks translocation → bacteriostatic; also inhibits CYP3A4 (especially erythromycin and clarithromycin).",
    indications: [
      "Community-acquired pneumonia (atypical coverage: Mycoplasma, Chlamydia, Legionella)",
      "Strep pharyngitis (penicillin allergy)",
      "MAC prophylaxis and treatment (with ethambutol)",
      "Chlamydia trachomatis",
    ],
    adverseEffects: [
      "GI upset (erythromycin worst; azithromycin better tolerated)",
      "QT prolongation → torsades de pointes",
      "Cholestatic hepatitis (especially erythromycin estolate)",
      "Acute generalized exanthematous pustulosis (rare)",
    ],
    boardsPearls: [
      "Atypical pneumonia coverage — Mycoplasma, Chlamydia, Legionella",
      "QT prolongation — avoid with other QT-prolonging drugs and in congenital long QT",
      "Azithromycin has minimal CYP inhibition vs clarithromycin/erythromycin",
      "Peds: azithromycin for otitis media and atypical pneumonia; same QT caution",
    ],
  },
  {
    id: "clindamycin",
    name: "Clindamycin",
    etymology:
      "clindamycin = chlorine-substituted lincomycin analog + -mycin = antibiotic suffix — semisynthetic derivative of lincomycin",
    mnemonic: "keep the gym machine CLEAN (in the gym)",
    aliases: [
      "clindamycin",
      "clindamycin phosphate",
      "clindamycin hcl",
      "cleocin",
      "lincomycin derivative",
    ],
    drugClass: "Lincosamide antibiotic",
    mechanism:
      "Binds 50S ribosomal subunit → blocks translocation (peptidyl transfer) → bacteriostatic against most organisms; bactericidal against some streptococci and anaerobes at high concentrations.",
    indications: [
      "Anaerobic infections above diaphragm — oral cavity, aspiration pneumonia, lung abscess",
      "Skin and soft tissue infections including community-acquired MRSA (with incision and drainage)",
      "Penicillin-allergic alternative for streptococcal and staphylococcal infections",
      "Toxic shock syndrome and necrotizing fasciitis — adjunct to penicillin (↓ toxin production)",
      "Bacterial vaginosis (intravaginal or oral)",
      "Toxoplasma gondii (with pyrimethamine) in sulfa-allergic patients",
      "Malaria (with quinine) for severe disease",
    ],
    adverseEffects: [
      "Antibiotic-associated diarrhea and C. difficile colitis — major risk; disrupts colonic flora",
      "Pseudomembranous colitis (C. difficile toxin)",
      "Nausea, vomiting, metallic taste",
      "Maculopapular rash (especially in HIV)",
      "C. diff risk higher than many antibiotics — clindamycin classically cited on boards",
    ],
    boardsPearls: [
      "50S ribosomal inhibitor — blocks translocation (like macrolides/chloramphenicol/linezolid site)",
      "Covers anaerobes above diaphragm — aspiration, oral abscess, lung abscess",
      "vs metronidazole — metronidazole preferred for anaerobes below diaphragm (Bacteroides in abdomen)",
      "Classic C. difficile risk factor — broad-spectrum antibiotic disrupts bowel flora",
      "Penicillin + clindamycin for toxic shock / necrotizing fasciitis — clindamycin ↓ toxin synthesis",
      "Community MRSA SSTI — clindamycin or TMP-SMX after drainage (check local resistance/D-test)",
      "vs macrolides — both 50S; clindamycin better anaerobic coverage; macrolides better atypicals",
      "Oral and IV formulations; good bone penetration",
    ],
    pediatrics:
      "Used for pediatric SSTI with MRSA, peritonsillar abscess, and penicillin-allergic streptococcal infections. C. difficile risk applies to children on clindamycin. D-test checks inducible clindamycin resistance in erythromycin-resistant S. aureus.",
  },
  {
    id: "chloramphenicol",
    name: "Chloramphenicol",
    etymology:
      "chlor- = chlorine + amphenicol = nitrophenol-aminoprolanediol antibiotic scaffold — broad-spectrum bacteriostatic antibiotic isolated from Streptomyces venezuelae",
    mnemonic: "CHLORinated pool",
    aliases: [
      "chloramphenicol",
      "chloromycetin",
      "chloramphenicol sodium succinate",
    ],
    drugClass: "Amphenicol antibiotic (50S ribosomal inhibitor)",
    mechanism:
      "Binds 50S ribosomal subunit → inhibits peptidyltransferase (peptidyl transfer) → bacteriostatic against most aerobic and anaerobic bacteria; excellent CNS penetration and oral bioavailability.",
    indications: [
      "Historically: typhoid fever (Salmonella typhi), meningitis (H. influenzae, N. meningitidis, S. pneumoniae) in resource-limited settings",
      "Rickettsial infections (e.g., Rocky Mountain spotted fever) when doxycycline contraindicated",
      "Topical ophthalmic chloramphenicol — bacterial conjunctivitis",
      "Largely replaced by safer alternatives in developed countries",
    ],
    adverseEffects: [
      "Gray baby syndrome — neonates lack UDP-glucuronosyltransferase → accumulation → cardiovascular collapse, cyanosis, vomiting (dose-related in infants)",
      "Aplastic anemia — rare, idiosyncratic, dose-independent, often irreversible",
      "Reversible dose-related bone marrow suppression (reticulocytopenia, anemia)",
      "Optic neuritis with prolonged systemic use",
      "Drug interactions via CYP inhibition (less prominent than azoles)",
    ],
    boardsPearls: [
      "50S ribosomal inhibitor — inhibits peptidyltransferase (like clindamycin/macrolides/linezolid site)",
      "Gray baby syndrome — neonates cannot conjugate chloramphenicol → cardiovascular collapse",
      "Aplastic anemia — rare idiosyncratic fatal reaction; major reason for limited systemic use",
      "Excellent CNS penetration — historically meningitis coverage (H. flu, meningococcus)",
      "vs tetracyclines — both broad spectrum; tetracyclines contraindicated in pregnancy/children; chloramphenicol causes gray baby syndrome in neonates",
      "vs linezolid — both 50S; linezolid for MRSA/VRE pneumonia; chloramphenicol largely obsolete systemically",
      "Topical ophthalmic form still used — systemic form is boards toxicity focus",
    ],
    pediatrics:
      "Contraindicated in neonates and young infants due to gray baby syndrome (immature glucuronidation). Aplastic anemia risk applies to all ages. Use safer alternatives (ceftriaxone for meningitis, doxycycline for rickettsiae in older children) when available.",
  },
  {
    id: "ciprofloxacin",
    name: "Ciprofloxacin",
    etymology:
      "cyclopropyl = three-carbon ring + fluoro = fluorine + -oxacin = fluoroquinolone suffix",
    mnemonic:
      "flowers = fluoroquinolone; “fluoroquinolones hurt attachments to your bones” → tendons/cartilage.",
    aliases: [
      "ciprofloxacin",
      "cipro",
      "fluoroquinolone",
      "levofloxacin",
      "moxifloxacin",
    ],
    drugClass: "Fluoroquinolone antibiotic",
    mechanism:
      "Inhibits DNA gyrase (topoisomerase II) and topoisomerase IV → prevents DNA supercoiling and replication → bactericidal.",
    indications: [
      "Complicated urinary tract infections and pyelonephritis",
      "Prostatitis",
      "GI infections (Salmonella, Shigella, travelers' diarrhea)",
      "Bone/joint infections (selected cases)",
      "Pseudomonas aeruginosa infections",
    ],
    adverseEffects: [
      "Tendon rupture (especially Achilles; ↑ risk with steroids)",
      "QT prolongation",
      "CNS effects (seizures, confusion — especially with NSAIDs/theophylline)",
      "Cartilage damage in children (avoid in growing patients)",
      "Glucose dysregulation (hypo- and hyperglycemia)",
    ],
    boardsPearls: [
      "DNA gyrase inhibitor — excellent Gram-negative coverage including Pseudomonas",
      "Avoid in children and pregnancy (cartilage toxicity)",
      "Tendon rupture — avoid in athletes and with concurrent corticosteroids",
      "Ciprofloxacin chelates cations (Ca²⁺, Fe²⁺) — ↓ absorption if taken together",
      "Peds: generally avoided due to cartilage toxicity; reserved for serious multidrug-resistant infections",
    ],
  },
  {
    id: "doxycycline",
    name: "Doxycycline",
    etymology:
      "doxy- = oxygen-modified tetracycline naming element + -cycline = tetracycline antibiotic suffix",
    aliases: ["doxycycline", "vibramycin", "doryx"],
    drugClass: "Tetracycline antibiotic",
    mechanism:
      "Binds 30S ribosomal subunit → blocks aminoacyl-tRNA attachment → bacteriostatic; also inhibits matrix metalloproteinases.",
    indications: [
      "Atypical pneumonia (Mycoplasma, Chlamydia)",
      "Lyme disease, Rocky Mountain spotted fever, ehrlichiosis",
      "Acne vulgaris",
      "Malaria prophylaxis",
      "Chlamydia, rickettsial diseases",
    ],
    adverseEffects: [
      "Photosensitivity",
      "GI upset, esophageal ulceration (take upright with water)",
      "Teeth discoloration and enamel hypoplasia in children",
      "Inhibited bone growth in children",
      "Pseudotumor cerebri (benign intracranial hypertension)",
    ],
    boardsPearls: [
      "Contraindicated in pregnancy and children <8 (teeth discoloration, bone growth inhibition)",
      "First-line for Lyme disease, RMSF, and atypical pneumonia",
      "Photosensitivity — sun protection counseling",
      "vs minocycline — doxycycline less vestibular toxicity and pigmentation",
      "Peds: avoid <8 years; used for RMSF in children when benefit outweighs risk",
    ],
  },
  {
    id: "isoniazid",
    name: "Isoniazid",
    etymology: "iso-nicotinic acid hydrazide = INH chemical origin",
    mnemonic: "Isolated ranger in the 4x team RIPE",
    aliases: ["isoniazid", "inh"],
    drugClass: "Antitubercular agent",
    mechanism:
      "Prodrug activated by mycobacterial catalase-peroxidase (KatG) to an acyl radical → inhibits enoyl-ACP reductase (InhA) in FAS-II mycolic acid synthesis → disrupts mycobacterial cell wall → bactericidal against actively dividing M. tuberculosis.",
    indications: [
      "Active tuberculosis (RIPE regimen)",
      "Latent tuberculosis infection (LTBI)",
    ],
    adverseEffects: [
      "Hepatotoxicity (monitor LFTs)",
      "Peripheral neuropathy (↓ pyridoxine/B6) — prevent with pyridoxine supplementation",
      "Drug-induced lupus (anti-histone antibodies)",
      "Seizures (especially with overdose or slow acetylators)",
    ],
    boardsPearls: [
      "RIPE: Rifampin, Isoniazid, Pyrazinamide, Ethambutol — first-line active TB",
      "Always give pyridoxine (vitamin B6) with INH to prevent neuropathy",
      "Hepatotoxicity — monitor transaminases; stop if symptomatic hepatitis",
      "Peds: same RIPE regimen; pyridoxine supplementation essential in children",
    ],
  },
  {
    id: "pyrazinamide",
    name: "Pyrazinamide",
    etymology:
      "pyrazine = six-membered nitrogen heterocycle + amide = -CONH₂ group — nicotinamide analog prodrug converted to pyrazinoic acid, active against M. tuberculosis in acidic intracellular environments",
    mnemonic: "the PYRO in the 4x team RIPE",
    aliases: ["pyrazinamide", "pza", "pyrazinamid"],
    drugClass: "Antitubercular agent",
    mechanism:
      "Prodrug converted to pyrazinoic acid — accumulates in acidic phagosomes where M. tuberculosis replicates → disrupts membrane potential and fatty acid synthesis in low-pH environment → bactericidal against semidormant intracellular bacilli; exact target incompletely defined on Step 1 (focus on acidic pH requirement).",
    indications: [
      "Active tuberculosis — RIPE regimen (first 2 months of standard therapy)",
      "Shortens duration of TB treatment when combined with rifampin, isoniazid, ethambutol",
    ],
    adverseEffects: [
      "Hyperuricemia and gout flares (↓ uric acid excretion)",
      "Hepatotoxicity — monitor LFTs with other RIPE drugs",
      "Arthralgia from hyperuricemia",
      "Nausea, vomiting, malaise",
    ],
    boardsPearls: [
      "RIPE: Pyrazinamide = P — first 2 months of active TB therapy",
      "Works best in acidic environment — intracellular phagosome where TB survives",
      "Hyperuricemia is classic adverse effect — may cause arthralgia/gout",
      "vs isoniazid — INH needs KatG activation, targets mycolic acid; PZA needs acidic pH",
      "vs ethambutol — ethambutol inhibits arabinosyltransferase; optic neuritis not hyperuricemia",
      "Hepatotoxicity additive with INH and rifampin — monitor transaminases",
      "Peds: included in pediatric RIPE; hyperuricemia and hepatotoxicity monitoring same principles",
    ],
  },
  {
    id: "ethambutol",
    name: "Ethambutol",
    etymology:
      "ethyl + butane + -ol = alcohol suffix — synthetic ethylenediamine-derived antimycobacterial that inhibits arabinogalactan assembly in the mycobacterial cell wall",
    mnemonic: "ETHEL the horse whisperer in the 4x team RIPE",
    aliases: ["ethambutol", "emb", "myambutol"],
    drugClass: "Antitubercular agent",
    mechanism:
      "Inhibits mycobacterial arabinosyltransferases (EmbA, EmbB, EmbC) → blocks polymerization of arabinose into arabinogalactan component of cell wall → prevents attachment of mycolic acids to peptidoglycan → bacteriostatic against M. tuberculosis.",
    indications: [
      "Active tuberculosis (RIPE regimen)",
      "Mycobacterium avium complex (MAC) treatment — combined with macrolide",
      "Prevents emergence of resistance when combined with other TB drugs",
    ],
    adverseEffects: [
      "Optic neuritis — decreased visual acuity, red-green color blindness (reversible if caught early)",
      "Peripheral neuropathy (less common than INH)",
      "Hyperuricemia (less prominent than pyrazinamide)",
      "Hepatotoxicity (usually mild)",
    ],
    boardsPearls: [
      "RIPE: Ethambutol = E — check color vision and visual acuity before and during therapy",
      "Optic neuritis — red-green color discrimination loss is classic boards adverse effect",
      "Inhibits arabinosyltransferase → arabinogalactan wall assembly blocked",
      "vs isoniazid — INH targets mycolic acid (InhA/KatG); ethambutol targets arabinogalactan",
      "vs pyrazinamide — PZA hyperuricemia/hepatotoxicity; ethambutol optic toxicity",
      "Resistance — embB mutations common",
      "Peds: use in pediatric RIPE when visual monitoring feasible; optic toxicity still requires screening",
    ],
  },
  {
    id: "rifampin",
    name: "Rifampin",
    etymology:
      "rifamycin = ansamycin antibiotic parent + -pin = piperazine-related derivative",
    mnemonic: "Rifle shooter in the 4x team RIPE",
    aliases: ["rifampin", "rifampicin", "rifadin"],
    drugClass: "Antitubercular agent / RNA polymerase inhibitor",
    mechanism:
      "Inhibits bacterial DNA-dependent RNA polymerase → blocks mRNA synthesis → bactericidal against M. tuberculosis and some Gram-positive organisms.",
    indications: [
      "Active tuberculosis (RIPE regimen)",
      "Latent TB (alternative regimen)",
      "Meningococcal and H. influenzae prophylaxis",
      "Staphylococcal prosthetic valve endocarditis (with β-lactam)",
    ],
    adverseEffects: [
      "Orange-red discoloration of body fluids (urine, tears, sweat)",
      "Hepatotoxicity",
      "Potent CYP450 inducer → many drug interactions (OCPs, warfarin, protease inhibitors)",
      "Flu-like syndrome (intermittent dosing)",
    ],
    boardsPearls: [
      "Potent CYP inducer — ↓ levels of many drugs including OCPs (pregnancy risk)",
      "Orange body fluids are harmless but classic boards detail",
      "Part of RIPE for active TB; also used for latent TB (with INH or alone)",
      "Peds: same RIPE regimen; orange secretions; CYP induction affects pediatric drug levels too",
    ],
  },
  {
    id: "clofazimine",
    name: "Clofazimine",
    etymology:
      "clo- (proprietary stem) + fazi- (phenazine dye) + -mine = chemical suffix — riminophenazine dye with antimycobacterial and anti-inflammatory activity",
    mnemonic: "CLOTH wearing bandit in Arizona",
    aliases: ["clofazimine", "lamprene", "clofazimine leprosy"],
    drugClass: "Antimycobacterial agent (riminophenazine)",
    mechanism:
      "Lipophilic riminophenazine dye that accumulates in macrophages and mycobacterial membranes → binds mycobacterial DNA and disrupts membrane integrity; also has anti-inflammatory and anti-TNF properties — bacteriostatic against Mycobacterium leprae and activity against some nontuberculous mycobacteria.",
    indications: [
      "Multibacillary leprosy — component of WHO multidrug therapy with rifampin and dapsone",
      "Erythema nodosum leprosum (ENL) — anti-inflammatory effect",
      "Nontuberculous mycobacterial infections (e.g., M. avium complex) in some regimens",
      "Multidrug-resistant tuberculosis (MDR-TB) — salvage regimens",
    ],
    adverseEffects: [
      "Skin discoloration — pink-brown to blackish pigmentation (classic, reversible slowly)",
      "Ichthyosis and dry skin",
      "GI upset, abdominal pain",
      "QT interval prolongation (rare)",
      "Crystal deposition in tissues with prolonged use",
    ],
    boardsPearls: [
      "Leprosy MDT: rifampin + dapsone + clofazimine (multibacillary); clofazimine optional in paucibacillary regimens",
      "Clofazimine = skin discoloration (pink-brown-black) — boards classic side effect",
      "M. leprae cannot be cultured in vitro — treat clinically with multidrug therapy",
      "vs dapsone — dapsone causes hemolytic anemia/G6PD risk; clofazimine causes pigmentation",
      "vs rifampin — rifampin orange fluids + CYP inducer; clofazimine skin dye deposition",
      "ENL (type 2 leprosy reaction) — clofazimine has anti-inflammatory benefit",
    ],
  },
  {
    id: "rifaximin",
    name: "Rifaximin",
    etymology:
      "rifamycin derivative + -ximin proprietary suffix — non-absorbed oral antibiotic",
    mnemonic:
      "Fisherman removing fish (poorly absorbed antibiotic working locally in the gut).",
    aliases: [
      "rifaximin",
      "xifaxan",
      "rifaximin tablet",
      "rifaximin 550",
      "rifaximin 550 mg",
    ],
    drugClass: "Non-absorbed oral antibiotic (rifamycin)",
    mechanism:
      "Rifamycin derivative that acts locally in the GI lumen with minimal systemic absorption (<0.4%) → inhibits bacterial RNA polymerase → ↓ ammonia-producing colonic bacteria (hepatic encephalopathy) and alters gut flora (IBS-D, traveler's diarrhea) without significant bloodstream levels.",
    indications: [
      "Hepatic encephalopathy prevention and treatment (with lactulose)",
      "Irritable bowel syndrome with diarrhea (IBS-D)",
      "Traveler's diarrhea caused by noninvasive Escherichia coli",
    ],
    adverseEffects: [
      "Generally well tolerated — nausea, abdominal pain, flatulence",
      "Peripheral edema (reported in HE trials)",
      "Low systemic absorption limits traditional antibiotic toxicities (ototoxicity, nephrotoxicity)",
      "C. difficile risk lower than broad-spectrum systemic antibiotics but not zero",
    ],
    boardsPearls: [
      "Rifaximin — minimal absorption; acts in gut lumen only",
      "Hepatic encephalopathy — lactulose + rifaximin ↓ ammonia-producing gut bacteria",
      "Mechanism in HE: ↓ colonic urease-producing flora → ↓ NH₃ absorption → ↓ hyperammonemia",
      "vs lactulose — rifaximin is antibiotic; lactulose acidifies colon and traps NH₃ as NH₄⁺",
      "vs neomycin (historical HE) — rifaximin better tolerated, less ototoxicity/nephrotoxicity",
      "IBS-D — reduces bloating and diarrhea; gut flora modulation (SIBO-related mechanism on boards)",
      "Traveler's diarrhea — noninvasive E. coli; NOT for invasive dysentery (fever, blood, tenesmus)",
      "Poor systemic absorption — no dose adjustment for liver disease; does not treat systemic infection",
    ],
  },
  {
    id: "acyclovir",
    name: "Acyclovir",
    etymology:
      "a- = without + cyclo = ring + vir = virus; acyclic antiviral nucleoside",
    aliases: ["acyclovir", "acycloguanosine", "zovirax"],
    drugClass: "Antiviral (guanosine analog)",
    mechanism:
      "Phosphorylated by viral thymidine kinase (HSV/VZV) then cellular kinases → acyclovir triphosphate competitively inhibits viral DNA polymerase and causes chain termination.",
    indications: [
      "Herpes simplex virus (oral/genital mucocutaneous)",
      "Varicella-zoster virus (chickenpox, shingles)",
      "HSV encephalitis (IV)",
      "Herpes keratitis",
    ],
    adverseEffects: [
      "Nausea, headache",
      "Nephrotoxicity and crystalluria (IV — adequate hydration)",
      "Neurotoxicity (confusion, tremor — especially in renal failure)",
    ],
    boardsPearls: [
      "Requires viral thymidine kinase for activation — selective for HSV/VZV-infected cells",
      "IV acyclovir: hydrate well to prevent crystalline nephropathy",
      "Ganciclovir used for CMV (requires viral kinase UL97)",
      "Peds: oral acyclovir for varicella in immunocompromised or severe disease; weight-based IV dosing",
    ],
  },
  {
    id: "ganciclovir",
    name: "Ganciclovir",
    etymology:
      "gan- = guanine-based + ciclo = ring + vir = virus — acyclic guanosine antiviral analog",
    mnemonic: "reCYCLING CAN in CMV MEGA market",
    aliases: [
      "ganciclovir",
      "ganciclovir sodium",
      "cytovene",
      "valganciclovir",
    ],
    drugClass: "Antiviral (guanosine analog)",
    mechanism:
      "Phosphorylated by viral UL97 kinase (CMV) then cellular kinases → ganciclovir triphosphate inhibits viral DNA polymerase and causes chain termination; preferentially active in CMV-infected cells.",
    indications: [
      "CMV retinitis in AIDS (often induction then maintenance)",
      "CMV disease in solid organ and hematopoietic stem cell transplant recipients",
      "Congenital CMV with symptomatic CNS/hearing involvement (valganciclovir — specialist-guided)",
      "Severe CMV colitis/esophagitis in immunocompromised hosts",
    ],
    adverseEffects: [
      "Myelosuppression — neutropenia, anemia, thrombocytopenia (dose-limiting)",
      "Nephrotoxicity (IV — hydrate, adjust for renal function)",
      "Fever, headache, GI upset",
      "Teratogenic — avoid in pregnancy unless benefit clearly outweighs risk",
    ],
    boardsPearls: [
      "CMV drug — requires viral UL97 kinase (not HSV thymidine kinase like acyclovir)",
      "Myelosuppression is hallmark toxicity — monitor CBC; worse than acyclovir",
      "Valganciclovir = oral prodrug of ganciclovir for maintenance therapy",
      "Ganciclovir-resistant CMV retinitis → foscarnet or cidofovir",
      "vs acyclovir — acyclovir for HSV/VZV; ganciclovir for CMV",
      "Peds: congenital CMV with CNS involvement may receive valganciclovir to improve hearing outcomes; myelosuppression monitoring essential",
    ],
  },
  {
    id: "antiretroviral",
    name: "Antiretroviral",
    etymology:
      "anti- = against + Latin retro = backward + virus + -al = relating to — drug that inhibits HIV (or other retrovirus) replication at a defined step of the viral life cycle",
    aliases: [
      "antiretroviral",
      "antiretroviral drug",
      "antiretroviral agent",
      "antiretroviral medication",
      "arv",
      "anti retroviral",
      "anti-retroviral",
      "hiv antiretroviral",
    ],
    drugClass: "HIV antiretroviral agents (multiple mechanistic subclasses)",
    mechanism:
      "Class-dependent inhibition of HIV replication — NRTIs/NNRTIs block reverse transcriptase; PIs block viral protease maturation; INSTIs block integrase-mediated proviral DNA insertion; entry inhibitors block fusion (enfuvirtide) or CCR5 coreceptor (maraviroc); combination of ≥2 classes suppresses replication and delays resistance.",
    indications: [
      "HIV-1 infection — lifelong combination therapy (ART) for all persons with HIV",
      "HIV post-exposure prophylaxis (PEP) — short multi-drug course after high-risk exposure",
      "HIV pre-exposure prophylaxis (PrEP) — tenofovir/emtricitabine in high-risk seronegative individuals",
      "Perinatal prophylaxis — maternal ART + infant zidovudine (or expanded regimen) to prevent vertical transmission",
    ],
    adverseEffects: [
      "Class-specific toxicities — NRTI mitochondrial toxicity (lactic acidosis, neuropathy, lipodystrophy with older agents); PI metabolic effects (hyperglycemia, dyslipidemia, lipodystrophy); NNRTI rash and CNS effects (efavirenz); INSTIs generally well tolerated (weight gain reported)",
      "Immune reconstitution inflammatory syndrome (IRIS) after starting ART",
      "Drug–drug interactions — CYP3A4 (PIs, efavirenz), renal/bone effects (tenofovir)",
      "Adherence lapses → resistance mutations (e.g., M184V, K103N)",
    ],
    boardsPearls: [
      "Antiretroviral = any HIV drug class; always use combination therapy — never monotherapy",
      "NRTI — nucleoside/nucleotide RT inhibitors; chain terminators (tenofovir, emtricitabine, zidovudine)",
      "NNRTI — non-nucleoside RT inhibitors; efavirenz CNS toxicity and teratogenicity",
      "PI — protease inhibitors; ritonavir boosting; hyperbilirubinemia with atazanavir",
      "INSTI — integrase inhibitors (dolutegravir, bictegravir); common modern first-line backbone partner",
      "Entry inhibitors — enfuvirtide (fusion), maraviroc (CCR5 antagonist; requires tropism testing)",
      "Undetectable viral load on ART → U=U (untransmittable sexually)",
      "vs antiretroviral therapy (ART) — ART is the treatment strategy/regimen; antiretroviral is the drug agent",
      "CD4 <200 → PCP prophylaxis until immune reconstitution",
    ],
  },
  {
    id: "nrti",
    name: "NRTI",
    etymology:
      "nucleoside/nucleotide + reverse transcriptase + inhibitor — antiretroviral drug class whose members are phosphorylated to active triphosphate analogs that terminate HIV DNA chain elongation",
    aliases: [
      "nrti",
      "nrtis",
      "nucleoside reverse transcriptase inhibitor",
      "nucleoside reverse transcriptase inhibitors",
      "nucleotide reverse transcriptase inhibitor",
      "nucleotide reverse transcriptase inhibitors",
      "nucleoside analog reverse transcriptase inhibitor",
      "nrti class",
      "hiv nrti",
    ],
    drugClass: "HIV antiretroviral drug class (nucleoside/nucleotide reverse transcriptase inhibitors)",
    mechanism:
      "Nucleoside or nucleotide analogs competitively incorporated into proviral DNA by HIV reverse transcriptase → chain termination because analogs lack 3′-hydroxyl group; require intracellular phosphorylation (three steps for nucleosides, two for tenofovir nucleotide) to active triphosphate form.",
    indications: [
      "HIV-1 infection — dual-NRTI backbone in all combination ART regimens",
      "HIV PrEP — tenofovir + emtricitabine in high-risk seronegative individuals",
      "Perinatal HIV prophylaxis — zidovudine historically central to preventing vertical transmission",
      "Chronic hepatitis B — lamivudine, emtricitabine, tenofovir (HBV polymerase inhibition)",
    ],
    adverseEffects: [
      "Mitochondrial toxicity — inhibits mitochondrial DNA polymerase γ → lactic acidosis, hepatic steatosis, peripheral neuropathy, myopathy (class effect; worse with older agents)",
      "Bone marrow suppression — zidovudine (anemia, neutropenia)",
      "Renal and bone toxicity — tenofovir disoproxil fumarate (TDF)",
      "Hypersensitivity — abacavir (HLA-B*5701 testing required)",
      "Pancreatitis — didanosine, stavudine (older agents)",
      "Lipodystrophy — stavudine, zidovudine (historical)",
    ],
    boardsPearls: [
      "NRTI suffix -vudine (zidovudine, lamivudine, emtricitabine, abacavir) and -fovir for tenofovir (nucleotide)",
      "Chain terminators at reverse transcriptase — always combine ≥2 drug classes, never NRTI monotherapy",
      "M184V mutation — lamivudine/emtricitabine resistance; retains partial activity",
      "Zidovudine (AZT) — thymidine analog; myelosuppression; perinatal prophylaxis",
      "Lamivudine (3TC) and emtricitabine (FTC) — cytosine analogs; cross-resistance",
      "Tenofovir — nucleotide analog; PrEP with emtricitabine; renal/bone effects with TDF",
      "Abacavir — test HLA-B*5701 before use; hypersensitivity if positive",
      "vs NNRTIs — NRTIs are nucleoside analogs requiring phosphorylation; NNRTIs bind RT allosterically",
      "vs tenofovir alone — NRTI is the class; tenofovir is a nucleotide member of the class",
    ],
    distinguishFrom: [
      "NNRTIs — non-nucleoside allosteric RT inhibitors (efavirenz, rilpivirine); no phosphorylation required",
      "Protease inhibitors — block viral maturation cleavage, not reverse transcription",
      "INSTIs — block integrase strand transfer, not RT",
      "Nucleotide vs nucleoside — tenofovir is nucleotide (fewer phosphorylation steps); most NRTIs are nucleosides",
      "Antiretroviral (general) — umbrella class including NRTIs, NNRTIs, PIs, INSTIs, entry inhibitors",
    ],
  },
  {
    id: "atazanavir",
    name: "Atazanavir",
    etymology:
      "ata- = azapeptide protease inhibitor naming element + -navir = HIV protease inhibitor suffix",
    aliases: [
      "atazanavir",
      "atazanavir sulfate",
      "reyataz",
      "atazanavir boosted",
      "ritonavir-boosted atazanavir",
    ],
    drugClass: "HIV protease inhibitor (PI)",
    mechanism:
      "Competitively inhibits HIV-1 aspartyl protease → prevents cleavage of gag-pol polyprotein → release of immature, noninfectious viral particles; typically boosted with ritonavir (CYP3A4 inhibition) to ↑ drug levels.",
    indications: [
      "HIV-1 infection — component of combination antiretroviral therapy (ART)",
      "Often combined with 2 NRTIs (e.g., tenofovir + emtricitabine) in boosted PI regimens",
    ],
    adverseEffects: [
      "Indirect hyperbilirubinemia (reversible jaundice/scleral icterus — UGT1A1 inhibition)",
      "PR interval prolongation — caution with other QT/PR-prolonging drugs",
      "Nephrolithiasis (crystalluria)",
      "Hyperglycemia and lipodystrophy (class effect of PIs)",
      "Rash",
    ],
    boardsPearls: [
      "PI — blocks HIV protease; requires boosting with ritonavir for adequate levels",
      "Reversible hyperbilirubinemia without liver failure — classic atazanavir finding",
      "Take with food — ↑ absorption",
      "CYP3A4 substrate — many drug interactions (statins, PDE-5 inhibitors, some antiarrhythmics)",
      "vs NNRTIs/INSTIs — PIs have more metabolic/GI side effects and CYP interactions",
      "Never use PI monotherapy — resistance develops rapidly",
    ],
  },
  {
    id: "efavirenz",
    name: "Efavirenz",
    etymology:
      "ef- = benzoxazinone NNRTI naming element + -vir + -enz = HIV reverse transcriptase inhibitor suffix",
    mnemonic: "Queen ELFavirenz in the nevirapine elf forest",
    aliases: ["efavirenz", "efv", "sustiva", "stocrin"],
    drugClass: "HIV non-nucleoside reverse transcriptase inhibitor (NNRTI)",
    mechanism:
      "Noncompetitive allosteric inhibitor of HIV-1 reverse transcriptase → blocks RNA-dependent and DNA-dependent DNA polymerase activity → prevents viral DNA synthesis; does not require phosphorylation (unlike NRTIs).",
    indications: [
      "HIV-1 infection — component of combination ART (historically with tenofovir/emtricitabine)",
      "Less preferred first-line now due to CNS toxicity and teratogenicity; still boards-relevant",
    ],
    adverseEffects: [
      "CNS effects — vivid dreams, insomnia, dizziness, depression, impaired concentration",
      "Rash (can be severe — Stevens-Johnson)",
      "Hepatotoxicity",
      "Teratogenic — neural tube defect risk; avoid in pregnancy when alternatives exist",
      "↑ serum lipids",
    ],
    boardsPearls: [
      "NNRTI — binds RT allosterically; no phosphorylation needed",
      "CNS side effects (vivid dreams) — classic efavirenz toxicity",
      "Teratogenic — avoid in first trimester/pregnancy when possible",
      "Potent CYP3A4 inducer — ↓ levels of many co-medications (PIs, methadone, hormonal contraceptives)",
      "Single mutation (K103N) can confer high-level class resistance — never monotherapy",
      "vs NRTIs — NNRTIs are not nucleoside analogs; different resistance profile",
    ],
  },
  {
    id: "enfuvirtide",
    name: "Enfuvirtide",
    etymology:
      "en- + fu- + virtide = fusion inhibitor peptide derived from gp41 heptad repeat sequence",
    mnemonic:
      "guard on wall blocking fusion hooks using a shield made of VIRTUE and TIDE",
    aliases: [
      "enfuvirtide",
      "t-20",
      "fuzeon",
      "hiv fusion inhibitor",
      "gp41 fusion inhibitor",
    ],
    drugClass: "HIV fusion inhibitor (entry inhibitor)",
    mechanism:
      "Synthetic 36-amino-acid peptide binds gp41 heptad repeat region → blocks conformational change required for fusion of viral envelope with host cell membrane → prevents viral entry.",
    indications: [
      "HIV-1 infection in treatment-experienced patients with resistance to other classes",
      "Salvage therapy — not first-line due to subcutaneous injection burden",
    ],
    adverseEffects: [
      "Injection-site reactions — nodules, pain, erythema (very common)",
      "Hypersensitivity reactions (rare — can include systemic reaction)",
      "↑ bacterial pneumonia risk reported in some trials",
      "Inconvenience of twice-daily subcutaneous dosing",
    ],
    boardsPearls: [
      "Fusion inhibitor — blocks gp41-mediated viral entry (only entry inhibitor that acts at fusion step)",
      "Subcutaneous injection twice daily — limits use to salvage regimens",
      "vs maraviroc — maraviroc blocks CCR5 co-receptor binding before fusion",
      "vs enfuvirtide mechanism on boards: know HIV life cycle steps each class targets",
      "Must combine with other active agents — never monotherapy",
    ],
  },
  {
    id: "maraviroc",
    name: "Maraviroc",
    etymology:
      "maraviroc — named CCR5 antagonist; -roc = receptor antagonist suffix in HIV drug nomenclature",
    mnemonic: "MARE with CCR5 banner, entry banned by guard (entry inhibitor)",
    aliases: [
      "maraviroc",
      "selzentry",
      "ccr5 antagonist",
      "ccr5 inhibitor",
      "hiv entry inhibitor maraviroc",
    ],
    drugClass: "HIV CCR5 co-receptor antagonist (entry inhibitor)",
    mechanism:
      "Selectively binds CCR5 chemokine co-receptor on host T cells and macrophages → allosteric inhibition → prevents gp120-CCR5 interaction and subsequent viral entry; active only against R5-tropic (macrophage-tropic) HIV-1.",
    indications: [
      "HIV-1 infection — only when tropism assay confirms CCR5-tropic (R5) virus without X4/dual/mixed tropism",
      "Component of combination ART; not universal first-line",
    ],
    adverseEffects: [
      "Hepatotoxicity — monitor LFTs; black box warning for hepatotoxicity with systemic allergic reaction",
      "Cough, upper respiratory infections",
      "Postural hypotension (especially if CYP3A4 inhibitors increase levels)",
      "Myocardial ischemia signal in some analyses — clinical significance debated",
    ],
    boardsPearls: [
      "CCR5 antagonist — blocks HIV entry at co-receptor step",
      "Requires tropism testing — ineffective against CXCR4-tropic (X4) virus",
      "Macrophage-tropic HIV uses CCR5 early in infection — maraviroc targets R5 virus",
      "vs enfuvirtide — maraviroc blocks pre-fusion co-receptor binding; enfuvirtide blocks gp41 fusion",
      "CYP3A4 substrate — dose adjustment with strong inhibitors/inducers",
      "Homozygous CCR5-Δ32 mutation — natural resistance to R5 HIV (not a drug, but boards link)",
    ],
  },
  {
    id: "raltegravir",
    name: "Raltegravir",
    etymology:
      "ral- = integrase inhibitor naming element + -tegravir = HIV integrase strand transfer inhibitor suffix",
    mnemonic:
      "viral integrase inhibitor - inner soldier big boy lots of GRAVITY",
    aliases: [
      "raltegravir",
      "raltegravir potassium",
      "isentress",
      "insti raltegravir",
      "integrase inhibitor raltegravir",
    ],
    drugClass: "HIV integrase strand transfer inhibitor (INSTI)",
    mechanism:
      "Inhibits HIV integrase enzyme → prevents strand transfer of viral DNA into host chromosomal DNA → blocks provirus formation and productive infection.",
    indications: [
      "HIV-1 infection — component of combination ART (first-line or switch regimens)",
      "Often combined with 2 NRTIs; well tolerated INSTI class",
    ],
    adverseEffects: [
      "Insomnia, headache, fatigue",
      "Myopathy and rhabdomyolysis (rare — monitor CK if symptoms)",
      "Hypersensitivity reaction with hepatitis (rare)",
      "Generally better metabolic profile than PIs or efavirenz",
    ],
    boardsPearls: [
      "INSTI — blocks integrase strand transfer (third major ART class on boards)",
      "High barrier to resistance when combined with other agents",
      "vs NNRTIs — INSTIs target integrase, not reverse transcriptase",
      "vs protease inhibitors — no CYP3A4 boosting required; fewer metabolic side effects",
      "Dolutegravir and bictegravir are newer INSTIs but raltegravir is classic boards example",
      "Never monotherapy — combine ≥2 drug classes",
    ],
  },
  {
    id: "tenofovir",
    name: "Tenofovir",
    etymology:
      "teno- = acyclic nucleotide analog naming element + -fovir = antiviral phosphonate nucleotide analog suffix",
    mnemonic:
      "Sir TRISTAN on a boat outside the NRTI table (starts with T --> nucleotide)",
    aliases: [
      "tenofovir",
      "tenofovir disoproxil fumarate",
      "tenofovir disoproxil",
      "tdf",
      "tenofovir alafenamide",
      "taf",
      "viread",
      "truvada component",
      "descovy component",
    ],
    drugClass: "HIV nucleotide reverse transcriptase inhibitor (NRTI)",
    mechanism:
      "Acyclic nucleotide phosphonate analog — requires only two cellular phosphorylation steps (not three like NRTIs) → tenofovir diphosphate competitively inhibits HIV reverse transcriptase and causes chain termination after incorporation into viral DNA; also active against HBV.",
    indications: [
      "HIV-1 infection — backbone NRTI in combination ART (with emtricitabine as Truvada/Descovy)",
      "HIV pre-exposure prophylaxis (PrEP) with emtricitabine in high-risk seronegative patients",
      "Chronic hepatitis B infection",
    ],
    adverseEffects: [
      "TDF — nephrotoxicity (proximal tubulopathy, ↓ GFR), Fanconi syndrome, bone mineral density loss",
      "TAF — less renal/bone toxicity at equivalent antiviral efficacy (higher intracellular levels)",
      "Nausea, headache",
      "Lactic acidosis/hepatic steatosis (class NRTI risk — less than zidovudine)",
    ],
    boardsPearls: [
      "NRTI/nucleotide analog — chain terminator at reverse transcriptase",
      "TDF renal and bone toxicity — monitor creatinine and bone health; TAF preferred when risk factors",
      "PrEP = tenofovir + emtricitabine for HIV prevention in high-risk patients",
      "Also treats HBV — do not stop abruptly in HBV/HIV coinfection (flare risk)",
      "vs zidovudine — tenofovir less myelotoxicity; TDF has renal/bone effects instead",
      "Part of standard dual-NRTI backbone with emtricitabine in most modern regimens",
    ],
  },
  {
    id: "emtricitabine",
    name: "Emtricitabine",
    etymology:
      "emtri- = emtricitabine proprietary stem + -citabine = cytosine nucleoside analog antiviral suffix (like lamivudine and zalcitabine)",
    mnemonic: "(mnemonic not yet written)",
    aliases: [
      "emtricitabine",
      "emtricitabine ftc",
      "ftc",
      "emtriva",
      "truvada component",
      "descovy component",
      "bictegravir emtricitabine tenofovir",
    ],
    drugClass: "HIV nucleoside reverse transcriptase inhibitor (NRTI)",
    mechanism:
      "Cytosine nucleoside analog — intracellularly phosphorylated to emtricitabine triphosphate → competes with deoxycytidine triphosphate for incorporation into viral DNA by HIV reverse transcriptase → chain termination after insertion (lacks 3′-OH group).",
    indications: [
      "HIV-1 infection — dual-NRTI backbone in combination ART (with tenofovir as Truvada or Descovy)",
      "HIV pre-exposure prophylaxis (PrEP) with tenofovir in high-risk seronegative individuals",
      "Chronic hepatitis B infection (also active against HBV polymerase)",
    ],
    adverseEffects: [
      "Headache, insomnia, rash, GI upset (generally well tolerated)",
      "Skin hyperpigmentation (palms/soles — more common in children)",
      "Lactic acidosis and hepatic steatosis (class NRTI mitochondrial toxicity — rare)",
      "Immune reconstitution inflammatory syndrome (IRIS) when combined in ART",
    ],
    boardsPearls: [
      "Emtricitabine (FTC) — cytosine NRTI; paired with tenofovir in Truvada (TDF/FTC) and Descovy (TAF/FTC)",
      "PrEP = tenofovir + emtricitabine for HIV prevention in high-risk patients",
      "M184V mutation — lamivudine/emtricitabine resistance; retains some antiviral activity",
      "vs lamivudine (3TC) — same cytosine analog class and cross-resistance; emtricitabine longer half-life",
      "vs tenofovir — FTC is nucleoside analog requiring three phosphorylations; tenofovir is nucleotide analog",
      "Also treats HBV — do not stop abruptly in HBV/HIV coinfection (flare risk)",
      "Combine with ≥1 other antiretroviral class — never NRTI monotherapy",
      "Peds: approved for pediatric HIV in combination regimens; monitor for IRIS and adherence",
    ],
    distinguishFrom: [
      "Tenofovir — nucleotide RTI backbone partner; renal/bone toxicity with TDF formulation",
      "Lamivudine — closely related cytosine NRTI with overlapping resistance (M184V)",
      "Zidovudine — thymidine NRTI; myelosuppression, not cytosine analog",
      "Efavirenz — NNRTI, not NRTI; CNS side effects and teratogenicity",
      "Tenofovir/emtricitabine fixed-dose combination — Truvada/Descovy are combination products, not a separate drug mechanism",
    ],
  },
  {
    id: "lamivudine",
    name: "Lamivudine",
    etymology:
      "lami- = lamivudine proprietary stem + -vudine = nucleoside reverse transcriptase inhibitor suffix (cytosine analog, like emtricitabine)",
    mnemonic: "(mnemonic not yet written)",
    aliases: [
      "lamivudine",
      "lamivudine 3tc",
      "3tc",
      "epivir",
      "lamivudine hiv",
      "lamivudine hbv",
    ],
    drugClass: "HIV nucleoside reverse transcriptase inhibitor (NRTI)",
    mechanism:
      "Cytosine nucleoside analog — intracellular phosphorylation to lamivudine triphosphate → competes with deoxycytidine triphosphate for incorporation into viral DNA by HIV reverse transcriptase and HBV polymerase → chain termination (lacks 3′-OH).",
    indications: [
      "HIV-1 infection — dual-NRTI backbone in combination ART",
      "Chronic hepatitis B infection",
      "Historically combined with zidovudine as Combivir backbone",
    ],
    adverseEffects: [
      "Headache, fatigue, nausea (generally well tolerated)",
      "Lactic acidosis and hepatic steatosis (class NRTI mitochondrial toxicity — rare)",
      "Pancreatitis (rare, especially with didanosine co-therapy historically)",
      "Flare of hepatitis B if discontinued in HBV/HIV coinfection",
    ],
    boardsPearls: [
      "Lamivudine (3TC) — cytosine NRTI; also treats HBV",
      "M184V mutation — lamivudine/emtricitabine resistance; virus may retain partial susceptibility",
      "Cross-resistance with emtricitabine (FTC) — same cytosine analog class",
      "vs zidovudine — lamivudine lacks prominent myelosuppression",
      "vs emtricitabine — similar mechanism; emtricitabine longer half-life, used in modern PrEP regimens",
      "Do not stop abruptly in HBV coinfection — hepatitis flare risk",
      "Combine with ≥1 other antiretroviral class — never NRTI monotherapy for HIV",
      "Peds: used in pediatric HIV regimens; weight-based dosing",
    ],
    distinguishFrom: [
      "Emtricitabine — closely related cytosine NRTI with overlapping M184V resistance",
      "Zidovudine — thymidine NRTI with myelosuppression; perinatal prophylaxis role",
      "Tenofovir — nucleotide RTI; renal/bone toxicity with TDF",
      "Efavirenz — NNRTI, not nucleoside analog",
      "Entecavir — HBV polymerase inhibitor without HIV activity (when HBV-only therapy needed)",
    ],
  },
  {
    id: "zidovudine",
    name: "Zidovudine",
    etymology:
      "zido- = azido group in chemical structure + -vudine = nucleoside reverse transcriptase inhibitor suffix — thymidine analog also called azidothymidine (AZT)",
    mnemonic: "(mnemonic not yet written)",
    aliases: [
      "zidovudine",
      "azt",
      "azidothymidine",
      "retrovir",
      "zdv",
      "zidovudine hiv",
      "zidovudine perinatal prophylaxis",
    ],
    drugClass: "HIV nucleoside reverse transcriptase inhibitor (NRTI)",
    mechanism:
      "Thymidine nucleoside analog — phosphorylated to zidovudine triphosphate → incorporated by HIV reverse transcriptase into proviral DNA → chain termination due to absent 3′-hydroxyl group.",
    indications: [
      "HIV-1 infection — component of combination ART (less first-line today but still tested)",
      "Perinatal and intrapartum prophylaxis to reduce vertical HIV transmission (with maternal ART)",
      "Neonatal zidovudine prophylaxis for infants born to HIV-positive mothers",
      "Post-exposure prophylaxis (component of some regimens)",
    ],
    adverseEffects: [
      "Bone marrow suppression — anemia, neutropenia (dose-limiting hallmark)",
      "Headache, nausea, myalgia",
      "Lactic acidosis and hepatic steatosis (mitochondrial toxicity — NRTI class)",
      "Lipodystrophy and myopathy (especially with prolonged use)",
      "Hyperbilirubinemia (mild, unconjugated)",
    ],
    boardsPearls: [
      "Zidovudine (AZT) — thymidine NRTI; myelosuppression is classic toxicity",
      "Vertical transmission prevention — maternal ART + intrapartum AZT + infant AZT prophylaxis",
      "Monitor CBC — anemia/neutropenia may require transfusion or dose adjustment",
      "vs lamivudine/emtricitabine — cytosine analogs better tolerated, less marrow suppression",
      "vs tenofovir — modern backbones favor tenofovir/emtricitabine; AZT still boards-relevant for perinatal vignettes",
      "Mitochondrial toxicity — NRTIs inhibit polymerase γ; lactic acidosis risk",
      "Combivir = zidovudine + lamivudine fixed-dose combination",
      "Peds: neonatal zidovudine 6 weeks standard for HIV-exposed infants when mother on effective ART; dosing weight-based",
    ],
    distinguishFrom: [
      "Lamivudine/emtricitabine — cytosine NRTIs without prominent myelosuppression",
      "Tenofovir — nucleotide RTI; renal/bone toxicity instead of marrow suppression",
      "Stavudine — older NRTI with severe lipodystrophy/neuropathy; largely replaced",
      "Vertical transmission — clinical route prevented by zidovudine prophylaxis, not the drug mechanism itself",
      "Ganciclovir — also causes myelosuppression but targets CMV, not HIV RT",
    ],
  },
  {
    id: "pyrimethamine",
    name: "Pyrimethamine",
    etymology:
      "pyrimidine = heterocyclic base ring + eth- + amine = antifolate agent targeting folate pathway",
    aliases: [
      "pyrimethamine",
      "daraprim",
      "pyrimethamine-sulfadiazine",
      "pyrimethamine sulfadiazine",
    ],
    drugClass: "Antiprotozoal antifolate",
    mechanism:
      "Inhibits protozoal and plasmodial dihydrofolate reductase (DHFR) → blocks tetrahydrofolate synthesis → impairs DNA and RNA production in Toxoplasma gondii and Plasmodium; synergistic with sulfonamides that block upstream dihydropteroate synthase.",
    indications: [
      "Toxoplasma gondii — cerebral toxoplasmosis in AIDS (with sulfadiazine + leucovorin)",
      "Congenital toxoplasmosis (with sulfadiazine + leucovorin)",
      "Toxoplasma prophylaxis in advanced HIV when CD4 low (often with dapsone or clindamycin alternatives)",
      "Malaria treatment/prophylaxis (with sulfadoxine — Fansidar; resistance common in many regions)",
    ],
    adverseEffects: [
      "Bone marrow suppression — megaloblastic anemia, leukopenia, thrombocytopenia (folate antagonism)",
      "Rash, GI upset",
      "Teratogenic — folate antagonist; use leucovorin when indicated",
      "Stevens-Johnson syndrome (especially with sulfonamide combinations)",
    ],
    boardsPearls: [
      "Toxoplasma in AIDS: ring-enhancing brain lesions → pyrimethamine + sulfadiazine + leucovorin",
      "Always pair with leucovorin (folinic acid) to reduce marrow toxicity — leucovorin rescues human cells better than protozoa at selected doses",
      "Sulfadiazine blocks dihydropteroate synthase — dual folate blockade with pyrimethamine",
      "Clindamycin + pyrimethamine is sulfa-allergy alternative for toxoplasmosis",
      "vs trimethoprim — both inhibit DHFR but pyrimethamine is used for toxoplasma/malaria, not routine UTI",
      "Peds: congenital toxoplasmosis treated with pyrimethamine-sulfadiazine-leucovorin; monitor CBC closely",
    ],
  },
  {
    id: "sulfadiazine-pyrimethamine",
    name: "Sulfadiazine-Pyrimethamine",
    etymology:
      "sulfa = sulfonamide + diazine = pyrimidine ring + pyrimethamine = pyrimidine + eth- + amine antifolate",
    aliases: [
      "sulfadiazine-pyrimethamine",
      "sulfadiazine pyrimethamine",
      "sulfadiazine/pyrimethamine",
      "pyrimethamine-sulfadiazine",
      "pyrimethamine sulfadiazine",
      "sulfadiazine and pyrimethamine",
    ],
    drugClass: "Antiprotozoal antifolate combination",
    mechanism:
      "Dual blockade of folate synthesis: sulfadiazine inhibits dihydropteroate synthase (upstream) and pyrimethamine inhibits dihydrofolate reductase (downstream) in Toxoplasma gondii — synergistic impairment of tetrahydrofolate–dependent purine and thymidylate synthesis.",
    indications: [
      "Toxoplasma gondii — cerebral toxoplasmosis in AIDS (with leucovorin)",
      "Congenital toxoplasmosis (with leucovorin)",
      "Empiric treatment of ring-enhancing CNS lesions in HIV while awaiting serology (with leucovorin)",
    ],
    adverseEffects: [
      "Bone marrow suppression — megaloblastic anemia, leukopenia, thrombocytopenia (folate antagonism; mitigated by leucovorin)",
      "Sulfa reactions — rash, Stevens-Johnson syndrome, hemolysis in G6PD deficiency",
      "Crystalluria and nephrotoxicity (sulfadiazine — maintain hydration)",
      "Teratogenic — folate antagonism; leucovorin used when treatment required in pregnancy",
    ],
    boardsPearls: [
      "HIV + multiple ring-enhancing brain lesions → toxoplasmosis → sulfadiazine + pyrimethamine + leucovorin",
      "Always add leucovorin (folinic acid) — rescues host marrow while combo blocks protozoal folate pathway",
      "Sulfa allergy → clindamycin + pyrimethamine + leucovorin alternative",
      "vs trimethoprim-sulfamethoxazole — TMP-SMX for PCP and UTI; pyrimethamine-sulfadiazine for toxoplasma",
      "vs atovaquone-proguanil — both hit folate pathway but atovaquone-proguanil is for malaria, not toxoplasmosis",
      "Peds: congenital toxoplasmosis standard regimen; monitor CBC, LFTs, and hydration closely",
    ],
  },
  {
    id: "antifungals",
    name: "Antifungal",
    etymology:
      "Latin fungus = mushroom + anti- = against + -al = pertaining to — drug class targeting fungal structures and pathways distinct from human cells, chiefly ergosterol and fungal cell wall β-glucan",
    aliases: [
      "antifungal",
      "antifungal drug",
      "antifungal agent",
      "antifungal medication",
      "antifungal therapy",
      "systemic antifungal",
      "antimycotic",
      "antimycotic agent",
      "antimycotic drug",
      "antimycotic therapy",
      "antimycotic medication",
      "antimycotics",
    ],
    drugClass: "Antifungal drug class (multiple mechanistic subclasses)",
    mechanism:
      "Major subclasses: (1) azoles — inhibit fungal CYP51 lanosterol 14α-demethylase → ↓ ergosterol synthesis; (2) polyenes (amphotericin B) — bind ergosterol → membrane pores; (3) echinocandins — inhibit β-(1,3)-glucan synthase → ↓ cell wall; (4) flucytosine — converted to 5-FU in fungi; (5) allylamines (terbinafine) / griseofulvin — ergosterol pathway or microtubule disruption for dermatophytes.",
    indications: [
      "Candidiasis — mucocutaneous and invasive (fluconazole, echinocandins, amphotericin B by severity)",
      "Cryptococcal meningitis — amphotericin B + flucytosine induction; fluconazole maintenance",
      "Invasive aspergillosis — voriconazole first line; amphotericin B or echinocandins alternatives",
      "Mucormycosis — amphotericin B (high dose/liposomal); azoles ineffective",
      "Dermatophyte tinea — terbinafine, griseofulvin, topical azoles",
      "Febrile neutropenia — empiric antifungal when bacterial antibiotics fail",
    ],
    adverseEffects: [
      "Azoles — hepatotoxicity, QT prolongation, CYP450 drug interactions (voriconazole visual changes)",
      "Amphotericin B — nephrotoxicity, hypokalemia, hypomagnesemia, infusion reactions",
      "Echinocandins — generally well tolerated; mild hepatotoxicity",
      "Flucytosine — bone marrow suppression (monitor levels)",
      "Terbinafine/griseofulvin — hepatotoxicity; griseofulvin teratogenic",
    ],
    boardsPearls: [
      "Antifungals target ergosterol (azoles, amphotericin B) or β-glucan cell wall (echinocandins) — not human cholesterol/peptidoglycan",
      'Amphotericin B — broadest spectrum, fungicidal; nephrotoxic "amphoterrible"',
      "Voriconazole — first-line invasive aspergillosis; NOT for mucormycosis",
      "Fluconazole — yeasts (Candida, Crypto maintenance); poor mold coverage",
      "Crypto meningitis: ampho B + flucytosine (induction) → fluconazole (maintenance)",
      "vs antibiotics — bacteria lack nucleus/ergosterol; antifungals exploit eukaryotic fungal differences",
      "Immunocompromised (HIV, neutropenia) — need systemic antifungals for invasive disease",
      "Mnemonic: Antifungals Attack ergosterol And glucan — fungal Achilles heels",
      "Antimycotic = antifungal — same drug class (European/lab synonym)",
    ],
  },
  {
    id: "allylamines",
    name: "Allylamines",
    etymology:
      "allyl = organic chemistry substituent (CH₂=CH–CH₂–) + amine = nitrogen-containing group — antifungal drug class whose prototype terbinafine contains an allylamine moiety and inhibits squalene epoxidase in the ergosterol pathway",
    aliases: [
      "allylamine",
      "allylamines",
      "allylamine antifungal",
      "allylamine antifungals",
      "allylamine antifungal agent",
      "allylamine class",
      "terbinafine class",
    ],
    drugClass: "Allylamine antifungal class",
    mechanism:
      "Inhibit fungal squalene epoxidase → block conversion of squalene to squalene epoxide → toxic accumulation of squalene and depletion of ergosterol → disruption of fungal cell membrane — fungicidal against dermatophytes at standard doses.",
    indications: [
      "Dermatophyte tinea corporis, pedis, cruris",
      "Tinea capitis — especially Trichophyton species (oral terbinafine first line)",
      "Onychomycosis (tinea unguium) — terbinafine often preferred over azoles for Trichophyton",
      "Tinea barbae",
    ],
    adverseEffects: [
      "Hepatotoxicity — monitor LFTs (terbinafine)",
      "GI upset, headache, taste disturbance (terbinafine)",
      "Rash and drug interactions (generally fewer CYP interactions than azoles)",
      "Topical naftifine/butenaafine — local irritation",
    ],
    boardsPearls: [
      "Allylamines inhibit squalene epoxidase — upstream of azole target (14α-demethylase)",
      "Terbinafine — prototype oral allylamine; fungicidal for dermatophytes",
      "vs Azoles — azoles inhibit lanosterol 14α-demethylase (later step in ergosterol pathway)",
      "Onychomycosis — terbinafine often preferred for Trichophyton; longer course for nails",
      "Tinea capitis in children — terbinafine or griseofulvin; systemic therapy required",
      "Does not treat Candida or systemic molds — dermatophyte-focused class",
      "Squalene accumulates when epoxidase blocked — toxic to fungus",
    ],
    pediatrics:
      "Oral terbinafine is first-line for Trichophyton tinea capitis in children; weight-based dosing. Griseofulvin alternative for Microsporum. Topical allylamines (naftifine) used for limited tinea corporis/pedis in children.",
  },
  {
    id: "terbinafine",
    name: "Terbinafine",
    etymology:
      "ter- (proprietary stem) + -binafine = allylamine antifungal suffix — oral and topical allylamine that inhibits fungal squalene epoxidase",
    mnemonic: "TURBAN wearing Professor Marvel beside the Tin Man",
    aliases: [
      "terbinafine",
      "terbinafine hydrochloride",
      "lamisil",
      "lamisil at",
    ],
    drugClass: "Allylamine antifungal",
    mechanism:
      "Inhibits fungal squalene epoxidase → blocks conversion of squalene to lanosterol → toxic squalene accumulation and depletion of ergosterol → disruption of fungal cell membrane — fungicidal against dermatophytes at standard doses.",
    indications: [
      "Onychomycosis (tinea unguium) — first-line oral therapy for Trichophyton (12 weeks toenails, 6 weeks fingernails)",
      "Tinea capitis — first-line for Trichophyton species (oral; systemic therapy required for scalp)",
      "Tinea corporis, pedis, cruris — topical or oral depending on extent",
      "Tinea barbae",
    ],
    adverseEffects: [
      "Hepatotoxicity — monitor LFTs",
      "Dysgeusia (taste disturbance) — classic terbinafine side effect",
      "Headache, GI upset",
      "Rash; rare Stevens-Johnson syndrome",
      "Drug interactions generally fewer than azoles (minimal CYP inhibition)",
    ],
    boardsPearls: [
      "Terbinafine — allylamine; inhibits squalene epoxidase (upstream of azoles)",
      "Fungicidal for dermatophytes — preferred for onychomycosis (Trichophyton)",
      "Tinea capitis in children — oral terbinafine or griseofulvin; topicals insufficient for scalp",
      "vs Azoles — azoles inhibit lanosterol 14α-demethylase; terbinafine earlier in ergosterol pathway",
      "vs Griseofulvin — griseofulvin fungistatic (microtubules); terbinafine fungicidal (squalene epoxidase)",
      "Does not treat Candida or invasive molds — dermatophyte-focused",
      "Taste disturbance — boards classic adverse effect",
    ],
    pediatrics:
      "Oral terbinafine first-line for Trichophyton tinea capitis; weight-based dosing for 6–8 weeks. Griseofulvin alternative especially for Microsporum. Onychomycosis uncommon in young children; confirm diagnosis before prolonged oral therapy.",
  },
  {
    id: "flucytosine",
    name: "Flucytosine",
    etymology:
      "fluorine-substituted + cytosine = pyrimidine base + -ine suffix — 5-fluorocytosine antifungal prodrug converted by fungal cytosine deaminase to 5-fluorouracil",
    mnemonic: "guy in the lab playing a flute",
    aliases: [
      "flucytosine",
      "5-fc",
      "5-fc antifungal",
      "5-fluorocytosine",
      "5 fluorocytosine",
      "fluorocytosine",
      "ancobon",
    ],
    drugClass: "Antifungal antimetabolite (pyrimidine analog prodrug)",
    mechanism:
      "Prodrug taken up by fungal cells via cytosine permease → converted by fungal cytosine deaminase to 5-fluorouracil (5-FU) → 5-FU metabolites inhibit thymidylate synthase → ↓ dTMP → impaired fungal DNA synthesis — fungistatic alone; synergistic fungicidal effect with amphotericin B (increased uptake).",
    indications: [
      "Cryptococcal meningitis — induction therapy with amphotericin B (± fluconazole per regimen)",
      "Severe Candida infections — combination therapy in select resistant or deep infections",
      "Candida UTI — oral flucytosine when fluconazole not suitable (uncommon boards focus)",
    ],
    adverseEffects: [
      "Bone marrow suppression — leukopenia, thrombocytopenia (monitor CBC and drug levels)",
      "Hepatotoxicity — elevated transaminases",
      "GI upset, diarrhea",
      "Human cytosine deaminase also converts 5-FC → 5-FU → dose-limiting myelosuppression",
      "Resistance develops with monotherapy — always combine (classically with amphotericin B)",
    ],
    boardsPearls: [
      "Flucytosine (5-FC) → fungal cytosine deaminase → 5-FU → inhibits thymidylate synthase",
      "Cryptococcal meningitis induction — amphotericin B + flucytosine × ~2 weeks → fluconazole maintenance",
      "Fungistatic alone; fungicidal synergy with amphotericin B",
      "Bone marrow suppression — monitor levels and CBC",
      "Do not use monotherapy — rapid resistance",
      "vs Fluconazole — azole maintenance after induction; flucytosine for induction combo only",
      "vs 5-FU chemotherapy — same active metabolite; flucytosine is antifungal prodrug",
    ],
    pediatrics:
      "Used with amphotericin B for cryptococcal meningitis induction in immunocompromised children (e.g., HIV). Weight-based dosing with therapeutic drug monitoring; bone marrow suppression requires close CBC monitoring.",
  },
  {
    id: "fluconazole",
    name: "Fluconazole",
    etymology:
      "flu- (triazole scaffold prefix) + -conazole = azole antifungal suffix — triazole that inhibits fungal ergosterol synthesis",
    mnemonic: "FLYing monkey from Wizard of Oz",
    aliases: ["fluconazole", "diflucan", "triazole antifungal fluconazole"],
    drugClass: "Triazole antifungal (azole)",
    mechanism:
      "Inhibits fungal cytochrome P450 lanosterol 14α-demethylase (CYP51) → blocks ergosterol synthesis → disrupts fungal cell membrane — fungistatic at standard doses; well absorbed orally with excellent CNS penetration compared with many azoles.",
    indications: [
      "Candidiasis — esophageal, vulvovaginal, and invasive (mild-moderate; echinocandin if severe or azole-resistant)",
      "Cryptococcal meningitis — maintenance/consolidation after amphotericin B + flucytosine induction",
      "Coccidioidomycosis — especially meningitis (lifelong therapy)",
      "Prophylaxis in select high-risk neutropenia (resistance concerns with routine use)",
    ],
    adverseEffects: [
      "Hepatotoxicity (monitor LFTs)",
      "QT prolongation (usually less than itraconazole/voriconazole)",
      "GI upset, headache",
      "CYP450 inhibition — ↑ levels of warfarin, phenytoin, and other substrates (CYP2C9, CYP3A4)",
      "Teratogenic — avoid in pregnancy",
    ],
    boardsPearls: [
      "Fluconazole — azole; inhibits fungal ergosterol synthesis (CYP51)",
      "Good yeast coverage (Candida, cryptococcal maintenance); poor mold coverage (NOT aspergillosis first-line)",
      "Crypto meningitis: ampho B + flucytosine induction → fluconazole maintenance",
      "Inhibits human CYP450 — ↑ warfarin INR (CYP2C9); classic drug interaction",
      "vs amphotericin B — fluconazole oral, less nephrotoxic; ampho B for severe induction",
      "vs voriconazole — voriconazole for invasive aspergillosis; fluconazole mainly yeasts",
      "vs nystatin — nystatin topical/oral superficial Candida only; fluconazole systemic",
      "Mucormycosis — azoles ineffective; use amphotericin B",
    ],
  },
  {
    id: "itraconazole",
    name: "Itraconazole",
    etymology:
      "itra- (proprietary stem) + -conazole = triazole antifungal suffix — lipophilic triazole with broad yeast and mold coverage including dimorphic fungi",
    mnemonic:
      "Good wITch dressed as butterfly in Wizard of Oz (for dimorphic fungi, two ITeration)",
    aliases: [
      "itraconazole",
      "sporanox",
      "itraconazole oral solution",
      "triazole itraconazole",
    ],
    drugClass: "Triazole antifungal (azole)",
    mechanism:
      "Inhibits fungal cytochrome P450 lanosterol 14α-demethylase (CYP51) → blocks ergosterol synthesis → disrupts fungal cell membrane — fungistatic at standard doses; broader mold and dimorphic fungus coverage than fluconazole.",
    indications: [
      "Histoplasmosis, blastomycosis, sporotrichosis — mild-moderate disease (first-line oral azole for many endemic mycoses)",
      "Aspergillosis — chronic cavitary or allergic bronchopulmonary aspergillosis (ABPA); not first-line invasive disease (voriconazole preferred)",
      "Onychomycosis — pulse dosing alternative to terbinafine",
      "Dermatophyte tinea when oral azole chosen",
      "Prophylaxis in CGD (with TMP-SMX) for fungal infections",
    ],
    adverseEffects: [
      "Hepatotoxicity — monitor LFTs; black box warning with heart failure",
      "Negative inotropic effect — contraindicated in heart failure",
      "QT prolongation — avoid with cisapride, quinidine, pimozide",
      "Potent CYP3A4 inhibitor — ↑ levels of statins, digoxin, warfarin, cyclosporine, many others",
      "GI upset; capsule absorption requires acidic stomach (take with food/acidic drink)",
      "Hypokalemia, edema, hypertension (CHF risk)",
    ],
    boardsPearls: [
      "Itraconazole — triazole; inhibits CYP51 ergosterol synthesis",
      "Broader coverage than fluconazole — Histoplasma, Blastomyces, Sporothrix, Aspergillus (ABPA/chronic)",
      "Endemic dimorphic fungi — itraconazole first-line for mild-moderate histoplasmosis, blastomycosis, sporotrichosis",
      "Contraindicated in heart failure — negative inotropy",
      "CYP3A4 inhibitor — major drug interactions (↑ digoxin, statins)",
      "vs Fluconazole — fluconazole mainly yeasts/Crypto; itraconazole adds mold/dimorphic coverage",
      "vs Voriconazole — voriconazole first-line invasive aspergillosis; itraconazole for dimorphic/endemic fungi",
      "Capsule needs acid for absorption — oral solution with cyclodextrin improves bioavailability",
    ],
    pediatrics:
      "Itraconazole used for endemic dimorphic mycoses and sporotrichosis in children with weight-based dosing. Oral solution preferred when absorption concerns exist. Monitor LFTs; heart failure contraindication applies to pediatrics.",
  },
  {
    id: "ketamine",
    name: "Ketamine",
    etymology:
      "ket- = ketone substituent + -amine = amine group — arylcyclohexylamine dissociative anesthetic",
    mnemonic: "(mnemonic not yet written)",
    aliases: [
      "ketamine",
      "ketalar",
      "ketamine hydrochloride",
      "dissociative anesthetic ketamine",
      "iv ketamine",
    ],
    drugClass: "IV dissociative general anesthetic (NMDA receptor antagonist)",
    mechanism:
      "Noncompetitive antagonist at NMDA glutamate receptors → dissociative anesthesia (cortical disconnection), analgesia, and amnesia; indirect sympathomimetic effect via catecholamine release → often preserves or ↑ heart rate and blood pressure despite CNS depression.",
    indications: [
      "Rapid sequence intubation induction in trauma, shock, or reactive airway disease when hypotension must be avoided",
      "Procedural sedation and analgesia (especially in emergency and pediatric settings)",
      "Adjunct analgesia for severe pain (subanesthetic doses)",
      "Treatment-resistant depression (subanesthetic IV infusions — emerging use)",
    ],
    adverseEffects: [
      "Emergence reactions — vivid dreams, delirium, hallucinations on recovery",
      "↑ oral and airway secretions — may require antisialagogue",
      "Hypertension and tachycardia — sympathetic stimulation (usually transient)",
      "Nystagmus and dissociative state during anesthesia",
      "↑ ICP debated — traditionally cautioned in head injury; context-dependent",
      "Nausea and vomiting",
      "Potential abuse at high doses (related to PCP mechanism)",
    ],
    boardsPearls: [
      "Ketamine = NMDA receptor antagonist; dissociative anesthetic",
      "Maintains BP/HR via sympathetic stimulation — useful in hypovolemic trauma vs propofol hypotension",
      "Bronchodilation via catecholamines — useful in asthma/reactive airway disease at induction",
      "vs propofol — ketamine preserves hemodynamics; propofol causes hypotension",
      "vs etomidate — both used in shock; ketamine ↑ sympathetic tone, etomidate hemodynamically neutral",
      "vs PCP — same NMDA antagonism; ketamine is clinical anesthetic, PCP is illicit toxidrome",
      "vs dextromethorphan — both NMDA antagonists; ketamine is IV anesthetic, DXM is OTC antitussive",
      "Emergence phenomena — benzodiazepine may blunt recovery agitation",
    ],
    distinguishFrom: [
      "Phencyclidine (PCP) — same NMDA mechanism; violent agitation, nystagmus, illicit intoxication focus",
      "Propofol — GABA_A potentiation; rapid on/off; significant hypotension",
      "Etomidate — GABA_A agonist; hemodynamically stable; ↓ cortisol synthesis",
      "Dextromethorphan — low-affinity NMDA antagonist at antitussive doses; serotonin syndrome risk with SSRIs",
      "Nitrous oxide — NMDA antagonist inhalational agent; different clinical profile",
      "Memantine — low-affinity NMDA antagonist for Alzheimer disease, not anesthetic",
    ],
    pediatrics:
      "Ketamine is commonly used for pediatric procedural sedation and induction because it preserves airway reflexes and hemodynamics better than propofol. Emergence reactions occur in children; co-administered benzodiazepine may reduce agitation. Avoid in children with conditions where ↑ ICP or hypertension is dangerous without specialist guidance.",
  },
  {
    id: "ketoconazole",
    name: "Ketoconazole",
    etymology:
      "keto- = ketone chemical group + -conazole = azole antifungal suffix — imidazole that inhibits fungal and human cytochrome P450 enzymes",
    mnemonic: "Tin Man holding KEY",
    aliases: ["ketoconazole", "nizoral", "imidazole ketoconazole"],
    drugClass: "Imidazole antifungal (azole)",
    mechanism:
      "Inhibits fungal lanosterol 14α-demethylase (CYP51) → blocks ergosterol synthesis → disrupts fungal membrane. Also inhibits human adrenal CYP17 and CYP21 → ↓ cortisol and androgen synthesis — exploited therapeutically in Cushing syndrome.",
    indications: [
      "Topical: dermatophyte infections, seborrheic dermatitis, tinea versicolor",
      "Oral: Cushing disease/syndrome (off-label/adjunct when surgery not feasible) — adrenal enzyme inhibition",
      "Oral systemic antifungal largely replaced by fluconazole/itraconazole due to hepatotoxicity",
    ],
    adverseEffects: [
      "Hepatotoxicity (oral) — hepatitis, liver failure; black box warning; monitor LFTs",
      "Endocrine effects — ↓ testosterone, ↓ cortisol (gynecomastia, decreased libido, adrenal insufficiency)",
      "QT prolongation",
      "Potent CYP3A4 inhibitor — ↑ levels of many drugs (statins, warfarin, cyclosporine, cisapride)",
      "GI upset, headache",
    ],
    boardsPearls: [
      "Ketoconazole — azole; inhibits ergosterol synthesis AND human adrenal CYP enzymes",
      "Oral ketoconazole ↓ cortisol synthesis — used for Cushing syndrome when surgery not an option",
      "Potent CYP3A4 inhibitor — major drug interactions (like grapefruit, but drug)",
      "Hepatotoxicity limits oral systemic use — fluconazole/itraconazole preferred for most systemic mycoses",
      "vs fluconazole — fluconazole safer orally, better yeast coverage; ketoconazole more adrenal enzyme inhibition",
      "Topical ketoconazole — seborrheic dermatitis, tinea; minimal systemic absorption",
      "vs metyrapone — both lower cortisol; ketoconazole blocks adrenal CYP; metyrapone blocks 11β-hydroxylase",
    ],
    distinguishFrom: [
      "Fluconazole — triazole; safer oral profile; less adrenal enzyme inhibition",
      "Itraconazole — triazole; broader mold coverage; also CYP3A4 inhibitor",
      "Metyrapone — 11β-hydroxylase inhibitor for Cushing diagnostic/therapeutic use",
      "Miconazole/clotrimazole — topical imidazoles without significant systemic adrenal effects",
    ],
    pediatrics:
      "Topical ketoconazole used for pediatric tinea and seborrheic dermatitis. Oral ketoconazole rarely used in children due to hepatotoxicity; endocrine suppression is a concern. Prefer safer systemic azoles (fluconazole) when oral antifungal needed.",
  },
  {
    id: "clotrimazole",
    name: "Clotrimazole",
    etymology:
      "clo- (proprietary stem) + tri- = three + -azole = imidazole antifungal ring — topical imidazole inhibiting fungal ergosterol synthesis",
    mnemonic:
      "Lion in Wizard of Oz getting a CLOSE TRIM, treating tinea infections",
    aliases: ["clotrimazole", "lotrimin", "lotrimin af", "mycelex", "canesten"],
    drugClass: "Imidazole antifungal (topical/vaginal)",
    mechanism:
      "Inhibits fungal lanosterol 14α-demethylase (CYP51) → blocks ergosterol synthesis → disrupts fungal cell membrane — fungistatic; minimal systemic absorption with topical/vaginal use.",
    indications: [
      "Vulvovaginal candidiasis — topical cream or suppository",
      "Tinea corporis, pedis, cruris — topical cream/lotion/solution",
      "Oropharyngeal candidiasis — troche/lozenge (limited systemic absorption)",
      "Diaper candidiasis — topical adjunct with nystatin",
      "Cutaneous Candida intertrigo",
    ],
    adverseEffects: [
      "Topical — local irritation, burning, rash at application site",
      "Vaginal — mild burning, itching",
      "Minimal systemic toxicity with topical/vaginal formulations",
    ],
    boardsPearls: [
      "Clotrimazole — topical/vaginal imidazole; inhibits ergosterol synthesis (CYP51)",
      "Vulvovaginal candidiasis — clotrimazole or miconazole topical × 1–7 days; or single-dose oral fluconazole",
      "Tinea corporis/pedis — topical azoles (clotrimazole) or allylamines",
      "vs Fluconazole — clotrimazole topical for superficial Candida/tinea; fluconazole for systemic/esophageal disease",
      "vs Nystatin — both for mucocutaneous Candida; clotrimazole also covers dermatophytes",
      "vs Terbinafine — terbinafine oral for nails/scalp; clotrimazole topical for limited tinea",
      "OTC topical antifungal — minimal drug interactions due to poor absorption",
    ],
    pediatrics:
      "Topical clotrimazole safe for candidal diaper dermatitis and tinea corporis in infants/children. Oral troches for thrush in older children. Tinea capitis requires systemic therapy — topical clotrimazole insufficient for scalp invasion.",
  },
  {
    id: "miconazole",
    name: "Miconazole",
    etymology:
      "mi- (proprietary stem) + -conazole = imidazole antifungal suffix — topical imidazole with activity against Candida and dermatophytes",
    mnemonic: "'MY CONE' the lion says beside the Tin Man",
    aliases: [
      "miconazole",
      "miconazole nitrate",
      "monistat",
      "micatin",
      "daktarin",
    ],
    drugClass: "Imidazole antifungal (topical/vaginal)",
    mechanism:
      "Inhibits fungal lanosterol 14α-demethylase (CYP51) → blocks ergosterol synthesis → disrupts fungal cell membrane — fungistatic; topical and vaginal formulations have minimal systemic absorption.",
    indications: [
      "Vulvovaginal candidiasis — cream or suppository",
      "Tinea corporis, pedis, cruris — topical cream/powder/spray",
      "Cutaneous and intertriginous candidiasis",
      "Oral gel (some formulations) for oropharyngeal candidiasis",
      "Tinea versicolor — topical azole alternative to selenium sulfide",
    ],
    adverseEffects: [
      "Topical/vaginal — local irritation, burning, pruritus",
      "Oral gel — nausea, vomiting, diarrhea (if swallowed)",
      "Minimal systemic toxicity with standard topical use",
    ],
    boardsPearls: [
      "Miconazole — topical/vaginal imidazole; same CYP51 mechanism as clotrimazole",
      "Monistat = miconazole — classic OTC vaginal candidiasis treatment",
      "Vulvovaginal candidiasis — miconazole or clotrimazole topical; or single-dose fluconazole",
      "vs Clotrimazole — interchangeable topical imidazoles for Candida and tinea",
      "vs Fluconazole — miconazole topical for uncomplicated vulvovaginal candidiasis; fluconazole oral single dose alternative",
      "vs Ketoconazole — ketoconazole also topical for seborrheic dermatitis; miconazole mainly Candida/tinea",
      "Poor systemic absorption — safe topical option in pregnancy for vaginal candidiasis (local therapy preferred)",
    ],
    pediatrics:
      "Topical miconazole used for candidal diaper dermatitis and tinea in infants. Vaginal formulations not applicable to prepubertal children. Systemic azoles required for esophageal or invasive candidiasis.",
  },
  {
    id: "selenium-sulfide",
    name: "Selenium Sulfide",
    etymology:
      "Latin selenium (named for Selene, moon goddess) + sulfur + -ide = salt suffix — inorganic selenium compound with keratolytic and antifungal activity",
    aliases: [
      "selenium sulfide",
      "selenium sulphide",
      "selsun",
      "selenium sulfide shampoo",
    ],
    drugClass: "Topical antifungal / keratolytic",
    mechanism:
      "Reduces Malassezia yeast on skin; keratolytic effect slows corneocyte turnover. Exact antifungal MOA not fully defined — may involve inactivation of sulfhydryl groups in fungal enzymes.",
    indications: [
      "Pityriasis (tinea) versicolor — topical shampoo or lotion",
      "Seborrheic dermatitis / dandruff",
      "Adjunct for tinea corporis (less common than azoles)",
    ],
    adverseEffects: [
      "Local irritation, dryness, burning, hair discoloration (especially dyed hair)",
      "Oily or dry scalp with repeated use",
      "Systemic toxicity rare with topical use; oral selenium toxic at high doses (different exposure)",
    ],
    boardsPearls: [
      "Selenium sulfide shampoo — first-line topical for pityriasis versicolor alongside ketoconazole shampoo",
      "Applied to affected skin, left briefly, then rinsed — repeat for several weeks",
      "vs ketoconazole shampoo — both treat Malassezia; selenium sulfide also keratolytic",
      "vs oral fluconazole — topical for limited versicolor; oral for extensive/recurrent disease",
      "Part of Malassezia treatment ladder with ketoconazole, zinc pyrithione, selenium sulfide",
    ],
  },
  {
    id: "polyene",
    name: "Polyene",
    etymology:
      "Greek poly = many + -ene = hydrocarbon double-bond suffix — antifungal class with multiple conjugated double bonds in a macrolide ring structure",
    aliases: [
      "polyene",
      "polyene antifungal",
      "polyene antifungal agent",
      "polyene macrolide",
    ],
    drugClass: "Antifungal subclass (polyene macrolides)",
    mechanism:
      "Bind ergosterol in fungal cell membrane (not human cholesterol at therapeutic concentrations) → form transmembrane pores → leakage of intracellular contents → fungicidal activity.",
    indications: [
      "Severe systemic mycoses — amphotericin B (cryptococcal meningitis, invasive aspergillosis, mucormycosis)",
      "Mucocutaneous candidiasis — nystatin (topical/oral, not absorbed systemically)",
      "Empiric antifungal therapy in febrile neutropenia (amphotericin B)",
    ],
    adverseEffects: [
      'Amphotericin B — nephrotoxicity, hypokalemia, hypomagnesemia, infusion reactions ("shake and bake")',
      "Nystatin — oral GI upset; topical irritation; no systemic toxicity (not absorbed)",
      "Anemia with prolonged amphotericin B therapy",
    ],
    boardsPearls: [
      "Polyenes bind ergosterol → membrane pores → fungicidal",
      'Amphotericin B — broadest spectrum systemic polyene; "amphoterrible" nephrotoxicity',
      "Nystatin — polyene for topical/oral Candida only; too toxic for IV use",
      "vs azoles — polyenes bind ergosterol directly; azoles inhibit ergosterol synthesis",
      "Liposomal amphotericin (AmBisome) ↓ nephrotoxicity",
      "No significant CYP450 interactions (unlike azoles)",
    ],
  },
  {
    id: "amphotericin-b",
    name: "Amphotericin B",
    etymology:
      "ampho- = both + -tericin = amphoteric antifungal polyene + B = compound variant",
    mnemonic: "amphibian in a tank with holes (ergosterol-binding pores)",
    aliases: ["amphotericin b", "amphotericin", "ambisome", "fungizone"],
    drugClass: "Polyene antifungal",
    mechanism:
      "Binds ergosterol in fungal cell membrane → forms pores → leakage of intracellular contents → fungicidal.",
    indications: [
      "Severe systemic fungal infections (cryptococcal meningitis, invasive aspergillosis, mucormycosis)",
      "Empiric antifungal therapy in febrile neutropenia",
    ],
    adverseEffects: [
      "Nephrotoxicity (↓ GFR — hydrate and monitor)",
      "Hypokalemia and hypomagnesemia",
      'Infusion-related fever, chills, rigors ("shake and bake")',
      "Anemia",
    ],
    boardsPearls: [
      'Broadest antifungal spectrum — "amphoterrible" for side effects',
      "Nephrotoxicity and electrolyte wasting — supplement K⁺ and Mg²⁺",
      "Liposomal formulation (AmBisome) ↓ nephrotoxicity",
      "vs azoles — amphotericin B binds ergosterol; azoles inhibit ergosterol synthesis",
      "Peds: same nephrotoxicity; liposomal preferred in pediatric systemic mycoses",
    ],
  },
  {
    id: "griseofulvin",
    name: "Griseofulvin",
    etymology:
      "Latin griseus = gray + fulvus = tawny/yellowish — grayish antifungal metabolite from Penicillium species",
    mnemonic: "GREASE in mouth of Tin Man (tinea) in Wizard of Oz",
    aliases: ["griseofulvin", "grifulvin", "gris-peg"],
    drugClass: "Antifungal (fungistatic; dermatophyte tinea)",
    mechanism:
      "Interferes with fungal microtubule function and mitosis (disrupts spindle formation) → fungistatic; deposits in keratin precursor tissues → new uninfected keratin gradually replaces infected stratum corneum.",
    indications: [
      "Dermatophyte tinea capitis (especially in children)",
      "Tinea corporis, tinea pedis, tinea unguium (onychomycosis — prolonged course)",
      "Tinea barbae",
    ],
    adverseEffects: [
      "Hepatotoxicity — monitor LFTs",
      "Teratogenic — contraindicated in pregnancy (category X)",
      "Headache, GI upset, fatigue",
      "Disulfiram-like reaction with alcohol",
      "Induces cytochrome P450 — accelerates metabolism of warfarin and other drugs",
    ],
    boardsPearls: [
      "Oral fungistatic agent for dermatophyte tinea — deposits in keratin, treats from within",
      "Tinea capitis in children — griseofulvin or terbinafine; must treat systemically (topicals insufficient for scalp)",
      "Teratogenic — avoid in pregnancy; effective contraception required",
      "Microtubule disruption — similar concept to colchicine/vinca alkaloids but antifungal selectivity",
      "vs terbinafine — allylamine inhibits squalene epoxidase; often preferred for onychomycosis now",
      "vs azoles/polyenes — griseofulvin only for dermatophytes, not Candida or systemic molds",
      "Long treatment course — weeks for skin, months for nails",
    ],
  },
  {
    id: "nystatin",
    name: "Nystatin",
    etymology:
      "New York State + -in = antibiotic suffix — polyene antifungal first isolated from Streptomyces noursei in New York State soil",
    mnemonic: "frog poster saying 'be nyse' beside the amphibian in a tank",
    aliases: ["nystatin", "mycostatin", "nilstat"],
    drugClass: "Polyene antifungal (topical/oral, not systemically absorbed)",
    mechanism:
      "Binds ergosterol in fungal cell membrane → forms pores → leakage of intracellular contents → fungicidal; poor absorption from GI tract and skin limits use to mucocutaneous Candida infections.",
    indications: [
      "Oral candidiasis (thrush) — suspension or lozenges",
      "Cutaneous candidiasis — topical cream/ointment",
      "Vulvovaginal candidiasis — topical vaginal preparations",
      "Candidal diaper dermatitis — topical",
    ],
    adverseEffects: [
      "Oral — nausea, vomiting, diarrhea (swallowed suspension)",
      "Topical — local irritation",
      "No systemic toxicity at standard doses (not absorbed)",
    ],
    boardsPearls: [
      "Polyene antifungal for mucocutaneous Candida only — not absorbed systemically",
      "Oral thrush and cutaneous/vaginal candidiasis — nystatin or topical azoles",
      "Too toxic for IV use — systemic candidiasis requires fluconazole or echinocandins",
      "vs fluconazole — nystatin topical/oral for superficial; fluconazole for esophageal/invasive disease",
      "vs amphotericin B — both polyenes bind ergosterol; nystatin only for local Candida",
      "Swish and swallow for oral thrush; treat concurrent vaginal/oral candidiasis in infants with diaper rash",
    ],
  },
  {
    id: "voriconazole",
    name: "Voriconazole",
    etymology:
      "vor- = brand/scaffold prefix + -iconazole = triazole antifungal (azole ring inhibits ergosterol synthesis)",
    mnemonic: "VORTEX in Wizard of Oz",
    aliases: ["voriconazole", "vfend", "triazole antifungal"],
    drugClass: "Triazole antifungal",
    mechanism:
      "Inhibits fungal cytochrome P450 lanosterol 14α-demethylase (CYP51) → blocks ergosterol synthesis → disrupts fungal cell membrane integrity → fungistatic/fungicidal depending on organism and concentration.",
    indications: [
      "Invasive aspergillosis — first-line therapy",
      "Serious Candida infections (including some azole-resistant species in specialist settings)",
      "Scedosporium and Fusarium infections (selected cases)",
      "Empiric antifungal therapy in febrile neutropenia when mold coverage needed (institution-dependent)",
    ],
    adverseEffects: [
      "Visual disturbances — photopsia, blurred vision, altered color perception (often transient)",
      "Hepatotoxicity — transaminase elevation; monitor LFTs",
      "Photosensitivity and rash (including Stevens-Johnson syndrome)",
      "QT prolongation",
      "Drug interactions — potent CYP2C19 inhibitor; many interaction warnings",
    ],
    boardsPearls: [
      "First-line for invasive aspergillosis — classic boards answer",
      "Visual disturbances are characteristic — warn patients; usually reversible",
      "NOT for mucormycosis (Mucor/Rhizopus) — amphotericin B is mainstay; voriconazole lacks reliable activity",
      "vs fluconazole — voriconazole has broader mold (Aspergillus) coverage; fluconazole mainly yeasts (Candida, Crypto)",
      "vs amphotericin B — voriconazole for invasive aspergillosis first line; ampho for mucormycosis and severe cryptococcal induction",
      "Peds: weight-based dosing in pediatric oncology/neutropenia; galactomannan monitoring for aspergillosis; LFT and vision monitoring",
    ],
  },
  {
    id: "bronchodilators",
    name: "Bronchodilator",
    etymology:
      "Greek bronchos = windpipe + Latin dilatare = to widen — drugs that relax bronchial smooth muscle and widen airways",
    aliases: [
      "bronchodilator",
      "bronchodilator agent",
      "bronchodilator drug",
      "bronchodilator therapy",
      "inhaled bronchodilator",
    ],
    drugClass: "Drug class",
    mechanism:
      "Relax bronchial smooth muscle and reduce bronchoconstriction via β₂-adrenergic agonism (↑ cAMP), muscarinic antagonism (block vagal bronchoconstriction), or methylxanthine phosphodiesterase inhibition (↑ cAMP) — restoring airway caliber in reactive airways disease.",
    indications: [
      "Acute bronchospasm (asthma exacerbation, COPD exacerbation)",
      "Maintenance bronchodilation in asthma and COPD (LABA, LAMA)",
      "Exercise-induced bronchospasm prophylaxis (SABA)",
      "Adjunct in acute severe asthma/COPD (nebulized SABA ± SAMA)",
    ],
    adverseEffects: [
      "β₂ agonists — tremor, tachycardia, hypokalemia, paradoxical bronchospasm (rare)",
      "Anticholinergic bronchodilators — dry mouth, urinary retention (systemic); less with inhaled agents",
      "Methylxanthines (theophylline) — nausea, seizures, arrhythmias (narrow therapeutic index)",
    ],
    boardsPearls: [
      "SABA (albuterol) — first-line rescue for acute asthma bronchospasm",
      "LABA (salmeterol, formoterol) — maintenance only; never monotherapy without ICS in asthma",
      "SAMA/LAMA (ipratropium, tiotropium) — anticholinergic bronchodilators; key in COPD",
      "Acute severe asthma — nebulized SABA ± ipratropium; systemic corticosteroids",
      "β₂-selective agonists still cause tachycardia at higher doses — watch in cardiac disease",
      "Theophylline — bronchodilator via PDE inhibition; drug interactions and toxicity monitoring",
      "vs corticosteroids — steroids reduce inflammation over hours-days; bronchodilators act within minutes on smooth muscle",
    ],
    distinguishFrom: [
      "Corticosteroids (inhaled/systemic) — anti-inflammatory controllers, not direct smooth-muscle relaxants",
      "Mast cell stabilizers (cromolyn) — prevent mediator release; weak acute bronchodilation",
      "Leukotriene modifiers — reduce leukotriene-mediated bronchoconstriction; not rescue therapy",
      "Epinephrine — nonselective α/β agonist; anaphylaxis and croup, not routine asthma maintenance",
    ],
  },
  {
    id: "albuterol",
    name: "Albuterol",
    etymology:
      "al- = beta-agonist naming element + butyl = four-carbon group + -terol = beta-agonist suffix",
    aliases: [
      "albuterol",
      "salbutamol",
      "ventolin",
      "proventil",
      "short-acting beta agonist",
      "saba",
    ],
    drugClass: "Short-acting β₂-adrenergic agonist (SABA)",
    mechanism:
      "Selective β₂ receptor agonism → ↑ adenylyl cyclase → ↑ cAMP → bronchial smooth muscle relaxation and ↓ mast cell mediator release.",
    indications: [
      "Acute bronchospasm (asthma, COPD exacerbation)",
      "Exercise-induced bronchospasm prophylaxis",
      "Hyperkalemia (drives K⁺ intracellularly with insulin)",
    ],
    adverseEffects: [
      "Tremor, tachycardia, palpitations",
      "Hypokalemia",
      "Paradoxical bronchospasm (rare)",
    ],
    boardsPearls: [
      "First-line rescue inhaler for acute asthma — SABA",
      "β₂-selective but tachycardia still occurs at higher doses",
      "Overuse (≥2 canisters/year) signals poor control — step up controller therapy",
      "Peds: same rescue role; spacer device improves delivery in young children",
    ],
  },
  {
    id: "isoproterenol",
    name: "Isoproterenol",
    etymology:
      "iso- = structural isomer + Greek pro- = before + Latin ad- = toward + -terenol = catecholamine/β-agonist suffix — synthetic catecholamine isomer of epinephrine",
    mnemonic: "iso-PRO-TUNNEL between two tents on the beta side (B1 = B2)",
    aliases: [
      "isoproterenol",
      "isoprenaline",
      "isoproterenol hydrochloride",
      "isuprel",
      "nonselective beta agonist",
      "beta-1 beta-2 agonist",
    ],
    drugClass: "Nonselective β-adrenergic agonist (β1 + β2)",
    mechanism:
      "Direct β1 and β2 receptor agonism → ↑ adenylyl cyclase → ↑ cAMP → increased heart rate and contractility (β1), bronchodilation and vasodilation (β2); no clinically significant α-adrenergic activity (unlike epinephrine).",
    indications: [
      "Bronchospasm (historical; largely replaced by selective β2 agonists)",
      "Symptomatic bradycardia or AV block (temporary chronotropic support)",
      "Torsades de pointes — increases heart rate to shorten QT (second-line after Mg²⁺)",
      "Nasal potential difference testing in cystic fibrosis workup — stimulates CFTR via β-adrenergic pathway",
      "Pharmacology research and cardiac stress testing (historical)",
    ],
    adverseEffects: [
      "Tachycardia, palpitations, arrhythmias",
      "Hypotension (β2-mediated vasodilation)",
      "Hypokalemia and increased myocardial oxygen demand",
      "Tremor, headache, flushing",
    ],
    boardsPearls: [
      "Isoproterenol = nonselective β agonist — β1 + β2; NO α activity",
      "vs epinephrine — epi has α1 vasoconstriction at higher doses; isoproterenol is pure β",
      "vs albuterol — albuterol is β2-selective bronchodilator; isoproterenol also strongly stimulates β1 (tachycardia)",
      "CF nasal PD test — amiloride then low-Cl⁻/isoproterenol perfusion; blunted response in CFTR defect",
      "Torsades — isoproterenol ↑ HR; magnesium is first-line",
      "β-blocker overdose — glucagon (not isoproterenol) is classic antidote; isoproterenol conceptually opposes β-blockade",
    ],
    distinguishFrom: [
      "Albuterol — β2-selective; preferred asthma rescue with less cardiac stimulation",
      "Epinephrine — α + β agonist; anaphylaxis and cardiac arrest",
      "Norepinephrine — predominantly α1 vasoconstriction with some β1",
      "Dobutamine — β1-selective inotrope for cardiogenic shock",
      "Glucagon — ↑ cAMP independent of β-receptors; antidote for β-blocker overdose",
    ],
    pediatrics:
      "Albuterol preferred over isoproterenol for pediatric bronchospasm. CF diagnostic nasal PD testing may use isoproterenol in specialized centers. Tachycardia and arrhythmia risk limits routine pediatric use.",
  },
  {
    id: "theophylline",
    name: "Theophylline",
    etymology:
      "Greek theion = sulfur-containing xanthine base + phyllon = leaf (found in tea leaves) + -ine = alkaloid suffix",
    aliases: [
      "theophylline",
      "aminophylline",
      "methylxanthine theophylline",
      "theo-dur",
      "theophylline oral",
      "theophylline iv",
    ],
    drugClass: "Methylxanthine / nonselective phosphodiesterase inhibitor",
    mechanism:
      "Nonselective phosphodiesterase inhibition → ↓ cAMP breakdown → ↑ cAMP in smooth muscle and other tissues; also nonselective adenosine receptor antagonist → bronchodilation and CNS/ cardiac stimulation.",
    indications: [
      "Asthma and COPD maintenance bronchodilator (second- or third-line after inhaled SABA/LABA/ICS)",
      "Apnea of prematurity (caffeine citrate preferred; theophylline historically used)",
      "Adjunct in refractory bronchospasm when inhaled therapy insufficient",
    ],
    adverseEffects: [
      "Narrow therapeutic index — nausea, vomiting, tremor, insomnia",
      "Tachycardia, arrhythmias, seizures (especially at toxic levels)",
      "Drug interactions via CYP1A2 (ciprofloxacin, cimetidine ↑ levels; smoking ↓ levels)",
      "Antagonizes adenosine used in cardiac stress testing",
    ],
    boardsPearls: [
      "Methylxanthine → PDE inhibitor → ↑ cAMP → bronchodilation (same pathway as β-agonists downstream)",
      "Also adenosine antagonist — blocks adenosine-mediated AV nodal slowing",
      "Narrow therapeutic window — toxicity causes seizures and arrhythmias",
      "CYP1A2 substrate — levels ↑ with macrolides/fluoroquinolones/cimetidine; ↓ with smoking",
      "Second-line asthma therapy — inhaled bronchodilators and steroids preferred",
      "vs caffeine — similar methylxanthine class; theophylline more selective boards focus for asthma",
    ],
  },
  {
    id: "caffeine",
    name: "Caffeine",
    etymology:
      "German Kaffee = coffee + -ine = alkaloid suffix (methylxanthine from coffee/tea)",
    aliases: [
      "caffeine",
      "caffeine citrate",
      "methylxanthine caffeine",
      "coffee caffeine",
      "caf citrate",
    ],
    drugClass: "Methylxanthine / CNS stimulant / phosphodiesterase inhibitor",
    mechanism:
      "Nonselective adenosine A₁/A₂ receptor antagonist → CNS stimulation and reduced drowsiness; phosphodiesterase inhibition → ↑ cAMP; weak diuresis from ↑ renal blood flow.",
    indications: [
      "Apnea of prematurity (caffeine citrate — reduces extubation failure and BPD risk)",
      "Adjunct analgesia (combined with acetaminophen/aspirin in some formulations)",
      "Migraine therapy (combined with analgesics in some OTC products)",
    ],
    adverseEffects: [
      "Insomnia, anxiety, tremor, palpitations",
      "Tachycardia and arrhythmias at high doses",
      "Withdrawal headache with abrupt cessation",
      "Excessive intake can trigger MAT or worsen arrhythmias in susceptible patients",
    ],
    boardsPearls: [
      "Methylxanthine — adenosine antagonist + PDE inhibitor → ↑ cAMP",
      "Neonatal apnea — caffeine citrate is standard; ↓ apnea/bradycardia episodes in preterm infants",
      "Blocks adenosine effects (including adenosine used in SVT cardioversion/stress testing)",
      "CYP1A2 metabolism — interacts like theophylline but less narrow index at typical doses",
      "vs theophylline — caffeine more CNS stimulant; theophylline more asthma/COPD bronchodilator focus",
    ],
  },
  {
    id: "cromolyn",
    name: "Cromolyn",
    etymology:
      "cromo- = chromone scaffold + -lyn = pharmaceutical suffix (sodium cromoglycate)",
    aliases: [
      "cromolyn",
      "cromolyn sodium",
      "sodium cromoglycate",
      "cromoglycate",
      "cromoglycate sodium",
      "intal",
      "mast cell stabilizer",
      "cromolyn inhaler",
      "inhaled cromolyn",
      "nasal cromolyn",
    ],
    drugClass: "Mast cell stabilizer",
    mechanism:
      "Inhibits mast cell degranulation after antigen/IgE cross-linking → prevents release of histamine, leukotrienes, and other mediators; does not reverse bronchoconstriction once it has started — prophylactic anti-inflammatory effect only.",
    indications: [
      "Mild persistent asthma prophylaxis (inhaled — largely supplanted by inhaled corticosteroids)",
      "Exercise-induced bronchospasm prophylaxis (inhaled before exercise)",
      "Allergic rhinitis (intranasal)",
      "Allergic conjunctivitis (ophthalmic)",
      "Mastocytosis-related GI symptoms (oral)",
      "Food allergy symptom prevention in selected patients",
    ],
    adverseEffects: [
      "Cough, throat irritation, bad taste (inhaled)",
      "Nasal irritation or sneezing (intranasal)",
      "Very low systemic toxicity — minimal absorption",
      "Paradoxical bronchospasm (rare)",
    ],
    boardsPearls: [
      "Mast cell stabilizer — prevents mediator release; NOT for acute bronchospasm",
      "Must use regularly or before allergen/exercise exposure for benefit",
      "vs albuterol (SABA) — rescue bronchodilator, not prophylactic stabilizer",
      "vs antihistamines — block receptors after mediator release; cromolyn blocks release upstream",
      "vs inhaled corticosteroids — ICS are preferred controllers; cromolyn is safer but less potent",
      "Nedocromil is a related mast cell stabilizer with similar use",
    ],
  },
  {
    id: "zileuton",
    name: "Zileuton",
    etymology: "zileu- = proprietary stem + -ton = pharmaceutical suffix",
    aliases: [
      "zileuton",
      "ziflo",
      "5-lipoxygenase inhibitor",
      "5 lipoxygenase inhibitor",
      "5-lox inhibitor",
      "leukotriene synthesis inhibitor",
    ],
    drugClass: "5-Lipoxygenase inhibitor (leukotriene pathway)",
    mechanism:
      "Inhibits 5-lipoxygenase (ALOX5) → blocks conversion of arachidonic acid to leukotrienes (LTB₄ and cysteinyl leukotrienes) → ↓ bronchoconstriction, mucus secretion, and neutrophil chemotaxis in asthma.",
    indications: [
      "Asthma maintenance therapy (oral — less commonly used than leukotriene receptor antagonists)",
      "Aspirin-exacerbated respiratory disease (AERD) — ↓ leukotriene overproduction when COX is blocked",
    ],
    adverseEffects: [
      "Hepatotoxicity — monitor LFTs (most distinctive adverse effect vs montelukast)",
      "Headache, abdominal pain, nausea",
      "Elevated liver enzymes — may require discontinuation",
    ],
    boardsPearls: [
      "Inhibits 5-LOX enzyme — blocks leukotriene synthesis upstream",
      "vs montelukast/zafirlukast — CysLT1 receptor antagonists downstream of synthesis",
      "vs NSAIDs — aspirin inhibits COX, not lipoxygenase; NSAIDs can worsen AERD by shunting to leukotrienes",
      "Hepatotoxicity monitoring required — classic distinguishing toxicity",
      "Arachidonic acid → PLA₂ → 5-LOX (zileuton) → leukotrienes → CysLT1 (montelukast)",
    ],
  },
  {
    id: "montelukast",
    name: "Montelukast",
    etymology:
      "monte- = proprietary stem + -lukast = leukotriene antagonist suffix",
    aliases: [
      "montelukast",
      "montelukast sodium",
      "singulair",
      "cyslt1 antagonist montelukast",
      "leukotriene receptor antagonist montelukast",
      "leukotriene modifier montelukast",
    ],
    drugClass: "Cysteinyl leukotriene (CysLT1) receptor antagonist",
    mechanism:
      "Selective competitive antagonist at cysteinyl leukotriene type 1 (CysLT1) receptor → blocks LTD₄/LTE₄-mediated bronchoconstriction, mucus secretion, and eosinophil recruitment downstream of 5-lipoxygenase pathway — does not inhibit leukotriene synthesis (unlike zileuton).",
    indications: [
      "Asthma maintenance therapy — especially exercise-induced and aspirin-sensitive asthma",
      "Allergic rhinitis",
      "Aspirin-exacerbated respiratory disease (AERD) — blocks leukotriene-mediated bronchospasm when COX inhibited",
    ],
    adverseEffects: [
      "Headache, abdominal pain",
      "Neuropsychiatric events (mood changes, suicidality — FDA warning; monitor)",
      "Eosinophilic granulomatosis with polyangiitis (Churg-Strauss) unmasking when oral steroids tapered (rare)",
      "Generally well tolerated — no routine LFT monitoring (vs zileuton)",
    ],
    boardsPearls: [
      "Montelukast = CysLT1 receptor antagonist — blocks leukotriene effects downstream",
      "vs zileuton — zileuton inhibits 5-LOX enzyme (hepatotoxicity monitoring); montelukast blocks receptor",
      "vs NSAIDs — aspirin inhibits COX; in AERD, COX block shunts arachidonate to leukotrienes → montelukast helps",
      "Arachidonic acid → 5-LOX → leukotrienes → CysLT1 (montelukast)",
      "Once-daily oral — popular pediatric asthma controller",
      "Not for acute bronchospasm — maintenance therapy",
    ],
  },
  {
    id: "zafirlukast",
    name: "Zafirlukast",
    etymology:
      "zafir- = proprietary stem + -lukast = leukotriene antagonist suffix",
    aliases: [
      "zafirlukast",
      "accolate",
      "cyslt1 antagonist zafirlukast",
      "leukotriene receptor antagonist zafirlukast",
      "leukotriene modifier zafirlukast",
    ],
    drugClass: "Cysteinyl leukotriene (CysLT1) receptor antagonist",
    mechanism:
      "Competitive antagonist at CysLT1 receptor → blocks cysteinyl leukotriene (LTD₄/LTE₄) effects on bronchial smooth muscle and vasculature → ↓ bronchoconstriction and inflammation in asthma; same receptor target as montelukast with twice-daily dosing and CYP2C9 metabolism.",
    indications: [
      "Asthma maintenance therapy",
      "Aspirin-exacerbated respiratory disease (AERD)",
    ],
    adverseEffects: [
      "Headache, nausea, diarrhea",
      "Hepatotoxicity — monitor LFTs (less common than zileuton but reported)",
      "Neuropsychiatric symptoms (less prominent labeling focus than montelukast)",
      "Drug interactions via CYP2C9 inhibition (warfarin — ↑ INR)",
    ],
    boardsPearls: [
      "Zafirlukast = CysLT1 antagonist — same class as montelukast",
      "vs montelukast — zafirlukast BID dosing; montelukast once daily and more commonly tested",
      "vs zileuton — receptor antagonist vs 5-LOX enzyme inhibitor",
      "CYP2C9 interaction — can increase warfarin effect",
      "Leukotriene pathway: arachidonate → 5-LOX (zileuton) → leukotrienes → CysLT1 (montelukast/zafirlukast)",
      "Not for acute asthma attack — controller medication",
    ],
  },
  {
    id: "omalizumab",
    name: "Omalizumab",
    etymology:
      "oma- = monoclonal antibody prefix + -lizumab = humanized IgG suffix (anti-IgE biologic)",
    aliases: [
      "omalizumab",
      "xolair",
      "anti-ige",
      "anti ige",
      "anti-ige antibody",
      "anti ige antibody",
      "ige monoclonal antibody",
      "monoclonal anti-ige",
    ],
    drugClass: "Monoclonal anti-IgE antibody (biologic)",
    mechanism:
      "Binds free IgE at the same site FcεRI uses → prevents IgE attachment to mast cells and basophils → ↓ surface FcεRI expression over time → blunts allergen-induced mast cell degranulation and downstream allergic inflammation.",
    indications: [
      "Moderate-to-severe persistent allergic asthma uncontrolled on ICS (elevated IgE, positive skin testing or aeroallergen sensitivity)",
      "Chronic spontaneous urticaria refractory to antihistamines",
      "Nasal polyps with asthma (often with other biologics in practice)",
      "Food allergy desensitization protocols (specialist settings — emerging use)",
    ],
    adverseEffects: [
      "Injection-site reactions",
      "Headache, upper respiratory symptoms",
      "Anaphylaxis to omalizumab itself (observe after injection)",
      "Malignancy signal debated — not established causal on Step 1",
    ],
    boardsPearls: [
      "Anti-IgE monoclonal — treats allergic asthma by preventing IgE-FcεRI interaction",
      "Does NOT treat acute bronchospasm — controller/biologic, not rescue",
      "vs montelukast — leukotriene receptor antagonist, not IgE targeted",
      "vs cromolyn — stabilizes mast cells; omalizumab removes IgE trigger",
      "Type I hypersensitivity pathway: IL-4 → IgE → FcεRI → degranulation; omalizumab blocks at IgE step",
      "Risk of anaphylaxis to the drug — administer in monitored setting initially",
    ],
  },
  {
    id: "methimazole",
    name: "Methimazole",
    etymology: "meth- = methyl + imidazole = azole ring",
    aliases: ["methimazole", "tapazole", "thiamazole", "mth"],
    drugClass: "Antithyroid agent (thionamide)",
    mechanism:
      "Inhibits thyroid peroxidase → blocks iodine organification and coupling of iodotyrosines → ↓ T3/T4 synthesis; does not block peripheral T4→T3 conversion (unlike propylthiouracil).",
    indications: [
      "Hyperthyroidism (Graves disease) — first-line thionamide in nonpregnant adults",
      "Preparation for thyroidectomy or radioiodine",
      "Thyroid storm (second-line to PTU when peripheral deiodinase block needed — PTU preferred)",
    ],
    adverseEffects: [
      "Agranulocytosis (rare but serious — sore throat/fever → stop drug)",
      "Hepatotoxicity (cholestatic pattern more common than with PTU)",
      "Teratogenic — aplasia cutis, choanal atresia, esophageal atresia (avoid in first trimester; see aplasia cutis entry)",
      "Rash, arthralgias",
    ],
    boardsPearls: [
      "Inhibits thyroid hormone synthesis — does not block release of stored hormone (takes weeks)",
      "Agranulocytosis — counsel to report fever/sore throat immediately",
      "Once-daily dosing vs propylthiouracil (PTU) three times daily",
      "Pregnancy: avoid in first trimester (teratogenic); preferred in 2nd/3rd trimester over PTU (hepatotoxicity)",
      "vs propylthiouracil — methimazole does not inhibit peripheral 5′-deiodinase; PTU preferred in thyroid storm and 1st trimester",
      "β-blocker (propranolol) treats adrenergic symptoms while antithyroid drug takes effect",
      "Peds: Graves disease in adolescents — same agranulocytosis monitoring",
    ],
  },
  {
    id: "propylthiouracil",
    name: "Propylthiouracil",
    etymology:
      "propyl = three-carbon alkyl chain + thio- = sulfur + uracil = pyrimidine base",
    aliases: ["propylthiouracil", "ptu", "propyl thiouracil"],
    drugClass: "Antithyroid agent (thionamide)",
    mechanism:
      "Inhibits thyroid peroxidase → blocks iodine organification and coupling → ↓ T3/T4 synthesis; also inhibits peripheral 5′-deiodinase → ↓ T4→T3 conversion (unique vs methimazole).",
    indications: [
      "Hyperthyroidism (Graves disease)",
      "Thyroid storm — preferred thionamide (blocks peripheral T4→T3 conversion)",
      "First trimester hyperthyroidism in pregnancy (when antithyroid drug required)",
      "Preparation for thyroidectomy or radioiodine",
    ],
    adverseEffects: [
      "Agranulocytosis (rare but serious — sore throat/fever → stop drug)",
      "Hepatotoxicity — including fulminant hepatic failure (more common/severe than methimazole)",
      "ANCA-associated vasculitis (rare)",
      "Rash, arthralgias, taste disturbance",
    ],
    boardsPearls: [
      "Only thionamide that blocks peripheral 5′-deiodinase → ↓ T4→T3 — preferred in thyroid storm",
      "First trimester pregnancy — preferred over methimazole (methimazole teratogenic: aplasia cutis, choanal atresia)",
      "Second/third trimester — switch to methimazole when possible (PTU hepatotoxicity risk)",
      "Three-times-daily dosing vs once-daily methimazole",
      "vs methimazole — PTU adds peripheral deiodinase inhibition; methimazole has higher teratogenicity in 1st trimester",
      "Agranulocytosis risk shared with methimazole — report fever/sore throat immediately",
      "β-blocker (propranolol) treats adrenergic symptoms while antithyroid drug takes effect",
    ],
  },
  {
    id: "radioactive-iodine",
    name: "Radioactive Iodine",
    etymology:
      "Latin radius = ray + activus = active + Greek iodes = violet-colored — radioisotopes of iodine (primarily I-131 for therapy, I-123 for diagnostic imaging) concentrated by thyroid follicular cells via sodium/iodide symporter (NIS)",
    aliases: [
      "radioactive iodine",
      "radioiodine",
      "radio iodine",
      "rai",
      "i-131",
      "iodine-131",
      "iodine 131",
      "i131",
      "sodium iodide i-131",
      "radioactive iodine ablation",
      "radioiodine ablation",
      "radioiodine therapy",
    ],
    drugClass: "Radiopharmaceutical (thyroid-directed beta emitter)",
    mechanism:
      "Oral sodium iodide (I-131) is trapped by thyroid follicular cells via NIS (same mechanism as dietary iodide) → β-particle emission delivers localized radiation → destroys functioning thyroid tissue over weeks to months → permanent hypothyroidism in ablative doses; I-123 (diagnostic) emits γ-rays for uptake scans without therapeutic tissue destruction.",
    indications: [
      "Definitive therapy for Graves disease hyperthyroidism",
      "Ablative therapy for differentiated thyroid carcinoma after total thyroidectomy",
      "Toxic multinodular goiter (selected cases)",
      "Diagnostic thyroid uptake scan (I-123 tracer — distinguishes Graves vs thyroiditis)",
    ],
    adverseEffects: [
      "Hypothyroidism — expected after ablative dose; lifelong levothyroxine replacement",
      "Transient worsening of hyperthyroidism early after dose (released thyroid hormone)",
      "Radiation thyroiditis and sialadenitis (salivary gland inflammation)",
      "Teratogenic — absolutely contraindicated in pregnancy",
      "Contraindicated during breastfeeding",
      "Secondary malignancy risk (debated; long-term surveillance)",
    ],
    boardsPearls: [
      "I-131 = therapeutic radioactive iodine; I-123 = diagnostic uptake scan isotope",
      "Thyroid traps iodine via NIS — RAI selectively destroys thyroid tissue",
      "Graves definitive options: methimazole, RAI, or thyroidectomy — RAI causes permanent hypothyroidism",
      "Thyroiditis: ↑ T4/T3 but ↓ RAI uptake (leaked hormone, gland not trapping) — vs Graves ↑ uptake",
      "Pretreat hyperthyroid patients with methimazole before RAI to avoid thyroid storm from hormone release",
      "Contraindicated in pregnancy and breastfeeding — use methimazole/PTU in 1st trimester if needed",
      "vs methimazole — medical therapy reversible; RAI permanently ablates thyroid",
      "vs thyroidectomy — surgical alternative; both require levothyroxine after total ablation",
      "Differentiated thyroid cancer — total thyroidectomy then I-131 ablation of remnant/metastases",
    ],
  },
  {
    id: "cinacalcet",
    name: "Cinacalcet",
    etymology:
      "cina- (proprietary prefix) + calc- = calcium + -et = drug suffix — calcimimetic agent that allosterically sensitizes the calcium-sensing receptor (CaSR) to extracellular calcium",
    mnemonic: "CALCULATOR in the hands of the PTH professor at the dig site",
    aliases: [
      "cinacalcet",
      "cinacalcet hydrochloride",
      "sensipar",
      "mimpara",
      "calcimimetic",
      "calcimimetic agent",
    ],
    drugClass: "Calcimimetic (CaSR allosteric activator)",
    mechanism:
      "Allosterically activates parathyroid calcium-sensing receptor (CaSR) → ↑ receptor sensitivity to extracellular Ca²⁺ → ↓ PTH secretion → ↓ bone resorption, ↓ renal 1α-hydroxylase activity, and ↓ serum calcium and phosphate (in secondary hyperparathyroidism).",
    indications: [
      "Secondary hyperparathyroidism in chronic kidney disease patients on dialysis",
      "Primary hyperparathyroidism when parathyroidectomy is contraindicated or declined",
      "Hypercalcemia in parathyroid carcinoma",
    ],
    adverseEffects: [
      "Hypocalcemia — most important; monitor serum calcium frequently",
      "Nausea, vomiting (common)",
      "Headache, paresthesias (with hypocalcemia)",
      "QT prolongation risk with severe hypocalcemia",
      "Adynamic bone disease if PTH over-suppressed in CKD",
    ],
    boardsPearls: [
      "Cinacalcet = calcimimetic → activates CaSR → ↓ PTH → ↓ calcium",
      "Secondary hyperparathyroidism on dialysis — cinacalcet or parathyroidectomy",
      "vs parathyroidectomy — cinacalcet is medical alternative when surgery not feasible",
      "vs bisphosphonates — bisphosphonates ↓ bone resorption without CaSR; cinacalcet ↓ PTH directly",
      "vs calcitriol — calcitriol suppresses PTH indirectly via ↑ Ca²⁺ absorption; cinacalcet acts at CaSR",
      "Monitor calcium — hypocalcemia is main toxicity",
      "FHH (familial hypocalciuric hypercalcemia) — do NOT use cinacalcet or parathyroidectomy; benign CASR mutation",
    ],
  },
  {
    id: "cyclophosphamide",
    name: "Cyclophosphamide",
    etymology:
      "cyclo = ring + phosphor = phosphate + amide = nitrogen carbonyl group",
    aliases: ["cyclophosphamide", "cytoxan"],
    drugClass: "Alkylating agent / immunosuppressant",
    mechanism:
      "Prodrug activated by hepatic CYP → phosphoramide mustard cross-links DNA → cell cycle–nonspecific cytotoxicity; also suppresses B and T lymphocytes.",
    indications: [
      "ANCA-associated vasculitis (induction with glucocorticoids)",
      "Severe lupus nephritis",
      "Rheumatoid arthritis (refractory)",
      "Lymphomas and solid tumors (oncology dosing)",
    ],
    adverseEffects: [
      "Hemorrhagic cystitis (acrolein metabolite — prevent with mesna and hydration)",
      "Myelosuppression",
      "Infertility and teratogenicity",
      "Bladder cancer (long-term)",
      "SIADH",
    ],
    boardsPearls: [
      "Hemorrhagic cystitis — mesna binds acrolein; maintain high urine output",
      "ANCA vasculitis induction — alternative to rituximab",
      "Teratogenic — contraception mandatory during and after therapy",
      "Peds: used in severe pediatric vasculitis and nephritis; same hemorrhagic cystitis prevention",
    ],
  },
  {
    id: "alkylating-agents",
    name: "Alkylating Agent",
    etymology:
      "alkyl = hydrocarbon radical + -ating = forming + agent = substance — class of drugs that donate alkyl groups to DNA, forming covalent cross-links that prevent replication",
    aliases: [
      "alkylating agent",
      "alkylating agents",
      "alkylating chemotherapy",
      "alkylating drug",
      "alkylating drugs",
      "dna alkylating agent",
      "nitrogen mustard",
      "nitrogen mustards",
    ],
    drugClass: "Alkylating agent drug class (anticancer / immunosuppressant)",
    mechanism:
      "Transfer alkyl groups to DNA bases (especially guanine N7) → intrastrand and interstrand cross-links → block DNA replication and transcription — cell cycle–nonspecific cytotoxicity; at lower doses suppress lymphocyte proliferation (immunosuppression).",
    indications: [
      "Lymphomas and leukemias (cyclophosphamide, ifosfamide, bendamustine)",
      "Solid tumors (cyclophosphamide, temozolomide for brain tumors)",
      "ANCA-associated vasculitis and severe lupus nephritis (cyclophosphamide induction)",
      "Bone marrow ablation before stem cell transplant (busulfan, cyclophosphamide)",
      "CNS tumors — nitrosoureas (carmustine, lomustine) cross blood–brain barrier",
    ],
    adverseEffects: [
      "Myelosuppression — dose-limiting for most agents",
      "Hemorrhagic cystitis — cyclophosphamide/ifosfamide (acrolein metabolite; prevent with mesna + hydration)",
      "Infertility and teratogenicity — alkylate germ cells and developing fetus",
      "Secondary malignancies (AML, bladder cancer) — especially with prolonged exposure",
      "Pulmonary fibrosis — busulfan; nausea — common class effect",
      "SIADH — cyclophosphamide",
    ],
    boardsPearls: [
      "Alkylating agents cross-link DNA — cell cycle NONSPECIFIC (work in all phases)",
      "Cyclophosphamide/ifosfamide — hemorrhagic cystitis; mesna + high urine output prevent acrolein injury",
      "Nitrosoureas (carmustine, lomustine) — cross BBB for CNS tumors",
      "Busulfan — bone marrow transplant conditioning; pulmonary fibrosis risk",
      "vs antimetabolites — antimetabolites are S-phase specific; alkylators are nonspecific",
      "vs platinum agents — platinum forms DNA adducts; often grouped separately but similar DNA damage concept",
      "Teratogenic — contraception required during therapy",
      "ANCA vasculitis — cyclophosphamide or rituximab for induction",
    ],
  },
  {
    id: "cyclosporine",
    name: "Cyclosporine",
    etymology: "cyclo = ring + sporine = fungal spore-derived peptide",
    aliases: [
      "cyclosporine",
      "ciclosporin",
      "cyclosporin",
      "neoral",
      "sandimmune",
    ],
    drugClass: "Calcineurin inhibitor (immunosuppressant)",
    mechanism:
      "Binds cyclophilin → inhibits calcineurin → blocks NFAT dephosphorylation → ↓ IL-2 transcription → ↓ T-cell activation.",
    indications: [
      "Solid organ transplant rejection prophylaxis",
      "Severe psoriasis and atopic dermatitis (systemic)",
      "Rheumatoid arthritis, uveitis (selected cases)",
    ],
    adverseEffects: [
      "Nephrotoxicity (vasoconstriction — dose-dependent)",
      "Hypertension, hyperlipidemia, gingival hyperplasia, hirsutism",
      "Neurotoxicity (tremor, PRES)",
      "Increased infection and malignancy risk",
    ],
    boardsPearls: [
      "Calcineurin inhibitor — same pathway as tacrolimus; binds cyclophilin (vs FKBP for tacrolimus)",
      "Nephrotoxicity is dose- and trough-level–dependent — monitor levels",
      "CYP3A4 substrate — many drug interactions (azole antifungals ↑ levels; rifampin ↓ levels)",
      "vs tacrolimus — cyclosporine causes more gingival hyperplasia and hirsutism",
      "Peds: pediatric transplant immunosuppression; growth and infection monitoring",
    ],
  },
  {
    id: "azathioprine",
    name: "Azathioprine",
    etymology:
      "Greek a- = without + zathion = sulfur + purine = heterocyclic base — imidazole derivative prodrug converted to mercaptopurine",
    aliases: [
      "azathioprine",
      "aza",
      "imuran",
      "6-mercaptopurine prodrug",
      "mercaptopurine prodrug",
    ],
    drugClass: "Antimetabolite immunosuppressant (purine analog prodrug)",
    mechanism:
      "Prodrug converted nonenzymatically and via glutathione to 6-mercaptopurine (6-MP) → metabolites inhibit de novo purine synthesis and purine salvage → ↓ lymphocyte proliferation; metabolism via TPMT and xanthine oxidase.",
    indications: [
      "Solid organ transplant rejection prophylaxis (with calcineurin inhibitor ± corticosteroids)",
      "Crohn disease and ulcerative colitis maintenance",
      "Systemic lupus erythematosus and autoimmune hepatitis",
      "Myasthenia gravis and other refractory autoimmune diseases",
      "Alternative to mycophenolate in selected transplant regimens",
    ],
    adverseEffects: [
      "Myelosuppression (leukopenia, thrombocytopenia — dose-related; worse with TPMT deficiency)",
      "Hepatotoxicity (hepatitis, veno-occlusive disease in transplant)",
      "Pancreatitis (especially in IBD)",
      "Increased infection and lymphoproliferative malignancy risk",
      "GI intolerance (nausea, vomiting)",
      "Teratogenic — avoid in pregnancy",
    ],
    boardsPearls: [
      "Prodrug of 6-mercaptopurine (6-MP) — purine antimetabolite immunosuppressant",
      "TPMT deficiency → ↑ 6-TP metabolites → severe myelosuppression — test TPMT when feasible",
      "Contraindicated with allopurinol or febuxostat — xanthine oxidase inhibition ↑ 6-MP toxicity → fatal marrow suppression",
      "vs mycophenolate — MMF blocks IMPDH (de novo guanine synthesis); azathioprine via 6-MP purine antimetabolite",
      "vs methotrexate — MTX is antifolate; azathioprine is purine analog",
      "Monitor CBC and LFTs; dose-reduce or stop if leukopenia",
      "Live vaccines contraindicated during immunosuppression",
      "Peds: used in pediatric IBD and transplant; TPMT testing and allopurinol interaction same as adults",
    ],
  },
  {
    id: "mycophenolate",
    name: "Mycophenolate",
    etymology:
      "Greek mykes = fungus + phenyl + -ate = salt/ester — originally isolated from Penicillium; mofetil = morpholinoethyl ester prodrug",
    aliases: [
      "mycophenolate",
      "mycophenolate mofetil",
      "mmf",
      "cellcept",
      "mycophenolic acid",
      "mpa",
      "mycophenolate sodium",
      "myfortic",
    ],
    drugClass: "Antiproliferative immunosuppressant",
    mechanism:
      "Active metabolite mycophenolic acid inhibits inosine monophosphate dehydrogenase (IMPDH) → blocks de novo guanine nucleotide synthesis — lymphocytes depend heavily on de novo purine pathway (unlike most cells that use salvage) → selective ↓ T- and B-lymphocyte proliferation.",
    indications: [
      "Solid organ transplant rejection prophylaxis (with calcineurin inhibitor ± corticosteroids)",
      "Lupus nephritis and other autoimmune glomerulonephritides",
      "Myasthenia gravis and some refractory autoimmune cytopenias (off-label)",
    ],
    adverseEffects: [
      "GI intolerance (diarrhea, nausea, abdominal pain — common)",
      "Myelosuppression (leukopenia, anemia)",
      "Teratogenic — contraindicated in pregnancy (increased miscarriage and malformation risk)",
      "Increased infection and lymphoproliferative disorder risk",
      "Pure red cell aplasia (rare)",
    ],
    boardsPearls: [
      "Mycophenolate mofetil (MMF) = oral prodrug of mycophenolic acid; mycophenolate sodium (Myfortic) is enteric-coated MPA",
      "IMPDH inhibitor — blocks de novo purine synthesis in lymphocytes",
      "Transplant triple therapy often includes MMF + tacrolimus/cyclosporine + steroid",
      "Teratogenic — contraception mandatory; avoid in pregnancy",
      "vs azathioprine — azathioprine inhibits purine synthesis via different pathway (6-MP metabolite)",
      "vs calcineurin inhibitors — MMF antiproliferative, not calcineurin/NFAT blockade",
      "Diarrhea is common — distinguish from CMV colitis in transplant patients",
      "Peds: pediatric kidney transplant and lupus nephritis; teratogenic — contraception required in adolescents",
    ],
  },
  {
    id: "sirolimus",
    name: "Sirolimu",
    etymology:
      "Sirolimus from Streptomyces hygroscopicus isolate from Easter Island (Rapa Nui) soil — also called rapamycin; -imus = immunosuppressant suffix",
    aliases: [
      "sirolimus",
      "rapamycin",
      "rapamune",
      "mtor inhibitor sirolimus",
      "mammalian target of rapamycin inhibitor",
    ],
    drugClass: "mTOR inhibitor (immunosuppressant)",
    mechanism:
      "Binds FKBP-12 (same immunophilin as tacrolimus) → inhibits mTOR (mammalian target of rapamycin) → blocks IL-2 and growth factor–driven clonal T-cell proliferation downstream of calcineurin/NFAT pathway — cytostatic rather than calcineurin blockade.",
    indications: [
      "Solid organ transplant rejection prophylaxis (often kidney — CNI-sparing or combination regimens)",
      "Drug-eluting coronary stents (local antiproliferative coating to reduce restenosis)",
      "Lymphangioleiomyomatosis (LAM)",
      "Selected vascular malformations and tuberous sclerosis–associated tumors (everolimus related agent)",
    ],
    adverseEffects: [
      "Hyperlipidemia (↑ cholesterol and triglycerides)",
      "Mouth ulcers (aphthous stomatitis)",
      "Myelosuppression (thrombocytopenia, anemia)",
      "Impaired wound healing and lymphocele (especially post-transplant)",
      "Interstitial pneumonitis (rare)",
      "Less nephrotoxic than calcineurin inhibitors but slower wound healing",
    ],
    boardsPearls: [
      "mTOR inhibitor — blocks T-cell proliferation downstream of IL-2 receptor signaling",
      "Binds FKBP-12 like tacrolimus but inhibits mTOR, NOT calcineurin",
      "Drug-eluting stents release sirolimus (or everolimus/paclitaxel) to ↓ neointimal hyperplasia",
      "vs cyclosporine/tacrolimus — CNIs block calcineurin → ↓ IL-2 transcription; sirolimus blocks mTOR after IL-2 signal",
      "Hyperlipidemia and mouth ulcers are characteristic toxicities",
      "CYP3A4 substrate — same interaction concerns as calcineurin inhibitors",
    ],
  },
  {
    id: "infliximab",
    name: "Infliximab",
    etymology:
      "inflix- = TNF antibody naming element + -xi- = chimeric + -mab = monoclonal antibody",
    aliases: ["infliximab", "remicade"],
    drugClass: "Anti–TNF-α monoclonal antibody (chimeric)",
    mechanism:
      "Chimeric (mouse-human) monoclonal antibody against TNF-α → prevents TNF-α receptor binding → ↓ pro-inflammatory cytokine signaling.",
    indications: [
      "Crohn disease and ulcerative colitis",
      "Rheumatoid arthritis",
      "Psoriasis and psoriatic arthritis",
      "Ankylosing spondylitis",
    ],
    adverseEffects: [
      "Infusion reactions (more common than fully human adalimumab)",
      "Reactivation of latent tuberculosis",
      "Increased infection risk",
      "Drug-induced lupus, positive ANA",
      "Heart failure exacerbation",
    ],
    boardsPearls: [
      "Chimeric anti-TNF — screen for latent TB before starting; avoid live vaccines",
      "IV infusion — higher infusion reaction risk vs subcutaneous adalimumab",
      "Same class warnings as adalimumab: TB reactivation, HF, demyelination",
      "Peds: approved for pediatric Crohn disease and JIA; same TB screening required",
    ],
  },
  {
    id: "hydralazine",
    name: "Hydralazine",
    etymology: "hydra- = hydrazine-related + -azine = nitrogen ring suffix",
    mnemonic:
      "HYDRO boat helping the capsizing ship crew by blowing into the tubes (arterioles) nitrous gas to dilate them. Red sleeves on lady on it dilated (arterioles)",
    aliases: ["hydralazine", "apresoline"],
    drugClass: "Direct arteriolar vasodilator",
    mechanism:
      "↑ cGMP in vascular smooth muscle → arteriolar vasodilation → ↓ afterload; exact molecular target incompletely defined (may involve K⁺ channel opening).",
    indications: [
      "Hypertension (often with isosorbide dinitrate in heart failure)",
      "Heart failure with reduced ejection fraction (BiDil: hydralazine + isosorbide in African American patients)",
      "Hypertensive emergency in pregnancy (selected cases)",
    ],
    adverseEffects: [
      "Reflex tachycardia, fluid retention",
      "Drug-induced lupus (slow acetylators — positive ANA, anti-histone antibodies)",
      "Headache, flushing",
      "Hemolytic anemia (rare)",
    ],
    boardsPearls: [
      "Drug-induced lupus — anti-histone antibodies; usually reverses on discontinuation",
      "Slow acetylators (NAT2) at higher risk of lupus and toxicity",
      "Combine with β-blocker to blunt reflex tachycardia",
      "Peds: rarely used; same lupus risk in slow acetylators",
    ],
  },
  {
    id: "nitroprusside",
    name: "Nitroprusside",
    etymology:
      "nitro = nitroso/nitric oxide–releasing moiety + pruss- = Prussian blue (ferricyanide) + -ide = chemical suffix — sodium nitroprusside contains Fe²⁺ coordinated to cyanide and nitric oxide ligands",
    mnemonic:
      "NITRO PRESSURE speedboat with NO exhaust (vasodilation). Person on it has dilated red sleeves (arteries) and blue pants (veins). Cyanide gas dumped in his face (metabolized from nitroprusside)",
    aliases: [
      "nitroprusside",
      "sodium nitroprusside",
      "snp",
      "nipride",
      "nitroprusside sodium",
    ],
    drugClass: "Balanced arteriolar and venous vasodilator (nitrovasodilator)",
    mechanism:
      "Releases nitric oxide (NO) nonenzymatically in vascular smooth muscle → activates guanylate cyclase → ↑ cGMP → simultaneous arteriolar and venous dilation → ↓ preload and afterload; metabolism releases cyanide (then thiocyanate via rhodanese in liver).",
    indications: [
      "Hypertensive emergency",
      "Acute severe heart failure / afterload reduction (with careful monitoring)",
      "Controlled hypotension during surgery (specialist use)",
    ],
    adverseEffects: [
      "Profound hypotension with reflex tachycardia",
      "Cyanide toxicity — metabolic acidosis, confusion, seizures (prolonged high-dose infusion)",
      "Thiocyanate toxicity — especially in renal failure (psychosis, weakness)",
      "Increased intracranial pressure (cerebral vasodilation)",
      "Coronary steal phenomenon (theoretical concern)",
    ],
    boardsPearls: [
      "Balanced vasodilator — ↓ preload AND afterload (vs nitroglycerin = mainly venodilator)",
      "Short-acting IV infusion — titratable hypertensive emergency drug",
      "Cyanide toxicity from nitroprusside metabolism — lactic acidosis + altered mental status",
      "Antidote for cyanide: hydroxocobalamin, sodium thiosulfate, or amyl nitrite/sodium nitrite (forms cyanomethemoglobin)",
      "Thiocyanate accumulates in renal failure — monitor prolonged infusions",
      "vs nitroglycerin — nitroprusside dilates arteries and veins; nitroglycerin mainly veins",
      "Peds: rarely used; same cyanide toxicity risk with prolonged infusion",
    ],
  },
  {
    id: "osmotic-diuretic",
    name: "Osmotic Diuretic",
    etymology: "Greek osmos = push/thrust + Latin di- = apart + urina = urine",
    aliases: ["osmotic diuretic", "osmotic agent"],
    drugClass: "Osmotic diuretic class",
    mechanism:
      "Freely filtered at glomerulus and poorly reabsorbed → ↑ luminal osmolarity in proximal tubule and loop → water retained in tubule → osmotic diuresis; mannitol also draws water osmotically from extracellular compartments (brain, eye) across intact barriers.",
    indications: [
      "Elevated intracranial pressure / cerebral edema (mannitol)",
      "Acute angle-closure glaucoma before definitive treatment (mannitol)",
      "Oliguric acute kidney injury — test of renal responsiveness (mannitol)",
      "Urea (less common) for similar osmotic effects",
    ],
    adverseEffects: [
      "Volume overload and pulmonary edema if osmotic shift expands intravascular volume",
      "Hyponatremia or hypernatremia depending on free-water shifts",
      "Rebound intracranial hypertension when osmolyte crosses disrupted blood-brain barrier",
      "Acute kidney injury in already oliguric patients",
    ],
    boardsPearls: [
      "Freely filtered, not reabsorbed → ↑ tubular osmolarity → water follows into urine",
      "Mannitol — classic agent; ↓ ICP by drawing water from brain",
      "Contraindicated in anuria and active intracranial hemorrhage",
      "Rebound ICP when mannitol equilibrates across disrupted BBB",
      "vs loop/thiazide — no direct Na⁺ transporter block; works by osmotic gradient",
      "Peds: mannitol for pediatric elevated ICP; same anuria contraindication",
    ],
  },
  {
    id: "mannitol",
    name: "Mannitol",
    etymology: "manna sugar alcohol + -itol = sugar alcohol suffix",
    mnemonic: "TALL MAN at the race track.",
    aliases: ["mannitol", "osmitrol"],
    drugClass: "Osmotic diuretic",
    mechanism:
      "Freely filtered at glomerulus, not reabsorbed → ↑ tubular osmolarity → holds water in lumen → osmotic diuresis; also draws water from brain and eye across BBB.",
    indications: [
      "Elevated intracranial pressure / cerebral edema",
      "Acute angle-closure glaucoma (before definitive treatment)",
      "Oliguric acute kidney injury (test of renal responsiveness)",
    ],
    adverseEffects: [
      "Volume overload and pulmonary edema (if osmotic effect draws fluid into intravascular space)",
      "Hyponatremia or hypernatremia (depending on water shifts)",
      "Rebound intracranial hypertension if BBB disrupted",
      "Acute kidney injury (especially if already oliguric)",
    ],
    boardsPearls: [
      "Osmotic diuretic — ↑ serum osmolality draws water from brain → ↓ ICP",
      "Contraindicated in anuria and active intracranial hemorrhage",
      "Rebound ICP elevation when mannitol crosses disrupted BBB",
      "Peds: used for elevated ICP in traumatic brain injury; same osmotic mechanism",
    ],
  },
  {
    id: "hypertonic-saline",
    name: "Hypertonic Saline",
    etymology:
      "Greek hyper = above + Latin tonicus = tension + sal = salt + aqua = water — sodium chloride solution with osmolarity exceeding plasma (~3% NaCl ≈ 1026 mOsm/L vs ~290 mOsm/L plasma)",
    aliases: [
      "hypertonic saline",
      "3% saline",
      "3% sodium chloride",
      "3 percent saline",
      "23.4% saline",
      "hypertonic nacl",
      "hypertonic sodium chloride",
      "hs",
      "hypertonic salt solution",
    ],
    drugClass: "Hypertonic crystalloid / osmotic agent",
    mechanism:
      "High-concentration NaCl raises serum and local tissue osmolarity → draws water from cells and interstitium into intravascular space — reduces cerebral edema and intracranial pressure; in hyponatremia, increases serum sodium when free water deficit is present.",
    indications: [
      "Severe symptomatic hyponatremia (seizures, coma, respiratory arrest) — cautious 3% NaCl bolus with close Na⁺ monitoring",
      "Elevated intracranial pressure / cerebral edema (traumatic brain injury, hepatic encephalopathy with cerebral edema)",
      "Hyponatremia with cerebral edema in acute settings",
      "Adjunct in refractory elevated ICP when mannitol insufficient or contraindicated",
    ],
    adverseEffects: [
      "Osmotic demyelination syndrome (central pontine myelinolysis) if sodium corrected too rapidly",
      "Hypernatremia, hyperchloremic metabolic acidosis",
      "Volume overload and pulmonary edema",
      "Phlebitis at infusion site (especially concentrated solutions)",
      "Rebound cerebral edema if osmotic gradient reverses abruptly",
    ],
    boardsPearls: [
      "Hypertonic saline (3% NaCl) for severe symptomatic hyponatremia — seizures/coma",
      "Correct Na⁺ slowly in chronic hyponatremia — risk osmotic demyelination if ↑ too fast",
      "vs mannitol — both lower ICP osmotically; hypertonic saline also treats hyponatremia",
      "vs normal saline (0.9%) — isotonic NS does not acutely raise serum Na⁺ like 3% saline",
      "Goal: raise Na⁺ enough to stop symptoms, not necessarily normalize immediately",
      "Monitor sodium q2–4h during active correction",
    ],
  },
  {
    id: "acetazolamide",
    name: "Acetazolamide",
    etymology:
      "acetyl = CH3CO group + azole = nitrogen ring + amide = carbonyl-nitrogen group",
    mnemonic:
      "Grab a SEAT ZOHRAN Mamdani at the race track (-zolamide = CA inhibitor).",
    aliases: ["acetazolamide", "diamox"],
    drugClass: "Carbonic anhydrase inhibitor",
    mechanism:
      "Inhibits carbonic anhydrase in proximal tubule and elsewhere → ↓ HCO₃⁻ reabsorption → bicarbonaturia, diuresis, and metabolic acidosis.",
    indications: [
      "Open-angle glaucoma (↓ aqueous humor production)",
      "Acute mountain sickness prophylaxis and treatment",
      "Idiopathic intracranial hypertension (pseudotumor cerebri)",
      "Metabolic alkalosis (promotes bicarbonate excretion)",
      "Epilepsy (absence seizures — adjunct)",
    ],
    adverseEffects: [
      "Metabolic acidosis (hyperchloremic)",
      "Paresthesias, fatigue",
      "Hypokalemia",
      "Sulfa allergy cross-reactivity",
      "Kidney stones (calcium phosphate — alkaline urine)",
    ],
    boardsPearls: [
      "Carbonic anhydrase inhibitor — causes self-limited diuresis and metabolic acidosis",
      "Acute mountain sickness: acetazolamide accelerates acclimatization via bicarbonaturia",
      "Pseudotumor cerebri: ↓ CSF production",
      "Peds: used for infantile glaucoma and pseudotumor cerebri; same acidosis risk",
    ],
  },
  {
    id: "carbonic-anhydrase-inhibitor",
    name: "Carbonic Anhydrase Inhibitor",
    etymology:
      "Latin carbo = coal/charcoal + French anhydride + Greek hydr- = water + Latin inhibitor = one that restrains",
    aliases: [
      "carbonic anhydrase inhibitor",
      "carbonic anhydrase inhibitiors",
      "cai",
      "carbonic anhydrase inhibiting diuretic",
      "methazolamide",
      "brinzolamide",
      "acetazolamide",
      "topiramate",
    ],
    drugClass: "Carbonic anhydrase inhibitor class",
    mechanism:
      "Inhibits carbonic anhydrase (CA II in proximal tubule; CA II/IV in ciliary body and elsewhere) → ↓ conversion of CO₂ + H₂O to H₂CO₃ → ↓ H⁺ secretion and HCO₃⁻ reabsorption in proximal tubule → bicarbonaturia, self-limited diuresis, and non-anion-gap metabolic acidosis; in eye ↓ aqueous humor production.",
    indications: [
      "Glaucoma — open-angle and prophylaxis in angle closure (acetazolamide systemic; dorzolamide/brinzolamide topical)",
      "Acute mountain sickness prophylaxis and treatment (acetazolamide)",
      "Idiopathic intracranial hypertension / pseudotumor cerebri (acetazolamide)",
      "Metabolic alkalosis (promote bicarbonate excretion)",
      "Epilepsy — absence seizures (acetazolamide adjunct)",
    ],
    adverseEffects: [
      "Metabolic acidosis (hyperchloremic, non-anion-gap)",
      "Paresthesias, fatigue, taste disturbance",
      "Hypokalemia with prolonged use",
      "Kidney stones (alkaline urine, ↓ citrate)",
      "Sulfa allergy cross-reactivity (sulfonamide CA inhibitors)",
    ],
    boardsPearls: [
      "Proximal tubule — blocks carbonic anhydrase → bicarbonaturia + metabolic acidosis",
      "Self-limited diuretic effect — unlike loop/thiazide, acidosis limits continued HCO₃⁻ loss",
      "Acetazolamide — systemic: mountain sickness, pseudotumor cerebri, glaucoma",
      "Topical dorzolamide/brinzolamide — glaucoma with fewer systemic effects",
      "Osteoclast CA II defect → osteopetrosis (genetic, not drug-related)",
      "Sulfa cross-reactivity — acetazolamide, dorzolamide (debated clinical significance)",
      "Topiramate — weak carbonic anhydrase inhibition → proximal RTA (type 2) and kidney stones",
      "Peds: infantile glaucoma and pseudotumor cerebri — same acidosis and paresthesia risks",
    ],
  },
  {
    id: "dorzolamide",
    name: "Dorzolamide",
    etymology:
      "dor- = proprietary prefix + -zolamide = carbonic anhydrase inhibitor sulfonamide suffix",
    aliases: [
      "dorzolamide",
      "trusopt",
      "dorzolamide hydrochloride",
      "dorzolamide eye drops",
      "dorzolamide ophthalmic",
    ],
    drugClass: "Topical carbonic anhydrase inhibitor",
    mechanism:
      "Topical inhibition of carbonic anhydrase II in ciliary body epithelium → ↓ aqueous humor production → ↓ intraocular pressure; minimal systemic carbonic anhydrase inhibition at standard ophthalmic doses.",
    indications: [
      "Open-angle glaucoma",
      "Ocular hypertension",
      "Often combined with timolol (β-blocker) when monotherapy insufficient",
    ],
    adverseEffects: [
      "Ocular burning, stinging, bitter taste",
      "Allergic conjunctivitis and corneal deposits (sulfa-related)",
      "Blurred vision",
      "Systemic effects rare — metabolic acidosis and paresthesias possible with high absorption or renal failure",
    ],
    boardsPearls: [
      "Topical CA inhibitor for glaucoma — ↓ aqueous humor production",
      "vs acetazolamide — topical route limits systemic acidosis and diuresis",
      "Often paired with timolol (β-blocker) for additive IOP lowering",
      "Sulfonamide structure — sulfa allergy caution",
      "Second-line after prostaglandin analogs and β-blockers on many glaucoma algorithms",
      "Peds: used in pediatric glaucoma when systemic acetazolamide side effects undesirable",
    ],
  },
  {
    id: "magnesium-sulfate",
    name: "Magnesium Sulfate",
    etymology:
      "Magnesia = Greek region source name + sulfate = sulfur-oxygen salt",
    aliases: ["magnesium sulfate", "magnesium sulphate", "mgso4"],
    drugClass: "Electrolyte / anticonvulsant / tocolytic",
    mechanism:
      "↑ Mg²⁺ concentration antagonizes Ca²⁺ influx at NMDA receptors and L-type channels → CNS depression, smooth muscle relaxation, and ↓ neuromuscular excitability.",
    indications: [
      "Eclampsia and severe preeclampsia (seizure prophylaxis and treatment)",
      "Torsades de pointes (IV magnesium)",
      "Asthma exacerbation (adjunct bronchodilator)",
      "Preterm labor tocolysis (selected cases)",
    ],
    adverseEffects: [
      "Flushing, warmth",
      "Hypotension, bradycardia",
      "Respiratory depression and loss of deep tendon reflexes (toxicity)",
      "Monitor: deep tendon reflexes, respiratory rate, urine output",
    ],
    boardsPearls: [
      "Eclampsia: magnesium sulfate is anticonvulsant of choice — not diazepam or phenytoin",
      "Toxicity: loss of DTRs → respiratory depression → cardiac arrest; antidote is calcium gluconate",
      "Torsades de pointes: IV magnesium regardless of serum Mg level",
      "Peds: same role in pediatric torsades; eclampsia is obstetric but mechanism applies to any age",
    ],
  },
  {
    id: "antimotility-agents",
    name: "Antimotility Agent",
    etymology:
      "Greek anti- = against + Latin motus = movement + agent = substance — drugs that slow intestinal transit and increase fluid absorption",
    aliases: [
      "antimotility agent",
      "antimotility drug",
      "antidiarrheal agent",
      "antidiarrheal drug",
      "antidiarrheals",
      "intestinal motility inhibitors",
      "motility inhibitors",
    ],
    drugClass: "Drug class",
    mechanism:
      "Activate μ-opioid receptors on myenteric plexus enteric neurons (loperamide, diphenoxylate) → ↓ peristalsis and ↑ intestinal fluid/electrolyte absorption — peripheral action without significant CNS opioid effects at standard doses.",
    indications: [
      "Acute nonspecific diarrhea (symptomatic relief)",
      "Traveler's diarrhea — adjunct when no fever or bloody stools",
      "Chronic diarrhea in selected settings (e.g., short bowel syndrome under supervision)",
      "Irritable bowel syndrome with diarrhea (loperamide)",
    ],
    adverseEffects: [
      "Constipation, abdominal distension, nausea",
      "Toxic megacolon — especially if used in invasive bacterial colitis or C. difficile",
      "CNS opioid effects with overdose (loperamide abuse at high doses — cardiac arrhythmias)",
      "Diphenoxylate/atropine (Lomotil) — anticholinergic effects from atropine component at high dose",
    ],
    boardsPearls: [
      "Loperamide — peripheral μ-opioid agonist; slows motility, ↑ absorption",
      "Diphenoxylate + atropine (Lomotil) — opioid derivative; subtherapeutic atropine deters abuse",
      "Contraindicated in bloody diarrhea, high fever, suspected invasive bacterial infection, C. difficile — retain toxins and risk toxic megacolon",
      "Traveler's diarrhea — OK if mild, afebrile, nonbloody; add antibiotics if severe invasive features",
      "vs bismuth subsalicylate — also antisecretory and antimicrobial (traveler's diarrhea)",
      "vs metoclopramide — prokinetic (↑ motility); antimotility agents ↓ motility",
      "vs octreotide — treats secretory diarrhea from VIP/carcinoid; not general antimotility opioid mechanism",
      "Cholera/severe secretory diarrhea — rehydration primary; antimotility agents not first-line",
    ],
  },
  {
    id: "antiemetics",
    name: "Antiemetic",
    etymology:
      "Greek anti- = against + emesis = vomiting — drugs that suppress nausea and vomiting",
    aliases: [
      "antiemetic",
      "antiemetic drug",
      "antiemetic agent",
      "anti-nausea drugs",
      "anti nausea drugs",
      "nausea medication",
      "emesis suppressant",
    ],
    drugClass: "Drug class",
    mechanism:
      "Target emetic pathways at multiple levels — chemoreceptor trigger zone (CTZ, area postrema outside BBB), vestibular nuclei, vagal afferents, and GI tract — via 5-HT₃, D₂, H₁, NK₁, and other receptors; see individual agents for receptor specificity.",
    indications: [
      "Chemotherapy-induced nausea and vomiting (CINV)",
      "Postoperative nausea and vomiting (PONV)",
      "Motion sickness and vestibular vertigo",
      "Gastroenteritis and opioid-induced nausea (selected agents)",
      "Hyperemesis gravidarum (selected agents after risk-benefit review)",
      "Migraine-associated nausea (adjunct)",
    ],
    adverseEffects: [
      "Class-dependent — 5-HT₃ antagonists: headache, constipation, QT prolongation",
      "D₂ antagonists: extrapyramidal symptoms, hyperprolactinemia, tardive dyskinesia with chronic use",
      "H₁ antihistamines: sedation, anticholinergic effects",
      "NK₁ antagonists: fatigue, drug interactions (CYP3A4)",
      "Cannabinoids: euphoria, cognitive effects",
    ],
    boardsPearls: [
      "CTZ in area postrema (outside BBB) — dopamine and serotonin antiemetics act here",
      "5-HT₃ antagonists (ondansetron) — first-line acute CINV and PONV; no D₂ block, minimal EPS",
      "D₂ antagonists (metoclopramide, prochlorperazine, promethazine) — CTZ antiemesis + EPS risk; metoclopramide also prokinetic",
      "H₁ antihistamines (dimenhydrinate, diphenhydramine) and anticholinergics (scopolamine) — motion sickness via vestibular pathway",
      "NK₁ antagonists (aprepitant) — delayed-phase CINV; blocks substance P",
      "Dexamethasone — adjunct in multi-drug antiemetic regimens",
      "vs antiemesis (pathogenesis) — antiemetics are drugs; antiemesis is the physiologic/pharmacologic suppression process",
      "Young patients on D₂ blockers — acute dystonia risk; treat with diphenhydramine or benztropine",
      "Metoclopramide — black box: tardive dyskinesia with prolonged use; limit duration",
    ],
  },
  {
    id: "ondansetron",
    name: "Ondansetron",
    etymology:
      "ondan- = serotonin-antagonist naming element + -setron = 5-HT3 antagonist suffix",
    mnemonic: "ribbon dancer on the vomit games antagonizing 5HT-3",
    aliases: [
      "ondansetron",
      "zofran",
      "5-ht3 antagonist",
      "5-ht3 receptor antagonist",
    ],
    drugClass: "5-HT₃ receptor antagonist (antiemetic)",
    mechanism:
      "Selective 5-HT₃ receptor antagonist in CTZ and vagal afferents → ↓ vomiting reflex activation.",
    indications: [
      "Chemotherapy-induced nausea and vomiting",
      "Postoperative nausea and vomiting",
      "Hyperemesis gravidarum (selected cases)",
    ],
    adverseEffects: [
      "Headache, constipation",
      "QT prolongation (high doses)",
      "Serotonin syndrome (with other serotonergic drugs — rare)",
    ],
    boardsPearls: [
      "First-line for chemotherapy-induced emesis — blocks 5-HT₃ in CTZ",
      "QT prolongation at high doses — caution in congenital long QT",
      "vs metoclopramide — ondansetron is pure 5-HT₃ block without D₂ prokinetic effects",
      "Peds: used for chemotherapy and postoperative nausea; weight-based dosing",
    ],
  },
  {
    id: "aprepitant",
    name: "Aprepitant",
    etymology:
      "a- = antagonist + prep- = substance P–related naming element + -pitant = NK₁ antagonist suffix (fosaprepitant = IV prodrug)",
    mnemonic: "PREParation area in the games",
    aliases: [
      "aprepitant",
      "emend",
      "nk1 antagonist",
      "nk-1 antagonist",
      "substance p antagonist",
      "neurokinin 1 antagonist",
    ],
    drugClass: "NK₁ receptor antagonist (antiemetic)",
    mechanism:
      "Selective neurokinin-1 (NK₁) receptor antagonist → blocks substance P at the chemoreceptor trigger zone and vomiting center → prevents delayed-phase chemotherapy-induced nausea and vomiting.",
    indications: [
      "Highly and moderately emetogenic chemotherapy — combined with 5-HT₃ antagonist and dexamethasone",
      "Delayed-phase chemotherapy-induced nausea and vomiting (primary NK₁ role)",
      "Postoperative nausea and vomiting (selected regimens)",
    ],
    adverseEffects: [
      "Fatigue, hiccups, dizziness",
      "Drug interactions — CYP3A4 substrate and moderate inhibitor (affects warfarin, oral contraceptives, some chemotherapies)",
      "Headache, diarrhea",
    ],
    boardsPearls: [
      "Aprepitant — NK₁ antagonist; blocks substance P at CTZ for delayed CINV",
      "Triple antiemetic for highly emetogenic chemo: aprepitant + ondansetron + dexamethasone",
      "NK₁ antagonists target delayed-phase emesis; 5-HT₃ antagonists target acute phase",
      "vs ondansetron — 5-HT₃ block (acute CINV); aprepitant is NK₁/substance P block (delayed phase)",
      "vs metoclopramide — D₂ prokinetic antiemetic with EPS risk; aprepitant no D₂ block",
      "CYP3A4 interactions — check concomitant medications",
      "vs fosaprepitant — oral aprepitant; fosaprepitant is IV prodrug",
      "vs rolapitant/netupitant — other NK₁ antagonists with longer half-life or combination formulations",
    ],
    pediatrics:
      "Weight-based aprepitant dosing used in pediatric chemotherapy antiemetic regimens; combine with ondansetron and dexamethasone per oncology protocols.",
  },
  {
    id: "fosaprepitant",
    name: "Fosaprepitant",
    etymology:
      "fos- = phosphono (phosphate) prodrug prefix + aprepitant — IV phosphorylated prodrug converted to active aprepitant by phosphatases",
    aliases: [
      "fosaprepitant",
      "emend iv",
      "iv aprepitant",
      "fosaprepitant dimeglumine",
    ],
    drugClass: "NK₁ receptor antagonist prodrug (antiemetic)",
    mechanism:
      "IV prodrug rapidly converted to aprepitant after administration → selective NK₁ receptor antagonism → blocks substance P at chemoreceptor trigger zone and vomiting center → prevents delayed-phase chemotherapy-induced nausea and vomiting.",
    indications: [
      "Highly and moderately emetogenic chemotherapy when IV administration preferred",
      "Delayed-phase chemotherapy-induced nausea and vomiting (same NK₁ mechanism as oral aprepitant)",
      "Substitute for oral aprepitant on day 1 of antiemetic regimens",
    ],
    adverseEffects: [
      "Same class effects as aprepitant — fatigue, hiccups, headache, dizziness",
      "Infusion-site reactions (phlebitis, pain) with IV administration",
      "CYP3A4 substrate/inhibitor interactions — warfarin, oral contraceptives, some chemotherapies",
    ],
    boardsPearls: [
      "Fosaprepitant — IV prodrug converted to aprepitant; same NK₁/substance P mechanism",
      "Used when oral aprepitant not feasible on chemotherapy day 1",
      "Triple antiemetic: fosaprepitant/aprepitant + ondansetron + dexamethasone for highly emetogenic chemo",
      "vs aprepitant — fosaprepitant IV prodrug; aprepitant oral active drug",
      "Delayed-phase CINV — NK₁ antagonist class effect (not 5-HT₃ acute phase)",
    ],
    pediatrics:
      "IV NK₁ prodrug used in pediatric oncology protocols when oral intake unreliable; same substance P blockade as aprepitant with weight-based dosing per regimen.",
  },
  {
    id: "rolapitant",
    name: "Rolapitant",
    etymology:
      "rola- = rolapitant stem + -pitant = NK₁ antagonist suffix — long-acting neurokinin-1 receptor antagonist",
    aliases: ["rolapitant", "varubi", "rolapitant hydrochloride"],
    drugClass: "NK₁ receptor antagonist (antiemetic)",
    mechanism:
      "Selective NK₁ receptor antagonist with long half-life (~7 days) → blocks substance P at CTZ and vomiting center → prevents delayed-phase chemotherapy-induced nausea and vomiting over multiple days from a single dose.",
    indications: [
      "Highly and moderately emetogenic chemotherapy — combined with 5-HT₃ antagonist and dexamethasone",
      "Delayed-phase chemotherapy-induced nausea and vomiting",
    ],
    adverseEffects: [
      "Fatigue, hiccups, decreased appetite",
      "Headache, dizziness",
      "CYP2D6 substrate — drug interaction considerations",
    ],
    boardsPearls: [
      "Rolapitant — NK₁ antagonist; long half-life allows single-dose delayed CINV prophylaxis",
      "Same class as aprepitant — blocks substance P, not 5-HT₃ or D₂",
      "Varubi = rolapitant brand",
      "vs ondansetron — acute-phase 5-HT₃ block; rolapitant targets delayed NK₁-mediated emesis",
      "vs aprepitant — both NK₁ antagonists; rolapitant distinguished by prolonged duration",
    ],
    pediatrics:
      "Primarily studied in adult chemotherapy regimens; pediatric CINV more commonly uses aprepitant or ondansetron per oncology protocols.",
  },
  {
    id: "netupitant",
    name: "Netupitant",
    etymology:
      "netu- = netupitant stem + -pitant = NK₁ antagonist suffix — NK₁ antagonist often combined with palonosetron",
    aliases: [
      "netupitant",
      "akynzeo",
      "netupitant palonosetron",
      "netupitant-palonosetron",
    ],
    drugClass: "NK₁ receptor antagonist (antiemetic)",
    mechanism:
      "Selective NK₁ receptor antagonist → blocks substance P at chemoreceptor trigger zone and vomiting center for delayed-phase emesis; fixed-dose combination with palonosetron (5-HT₃ antagonist) provides dual antiemetic mechanism in one capsule.",
    indications: [
      "Highly and moderately emetogenic chemotherapy — netupitant/palonosetron combination (Akynzeo)",
      "Delayed-phase chemotherapy-induced nausea and vomiting (NK₁ component)",
    ],
    adverseEffects: [
      "Fatigue, headache, constipation",
      "Palonosetron component — headache, constipation, QT prolongation risk (class effect)",
      "CYP3A4 interactions — similar considerations as aprepitant class",
    ],
    boardsPearls: [
      "Netupitant — NK₁ antagonist; often paired with palonosetron in Akynzeo",
      "Combination covers NK₁ (delayed) + 5-HT₃ (acute/extended) pathways in one dose",
      "vs aprepitant + ondansetron — same dual-pathway concept, different drug pairing",
      "Substance P block at CTZ — class effect of all -pitant drugs",
      "Delayed-phase CINV — NK₁ antagonist role identical to aprepitant class",
    ],
    pediatrics:
      "Adult chemotherapy combination product; pediatric antiemesis typically uses separate weight-based ondansetron and aprepitant rather than fixed netupitant/palonosetron capsules.",
  },
  {
    id: "metoclopramide",
    name: "Metoclopramide",
    etymology:
      "meto- = substituted benzamide naming element + -clopramide = prokinetic/antiemetic suffix",
    mnemonic: "guy hanging on D2 rings; guy tickling him saying ME TOO",
    aliases: ["metoclopramide", "reglan"],
    drugClass: "Prokinetic / antiemetic (D₂ antagonist)",
    mechanism:
      "Dopamine D₂ receptor antagonism in the chemoreceptor trigger zone and gut → antiemetic effect; also ↑ gastric emptying and lower esophageal sphincter tone; weak 5-HT₃ antagonism at higher doses.",
    indications: [
      "Nausea and vomiting (including migraine-associated)",
      "Gastroparesis (especially diabetic)",
      "GERD adjunct (short-term)",
      "Facilitates gastric emptying before radiologic procedures",
    ],
    adverseEffects: [
      "Extrapyramidal symptoms — dystonia, akathisia, parkinsonism (especially young women)",
      "Tardive dyskinesia with prolonged use",
      "Galactorrhea, amenorrhea (hyperprolactinemia)",
      "Depression, fatigue",
    ],
    boardsPearls: [
      "D₂ antagonist → EPS risk; limit duration especially in young patients",
      "Drug-induced parkinsonism — metoclopramide and antipsychotics",
      "Migraine: antiemetic + may improve oral triptan absorption",
      "vs ondansetron — metoclopramide has prokinetic D₂ block; ondansetron is pure 5-HT₃ block",
      "Contraindicated in GI obstruction, Parkinson disease, seizure disorders",
    ],
    pediatrics:
      "EPS/dystonia risk in children — use lowest effective dose and shortest duration; diphenhydramine treats acute dystonic reaction.",
  },
  {
    id: "domperidone",
    name: "Domperidone",
    etymology:
      "dom- = domperidone stem + -peridone = benzimidazole dopamine antagonist suffix — peripheral D₂ antagonist prokinetic",
    aliases: ["domperidone", "motilium"],
    drugClass: "Prokinetic / antiemetic (peripheral D₂ antagonist)",
    mechanism:
      "Peripheral dopamine D₂ receptor antagonism in the gut and chemoreceptor trigger zone → ↑ gastric emptying and coordinated upper GI motility with minimal blood–brain barrier penetration → less central EPS than metoclopramide; still can cause hyperprolactinemia (pituitary lactotrophs outside BBB).",
    indications: [
      "Gastroparesis and delayed gastric emptying",
      "Nausea and vomiting (especially when CNS side effects of metoclopramide are limiting)",
      "Functional dyspepsia with delayed emptying (selected cases)",
    ],
    adverseEffects: [
      "Hyperprolactinemia — galactorrhea, amenorrhea, gynecomastia",
      "QT prolongation and arrhythmia risk (especially with CYP3A4 inhibitors)",
      "Headache, dry mouth",
      "Less EPS than metoclopramide due to poor CNS penetration",
    ],
    boardsPearls: [
      "Domperidone — peripheral D₂ antagonist prokinetic; does not cross BBB well → less EPS than metoclopramide",
      "Still causes galactorrhea — pituitary is outside BBB",
      "vs metoclopramide — domperidone less CNS penetration and EPS; both prokinetic D₂ blockers",
      "QT prolongation — avoid with QT-prolonging drugs and strong CYP3A4 inhibitors",
      "Contraindicated in GI obstruction — same as other prokinetics",
      "Not FDA-approved in US but high-yield boards comparison to metoclopramide",
    ],
    pediatrics:
      "Used cautiously for pediatric gastroparesis in some settings; QT monitoring important. Prefer ondansetron for chemotherapy nausea when prokinetic not needed; domperidone chosen when prokinetic effect desired with lower EPS risk than metoclopramide.",
  },
  {
    id: "prucalopride",
    name: "Prucalopride",
    etymology:
      "pruca- = prucalopride stem + -lopride = benzofuran carboxamide prokinetic suffix — selective 5-HT₄ agonist",
    aliases: ["prucalopride", "resolor", "motegrity"],
    drugClass: "Prokinetic (selective 5-HT₄ receptor agonist)",
    mechanism:
      "Selective serotonin 5-HT₄ receptor agonism on enteric neurons → ↑ acetylcholine release from myenteric plexus → enhanced colonic peristalsis and transit; prokinetic effect primarily on lower GI tract.",
    indications: [
      "Chronic idiopathic constipation (inadequate response to laxatives)",
      "Selected motility disorders with slow colonic transit",
    ],
    adverseEffects: [
      "Headache, abdominal pain, nausea, diarrhea",
      "Fatigue, dizziness",
      "Lower cardiovascular risk than withdrawn older 5-HT₄ agonists (cisapride, tegaserod) but still use caution",
    ],
    boardsPearls: [
      "Prucalopride — selective 5-HT₄ agonist prokinetic for chronic constipation",
      "5-HT₄ agonism → ↑ ACh release from enteric neurons → ↑ colonic motility",
      "vs metoclopramide/domperidone — D₂ antagonists with upper GI prokinetic effect; prucalopride targets colonic transit",
      "vs osmotic/bulk laxatives — prucalopride ↑ coordinated motility; fiber/PEG change stool water/bulk",
      "Cisapride/tegaserod withdrawn — QT/cardiac concerns; prucalopride more selective with better safety profile",
      "Contraindicated in intestinal obstruction, perforation, and severe inflammatory bowel disease",
    ],
    pediatrics:
      "Primarily studied in adults for chronic idiopathic constipation; pediatric chronic constipation usually managed with fiber, fluids, and polyethylene glycol before prokinetic agents.",
  },
  {
    id: "prokinetics",
    name: "Prokinetic",
    etymology:
      "Greek pro- = forward + kinēsis = movement — drugs that enhance coordinated gastrointestinal motility and gastric emptying",
    aliases: [
      "prokinetic",
      "prokinetics",
      "prokinetic drug",
      "prokinetic agent",
      "prokinetic drugs",
      "prokinetic medication",
      "gi prokinetic",
      "gastrointestinal prokinetic",
    ],
    drugClass: "Prokinetic drug class",
    mechanism:
      "Enhance coordinated GI motility via dopamine D₂ antagonism (metoclopramide, domperidone), motilin receptor agonism (erythromycin), or selective 5-HT₄ agonism (prucalopride) → ↑ gastric emptying, LES tone, and/or colonic transit depending on agent.",
    indications: [
      "Gastroparesis and delayed gastric emptying (especially diabetic)",
      "Functional dyspepsia with delayed emptying",
      "Chronic idiopathic constipation refractory to laxatives (prucalopride)",
      "Postoperative ileus and acute colonic pseudo-obstruction (neostigmine — specialized use)",
      "Nausea and vomiting when prokinetic effect desired (metoclopramide, domperidone)",
    ],
    adverseEffects: [
      "D₂ antagonists — EPS, tardive dyskinesia (metoclopramide), galactorrhea, hyperprolactinemia",
      "Domperidone — QT prolongation; less EPS than metoclopramide (poor BBB penetration)",
      "Erythromycin — motilin agonist prokinetic at low dose; antibiotic effects and QT prolongation at full dose",
      "Prucalopride — headache, diarrhea, abdominal pain",
    ],
    boardsPearls: [
      "Prokinetics ↑ GI motility — distinct from antiemetics without motility effect (ondansetron)",
      "Metoclopramide — D₂ antagonist; antiemetic + prokinetic; EPS and tardive dyskinesia limit duration",
      "Domperidone — peripheral D₂ antagonist; less EPS; galactorrhea still possible",
      "Erythromycin — motilin receptor agonist at low doses for gastroparesis",
      "Prucalopride — 5-HT₄ agonist for chronic constipation",
      "Contraindicated in GI obstruction — can worsen obstruction/perforation",
      "vs laxatives — prokinetics ↑ coordinated motility; osmotic/bulk agents change stool water/bulk",
      "vs antimotility agents (loperamide) — opposite effect on intestinal transit",
    ],
  },
  {
    id: "antitussive-agent",
    name: "Antitussive Agent",
    etymology:
      "Latin anti- = against + tussis = cough + agent = substance — medication that suppresses the cough reflex for nonproductive (dry) cough",
    aliases: [
      "antitussive agent",
      "antitussive",
      "cough suppressant",
      "cough suppressor",
      "antitussive medication",
      "antitussive drug",
    ],
    drugClass: "Antitussive (cough suppressant) drug class",
    mechanism:
      "Reduce cough frequency/intensity by acting centrally on brainstem cough center (opioids, dextromethorphan) or peripherally by anesthetizing pulmonary stretch receptors (benzonatate); do not address underlying cause of cough and are reserved for nonproductive cough when symptomatic relief is needed.",
    indications: [
      "Nonproductive (dry) cough causing discomfort or sleep disruption",
      "Symptomatic relief while treating underlying cause (post-viral cough, ACE inhibitor cough management after evaluation)",
      "Not first-line for productive cough with mucus — expectorants/mucolytics and treating infection preferred",
    ],
    adverseEffects: [
      "Opioid antitussives (codeine, hydrocodone) — sedation, constipation, respiratory depression, dependence",
      "Dextromethorphan — dizziness, serotonin syndrome with serotonergic drugs (SSRIs, MAOIs, tramadol, linezolid)",
      "Benzonatate — numbness of mouth/throat; chew/crush capsule → serious toxicity (seizures, cardiac arrest)",
      "Sedating antihistamines (diphenhydramine) — anticholinergic effects when used for cough",
    ],
    boardsPearls: [
      "Antitussive = suppress cough reflex; for dry nonproductive cough",
      "Dextromethorphan (DXM) — OTC; NMDA antagonist; minimal μ-opioid activity at cough doses",
      "Codeine — opioid prodrug; respiratory depression and abuse risk; contraindicated post-tonsillectomy in children",
      "Benzonatate — peripheral anesthetic on stretch receptors; never chew/crush capsules",
      "vs guaifenesin (expectorant) — thins mucus, does not suppress cough centrally",
      "vs mucolytics (acetylcysteine, dornase alfa) — break down mucus, not cough suppression",
      "Serotonin syndrome — dextromethorphan + SSRI/SNRI/MAOI",
      "Treat productive cough with expectoration aids and cause (infection, bronchodilators) — not suppress reflex",
    ],
    distinguishFrom: [
      "Expectorant (guaifenesin) — increases mucus clearance, does not suppress cough",
      "Mucolytic — breaks disulfide bonds in mucus (N-acetylcysteine)",
      "Bronchodilator — relieves bronchospasm-related cough in asthma/COPD",
      "Opioids (analgesic class) — broader μ-agonist use; codeine overlaps as opioid antitussive",
      "Dextromethorphan — specific non-opioid antitussive agent within this class",
      "Antihistamine (first-generation) — H₁ blockade with sedating antitussive side effect",
    ],
    pediatrics:
      "Avoid codeine and tramadol for cough in children — FDA black box for respiratory depression; codeine especially contraindicated after tonsillectomy/adenoidectomy (CYP2D6 ultra-rapid metabolizers). Dextromethorphan generally avoided under age 4 per many guidelines. Benzonatate not for children <10 years.",
  },
  {
    id: "dextromethorphan",
    name: "Dextromethorphan",
    etymology:
      "dextro- = right-handed stereoisomer + meth- = methyl + morphinan = morphine-related ring scaffold — synthetic antitussive without classic opioid analgesic activity at standard doses",
    aliases: [
      "dextromethorphan",
      "dxm",
      "robitussin dm",
      "delsym",
      "antitussive dextromethorphan",
      "over-the-counter cough suppressant",
    ],
    drugClass:
      "Antitussive (non-opioid at therapeutic doses; NMDA receptor antagonist at high doses)",
    mechanism:
      "Suppresses cough reflex at brainstem level — low-affinity NMDA receptor antagonist and sigma-1 receptor agonist; lacks significant μ-opioid receptor activity at antitussive doses (less analgesia, constipation, and respiratory depression than morphine/codeine).",
    indications: [
      "Nonproductive (dry) cough suppression (OTC)",
      "Boards focus: drug interactions and serotonin syndrome risk",
    ],
    adverseEffects: [
      "Dizziness, nausea, mild sedation at therapeutic doses",
      "Serotonin syndrome — with SSRIs, SNRIs, MAOIs, tramadol, linezolid",
      "Abuse at high doses ('robotripping') — dissociative effects, euphoria, psychosis",
      "Hypertension and tachycardia in overdose",
    ],
    boardsPearls: [
      "DXM — OTC antitussive; NMDA antagonist (like ketamine at high dose)",
      "Minimal opioid μ effects at cough doses — safer respiratory profile than codeine",
      "Serotonin syndrome risk with SSRIs/SNRIs/MAOIs — boards interaction pearl",
      "MAOI + dextromethorphan — avoid (serotonin syndrome)",
      "vs codeine — codeine is opioid prodrug with abuse and respiratory depression risk",
      "vs guaifenesin — expectorant thins mucus; does not suppress cough reflex centrally",
      "High-dose abuse causes dissociation — NMDA antagonism",
    ],
    pediatrics:
      "Avoid in children <4 years per many guidelines; accidental overdose causes sedation and ataxia. Serotonin syndrome risk applies if child on SSRIs. Codeine contraindicated post-tonsillectomy in children; dextromethorphan preferred for cough suppression when indicated.",
  },
  {
    id: "prochlorperazine",
    name: "Prochlorperazine",
    etymology:
      "pro- = propyl substituent + chlor- = chlorine + -azine = phenothiazine ring suffix — phenothiazine antiemetic and antipsychotic",
    aliases: ["prochlorperazine", "prochlorperazine maleate", "compazine"],
    drugClass: "Phenothiazine derivative (D₂ antagonist / antiemetic)",
    mechanism:
      "Dopamine D₂ receptor antagonism in chemoreceptor trigger zone and nigrostriatal pathway → antiemetic effect; also anticholinergic and weak H₁ activity — phenothiazine structure shared with antipsychotics.",
    indications: [
      "Nausea and vomiting (severe)",
      "Migraine-associated nausea",
      "Vertigo-associated nausea (adjunct)",
      "Antipsychotic use at higher doses (not primary Step 1 focus)",
    ],
    adverseEffects: [
      "Extrapyramidal symptoms — acute dystonia, akathisia, parkinsonism (especially young patients)",
      "Tardive dyskinesia with prolonged use",
      "Sedation, hypotension (especially IV)",
      "Hyperprolactinemia — galactorrhea, amenorrhea",
      "Anticholinergic effects — dry mouth, urinary retention",
    ],
    boardsPearls: [
      "Phenothiazine D₂ blocker — potent antiemetic with significant EPS risk",
      "Young patients + prochlorperazine → acute dystonic reaction; treat with diphenhydramine or benztropine",
      "vs ondansetron — prochlorperazine has D₂ block and EPS; ondansetron is 5-HT₃ without EPS",
      "vs metoclopramide — both D₂ antiemetics; metoclopramide more prokinetic for gastroparesis",
      "vs promethazine — prochlorperazine more D₂ antiemetic; promethazine more sedating H₁ antihistamine",
      "CTZ target — area postrema outside BBB; same class effect as other D₂ antiemetics",
      "Limit duration — tardive dyskinesia risk with chronic use",
    ],
    pediatrics:
      "Children and adolescents at risk for acute dystonic reactions — use lowest effective dose; diphenhydramine reverses dystonia. Not first-line when ondansetron available for chemotherapy nausea.",
  },
  {
    id: "octreotide",
    name: "Octreotide",
    etymology:
      "octa- = eight amino acids (cyclic analog) + -ide = peptide suffix — synthetic somatostatin analog with prolonged action",
    mnemonic:
      "OCTAGONAL stop sign (somatoSTATin saying STOP to the ECL cells (histamine) and G cells (gastrin)).",
    aliases: [
      "octreotide",
      "octreotide acetate",
      "sandostatin",
      "somatostatin analog",
      "somatostatin analogue",
    ],
    drugClass: "Somatostatin analog",
    mechanism:
      "Synthetic octapeptide somatostatin analog binding somatostatin receptors (especially SSTR2) → inhibits secretion of GH, insulin, glucagon, gastrin, serotonin, VIP, and other GI/peptide hormones; reduces splanchnic blood flow.",
    indications: [
      "Acromegaly — suppress GH/IGF-1 when surgery insufficient",
      "Carcinoid syndrome — flushing and secretory diarrhea",
      "VIPoma and WDHA syndrome — secretory watery diarrhea",
      "Esophageal variceal bleeding prophylaxis (adjunct to endoscopic therapy)",
      "Sulfonylurea-induced hypoglycemia (off-label rescue)",
      "Chylothorax and some high-output fistulas (specialized use)",
    ],
    adverseEffects: [
      "Gallstones and biliary sludge — ↓ cholecystokinin → gallbladder stasis",
      "Steatorrhea and malabsorption",
      "Hyperglycemia or glucose dysregulation — inhibits insulin",
      "Bradycardia, conduction abnormalities",
      "Injection site pain; long-acting depot formulations available",
    ],
    boardsPearls: [
      "Octreotide = somatostatin analog — longer half-life than native somatostatin",
      "Carcinoid syndrome — ↓ serotonin-mediated flush and diarrhea; measure 5-HIAA",
      "VIPoma/WDHA — octreotide suppresses VIP-driven secretory diarrhea",
      "Acromegaly — ↓ GH secretion; monitor IGF-1; surgery is definitive when possible",
      "Variceal bleed — octreotide ↓ splanchnic blood flow as adjunct to endoscopy",
      "vs loperamide — octreotide for hormone-mediated secretory diarrhea; loperamide for nonspecific motility slowing",
      "vs lanreotide — both somatostatin analogs; lanreotide longer-acting depot",
      "Gallstone risk — chronic use impairs gallbladder emptying",
    ],
    pediatrics:
      "Used in neonatal hyperinsulinism and chylothorax in specialized pediatric centers; glucose monitoring required because of insulin suppression.",
  },
  {
    id: "pegvisomant",
    name: "Pegvisomant",
    etymology:
      "PEG = polyethylene glycol + vis = vision/targeting element + -somant = somatotropin-related — PEGylated growth hormone receptor antagonist analog that blocks GH signaling",
    mnemonic: "Peg VISOR blocks GH receptor.",
    aliases: [
      "pegvisomant",
      "somavert",
      "gh receptor antagonist",
      "growth hormone receptor antagonist",
      "pegylated gh antagonist",
    ],
    drugClass: "Growth hormone receptor antagonist",
    mechanism:
      "PEGylated mutant growth hormone analog that binds GH receptor but does not activate signal transduction → blocks endogenous GH action → ↓ hepatic IGF-1 production without suppressing pituitary GH secretion.",
    indications: [
      "Acromegaly — normalize IGF-1 when surgery and somatostatin analogs insufficient or not tolerated",
      "Gigantism from GH excess — same mechanism when epiphyses still open",
      "Refractory acromegaly with persistently elevated IGF-1 despite octreotide/lanreotide",
    ],
    adverseEffects: [
      "Injection site reactions and lipohypertrophy",
      "↑ liver transaminases — monitor LFTs",
      "Headache, dizziness",
      "GH levels may rise (tumor growth theoretically possible — monitor pituitary MRI)",
      "Does not treat mass effect of adenoma — surgery still needed for large macroadenoma compression",
    ],
    boardsPearls: [
      "Pegvisomant = GH receptor ANTAGONIST — blocks IGF-1 production; does not ↓ GH secretion",
      "Normalizes IGF-1 in refractory acromegaly",
      "vs octreotide — somatostatin analog ↓ GH secretion; pegvisomant blocks receptor downstream",
      "vs bromocriptine/cabergoline — D₂ agonists with mild GH effect; pegvisomant directly antagonizes GH receptor",
      "Surgery is definitive for resectable pituitary adenoma; pegvisomant for persistent IGF-1 elevation",
      "Monitor IGF-1 and liver enzymes during therapy",
      "Acromegaly screening still uses IGF-1; pegvisomant target is normalized IGF-1",
    ],
  },
  {
    id: "sumatriptan",
    name: "Sumatriptan",
    etymology:
      "suma- = triptan class prefix + -triptan = serotonin 5-HT1 receptor agonist suffix",
    aliases: [
      "sumatriptan",
      "imitrex",
      "triptan",
      "5-ht1 agonist",
      "5-ht1 receptor agonist",
    ],
    drugClass: "Triptan (5-HT₁B/₁D agonist)",
    mechanism:
      "Selective 5-HT₁B/₁D receptor agonism → cranial vasoconstriction, inhibition of trigeminal neuropeptide release, and ↓ pain transmission in the trigeminovascular system.",
    indications: [
      "Acute migraine attack (abortive therapy)",
      "Acute cluster headache (especially subcutaneous formulation)",
    ],
    adverseEffects: [
      "Chest tightness or pressure (usually noncardiac vasospasm sensation)",
      "Coronary vasospasm — avoid in CAD or uncontrolled hypertension",
      "Paresthesias, flushing, dizziness",
      "Serotonin syndrome with SSRIs/SNRIs/MAOIs",
    ],
    boardsPearls: [
      "Triptans = acute migraine abortive therapy — not prophylaxis",
      "Contraindicated in CAD, uncontrolled HTN, hemiplegic/basilar migraine, recent stroke/TIA",
      "Serotonin syndrome risk with serotonergic drugs (SSRIs, MAOIs, linezolid)",
      "Cluster headache: sumatriptan SC or 100% oxygen are acute treatments",
      "vs NSAIDs — triptans for moderate–severe migraine when NSAIDs fail",
      "Oral triptans less effective if vomiting — consider SC/IN or give metoclopramide first",
    ],
    pediatrics:
      "Triptans used in adolescents for acute migraine when NSAIDs fail; coronary risk assessment still applies in older adolescents.",
  },
  {
    id: "antihistamine",
    name: "Antihistamine",
    etymology:
      "Greek anti- = against + histamine = tissue amine mediator (blocks histamine receptor signaling)",
    aliases: [
      "antihistamine",
      "antihistamine agent",
      "antihistamine drug",
      "h1 antihistamine",
      "histamine blocker",
      "histamine receptor antagonist",
    ],
    drugClass: "Histamine receptor antagonist drug class",
    mechanism:
      "Competitive (often inverse agonist) blockade of histamine receptors — most commonly H1 at peripheral and CNS sites (↓ vasodilation, pruritus, rhinorrhea, bronchospasm) or H2 at parietal cells (↓ gastric acid). First-generation H1 agents cross the blood-brain barrier and often have antimuscarinic activity; second-generation H1 agents are more peripherally selective with less sedation.",
    indications: [
      "Allergic rhinitis, urticaria, and allergic conjunctivitis (H1 blockers)",
      "Pruritus and motion sickness (sedating first-generation H1 agents)",
      "Insomnia (OTC sedating H1 agents — diphenhydramine)",
      "Peptic ulcer disease and GERD (H2 blockers)",
      "Anaphylaxis adjunct (H1 blocker after epinephrine — not monotherapy)",
    ],
    adverseEffects: [
      "First-generation H1 — sedation, anticholinergic toxidrome (dry mouth, urinary retention, mydriasis, delirium)",
      "Second-generation H1 — minimal sedation at standard doses; cardiac effects at overdose (rare)",
      "H2 blockers — gynecomastia, CYP450 interactions (cimetidine), headache",
      "Paradoxical excitation in children (first-generation agents)",
    ],
    boardsPearls: [
      "Antihistamine = histamine receptor antagonist — specify H1 vs H2 on boards",
      "H1 first-generation (diphenhydramine, chlorpheniramine, hydroxyzine, promethazine) — cross BBB → sedation + anticholinergic burden",
      "H1 second-generation (loratadine, cetirizine, fexofenadine) — peripheral selectivity → less sedation",
      "Anaphylaxis: IM epinephrine first — antihistamines are adjunct only",
      "Anticholinergic overdose toxidrome with sedating H1 agents — physostigmine for pure anticholinergic delirium (not TCA overdose)",
      "H2 blockers (cimetidine, famotidine) — ↓ gastric acid; cimetidine inhibits CYP450",
      "vs decongestants — antihistamines block histamine; α-agonists vasoconstrict turbinates",
      "Elderly: avoid sedating first-generation H1 agents (Beers criteria — falls, delirium)",
    ],
    distinguishFrom: [
      "Histamine-2 receptor antagonist — H2 subclass for acid suppression, not allergy",
      "Diphenhydramine — specific first-generation H1 agent with strong antimuscarinic activity",
      "Loratadine — specific second-generation H1 agent with minimal CNS penetration",
      "Mast cell stabilizers (cromolyn) — prevent histamine release upstream, do not block receptors",
      "Epinephrine — first-line in anaphylaxis; antihistamines do not reverse airway obstruction or shock",
    ],
  },
  {
    id: "chlorpheniramine",
    name: "Chlorpheniramine",
    etymology:
      "chloro = chlorine + phenyl = benzene ring + amine = nitrogen group",
    aliases: ["chlorpheniramine", "chlorpheniramine maleate", "chlor-trimeton"],
    drugClass: "First-generation H1 antihistamine",
    mechanism:
      "Competitive H1 receptor antagonist (inverse agonist) → blocks histamine-mediated vasodilation, pruritus, and bronchospasm; crosses blood-brain barrier.",
    indications: [
      "Allergic rhinitis and conjunctivitis",
      "Urticaria and pruritus",
      "Common cold symptoms (adjunct)",
    ],
    adverseEffects: [
      "Sedation and impaired cognition",
      "Anticholinergic effects (dry mouth, urinary retention, constipation, blurred vision)",
      "Paradoxical excitation in children (rare)",
    ],
    boardsPearls: [
      "First-generation H1 blocker — sedating; crosses BBB",
      "Anticholinergic burden — caution in elderly (Beers criteria) and BPH/glaucoma",
      "vs second-generation agents (loratadine) — more sedation and anticholinergic effects",
      "Peds: paradoxical hyperactivity possible; weight-based dosing; avoid in young children when safer alternatives exist",
    ],
  },
  {
    id: "diphenhydramine",
    name: "Diphenhydramine",
    etymology:
      "di- = two + phenyl = benzene ring + hydr- = hydrogenated ether element + amine = nitrogen group",
    mnemonic: "TWO old wet friends swinging 1 bee swatter (1st gen)",
    aliases: ["diphenhydramine", "benadryl", "diphenhydramine hcl"],
    drugClass: "First-generation H1 antihistamine",
    mechanism:
      "Competitive H1 receptor antagonist with significant antimuscarinic activity → blocks histamine effects and muscarinic receptors (sedation, anticholinergic toxidrome risk).",
    indications: [
      "Allergic reactions (adjunct — not first-line for anaphylaxis)",
      "Pruritus and urticaria",
      "Insomnia (OTC)",
      "Motion sickness",
      "Acute dystonic reactions (IV/IM — alternative to benztropine)",
    ],
    adverseEffects: [
      "Sedation, confusion (especially elderly)",
      "Anticholinergic toxidrome in overdose (dry skin, mydriasis, urinary retention, hyperthermia, delirium)",
      "Paradoxical excitation in children",
      "Local anesthetic properties at high concentrations",
    ],
    boardsPearls: [
      "Classic first-generation H1 blocker — also antimuscarinic; crosses BBB → sedation",
      "Anticholinergic overdose toxidrome: hot as a hare, dry as a bone, mad as a hatter, blind as a bat",
      "Physostigmine for pure anticholinergic CNS toxicity — contraindicated in TCA overdose",
      "Adjunct in anaphylaxis only — epinephrine IM is first-line",
      "Peds: accidental ingestion common; same anticholinergic toxidrome; paradoxical excitation possible",
    ],
  },
  {
    id: "hydroxyzine",
    name: "Hydroxyzine",
    etymology: "hydroxy = OH group + -zine = piperazine antihistamine suffix",
    aliases: [
      "hydroxyzine",
      "hydroxyzine hcl",
      "hydroxyzine pamoate",
      "atarax",
      "vistaril",
    ],
    drugClass: "First-generation H1 antihistamine",
    mechanism:
      "H1 receptor antagonist with CNS depressant and anticholinergic effects; active metabolite cetirizine retains H1 blockade with less sedation.",
    indications: [
      "Pruritus (atopic dermatitis, urticaria)",
      "Short-term anxiety",
      "Preoperative sedation",
      "Allergic rhinitis",
    ],
    adverseEffects: [
      "Sedation and cognitive impairment",
      "Anticholinergic effects",
      "QT prolongation (rare, dose-dependent)",
      "Dry mouth, headache",
    ],
    boardsPearls: [
      "First-generation H1 blocker also used for pruritus and short-term anxiety",
      "Metabolized to cetirizine — explains overlapping H1 activity",
      "Sedating — avoid driving; caution with other CNS depressants",
      "Peds: used for atopic pruritus and pre-procedure sedation; weight-based dosing; sedation more pronounced than second-generation agents",
    ],
  },
  {
    id: "loratadine",
    name: "Loratadine",
    etymology:
      "lora- = tricyclic antihistamine naming element + -tadine = H1 antihistamine suffix",
    aliases: [
      "loratadine",
      "claritin",
      "second-generation antihistamine",
      "nonsedating antihistamine",
    ],
    drugClass: "Second-generation H1 antihistamine",
    mechanism:
      "Selective peripheral H1 receptor antagonist with minimal blood-brain barrier penetration → blocks histamine at H1 receptors without significant CNS sedation.",
    indications: [
      "Allergic rhinitis (seasonal and perennial)",
      "Chronic urticaria",
      "Allergic conjunctivitis",
    ],
    adverseEffects: [
      "Minimal sedation at standard doses",
      "Headache, fatigue (uncommon)",
      "Cardiac effects at supratherapeutic doses (rare — torsades)",
    ],
    boardsPearls: [
      "Second-generation H1 blocker — preferred for daytime use (less sedating than diphenhydramine)",
      "Active metabolite desloratadine — also available as separate drug",
      "Does not cross BBB well → ↓ sedation vs first-generation agents",
      "Peds: approved for allergic rhinitis/urticaria; preferred over sedating first-generation agents when alertness needed",
    ],
  },
  {
    id: "promethazine",
    name: "Promethazine",
    etymology:
      "pro- = forward/before + meth- = methyl + -azine = phenothiazine ring suffix",
    aliases: ["promethazine", "promethazine hcl", "phenergan"],
    drugClass: "Phenothiazine derivative (H1 antihistamine / antiemetic)",
    mechanism:
      "H1 receptor antagonist with D₂ dopamine antagonism and anticholinergic activity → antiemetic (CTZ), sedative, and antihistamine effects.",
    indications: [
      "Nausea and vomiting",
      "Motion sickness",
      "Preoperative sedation",
      "Allergic symptoms (adjunct)",
    ],
    adverseEffects: [
      "Sedation, anticholinergic effects",
      "Extrapyramidal symptoms and dystonic reactions",
      "Respiratory depression — contraindicated in children <2 years (black box warning)",
      "Photosensitivity, hypotension (IV)",
      "Tissue injury with IV extravasation (highly irritant — give deep IM preferred)",
    ],
    boardsPearls: [
      "Phenothiazine with H1, D₂, and antimuscarinic activity — antiemetic and sedating antihistamine",
      "Black box: severe respiratory depression in young children — avoid <2 years",
      "vs ondansetron — promethazine is sedating with anticholinergic and EPS risk; ondansetron is 5-HT₃-specific",
      "IV extravasation causes severe tissue damage — prefer deep IM",
      "Peds: contraindicated <2 years; EPS/dystonia possible at any age — diphenhydramine treats acute dystonia",
    ],
  },
  {
    id: "meclizine",
    name: "Meclizine",
    etymology:
      "me- = methyl + -clizine = piperazine antihistamine suffix — first-generation H1 antihistamine with antiemetic activity",
    mnemonic: "Old Lizzie McGuire as a man swinging 1 bee swatter (1st gen)",
    aliases: [
      "meclizine",
      "meclizine hcl",
      "meclizine hydrochloride",
      "bonine",
      "antivert",
      "dramamine less drowsy",
    ],
    drugClass: "First-generation H1 antihistamine (antiemetic / antivertigo)",
    mechanism:
      "Competitive H1 receptor antagonist with anticholinergic (antimuscarinic) activity → blocks vestibular input to the vomiting center and reduces motion-induced nausea; central sedative effect less pronounced than diphenhydramine or dimenhydrinate.",
    indications: [
      "Motion sickness prophylaxis and treatment",
      "Vestibular vertigo (Ménière disease, labyrinthitis)",
      "Nausea associated with vestibular disorders",
    ],
    adverseEffects: [
      "Mild sedation and drowsiness (less than diphenhydramine)",
      "Anticholinergic effects — dry mouth, blurred vision, urinary retention, constipation",
      "Caution in elderly (Beers criteria anticholinergic burden), glaucoma, and BPH",
    ],
    boardsPearls: [
      "H1 antihistamine for motion sickness and vertigo — blocks vestibular pathway, not CTZ 5-HT₃",
      "vs ondansetron — meclizine for vestibular/motion sickness; ondansetron for chemotherapy CTZ/vagal emesis",
      "vs scopolamine — both antimuscarinic vestibular antiemetics; scopolamine is transdermal patch",
      "vs promethazine — meclizine less sedating; promethazine has more D₂ and EPS risk",
      "Less sedating than diphenhydramine/dimenhydrinate — OTC motion sickness option (Bonine)",
      "Peds: used for motion sickness in older children; weight-based dosing; anticholinergic caution as with other first-generation H1 blockers",
    ],
  },
  {
    id: "psyllium",
    name: "Psyllium",
    etymology:
      "Greek psyllion = flea (tiny seeds) + -um Latinized; Metamucil = brand name from mucilage-forming fiber",
    mnemonic: "Bulky pile of seaweed.",
    aliases: [
      "psyllium",
      "psyllium husk",
      "ispaghula",
      "ispaghula husk",
      "metamucil",
      "metamusol",
      "metamusil",
      "bulk-forming laxative",
      "soluble fiber laxative",
      "hydrophilic mucilloid",
    ],
    drugClass: "Bulk-forming laxative / soluble fiber",
    mechanism:
      "Hydrophilic colloid absorbs water in the intestinal lumen → ↑ stool bulk and softness → distention stimulates peristalsis; also binds bile acids modestly (↓ LDL cholesterol as adjunct).",
    indications: [
      "Chronic constipation and irregularity",
      "Irritable bowel syndrome with constipation (IBS-C) adjunct",
      "Adjunct to lower LDL cholesterol (with diet)",
      "Hemorrhoids and anal fissure — softer stools with adequate hydration",
    ],
    adverseEffects: [
      "Bloating, flatulence, abdominal cramping (especially if started too fast)",
      "Esophageal or intestinal obstruction if taken without sufficient water",
      "Allergic sensitization (rare — asthma/rhinitis in pharmacy workers)",
    ],
    boardsPearls: [
      "Metamucil = psyllium — bulk-forming laxative; take with plenty of water",
      "vs osmotic laxatives (PEG, lactulose) — psyllium adds fiber bulk, not osmotic water retention",
      "vs stimulant laxatives (senna, bisacodyl) — psyllium is bulk-forming, gentler for maintenance",
      "Inadequate fluid with psyllium → bezoar/obstruction risk",
      "Modest LDL reduction — soluble fiber mechanism",
    ],
  },
  {
    id: "cathartic-agents",
    name: "Cathartic Agent",
    etymology:
      "Greek kathairein = to cleanse/purge + agent = substance — drug that promotes rapid bowel evacuation by increasing stool water, bulk, or colonic motility",
    aliases: [
      "cathartic agent",
      "cathartic",
      "cathartics",
      "cathartic drug",
      "cathartic drugs",
      "cathartic laxative",
      "bowel cathartic",
      "purgative",
    ],
    drugClass: "Cathartic / laxative drug class",
    mechanism:
      "Accelerate bowel evacuation through osmotic water retention in the lumen (magnesium citrate, sodium phosphate, PEG), direct colonic stimulation (bisacodyl, senna), or bulk distention (psyllium) — cathartic often implies more vigorous or rapid evacuation than gentle maintenance laxatives.",
    indications: [
      "Bowel preparation before colonoscopy or surgery",
      "Acute constipation requiring prompt evacuation",
      "Drug overdose decontamination (selected agents — e.g., whole-bowel irrigation with PEG in some poisonings)",
      "Opioid-induced constipation (adjunct regimen with stool softener/osmotic agent)",
    ],
    adverseEffects: [
      "Diarrhea, abdominal cramping, dehydration",
      "Electrolyte disturbances — hypokalemia, hypermagnesemia (magnesium cathartics), hyperphosphatemia (phosphate enemas)",
      "Dependency with chronic stimulant cathartic overuse",
      "Contraindicated in bowel obstruction, toxic megacolon, and acute surgical abdomen",
    ],
    boardsPearls: [
      "Cathartic = drug promoting bowel evacuation — overlaps with laxatives; often implies stronger/prompt effect",
      "Osmotic cathartics — Mg citrate, PEG, lactulose; retain water in lumen",
      "Stimulant cathartics — bisacodyl, senna; ↑ colonic motility",
      "Bulk cathartics — psyllium; gentler, needs water",
      "Bowel prep — PEG-electrolyte solution (GoLYTELY) for colonoscopy",
      "vs antiemetics/prokinetics — cathartics evacuate bowel; do not treat nausea via CTZ",
      "Chronic stimulant cathartic abuse → melanosis coli, dependency",
      "Magnesium cathartics contraindicated in renal failure — hypermagnesemia",
    ],
  },
  {
    id: "vitamin-k",
    name: "Vitamin K",
    etymology:
      "vitamin = vital amine historical term + K = Koagulation German spelling",
    aliases: ["vitamin k", "phytonadione", "mephyton", "aquamephyton"],
    drugClass: "Vitamin K (coagulation cofactor)",
    mechanism:
      "Essential cofactor for γ-carboxylation of glutamic acid residues on factors II, VII, IX, X and proteins C & S → enables calcium binding and coagulation cascade function.",
    indications: [
      "Warfarin reversal (serious bleeding or supratherapeutic INR)",
      "Vitamin K deficiency (malabsorption, prolonged antibiotics, newborn prophylaxis)",
      "Hemorrhagic disease of the newborn prophylaxis",
    ],
    adverseEffects: [
      "Anaphylaxis (IV administration — rare)",
      "Resistance to warfarin for several days after high-dose reversal",
    ],
    boardsPearls: [
      "Warfarin reversal: vitamin K for serious bleeding; FFP or PCC for emergent reversal",
      "IV vitamin K works in hours; oral takes 24 h; effect on INR peaks ~24 h",
      "Neonatal prophylaxis IM vitamin K prevents hemorrhagic disease of newborn",
      "Peds: all newborns receive vitamin K at birth — prevents VKDB",
    ],
  },
  {
    id: "prothrombin-complex-concentrate",
    name: "Prothrombin Complex Concentrate",
    etymology:
      "pro- = before + thrombin = clotting enzyme + complex = grouped factors + concentrate = purified pooled product — plasma-derived concentrate of vitamin K–dependent clotting factors",
    aliases: [
      "prothrombin complex concentrate",
      "prothrombin complex concentrate (pcc)",
      "pcc",
      "4-factor pcc",
      "four-factor pcc",
      "four factor prothrombin complex concentrate",
      "kcentra",
      "beriplex",
      "feiba",
      "activated prothrombin complex concentrate",
      "apcc",
      "factor ix complex",
    ],
    drugClass:
      "Coagulation factor concentrate (vitamin K–dependent factor replacement)",
    mechanism:
      "Lyophilized plasma concentrate containing vitamin K–dependent factors II, VII, IX, and X (4-factor PCC also includes proteins C and S) → rapid restoration of functional clotting factors depleted by warfarin or congenital deficiency → shortens INR and supports hemostasis within minutes of infusion.",
    indications: [
      "Emergent reversal of warfarin-associated major bleeding (with vitamin K)",
      "Urgent surgery or invasive procedure in patient on warfarin when rapid normalization needed",
      "Congenital factor IX deficiency (historical; factor-specific concentrates preferred when available)",
      "Selected hemophilia A with inhibitors — activated PCC (aPCC/FEIBA) bypasses factor VIII need",
    ],
    adverseEffects: [
      "Thromboembolism — arterial and venous (product contains procoagulant factors)",
      "DIC (rare, high doses)",
      "Allergic reactions",
      "Volume overload less than FFP but still consider in heart failure",
    ],
    boardsPearls: [
      "PCC = prothrombin complex concentrate — rapid warfarin reversal (minutes)",
      "Contains factors II, VII, IX, X — vitamin K–dependent clotting factors",
      "4-factor PCC preferred over 3-factor for warfarin reversal — includes factor VII",
      "PCC + IV vitamin K for serious warfarin bleeding — PCC fast, vitamin K sustained",
      "vs FFP — PCC smaller volume, faster, more predictable factor replacement",
      "vs vitamin K alone — vitamin K takes hours; PCC works immediately",
      "vs protamine — PCC reverses warfarin; protamine reverses heparin",
      "Thrombosis risk — do not use casually; reserve for major bleeding or urgent procedures",
      "aPCC (FEIBA) — activated PCC for hemophilia with inhibitors (bypass therapy)",
    ],
  },
  {
    id: "tranexamic-acid",
    name: "Tranexamic Acid",
    etymology:
      "trans- = across + ex- = out + amine = nitrogen + -ic acid = carboxylic acid — synthetic lysine analog antifibrinolytic agent",
    aliases: [
      "tranexamic acid",
      "txa",
      "lysteda",
      "cyklokapron",
      "antifibrinolytic tranexamic acid",
      "tranexamic acid antifibrinolytic",
      "lysine analog antifibrinolytic",
    ],
    drugClass: "Antifibrinolytic (lysine analog)",
    mechanism:
      "Competitive inhibitor of plasminogen and plasmin binding to fibrin — blocks conversion of plasminogen to plasmin on clot surface → stabilizes fibrin clot and reduces fibrinolysis.",
    indications: [
      "Trauma-related hemorrhage — reduces mortality when given early (CRASH-2)",
      "Menorrhagia",
      "Dental procedures in hemophilia or thrombocytopenia (prophylactic)",
      "Hereditary angioedema (selected regimens)",
      "Hyperfibrinolysis states — postpartum hemorrhage, cardiac surgery (specialist use)",
    ],
    adverseEffects: [
      "Thromboembolism — especially with concurrent procoagulant states",
      "Seizures — high IV doses (neuronal GABA antagonism)",
      "Nausea, diarrhea",
      "Visual disturbances (rare with prolonged use)",
      "DVT/PE risk if used inappropriately in active thrombosis",
    ],
    boardsPearls: [
      "Tranexamic acid = lysine analog antifibrinolytic — blocks plasmin(ogen) on fibrin",
      "vs ε-aminocaproic acid (EACA) — same class; tranexamic is more potent lysine analog",
      "Trauma — early TXA ↓ bleeding mortality; give within 3 hours of injury",
      "Stabilizes clot — does not form clot; used when fibrinolysis threatens hemostasis",
      "vs heparin/warfarin — antifibrinolytic promotes clot stability; anticoagulants prevent clotting",
      "Menorrhagia — reduces menstrual blood loss",
      "Dental extraction in hemophilia — adjunct to factor replacement",
      "Contraindicated in active intravascular thrombosis (relative)",
    ],
  },
  {
    id: "prenatal-vitamins",
    name: "Prenatal Vitamin",
    etymology:
      "Latin prae = before + natalis = of birth + vitamin = vital amine — multivitamin/mineral supplement for pregnancy",
    aliases: [
      "prenatal vitamin",
      "prenatal vits",
      "prenatal multivitamin",
      "prenatal supplement",
      "prenatal folic acid",
      "pregnancy vitamin",
      "antenatal vitamins",
    ],
    drugClass: "Vitamin/mineral supplement (pregnancy)",
    mechanism:
      "Provides folic acid (and often iron, iodine, vitamin D, B12, and other micronutrients) to support maternal hematopoiesis and fetal development — folate is essential for DNA synthesis and neural tube closure in the first trimester.",
    indications: [
      "All women planning pregnancy or capable of becoming pregnant — folic acid supplementation",
      "Pregnancy and lactation — prevent neural tube defects and support increased micronutrient demands",
      "Prior neural tube defect pregnancy — higher-dose folic acid (4 mg daily) before subsequent conception",
    ],
    adverseEffects: [
      "Nausea or constipation (often from iron component)",
      "Masking of B12 deficiency if folate given alone without B12 in macrocytic anemia",
      "Iron overdose risk if non-pregnant children ingest maternal supplements",
    ],
    boardsPearls: [
      "Folic acid 400–800 µg daily starting before conception → ↓ neural tube defects (spina bifida, anencephaly)",
      "Neural tube closure ~28 days post-conception — often before pregnancy recognized → start early",
      "Prior NTD-affected pregnancy → 4 mg folic acid daily for next pregnancy",
      "Valproate and maternal diabetes increase NTD risk — folate especially important",
      "Iron in prenatals prevents/treats pregnancy anemia; B12 needed if vegan or malabsorption",
      "vs routine multivitamin — prenatal formulations emphasize folate and iron doses for pregnancy",
    ],
    distinguishFrom: [
      "Folic acid alone — core NTD prevention component; prenatal vitamins bundle folate with iron and other nutrients",
      "Iron supplementation alone — treats anemia; does not replace folate for NTD prevention",
      "Vitamin K neonatal injection — prevents hemorrhagic disease of newborn at birth, not prenatal vitamin",
      "Methotrexate — folate antagonist; teratogenic; opposite of folate supplementation",
    ],
    pediatrics:
      "Maternal folate deficiency before and during early pregnancy causes open neural tube defects in the fetus — spina bifida and anencephaly. Adolescents capable of pregnancy should receive folic acid counseling. Neonatal outcomes improve with adequate maternal iron and iodine; congenital hypothyroidism screening is separate from prenatal vitamin content.",
  },
  {
    id: "dmards",
    name: "Dmard",
    etymology: "DMARDs = disease-modifying antirheumatic drugs",
    aliases: [
      "dmard",
      "disease-modifying antirheumatic drug",
      "disease modifying antirheumatic drug",
    ],
    drugClass: "Drug class",
    mechanism:
      "Slow or halt underlying autoimmune joint and tissue damage rather than only relieving symptoms; mechanisms vary by agent (antimetabolite, anti–TNF-α, calcineurin inhibition, antimalarial lysosomal effects, etc.).",
    indications: [
      "Rheumatoid arthritis (early initiation to prevent erosive disease)",
      "Psoriatic arthritis and ankylosing spondylitis",
      "Systemic lupus erythematosus (maintenance)",
      "Juvenile idiopathic arthritis",
    ],
    adverseEffects: [
      "Class-dependent — myelosuppression (methotrexate), hepatotoxicity, infection (biologics), retinopathy (hydroxychloroquine)",
      "Teratogenicity with several agents (methotrexate, leflunomide)",
    ],
    boardsPearls: [
      "Disease-modifying antirheumatic drugs — modify disease course, not just NSAID symptom control",
      "Methotrexate is anchor conventional synthetic DMARD in RA; biologic DMARDs (anti-TNF) for refractory disease",
      "Examples: methotrexate, hydroxychloroquine, sulfasalazine, leflunomide; biologics: adalimumab, infliximab, rituximab",
      "Start DMARDs early in RA — delays structural joint damage",
      "Peds: methotrexate anchor in JIA; biologics for refractory disease with TB screening before anti-TNF",
    ],
  },
  {
    id: "polyethylene-glycol",
    name: "Polyethylene Glycol (PEG)",
    etymology:
      "poly- = many + ethylene = two-carbon unit + glycol = alcohol diol — synthetic polymer of repeating ethylene oxide units; PEG = acronym",
    mnemonic: "Relaxing spa worker using a PEG drain cover (osmotic laxative).",
    aliases: [
      "polyethylene glycol",
      "polyethylene glycol (peg)",
      "peg",
      "peg 3350",
      "peg3350",
      "peg laxative",
      "miralax",
      "macrogol",
      "polyethylene glycol 3350",
      "osmotic laxative peg",
      "peg bowel prep",
      "peg electrolyte solution",
      "peg-es",
      "golytely",
      "nulytely",
    ],
    drugClass: "Osmotic laxative",
    mechanism:
      "Large, poorly absorbed polyethylene glycol polymer osmotically retains water in the intestinal lumen → ↑ stool water content → softened stool and increased bowel frequency; PEG-electrolyte solutions (PEG-ES) similarly draw water into bowel for colonoscopy prep without net fluid/electrolyte shifts when used as directed.",
    indications: [
      "Functional constipation (chronic idiopathic constipation, opioid-induced constipation adjunct)",
      "Fecal disimpaction and maintenance therapy in children (after acute management)",
      "Bowel preparation before colonoscopy (PEG-electrolyte lavage solutions)",
      "Irritable bowel syndrome with constipation (IBS-C) — often with other agents on boards",
    ],
    adverseEffects: [
      "Bloating, abdominal cramping, flatulence",
      "Nausea (especially with large-volume bowel prep)",
      "Diarrhea if overdosed",
      "Rare electrolyte disturbance with improper use of hypotonic PEG without electrolytes in high-risk patients",
    ],
    boardsPearls: [
      "PEG = polyethylene glycol — osmotic laxative; not absorbed systemically",
      "Miralax (PEG 3350) — first-line maintenance laxative for pediatric functional constipation",
      "vs stimulant laxatives (senna, bisacodyl) — PEG is osmotic, non-habit-forming",
      "vs lactulose — both osmotic; PEG often better tolerated, less gas",
      "PEG-ES bowel prep (GoLYTELY) — colonoscopy lavage; drink large volume",
      "Do not confuse with PEG tube (percutaneous endoscopic gastrostomy) — different PEG acronym",
      "PEGylation = attaching PEG polymer to drugs (e.g., peginterferon) to prolong half-life — related chemistry, different clinical entity",
    ],
  },
  {
    id: "polyclonal-fab-antivenom",
    name: "Polyclonal Fab Antivenom",
    etymology:
      "Greek poly = many + klon = twig/clone + Fab = fragment antigen-binding + anti-venom = against poison",
    aliases: [
      "polyclonal fab antivenom",
      "fab antivenom",
      "antivenom fab",
      "crofab",
      "ovine fab antivenom",
      "snake antivenom",
      "snakebite antivenom",
    ],
    drugClass: "Antivenom immunoglobulin fragment",
    mechanism:
      "Polyclonal sheep-derived Fab fragments bind venom toxins in plasma and interstitial fluid → toxin-antibody complexes redistribute and are cleared before target-tissue binding.",
    indications: [
      "Clinically significant pit viper envenomation",
      "Progressive local tissue injury, systemic toxicity, or venom-induced coagulopathy",
    ],
    adverseEffects: [
      "Immediate hypersensitivity or anaphylaxis (less common than whole-IgG antivenoms)",
      "Serum sickness days to weeks later",
      "Recurrent coagulopathy after Fab clearance",
    ],
    boardsPearls: [
      "Fab fragments lack Fc region → less complement activation than whole immunoglobulin but shorter half-life",
      "Antivenom is most useful before irreversible toxin-mediated tissue injury",
      "Classic delayed adverse effect: type III hypersensitivity serum sickness",
      "Monitor platelets, fibrinogen, PT/INR after pit viper bites because recurrent coagulopathy can occur",
      "Peds: dose is based on venom burden, not body weight; children may need adult vial dosing",
    ],
  },
  {
    id: "riboflavin",
    name: "Riboflavin",
    etymology: "Latin ribosus = sugar-containing + flavus = yellow",
    aliases: [
      "riboflavin",
      "vitamin b2",
      "b2 vitamin",
      "vitamin b-2",
      "fmn precursor",
      "fad precursor",
    ],
    drugClass: "Water-soluble vitamin / flavin cofactor precursor",
    mechanism:
      "Precursor for FMN and FAD, redox cofactors in dehydrogenases and electron-transfer reactions, including TCA cycle and electron transport chain enzymes.",
    indications: [
      "Dietary replacement for riboflavin deficiency",
      "Nutritional support in malnutrition, alcoholism, or restrictive diets",
    ],
    adverseEffects: [
      "Bright yellow urine from excess water-soluble flavins",
      "Deficiency: cheilosis, angular stomatitis, glossitis, corneal vascularization",
    ],
    boardsPearls: [
      "FAD is required by succinate dehydrogenase (Complex II) and acyl-CoA dehydrogenase",
      "Riboflavin deficiency affects high-turnover mucosa → mouth/tongue findings are high-yield",
      "Water-soluble vitamin excess is usually excreted in urine",
      "Peds: deficiency can occur with severe malnutrition or restrictive diets; look for growth issues plus oral lesions",
    ],
  },
  {
    id: "pyridoxine",
    name: "Pyridoxine",
    etymology: "Greek pyros = fire + Latin -ine = chemical suffix (vitamin B6)",
    aliases: [
      "pyridoxine",
      "pyridoxine hcl",
      "pyridoxine hydrochloride",
      "vitamin b6",
      "b6",
      "b 6",
      "b6 vitamin",
      "vitamin b-6",
      "vitamin b 6",
      "pyridoxal phosphate precursor",
      "plp precursor",
    ],
    drugClass: "Water-soluble vitamin / B6 cofactor precursor",
    mechanism:
      "Converted to pyridoxal phosphate (PLP), a cofactor for transamination, decarboxylation, and glycogen phosphorylase — essential for amino acid metabolism, heme synthesis (ALA synthase), and neurotransmitter synthesis (GABA, serotonin, dopamine).",
    indications: [
      "Isoniazid-induced peripheral neuropathy prophylaxis (co-administer with INH)",
      "Pyridoxine-dependent seizures (ALDH7A1 / antiquitin deficiency)",
      "Dietary replacement for B6 deficiency",
      "Sideroblastic anemia (pyridoxine-responsive forms)",
      "Hyperemesis gravidarum (with doxylamine — combination product)",
    ],
    adverseEffects: [
      "Generally safe at replacement doses",
      "High-dose chronic B6 → sensory neuropathy (dose-dependent)",
      "Deficiency: peripheral neuropathy, glossitis, seborrheic dermatitis, sideroblastic anemia, seizures in infants",
    ],
    boardsPearls: [
      "INH depletes B6 → peripheral neuropathy — always give pyridoxine with isoniazid",
      "PLP cofactor for transaminases, decarboxylases, and ALA synthase (heme synthesis)",
      "PLP = pyridoxal phosphate — active B6 coenzyme; see PLP metabolism entry",
      "Isoniazid overdose treated with pyridoxine (replenishes depleted B6)",
      "Pyridoxine-dependent epilepsy — seizures respond to B6, not standard anticonvulsants alone",
      "vs thiamine (B1) — Wernicke; vs B12 — subacute combined degeneration",
      "Ethanol and oral contraceptives can contribute to B6 deficiency",
      "Peds: INH prophylaxis/treatment in children requires pyridoxine; neonatal B6-dependent seizures are treatable emergency",
    ],
  },
  {
    id: "vasopressors",
    name: "Vasopressor",
    etymology: "Latin vas = vessel + pressor = one that presses",
    aliases: ["vasopressor", "pressor"],
    drugClass: "Hemodynamic support drug class",
    mechanism:
      "Increase vascular tone and mean arterial pressure, usually through α₁-adrenergic vasoconstriction; agent-specific β₁, β₂, dopaminergic, or V1 effects alter cardiac output and perfusion.",
    indications: [
      "Shock with persistent hypotension after adequate volume resuscitation",
      "Septic shock (norepinephrine first line)",
      "Anaphylactic shock (epinephrine)",
      "Cardiogenic shock or bradycardic shock (agent depends on physiology)",
    ],
    adverseEffects: [
      "Tissue ischemia and digital/mesenteric ischemia",
      "Arrhythmias (especially β-agonists/dopamine)",
      "Extravasation injury",
      "Increased afterload can worsen cardiogenic shock if poorly chosen",
    ],
    boardsPearls: [
      "Norepinephrine = first-line vasopressor in septic shock",
      "Epinephrine = first-line for anaphylaxis because α₁ + β₁ + β₂ effects",
      "Phenylephrine = pure α₁; can cause reflex bradycardia",
      "Vasopressin acts at V1 receptors and can be adjunct in refractory septic shock",
      "Peds: epinephrine often favored in cold shock/low cardiac output; norepinephrine in warm vasodilatory shock",
    ],
  },
  {
    id: "metyrapone",
    name: "Metyrapone",
    etymology: "methyl + pyridine derivative naming + -one ketone suffix",
    aliases: ["metyrapone", "metopirone"],
    drugClass: "Adrenal steroid synthesis inhibitor",
    mechanism:
      "Inhibits 11β-hydroxylase in adrenal cortex → blocks conversion of 11-deoxycortisol to cortisol → transient cortisol deficiency and compensatory ↑ ACTH.",
    indications: [
      "Diagnostic metyrapone test for Cushing syndrome localization",
      "Medical control of hypercortisolism while awaiting definitive Cushing therapy",
      "Adjunct with ketoconazole in severe hypercortisolism",
    ],
    adverseEffects: [
      "Nausea, vomiting, abdominal pain",
      "Dizziness, sedation",
      "Hirsutism/acne from elevated ACTH and adrenal androgens during testing",
      "Adrenal insufficiency if prolonged without glucocorticoid cover",
    ],
    boardsPearls: [
      "Metyrapone ↓ cortisol by blocking 11β-hydroxylase",
      "Metyrapone test: pituitary Cushing → ↑ ACTH and ↑ 11-deoxycortisol; adrenal adenoma → no ACTH rise",
      "Used with ketoconazole as steroidogenesis inhibitor in Cushing syndrome",
      "Do not confuse with metyrapone block and 17-hydroxycorticosteroid assays in older endocrine testing",
    ],
  },
  {
    id: "interferon-beta",
    name: "Interferon-β",
    etymology:
      "interferon = interferes with viral replication + beta = second type I IFN class",
    aliases: [
      "interferon-beta",
      "interferon-β",
      "interferon beta",
      "ifn-beta",
      "ifn-β",
      "ifn beta",
      "beta interferon",
      "interferon beta-1a",
      "interferon beta-1b",
    ],
    drugClass: "Type I interferon — disease-modifying therapy (DMT) for MS",
    mechanism:
      "Recombinant type I interferon binds cell-surface IFN receptors → JAK-STAT signaling → antiviral gene program and immunomodulation (↓ pro-inflammatory T-cell trafficking, shifts cytokine balance) → reduced CNS inflammation and relapse rate in relapsing-remitting MS.",
    indications: [
      "Relapsing-remitting multiple sclerosis",
      "Clinically isolated syndrome with high MS risk",
      "Secondary progressive MS (selected patients)",
    ],
    adverseEffects: [
      "Flu-like syndrome (fever, myalgia, chills) — common after injection",
      "Injection-site reactions",
      "Depression and mood changes",
      "Hepatotoxicity (monitor LFTs)",
      "Neutralizing antibodies may reduce efficacy over time",
    ],
    boardsPearls: [
      "First-line DMT class for relapsing-remitting MS alongside glatiramer",
      "Type I IFN (α/β) — antiviral state; IFN-γ is type II (macrophage activation)",
      "Flu-like symptoms after injection — classic adverse effect",
      "vs glatiramer — IFN-β is cytokine; glatiramer is myelin-mimic polypeptide",
      "Peds: pediatric MS exists but DMT choices are specialist-guided; not first-line boards focus",
    ],
  },
  {
    id: "glatiramer",
    name: "Glatiramer acetate",
    etymology:
      "glatir- from glutamic acid, alanine, tyrosine + -amer polymer suffix",
    aliases: ["glatiramer", "glatiramer acetate", "copaxone"],
    drugClass: "Random polypeptide immunomodulator — MS DMT",
    mechanism:
      "Synthetic random copolymer of four amino acids (Glu, Ala, Tyr, Lys) structurally resembles myelin basic protein → presented as self-antigen → shifts T-cell response toward Th2/regulatory phenotype and away from pro-inflammatory Th1 attack on CNS myelin.",
    indications: [
      "Relapsing-remitting multiple sclerosis",
      "Clinically isolated syndrome (selected patients)",
    ],
    adverseEffects: [
      "Injection-site reactions (lipoatrophy with repeated use)",
      "Immediate post-injection reaction (chest tightness, flushing, dyspnea — transient)",
      "No routine lab monitoring required (advantage vs IFN-β)",
    ],
    boardsPearls: [
      "Mimics myelin basic protein — immunomodulator, not immunosuppressant",
      "Safe in pregnancy relative to many MS DMTs (specialist decision)",
      "Immediate post-injection reaction is self-limited — distinct from anaphylaxis",
      "Pair with MS: oligoclonal bands, periventricular plaques, INO",
      "Peds: not standard Step 1 pediatric pharmacology focus",
    ],
  },
  {
    id: "natalizumab",
    name: "Natalizumab",
    etymology:
      "natal- from natal (birth/origin in antibody naming) + -izu- = humanized + -mab = monoclonal antibody",
    aliases: [
      "natalizumab",
      "tysabri",
      "anti-alpha-4 integrin",
      "anti-α4 integrin",
      "alpha-4 integrin antibody",
    ],
    drugClass: "Humanized anti-α4 integrin monoclonal antibody — MS DMT",
    mechanism:
      "Binds α4 integrin subunit on leukocytes → blocks α4β1 (VLA-4) interaction with endothelial VCAM-1 → prevents lymphocyte and monocyte trafficking across the blood–brain barrier → reduces CNS inflammation in multiple sclerosis.",
    indications: [
      "Relapsing-remitting multiple sclerosis (high efficacy DMT)",
      "Crohn disease (refractory moderate-to-severe; less common on boards than MS use)",
    ],
    adverseEffects: [
      "Progressive multifocal leukoencephalopathy (PML) — JC virus reactivation; potentially fatal",
      "Other opportunistic infections from impaired CNS immune surveillance",
      "Infusion reactions and hypersensitivity",
      "Hepatotoxicity",
      "Headache and fatigue",
    ],
    boardsPearls: [
      "Natalizumab blocks α4 integrin → ↓ leukocyte CNS entry — very effective for MS relapses",
      "PML risk — JC virus reactivation; screen anti-JC virus antibodies before and during therapy",
      "PML presentation: immunosuppressed MS or HIV patient with subacute focal neurologic deficits; MRI multifocal white matter lesions without mass effect",
      "Discontinue natalizumab if PML suspected; no proven antiviral cure",
      "vs fingolimod — S1P receptor modulator sequesters lymphocytes in lymph nodes; different PML risk profile",
      "vs rituximab — anti-CD20 B-cell depletion; also associated with PML in prolonged immunosuppression",
      "Risk stratification: JC virus antibody status, prior immunosuppression, treatment duration",
    ],
  },
  {
    id: "glp-1-agonists",
    name: "Glp-1 Agonist",
    etymology:
      "glucagon-like peptide 1 + agonist = drug that activates the GLP-1 receptor",
    aliases: [
      "glp-1 agonist",
      "glp-1 agonists",
      "glp1 agonist",
      "glp-1 receptor agonist",
      "glp-1 analog",
      "glp-1 analogs",
      "glp-1 analogue",
      "glp-1 analogues",
      "glucagon-like peptide-1 agonist",
      "glucagon-like peptide-1 analog",
      "incretin mimetic",
      "semaglutide",
      "liraglutide",
      "exenatide",
      "dulaglutide",
    ],
    drugClass: "GLP-1 receptor agonist (incretin mimetic) class",
    mechanism:
      "Activate GLP-1 receptors → glucose-dependent ↑ insulin and ↓ glucagon secretion, slow gastric emptying, and ↓ appetite via hypothalamic pathways.",
    indications: [
      "Type 2 diabetes mellitus",
      "Weight loss (semaglutide, liraglutide at higher doses)",
      "Cardiovascular risk reduction in T2DM with established ASCVD (selected agents)",
    ],
    adverseEffects: [
      "Nausea, vomiting, diarrhea (common initially)",
      "Pancreatitis (rare association)",
      "Gallbladder disease",
      "Injection-site reactions",
      "Medullary thyroid carcinoma risk in rodents — avoid in MEN2 / personal/family medullary thyroid cancer",
    ],
    boardsPearls: [
      "GLP-1 analogs/agonists — exenatide, liraglutide, semaglutide, dulaglutide",
      "Mimic intestinal GLP-1 incretin → weight loss and ↓ A1c",
      "vs DPP-4 inhibitors — GLP-1 agonists are injectable peptides; gliptins prolong endogenous GLP-1",
      "vs native GLP-1 hormone — agonists are resistant to DPP-4 degradation with longer half-life",
      "Contraindicated in personal/family history of medullary thyroid carcinoma or MEN2",
      "Peds: selected use in adolescent T2DM; type 1 diabetes still requires insulin",
    ],
  },
  {
    id: "bisphosphonates",
    name: "Bisphosphonate",
    etymology:
      "Greek bis = twice + phosphonate = phosphorus–oxygen–carbon group — pyrophosphate analogs with two phosphonate groups linked by a P–C–P carbon backbone (resists enzymatic hydrolysis); drug class suffix -dronate (alendronate, risedronate, zoledronate)",
    aliases: [
      "bisphosphonate",
      "bisphosphonates",
      "biphosphonate",
      "biphosphonates",
      "dronate",
      "dronates",
      "alendronate",
      "zoledronate",
      "ibandronate",
      "pamidronate",
    ],
    drugClass: "Bisphosphonate drug class (antiresorptive bone agents)",
    mechanism:
      "Pyrophosphate analogs with P–C–P backbone → resist hydrolysis → preferentially taken up by osteoclasts during bone resorption → inhibit farnesyl pyrophosphate (FPP) synthase in the osteoclast mevalonate pathway → disrupt prenylation of small GTPases → impair osteoclast cytoskeleton and ruffled border → induce osteoclast apoptosis → ↓ bone resorption and ↑ bone mineral density.",
    indications: [
      "Postmenopausal osteoporosis — prevention and treatment",
      "Glucocorticoid-induced osteoporosis",
      "Paget disease of bone (high bone turnover)",
      "Hypercalcemia of malignancy (IV zoledronate, pamidronate)",
      "Male osteoporosis",
    ],
    adverseEffects: [
      "Esophagitis, esophageal ulcer, dysphagia — oral agents must be taken upright with full glass of water, remain upright ≥30 minutes",
      "Osteonecrosis of the jaw (ONJ) — especially with dental procedures or prolonged use",
      "Atypical subtrochanteric femoral fractures with long-term therapy",
      "Hypocalcemia — ensure adequate calcium and vitamin D supplementation",
      "Acute phase reaction (flu-like symptoms) after IV or first oral dose",
    ],
    boardsPearls: [
      "Bisphosphonates = pyrophosphate analogs → inhibit osteoclast FPP synthase → ↓ bone resorption",
      "Examples: alendronate, risedronate, zoledronate (IV), ibandronate, pamidronate (IV)",
      "Take oral bisphosphonate upright with water — esophageal irritation risk (pill esophagitis)",
      "vs denosumab — bisphosphonates poison mature osteoclasts; denosumab blocks RANKL → ↓ osteoclast formation",
      "vs teriparatide/PTH analog — anabolic bone builders, not antiresorptives",
      "vs calcium/vitamin D alone — antiresorptive therapy for established osteoporosis",
      "ONJ and atypical femur fracture — long-term bisphosphonate complications",
      "Paget disease — bisphosphonates ↓ high bone turnover and pain",
      "Glucocorticoid-induced osteoporosis — bisphosphonate prophylaxis with prolonged prednisone",
    ],
  },
  {
    id: "risedronate",
    name: "Risedronate",
    etymology:
      "Rise- (proprietary prefix) + -dronate = bisphosphonate drug class suffix (phosphonate on carbon backbone)",
    aliases: ["risedronate", "risedronate sodium", "actonel", "atelia"],
    drugClass: "Bisphosphonate (aminobisphosphonate)",
    mechanism:
      "Pyrophosphate analog taken up by osteoclasts during bone resorption → inhibits farnesyl pyrophosphate synthase in the osteoclast mevalonate pathway → disrupts osteoclast cytoskeleton and function → induces osteoclast apoptosis → ↓ bone resorption and ↑ bone mineral density.",
    indications: [
      "Postmenopausal osteoporosis — prevention and treatment",
      "Glucocorticoid-induced osteoporosis",
      "Paget disease of bone (high-turnover)",
      "Male osteoporosis",
    ],
    adverseEffects: [
      "Esophagitis, esophageal ulcer, dysphagia — take with full glass of water, remain upright ≥30 minutes",
      "Osteonecrosis of the jaw (ONJ) — especially with dental procedures or prolonged use",
      "Atypical subtrochanteric femoral fractures with long-term therapy",
      "Hypocalcemia — ensure adequate calcium and vitamin D supplementation",
      "Musculoskeletal pain (acute phase reaction after initiation)",
    ],
    boardsPearls: [
      "Bisphosphonates (alendronate, risedronate, zoledronate) — inhibit osteoclast-mediated bone resorption",
      "Take oral bisphosphonate upright with water — esophageal irritation risk",
      "vs denosumab — bisphosphonates poison mature osteoclasts; denosumab blocks RANKL → ↓ osteoclast formation",
      "vs calcium/vitamin D alone — antiresorptive therapy for established osteoporosis",
      "vs teriparatide/PTH analog — anabolic bone builders, not antiresorptives",
      "ONJ and atypical femur fracture — long-term bisphosphonate complications",
      "Paget disease — bisphosphonates ↓ high bone turnover",
    ],
  },
  {
    id: "denosumab",
    name: "Denosumab",
    etymology:
      "de- = down + -nosumab = human monoclonal antibody suffix (bone/nos = bone-related naming)",
    mnemonic:
      "dinosaur costume man with antibody spikes against RANKL on back, grabbing crank drill.",
    aliases: ["denosumab", "prolia", "xgeva"],
    drugClass: "Monoclonal antibody (RANKL inhibitor)",
    mechanism:
      "Human IgG2 monoclonal antibody binds RANKL → prevents RANK activation on osteoclast precursors → ↓ osteoclast formation and bone resorption; pharmacologically mimics osteoprotegerin (OPG) decoy receptor.",
    indications: [
      "Postmenopausal osteoporosis (Prolia)",
      "Bone loss in men on androgen-deprivation therapy or women on aromatase inhibitors",
      "Prevention of skeletal-related events in bone metastases (Xgeva)",
      "Giant cell tumor of bone (unresectable or surgical morbidity)",
    ],
    adverseEffects: [
      "Hypocalcemia — ensure adequate calcium/vitamin D; worse with CKD",
      "Increased risk of serious skin infections (cellulitis)",
      "Osteonecrosis of the jaw (ONJ)",
      "Atypical femoral fractures with prolonged use",
      "Rebound ↑ bone turnover and vertebral fractures after discontinuation",
    ],
    boardsPearls: [
      "Denosumab = anti-RANKL mAb → blocks osteoclastogenesis (same pathway as RANKL/OPG)",
      "vs bisphosphonates — denosumab inhibits osteoclast formation; bisphosphonates poison mature osteoclasts",
      "vs osteoprotegerin — denosumab mimics OPG by sequestering RANKL",
      "Rebound vertebral fractures if stopped abruptly — may need follow-on antiresorptive",
      "Monitor calcium; hypocalcemia especially with renal impairment",
    ],
  },
  {
    id: "teriparatide",
    name: "Teriparatide",
    etymology:
      "teri- (proprietary prefix) + paratide = parathyroid-related peptide — recombinant human parathyroid hormone 1-34 (PTH 1-34) fragment identical to the active N-terminal portion of endogenous PTH",
    mnemonic:
      "TERRY as the PTH teaching assistant at the dig site, synthetic PTH",
    aliases: [
      "teriparatide",
      "forteo",
      "forteo pen",
      "pth 1-34",
      "pth(1-34)",
      "parathyroid hormone 1-34",
      "recombinant pth",
      "anabolic bone agent",
    ],
    drugClass: "Anabolic bone agent (recombinant PTH 1-34 analog)",
    mechanism:
      "Intermittent daily subcutaneous PTH 1-34 pulses → preferentially stimulates osteoblast activity and osteoblastogenesis over osteoclast resorption → net ↑ bone formation and trabecular bone mass — opposite of continuous PTH/hyperparathyroidism which favors catabolic bone resorption.",
    indications: [
      "Severe postmenopausal osteoporosis in patients at high fracture risk",
      "Glucocorticoid-induced osteoporosis",
      "Male osteoporosis (selected high-risk cases)",
      "Patients intolerant of or failing antiresorptive therapy",
    ],
    adverseEffects: [
      "Hypercalcemia (usually mild/transient)",
      "Nausea, dizziness, leg cramps",
      "Injection-site reactions",
      "Black box warning: osteosarcoma risk — contraindicated in Paget disease, unexplained ↑ ALP, prior skeletal radiation, open epiphyses",
      "Orthostatic hypotension (initial doses)",
    ],
    boardsPearls: [
      "Teriparatide = PTH 1-34 analog — ANABOLIC bone builder (stimulates osteoblasts)",
      "Intermittent PTH → ↑ bone formation; continuous PTH/hyperparathyroidism → ↑ resorption (catabolic)",
      "vs bisphosphonates/denosumab — antiresorptives ↓ osteoclast activity; teriparatide builds bone",
      "Daily SC injection for up to 2 years — then follow with antiresorptive to maintain gains",
      "Contraindicated in Paget disease and prior radiation (osteosarcoma risk)",
      "Glucocorticoid-induced osteoporosis — teriparatide preferred anabolic option when antiresorptives insufficient",
      "Mnemonic: TERI-PARA-tide = PTH fragment; intermittent PARA-thyroid pulses build bone",
    ],
  },
  {
    id: "dexamethasone",
    name: "Dexamethasone",
    etymology:
      "dexa- = decimal/tenfold potency naming + methasone = corticosteroid suffix",
    mnemonic: "STONE henge (-sone suffix for glucocorticoids)",
    aliases: ["dexamethasone", "decadron", "dexamethasones"],
    drugClass: "Potent synthetic glucocorticoid",
    mechanism:
      "Binds intracellular glucocorticoid receptor → alters gene transcription → potent anti-inflammatory and immunosuppressive effects; essentially no mineralocorticoid activity; long half-life and high potency.",
    indications: [
      "Antenatal corticosteroids for preterm lung maturity (↓ NRDS)",
      "Croup (pediatric laryngotracheitis)",
      "Cerebral edema (brain tumors, metastases)",
      "Adjunct in bacterial meningitis (pneumococcal — with first antibiotic dose)",
      "Cushing syndrome diagnostic testing (low- and high-dose suppression)",
      "Chemotherapy antiemetic and differentiation syndrome prophylaxis (AML with ATRA)",
    ],
    adverseEffects: [
      "Same glucocorticoid toxicity class: hyperglycemia, hypertension, immunosuppression",
      "Psychiatric effects (mania, psychosis), mood changes",
      "Cataracts, glaucoma, avascular necrosis, impaired wound healing with chronic use",
      "Adrenal suppression with prolonged systemic use",
    ],
    boardsPearls: [
      "Most potent systemic glucocorticoid with negligible mineralocorticoid effect",
      "Crosses blood-brain barrier well — cerebral edema, meningitis adjunct",
      "Antenatal betamethasone/dexamethasone accelerates fetal surfactant production",
      "Low-dose dexamethasone suppression test — Cushing screening; see high-dose dexamethasone for localization",
      "High-dose dexamethasone suppression — pituitary Cushing suppresses; ectopic ACTH does not",
      "Give with or before first antibiotic in suspected pneumococcal meningitis",
      "Peds: single-dose oral/IM dexamethasone is mainstay for croup",
    ],
  },
  {
    id: "desmopressin",
    name: "Desmopressin (DDAVP)",
    etymology:
      "deamino + vasopressin — synthetic analog of ADH with D-arginine at position 8 and deaminated N-terminus for prolonged V2 activity; DDAVP = 1-deamino-8-D-arginine vasopressin",
    aliases: [
      "desmopressin",
      "ddavp",
      "d dav p",
      "1-deamino-8-d-arginine vasopressin",
      "deamino d arginine vasopressin",
      "desmopressin acetate",
      "stimate",
      "minirin",
    ],
    drugClass: "Synthetic ADH analog (vasopressin V2 receptor agonist)",
    mechanism:
      "Selective V2 receptor agonism on renal collecting duct principal cells → ↑ aquaporin-2 insertion → ↑ free water reabsorption and concentrated urine; also releases von Willebrand factor and factor VIII from endothelial Weibel-Palade bodies (V2-mediated).",
    indications: [
      "Central diabetes insipidus — replaces deficient ADH",
      "Nocturnal enuresis in children",
      "Mild von Willebrand disease (type 1) and mild hemophilia A — ↑ vWF and factor VIII",
      "Uremic platelet dysfunction — transient improvement in bleeding (off-label boards pearl)",
      "Preoperative hemostasis in mild vWD",
    ],
    adverseEffects: [
      "Hyponatremia and water intoxication — especially with excess fluid intake or SIADH-like effect",
      "Headache, flushing, abdominal cramps",
      "Hypertension (less common)",
      "Tachyphylaxis with repeated vWF release in vWD — limit use",
      "Thrombosis risk if excessive factor VIII rise in hemophilia A",
    ],
    boardsPearls: [
      "DDAVP = V2-selective ADH analog — concentrates urine in central DI",
      "Central DI: ↓ ADH → dilute urine, hypernatremia — desmopressin is treatment",
      "Nephrogenic DI: kidneys resist ADH — desmopressin ineffective; treat cause + thiazides/NSAIDs",
      "Type 1 von Willebrand disease — desmopressin first-line for minor procedures (releases stored vWF)",
      "Type 2B vWD — desmopressin contraindicated (worsens thrombocytopenia from platelet aggregation)",
      "Uremic bleeding — DDAVP improves platelet function transiently",
      "Restrict fluids after dose to avoid hyponatremia — especially enuresis and elderly",
      "vs vasopressin — desmopressin is V2-selective with minimal V1 vasoconstriction",
    ],
  },
  {
    id: "hydrocortisone",
    name: "Hydrocortisone",
    etymology:
      "hydro- = hydrogen + cortex = adrenal cortex + -one = ketone steroid suffix",
    aliases: ["hydrocortisone", "cortisol", "solu-cortef", "hydrocortisones"],
    drugClass: "Glucocorticoid with mineralocorticoid activity",
    mechanism:
      "Physiologic cortisol analog binds glucocorticoid and mineralocorticoid receptors → anti-inflammatory glucocorticoid effects plus sodium retention and potassium excretion at replacement doses.",
    indications: [
      "Primary adrenal insufficiency (Addison disease) — glucocorticoid replacement",
      "Adrenal crisis — IV hydrocortisone emergently",
      "Stress-dose steroids perioperatively in patients on chronic glucocorticoids",
      "Topical formulation for dermatitis (lower systemic exposure)",
    ],
    adverseEffects: [
      "At supraphysiologic doses — same as other glucocorticoids",
      "Fluid retention, hypertension, hypokalemia (mineralocorticoid activity)",
      "Hyperglycemia, immunosuppression, impaired wound healing",
    ],
    boardsPearls: [
      "Most mineralocorticoid activity among commonly used systemic glucocorticoids",
      "Adrenal crisis: IV hydrocortisone + fluids immediately — do not delay for labs",
      "Addison replacement: hydrocortisone + fludrocortisone (mineralocorticoid)",
      "vs dexamethasone — hydrocortisone is physiologic replacement; dexamethasone is potent synthetic with no mineralocorticoid activity",
      "Peds: same replacement principles in congenital adrenal hyperplasia and adrenal crisis",
    ],
  },
  {
    id: "calcineurin-inhibitors",
    name: "Calcineurin Inhibitor",
    etymology:
      "calci- = calcium + neurin = nerve protein + inhibitor = blocks enzyme",
    aliases: ["calcineurin inhibitor", "calcineurin-inhibitors", "cni"],
    drugClass: "Immunosuppressant drug class",
    mechanism:
      "Bind immunophilins (cyclophilin for cyclosporine; FKBP-12 for tacrolimus) → inhibit calcineurin phosphatase → prevent NFAT dephosphorylation and nuclear translocation → ↓ IL-2 transcription → ↓ T-cell activation and proliferation.",
    indications: [
      "Solid organ transplant rejection prophylaxis (with corticosteroids ± other agents)",
      "Severe autoimmune and inflammatory diseases (selected cases)",
      "Topical tacrolimus/pimecrolimus for atopic dermatitis",
    ],
    adverseEffects: [
      "Nephrotoxicity (vasoconstriction — dose/trough dependent)",
      "Hypertension, hyperkalemia, hyperglycemia",
      "Neurotoxicity (tremor, PRES)",
      "Increased infection and malignancy risk (EBV → PTLD)",
      "Cyclosporine — gingival hyperplasia, hirsutism",
    ],
    boardsPearls: [
      "Members: cyclosporine (binds cyclophilin), tacrolimus (binds FKBP-12)",
      "Both block calcineurin → ↓ IL-2 — same downstream pathway",
      "CYP3A4 substrates — azoles/macrolides ↑ levels; rifampin ↓ levels",
      "Monitor trough drug levels; nephrotoxicity is major limiting toxicity",
      "vs sirolimus — sirolimus inhibits mTOR downstream of IL-2 receptor, not calcineurin",
      "Peds: pediatric transplant regimens; growth and infection surveillance",
    ],
  },
  {
    id: "daptomycin",
    name: "Daptomycin",
    etymology: "dapto- = bacterial naming element + -mycin = antibiotic suffix",
    aliases: ["daptomycin", "cubicin"],
    drugClass: "Cyclic lipopeptide antibiotic",
    mechanism:
      "Binds bacterial membrane in a calcium-dependent manner → membrane depolarization → cell death; bactericidal against Gram-positive cocci including MRSA and VRE.",
    indications: [
      "MRSA/MSSA bacteremia and complicated skin infections",
      "Right-sided infective endocarditis (S. aureus)",
      "VRE bloodstream infection",
    ],
    adverseEffects: [
      "Myopathy and ↑ CK — monitor; avoid with statins if possible",
      "Eosinophilic pneumonia (rare)",
      "Inactivated by pulmonary surfactant — ineffective for pneumonia",
    ],
    boardsPearls: [
      "Gram-positive only — NOT for Gram-negatives",
      "Contraindicated in pneumonia (surfactant binds and inactivates drug)",
      "MRSA bacteremia alternative to vancomycin",
      "Monitor CK for myopathy; once-daily dosing",
      "vs linezolid — linezolid OK for pneumonia (protein synthesis inhibitor)",
    ],
  },
  {
    id: "linezolid",
    name: "Linezolid",
    etymology:
      "line- = oxazolidinone class element + -zolid = oxazolidinone suffix",
    mnemonic: "police LINE",
    aliases: ["linezolid", "zyvox"],
    drugClass: "Oxazolidinone antibiotic",
    mechanism:
      "Binds 50S ribosomal subunit → inhibits formation of initiation complex → bacteriostatic (sometimes bactericidal) against Gram-positive organisms including MRSA and VRE.",
    indications: [
      "MRSA pneumonia and complicated skin/soft tissue infection",
      "VRE infection",
      "Nocardia (off-label/salvage)",
    ],
    adverseEffects: [
      "Myelosuppression (thrombocytopenia, anemia) with prolonged use",
      "Peripheral and optic neuropathy (long courses)",
      "Serotonin syndrome with SSRIs (weak MAO inhibition)",
      "Lactic acidosis",
    ],
    boardsPearls: [
      "50S ribosomal inhibitor — like clindamycin/chloramphenicol site (distinct drug class)",
      "Oral bioavailability 100% — good for outpatient MRSA",
      "Covers MRSA pneumonia (unlike daptomycin)",
      "Avoid with SSRIs/SNRIs — MAO inhibitor activity → serotonin syndrome risk",
      "vs daptomycin — use linezolid for MRSA pneumonia; daptomycin for bacteremia without pneumonia",
    ],
  },
  {
    id: "methicillin",
    name: "Methicillin",
    etymology:
      "meth- = methyl group chemical prefix + -icillin = penicillin suffix — semisynthetic penicillinase-resistant penicillin; name survives in MRSA (methicillin-resistant S. aureus) though clinical use largely replaced by nafcillin/oxacillin",
    aliases: [
      "methicillin",
      "meticillin",
      "staphcillin",
      "penicillinase-resistant methicillin",
    ],
    drugClass:
      "Penicillinase-resistant penicillin (anti-staphylococcal penicillin)",
    mechanism:
      "β-lactam binds penicillin-binding proteins (PBPs) → inhibits transpeptidase cross-linking of peptidoglycan → bactericidal cell wall failure; bulky side chain resists hydrolysis by staphylococcal β-lactamase (penicillinase).",
    indications: [
      "Historically: serious MSSA infections (largely supplanted by nafcillin/oxacillin/cefazolin)",
      "Laboratory reference standard — oxacillin/cefoxitin disk screens MRSA (methicillin-resistant S. aureus)",
    ],
    adverseEffects: [
      "Hypersensitivity reactions (rash, anaphylaxis)",
      "Interstitial nephritis",
      "Hepatotoxicity",
      "IV phlebitis",
    ],
    boardsPearls: [
      "Methicillin-resistant = MRSA — mecA gene encodes altered PBP2a with low β-lactam affinity",
      "MRSA resistant to all β-lactams (except ceftaroline) — not just methicillin; treat with vancomycin, daptomycin, linezolid, etc.",
      "Oxacillin/cefoxitin disk test detects MRSA — same resistance mechanism as methicillin",
      "MSSA → nafcillin/oxacillin/cefazolin; MRSA → vancomycin or alternative non–β-lactam",
      "vs penicillin G — methicillin resists staphylococcal β-lactamase; penicillin G does not",
      "vs nafcillin/oxacillin — same anti-staphylococcal class and MSSA spectrum; methicillin name persists in MRSA nomenclature",
    ],
  },
  {
    id: "nafcillin",
    name: "Nafcillin",
    etymology:
      "na- = chemical prefix + Latin facio = make + -cillin = penicillin suffix",
    mnemonic: "purple staff pencil held by jedi",
    aliases: ["nafcillin", "nafcil"],
    drugClass:
      "Penicillinase-resistant penicillin (anti-staphylococcal penicillin)",
    mechanism:
      "β-lactam binds penicillin-binding proteins (PBPs) → inhibits peptidoglycan cross-linking → bactericidal; resistant to staphylococcal β-lactamase (penicillinase).",
    indications: [
      "MSSA bacteremia, endocarditis, osteomyelitis",
      "Serious staphylococcal infections when susceptible",
    ],
    adverseEffects: [
      "Hypersensitivity reactions (rash, anaphylaxis)",
      "Interstitial nephritis",
      "Hepatotoxicity (cholestatic jaundice — nafcillin-associated)",
      "Phlebitis with IV administration",
    ],
    boardsPearls: [
      "Anti-staphylococcal penicillin — MSSA only (NOT MRSA)",
      "IV nafcillin/oxacillin preferred over vancomycin for MSSA bacteremia",
      "Penicillinase-resistant — covers Staph, not extended-spectrum Gram-negatives",
      "vs oxacillin — same class and spectrum; both MSSA drugs",
      "vs cefazolin — 1st-gen cephalosporin also used for MSSA",
    ],
  },
  {
    id: "oxacillin",
    name: "Oxacillin",
    etymology:
      "oxy- = oxygen-containing + Latin facio = make + -cillin = penicillin suffix",
    mnemonic: "ox horns on beast ridden by jedi",
    aliases: ["oxacillin", "oxacil"],
    drugClass:
      "Penicillinase-resistant penicillin (anti-staphylococcal penicillin)",
    mechanism:
      "β-lactam inhibits transpeptidation of peptidoglycan by binding PBPs; penicillinase-resistant side chain protects against S. aureus β-lactamase.",
    indications: [
      "MSSA skin/soft tissue infection (IV)",
      "MSSA bacteremia, endocarditis, osteomyelitis",
    ],
    adverseEffects: [
      "Hypersensitivity (rash, anaphylaxis)",
      "Nephritis, hepatitis (less cholestatic than nafcillin)",
      "IV phlebitis",
    ],
    boardsPearls: [
      "Oxacillin disk/cefoxitin screen tests for MRSA — resistant = MRSA",
      "MSSA → oxacillin/nafcillin/cefazolin; MRSA → vancomycin/daptomycin/linezolid",
      "Same anti-staphylococcal penicillin class as nafcillin",
      "Not active against MRSA (PBP2a)",
    ],
  },
  {
    id: "anti-tnf-therapy",
    name: "Anti-TNF Therapy",
    etymology:
      "anti- = against + tumor necrosis factor + Greek therapeia = treatment",
    aliases: [
      "anti-tnf therapy",
      "anti tnf therapy",
      "anti-tnf",
      "anti tnf",
      "anti-tnf agents",
      "anti-tnf biologics",
      "tnf inhibitor",
      "tumor necrosis factor inhibitor",
    ],
    drugClass: "Biologic immunomodulator — TNF-α blockade",
    mechanism:
      "Neutralize or sequester TNF-α — monoclonal antibodies (infliximab, adalimumab) bind TNF; etanercept is soluble decoy receptor — ↓ NF-κB–driven inflammation, leukocyte recruitment, and granuloma maintenance.",
    indications: [
      "Rheumatoid arthritis, psoriatic arthritis, ankylosing spondylitis",
      "Crohn disease and ulcerative colitis",
      "Plaque psoriasis",
      "Juvenile idiopathic arthritis (selected agents)",
    ],
    adverseEffects: [
      "Reactivation of latent tuberculosis (screen with PPD/IGRA before starting)",
      "Serious bacterial, fungal (histoplasmosis), and opportunistic infections",
      "Heart failure exacerbation",
      "Drug-induced lupus (positive ANA)",
      "Demyelinating disease (rare)",
      "Anti-drug antibodies → secondary loss of response",
    ],
    boardsPearls: [
      "Screen for latent TB before anti-TNF — can disrupt granuloma containment",
      "Avoid live vaccines during therapy",
      "Infliximab/adalimumab = mAbs; etanercept = decoy receptor (fusion protein)",
      "TNF-α drives RA, IBD, psoriasis — same pathway blocked",
      "vs anakinra — IL-1 receptor antagonist, not TNF blockade",
      "Peds: pediatric Crohn and JIA indications; mandatory TB screening",
    ],
  },
  {
    id: "general-anesthetic",
    name: "General Anesthetic",
    etymology:
      "Greek anaisthēsia = lack of sensation + Latin generalis = whole",
    aliases: [
      "general anesthetic",
      "anesthetic",
      "general anesthesia drug",
      "inhalational anesthetic",
      "volatile anesthetic",
    ],
    drugClass: "General anesthetic (inhalational and IV)",
    mechanism:
      "Produce reversible unconsciousness, analgesia, amnesia, and immobility — inhalational agents (isoflurane, sevoflurane) enhance GABA_A inhibition and ↓ neuronal excitability; IV agents (propofol, etomidate) potentiate GABA_A; ketamine blocks NMDA receptors; all reduce cerebral metabolic demand (CMRO₂) dose-dependently.",
    indications: [
      "Induction and maintenance of general anesthesia for surgery",
      "Sedation in ICU (propofol infusion — careful hypotension)",
    ],
    adverseEffects: [
      "Hypotension — ↓ MAP and ↓ SVR (especially propofol, volatile agents)",
      "Respiratory depression and apnea",
      "Malignant hyperthermia — volatile agents and succinylcholine in RYR1 susceptibility",
      "Postoperative nausea and vomiting",
      "Halothane hepatitis (historical halothane)",
    ],
    boardsPearls: [
      "Volatile anesthetics ↓ CMRO₂ and CBF — cerebral vasodilation can ↑ ICP at high doses",
      "MAC (minimum alveolar concentration) — potency measure for inhalational agents",
      "Ketamine ↑ sympathetic tone → often preserves MAP; dissociative anesthesia",
      "Malignant hyperthermia — dantrolene; hypermetabolism, rigidity, hyperthermia",
      "Nitrous oxide — analgesic/anesthetic; expands closed air spaces (pneumothorax, bowel obstruction)",
      "vs local anesthetic — systemic unconsciousness not required; lidocaine blocks Na⁺ channels locally",
    ],
  },
  {
    id: "succinylcholine",
    name: "Succinylcholine",
    etymology:
      "succinyl = succinic acid diacyl group + choline = quaternary ammonium ester (depolarizing NMJ blocker)",
    mnemonic:
      "SUCKS that guy gets shocked when he touches a circuit breaker outside a store",
    aliases: [
      "succinylcholine",
      "suxamethonium",
      "suxamethonium chloride",
      "sux",
      "sch",
      "anectine",
      "depolarizing neuromuscular blocker",
      "depolarizing muscle relaxant",
    ],
    drugClass: "Neuromuscular blocking agent (depolarizing)",
    mechanism:
      "Acts as acetylcholine mimic at nicotinic receptors on motor end plate → persistent depolarization → initial fasciculations then flaccid paralysis (phase I block); metabolism by plasma pseudocholinesterase (butyrylcholinesterase) to succinylmonocholine and choline — rapid offset unless pseudocholinesterase deficiency.",
    indications: [
      "Rapid sequence intubation — fast onset (~45–60 s) and short duration (~5–10 min)",
      "Facilitation of endotracheal intubation when brief paralysis needed",
      "Electroconvulsive therapy — prevents fracture from tonic-clonic contraction",
    ],
    adverseEffects: [
      "Hyperkalemia — ↑ K⁺ release from depolarized muscle (dangerous in burns, crush injury, denervation, prolonged immobility)",
      "Malignant hyperthermia — trigger with volatile anesthetics in RYR1 mutation (hypermetabolism, rigidity, hyperthermia)",
      "Bradycardia (especially children or repeat dosing) — muscarinic effect",
      "Fasciculations → myalgias postoperatively",
      "Prolonged apnea — pseudocholinesterase deficiency (atypical cholinesterase)",
      "Masseter spasm — may herald malignant hyperthermia susceptibility",
      "↑ intraocular and intragastric pressure from fasciculations",
    ],
    boardsPearls: [
      "Only depolarizing NMJ blocker on boards — fasciculations then paralysis",
      "RSI paralytic of choice when no contraindication — rocuronium if succinylcholine contraindicated",
      "Contraindicated: hyperkalemia, burns, crush injury, neuromuscular disease, denervation, prolonged immobility",
      "Malignant hyperthermia — dantrolene; triggered by succinylcholine + volatile anesthetics",
      "Pseudocholinesterase deficiency → prolonged paralysis — support ventilation",
      "Phase II block with high/repeat doses — resembles nondepolarizing block; reversed by anticholinesterases unlike phase I",
      "vs rocuronium — nondepolarizing; longer duration; no hyperkalemia risk",
    ],
  },
  {
    id: "dantrolene",
    name: "Dantrolene",
    etymology:
      "dan- = proprietary stem + -trolene = muscle relaxant suffix — hydantoin derivative that inhibits sarcoplasmic reticulum calcium release",
    mnemonic:
      "A TRAMPOLINE in the front yard, person with big teeth (DENTS) on it",
    aliases: [
      "dantrolene",
      "dantrolene sodium",
      "dantrium",
      "ryanodine receptor antagonist dantrolene",
    ],
    drugClass: "Skeletal muscle relaxant (ryanodine receptor antagonist)",
    mechanism:
      "Binds ryanodine receptor (RyR1) on sarcoplasmic reticulum → inhibits Ca²⁺ release into cytoplasm → reduces excitation-contraction coupling — specific antidote for malignant hyperthermia; also reduces spasticity at spinal/supraspinal levels.",
    indications: [
      "Malignant hyperthermia — definitive treatment (IV); also used prophylactically in known susceptible patients",
      "Neuroleptic malignant syndrome — adjunct to stop offending drug and supportive care",
      "Chronic spasticity from spinal cord injury, cerebral palsy, multiple sclerosis (oral)",
      "Malignant hyperthermia prophylaxis before anesthesia in susceptible patients",
    ],
    adverseEffects: [
      "Muscle weakness and sedation",
      "Hepatotoxicity with chronic oral use — monitor LFTs",
      "Phlebitis with IV formulation",
      "Dysphagia, dizziness",
      "Pleural effusion with long-term high-dose oral therapy (rare)",
    ],
    boardsPearls: [
      "Dantrolene = ryanodine receptor antagonist → blocks SR Ca²⁺ release",
      "Malignant hyperthermia antidote — give immediately when suspected; do not wait for fever",
      "Also used in NMS alongside bromocriptine and supportive care",
      "MH triggers: volatile anesthetics + succinylcholine in RYR1 mutation",
      "vs baclofen — GABA-B agonist for spasticity; dantrolene acts on RyR in muscle",
      "vs nondepolarizing NMBAs — dantrolene treats hypermetabolic crisis, not routine paralysis",
      "Oral dantrolene for spasticity; IV dantrolene for MH/NMS emergency",
    ],
  },
  {
    id: "atracurium",
    name: "Atracurium",
    etymology:
      "a- = asymmetric + trac- from track structure + -urium = quaternary ammonium neuromuscular blocker suffix",
    aliases: [
      "atracurium",
      "atracurium besylate",
      "tracrium",
      "nondepolarizing neuromuscular blocker atracurium",
      "nondepolarizing muscle relaxant atracurium",
    ],
    drugClass: "Neuromuscular blocking agent (nondepolarizing)",
    mechanism:
      "Competitive antagonist at nicotinic acetylcholine receptors on the motor end plate → prevents depolarization → flaccid paralysis without initial fasciculations. Undergoes spontaneous Hofmann elimination (nonenzymatic degradation at body temperature and pH) and ester hydrolysis → useful when hepatic or renal elimination is impaired; metabolite laudanosine accumulates with prolonged infusion.",
    indications: [
      "Facilitation of endotracheal intubation and surgical muscle relaxation during general anesthesia",
      "Mechanical ventilation when prolonged paralysis needed and organ-independent elimination preferred",
      "Alternative nondepolarizing NMBA when succinylcholine contraindicated (not RSI first choice — slower onset than succinylcholine/rocuronium)",
    ],
    adverseEffects: [
      "Histamine release — hypotension, tachycardia, bronchospasm, flushing (more than cisatracurium)",
      "Prolonged paralysis if inadequate reversal or overdose",
      "Laudanosine accumulation with prolonged infusion — CNS excitation/seizures (rare at clinical doses)",
      "Residual weakness if reversal inadequate (neostigmine + antimuscarinic)",
      "No paralysis without concomitant sedation/analgesia — awareness risk if hypnotic inadequate",
    ],
    boardsPearls: [
      "Nondepolarizing NMBA — competitive nicotinic blockade; no fasciculations",
      "Hofmann elimination — organ-independent clearance; preferred in renal/hepatic failure",
      "Cisatracurium = purified R-cis R-cis isomer — same Hofmann elimination, less histamine release",
      "Reversed by anticholinesterases (neostigmine + glycopyrrolate/atropine) once adequate recovery",
      "vs succinylcholine — atracurium slower onset, no hyperkalemia, no malignant hyperthermia trigger alone",
      "vs rocuronium — rocuronium hepatic metabolism; atracurium Hofmann elimination advantage in organ failure",
      "vs pancuronium — atracurium shorter duration, histamine release; pancuronium vagolytic tachycardia",
      "Pair with hypnotic/analgesic — NMBA provides paralysis only, not unconsciousness or pain control",
    ],
  },
  {
    id: "cisatracurium",
    name: "Cisatracurium",
    etymology:
      "cis- = same-side stereochemistry + atracurium — purified 1R-cis,1R-cis isomer of atracurium with same Hofmann elimination but less histamine release",
    mnemonic: "CRAYONS stuck in circuit breakers (end plate) outside store",
    aliases: [
      "cisatracurium",
      "cisatracurium besylate",
      "nimbex",
      "cis atracurium",
    ],
    drugClass: "Neuromuscular blocking agent (nondepolarizing)",
    mechanism:
      "Competitive nicotinic acetylcholine receptor antagonist at motor end plate → flaccid paralysis without fasciculations. Undergoes organ-independent Hofmann elimination (spontaneous degradation at body temperature and pH) → preferred in renal and hepatic failure; one of the 1R-cis,1R-cis isomers of atracurium with less histamine release than racemic atracurium.",
    indications: [
      "Intraoperative muscle relaxation and mechanical ventilation",
      "Preferred nondepolarizing NMBA when hepatic or renal clearance impaired",
      "Alternative to succinylcholine when prolonged block needed without organ-dependent metabolism",
    ],
    adverseEffects: [
      "Prolonged paralysis if inadequate reversal",
      "Minimal histamine release compared with atracurium (less hypotension/bronchospasm)",
      "Laudanosine metabolite from Hofmann elimination — CNS excitation with prolonged infusion (rare)",
      "Residual weakness — reversed with neostigmine + glycopyrrolate/atropine",
    ],
    boardsPearls: [
      "Cisatracurium = purified cis-cis atracurium isomer — Hofmann elimination, organ-independent clearance",
      "Less histamine release than racemic atracurium",
      "Nondepolarizing NMBA — reversed by anticholinesterases (neostigmine)",
      "vs pancuronium — cisatracurium no vagolytic tachycardia; Hofmann elimination vs renal excretion",
      "vs rocuronium — rocuronium hepatic metabolism; cisatracurium for organ failure",
      "vs succinylcholine — no hyperkalemia, no malignant hyperthermia trigger alone",
    ],
  },
  {
    id: "pancuronium",
    name: "Pancuronium",
    etymology:
      "pan- = all + cur- from curare + -uronium = quaternary ammonium neuromuscular blocker — aminosteroid nondepolarizing paralytic",
    mnemonic: "CRAYONS stuck in circuit breakers (end plate) outside store",
    aliases: ["pancuronium", "pancuronium bromide", "pavulon"],
    drugClass: "Neuromuscular blocking agent (nondepolarizing; aminosteroid)",
    mechanism:
      "Competitive antagonist at nicotinic acetylcholine receptors on motor end plate → flaccid paralysis. Also blocks muscarinic M2 receptors at sinoatrial node → vagolytic effect → tachycardia. Primarily renally excreted unchanged → prolonged duration in renal failure.",
    indications: [
      "Intraoperative muscle relaxation during general anesthesia",
      "Facilitation of mechanical ventilation when longer-duration block acceptable",
    ],
    adverseEffects: [
      "Tachycardia — vagolytic (antimuscarinic at heart)",
      "Hypertension from ↑ heart rate and catecholamine response",
      "Prolonged paralysis in renal failure (renally cleared)",
      "Prolonged block if inadequate reversal; reversed with neostigmine + antimuscarinic",
    ],
    boardsPearls: [
      "Pancuronium — nondepolarizing NMBA with VAGOLYTIC tachycardia (blocks cardiac M2)",
      "Aminosteroid structure — like vecuronium/rocuronium class",
      "Renal excretion — avoid or reduce in kidney failure",
      "vs atracurium/cisatracurium — pancuronium tachycardia; atracurium histamine release, Hofmann elimination",
      "vs succinylcholine — no fasciculations, no hyperkalemia",
      "vs rocuronium — rocuronium faster onset for RSI; pancuronium longer duration, more tachycardia",
    ],
  },
  {
    id: "propofol",
    name: "Propofol",
    etymology:
      "pro- = propyl substituent + -fol from phenol ring structure + -ol = alcohol/phenolic anesthetic suffix",
    aliases: [
      "propofol",
      "diprivan",
      "2,6-diisopropylphenol",
      "propofol infusion",
      "propofol sedation",
    ],
    drugClass: "IV general anesthetic / sedative-hypnotic",
    mechanism:
      "Potentiates GABA_A receptor chloride conductance at β subunit → rapid CNS depression; also may modulate sodium channels and reduce synaptic release — rapid onset (arm-brain circulation ~30 s) and short offset via redistribution and hepatic glucuronidation.",
    indications: [
      "Induction and maintenance of general anesthesia",
      "Procedural sedation (endoscopy, cardioversion)",
      "ICU sedation (short-term infusion — monitor for propofol infusion syndrome)",
      "Rapid sequence intubation induction agent (with hemodynamic reserve)",
    ],
    adverseEffects: [
      "Hypotension — ↓ SVR and ↓ preload (avoid or reduce dose in shock/sepsis)",
      "Respiratory depression and apnea",
      "Injection-site pain",
      "Propofol infusion syndrome — metabolic acidosis, rhabdomyolysis, cardiac failure (prolonged high-dose infusion, especially pediatrics)",
      "Antiemetic effect (advantage over other agents)",
      "Allergy to egg/soy lecithin components (formulation-related)",
    ],
    boardsPearls: [
      "Propofol = IV induction agent; rapid on/off; ↓ BP significantly",
      "RSI: propofol + succinylcholine/rocuronium — avoid large bolus in hypotensive trauma patient",
      "vs etomidate — propofol more hypotension; etomidate more hemodynamically stable",
      "vs ketamine — ketamine maintains BP; propofol causes hypotension",
      "Propofol infusion syndrome — rare with prolonged high-dose ICU infusion",
      "Clears quickly by redistribution — good for ambulatory anesthesia",
    ],
  },
  {
    id: "etomidate",
    name: "Etomidate",
    etymology:
      "ethyl + toluene + imidazole ring = etomidate (carboxylated imidazole IV anesthetic)",
    aliases: [
      "etomidate",
      "amidate",
      "etomidate injection",
      "etomidate induction",
    ],
    drugClass: "IV general anesthetic / sedative-hypnotic",
    mechanism:
      "Binds GABA_A receptor at β subunit distinct from benzodiazepine site → ↑ frequency of chloride channel opening → rapid unconsciousness; minimal effect on cardiovascular tone compared with propofol; inhibits 11β-hydroxylase → transient ↓ cortisol synthesis.",
    indications: [
      "Rapid sequence intubation induction in hemodynamically unstable patients (trauma, sepsis, shock)",
      "Emergency anesthesia induction when hypotension must be avoided",
      "Brief procedural sedation in selected settings",
    ],
    adverseEffects: [
      "Adrenal suppression — ↓ cortisol synthesis (single induction dose usually clinically insignificant; avoid repeated dosing or infusion in sepsis)",
      "Myoclonus on injection",
      "Pain on injection",
      "Nausea and vomiting postoperatively",
      "Respiratory depression",
    ],
    boardsPearls: [
      "Etomidate = RSI induction agent of choice when patient is hypotensive",
      "Hemodynamically stable — minimal ↓ MAP vs propofol",
      "↓ 11β-hydroxylase → ↓ cortisol; single RSI dose acceptable; avoid repeat dosing in septic shock (debated)",
      "vs propofol — etomidate preserves BP better; propofol causes more hypotension",
      "vs ketamine — both useful in shock; ketamine ↑ sympathetic tone, etomidate neutral",
      "Myoclonus can mimic seizure activity — not anticonvulsant",
    ],
  },
  {
    id: "enflurane",
    name: "Enflurane",
    etymology:
      "en- = ethyl group + fluorine substituent + -ane = hydrocarbon anesthetic suffix — halogenated ether volatile anesthetic",
    mnemonic: "(mnemonic not yet written)",
    aliases: [
      "enflurane",
      "ethrane",
      "enflurane inhalation",
      "volatile enflurane",
    ],
    drugClass: "Inhalational volatile anesthetic (historical)",
    mechanism:
      "Halogenated ether volatile anesthetic — enhances GABA_A receptor activity, inhibits neuronal excitability, ↓ CMRO₂; metabolized to inorganic fluoride → potential renal tubular toxicity with prolonged exposure; causes dose-dependent myocardial depression and vasodilation.",
    indications: [
      "Historical maintenance of general anesthesia (largely replaced by sevoflurane/desflurane)",
    ],
    adverseEffects: [
      "Nephrotoxicity — fluoride metabolite with prolonged anesthesia or repeated exposure",
      "Hypotension — myocardial depression and vasodilation",
      "Respiratory depression",
      "Malignant hyperthermia trigger (with succinylcholine in RYR1 susceptibility)",
      "Seizure activity at high concentrations (cortical irritability)",
    ],
    boardsPearls: [
      "Enflurane = historical volatile anesthetic; largely replaced by sevoflurane",
      "MAC ~1.7% — intermediate potency among volatiles",
      "Fluoride metabolite → renal toxicity concern with prolonged use",
      "Triggers malignant hyperthermia — RYR1 mutation; treat with dantrolene",
      "vs isoflurane/sevoflurane — modern agents preferred; less nephrotoxicity concern",
      "vs halothane — enflurane less hepatotoxic; both MH triggers",
      "High concentrations may provoke seizure-like EEG activity",
    ],
    distinguishFrom: [
      "Isoflurane — structural isomer; MAC ~1.15%; widely used before sevoflurane dominance",
      "Sevoflurane — modern agent; preferred mask induction; MAC ~2%",
      "Halothane — alkane volatile; halothane hepatitis risk",
      "Desflurane — very low blood/gas solubility; rapid emergence",
      "Nitrous oxide — weak anesthetic (MAC ~104%); not interchangeable with potent volatiles",
    ],
  },
  {
    id: "halothane",
    name: "Halothane",
    etymology:
      "halo- = halogen substituent + -thane = saturated hydrocarbon anesthetic suffix",
    mnemonic: "Person playing HALO in the front yard during a party",
    aliases: ["halothane", "fluothane"],
    drugClass: "Inhalational volatile anesthetic (historical)",
    mechanism:
      "Halogenated alkane volatile anesthetic — enhances GABA_A receptor activity, inhibits neuronal excitability, ↓ CMRO₂; causes dose-dependent myocardial depression, vasodilation, and sensitization of the myocardium to catecholamine-induced arrhythmias.",
    indications: [
      "Historical maintenance of general anesthesia (largely replaced by sevoflurane/desflurane)",
    ],
    adverseEffects: [
      "Halothane hepatitis — immune-mediated fulminant hepatic necrosis (rare but serious)",
      "Cardiac arrhythmias — sensitizes myocardium to epinephrine",
      "Hypotension — myocardial depression and vasodilation",
      "Malignant hyperthermia trigger (with succinylcholine in RYR1 susceptibility)",
      "Respiratory depression",
    ],
    boardsPearls: [
      "Halothane hepatitis — fever, jaundice, ↑ transaminases days after exposure; trifluoroacetyl-protein adducts trigger immune response",
      "Halothane sensitizes heart to catecholamines — avoid epinephrine with halothane (arrhythmia risk)",
      "High blood/gas partition coefficient → slower induction/emergence than sevoflurane",
      "Largely replaced by sevoflurane/desflurane due to hepatotoxicity and cardiac effects",
      "Triggers malignant hyperthermia — dantrolene treatment",
      "vs sevoflurane — sevoflurane less hepatotoxic, less pungent, preferred modern agent",
    ],
  },
  {
    id: "isoflurane",
    name: "Isoflurane",
    etymology:
      "iso- = structural isomer + fluorine substituent + -ane = hydrocarbon anesthetic suffix",
    mnemonic: "Person in front yard shouting I SEE the FLUORINE in the pool",
    aliases: ["isoflurane", "isoflurane inhalation", "volatile isoflurane"],
    drugClass: "Inhalational volatile anesthetic",
    mechanism:
      "Halogenated ether volatile anesthetic — enhances GABA_A receptor activity, inhibits neuronal excitability, ↓ CMRO₂ and cerebral metabolic demand; causes dose-dependent vasodilation → ↓ SVR and ↓ MAP.",
    indications: [
      "Maintenance of general anesthesia",
      "Induction in selected settings (pungent — less common for mask induction than sevoflurane)",
    ],
    adverseEffects: [
      "Hypotension — myocardial depression and vasodilation",
      "Respiratory depression",
      "Malignant hyperthermia trigger (with succinylcholine in susceptible patients)",
      "Coronary steal concern historically (less clinical issue than thought)",
    ],
    boardsPearls: [
      "Isoflurane = volatile anesthetic; ↓ CMRO₂; cerebral vasodilator",
      "MAC ~1.15% — measure of potency",
      "Triggers malignant hyperthermia — treat with dantrolene",
      "vs sevoflurane — sevoflurane less pungent, preferred for mask induction",
      "vs nitrous oxide — isoflurane is potent volatile liquid vaporized in carrier gas",
      "Peds: same MAC principles; faster induction/desaturation in infants",
    ],
  },
  {
    id: "senna",
    name: "Senna",
    etymology:
      "Arabic sena / Cassia senna plant name + Senokot = brand name for sennoside laxative",
    mnemonic: "Man spreading suntan lotion at the relaxing spa.",
    aliases: [
      "senna",
      "sennoside",
      "senokot",
      "senakot",
      "senna laxative",
      "stimulant laxative senna",
      "cassia senna",
      "ex-lax",
    ],
    drugClass: "Stimulant laxative (anthraquinone)",
    mechanism:
      "Sennosides (prodrugs) are activated by colonic bacteria → stimulate enteric nerves and inhibit water/electrolyte absorption in colon → ↑ peristalsis and stool water content; onset typically 6–12 hours.",
    indications: [
      "Acute constipation",
      "Bowel regimen with opioids (adjunct to stool softener/osmotic agent)",
      "Preparation for procedures when rapid colonic evacuation needed (with other agents)",
    ],
    adverseEffects: [
      "Abdominal cramping",
      "Diarrhea and hypokalemia with overuse",
      "Melanosis coli (brown pigmentation of colon mucosa) with chronic use — benign but signals long-term stimulant use",
      "Dependency/tolerance with chronic stimulant laxative overuse",
    ],
    boardsPearls: [
      "Senokot = senna — stimulant laxative; anthraquinone/sennoside class",
      "vs PEG/Miralax — osmotic, preferred for pediatric maintenance constipation",
      "vs psyllium/Metamucil — bulk-forming fiber, not colonic nerve stimulation",
      "vs bisacodyl — both stimulant; senna works mainly in colon after bacterial activation",
      "Onset ~6–12 h — often given at bedtime",
      "Chronic stimulant laxative use → melanosis coli on colonoscopy",
    ],
  },
  {
    id: "bisacodyl",
    name: "Bisacodyl",
    etymology:
      "bis- = two + acetyl + -oxyl + -yl diphenylmethane laxative stem — diphenylmethane stimulant laxative (Dulcolax)",
    aliases: [
      "bisacodyl",
      "dulcolax",
      "bisacodyl laxative",
      "stimulant laxative bisacodyl",
      "bisacodyl suppository",
      "bisacodyl tablet",
    ],
    drugClass: "Stimulant laxative (diphenylmethane derivative)",
    mechanism:
      "Direct stimulation of colonic myenteric plexus and inhibition of water/electrolyte absorption in colon → ↑ peristalsis and stool water content; oral enteric-coated tablets resist gastric acid and act in colon; rectal suppository acts locally with faster onset.",
    indications: [
      "Acute constipation",
      "Bowel preparation before colonoscopy or surgery (with other agents)",
      "Opioid-induced constipation regimen (adjunct to stool softener/osmotic laxative)",
    ],
    adverseEffects: [
      "Abdominal cramping and diarrhea",
      "Hypokalemia with chronic overuse",
      "Rectal irritation with suppository use",
      "Dependency with chronic stimulant laxative overuse",
    ],
    boardsPearls: [
      "Dulcolax = bisacodyl — stimulant laxative; direct colonic nerve stimulation",
      "vs senna — both stimulant; senna requires colonic bacterial activation of sennosides; bisacodyl acts directly",
      "vs PEG/Miralax — osmotic laxative preferred for pediatric maintenance constipation",
      "vs psyllium — bulk-forming fiber, gentler for long-term use",
      "Oral onset ~6–12 h; rectal suppository faster (~15–60 min)",
      "Enteric-coated — do not crush/chew (gastric irritation)",
      "Chronic stimulant laxative overuse → dependency; use fiber/PEG first when possible",
    ],
    pediatrics:
      "Stimulant laxatives used short-term in pediatric constipation when osmotic agents (PEG) and fiber insufficient; bisacodyl rectal suppository occasionally used for disimpaction under guidance — PEG remains first-line maintenance.",
  },
  {
    id: "sevoflurane",
    name: "Sevoflurane",
    etymology:
      "sev- = seven (fluorine atoms) + fluorine substituent + -ane = hydrocarbon anesthetic suffix",
    aliases: ["sevoflurane", "sevo", "ultane"],
    drugClass: "Inhalational volatile anesthetic",
    mechanism:
      "Fluorinated ether volatile anesthetic — enhances GABA_A receptor activity, inhibits neuronal excitability, ↓ CMRO₂; low blood/gas solubility → rapid induction and emergence; causes dose-dependent vasodilation → ↓ SVR and ↓ MAP.",
    indications: [
      "Induction and maintenance of general anesthesia",
      "Mask induction (especially pediatrics) — low airway irritancy and nonpungent odor",
    ],
    adverseEffects: [
      "Hypotension — myocardial depression and vasodilation",
      "Respiratory depression",
      "Malignant hyperthermia trigger (with succinylcholine in susceptible patients)",
      "Compound A formation with soda lime (low-flow anesthesia) — renal concern at extreme exposure",
    ],
    boardsPearls: [
      "Sevoflurane = modern volatile anesthetic; preferred for mask induction (nonpungent)",
      "MAC ~2% — less potent than isoflurane but faster onset/offset (low blood/gas solubility)",
      "vs halothane — sevoflurane lacks halothane hepatitis risk",
      "vs isoflurane — sevoflurane less pungent, better tolerated for inhalational induction",
      "Triggers malignant hyperthermia — dantrolene",
      "Ketamine alternative when bronchodilation desired; sevoflurane also relatively bronchodilating",
      "Peds: smooth mask induction; infants desaturate quickly — preoxygenate",
    ],
  },
  {
    id: "retinoic-acid",
    name: "Retinoic Acid (All-Trans Retinoic Acid)",
    etymology:
      "Latin retina = net (retinal tissue) + -ic = pertaining to + acid = sour compound",
    aliases: [
      "retinoic acid",
      "all-trans retinoic acid",
      "atra",
      "tretinoin",
      "trans-retinoic acid",
    ],
    drugClass: "Vitamin A derivative / differentiating agent",
    mechanism:
      "Binds nuclear retinoic acid receptors (RAR) and RXR → transcriptional activation of differentiation programs → drives maturation of malignant promyelocytes in APL; in development, retinoic acid gradients pattern HOX gene expression along the anterior-posterior axis.",
    indications: [
      "Acute promyelocytic leukemia (APL) — with arsenic trioxide",
      "Topical acne (tretinoin)",
      "Note: isotretinoin (13-cis-retinoic acid) is a related oral agent for severe acne",
    ],
    adverseEffects: [
      "Differentiation syndrome (ATRA syndrome) — fever, pulmonary infiltrates, edema, hypotension",
      "Teratogenic — craniofacial, cardiac, thymic, and CNS defects (isotretinoin pregnancy category X)",
      "Mucocutaneous dryness, cheilitis",
      "Hypertriglyceridemia, pseudotumor cerebri",
      "Headache",
    ],
    boardsPearls: [
      "APL t(15;17) PML-RARA — abnormal RAR blocks differentiation; ATRA reverses block",
      "Start ATRA immediately on suspicion of APL — do not wait for genetics",
      "Differentiation syndrome — treat with dexamethasone; can be life-threatening",
      "Vitamin A excess (isotretinoin) teratogen — neural crest and pharyngeal arch defects",
      "Retinoic acid from vitamin A (retinol) via oxidation in target tissues",
    ],
    distinguishFrom: [
      "Isotretinoin — 13-cis-retinoic acid oral agent for severe acne; see dedicated entry",
      "Vitamin A (retinol) — dietary/supplement form; hypervitaminosis A teratogenic",
      "Bexarotene — rexinoid (RXR agonist), not RAR retinoic acid",
    ],
  },
  {
    id: "isotretinoin",
    name: "Isotretinoin",
    etymology:
      "iso = isomer + tretinoin (all-trans retinoic acid) — 13-cis-retinoic acid, the cis-isomer oral retinoid for severe acne",
    aliases: [
      "isotretinoin",
      "13-cis-retinoic acid",
      "13 cis retinoic acid",
      "cis-retinoic acid",
      "accutane",
      "roaccutane",
      "claravis",
      "amnesteem",
      "oral retinoid isotretinoin",
      "systemic retinoid for acne",
    ],
    drugClass: "Oral retinoid (vitamin A derivative)",
    mechanism:
      "13-cis-retinoic acid binds nuclear retinoic acid receptors (RAR/RXR) → transcriptional changes reducing sebocyte proliferation and sebum production, normalizing follicular keratinization, and reducing Cutibacterium acnes colonization — most effective systemic therapy for severe nodulocystic acne.",
    indications: [
      "Severe recalcitrant nodular acne unresponsive to conventional therapy",
      "Prevention of acne scarring in severe disease",
    ],
    adverseEffects: [
      "Teratogenic — craniofacial, cardiac, thymic, and CNS defects (absolute pregnancy contraindication)",
      "Mucocutaneous dryness — cheilitis, xerosis, epistaxis",
      "Hypertriglyceridemia and hepatotoxicity — monitor lipids and LFTs",
      "Pseudotumor cerebri (benign intracranial hypertension) — headache, papilledema",
      "Myalgias, arthralgias; mood changes/depression debated — monitor psychiatric symptoms",
      "Photosensitivity",
      "iPLEDGE program — mandatory pregnancy prevention registry in US",
    ],
    boardsPearls: [
      "Isotretinoin = 13-cis-retinoic acid — severe acne; category X teratogen",
      "Two negative pregnancy tests + contraception before, during, and after therapy",
      "vs tretinoin (all-trans-RA) — topical acne and APL treatment; isotretinoin is oral 13-cis isomer",
      "vs ATRA in APL — all-trans-retinoic acid differentiates promyelocytes; isotretinoin for acne",
      "Monitor triglycerides and LFTs — dose-related toxicity",
      "Pseudotumor cerebri risk — avoid tetracyclines concurrently (both raise ICP)",
      "Vitamin A teratogenicity shared mechanism — neural crest and pharyngeal arch defects",
    ],
    distinguishFrom: [
      "Tretinoin (all-trans retinoic acid) — topical acne; APL differentiation therapy",
      "Retinoic acid (ATRA) — leukemia treatment; related but distinct primary indication",
      "Vitamin A (retinol) — dietary; hypervitaminosis A causes similar teratogenicity",
      "Adapalene — topical retinoid; less systemic absorption",
      "Doxycycline — antibiotic for acne; not retinoid; avoid with isotretinoin (↑ ICP)",
      "Spironolactone — antiandrogen acne therapy in women; different mechanism",
    ],
    pediatrics:
      "Used in adolescents with severe scarring nodular acne when standard therapy fails — same teratogen rules apply near menarche. iPLEDGE pregnancy prevention mandatory. Avoid in prepubertal children unless specialist indication.",
  },
  {
    id: "psychedelic",
    name: "Psychedelic",
    etymology:
      "Greek psyche = mind/soul + deloun = to reveal/manifest (agents that alter perception, mood, and cognition)",
    aliases: [
      "psychedelic",
      "psychadelic",
      "psychedelic drug",
      "hallucinogen",
      "hallucinogenic drug",
      "serotonergic hallucinogen",
      "classic psychedelic",
    ],
    drugClass: "Psychoactive drug class",
    mechanism:
      "Classic serotonergic psychedelics (LSD, psilocybin, mescaline) are primarily 5-HT2A receptor agonists → ↑ cortical glutamate release and altered sensory integration → hallucinations, synesthesia, and distorted time perception; dissociatives (ketamine, PCP) act via NMDA antagonism — related intoxication syndromes but distinct mechanism.",
    indications: [
      "Boards focus: intoxication recognition and mechanism (not routine therapeutics on Step 1)",
      "Research/psychiatric investigational use (psilocybin, LSD) — outside classic Step 1 prescribing",
    ],
    adverseEffects: [
      "Hallucinations, perceptual distortion, anxiety or panic ('bad trip')",
      "Tachycardia, hypertension, mydriasis, hyperthermia",
      "Flashbacks (hallucinogen persisting perception disorder — rare)",
      "Serotonin syndrome risk when combined with serotonergic drugs (selected agents/contexts)",
      "Risky behavior and trauma during intoxication",
    ],
    boardsPearls: [
      "Classic psychedelics — 5-HT2A agonists: LSD, psilocybin (magic mushrooms), mescaline (peyote)",
      "LSD — lysergic acid diethylamide; potent 5-HT2A agonist; mydriasis and visual hallucinations",
      "Psilocybin — prodrug to psilocin; 5-HT2A agonist; similar serotonergic hallucinogen profile",
      "vs ketamine/PCP — dissociative anesthetics (NMDA antagonists), not classic 5-HT2A psychedelics",
      "vs amphetamines/cocaine — sympathomimetic stimulants; psychedelics primarily alter perception via 5-HT2A",
      "vs antipsychotics — D2/5-HT2A antagonists treat psychosis; psychedelics agonize 5-HT2A to cause perceptual distortion",
      "Mydriasis common — sympathomimetic and serotonergic effects",
      "No specific antidote — supportive care; benzodiazepines for severe agitation",
    ],
    distinguishFrom: [
      "Ketamine — NMDA receptor antagonist; dissociative anesthetic, not classic 5-HT2A psychedelic",
      "Phencyclidine (PCP) — NMDA antagonist with violent/agitated toxidrome",
      "MDMA — empathogen/stimulant with ↑ serotonin release; distinct from classic hallucinogens",
      "Cocaine/amphetamines — catecholamine reuptake blockade/release; stimulant toxidrome",
      "Antipsychotics — treat psychosis by blocking dopamine/serotonin receptors",
      "Delirium — medical cause of altered sensorium; psychedelic intoxication is drug-specific acute syndrome",
    ],
  },
  {
    id: "lsd",
    name: "Lysergic Acid Diethylamide (LSD)",
    etymology:
      "lysergic (from ergot alkaloid lysergic acid) + diethylamide (diethyl + amide) — semisynthetic ergot-derived compound; potent serotonergic psychedelic",
    aliases: [
      "lsd",
      "lysergic acid diethylamide",
      "acid",
      "lsd-25",
      "lsd 25",
      "lysergide",
      "d-lysergic acid diethylamide",
    ],
    drugClass: "Classic serotonergic psychedelic / hallucinogen",
    mechanism:
      "Potent 5-HT2A receptor agonist (also 5-HT1A and dopamine receptor effects at high doses) → ↑ cortical glutamate release and altered thalamocortical sensory gating → vivid visual hallucinations, synesthesia, and distorted time perception; partial sympathomimetic effects cause mydriasis and tachycardia.",
    indications: [
      "Boards focus: acute intoxication recognition — no routine clinical indication on Step 1",
      "Historical psychiatric research; illicit recreational use",
    ],
    adverseEffects: [
      "Visual and auditory hallucinations, synesthesia, altered sense of time",
      "Anxiety, panic, paranoia ('bad trip')",
      "Mydriasis, tachycardia, hypertension, hyperthermia, diaphoresis",
      "Flashbacks — hallucinogen persisting perception disorder (HPPD; rare)",
      "Risky behavior, trauma, and accidental injury during intoxication",
      "Serotonin syndrome risk when combined with serotonergic drugs (theoretical/clinical reports)",
    ],
    boardsPearls: [
      "LSD = lysergic acid diethylamide — ergot derivative; potent 5-HT2A agonist",
      "Classic psychedelic toxidrome — perceptual distortion, mydriasis, sympathomimetic vitals",
      "vs PCP/ketamine — NMDA antagonist dissociatives; nystagmus and violent agitation favor PCP",
      "vs amphetamines/cocaine — stimulant euphoria predominant; LSD alters perception via 5-HT2A",
      "No specific antidote — supportive care; benzodiazepines for severe agitation",
      "Flashbacks = HPPD — rare persisting perceptual changes after use",
      "Derived from ergot alkaloids — same family as ergotamine (migraine) and ergot toxicity",
    ],
    distinguishFrom: [
      "Phencyclidine (PCP) — NMDA antagonist; dissociation, vertical nystagmus, violent behavior",
      "Psilocybin/mescaline — other 5-HT2A psychedelics; similar mechanism class",
      "Ketamine — NMDA antagonist dissociative anesthetic",
      "MDMA — empathogen; ↑ serotonin release, not primarily 5-HT2A agonist hallucinogen",
      "Antipsychotics — D2/5-HT2A antagonists treat psychosis; LSD causes psychotomimetic effects via agonism",
      "Delirium tremens — alcohol withdrawal; tremor and autonomic instability without classic psychedelic visuals",
    ],
  },
  {
    id: "phencyclidine",
    name: "Phencyclidine (PCP)",
    etymology:
      "phenyl + cyclohexyl + piperidine — arylcyclohexylamine originally developed as dissociative anesthetic; illicit street drug 'angel dust'",
    aliases: [
      "phencyclidine",
      "pcp",
      "angel dust",
      "sernyl",
      "peace pill",
      "hog",
      "supergrass",
      "aryl cyclohexylamine pcp",
    ],
    drugClass:
      "Dissociative anesthetic / illicit hallucinogen (NMDA receptor antagonist)",
    mechanism:
      "Noncompetitive NMDA glutamate receptor antagonist → dissociative anesthesia, analgesia, and psychotomimetic effects; also inhibits catecholamine reuptake and may have direct sympathomimetic activity → hypertension, tachycardia, mydriasis, and agitation at recreational doses.",
    indications: [
      "Boards focus: acute intoxication and toxidrome recognition — no routine clinical use on Step 1 (formerly veterinary anesthetic)",
    ],
    adverseEffects: [
      "Dissociation, confusion, hallucinations, paranoid psychosis",
      "Violent or bizarre behavior — marked analgesia (may break restraints, feel invulnerable)",
      "Vertical or rotary nystagmus (classic exam finding)",
      "Hypertension, tachycardia, mydriasis, hyperthermia, diaphoresis",
      "Ataxia, dysarthria, muscle rigidity",
      "Seizures, coma, and rhabdomyolysis in severe overdose",
      "Trauma often unnoticed due to analgesia",
    ],
    boardsPearls: [
      "PCP = phencyclidine — NMDA receptor antagonist (dissociative, like ketamine)",
      "Classic findings: nystagmus (vertical/rotary), agitation, hypertension, mydriasis, analgesia",
      "vs LSD — 5-HT2A psychedelic; visual hallucinations without prominent nystagmus/violence",
      "vs ketamine — same NMDA mechanism; ketamine is clinical anesthetic, PCP is illicit toxidrome focus",
      "vs cocaine/amphetamines — sympathomimetic but PCP adds dissociation and nystagmus",
      "Supportive care — benzodiazepines for agitation; avoid physical restraint alone (analgesia)",
      "May present with bizarre strength or imperviousness to pain",
    ],
    distinguishFrom: [
      "LSD (lysergic acid diethylamide) — 5-HT2A agonist psychedelic; perceptual distortion without classic nystagmus",
      "Ketamine — NMDA antagonist dissociative anesthetic; similar mechanism, different clinical context",
      "Cocaine/amphetamines — catecholamine-mediated stimulant toxidrome without dissociation/nystagmus",
      "Alcohol intoxication — slurred speech, ataxia; not dissociative psychosis with nystagmus",
      "Anticholinergic toxidrome — dry skin, urinary retention, hyperthermia; no NMDA dissociation",
      "Psychotic disorder — primary psychiatric illness; PCP intoxication is acute drug-specific syndrome",
    ],
  },
  {
    id: "mdma",
    name: "MDMA (3,4-Methylenedioxymethamphetamine)",
    etymology:
      "3,4-methylenedioxy- (methylenedioxy ring substituent) + methamphetamine (α-methylphenethylamine stimulant backbone) — empathogen-entactogen structurally related to amphetamines",
    mnemonic: "(mnemonic not yet written)",
    aliases: [
      "mdma",
      "3,4-methylenedioxymethamphetamine",
      "methylenedioxymethamphetamine",
      "ecstasy",
      "molly",
      "mandy",
      "x",
      "e",
      "empathogen",
      "entactogen",
    ],
    drugClass:
      "Empathogen-entactogen / illicit serotonergic stimulant (substituted amphetamine)",
    mechanism:
      "Promotes reverse transport and release of serotonin (primary), dopamine, and norepinephrine via SERT, DAT, and NET → marked ↑ synaptic 5-HT → euphoria, emotional openness, and empathogenic effects; also sympathomimetic stimulation from catecholamine release → tachycardia, hypertension, hyperthermia.",
    indications: [
      "Boards focus: acute intoxication, serotonin syndrome risk, and hyperthermia/hyponatremia — no routine clinical indication on Step 1",
      "Investigational PTSD therapy (controlled settings) — outside classic Step 1 prescribing",
    ],
    adverseEffects: [
      "Serotonin syndrome — especially with SSRIs, SNRIs, MAOIs, or other serotonergics",
      "Hyperthermia and rhabdomyolysis (dance/rave setting, impaired thermoregulation)",
      "Hyponatremia from excessive free-water intake (SIADH-like syndrome at parties)",
      "Tachycardia, hypertension, mydriasis, diaphoresis",
      "Anxiety, agitation, jaw clenching (bruxism), trismus",
      "Depression and fatigue in days after use ('Tuesday blues')",
      "Cardiotoxicity with chronic heavy use",
      "Neurotoxicity to serotonergic neurons with repeated high-dose exposure (animal models)",
    ],
    boardsPearls: [
      "MDMA = 3,4-methylenedioxymethamphetamine — ecstasy/molly; empathogen with ↑ serotonin release",
      "Serotonin syndrome vignette: MDMA + SSRI/MAOI → hyperthermia, clonus, agitation, autonomic instability",
      "vs amphetamines/cocaine — MDMA is more serotonergic (empathogenic); classic stimulants are more catecholaminergic",
      "vs LSD — 5-HT2A psychedelic hallucinogen; MDMA is entactogen with stimulant features, not classic visual psychedelic",
      "Hyperthermia + rhabdomyolysis at rave — aggressive cooling and fluids; watch for hyponatremia if excessive water intake",
      "Hyponatremia from MDMA-associated polydipsia — do not reflexively give hypotonic fluids if Na⁺ already low",
      "No specific antidote — supportive care; benzodiazepines for agitation; cyproheptadine considered in serotonin syndrome",
      "Peds: adolescent rave/party intoxication; same serotonin syndrome and hyponatremia risks as adults",
    ],
    distinguishFrom: [
      "Amphetamines/methamphetamine — predominantly catecholamine release; less prominent empathogenic 5-HT surge",
      "Cocaine — reuptake blockade at DAT/NET/SERT; shorter duration than MDMA intoxication",
      "LSD/psilocybin — 5-HT2A agonist psychedelics; perceptual distortion predominant",
      "Serotonin syndrome from SSRI alone — requires excess serotonergic load; MDMA is common precipitant in polydrug vignettes",
      "Heat stroke — exertional hyperthermia without serotonergic toxidrome or polydipsia",
      "Anticholinergic toxidrome — dry skin, urinary retention; MDMA causes diaphoresis and sympathomimetic wet skin",
    ],
  },
  {
    id: "cocaine",
    name: "Cocaine",
    etymology: "Quechua kuka = coca plant + -ine = alkaloid suffix",
    mnemonic:
      "cocoa beverage in scout's hand while he's ignoring the NET and DAT nets in the river",
    aliases: [
      "cocaine",
      "cocaine hydrochloride",
      "crack cocaine",
      "benzoylmethylecgonine",
    ],
    drugClass: "Local anesthetic / illicit CNS stimulant",
    mechanism:
      "Blocks dopamine transporter (DAT), norepinephrine transporter (NET), and serotonin transporter (SERT) → ↑ synaptic DA, NE, and 5-HT → euphoria and sympathomimetic effects; also blocks fast voltage-gated Na⁺ channels → local anesthetic action.",
    indications: [
      "Topical mucosal anesthesia (limited clinical use)",
      "Boards focus: acute intoxication and cardiovascular toxicity",
    ],
    adverseEffects: [
      "Hypertension, tachycardia, coronary vasospasm → MI",
      "Cerebral vasospasm → stroke",
      "Aortic dissection (especially with hypertension)",
      "Seizures, agitation, psychosis",
      "Nasal septum perforation (chronic intranasal use)",
      "Fetal complications (placental abruption, preterm labor)",
      "Sudden cardiac death",
    ],
    boardsPearls: [
      "Cocaine = DAT/NET/SERT blocker → ↑ synaptic catecholamines (reuptake inhibition)",
      "vs amphetamines — cocaine blocks reuptake; amphetamines reverse transport and release",
      "Young patient with chest pain + cocaine use → coronary vasospasm, not just atherosclerosis",
      "β-blockers alone are relatively contraindicated (unopposed α stimulation) — use benzodiazepines, nitrates, phentolamine",
      "Also a class I–like local anesthetic (Na⁺ channel blockade)",
      "Peds: neonatal abstinence and placental abruption with maternal use; adolescent overdose presents with sympathomimetic toxidrome",
    ],
  },
  {
    id: "alcohol",
    name: "Alcohol",
    etymology:
      "Arabic al-kuhl = distilled essence + Latin -ol = alcohol suffix — ethanol (ethyl alcohol), the psychoactive CNS depressant in alcoholic beverages",
    aliases: [
      "alcohol",
      "ethanol",
      "ethyl alcohol",
      "drinking alcohol",
      "beverage alcohol",
      "grain alcohol",
      "etoh",
      "alcohol intoxication substance",
    ],
    drugClass: "CNS depressant (sedative-hypnotic / recreational substance)",
    mechanism:
      "Ethanol enhances GABA-A receptor activity (sedation), antagonizes NMDA glutamate receptors, and affects dopamine and opioid pathways at rewarding doses → CNS depression, impaired judgment, and dose-dependent respiratory depression at toxic levels; metabolized by alcohol dehydrogenase (ADH) to acetaldehyde then aldehyde dehydrogenase (ALDH) to acetate.",
    indications: [
      "Antiseptic and solvent (clinical/industrial)",
      "Boards focus: acute intoxication, chronic toxicity, withdrawal, and teratogenicity — not therapeutic indication as drug",
    ],
    adverseEffects: [
      "Acute: ataxia, slurred speech, respiratory depression, aspiration, coma",
      "Chronic: cirrhosis, pancreatitis, cardiomyopathy, peripheral neuropathy, Wernicke-Korsakoff (thiamine deficiency)",
      "Withdrawal — tremor, seizures, delirium tremens (life-threatening)",
      "Fetal alcohol syndrome — growth restriction, craniofacial anomalies, neurodevelopmental impairment",
      "↑ risk of trauma, suicide, and malignancy (HCC, esophageal cancer)",
      "Disulfiram reaction if ALDH inhibited while drinking",
    ],
    boardsPearls: [
      "Ethanol metabolism: ADH → acetaldehyde → ALDH → acetate; zero-order kinetics at high doses",
      "Disulfiram inhibits ALDH → acetaldehyde accumulation → flushing, nausea (aversion therapy)",
      "Wernicke encephalopathy — thiamine before glucose in alcoholic patients",
      "Fomepizole/ethanol treat methanol/ethylene glycol poisoning — competitive ADH inhibition",
      "vs alcohol use disorder — AUD is diagnostic syndrome; alcohol is the substance",
      "Withdrawal seizures and DTs — treat with benzodiazepines",
      "AST:ALT >2 suggests alcoholic liver disease",
      "Fetal alcohol syndrome — no safe threshold established; teratogen",
    ],
    distinguishFrom: [
      "Alcohol use disorder — clinical diagnosis of problematic use; not the molecule itself",
      "Alcoholism — overlapping term for chronic problematic drinking",
      "Methanol/ethylene glycol — toxic alcohols causing metabolic acidosis and blindness/renal failure",
      "Isopropyl alcohol — rubbing alcohol; different toxicity (ketosis without acidosis)",
      "Benzodiazepines — GABAergic sedatives; used to treat alcohol withdrawal",
      "Disulfiram — ALDH inhibitor aversion drug, not ethanol",
    ],
    pediatrics:
      "Fetal alcohol syndrome from prenatal exposure — growth, facial, and CNS defects. Adolescent binge drinking risks aspiration and trauma. Neonates cannot metabolize ethanol efficiently — accidental ingestion is medical emergency.",
  },
  {
    id: "marijuana",
    name: "Marijuana",
    etymology:
      "Mexican Spanish marihuana/marijuana — dried leaves and flowers of Cannabis sativa containing psychoactive Δ⁹-tetrahydrocannabinol (THC) acting on cannabinoid receptors",
    aliases: [
      "marijuana",
      "cannabis",
      "cannabises",
      "cannabis sativa",
      "pot",
      "weed",
      "thc",
      "delta-9-tetrahydrocannabinol",
      "delta 9 tetrahydrocannabinol",
      "tetrahydrocannabinol",
      "cannabinoid",
      "marijuana use",
      "cannabis use",
      "cannabis intoxication",
      "marijuana intoxication",
      "smoked cannabis",
      "medical marijuana",
      "recreational marijuana",
    ],
    drugClass:
      "Cannabinoid receptor agonist (psychoactive recreational substance)",
    mechanism:
      "THC activates CB₁ receptors (CNS — hippocampus, cerebellum, basal ganglia) and CB₂ (immune/peripheral) → altered memory, coordination, mood, and appetite; partial agonist at CB₁ with euphoria, sedation, and time distortion; chronic use → downregulation of CB₁ and tolerance; anandamide is endogenous ligand.",
    indications: [
      "Boards focus: intoxication, use disorder, adverse effects, and selected medical contexts (antiemetic in chemotherapy, appetite stimulation) — not a first-line therapeutic drug on Step 1",
      "FDA-approved cannabinoid medications (dronabinol, nabilone, cannabidiol) for specific indications",
    ],
    adverseEffects: [
      "Acute intoxication — euphoria, conjunctival injection, dry mouth, ↑ appetite, impaired short-term memory, motor incoordination",
      "Anxiety, paranoia, psychosis (dose-dependent; ↑ risk in adolescents and with high-potency products)",
      "Cannabinoid hyperemesis syndrome — cyclic vomiting with compulsive hot bathing; chronic heavy use",
      "Cannabis use disorder — craving, tolerance, impaired control (DSM-5)",
      "Impaired driving and cognitive performance",
      "Chronic bronchitis from smoke inhalation (respiratory irritant)",
      "Cannabis hyperemesis and psychiatric effects in adolescents",
    ],
    boardsPearls: [
      "THC → CB₁ agonist → euphoria, ↑ appetite, impaired memory, conjunctival injection",
      "Cannabinoid hyperemesis syndrome — chronic use + intractable vomiting + relief with hot showers",
      "Adolescent use ↑ risk psychosis and cannabis use disorder",
      "vs synthetic cannabinoids (K2/Spice) — more unpredictable, severe agitation, seizures",
      "vs alcohol — ethanol is GABAergic depressant; marijuana is cannabinoid agonist",
      "vs opioid — miosis and respiratory depression with opioids; marijuana does not cause respiratory arrest alone",
      "Cannabis use disorder — subset of substance use disorder DSM-5 criteria",
      "Dronabinol — synthetic THC; chemotherapy nausea and AIDS wasting",
    ],
    distinguishFrom: [
      "Cannabis use disorder — diagnostic syndrome of problematic use; marijuana is the substance",
      "Synthetic cannabinoids — designer drugs with more severe toxicity",
      "Cannabidiol (CBD) — non-intoxicating cannabinoid; different CNS profile",
      "Alcohol intoxication — ataxia and sedation via GABA/NMDA, not CB₁",
      "Opioid intoxication — miosis, respiratory depression",
      "Cyclic vomiting syndrome — may overlap; cannabinoid hyperemesis linked to cannabis use",
    ],
    pediatrics:
      "Adolescent marijuana use impairs learning and increases psychosis risk during brain development. Neonates exposed in utero may have lower birth weight and neurobehavioral effects. Accidental edible ingestion in toddlers causes sedation — support care and monitoring.",
  },
  {
    id: "amphetamines",
    name: "Amphetamine",
    etymology: "Alpha-methyl + phen- + eth- + -amine = α-methylphenethylamine",
    aliases: [
      "amphetamine",
      "amphetamine salts",
      "dextroamphetamine",
      "dexamphetamine",
      "methamphetamine",
      "lisdexamfetamine",
      "adderall",
      "vyvanse",
    ],
    drugClass: "CNS stimulants",
    mechanism:
      "Enter presynaptic terminal via DAT/NET → promote reverse transport and release of dopamine and norepinephrine into synapse; also inhibit monoamine reuptake and VMAT at higher doses → ↑ synaptic DA and NE.",
    indications: [
      "ADHD (dextroamphetamine, lisdexamfetamine)",
      "Narcolepsy",
      "Note: methamphetamine has limited FDA indication (obesity, ADHD) but high abuse potential",
    ],
    adverseEffects: [
      "Insomnia, anorexia, weight loss",
      "Tachycardia, hypertension",
      "Psychosis, paranoia (especially at high doses or chronic use)",
      "Cardiovascular events",
      "Physical dependence and withdrawal (fatigue, depression, hypersomnia)",
      "Growth suppression in children with chronic use",
    ],
    boardsPearls: [
      "Amphetamines = release + reuptake block via DAT/NET (reverse transport)",
      "vs cocaine — cocaine primarily blocks reuptake; amphetamines actively release catecholamines",
      "vs methylphenidate — methylphenidate mainly blocks reuptake without prominent reverse transport",
      "Therapeutic in ADHD at prescribed doses — same transporters as illicit stimulants",
      "Toxidrome: agitation, mydriasis, hypertension, diaphoresis, hyperreflexia",
      "Peds: first-line ADHD stimulant class with methylphenidate; monitor growth, appetite, and cardiovascular status",
    ],
  },
  {
    id: "reserpine",
    name: "Reserpine",
    etymology:
      "Latin rauwolfia serpentina (snake-root plant source) + -ine = alkaloid suffix",
    mnemonic: "serpent on the dock blocking the VMAT",
    aliases: [
      "reserpine",
      "rauwolfia alkaloid",
      "rauwolfia serpentina alkaloid",
    ],
    drugClass:
      "Rauwolfia alkaloid / vesicular monoamine transporter (VMAT) inhibitor",
    mechanism:
      "Irreversibly inhibits vesicular monoamine transporter 2 (VMAT2) → prevents packaging of dopamine, norepinephrine, and serotonin into synaptic vesicles → depletion of releasable monoamine stores → ↓ synaptic catecholamine signaling.",
    indications: [
      "Historically used for hypertension (now largely obsolete)",
      "Research tool for modeling catecholamine depletion on boards",
    ],
    adverseEffects: [
      "Depression (can be severe)",
      "Parkinsonism and extrapyramidal symptoms",
      "Hypotension, bradycardia",
      "Nasal congestion (sympathetic depletion)",
      "Diarrhea (↑ GI motility from parasympathetic unopposed activity)",
    ],
    boardsPearls: [
      "Reserpine = VMAT inhibitor → ↓ vesicular monoamine stores → ↓ releasable DA/NE/5-HT",
      "vs cocaine/amphetamines — those ↑ synaptic DA; reserpine depletes presynaptic stores",
      "vs tetrabenazine/deutetrabenazine — also VMAT2 inhibitors used for chorea in Huntington disease",
      "Explains why reserpine causes depression and parkinsonism (catecholamine depletion)",
      "Effect persists until new VMAT protein is synthesized (slow recovery)",
      "Peds: not used in children; mechanism illustrates why VMAT matters for releasable neurotransmitter pool",
    ],
  },
  {
    id: "atomoxetine",
    name: "Atomoxetine",
    etymology:
      "Atom- (proprietary prefix) + oxetine (oxo- + -etine, shared with fluoxetine-like naming) — selective norepinephrine reuptake inhibitor for ADHD",
    mnemonic:
      "guy under the dock watching ATOMs on the distracting TV (ADHD), beside an empty NET",
    aliases: [
      "atomoxetine",
      "atomoxetine hcl",
      "atomoxetine hydrochloride",
      "strattera",
    ],
    drugClass:
      "Selective norepinephrine reuptake inhibitor (NRI); nonstimulant ADHD medication",
    mechanism:
      "Selectively inhibits presynaptic norepinephrine transporter (NET) → ↑ synaptic norepinephrine (and dopamine in prefrontal cortex where DAT expression is low) → improves attention, impulse control, and executive function without prominent dopamine release in nucleus accumbens.",
    indications: [
      "ADHD — nonstimulant first-line alternative when stimulants contraindicated, ineffective, or abuse concern",
      "Comorbid tic disorder or anxiety where stimulant worsening is concern (selected use)",
    ],
    adverseEffects: [
      "GI upset, decreased appetite",
      "Insomnia, fatigue",
      "Dry mouth",
      "Mild increase in heart rate and blood pressure",
      "Rare hepatotoxicity — monitor LFTs if symptoms",
      "Suicidal ideation warning (FDA boxed warning in pediatrics/adolescents — monitor closely)",
      "Sexual dysfunction",
    ],
    boardsPearls: [
      "Atomoxetine = selective NET inhibitor — nonstimulant ADHD treatment",
      "Not a controlled substance (unlike methylphenidate/amphetamines)",
      "Onset slower than stimulants — may take weeks for full effect",
      "↑ norepinephrine in PFC improves ADHD without same abuse liability as stimulants",
      "vs methylphenidate — stimulant blocks DAT/NET with faster onset; atomoxetine NET-selective nonstimulant",
      "vs bupropion — both affect NE; atomoxetine is NET-selective ADHD indication",
      "Monitor for suicidal ideation in children and adolescents",
    ],
  },
  {
    id: "methylphenidate",
    name: "Methylphenidate",
    etymology:
      "Methyl- + phen- + -yl + acetate ester = methyl ester of phenyl(piperidin-2-yl)acetic acid",
    aliases: [
      "methylphenidate",
      "methylphenidate hcl",
      "methylphenidate hydrochloride",
      "ritalin",
      "concerta",
      "focalin",
      "dexmethylphenidate",
    ],
    drugClass: "CNS stimulant",
    mechanism:
      "Blocks dopamine transporter (DAT) and norepinephrine transporter (NET) → ↓ reuptake → ↑ synaptic dopamine and norepinephrine in prefrontal cortex and striatum; does not cause prominent reverse transport (unlike amphetamines).",
    indications: ["ADHD (first-line stimulant)", "Narcolepsy"],
    adverseEffects: [
      "Insomnia, decreased appetite",
      "Tachycardia, hypertension",
      "Anxiety, irritability",
      "Growth delay with chronic use (monitor height/weight)",
      "Rebound symptoms as dose wears off",
      "Rare priapism",
    ],
    boardsPearls: [
      "Methylphenidate = DAT/NET reuptake inhibitor — mechanism similar to cocaine but slower onset and therapeutic at prescribed doses",
      "vs amphetamines — methylphenidate blocks reuptake; amphetamines also reverse transport and release",
      "First-line ADHD stimulant alongside amphetamine salts",
      "Schedule II controlled substance — abuse potential",
      "Focalin = dexmethylphenidate (active d-threo enantiomer)",
      "Peds: ADHD diagnosis requires symptoms before age 12 and impairment in ≥2 settings; monitor growth and cardiovascular status",
    ],
  },
  {
    id: "modafinil",
    name: "Modafinil",
    etymology:
      "mod- = modified + -afinil from adrafinil (French éveil = awakening) + -il drug suffix — wakefulness-promoting agent; active metabolite of adrafinil",
    aliases: ["modafinil", "provigil", "armodafinil", "nuvigil"],
    drugClass: "Wakefulness-promoting agent (atypical CNS stimulant)",
    mechanism:
      "Exact mechanism incompletely defined; weak inhibition of dopamine transporter (DAT) → modest ↑ synaptic dopamine; also modulates orexin/hypocretin signaling, histamine (H3), and GABA/glutamate balance in wake-promoting brain regions — promotes alertness without prominent sympathomimetic or classic amphetamine-like reverse transport.",
    indications: [
      "Narcolepsy (excessive daytime sleepiness)",
      "Obstructive sleep apnea — adjunct to treat residual daytime sleepiness (not primary OSA therapy)",
      "Shift work sleep disorder",
    ],
    adverseEffects: [
      "Headache, nausea",
      "Insomnia, anxiety, irritability",
      "Hypertension, tachycardia (usually mild)",
      "Rare serious rash (Stevens-Johnson syndrome)",
      "Psychiatric symptoms — mania, psychosis in susceptible patients",
    ],
    boardsPearls: [
      "Modafinil = wakefulness agent for narcolepsy/OSA daytime sleepiness — not a replacement for CPAP in OSA",
      "Weak DAT inhibition → modest dopaminergic effect; lower abuse potential than amphetamines — Schedule IV (not II)",
      "vs methylphenidate/amphetamines — modafinil promotes wakefulness with less euphoria and reverse transport",
      "vs caffeine — modafinil is prescription wakefulness agent; mechanism involves orexin/DAT more than adenosine blockade",
      "Armodafinil = R-enantiomer of modafinil (longer half-life)",
      "Screen for underlying sleep disorder before treating excessive daytime sleepiness",
    ],
  },
  {
    id: "phosphodiesterase-inhibitors",
    name: "Phosphodiesterase Inhibitor",
    etymology:
      "phospho = phosphate + diesterase = enzyme that cleaves phosphodiester bonds + inhibitor = blocker",
    aliases: ["phosphodiesterase inhibitor", "pde inhibitor", "pde inhibition"],
    drugClass: "Mechanistic drug class (PDE enzyme inhibitors)",
    mechanism:
      "Inhibit phosphodiesterase enzymes that degrade cyclic nucleotides (cAMP/cGMP), increasing intracellular second-messenger signaling; clinical effect depends on PDE isoenzyme targeted (e.g., PDE3, PDE5, nonselective).",
    indications: [
      "PDE5 inhibitors (sildenafil/tadalafil/vardenafil): erectile dysfunction, pulmonary arterial hypertension",
      "PDE3 inhibitor (milrinone): short-term inotropic support in acute decompensated heart failure",
      "PDE3 inhibitor (cilostazol): intermittent claudication",
      "Nonselective methylxanthines (theophylline/caffeine): bronchodilation and CNS stimulation contexts",
    ],
    adverseEffects: [
      "Hypotension, headache, flushing (especially PDE5-mediated vasodilation)",
      "Reflex tachycardia and arrhythmia risk (agent-dependent)",
      "Drug-specific toxicities (e.g., visual effects with PDE5, narrow therapeutic index with theophylline)",
      "Class interaction: nitrates + PDE5 inhibitors -> severe hypotension",
    ],
    boardsPearls: [
      "Core concept: PDE inhibition -> increased cyclic nucleotides (cAMP or cGMP) depending on subtype",
      "PDE5 inhibitors + nitrates are absolutely contraindicated",
      "Milrinone (PDE3 inhibitor) is an inodilator for acute use, not chronic oral HF therapy",
      "Cilostazol is PDE3 inhibitor for claudication but contraindicated in heart failure",
      "Theophylline is nonselective PDE inhibitor and adenosine antagonist",
    ],
  },
  {
    id: "intravenous-fluids",
    name: "Intravenous Fluid",
    etymology:
      "Latin intra = within + vena = vein + fluere = to flow — parenteral solutions administered through a vein for volume, electrolyte, or nutrient replacement",
    aliases: [
      "intravenous fluid",
      "intravenous fluid therapy",
      "iv fluid",
      "ivf",
      "parenteral fluid",
      "iv crystalloid",
    ],
    drugClass: "Parenteral fluid therapy (crystalloid and colloid solutions)",
    mechanism:
      "Crystalloid IV fluids (saline, balanced electrolyte solutions, dextrose solutions) distribute across intravascular and interstitial compartments based on tonicity and electrolyte content — isotonic solutions expand effective circulating volume; hypotonic dextrose solutions provide free water after glucose metabolism.",
    indications: [
      "Volume resuscitation in hypovolemia, hemorrhage, sepsis, burns, and third-spacing",
      "Maintenance fluids for NPO patients",
      "Electrolyte repletion (Na⁺, K⁺, Cl⁻) and free-water correction (D5W)",
      "Drug diluent and carrier solution",
      "Hypercalcemia — saline loading; metabolic alkalosis with volume depletion",
    ],
    adverseEffects: [
      "Volume overload — pulmonary edema, peripheral edema",
      "Hyperchloremic metabolic acidosis with large normal saline volumes",
      "Hyponatremia with excessive hypotonic (D5W) infusion especially if SIADH present",
      "Hyperkalemia with potassium-containing fluids in renal failure",
      "Inadequate resuscitation if hypotonic fluid used alone for acute hemorrhage",
    ],
    boardsPearls: [
      "Crystalloids = NS, LR, D5W — main Step 1 IV fluid category",
      "Isotonic resuscitation — NS or LR for hypovolemia; D5W poor alone for acute bleed",
      "D5W is isotonic in bag but hypotonic after glucose metabolized → free water",
      "Large NS volumes → hyperchloremic non-anion-gap metabolic acidosis",
      "LR = balanced crystalloid with lactate → bicarbonate; less chloride load than NS",
      "Third-spacing (pancreatitis, sepsis) — aggressive crystalloid but monitor overload",
      "vs colloids (albumin, starch) — crystalloids cheaper and standard first-line on boards",
      "vs oral rehydration — IV when enteral route insufficient or contraindicated",
    ],
  },
  {
    id: "dextrose",
    name: "Dextrose",
    etymology:
      "Latin dexter = right + Greek glykys = sweet — D-(right-rotating) glucose isomer used clinically as IV carbohydrate and hypoglycemia rescue",
    aliases: [
      "dextrose",
      "d-glucose",
      "d glucose",
      "dextroglucose",
      "iv dextrose",
      "intravenous dextrose",
      "dextrose solution",
      "glucose iv",
      "iv glucose",
      "d50",
      "d50w",
      "50% dextrose",
    ],
    drugClass: "Parenteral carbohydrate / hypoglycemia rescue agent",
    mechanism:
      "Dextrose (D-glucose) provides immediately available substrate for glycolysis and cellular ATP production — IV administration raises blood glucose in hypoglycemia; when infused as dilute solution (D5W), glucose is metabolized leaving free water that distributes throughout total body water.",
    indications: [
      "Severe hypoglycemia — IV dextrose (D50 in adults; weight-based in pediatrics)",
      "Maintenance IV fluids as D5W (with or without electrolytes)",
      "Hypernatremia — free water after volume restored (D5W)",
      "Calorie supplementation in short-term NPO states (limited)",
      "Insulin overdose or sulfonylurea toxicity — dextrose rescue with ongoing monitoring",
    ],
    adverseEffects: [
      "Hyperglycemia — especially in diabetes, stress, or excessive infusion",
      "Hypotonicity after D5W metabolism → dilutional hyponatremia if ADH elevated or excess volume",
      "Wernicke encephalopathy if thiamine-depleted patient receives dextrose before thiamine",
      "Tissue injury with extravasation of concentrated D50",
      "Does not expand intravascular volume once metabolized (D5W)",
    ],
    boardsPearls: [
      "Dextrose = D-glucose for IV use",
      "Give thiamine BEFORE dextrose in malnourished/alcoholic patients — prevent Wernicke",
      "D50 (50% dextrose) — adult hypoglycemia rescue push",
      "D5W — maintenance free water after glucose metabolized; not volume resuscitation alone",
      "vs normal saline — NS is isotonic volume; dextrose solutions provide glucose and/or free water",
      "Refeeding syndrome risk when starting nutrition in starved patients — monitor phosphate",
      "Mnemonic: Dextrose fixes low sugar; thiamine first so brain doesn't suffer",
    ],
  },
  {
    id: "normal-saline",
    name: "Normal Saline",
    etymology: "Latin normalis = standard + sal = salt + aqua = water solution",
    aliases: [
      "normal saline",
      "0.9% sodium chloride",
      "0.9% nacl",
      "0.9 percent saline",
      "isotonic saline",
      "isotonic sodium chloride",
      "ns",
      "nss",
      "saline solution",
      "physiologic saline",
    ],
    drugClass: "Crystalloid intravenous fluid",
    mechanism:
      "Isotonic 0.9% NaCl (154 mEq/L Na⁺ and Cl⁻) expands intravascular and interstitial compartments without redistributing into cells — provides volume resuscitation and sodium/chloride repletion.",
    indications: [
      "Volume resuscitation in hypovolemia, hemorrhage, sepsis (balanced crystalloids also used)",
      "Maintenance IV fluids",
      "Drug diluent and flush solution",
      "Hypercalcemia — saline loading ↑ renal Ca²⁺ excretion",
      "Metabolic alkalosis with volume depletion (chloride-responsive)",
    ],
    adverseEffects: [
      "Hyperchloremic non-anion-gap metabolic acidosis with large volumes",
      "Hypernatremia if free water deficit not addressed",
      "Volume overload — pulmonary edema, peripheral edema",
      "Does not replace potassium, bicarbonate, or other electrolytes alone",
    ],
    boardsPearls: [
      "0.9% NaCl = isotonic saline = normal saline (NS)",
      "Large-volume NS resuscitation → hyperchloremic metabolic acidosis",
      "vs lactated Ringer — LR more physiologic chloride; less acidosis risk in massive resuscitation",
      "vs hypotonic fluids (D5W after glucose metabolized) — NS stays intravascular better for volume",
      "Hypercalcemia treatment includes IV NS hydration",
      "Third-spacing (pancreatitis, sepsis) may need aggressive crystalloid but monitor overload",
    ],
  },
  {
    id: "lactated-ringer",
    name: "Lactated Ringer",
    etymology:
      "eponym: Sydney Ringer (physiologist) + lactate anion buffer + solution",
    aliases: [
      "lactated ringer",
      "lactated ringer's",
      "lactated ringers solution",
      "lactated ringer solution",
      "lr",
      "ringers lactate",
      "ringer lactate",
      "ringer's lactate",
      "ringers lactate solution",
      "hartmann solution",
      "hartmann's solution",
      "hartmanns solution",
    ],
    drugClass: "Crystalloid intravenous fluid",
    mechanism:
      "Balanced isotonic crystalloid with Na⁺, K⁺, Ca²⁺, and Cl⁻ approximating extracellular fluid, plus lactate (28 mEq/L) metabolized by the liver to bicarbonate — expands intravascular and interstitial volume with less hyperchloremic acidosis than normal saline.",
    indications: [
      "Volume resuscitation in hypovolemia, hemorrhage, sepsis, burns, and surgical losses",
      "Acute pancreatitis and other third-spacing states requiring crystalloid replacement",
      "Maintenance and perioperative IV fluid when balanced electrolyte solution preferred",
      "Alternative to normal saline for large-volume resuscitation",
    ],
    adverseEffects: [
      "Hyperkalemia risk in renal failure or when combined with other potassium sources",
      "Volume overload — pulmonary edema",
      "Do not mix in same line with citrated blood products — calcium can overwhelm citrate anticoagulation",
      "Less effective free-water provision than D5W for pure water deficit",
    ],
    boardsPearls: [
      "LR = balanced crystalloid; lactate → bicarbonate after hepatic metabolism",
      "vs NS — LR has lower chloride; less hyperchloremic metabolic acidosis with massive resuscitation",
      "Contains K⁺ and Ca²⁺ — caution in hyperkalemia; avoid same-line infusion with packed RBCs",
      "vs D5W — LR provides effective isotonic volume; D5W becomes free water after glucose metabolized",
      "Common resuscitation fluid in burns, sepsis, pancreatitis, and trauma",
    ],
  },
  {
    id: "d5w",
    name: "D5W",
    etymology: "D = dextrose (glucose) + 5 = 5% concentration + W = water",
    aliases: [
      "d5w",
      "d5 w",
      "5% dextrose in water",
      "5 percent dextrose in water",
      "dextrose 5% in water",
      "dextrose five percent water",
      "5% dextrose water",
      "dextrose water",
      "glucose 5% water",
    ],
    drugClass: "Crystalloid intravenous fluid (dextrose solution)",
    mechanism:
      "5% dextrose in water is initially isotonic in the bag; after glucose is metabolized, only free water remains — distributing throughout total body water (intracellular and extracellular) and lowering serum sodium concentration.",
    indications: [
      "Maintenance IV fluids after initial volume resuscitation",
      "Hypernatremia with water deficit (after intravascular volume restored)",
      "SIADH/hyponatremia management in selected settings (careful rate correction)",
      "Drug diluent and calorie supplementation in NPO patients (limited)",
    ],
    adverseEffects: [
      "Hyponatremia with excessive or rapid infusion — especially if ADH elevated",
      "Inadequate volume resuscitation for acute hypovolemia once glucose metabolized",
      "Hyperglycemia in diabetic or stressed patients",
      "Does not replace sodium, potassium, or chloride losses alone",
    ],
    boardsPearls: [
      "D5W is isotonic in bag but hypotonic after glucose metabolized → free water",
      "Poor choice alone for acute hemorrhagic or third-spacing hypovolemia — use isotonic crystalloid (NS/LR) first",
      "Hypernatremia: restore volume then give free water (D5W or enteral water)",
      "vs NS/LR — isotonic crystalloids expand intravascular volume; D5W distributes as water",
      "Excess D5W + SIADH/heart failure → dilutional hyponatremia",
    ],
  },
  {
    id: "alpha-glucosidase-inhibitors",
    name: "α-Glucosidase Inhibitor",
    etymology:
      "alpha = anomeric configuration + glucos = sweet + -idase = enzyme + inhibitor = blocking agent — oral antidiabetic drugs that reversibly inhibit intestinal brush-border carbohydrate-digesting enzymes",
    aliases: [
      "α-glucosidase inhibitor",
      "alpha-glucosidase inhibitor",
      "alpha-glucosidase inhibitors",
      "α-glucosidase inhibitors",
      "alpha glucosidase inhibitor",
      "alpha glucosidase inhibitors",
    ],
    drugClass: "α-Glucosidase inhibitor (oral antidiabetic class)",
    mechanism:
      "Reversible competitive inhibition of brush-border α-glucosidases (maltase, sucrase, isomaltase) in the small intestine → delays hydrolysis and absorption of complex carbohydrates and disaccharides → blunts postprandial glucose excursion without increasing insulin secretion.",
    indications: [
      "Type 2 diabetes mellitus — adjunct to diet for postprandial hyperglycemia",
      "Often combined with metformin or sulfonylureas when additional postprandial control needed",
    ],
    adverseEffects: [
      "Flatulence, bloating, abdominal cramping, diarrhea (osmotic from undigested carbs reaching colon)",
      "Elevated transaminases (rare, mainly acarbose)",
      "Does not cause hypoglycemia as monotherapy",
      "If hypoglycemia on combination therapy — treat with glucose (not sucrose; sucrase inhibited)",
    ],
    boardsPearls: [
      "α-Glucosidase inhibitors — acarbose, miglitol; delay carb absorption in gut",
      "Take with first bite of meals — targets postprandial glucose",
      "No hypoglycemia alone — does not ↑ insulin",
      "GI side effects (gas, diarrhea) are classic",
      "Hypoglycemia rescue = glucose tablets, not table sugar (sucrose)",
      "vs metformin — α-glucosidase inhibitors act in intestine; metformin ↓ hepatic gluconeogenesis",
      "vs sulfonylureas — no insulin secretion; no hypoglycemia risk as monotherapy",
      "Acarbose less absorbed; miglitol more completely absorbed systemically but acts locally in gut",
    ],
  },
  {
    id: "acarbose",
    name: "Acarbose",
    etymology:
      "a- = inhibitory prefix + carbo- = carbohydrate + -ose sugar suffix — oligosaccharide that inhibits intestinal carbohydrate-digesting enzymes",
    mnemonic: "2nd grade, box of A-CARB migglers (chips)",
    aliases: ["acarbose", "precose", "glucobay"],
    drugClass: "α-Glucosidase inhibitor",
    mechanism:
      "Reversible inhibition of brush-border α-glucosidases in the small intestine → delays hydrolysis and absorption of complex carbohydrates and disaccharides → blunts postprandial glucose excursion without increasing insulin secretion.",
    indications: [
      "Type 2 diabetes mellitus — adjunct to diet (often combined with metformin or sulfonylureas)",
      "Postprandial hyperglycemia control when other agents insufficient or as add-on",
    ],
    adverseEffects: [
      "Flatulence, bloating, abdominal cramping, diarrhea (most common — osmotic from undigested carbs in colon)",
      "Elevated transaminases (rare)",
      "Does not cause hypoglycemia as monotherapy",
      "If hypoglycemia occurs on combination therapy — treat with glucose (not sucrose; acarbose blocks sucrose breakdown)",
    ],
    boardsPearls: [
      "α-Glucosidase inhibitor — delays carb absorption in gut; take with first bite of meals",
      "No hypoglycemia alone — does not ↑ insulin",
      "GI side effects (gas, diarrhea) are classic",
      "Hypoglycemia rescue = glucose tablets, not table sugar (sucrose)",
      "vs metformin — acarbose acts in intestine; metformin ↓ hepatic gluconeogenesis",
      "vs sulfonylureas — no insulin secretion; no hypoglycemia risk as monotherapy",
    ],
  },
  {
    id: "miglitol",
    name: "Miglitol",
    etymology:
      "mig- (proprietary stem) + -litol = sugar alcohol/pyranose analog suffix — synthetic pseudosaccharide α-glucosidase inhibitor structurally related to glucose",
    mnemonic: "2nd grade, box of A-CARB MIGLlers (chips)",
    aliases: ["miglitol", "glyset", "diastabol"],
    drugClass: "α-Glucosidase inhibitor",
    mechanism:
      "Reversible competitive inhibition of intestinal brush-border α-glucosidases (maltase, sucrase, isomaltase) → delays carbohydrate hydrolysis and glucose absorption → blunts postprandial hyperglycemia without stimulating insulin secretion; more completely absorbed than acarbose but exerts local inhibitory effect in gut lumen.",
    indications: [
      "Type 2 diabetes mellitus — adjunct to diet for postprandial hyperglycemia control",
      "Alternative to acarbose when α-glucosidase inhibition desired",
    ],
    adverseEffects: [
      "Flatulence, bloating, abdominal cramping, diarrhea (most common)",
      "Does not cause hypoglycemia as monotherapy",
      "If hypoglycemia on combination therapy — treat with glucose (not sucrose; sucrase inhibited)",
      "Rash (rare)",
    ],
    boardsPearls: [
      "Miglitol = α-glucosidase inhibitor like acarbose — delays carb absorption",
      "Take with meals — postprandial glucose control",
      "GI gas/diarrhea classic — undigested carbs fermented in colon",
      "Hypoglycemia rescue = glucose, not sucrose",
      "vs acarbose — both α-glucosidase inhibitors; miglitol more systemically absorbed",
      "vs metformin — miglitol acts in intestine; no hepatic gluconeogenesis effect",
      "No hypoglycemia alone — does not ↑ insulin",
    ],
  },
  {
    id: "sulfonylureas",
    name: "Sulfonylurea",
    etymology:
      "sulfonyl = SO₂-containing organic group + urea = carbonyl diamide — class of oral insulin secretagogues with a sulfonyl-urea pharmacophore",
    aliases: [
      "sulfonylurea",
      "sulfonylureas",
      "sulfonyl urea",
      "sulfonyl ureas",
      "su drug",
      "su drugs",
    ],
    drugClass: "Sulfonylurea (oral insulin secretagogue class)",
    mechanism:
      "Bind sulfonylurea receptor (SUR1) subunit of pancreatic β-cell ATP-sensitive K⁺ (K_ATP) channels → channel closure → membrane depolarization → Ca²⁺ influx → insulin granule exocytosis — increases insulin release largely independent of meals (especially long-acting agents).",
    indications: [
      "Type 2 diabetes mellitus when diet and metformin insufficient",
      "Historically first-line oral hypoglycemics; still high-yield on boards",
    ],
    adverseEffects: [
      "Hypoglycemia — prolonged and severe (especially glyburide, elderly, renal impairment, skipped meals, alcohol)",
      "Weight gain",
      "Cholestatic jaundice (rare)",
      "First-generation agents — disulfiram-like reaction with alcohol (chlorpropamide)",
      "SIADH/hyponatremia (rare, especially chlorpropamide)",
    ],
    boardsPearls: [
      "Sulfonylureas — close β-cell K_ATP channel → ↑ insulin release",
      "Agents: glyburide (glibenclamide), glipizide, glimepiride; first-gen: chlorpropamide, tolbutamide",
      "Hypoglycemia risk: glyburide > glipizide (long action, active metabolites)",
      "Hypoglycemia workup: high insulin + high C-peptide + positive sulfonylurea screen = overdose",
      "vs metformin — sulfonylureas secrete insulin; hypoglycemia and weight gain risk",
      "vs meglitinides — sulfonylureas longer acting; meglitinides rapid pre-meal burst",
      "Type 1 DM — ineffective without endogenous insulin reserve",
      "Mnemonic hypoglycemia culprits — Sulfonylureas, Insulin, Skipped meals (SIS)",
    ],
  },
  {
    id: "glyburide",
    name: "Glyburide",
    etymology:
      "gly- = glucose-related + bur- (sulfonylurea stem) + -ide = drug suffix — second-generation sulfonylurea insulin secretagogue",
    aliases: ["glyburide", "glibenclamide", "diabeta", "micronase"],
    drugClass: "Sulfonylurea (second generation)",
    mechanism:
      "Binds sulfonylurea receptor (SUR1) subunit of pancreatic β-cell ATP-sensitive K⁺ (K_ATP) channels → channel closure → membrane depolarization → Ca²⁺ influx → insulin granule exocytosis — increases insulin release independent of meals.",
    indications: [
      "Type 2 diabetes mellitus when diet and metformin insufficient",
      "Historically used as oral hypoglycemic before newer agents; still appears on boards",
    ],
    adverseEffects: [
      "Hypoglycemia — prolonged and severe (especially elderly, renal impairment, skipped meals, alcohol)",
      "Weight gain",
      "Cholestatic jaundice (rare)",
      "SIADH/hyponatremia (rare)",
      "Higher hypoglycemia risk than glipizide among sulfonylureas",
    ],
    boardsPearls: [
      "Sulfonylurea — closes β-cell K_ATP channel → ↑ insulin release",
      "Glyburide = high hypoglycemia risk among sulfonylureas (long action, active metabolites)",
      "Hypoglycemia risk: glyburide > glipizide",
      "Contraindicated caution in renal failure and elderly",
      "vs metformin — sulfonylureas secrete insulin; can cause hypoglycemia and weight gain",
      "vs meglitinides (repaglinide) — sulfonylureas longer acting; meglitinides pre-meal shorter burst",
      "Type 1 DM — ineffective without endogenous insulin reserve",
    ],
  },
  {
    id: "thiazolidinediones",
    name: "Thiazolidinedione",
    etymology:
      "thiazole = five-membered ring with N and S + -idine = saturated heterocycle + dione = two ketone groups — class of PPARγ agonist oral antidiabetic agents (glitazones)",
    aliases: [
      "thiazolidinedione",
      "thiazolidinediones",
      "thiazolidinedione drug",
      "thiazolidinedione drugs",
      "tzd",
      "tzds",
      "glitazone",
      "glitazones",
      "ppar-gamma agonist",
      "pparγ agonist",
    ],
    drugClass: "Thiazolidinedione (TZD / glitazone class)",
    mechanism:
      "Selective agonists of peroxisome proliferator-activated receptor γ (PPARγ) in adipose tissue and liver → transcriptional upregulation of adipocyte differentiation genes → ↑ peripheral fat storage, altered adipokine profile, and ↑ insulin sensitivity — do not directly stimulate insulin secretion.",
    indications: [
      "Type 2 diabetes mellitus — adjunct when metformin alone insufficient",
      "Often combined with metformin or sulfonylureas (historical combinations)",
      "Pioglitazone may have cardiovascular benefit in selected T2DM patients with established ASCVD (context-specific)",
    ],
    adverseEffects: [
      "Fluid retention, peripheral edema, and heart failure exacerbation",
      "Weight gain from adipocyte differentiation (adipogenesis)",
      "Increased fracture risk in women",
      "Hepatotoxicity — troglitazone withdrawn; monitor LFTs with pioglitazone/rosiglitazone",
      "Possible bladder cancer risk debated",
      "Does not cause hypoglycemia as monotherapy",
    ],
    boardsPearls: [
      "Thiazolidinediones = glitazones = TZDs — PPARγ agonists → ↑ insulin sensitivity",
      "Agents: pioglitazone (boards favorite), rosiglitazone; troglitazone withdrawn (hepatotoxicity)",
      "Mechanism: PPARγ → preadipocyte → adipocyte differentiation in subcutaneous fat",
      "Edema and heart failure exacerbation — avoid in NYHA class III–IV HF",
      "Weight gain from ↑ adipogenesis — opposite of metformin weight profile",
      "vs metformin — TZDs ↑ insulin sensitivity via PPARγ; metformin via AMPK/hepatic gluconeogenesis",
      "vs sulfonylureas — TZDs do not stimulate insulin secretion; no hypoglycemia alone",
      "Rosiglitazone had more cardiovascular concern historically; pioglitazone more commonly tested",
    ],
  },
  {
    id: "pioglitazone",
    name: "Pioglitazone",
    etymology:
      "pio- (proprietary stem) + glitazone = glu(cose) + t(h)ia(zolidinedione) class suffix — thiazolidinedione PPARγ agonist",
    mnemonic:
      "2nd grade student covered in GLITTER (-glitazone = thiazolidinedione)",
    aliases: ["pioglitazone", "actos", "pio"],
    drugClass: "Thiazolidinedione (TZD / glitazone)",
    mechanism:
      "Selective agonist of peroxisome proliferator-activated receptor γ (PPARγ) in adipose tissue and liver → ↑ insulin sensitivity, ↑ adipocyte differentiation (peripheral fat storage), and altered adipokine signaling — does not directly stimulate insulin secretion.",
    indications: [
      "Type 2 diabetes mellitus — adjunct when metformin alone insufficient",
      "Often combined with metformin or sulfonylureas (historical combinations)",
    ],
    adverseEffects: [
      "Fluid retention, peripheral edema, and heart failure exacerbation",
      "Weight gain (adipogenesis)",
      "Increased fracture risk in women",
      "Hepatotoxicity (monitor LFTs)",
      "Possible ↑ bladder cancer risk debated (rosiglitazone had more cardiovascular scrutiny)",
      "Does not cause hypoglycemia as monotherapy",
    ],
    boardsPearls: [
      "TZD = PPARγ agonist → ↑ insulin sensitivity; pioglitazone is boards-favorite TZD",
      "Edema and heart failure exacerbation — avoid in NYHA class III–IV HF",
      "Weight gain from ↑ adipocyte differentiation (preadipocyte → adipocyte)",
      "No hypoglycemia alone — does not ↑ insulin secretion",
      "vs metformin — TZDs cause weight gain/edema; metformin weight-neutral/loss",
      "vs rosiglitazone — same class; rosiglitazone had more CV concern historically",
      "Rosiglitazone/pioglitazone — memorize PPARγ mechanism for TZD class",
    ],
  },
  {
    id: "meglitinides",
    name: "Meglitinide",
    etymology:
      "meg- (large) + Latin litus = shore/coast + -inide = drug suffix — class of rapid-acting non-sulfonylurea insulin secretagogues (glinides) with short duration",
    aliases: [
      "meglitinide",
      "meglitinides",
      "glinide",
      "glinides",
      "meglitinide class",
    ],
    drugClass: "Meglitinide (glinide insulin secretagogue class)",
    mechanism:
      "Bind SUR1 on pancreatic β-cell K_ATP channels (same target as sulfonylureas) → insulin release — but rapid onset and short duration → predominantly reduces postprandial glucose with less basal hyperinsulinemia than long-acting sulfonylureas.",
    indications: [
      "Type 2 diabetes mellitus — especially postprandial hyperglycemia control",
      "Taken before meals when meal timing is predictable",
    ],
    adverseEffects: [
      "Hypoglycemia — especially if meal skipped or delayed after dose",
      "Weight gain (less than some sulfonylureas but still possible)",
      "Headache, upper respiratory symptoms",
    ],
    boardsPearls: [
      "Meglitinides = repaglinide, nateglinide — rapid, short-acting K_ATP channel closers",
      "Take before meals — postprandial glucose control",
      "Hypoglycemia if meal skipped after dose",
      "vs sulfonylureas — meglitinides shorter acting; less prolonged hypoglycemia",
      "vs metformin — meglitinides ↑ insulin; hypoglycemia and weight gain risk",
      "Sulfonylureas + meglitinides both secretagogues — memorize K_ATP mechanism",
      "vs GLP-1 agonists/DPP-4 inhibitors — meglitinides are not incretin-based; not glucose-dependent",
    ],
  },
  {
    id: "repaglinide",
    name: "Repaglinide",
    etymology:
      "repa- (proprietary stem) + -glinide = meglitinide class suffix — non-sulfonylurea insulin secretagogue with rapid onset",
    aliases: ["repaglinide", "prandin"],
    drugClass: "Meglitinide (glinide)",
    mechanism:
      "Binds SUR1 on pancreatic β-cell K_ATP channels (like sulfonylureas) → insulin release — but shorter duration and meal-stimulated dosing profile → predominantly reduces postprandial glucose with less basal hyperinsulinemia than long-acting sulfonylureas.",
    indications: [
      "Type 2 diabetes mellitus — especially postprandial hyperglycemia control",
      "Taken before meals when meal timing predictable",
    ],
    adverseEffects: [
      "Hypoglycemia — especially if meal skipped or delayed after dose",
      "Weight gain (less than some sulfonylureas but still possible)",
      "Headache, upper respiratory symptoms",
    ],
    boardsPearls: [
      "Meglitinide — K_ATP channel closer like sulfonylureas but rapid, short action",
      "Take before meals — postprandial glucose control",
      "Hypoglycemia if meal skipped after dose",
      "vs glyburide — repaglinide shorter acting; less prolonged hypoglycemia",
      "vs metformin — repaglinide ↑ insulin; hypoglycemia and weight gain risk",
      "Sulfonylureas + meglitinides both secretagogues — memorize K_ATP mechanism",
    ],
  },
  {
    id: "hypoglycemic-agents",
    name: "Hypoglycemic Agent",
    etymology:
      "Greek hypo = under + glykys = sweet + Latin agere = to drive = drugs that lower blood glucose",
    aliases: [
      "hypoglycemic agent",
      "hypoglycemic",
      "oral hypoglycemic",
      "oral hypoglycemic agent",
      "antidiabetic agent",
      "antidiabetic",
      "antihyperglycemic agent",
      "diabetes medication",
    ],
    drugClass: "Antidiabetic / hypoglycemic drug class (umbrella)",
    mechanism:
      "Multiple mechanisms across classes: ↑ insulin secretion (sulfonylureas, meglitinides), ↑ insulin sensitivity (metformin, thiazolidinediones), exogenous insulin replacement, incretin pathway activation (GLP-1 agonists, DPP-4 inhibitors), renal glucosuria (SGLT2 inhibitors), and delayed carbohydrate absorption (α-glucosidase inhibitors).",
    indications: [
      "Type 1 diabetes mellitus (insulin required)",
      "Type 2 diabetes mellitus (stepwise therapy: lifestyle → metformin → add agents by comorbidity)",
      "Gestational diabetes (insulin preferred when pharmacotherapy needed)",
      "Hyperkalemia (insulin with glucose)",
      "Diabetic ketoacidosis / hyperosmolar hyperglycemic state (insulin)",
    ],
    adverseEffects: [
      "Hypoglycemia — insulin, sulfonylureas, meglitinides (especially with skipped meals, renal failure, or sulfonylurea + alcohol)",
      "Weight gain — insulin, sulfonylureas, TZDs",
      "GI upset — metformin, GLP-1 agonists, α-glucosidase inhibitors",
      "Lactic acidosis — metformin (renal impairment)",
      "Genital mycotic infections / euglycemic DKA — SGLT2 inhibitors",
      "Edema, heart failure exacerbation — thiazolidinediones (rosiglitazone especially)",
      "Pancreatitis (rare) — GLP-1 agonists, DPP-4 inhibitors",
    ],
    boardsPearls: [
      "T1DM — insulin only; oral agents do not replace insulin",
      "T2DM first-line — metformin (+ lifestyle); does not cause hypoglycemia as monotherapy",
      "Hypoglycemia risk — insulin, sulfonylureas (glyburide > glipizide), meglitinides",
      "No hypoglycemia alone — metformin, TZDs, SGLT2 inhibitors, DPP-4 inhibitors, α-glucosidase inhibitors",
      "Sulfonylureas/meglitinides — close pancreatic β-cell K_ATP channels → ↑ insulin release",
      "TZDs (pioglitazone, rosiglitazone) — PPARγ agonists → ↑ insulin sensitivity; fluid retention/HF risk",
      "GLP-1 agonists vs DPP-4 inhibitors — both incretin pathway; gliptins are oral, GLP-1 drugs are injectable and cause more weight loss",
      "SGLT2 inhibitors — proximal tubule glucosuria; cardiorenal benefit in HFrEF/CKD",
      "Metformin contraindicated eGFR <30 — lactic acidosis risk",
      "Insulin + glucose — drives K⁺ intracellularly for hyperkalemia",
      "Mnemonic hypoglycemia culprits — Sulfonylureas, Insulin, Skipped meals (SIS)",
      "Peds: T1DM always insulin; adolescent T2DM may use metformin ± insulin; neonatal hypoglycemia is a separate entity (hyperinsulinism, GA, sepsis)",
    ],
  },
  {
    id: "ertugliflozin",
    name: "Ertugliflozin",
    etymology:
      "ert- = proprietary stem + gliflozin = glu(cose) + i(f) + floz(in) SGLT2 inhibitor suffix — sodium-glucose cotransporter 2 inhibitor causing renal glucosuria",
    aliases: ["ertugliflozin", "steglatro"],
    drugClass: "SGLT2 inhibitor (gliflozin)",
    mechanism:
      "Selectively inhibits SGLT2 in proximal convoluted tubule → ↓ glucose reabsorption → glucosuria and osmotic diuresis → ↓ blood glucose, mild natriuresis, and ↓ intraglomerular pressure (same class mechanism as other gliflozins).",
    indications: [
      "Type 2 diabetes mellitus (adjunct to diet and exercise)",
      "Cardiovascular risk reduction in T2DM with established atherosclerotic cardiovascular disease (class effect context)",
      "Often combined with metformin or sitagliptin in fixed-dose combinations",
    ],
    adverseEffects: [
      "Genital mycotic infections (glucosuria)",
      "Urinary tract infections",
      "Euglycemic diabetic ketoacidosis (peri-surgery, illness, insulin omission — especially T1DM or insulin-deficient states)",
      "Volume depletion, hypotension, acute kidney injury",
      "Fournier gangrene (rare)",
    ],
    boardsPearls: [
      "Ertugliflozin = gliflozin SGLT2 inhibitor — proximal tubule glucosuria",
      "Same class as empagliflozin/dapagliflozin — memorize mechanism, not every brand name",
      "Does not cause hypoglycemia as monotherapy",
      "Euglycemic DKA risk — hold perioperatively; never stop insulin abruptly in T1DM on SGLT2i",
      "vs metformin — ertugliflozin causes renal glucose loss; metformin ↓ hepatic gluconeogenesis",
      "vs DPP-4 inhibitors — gliflozins act in kidney; gliptins prolong incretin signaling",
    ],
  },
  {
    id: "danazol",
    name: "Danazol",
    etymology:
      "Dan + azole heterocycle — synthetic 17α-ethinyl testosterone derivative with partial androgen agonist activity",
    aliases: ["danazol", "danocrine", "danazol drug"],
    drugClass: "Synthetic androgen / partial androgen receptor agonist",
    mechanism:
      "Synthetic androgen that suppresses pituitary LH and FSH → ↓ ovarian estrogen production; also increases hepatic synthesis of C1 esterase inhibitor — used for hereditary angioedema prophylaxis; partial androgen receptor agonism causes virilizing effects.",
    indications: [
      "Hereditary angioedema prophylaxis — ↑ C1 esterase inhibitor levels",
      "Endometriosis — suppresses endometrial growth",
      "Fibrocystic breast disease (historical)",
      "Short-term bridging in some HAE settings when other prophylaxis unavailable",
    ],
    adverseEffects: [
      "Virilization — acne, hirsutism, deepening voice, clitoromegaly",
      "Hepatotoxicity — transaminase elevation, peliosis hepatis, rare hepatocellular adenoma",
      "Weight gain, edema, mood changes",
      "Teratogenic — contraindicated in pregnancy",
      "Lipid abnormalities — ↓ HDL, ↑ LDL",
      "Menstrual irregularities and amenorrhea",
    ],
    boardsPearls: [
      "Danazol = synthetic androgen for HAE prophylaxis — ↑ C1 inhibitor synthesis",
      "HAE acute attacks — icatibant (bradykinin B2 antagonist) or C1-INH concentrate; danazol is prophylaxis",
      "Endometriosis — danazol suppresses estrogen-driven endometrial implants",
      "Virilization side effects limit long-term use in women",
      "vs ACE inhibitor angioedema — bradykinin-mediated; stop ACE-I, not danazol",
      "Monitor LFTs — hepatotoxicity risk",
      "Teratogenic — reliable contraception required",
    ],
  },
  {
    id: "ocps",
    name: "Oral Contraceptive Pills",
    etymology:
      "Latin oralis = by mouth + Latin contra = against + conceptio = conception + Latin pilula = little ball — combined estrogen-progestin tablets for hormonal contraception",
    aliases: [
      "ocps",
      "ocp",
      "oral contraceptive pills",
      "oral contraceptive pill",
      "oral contraceptives",
      "oral contraceptive",
      "combined oral contraceptive",
      "combined oral contraceptives",
      "combined oral contraceptive pill",
      "combined oral contraceptive pills",
      "cocs",
      "coc",
      "birth control pills",
      "birth control pill",
      "the pill",
    ],
    drugClass:
      "Combined hormonal contraceptive (ethinyl estradiol + progestin)",
    mechanism:
      "Ethinyl estradiol and progestin exert negative feedback on hypothalamic-pituitary axis → inhibit LH surge and ovulation; progestin also thickens cervical mucus (↓ sperm penetration) and induces endometrial atrophy (↓ implantation).",
    indications: [
      "Contraception",
      "PCOS — cycle regulation and endometrial protection",
      "Dysmenorrhea and menorrhagia",
      "Endometriosis symptom control",
      "Acne/hirsutism in selected patients (antiandrogenic progestins)",
      "Ovarian and endometrial cancer risk reduction with long-term use",
    ],
    adverseEffects: [
      "Venous thromboembolism — especially with smoking, age >35, thrombophilia",
      "Hypertension",
      "Gallbladder disease (cholelithiasis)",
      "Breakthrough bleeding",
      "Hepatic adenoma (rare with long-term use)",
      "Mood changes",
      "Nausea, breast tenderness",
    ],
    boardsPearls: [
      "OCP mechanism — ↓ LH surge → anovulation + cervical mucus + endometrial changes",
      "Smoking + age >35 + combined OCPs → ↑ VTE and cardiovascular risk",
      "Rifampin, phenytoin, carbamazepine, St. John's wort induce CYP450 → ↓ ethinyl estradiol → contraceptive failure",
      "Estrogen contraindicated with migraine with aura, thrombophilia, active VTE — use progestin-only methods",
      "OCPs do not prevent STIs — condoms needed for STI protection",
      "Therapeutic uses beyond contraception — PCOS, endometriosis, dysmenorrhea",
      "vs progestin-only pill/IUD — combined OCPs contain estrogen; different contraindication profile",
      "Teratogenic drug counseling — reliable contraception mandatory with isotretinoin, valproate, methotrexate",
    ],
  },
  {
    id: "broad-spectrum-antibiotics",
    name: "Broad-Spectrum Antibiotic",
    etymology:
      "Old English brād = wide + Latin spectrum = image/band + Greek anti = against + bios = life — antimicrobial agents active against multiple bacterial classes (Gram-positive, Gram-negative, and often anaerobes)",
    aliases: [
      "broad-spectrum antibiotic",
      "broad spectrum antibiotic",
      "wide-spectrum antibiotic",
      "empiric broad-spectrum antibiotic",
    ],
    drugClass: "Antibiotic class (spectrum descriptor)",
    mechanism:
      "No single mechanism — term describes antibacterial coverage spanning multiple organism groups; agents inhibit cell wall synthesis (carbapenems, piperacillin-tazobactam), DNA gyrase/topoisomerase (fluoroquinolones), protein synthesis (tetracyclines, chloramphenicol), or combined pathways depending on specific drug.",
    indications: [
      "Empiric treatment of serious infection before culture results (sepsis, neutropenic fever, intra-abdominal infection)",
      "Polymicrobial infections (aspiration pneumonia, diabetic foot, peritonitis)",
      "Healthcare-associated infections with multidrug-resistant organism risk",
      "Surgical prophylaxis when bowel flora coverage needed (cefazolin narrower; piperacillin-tazobactam or carbapenem broader)",
    ],
    adverseEffects: [
      "Clostridioides difficile colitis — disruption of normal colonic flora (classic board association)",
      "Fungal superinfection (oral thrush, Candida vulvovaginitis)",
      "Selection of multidrug-resistant organisms (MRSA, ESBL, Pseudomonas)",
      "Drug-specific toxicities — aminoglycoside nephrotoxicity, fluoroquinolone tendinopathy, linezolid serotonin syndrome",
      "Allergic reactions depending on β-lactam class",
    ],
    boardsPearls: [
      "Broad-spectrum = covers Gram+ and Gram− (often anaerobes too) — not one drug, a concept",
      "Examples: piperacillin-tazobactam, carbapenems, ceftriaxone/cefepime, fluoroquinolones, doxycycline",
      "C. difficile colitis classic after broad-spectrum antibiotics — toxin-mediated pseudomembranous colitis",
      "vs narrow-spectrum — penicillin G (mostly streptococci), aztreonam (aerobic Gram− only)",
      "De-escalate to narrowest effective spectrum once cultures return",
      "Vancomycin is broad for Gram+ (including MRSA) but lacks Gram− coverage alone",
      "Empiric sepsis bundles often include broad β-lactam + consider MRSA coverage",
    ],
  },
  {
    id: "st-johns-wort",
    name: "St. John's Wort",
    etymology:
      "Named for St. John the Baptist — Hypericum perforatum, a flowering plant (hyper- = above + ericum = heath); perforatum = perforated leaves visible when held to light",
    aliases: [
      "st john's wort",
      "st johns wort",
      "st. john's wort",
      "hypericum",
      "hypericum perforatum",
      "sjw",
    ],
    drugClass: "Herbal supplement (antidepressant / CYP3A4 inducer)",
    mechanism:
      "Multiple active constituents (hyperforin, hypericin) — weak inhibition of serotonin, norepinephrine, and dopamine reuptake; also induces CYP3A4, CYP2C9, CYP1A2, and P-glycoprotein → ↓ serum levels of many co-medications.",
    indications: [
      "Mild to moderate depression (OTC herbal supplement; evidence modest)",
      "Not FDA-regulated as a drug — potency and content vary by preparation",
    ],
    adverseEffects: [
      "Serotonin syndrome when combined with SSRIs, SNRIs, MAOIs, or tramadol",
      "Photosensitivity (dermatitis in sun-exposed areas)",
      "GI upset, fatigue, headache",
      "Mania activation in bipolar disorder",
      "↓ efficacy of concomitant medications via CYP3A4/P-gp induction",
    ],
    boardsPearls: [
      "St. John's wort = potent CYP3A4 and P-glycoprotein INDUCER — ↓ levels of many drugs",
      "Classic interactions: ↓ OCP efficacy, ↓ warfarin effect, ↓ cyclosporine/tacrolimus, ↓ HIV protease inhibitors, ↓ statins",
      "Serotonin syndrome risk with SSRIs — avoid combination",
      "vs grapefruit juice — grapefruit INHIBITS CYP3A4 (↑ drug levels); St. John's wort INDUCES CYP3A4 (↓ drug levels)",
      "vs rifampin — both strong CYP3A4 inducers; St. John's wort is OTC herbal antidepressant",
      "Patients often do not disclose herbal use — always ask about supplements",
      "Mnemonic: Saint John speeds drugs out (inducer); grapefruit grabs drugs in (inhibitor)",
    ],
    distinguishFrom: [
      "Rifampin — prescription CYP3A4 inducer for TB; similar interaction profile",
      "SSRIs (fluoxetine, sertraline) — prescription antidepressants; CYP inhibitors/substrates, not inducers",
      "Grapefruit juice — CYP3A4 inhibitor, opposite interaction direction",
      "Ketoconazole — CYP3A4 inhibitor; ↑ drug levels",
    ],
    pediatrics:
      "Not recommended for pediatric depression; drug interactions and serotonin syndrome risk apply if used. Adolescents on OCPs or transplant immunosuppressants are at particular risk from CYP3A4 induction lowering drug levels.",
  },
  {
    id: "methacholine",
    name: "Methacholine",
    etymology:
      "Methyl + acetylcholine — synthetic methylated analog of acetylcholine",
    mnemonic:
      "marathon event; runner drinking cola; guy beside him having asthma flare",
    aliases: [
      "methacholine",
      "methacholine chloride",
      "provocholine",
      "methacholine challenge",
      "methacholine challenge test",
    ],
    drugClass: "Direct-acting muscarinic agonist (cholinomimetic)",
    mechanism:
      "Synthetic choline ester that directly activates muscarinic receptors (M3 on bronchial smooth muscle → bronchoconstriction via Gq → IP3/DAG → ↑ intracellular Ca²⁺). More resistant to acetylcholinesterase hydrolysis than ACh. Used diagnostically, not therapeutically — inhaled methacholine provokes bronchoconstriction in hyperreactive airways (asthma) at low doses that would not affect normal airways.",
    indications: [
      "Methacholine challenge test (bronchoprovocation) — diagnose asthma when spirometry is normal and diagnosis is uncertain",
      "Positive test: ≥20% fall in FEV₁ (PC₂₀ <4 mg/mL) after inhaled methacholine → confirms bronchial hyperreactivity",
      "High sensitivity (~95%) for asthma — a negative test effectively rules out asthma",
    ],
    adverseEffects: [
      "Bronchoconstriction (intended effect in testing; can be severe → must have bronchodilator available)",
      "Cholinergic effects: wheezing, cough, chest tightness, dyspnea",
      "Contraindicated: FEV₁ <60–65% predicted, recent MI/stroke, uncontrolled hypertension, aortic aneurysm",
    ],
    boardsPearls: [
      "Methacholine challenge = gold standard provocative test for diagnosing asthma when PFTs are normal",
      "High sensitivity, moderate specificity — negative test rules OUT asthma; positive test supports but does not confirm (also positive in COPD, CF, allergic rhinitis)",
      "PC₂₀ = provocative concentration causing 20% FEV₁ drop; <4 mg/mL = positive (hyperreactive)",
      "Always have short-acting β₂-agonist (albuterol) ready to reverse bronchoconstriction",
      "Methacholine acts on muscarinic M3 receptors → bronchoconstriction; normal airways tolerate higher doses",
      "vs exercise challenge — alternative provocative test; less sensitive but more specific for exercise-induced bronchoconstriction",
    ],
  },
  {
    id: "carbachol",
    name: "Carbachol",
    etymology:
      "Carbamoyl + choline — carbamate ester of choline; resistant to cholinesterase hydrolysis",
    mnemonic:
      "guy in hoodie on 2nd floor closing hoodie, carbon fumes from smoker below",
    aliases: ["carbachol", "carbamylcholine", "miostat", "isopto carbachol"],
    drugClass: "Direct-acting cholinergic agonist (muscarinic + nicotinic)",
    mechanism:
      "Synthetic choline ester (carbamic acid ester) that directly activates both muscarinic AND nicotinic acetylcholine receptors. Highly resistant to acetylcholinesterase and butyrylcholinesterase (carbamic acid ester bond not efficiently hydrolyzed). In the eye: activates M3 on pupillary sphincter → miosis + ciliary muscle contraction → ↓ intraocular pressure by opening trabecular meshwork outflow.",
    indications: [
      "Glaucoma — topical ophthalmic to reduce intraocular pressure (miosis opens trabecular meshwork drainage)",
      "Intraoperative miosis — injected into anterior chamber during cataract surgery to constrict pupil",
      "Rarely: urinary retention (largely replaced by bethanechol for this use)",
    ],
    adverseEffects: [
      "Miosis (small pupil), accommodative spasm (difficulty focusing on distant objects)",
      "Brow ache, eye irritation, decreased night vision",
      "Systemic cholinergic effects if absorbed: salivation, lacrimation, urination, defecation, GI upset, emesis (SLUDGE)",
      "Bradycardia, bronchoconstriction (rare with topical ophthalmic use)",
    ],
    boardsPearls: [
      "Carbachol = muscarinic + nicotinic agonist; bethanechol = muscarinic only — both resist AChE",
      "Carbachol primarily used in ophthalmology; bethanechol primarily for urinary retention/ileus",
      "Direct agonists: bethanechol, carbachol, pilocarpine, methacholine — all are cholinomimetics",
      "Carbachol and bethanechol are choline esters resistant to AChE → longer duration than ACh",
      "Mnemonic for direct muscarinic agonists: 'Beth Can't Mop the Pile' — Bethanechol, Carbachol, Methacholine, Pilocarpine",
      "vs pilocarpine — also used for glaucoma (miosis); pilocarpine is a naturally occurring alkaloid, carbachol is synthetic",
    ],
  },
  {
    id: "celecoxib",
    name: "Celecoxib",
    etymology:
      "Cel- = selective + -ecox- = COX (cyclooxygenase) + -ib = inhibitor suffix — selective COX-2 inhibitor",
    mnemonic:
      "baseball player with CELEBRATE sign, since it avoids COX-1 inhibition",
    aliases: [
      "celecoxib",
      "celebrex",
      "cox-2 inhibitor",
      "cox2 inhibitor",
      "selective cox-2 inhibitor",
      "coxib",
    ],
    drugClass: "Selective COX-2 inhibitor (NSAID subclass)",
    mechanism:
      "Selectively inhibits cyclooxygenase-2 (COX-2), the inducible isoform upregulated at sites of inflammation → ↓ prostaglandin synthesis (PGE₂, PGI₂) at inflammatory sites. Spares COX-1 (constitutive isoform) → preserves gastric mucosal PGE₂ and platelet TXA₂ production. Does NOT inhibit platelet aggregation (no antiplatelet effect).",
    indications: [
      "Osteoarthritis and rheumatoid arthritis — anti-inflammatory with lower GI ulcer risk",
      "Acute pain, primary dysmenorrhea",
      "Familial adenomatous polyposis (FAP) adjunct — COX-2 drives adenoma growth via PGE₂",
      "Patients with high GI bleeding risk who need chronic NSAID therapy",
    ],
    adverseEffects: [
      "↑ Cardiovascular risk — MI, stroke, thrombotic events (COX-2 inhibition ↓ vascular PGI₂ without ↓ platelet TXA₂ → prothrombotic imbalance)",
      "Sulfonamide allergy cross-reactivity (celecoxib contains a sulfonamide moiety)",
      "Renal effects — ↓ renal PGE₂/PGI₂ → sodium retention, edema, ↓ GFR (same as non-selective NSAIDs)",
      "Lower but not zero GI risk — still can cause ulcers, especially with concurrent aspirin",
      "Hypertension exacerbation",
    ],
    boardsPearls: [
      "COX-1 = constitutive (stomach, platelets, kidneys); COX-2 = inducible (inflammation) — celecoxib spares COX-1",
      "Rofecoxib (Vioxx) withdrawn due to MI/stroke risk — celecoxib remains with cardiovascular black box warning",
      "Prothrombotic mechanism: COX-2 inhibition ↓ endothelial PGI₂ (vasodilator/antiplatelet) while COX-1-derived TXA₂ (platelet aggregation) is preserved → tips balance toward thrombosis",
      "GI-sparing advantage lost when combined with aspirin (aspirin inhibits COX-1 → GI protection lost)",
      "Celecoxib contains sulfonamide group — use with caution in sulfa allergy (though cross-reactivity is debated and rare)",
      "FAP adjunct: COX-2 → PGE₂ → adenoma proliferation; celecoxib ↓ polyp number (not first-line, adjunctive)",
    ],
  },
  {
    id: "tinidazole",
    name: "Tinidazole",
    etymology:
      "Chemical name derivative — 1-(2-ethylsulfonylethyl)-2-methyl-5-nitroimidazole; -azole = imidazole ring",
    aliases: ["tinidazole", "tindamax", "fasigyn"],
    drugClass: "Nitroimidazole antiprotozoal/antibacterial",
    mechanism:
      "Prodrug activated by reduction of its nitro group inside anaerobic/microaerophilic organisms → generates cytotoxic free radical intermediates that damage DNA → strand breakage → cell death. Same mechanism as metronidazole but longer half-life → allows single-dose or shorter-course treatment for many indications.",
    indications: [
      "Trichomoniasis — single 2g oral dose (alternative to metronidazole)",
      "Giardiasis — single 2g dose; often better tolerated than multi-day metronidazole",
      "Amebiasis — intestinal and amebic liver abscess (Entamoeba histolytica)",
      "Bacterial vaginosis (off-label alternative)",
      "Anaerobic bacterial infections (less commonly used than metronidazole for this)",
    ],
    adverseEffects: [
      "Metallic taste — very common",
      "Disulfiram-like reaction with alcohol (inhibits aldehyde dehydrogenase → acetaldehyde accumulation → flushing, nausea, vomiting, tachycardia)",
      "GI upset — nausea, anorexia, dyspepsia (generally better tolerated than metronidazole)",
      "Headache, dizziness",
      "Peripheral neuropathy with prolonged use (rare at standard courses)",
    ],
    boardsPearls: [
      "Tinidazole = same nitroimidazole class as metronidazole but longer t½ → single-dose regimens",
      "Avoid alcohol during and for 72 hours after tinidazole (disulfiram-like reaction) — vs 48h for metronidazole",
      "Better GI tolerability than metronidazole — preferred by some for Giardia/Trichomonas single-dose therapy",
      "Both tinidazole and metronidazole require anaerobic activation → selectively toxic to anaerobes and protozoa",
      "All nitroimidazoles: contraindicated in first trimester of pregnancy (teratogenic in animal studies, debated in humans)",
      "Treat sexual partners for Trichomonas regardless of symptoms",
    ],
  },
  {
    id: "macrolide",
    name: "Macrolide",
    etymology:
      "Greek makros = large + Latin -olide = lactone ring — antibiotics containing a large macrocyclic lactone ring (14-membered for erythromycin/clarithromycin, 15-membered azalide for azithromycin)",
    mnemonic: "Azeez Ansari holding a crow for maCROlide; birds A-Z",
    aliases: [
      "macrolide",
      "azithromycin",
      "erythromycin",
      "clarithromycin",
      "zithromax",
      "z-pack",
      "biaxin",
    ],
    drugClass:
      "Macrolide antibiotic (protein synthesis inhibitor — 50S ribosomal subunit)",
    mechanism:
      "Binds reversibly to the 23S rRNA of the 50S ribosomal subunit → blocks translocation step of bacterial protein synthesis (prevents movement of the ribosome along mRNA) → bacteriostatic at standard doses (bactericidal at high concentrations against select organisms like Strep). Also has immunomodulatory and anti-inflammatory properties (↓ neutrophil chemotaxis, ↓ cytokine production).",
    indications: [
      "Community-acquired pneumonia (CAP) — atypical coverage (Mycoplasma, Chlamydophila, Legionella); azithromycin ± β-lactam for outpatient CAP",
      "Pertussis (whooping cough) — azithromycin first-line for treatment AND post-exposure prophylaxis",
      "Chlamydial infections — azithromycin 1g single dose for urethritis/cervicitis (alternative to doxycycline)",
      "Neonatal chlamydial conjunctivitis — oral erythromycin × 14 days (systemic to prevent chlamydial pneumonia)",
      "MAC prophylaxis in AIDS (CD4 <50) — azithromycin",
      "H. pylori triple therapy — clarithromycin + amoxicillin + PPI",
      "Streptococcal pharyngitis — macrolide alternative in penicillin-allergic patients",
      "Gastroparesis — erythromycin acts as motilin receptor agonist → prokinetic",
    ],
    adverseEffects: [
      "QT prolongation → Torsades de Pointes (all macrolides, erythromycin most potent QT prolonger)",
      "GI disturbance — nausea, vomiting, diarrhea, abdominal pain (erythromycin worst due to motilin agonism)",
      "Hepatotoxicity — cholestatic hepatitis (erythromycin estolate especially)",
      "CYP450 inhibition (erythromycin and clarithromycin) — drug interactions with warfarin, statins, carbamazepine, theophylline, cyclosporine; azithromycin does NOT significantly inhibit CYP450",
      "Acute cholestatic hepatitis — erythromycin estolate",
      "Ototoxicity — reversible hearing loss at high doses (especially IV erythromycin)",
      "Pyloric stenosis risk in neonates — erythromycin in first 2 weeks of life associated with infantile hypertrophic pyloric stenosis (IHPS)",
    ],
    boardsPearls: [
      "50S inhibitors = macrolides, Chloramphenicol, Clindamycin, Linezolid (lincosamide) — 'Buy AT 50, CLose Christmastime Linens'",
      "Azithromycin = 15-membered azalide; longer half-life (tissue accumulation → 5-day Z-pack or single-dose regimens); minimal CYP450 inhibition",
      "Erythromycin = CYP3A4 inhibitor → ↑ levels of statins (rhabdomyolysis), warfarin (bleeding), theophylline (seizures), carbamazepine",
      "Erythromycin = motilin receptor agonist → used as prokinetic in gastroparesis; also causes GI side effects by same mechanism",
      "Macrolides cover atypicals (Mycoplasma, Chlamydophila, Legionella) — no cell wall → β-lactams useless",
      "QT prolongation risk → avoid combining macrolides with other QT-prolonging drugs (fluoroquinolones, antipsychotics, Class IA/III antiarrhythmics)",
      "Clarithromycin — part of H. pylori triple therapy; also CYP3A4 inhibitor",
      "Resistance mechanism: methylation of 23S rRNA (erm genes) → prevents macrolide binding; also efflux pumps (mef genes)",
    ],
  },
  {
    id: "fluoroquinolone",
    name: "Fluoroquinolone",
    etymology:
      "Latin fluor = flow (fluorine atom) + quinolone (from quinine + ketone) — synthetic antibiotics derived from nalidixic acid with a fluorine substituent at position 6 that dramatically broadens spectrum and tissue penetration",
    mnemonic:
      "flowers = fluoroquinolone; “fluoroquinolones hurt attachments to your bones” → tendons/cartilage.",
    aliases: [
      "fluoroquinolone",
      "quinolone",
      "ciprofloxacin",
      "cipro",
      "levofloxacin",
      "levaquin",
      "moxifloxacin",
      "avelox",
      "ofloxacin",
      "norfloxacin",
    ],
    drugClass:
      "Fluoroquinolone antibiotic (DNA gyrase / topoisomerase IV inhibitor)",
    mechanism:
      "Inhibits bacterial DNA gyrase (topoisomerase II — primary target in Gram-negatives) and topoisomerase IV (primary target in Gram-positives) → prevents DNA supercoiling, replication, and separation of daughter chromosomes → bactericidal. Concentration-dependent killing.",
    indications: [
      "Urinary tract infections — ciprofloxacin for complicated UTI/pyelonephritis (excellent urinary concentration)",
      "Community-acquired pneumonia — levofloxacin or moxifloxacin ('respiratory fluoroquinolones') cover S. pneumoniae + atypicals",
      "Gram-negative infections — broad Gram-negative coverage; ciprofloxacin for Pseudomonas (only oral anti-pseudomonal agent)",
      "Anthrax — ciprofloxacin first-line for Bacillus anthracis post-exposure prophylaxis and treatment",
      "Traveler's diarrhea — ciprofloxacin (though azithromycin preferred in some regions due to resistance)",
      "Prostatitis — excellent prostatic tissue penetration; ciprofloxacin or levofloxacin",
      "Osteomyelitis — ciprofloxacin for Gram-negative osteomyelitis (good bone penetration)",
      "GI infections — Salmonella bacteremia, Shigella (where susceptible)",
    ],
    adverseEffects: [
      "Tendinopathy / tendon rupture — especially Achilles tendon; risk increased with age >60, corticosteroid use, renal impairment; FDA black box warning",
      "QT prolongation → Torsades de Pointes (moxifloxacin worst; avoid with other QT-prolonging drugs)",
      "CNS effects — headache, dizziness, insomnia, seizures (lowers seizure threshold; avoid with theophylline/NSAIDs)",
      "Cartilage damage in growing children — contraindicated in children <18 years and pregnancy (damages developing cartilage in animal studies; exceptions for anthrax, cystic fibrosis Pseudomonas)",
      "Peripheral neuropathy — may be irreversible; FDA black box warning",
      "Aortic aneurysm/dissection — FDA warning; risk in elderly with cardiovascular risk factors",
      "C. difficile colitis — broad-spectrum disruption of gut flora",
      "Photosensitivity — sun-exposed skin rash",
      "Hepatotoxicity (rare but serious)",
    ],
    boardsPearls: [
      "DNA gyrase = target in Gram-negatives; topoisomerase IV = target in Gram-positives — fluoroquinolones hit both → broad spectrum",
      "Ciprofloxacin = only oral anti-pseudomonal antibiotic — high-yield for boards",
      "Respiratory FQs (levofloxacin, moxifloxacin) cover S. pneumoniae — ciprofloxacin does NOT reliably cover pneumococcus",
      "Tendon rupture (Achilles) — FDA black box; risk factors: elderly, steroids, renal failure, organ transplant",
      "Contraindicated in children <18 and pregnancy — cartilage toxicity in developing joints (exceptions: anthrax, CF)",
      "QT prolongation — moxifloxacin has greatest QT risk among FQs; avoid combining with macrolides, Class IA/III, antipsychotics",
      "Ciprofloxacin inhibits CYP1A2 → ↑ theophylline levels (seizure risk) and ↑ warfarin levels",
      "Resistance mechanism: mutations in DNA gyrase (gyrA/gyrB) or topoisomerase IV (parC/parE); also efflux pumps and decreased porin expression",
      "Anthrax post-exposure: ciprofloxacin or doxycycline × 60 days",
      "Mnemonic: fluoroquinolones hurt 'TENDons and CARTilage in PREGNANT children' → tendinopathy + cartilage damage + avoid in pregnancy/kids",
    ],
  },
  {
    id: "nitazoxanide",
    name: "Nitazoxanide",
    etymology:
      "Chemical name: nitro- (NO₂ group) + thiazolide (thiazole ring derivative) — a nitrothiazolyl-salicylamide antiparasitic/antiviral compound",
    aliases: ["nitazoxanide", "alinia", "ntz"],
    drugClass: "Antiparasitic / broad-spectrum anti-infective (thiazolide)",
    mechanism:
      "Inhibits pyruvate:ferredoxin oxidoreductase (PFOR) enzyme — an essential enzyme in anaerobic energy metabolism of protozoa and anaerobic bacteria. PFOR is not present in mammalian cells → selective toxicity. Also interferes with other electron transfer reactions in parasites. Additionally shows antiviral activity by interfering with viral hemagglutinin maturation (Influenza) and by stimulating host innate immune pathways (interferon-regulated genes).",
    indications: [
      "Cryptosporidium parvum diarrhea — FDA-approved; the ONLY effective drug for Cryptosporidium in immunocompetent patients",
      "Giardia lamblia — FDA-approved alternative to metronidazole",
      "Off-label: C. difficile infection (refractory cases), Norovirus in immunocompromised, Rotavirus, Influenza (adjunctive), Entamoeba histolytica, various helminths",
    ],
    adverseEffects: [
      "Generally well-tolerated with mild side effect profile",
      "GI symptoms — abdominal pain, nausea, diarrhea (mild)",
      "Yellow-green discoloration of sclera and urine — due to tizoxanide metabolite (benign, reversible; can alarm patients)",
      "Headache",
      "Highly protein-bound (>99%) — potential drug interactions via protein binding displacement",
    ],
    boardsPearls: [
      "Nitazoxanide = THE drug for Cryptosporidium diarrhea in immunocompetent patients — the only FDA-approved treatment",
      "Cryptosporidium in AIDS/immunocompromised — nitazoxanide has limited efficacy; best treatment is immune reconstitution with ART (restore CD4 >100)",
      "Giardia alternative — use when metronidazole fails or is contraindicated; same efficacy",
      "Mechanism: inhibits PFOR (pyruvate:ferredoxin oxidoreductase) — an anaerobic metabolic enzyme absent in humans → selective toxicity",
      "Yellow-green sclera/urine — harmless but distinctive; may appear on boards as an adverse effect identification question",
      "Available as oral suspension (pediatric formulation) — important for treating children with Cryptosporidium/Giardia",
      "Does NOT work for Cyclospora — TMP-SMX is the drug of choice for Cyclospora cayetanensis",
    ],
  },
  {
    id: "hydroxyurea",
    name: "Hydroxyurea",
    etymology:
      "Greek hydro- = water (hydroxyl group) + Latin urea = from Greek ouron = urine — a hydroxylated urea derivative that inhibits ribonucleotide reductase",
    aliases: ["hydroxyurea", "hydroxycarbamide", "droxia", "hydrea", "siklos"],
    drugClass:
      "Antineoplastic / disease-modifying agent (ribonucleotide reductase inhibitor)",
    mechanism:
      "Inhibits ribonucleotide reductase (RNR) — the enzyme that converts ribonucleotides to deoxyribonucleotides (required for DNA synthesis). Blocks S-phase of cell cycle → cytotoxic to rapidly dividing cells. In sickle cell disease: increases fetal hemoglobin (HbF) production by unclear mechanism (possibly via nitric oxide-mediated signaling, stress erythropoiesis, or epigenetic changes) → HbF inhibits HbS polymerization → reduces sickling.",
    indications: [
      "Sickle cell disease — mainstay disease-modifying therapy; ↑ HbF → ↓ vaso-occlusive crises, ↓ acute chest syndrome, ↓ transfusion need, ↓ mortality",
      "Chronic myelogenous leukemia (CML) — cytoreduction (largely replaced by imatinib but used for initial WBC lowering)",
      "Polycythemia vera — reduces erythrocytosis and thrombotic risk",
      "Essential thrombocythemia — reduces platelet count and thrombotic risk",
      "Myeloproliferative neoplasms — general cytoreductive agent",
      "Psoriasis (severe, refractory) — anti-proliferative effect on keratinocytes",
    ],
    adverseEffects: [
      "Myelosuppression — dose-limiting; neutropenia, anemia, thrombocytopenia; requires regular CBC monitoring",
      "Megaloblastic changes — impaired DNA synthesis (S-phase arrest) → macrocytic RBCs (MCV ↑); NOT from B12/folate deficiency",
      "GI symptoms — nausea, vomiting, diarrhea, mucositis",
      "Skin hyperpigmentation — darkening of nails, skin creases; melanonychia",
      "Leg ulcers — chronic use; more common in myeloproliferative disease setting",
      "Teratogenic — contraindicated in pregnancy; requires contraception during use",
      "Theoretical leukemogenicity — debated; long-term use may increase AML/MDS risk in myeloproliferative diseases (not clearly demonstrated in sickle cell)",
    ],
    boardsPearls: [
      "Hydroxyurea = #1 disease-modifying drug for sickle cell disease — ↑ HbF → ↓ HbS polymerization → fewer crises",
      "Mechanism in SCD: ↑ HbF (which does NOT sickle) → disrupts HbS polymer → red cells stay round longer",
      "Mechanism in cancer: inhibits ribonucleotide reductase → blocks dNTP synthesis → S-phase arrest → cytotoxic",
      "Myelosuppression is dose-limiting — must monitor CBC every 2–4 weeks during dose titration",
      "Macrocytic (↑ MCV) RBCs from hydroxyurea ≠ B12/folate deficiency — it's an expected pharmacologic effect of impaired DNA synthesis",
      "In SCD: reduces vaso-occlusive crises by ~50%, reduces ACS, reduces need for transfusions, improves survival",
      "Start hydroxyurea in SCD at age 9 months — NHLBI guidelines recommend offering to ALL infants with HbSS regardless of severity",
      "Also increases NO production and decreases WBC/platelet counts → less endothelial adhesion → less vaso-occlusion",
      "G6PD deficiency can coexist with sickle cell — both are prevalent in malaria-endemic regions; test before oxidative stress situations",
    ],
  },
  ...ADDITIONAL_STEP1_MNEMONIC_MEDICATIONS,
];

const medicationById = new Map(MEDICATIONS.map((m) => [m.id, m]));

export function getMedicationById(id: string): MedicationEntry | undefined {
  return medicationById.get(id);
}

export interface MedicationAliasMatch {
  alias: string;
  medicationId: string;
}

export function buildMedicationAliasIndex(): MedicationAliasMatch[] {
  const matches: Array<MedicationAliasMatch & { exactName: boolean }> = [];
  for (const medication of MEDICATIONS) {
    for (const alias of medication.aliases) {
      const normalizedAlias = alias.toLowerCase();
      matches.push({
        alias: normalizedAlias,
        medicationId: medication.id,
        exactName: normalizedAlias === medication.name.toLowerCase(),
      });
    }
  }
  return matches
    .sort((a, b) => {
      const lengthDifference = b.alias.length - a.alias.length;
      if (lengthDifference !== 0) return lengthDifference;
      return Number(b.exactName) - Number(a.exactName);
    })
    .map(({ alias, medicationId }) => ({ alias, medicationId }));
}
