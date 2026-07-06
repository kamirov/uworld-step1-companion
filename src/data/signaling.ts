export type SignalingType =
  | "Peptide hormone"
  | "Cytokine"
  | "Growth factor"
  | "Neurotransmitter"
  | "Second messenger"
  | "Signaling pathway"
  | "Gasotransmitter"
  | "Hormone"
  | "Metabolite"
  | "Vitamin";

export interface SignalingEntry {
  id: string;
  name: string;
  etymology: string;
  aliases: string[];
  type: SignalingType;
  source?: string;
  receptor?: string;
  function: string;
  mnemonic?: string;
  clinicalRelevance: string[];
  boardsPearls: string[];
  distinguishFrom?: string[];
  pediatrics?: string;
}

export const SIGNALING_MOLECULES: SignalingEntry[] = [
  {
    id: "bnp",
    name: "Brain natriuretic peptide (BNP)",
    etymology: "brain = discovery tissue + natrium = sodium + ouretikos = urine-promoting + peptide = small protein",
    aliases: [
      "brain natriuretic peptide",
      "b-type natriuretic peptide",
      "b type natriuretic peptide",
      "bnp",
      "nt-probnp",
      "nt probnp",
    ],
    type: "Peptide hormone",
    source: "Ventricular cardiomyocytes (released with myocardial stretch)",
    receptor: "Natriuretic peptide receptors (guanylyl cyclase–linked)",
    function:
      "Counter-regulatory hormone to RAAS: promotes natriuresis, diuresis, and vasodilation; reduces preload and afterload.",
    clinicalRelevance: [
      "↑ in heart failure (ventricular volume/pressure overload)",
      "Used to distinguish cardiac vs pulmonary dyspnea",
      "Guanylyl cyclase activation → ↑ cGMP",
    ],
    boardsPearls: [
      "Stretched ventricle releases BNP — not synthesized in the brain despite the name",
      "HF vignette: dyspnea + ↑ BNP/NT-proBNP + pulmonary edema",
      "ANP (atria) vs BNP (ventricles) — both natriuretic peptides",
    ],
    distinguishFrom: [
      "ANP — atrial stretch, not ventricular",
      "Aldosterone — retains Na⁺/water; BNP promotes natriuresis",
      "ADH — water retention; opposite effect on volume",
    ],
    pediatrics:
      "Congenital heart disease with volume overload can elevate BNP; interpret against age-specific norms when available.",
  },
  {
    id: "anp",
    name: "Atrial natriuretic peptide (ANP)",
    etymology: "atrium = heart chamber + natrium = sodium + ouretikos = urine-promoting + peptide = small protein",
    aliases: [
      "atrial natriuretic peptide",
      "anp",
      "atrial natriuretic factor",
      "anf",
    ],
    type: "Peptide hormone",
    source: "Atrial cardiomyocytes (released with atrial stretch/volume overload)",
    receptor: "Natriuretic peptide receptor A (NPR-A; guanylyl cyclase–linked)",
    function:
      "Counter-regulatory to RAAS and ADH: promotes natriuresis, diuresis, and vasodilation; lowers preload and inhibits renin and aldosterone secretion.",
    clinicalRelevance: [
      "↑ with hypervolemia, heart failure, and atrial stretch",
      "Guanylyl cyclase activation → ↑ cGMP → natriuresis",
      "Part of the natriuretic peptide system alongside BNP",
    ],
    boardsPearls: [
      "ANP from atria (stretch) vs BNP from ventricles (stretch)",
      "ANP → ↑ cGMP → natriuresis; opposes RAAS (↓ renin, ↓ aldosterone)",
      "Increased atrial pressure (e.g. mitral regurgitation, HF) → ↑ ANP",
    ],
    distinguishFrom: [
      "BNP — ventricular stretch; more commonly measured in HF workup",
      "Aldosterone — retains Na⁺/water; ANP promotes natriuresis",
      "ADH — water retention; ANP promotes diuresis",
    ],
    pediatrics:
      "Congenital heart disease with atrial volume overload can elevate ANP; neonatal fluid shifts may transiently affect natriuretic peptide levels.",
  },
  {
    id: "natriuretic-peptide",
    name: "Natriuretic Peptide",
    etymology:
      "Latin natrium = sodium + Greek ouretikos = promoting urine + peptos = digested (peptide)",
    aliases: [
      "natriuretic",
      "natriuretic peptide",
      "natriuretic hormone",
      "natriuretic factor",
      "natriuretic peptide system",
      "cardiac natriuretic peptide",
    ],
    type: "Peptide hormone",
    source:
      "Cardiac and vascular endocrine peptides — ANP from atrial myocytes (stretch), BNP from ventricular myocytes (stretch), CNP from endothelium (vasodilation, less renal emphasis on boards)",
    receptor:
      "Natriuretic peptide receptor A (NPR-A; guanylyl cyclase–linked) for ANP/BNP; NPR-B for CNP; NPR-C mediates clearance without guanylyl cyclase activity",
    function:
      "Counter-regulatory hormones to RAAS and ADH that promote natriuresis, diuresis, and vasodilation via guanylyl cyclase → ↑ cGMP → ↓ renin, ↓ aldosterone, and reduced preload/afterload in volume overload.",
    clinicalRelevance: [
      "Elevated BNP/NT-proBNP in heart failure — diagnostic and prognostic",
      "ANP/BNP rise with atrial/ventricular stretch (HF, hypervolemia, mitral regurgitation)",
      "Sacubitril (neprilysin inhibitor) + valsartan (ARNI) — ↑ circulating natriuretic peptides in HFrEF",
      "Neutral endopeptidase (neprilysin) degrades ANP/BNP",
    ],
    boardsPearls: [
      "Natriuretic peptides oppose RAAS — promote Na⁺/water excretion and vasodilation",
      "ANP = atria; BNP = ventricles (despite 'brain' in name)",
      "Receptor → guanylyl cyclase → cGMP → natriuresis (vs aldosterone retaining Na⁺)",
      "HF vignette: dyspnea + pulmonary edema + ↑ BNP/NT-proBNP",
      "vs natriuresis — physiologic process of ↑ urinary Na⁺ excretion; natriuretic peptides are hormones causing it",
      "vs ADH — retains water; natriuretic peptides promote diuresis/natriuresis",
    ],
    distinguishFrom: [
      "ANP — specific atrial natriuretic peptide; natriuretic peptide is the family",
      "BNP — specific ventricular natriuretic peptide; measured in HF workup",
      "Natriuresis — process of sodium excretion (also caused by diuretics), not the hormone",
      "Aldosterone — mineralocorticoid retaining Na⁺; opposed by natriuretic peptides",
      "Renin–angiotensin system — volume-retaining axis countered by natriuretic peptides",
      "Guanylyl cyclase — downstream enzyme activated by natriuretic peptide receptors",
    ],
    pediatrics:
      "Congenital heart disease with chronic volume overload can elevate natriuretic peptides; interpret BNP against age-specific norms when available.",
  },
  {
    id: "vitamin-d",
    name: "Vitamin D (25-hydroxycholecalciferol)",
    etymology: "vitamin = vital amine historical term + chole = bile + calciferol = calcium-carrying sterol",
    aliases: [
      "vitamin d",
      "vitamin d3",
      "cholecalciferol",
      "25-hydroxyvitamin d",
      "25-hydroxycholecalciferol",
      "25 oh vitamin d",
      "25 oh cholecalciferol",
      "calcidiol",
    ],
    type: "Vitamin",
    source:
      "Skin (UV → cholecalciferol/D3) and diet; hepatic 25-hydroxylation yields 25-OH vitamin D (storage form)",
    receptor: "Converted to active 1,25-(OH)₂D → binds intracellular vitamin D receptor (VDR)",
    function:
      "Prohormone for calcitriol: maintains Ca²⁺/phosphate homeostasis via intestinal absorption and bone mineralization after renal 1α-hydroxylation.",
    clinicalRelevance: [
      "Deficiency → rickets (children) / osteomalacia (adults), hypocalcemia, secondary hyperparathyroidism",
      "25-OH vitamin D is the standard lab measurement of vitamin D status",
      "Malabsorption, low sun exposure, CKD, and anticonvulsants increase deficiency risk",
    ],
    boardsPearls: [
      "Vitamin D pathway: D3 (skin/diet) → 25-OH (liver, storage) → 1,25-(OH)₂D (kidney, active)",
      "Measure 25-OH vitamin D for deficiency — not 1,25-(OH)₂D (unless CKD/granulomatous disease)",
      "Deficiency vignette: bone pain, leg bowing, ↑ ALP, low Ca²⁺/phosphate, ↑ PTH",
    ],
    distinguishFrom: [
      "1,25-dihydroxyvitamin D (calcitriol) — active hormone; measured in CKD and granulomatous disease",
      "PTH — raises serum Ca²⁺; vitamin D is upstream nutritional/hormonal partner",
    ],
    pediatrics:
      "Breastfed infants without supplementation at high risk for rickets; vitamin D 400 IU/day recommended; leg bowing and widened growth plates on X-ray.",
  },
  {
    id: "pth",
    name: "Parathyroid Hormone (PTH)",
    etymology: "Greek para = beside + thyreos = shield (thyroid) + hormon = excite/set in motion",
    aliases: [
      "pth",
      "parathyroid hormone",
      "parathormone",
      "parathyrin",
    ],
    type: "Peptide hormone",
    source: "Chief cells of the parathyroid glands (usually four glands on posterior thyroid)",
    receptor:
      "PTH1 receptor (Gs-coupled) on osteoblasts and renal tubular cells → ↑ cAMP; PTH-related peptide (PTHrP) uses same receptor family",
    function:
      "Raises serum calcium and lowers serum phosphate: stimulates osteoblast RANKL → osteoclast-mediated bone resorption; increases distal tubule calcium reabsorption and proximal phosphate excretion; stimulates renal 1α-hydroxylase → ↑ calcitriol and intestinal calcium absorption.",
    clinicalRelevance: [
      "Primary hyperparathyroidism — ↑ PTH + ↑ calcium (adenoma most common)",
      "Secondary hyperparathyroidism — ↑ PTH + ↓ calcium (vitamin D deficiency, CKD)",
      "Tertiary hyperparathyroidism — autonomous ↑ PTH after long secondary state (ESRD)",
      "Hypoparathyroidism — ↓ PTH + ↓ calcium + ↑ phosphate (post-thyroidectomy, DiGeorge)",
      "PTHrP from malignancy — ↑ calcium with suppressed PTH (humoral hypercalcemia of malignancy)",
    ],
    boardsPearls: [
      "↑ Ca + ↑ PTH → primary hyperparathyroidism (stones, bones, groans, psychiatric overtones moans)",
      "↓ Ca + ↑ PTH → secondary hyperparathyroidism (vitamin D deficiency, CKD)",
      "↓ Ca + ↓ PTH → hypoparathyroidism (tetany, Chvostek/Trousseau signs)",
      "↑ Ca + ↓ PTH → PTHrP or osteolytic malignancy — not primary hyperparathyroidism",
      "PTH ↑ bone resorption indirectly via osteoblast RANKL, not direct osteoclast receptor",
      "Magnesium deficiency can impair PTH secretion and cause functional hypoparathyroidism",
    ],
    distinguishFrom: [
      "Calcitonin — from thyroid C cells; lowers calcium; MTC tumor marker",
      "Calcitriol (1,25-dihydroxyvitamin D) — downstream effector increasing gut calcium absorption",
      "PTHrP — paraneoplastic peptide causing hypercalcemia with low PTH",
      "FGF23 — phosphatonin lowering phosphate; opposes vitamin D axis (not primary calcium hormone)",
    ],
    pediatrics:
      "Neonatal hypocalcemia with 22q11.2 deletion (DiGeorge) reflects hypoplastic parathyroids and ↓ PTH. Rickets drives secondary ↑ PTH from vitamin D deficiency. Familial hypocalciuric hypercalcemia mimics hyperparathyroidism with inappropriately normal/high PTH but benign course.",
  },
  {
    id: "thyrotropin",
    name: "Thyrotropin",
    etymology:
      "Greek thyreos = shield (thyroid) + tropos = turning + -in = protein — pituitary hormone that stimulates thyroid hormone synthesis and release",
    aliases: [
      "thyrotropin",
      "tsh",
      "thyroid-stimulating hormone",
      "thyroid stimulating hormone",
      "thyrotropic hormone",
      "pituitary thyrotropin",
    ],
    type: "Peptide hormone",
    source:
      "Anterior pituitary thyrotroph cells — secreted in pulsatile fashion; synthesis increased by TRH (hypothalamus) and decreased by negative feedback from T3/T4",
    receptor:
      "TSH receptor (TSHR) on thyroid follicular cells — Gs-coupled GPCR stimulating cAMP → iodide uptake, thyroglobulin synthesis, and T4/T3 release",
    function:
      "Stimulates thyroid follicular cells to take up iodide, synthesize and release thyroxine (T4) and triiodothyronine (T3); promotes thyroid growth (goiter when chronically elevated); primary regulator of thyroid axis under hypothalamic TRH control.",
    clinicalRelevance: [
      "Primary hypothyroidism — ↑ thyrotropin with ↓ free T4 (loss of negative feedback)",
      "Graves disease — ↓ thyrotropin with ↑ T4/T3 (unless TSH-secreting adenoma)",
      "TSH-secreting pituitary adenoma — inappropriately ↑ thyrotropin with ↑ thyroid hormones",
      "Thyrotropin (TSH) receptor–stimulating antibodies (TSI) mimic thyrotropin in Graves → hyperthyroidism",
      "Levothyroxine therapy — normalizes ↑ thyrotropin in hypothyroidism",
      "Neonatal thyrotropin screening — detects congenital hypothyroidism",
    ],
    boardsPearls: [
      "Thyrotropin = TSH — pituitary hormone acting on thyroid via TSH receptor",
      "Primary thyroid disease: thyrotropin and free T4 move inversely",
      "Subclinical hypothyroidism — ↑ thyrotropin, normal free T4",
      "Graves: ↓ thyrotropin + ↑ T4/T3; TSI stimulates TSH receptor (thyrotropin effect without pituitary TSH)",
      "TRH ↑ thyrotropin; T3/T4 negative feedback ↓ thyrotropin",
      "vs TRH — hypothalamic releasing hormone; thyrotropin is pituitary tropic hormone",
    ],
    distinguishFrom: [
      "TSH (lab measurement) — serum assay of thyrotropin concentration, not the hormone mechanism entry alone",
      "TRH — thyrotropin-releasing hormone from hypothalamus; stimulates thyrotropin release",
      "TSI (thyroid-stimulating immunoglobulin) — Graves autoantibody mimicking thyrotropin at TSH receptor",
      "Thyroid hormones (T4/T3) — products of thyroid gland stimulated by thyrotropin",
      "Thyroglobulin — storage protein in follicle lumen; tumor marker, not thyrotropin",
    ],
    pediatrics:
      "Neonatal thyrotropin screening detects congenital hypothyroidism — treat levothyroxine promptly to prevent intellectual disability. Central hypothyroidism shows low thyrotropin with low T4 — pituitary/hypothalamic disease.",
  },
  {
    id: "vitamin-k",
    name: "Vitamin K",
    etymology: "vitamin = vital amine historical term + K = Koagulation German spelling",
    aliases: [
      "vitamin k",
      "vitamin k1",
      "vitamin k2",
      "phylloquinone",
      "phytonadione",
      "menaquinone",
    ],
    type: "Vitamin",
    source:
      "K1 (phylloquinone) from leafy greens; K2 (menaquinone) from gut bacteria; stored poorly — requires regular intake",
    receptor:
      "Cofactor for γ-glutamyl carboxylase in hepatocyte ER — enables γ-carboxylation of glutamate residues on clotting factors",
    function:
      "Essential cofactor for hepatic synthesis of active vitamin K–dependent clotting factors (II, VII, IX, X) and anticoagulant proteins C and S.",
    clinicalRelevance: [
      "Deficiency → impaired γ-carboxylation → bleeding with ↑ PT (extrinsic pathway affected first)",
      "Neonatal hemorrhagic disease prevented by vitamin K injection at birth",
      "Warfarin inhibits vitamin K epoxide reductase → functional deficiency of factors II, VII, IX, X",
      "Broad-spectrum antibiotics can cause deficiency by killing gut K2-producing bacteria",
    ],
    boardsPearls: [
      "Vitamin K–dependent factors: 2, 7, 9, 10 and proteins C & S — warfarin mnemonic",
      "Warfarin inhibits vitamin K epoxide reductase — not direct factor destruction",
      "Neonates lack gut flora and breast milk is low in K — prophylactic IM vitamin K at birth",
      "Give vitamin K (phytonadione) to reverse warfarin in serious bleeding",
    ],
    distinguishFrom: [
      "Vitamin C — collagen synthesis, scurvy; not coagulation",
      "Calcium — cofactor in coagulation cascade on phospholipid surfaces, not γ-carboxylation",
      "Heparin — accelerates antithrombin; does not affect vitamin K synthesis",
    ],
    pediatrics:
      "Vitamin K deficiency bleeding (VKDB) in newborns — give IM vitamin K at birth; classic VKDB days 2–7, late VKDB weeks 2–12 in exclusively breastfed infants without prophylaxis.",
  },
  {
    id: "bile-acid",
    name: "Bile Acid",
    etymology: "Latin bilis = bile + acid = sour/proton-donating substance",
    aliases: [
      "bile acid",
      "bile salt",
      "cholic acid",
      "chenodeoxycholic acid",
      "taurocholate",
      "glycocholate",
    ],
    type: "Metabolite",
    source:
      "Hepatocytes synthesize primary bile acids from cholesterol; conjugated bile salts are secreted into bile and stored/concentrated in gallbladder",
    receptor:
      "Micellar detergent action in intestinal lumen; FXR/TGR5 signaling regulates bile acid and lipid metabolism",
    function:
      "Amphipathic cholesterol-derived molecules that emulsify dietary lipids, form micelles for fat and fat-soluble vitamin absorption, and undergo enterohepatic recirculation with terminal ileal reabsorption.",
    clinicalRelevance: [
      "Ileal disease or resection → bile acid malabsorption, watery diarrhea, fat malabsorption, and gallstone risk",
      "Bile acid sequestrants bind bile acids in gut → ↓ LDL but can worsen hypertriglyceridemia",
      "Cholestasis ↓ bile delivery to intestine → fat-soluble vitamin deficiency and steatorrhea",
      "Bile acids solubilize cholesterol; imbalance promotes cholesterol gallstones",
    ],
    boardsPearls: [
      "Bile acids come from cholesterol — major route for cholesterol elimination",
      "Conjugation with glycine/taurine makes bile salts more water soluble",
      "Terminal ileum reabsorbs bile acids; B12 also absorbed in ileum",
      "Micelles are required for vitamins A, D, E, K absorption",
      "Cholestyramine binds bile acids and interrupts enterohepatic recirculation",
    ],
    distinguishFrom: [
      "Bilirubin — heme breakdown pigment excreted in bile, not lipid detergent",
      "Pancreatic lipase — enzyme that digests triglycerides after bile emulsification",
      "Cholesterol — precursor and gallstone component, not itself a bile acid",
    ],
    pediatrics:
      "Biliary atresia or neonatal cholestasis can impair bile acid delivery, causing pale stools, conjugated hyperbilirubinemia, steatorrhea, and fat-soluble vitamin deficiency.",
  },
  {
    id: "active-vitamin-d",
    name: "1,25-Dihydroxycholecalciferol (calcitriol)",
    etymology: "di- = two + hydroxy = OH group + chole = bile + calci- = calcium + -triol = three alcohol groups",
    aliases: [
      "1,25-dihydroxycholecalciferol",
      "1,25-dihydroxyvitamin d",
      "1,25 dihydroxycholecalciferol",
      "1,25 dihydroxyvitamin d",
      "1,25-(oh)2d",
      "1,25 oh vitamin d",
      "calcitriol",
      "active vitamin d",
      "active vitamin d hormone",
    ],
    type: "Hormone",
    source: "Renal proximal tubule (1α-hydroxylation of 25-OH vitamin D)",
    receptor: "Intracellular vitamin D receptor (VDR) → nuclear transcription",
    function:
      "↑ intestinal Ca²⁺ and phosphate absorption; with PTH, mobilizes bone mineral; feedback inhibits PTH secretion.",
    clinicalRelevance: [
      "Chronic kidney disease → ↓ 1α-hydroxylase → secondary hyperparathyroidism",
      "Vitamin D deficiency → rickets/osteomalacia",
      "Hypercalcemia with granulomatous disease (macrophage 1α-hydroxylase)",
    ],
    boardsPearls: [
      "PTH ↑ → renal 1α-hydroxylase → ↑ calcitriol (unless CKD)",
      "25-OH vitamin D = storage form; 1,25-(OH)₂D = active hormone",
      "Sarcoidosis/histoplasmosis: extrarenal 1α-hydroxylase → hypercalcemia",
    ],
    distinguishFrom: [
      "25-hydroxyvitamin D — storage/measurement form, not active hormone",
      "PTH — raises serum Ca²⁺; calcitriol is downstream effector",
    ],
    pediatrics:
      "Rickets from vitamin D deficiency or CKD — leg bowing, widened growth plates; calcitriol replacement in renal osteodystrophy.",
  },
  {
    id: "fgf23",
    name: "FGF23",
    etymology: "FGF = fibroblast growth factor + 23 = member of FGF family",
    aliases: [
      "fgf23",
      "fgf-23",
      "fgf 23",
      "fibroblast growth factor 23",
      "fibroblast growth factor-23",
      "phosphatonin",
    ],
    type: "Growth factor",
    source:
      "Osteocytes and osteoblasts in bone; secretion ↑ with dietary phosphate load, calcitriol, and certain tumors (phosphaturic mesenchymal tumors)",
    receptor:
      "FGF receptor with Klotho co-receptor on renal proximal tubule → ↓ NaPi-IIa/IIc phosphate transporters, ↓ 1α-hydroxylase (CYP27B1), ↑ 24-hydroxylase (inactivates vitamin D)",
    function:
      "Phosphatonin hormone that lowers serum phosphate by increasing renal phosphate excretion and suppressing active vitamin D synthesis — central regulator of phosphate homeostasis opposing PTH/vitamin D axis on phosphate reabsorption.",
    mnemonic:
      "FGF23 flushes phosphate out and shuts off 1α-hydroxylase",
    clinicalRelevance: [
      "Tumor-induced osteomalacia — mesenchymal tumor secretes FGF23 → hypophosphatemia, phosphaturia, low calcitriol, osteomalacia",
      "X-linked hypophosphatemic rickets (PHEX mutation) — ↑ FGF23 activity → renal phosphate wasting",
      "Autosomal dominant hypophosphatemic rickets — FGF23 gain-of-function mutations",
      "Chronic kidney disease — early ↑ then dysregulated FGF23 contributes to mineral bone disorder",
    ],
    boardsPearls: [
      "FGF23 → renal phosphate wasting + ↓ 1α-hydroxylase → hypophosphatemia and low calcitriol",
      "Tumor-induced osteomalacia: adult hypophosphatemia + bone pain — think excess FGF23",
      "Opposes PTH on phosphate (PTH also wastes phosphate) but FGF23 suppresses vitamin D activation",
      "Requires Klotho co-receptor for renal FGF23 signaling",
      "vs PTH — PTH ↑ calcitriol; FGF23 ↓ calcitriol",
      "XLH rickets — phosphate wasting with normal calcium, low phosphate, ↑ ALP",
    ],
    distinguishFrom: [
      "PTH — ↑ 1α-hydroxylase and calcitriol; also increases phosphate excretion but different hormonal axis",
      "1α-Hydroxylase (CYP27B1) — enzyme activated by PTH; inhibited by FGF23",
      "Calcitriol — active vitamin D hormone downstream of 1α-hydroxylase, not the phosphatonin itself",
      "Phosphate — mineral regulated by FGF23, not the hormone",
    ],
    pediatrics:
      "X-linked hypophosphatemic rickets presents in childhood with bowing legs, short stature, and renal phosphate wasting with inappropriately normal/low calcitriol.",
  },
  {
    id: "peptide-growth-factors",
    name: "Peptide Growth Factor",
    etymology:
      "Greek peptos = digested + Latin factor = agent — secreted polypeptide signaling molecules that bind cell-surface receptors (often receptor tyrosine kinases) to regulate proliferation, differentiation, migration, and survival",
    aliases: [
      "peptide growth factor",
      "peptide growth factor family",
      "peptide growth factor families",
      "polypeptide growth factor",
      "growth factor peptide",
    ],
    type: "Growth factor",
    source:
      "Paracrine, autocrine, and endocrine secretion from epithelial cells, fibroblasts, platelets, endothelial cells, stromal cells, and tumors — examples include EGF, FGF, PDGF, VEGF, and TGF-β family ligands",
    receptor:
      "Most bind receptor tyrosine kinases (RTKs) — ligand-induced dimerization → autophosphorylation → Ras-MAPK, PI3K-Akt, and PLCγ cascades; some (TGF-β) use serine/threonine kinase receptors with Smad signaling",
    function:
      "Coordinate tissue repair, angiogenesis, embryonic patterning, hematopoiesis, and organ homeostasis — aberrant autocrine or constitutive signaling drives oncogenesis and fibrosis.",
    clinicalRelevance: [
      "Cancer — EGF/EGFR, VEGF, and FGF pathway hyperactivation in many carcinomas; targeted therapies (erlotinib, bevacizumab)",
      "Wound healing and angiogenesis — PDGF and VEGF recruit fibroblasts and endothelial cells",
      "Achondroplasia — constitutive FGFR3 signaling (FGF receptor) inhibits endochondral growth",
      "Pulmonary fibrosis — TGF-β drives fibroblast activation and collagen deposition",
      "Tumor-induced osteomalacia — FGF23 (endocrine FGF subset) causes renal phosphate wasting",
      "Growth hormone axis — GH is a peptide hormone; IGF-1 is downstream growth factor mediating many effects",
    ],
    boardsPearls: [
      "Peptide growth factors — secreted proteins binding mostly RTKs → MAPK and PI3K pathways",
      "EGF → EGFR/ErbB; FGF → FGFR (heparan sulfate cofactor); VEGF → VEGFR; PDGF → PDGFR",
      "Ligand binding → receptor dimerization → autophosphorylation → signal transduction",
      "Oncogene activation — constitutive RTK signaling (BCR-ABL, EGFR mutations, RAS)",
      "vs steroid hormones — lipophilic, intracellular/nuclear receptors, not peptide RTK ligands",
      "vs cytokines — overlap in function; growth factors emphasize mitogenesis/tissue remodeling",
      "TGF-β — peptide growth factor superfamily using Smad pathway, not classic RTK",
    ],
    distinguishFrom: [
      "Fibroblast growth factor — specific FGF family entry",
      "Vascular endothelial growth factor — angiogenesis-specialized growth factor",
      "Growth factor — umbrella category; peptide growth factor is polypeptide subset",
      "Cytokine — immune signaling peptides (ILs, IFNs); functional overlap but distinct context",
      "Peptide hormone — endocrine signaling (insulin, GH); many growth factors act paracrine",
      "Steroid hormone — lipophilic, nuclear receptor, not membrane RTK peptide ligand",
      "Second messenger — intracellular signal (cAMP), not extracellular growth factor",
    ],
    pediatrics:
      "FGFR3 mutations cause achondroplasia at birth. Pediatric cancers (neuroblastoma, medulloblastoma) may show growth factor pathway dysregulation. GH deficiency treated with recombinant GH works through IGF-1 growth factor axis.",
  },
  {
    id: "fibroblast-growth-factor",
    name: "Fibroblast Growth Factor",
    etymology:
      "Latin fibra = fiber + Greek blastos = germ/sprout + facere = make + factor = agent",
    aliases: [
      "fibroblast growth factor",
      "fibroblast growth factor family",
      "fgf",
      "fgf family",
      "fibroglast growth factor",
      "basic fibroblast growth factor",
      "fgf2",
      "fgf-2",
      "acidic fibroblast growth factor",
      "fgf1",
      "fgf-1",
      "keratinocyte growth factor",
      "fgf7",
      "fgf-7",
      "kgf",
    ],
    type: "Growth factor",
    source:
      "Fibroblasts, epithelial cells, osteoblasts, osteocytes, and many mesenchymal tissues secrete FGF ligands; embryonic signaling centers (apical ectodermal ridge, forebrain patterning centers) release morphogenic FGF gradients",
    receptor:
      "Fibroblast growth factor receptors (FGFR1–4) — receptor tyrosine kinases requiring heparan sulfate proteoglycan co-receptors for signaling",
    function:
      "Large family of mitogenic and morphogenic peptides regulating angiogenesis, wound healing, limb bud outgrowth, forebrain patterning, alveolar repair, and phosphate homeostasis (FGF23 subset); paracrine and endocrine signaling through FGFR activation and downstream MAPK/PI3K pathways.",
    clinicalRelevance: [
      "Achondroplasia — constitutive activation of FGFR3 inhibits chondrocyte proliferation → short limbs",
      "Thanatophoric dysplasia — severe FGFR3 gain-of-function skeletal dysplasia",
      "Tumor-induced osteomalacia — mesenchymal tumors secrete FGF23 → renal phosphate wasting",
      "Pulmonary fibrosis and bronchial repair — FGF signaling in epithelial/mesenchymal crosstalk",
      "Cancer — aberrant FGF/FGFR signaling promotes angiogenesis and growth in some tumors",
    ],
    boardsPearls: [
      "FGF family — binds FGFR tyrosine kinase receptors with heparan sulfate cofactor",
      "Limb development — FGF gradient from apical ectodermal ridge drives proximodistal outgrowth",
      "Achondroplasia — FGFR3 gain-of-function (most common dwarfism); thanatophoric dysplasia more severe",
      "FGF23 — phosphatonin; tumor-induced osteomalacia and XLH rickets (separate FGF23 entry)",
      "vs EGF — EGF family uses EGFR; FGF uses FGFR",
      "Forebrain development — FGF signaling from anterior neural ridge patterning centers",
    ],
    distinguishFrom: [
      "FGF23 — specific phosphatonin hormone regulating phosphate and vitamin D; subset of FGF family with endocrine function",
      "EGF — epidermal growth factor family signaling through EGFR/ErbB",
      "VEGF — vascular endothelial growth factor; angiogenesis specialist",
      "TGF-β — growth factor superfamily with distinct receptors and Smad signaling",
      "PDGF — platelet-derived growth factor for mesenchymal proliferation and wound repair",
    ],
    pediatrics:
      "Achondroplasia presents at birth with rhizomelic shortening and macrocephaly; FGFR3 testing confirms. XLH rickets from excess FGF23 activity causes childhood bowing and phosphate wasting.",
  },
  {
    id: "vascular-endothelial-growth-factor",
    name: "Vascular Endothelial Growth Factor (VEGF)",
    etymology:
      "Latin vas = vessel + endothelium = inner lining + growth + factor — secreted glycoprotein driving angiogenesis and vascular permeability",
    aliases: [
      "vascular endothelial growth factor",
      "vegf",
      "vegf-a",
      "vegf a",
      "vascular permeability factor",
      "vpf",
    ],
    type: "Growth factor / cytokine",
    source:
      "Hypoxic tissues (via HIF-1α), tumor cells, macrophages, platelets, and pericytes secrete VEGF; renal clear cell carcinoma overproduces VEGF when VHL tumor suppressor is lost",
    receptor:
      "VEGF receptors VEGFR-1 (Flt-1) and VEGFR-2 (KDR/Flk-1) — receptor tyrosine kinases on endothelial cells; VEGFR-2 is primary mediator of angiogenic signaling",
    function:
      "Potent stimulus for endothelial cell proliferation, migration, and survival — promotes angiogenesis (sprouting of new vessels from existing vasculature) and increases vascular permeability; essential for embryonic vasculogenesis/angiogenesis, wound healing, corpus luteum formation, and pathologic tumor neovascularization.",
    clinicalRelevance: [
      "Solid tumors secrete VEGF — angiogenesis required for tumor growth beyond ~1–2 mm³",
      "Renal cell carcinoma — VHL loss → constitutive HIF → ↑ VEGF (clear cell histology)",
      "Wet (neovascular) age-related macular degeneration — choroidal neovascularization",
      "Proliferative diabetic retinopathy — pathologic retinal neovascularization",
      "Anti-VEGF therapy — bevacizumab (mAb), ranibizumab, aflibercept (VEGF trap) in cancer and retinal disease",
      "VEGF TKIs — sorafenib, sunitinib inhibit VEGFR signaling in RCC and other malignancies",
      "Preeclampsia — altered placental VEGF/PlGF signaling contributes to endothelial dysfunction",
    ],
    boardsPearls: [
      "VEGF = key pro-angiogenic factor; HIF-1α ↑ VEGF transcription in hypoxia",
      "VHL tumor suppressor mutation → HIF stabilization → ↑ VEGF in clear cell RCC",
      "Bevacizumab — anti-VEGF monoclonal antibody for metastatic CRC, RCC, etc.",
      "Intraocular anti-VEGF (ranibizumab) — wet AMD and diabetic macular edema",
      "Tumors need angiogenesis for growth — anti-angiogenic therapy rationale",
      "VEGF increases vascular permeability — protein-rich exudates in inflammation/tumors",
      "vs PDGF — mesenchymal/SMC proliferation; VEGF is endothelial/angiogenesis specialist",
      "vs angiogenesis (process) — VEGF is the mediator, not the process itself",
    ],
    distinguishFrom: [
      "Angiogenesis — physiologic/pathologic process; VEGF is a key driver",
      "PDGF — platelet-derived growth factor; smooth muscle and fibroblast mitogen",
      "FGF — fibroblast growth factor family; broader morphogenesis and repair",
      "Erythropoietin — hematopoietic growth factor, not angiogenic endothelial mitogen",
      "HIF-1α — transcription factor upregulating VEGF in hypoxia, not the growth factor itself",
      "Vasoactive intestinal peptide (VIP) — unrelated neuropeptide despite 'vascular' in name",
    ],
    pediatrics:
      "Retinopathy of prematurity involves dysregulated retinal angiogenesis from relative hyperoxia/hypoxia — distinct from VEGF-driven adult wet AMD but same pathway biology. Infantile hemangiomas show prolific endothelial proliferation in early infancy.",
  },
  {
    id: "gaba",
    name: "Gamma-aminobutyric acid (GABA)",
    etymology: "gamma = third carbon position + amino = nitrogen group + butyric = butter acid + acid = proton donor",
    aliases: [
      "gamma-aminobutyric acid",
      "gamma aminobutyric acid",
      "gaba",
    ],
    type: "Neurotransmitter",
    source: "GABAergic interneurons (synthesized from glutamate via GAD)",
    receptor: "GABA-A (Cl⁻ channel) and GABA-B (Gi-coupled)",
    function:
      "Primary inhibitory neurotransmitter in the CNS; hyperpolarizes postsynaptic neurons via Cl⁻ influx (GABA-A).",
    clinicalRelevance: [
      "Benzodiazepines and barbiturates potentiate GABA-A",
      "↓ GABAergic tone in anxiety and epilepsy",
      "GABA cannot cross BBB — peripheral GABA supplements ineffective for CNS",
    ],
    boardsPearls: [
      "Benzo + barbiturate MOA: enhance GABA-A → ↑ Cl⁻ conductance",
      "Alcohol withdrawal: ↓ GABA / ↑ glutamate → seizures, DTs",
      "Vigabatrin inhibits GABA breakdown; tiagabine blocks GABA reuptake",
    ],
    distinguishFrom: [
      "Glutamate — primary excitatory neurotransmitter",
      "Glycine — inhibitory, especially in spinal cord",
    ],
    pediatrics:
      "Neonatal seizures may involve GABAergic immaturity; phenobarbital enhances GABA-A in neonatal epilepsy.",
  },
  {
    id: "glutamate",
    name: "Glutamate",
    etymology:
      "Latin gluten = glue + -ate = chemical anion form — principal excitatory CNS neurotransmitter",
    aliases: [
      "glutamate neurotransmitter",
      "cns glutamate",
      "synaptic glutamate",
      "excitatory neurotransmitter glutamate",
      "excitatory amino acid neurotransmitter",
      "l-glutamate neurotransmitter",
      "glutamatergic neurotransmission",
      "glutamatergic signaling",
    ],
    type: "Neurotransmitter",
    source:
      "Glutamatergic projection neurons and local circuit neurons throughout the CNS; synthesized from α-ketoglutarate or recycled via glutamine–glutamate cycle with astrocytes; stored in synaptic vesicles and released by Ca²⁺-dependent exocytosis",
    receptor:
      "Ionotropic glutamate receptors — NMDA (glutamate + glycine co-agonists, voltage-dependent Mg²⁺ block, Ca²⁺ permeable), AMPA (fast EPSC), kainate; metabotropic glutamate receptors (mGluR, GPCR-linked modulators)",
    function:
      "Primary excitatory neurotransmitter in the CNS — depolarizes postsynaptic neurons via cation influx; NMDA receptor activation (requires glutamate, glycine, and depolarization) mediates synaptic plasticity (LTP) and learning; excess extracellular glutamate causes excitotoxic neuronal injury when uptake fails.",
    clinicalRelevance: [
      "Ischemic stroke and hypoxic-ischemic encephalopathy — impaired astrocytic EAAT uptake → glutamate accumulation → NMDA/AMPA excitotoxicity",
      "Status epilepticus — sustained glutamatergic firing → Ca²⁺ overload and neuronal loss",
      "Memantine — blocks pathologic NMDA receptor activity downstream of glutamate excess in Alzheimer disease",
      "Alcohol withdrawal — chronic NMDA inhibition unmasked → relative glutamate excitotoxicity and seizures",
      "Anti-NMDA receptor encephalitis — autoantibodies reduce functional NMDA signaling despite glutamate presence",
      "Riluzole in ALS — ↓ presynaptic glutamate release (among other mechanisms)",
    ],
    boardsPearls: [
      "Glutamate = main excitatory CNS neurotransmitter; GABA = main inhibitory (synthesized from glutamate via GAD)",
      "Glutamate binds NMDA, AMPA, and kainate ionotropic receptors — NMDA requires glycine co-agonist + depolarization",
      "Astrocytes clear synaptic glutamate via EAAT transporters — failure → excitotoxicity",
      "vs glutamic acid metabolism — same molecule; this entry is synaptic/neurotransmitter focus (see metabolism entry for amino acid pathways)",
      "Alcohol/benzo withdrawal — ↓ inhibition + unmasked glutamate → seizures",
      "Ketamine/PCP — NMDA receptor antagonists block glutamate signaling at NMDA subtype",
    ],
    distinguishFrom: [
      "GABA — inhibitory neurotransmitter derived from glutamate via glutamate decarboxylase (GAD)",
      "Glycine — co-agonist at NMDA receptor; separate inhibitory transmitter at spinal cord glycine receptors",
      "Glutamine — astrocytic storage/transport form; converted to glutamate by glutaminase",
      "NMDA receptor — ion channel protein that binds glutamate; not the neurotransmitter itself",
      "Monosodium glutamate (MSG) — dietary flavoring; not synaptic neurotransmitter physiology",
      "Glutamic acid (metabolism) — amino acid hub for transamination and urea cycle; overlapping molecule, metabolic context",
    ],
    pediatrics:
      "Immature brain is vulnerable to glutamate excitotoxicity in perinatal hypoxia-ischemia; therapeutic hypothermia reduces secondary glutamate-mediated injury. Neonatal GABA/glutamate balance differs from adult — GABA can be depolarizing early in development.",
  },
  {
    id: "neurotransmitter",
    name: "Neurotransmitter",
    etymology: "Greek neuron = nerve + Latin transmittere = to send across",
    aliases: [
      "neurotransmitter",
      "chemical neurotransmitter",
      "synaptic transmitter",
    ],
    type: "Neurotransmitter",
    source:
      "Synthesized in presynaptic neurons (or imported, e.g., platelet serotonin), stored in synaptic vesicles, released by Ca²⁺-dependent exocytosis at chemical synapses; also released from some glia and peripheral endocrine-like cells",
    receptor:
      "Postsynaptic ligand-gated ion channels (ionotropic) or GPCRs (metabotropic); termination via reuptake transporters, enzymatic degradation, or diffusion",
    function:
      "Chemical messengers bridging presynaptic and postsynaptic cells to excite, inhibit, or modulate target neurons, muscle, or glands. Major classes: amino acids (glutamate, GABA, glycine), biogenic amines (dopamine, norepinephrine, serotonin, histamine), acetylcholine, peptides, and gasotransmitters (NO).",
    clinicalRelevance: [
      "SSRIs block serotonin reuptake; SNRIs block serotonin and norepinephrine reuptake",
      "MAO inhibitors and COMT inhibitors prolong catecholamine/serotonin signaling",
      "Benzodiazepines potentiate GABA-A; organophosphates inhibit AChE → excess acetylcholine",
      "Parkinson disease — dopamine deficiency in substantia nigra; L-DOPA replaces dopamine precursor",
      "Myasthenia gravis — antibodies to nicotinic ACh receptors at neuromuscular junction",
      "Serotonin syndrome — excess serotonergic signaling (hyperthermia, clonus, autonomic instability)",
    ],
    boardsPearls: [
      "Life cycle: synthesis → vesicular storage → Ca²⁺-triggered release → receptor binding → termination (reuptake or degradation)",
      "Excitatory: glutamate (CNS); inhibitory: GABA (CNS), glycine (spinal cord)",
      "Biogenic amines derived from amino acids: Trp → serotonin; Tyr → dopamine/NE/Epi; His → histamine",
      "Acetylcholine — nicotinic (ion channel) vs muscarinic (GPCR) receptors",
      "vs hormone — neurotransmitters act across synapses at short range; hormones often endocrine and systemic",
      "vs neuromodulator — neurotransmitters cause fast direct postsynaptic potentials; neuromodulators tune circuit excitability",
    ],
    distinguishFrom: [
      "Hormone — endocrine signaling, often systemic; overlap exists (epinephrine acts as both)",
      "Cytokine — immune/inflammatory signaling proteins, not primary synaptic transmitters",
      "Second messenger — intracellular signaling molecule downstream of receptors (cAMP, IP3, Ca²⁺)",
      "Neuromodulator — alters efficacy of other transmitters over broader regions and slower time course",
      "Receptor — protein that binds transmitter; not the signaling molecule itself",
    ],
    pediatrics:
      "Neonatal neurologic immaturity shifts excitatory-inhibitory balance (GABA can be depolarizing early); neurotransmitter pathway defects (e.g., BH₄ deficiency) cause seizures and dystonia in infancy.",
  },
  {
    id: "cytokine",
    name: "Cytokine",
    etymology: "Greek kytos = cell + kinein = move; cell-moving signal",
    aliases: ["cytokine", "cytokines"],
    type: "Cytokine",
    source:
      "Secreted by immune and stromal cells — macrophages, dendritic cells, T and B lymphocytes, endothelial cells, fibroblasts, mast cells",
    receptor:
      "Cytokine receptors (often JAK-STAT pathway); TNF-family receptors activate NF-κB; chemokine receptors (GPCRs) guide leukocyte migration",
    function:
      "Short-range or paracrine signaling proteins coordinating innate and adaptive immunity, inflammation, hematopoiesis, and tissue repair. Major families: interleukins (IL-), interferons (IFN-), tumor necrosis factor (TNF), and chemokines.",
    clinicalRelevance: [
      "Pro-inflammatory cytokines (IL-1, IL-6, TNF-α) drive fever, sepsis, and acute-phase response",
      "Cytokine storm / cytokine release syndrome — excessive systemic cytokines (sepsis, CAR-T therapy, COVID-19, HLH)",
      "Anti-TNF biologics (infliximab, adalimumab, etanercept) — RA, IBD, psoriasis",
      "IL-1 blockade (anakinra) — autoinflammatory syndromes; IL-6 inhibitors (tocilizumab) — cytokine storm, RA",
      "Corticosteroids broadly suppress cytokine gene transcription",
    ],
    boardsPearls: [
      "Interleukins — between leukocytes; interferons — antiviral/immunomodulatory; TNF — inflammation and cachexia; chemokines — chemotaxis",
      "Endogenous pyrogens: IL-1, IL-6, TNF-α → PGE₂ in hypothalamus → fever",
      "Th1 cytokines: IFN-γ, IL-12 (intracellular pathogens); Th2: IL-4, IL-5, IL-13 (allergy, helminths)",
      "JAK-STAT is the dominant cytokine signaling pathway — many biologics target cytokines or their receptors",
      "vs chemokine — cytokine is broader; chemokines specifically direct leukocyte trafficking (e.g., IL-8/CXCL8)",
    ],
    distinguishFrom: [
      "Hormone — typically endocrine, distant targets, classic glands (insulin, cortisol); overlap exists (e.g., IL-6 as hepatic acute-phase signal)",
      "Growth factor — PDGF, EGF, VEGF; emphasize mitogenesis/repair; categories overlap (TGF-β is both)",
      "Complement proteins — cascade opsonization/lysis, not cytokine signaling mediators",
      "JAK-STAT pathway — intracellular signaling cascade downstream of many cytokine receptors",
    ],
    pediatrics:
      "Hemophagocytic lymphohistiocytosis (HLH) — uncontrolled macrophage activation and cytokine storm in children; MIS-C post-COVID also cytokine-driven.",
  },
  {
    id: "interleukins",
    name: "Interleukin",
    etymology:
      "Latin inter = between + leukocytes = white cells — cytokine family historically named for signaling between leukocytes; numbered IL-1 through IL-38 with diverse immune, inflammatory, and hematopoietic roles",
    aliases: [
      "interleukin",
      "interleukin family",
      "interleukin families",
      "il cytokine",
      "il family",
      "il families",
      "interleukin cytokine",
    ],
    type: "Cytokine",
    source:
      "Secreted primarily by leukocytes and stromal cells — macrophages, dendritic cells, T helper subsets (Th1, Th2, Th17, Treg), B cells, NK cells, endothelial cells",
    receptor:
      "Interleukin receptors — often JAK-STAT coupled (type I/II cytokine receptors); some use common γ-chain (IL-2, IL-4, IL-7, IL-9, IL-15, IL-21)",
    function:
      "Major cytokine family coordinating innate and adaptive immunity — pro-inflammatory (IL-1, IL-6, TNF-α adjacent), T-cell growth (IL-2), Th1 polarization (IL-12), Th2/allergy (IL-4, IL-5, IL-13), Th17/autoimmunity (IL-17, IL-23), anti-inflammatory (IL-10), chemotaxis (IL-8/CXCL8), and hematopoiesis (IL-3, IL-7, IL-11).",
    mnemonic:
      "IL-1/6/TNF = fever trio; IL-2 = T-cell growth; IL-4/13 = IgE/Th2; IL-5 = eosinophils; IL-8 = neutrophils; IL-10 = brakes inflammation; IL-12 = Th1/IFN-γ; IL-17/23 = Th17/psoriasis drugs",
    clinicalRelevance: [
      "Endogenous pyrogens — IL-1, IL-6 (with TNF-α) drive fever via hypothalamic PGE₂",
      "Anakinra — IL-1 receptor antagonist for autoinflammatory disease",
      "Tocilizumab — IL-6 receptor blockade in RA and cytokine storm",
      "Aldesleukin (IL-2) — renal cell carcinoma, melanoma immunotherapy",
      "Omalizumab — anti-IgE (downstream of IL-4/IL-13 Th2 axis)",
      "Secukinumab/ixekizumab — anti-IL-17A in psoriasis",
      "Ustekinumab — anti-IL-12/IL-23 p40 in psoriasis and IBD",
      "Dupilumab — IL-4Rα blockade (IL-4 and IL-13) in atopic dermatitis and asthma",
    ],
    boardsPearls: [
      "Interleukins = IL-numbered cytokines between leukocytes — subset of broader cytokine family",
      "IL-1 — fever, acute inflammation; anakinra blocks IL-1 receptor",
      "IL-2 — T-cell proliferation; aldesleukin therapy; common γ-chain signaling",
      "IL-4 & IL-13 — Th2, IgE class switching, allergy; dupilumab blocks IL-4Rα",
      "IL-5 — eosinophil growth/activation; mepolizumab (anti-IL-5) in severe eosinophilic asthma",
      "IL-6 — acute-phase response, fever; tocilizumab anti-IL-6R",
      "IL-8 (CXCL8) — neutrophil chemotaxis (chemokine despite IL name)",
      "IL-10 — anti-inflammatory Treg/Th2 cytokine",
      "IL-12 & IL-23 — share p40 subunit; ustekinumab targets p40; IL-12 drives Th1, IL-23 maintains Th17",
      "IL-17 — Th17 effector; secukinumab in psoriasis",
      "vs interferons — antiviral IFNs separate family; vs TNF — not numbered IL but cytokine",
      "JAK-STAT — dominant pathway for many interleukin receptors",
    ],
    distinguishFrom: [
      "Cytokine — broader family including interleukins, interferons, TNF, chemokines",
      "Chemokine — primarily chemotactic (IL-8/CXCL8 is both)",
      "Interferons — IFN-α/β/γ antiviral/immunomodulatory; not IL-numbered",
      "TNF-α — major inflammatory cytokine; TNF-family not interleukin despite overlap",
      "Growth factors — EGF, PDGF emphasize mitogenesis; some overlap (IL-3 hematopoiesis)",
      "Individual interleukin entries — IL-1, IL-2, etc. are specific members; interleukins is the family",
    ],
    pediatrics:
      "HLH and MIS-C involve excessive IL-1/IL-6 signaling in children. JAK3 deficiency on common γ-chain IL receptors causes X-linked SCID. Severe eosinophilic asthma may use anti-IL-5 biologics in pediatrics.",
  },
  {
    id: "jak-stat",
    name: "JAK-STAT Pathway",
    etymology: "JAK = Janus kinase + STAT = signal transducer and activator of transcription",
    aliases: [
      "jak-stat",
      "jak stat",
      "jakstat",
      "jak/stat",
      "jak-stat pathway",
      "jak stat pathway",
      "jak-stat signaling",
      "jak stat signaling",
      "janus kinase stat pathway",
      "janus kinase-stat pathway",
    ],
    type: "Signaling pathway",
    source:
      "Activated by cytokine and some hormone/growth factor receptors lacking intrinsic kinase activity — ligand binding induces receptor dimerization/oligomerization and brings receptor-associated JAK kinases into proximity",
    receptor:
      "Type I/II cytokine receptors and related receptors with cytoplasmic JAKs (JAK1, JAK2, JAK3, TYK2); common γ-chain cytokine receptors use JAK3",
    function:
      "Canonical cascade: ligand → receptor-JAK activation → JAK transphosphorylation → STAT recruitment and phosphorylation → STAT dimerization → nuclear translocation → transcription of cytokine-responsive genes (immune activation, proliferation, acute-phase response, hematopoiesis).",
    clinicalRelevance: [
      "Dominant downstream pathway for many interleukins, interferons, erythropoietin, prolactin, and growth hormone",
      "JAK inhibitors (tofacitinib, baricitinib, upadacitinib) — rheumatoid arthritis, psoriatic arthritis, IBD; block STAT phosphorylation",
      "Ruxolitinib (JAK1/JAK2 inhibitor) — myelofibrosis and polycythemia vera with JAK2 V617F",
      "JAK2 V617F activating mutation — polycythemia vera, essential thrombocythemia, primary myelofibrosis (MPNs)",
      "STAT3 loss-of-function — autosomal dominant hyper-IgE syndrome (Job syndrome)",
      "JAK3 deficiency — X-linked severe combined immunodeficiency (common γ-chain cytokine signaling failure)",
    ],
    boardsPearls: [
      "Steps: cytokine binds → JAK activation → STAT phosphorylation → STAT dimer → nucleus → gene transcription",
      "IL-6 → JAK → STAT3 (acute-phase proteins, fever); IL-4 → STAT6 (Th2, IgE); IFN-γ → STAT1 (Th1, macrophage activation); EPO → JAK2 → STAT5 (erythropoiesis)",
      "JAK2 V617F = classic MPN driver — think PV when polycythemia + low EPO + JAK2 mutation",
      "Hyper-IgE syndrome: STAT3 mutation → ↑ IgE, eczema, recurrent staph abscesses, retained primary teeth",
      "JAK3 on common γ-chain — IL-2/IL-4/IL-7/IL-9/IL-15/IL-21 receptors; JAK3 defect = X-linked SCID",
      "vs NF-κB — TNF receptor pathway; vs MAPK — many growth factor RTKs; vs cAMP — GPCR second messenger",
    ],
    distinguishFrom: [
      "NF-κB pathway — TNF-family receptors, IκB degradation; overlaps in inflammation but distinct kinases",
      "MAPK/ERK pathway — many receptor tyrosine kinases and growth factors; Ras-Raf-MEK-ERK cascade",
      "cAMP/PKA pathway — GPCR–adenylyl cyclase second messenger (β-adrenergic, glucagon, PTH)",
      "Smad/TGF-β pathway — serine/threonine receptor kinases phosphorylate Smad transcription factors",
      "PI3K/Akt pathway — often parallel to MAPK from RTKs; cell survival and metabolism",
    ],
    pediatrics:
      "X-linked SCID from JAK3 or common γ-chain defects abolishes multiple cytokine JAK-STAT signals. Hyper-IgE (STAT3) presents in childhood with eczema and staph abscesses. JAK inhibitors used cautiously in pediatric autoimmune disease; ruxolitinib in pediatric MPNs per specialist guidance.",
  },
  {
    id: "nf-kb",
    name: "NF-κB (Nuclear Factor Kappa B)",
    etymology: "NF = nuclear factor + Greek kappa = letter K + B = B-cell enhancer binding",
    aliases: [
      "nf-kb",
      "nf kb",
      "nfκb",
      "nf-κb",
      "nf κb",
      "nuclear factor kappa b",
      "nuclear factor kappa-b",
      "nuclear factor-kappa b",
      "nuclear factor-kappa-b",
      "nuclear factor κb",
      "rel/nfkappa b",
      "rel/nuclear factor kappa b",
    ],
    type: "Signaling pathway",
    source:
      "Activated downstream of innate PRRs (TLRs via MyD88/TRIF), pro-inflammatory cytokine receptors (TNF-R, IL-1R), CD40, some antigen receptors, and cellular stress — convergent hub for inflammatory gene transcription",
    receptor:
      "Multiple upstream pathways: TLRs → MyD88/IRAK4/TRAF6 or TRIF; TNF-R1 → TRADD/RIP/TRAF2; IL-1R → MyD88; BCR/TCR co-stimulation and CD40 in lymphocytes; IKK complex (IKKα, IKKβ, NEMO/IKKγ) phosphorylates IκB",
    function:
      "Master pro-inflammatory transcription factor. Resting NF-κB (classically p50/p65 RelA heterodimer) is sequestered in the cytoplasm bound to IκB inhibitor. Stimulus → IKK activation → IκB phosphorylation and proteasomal degradation → NF-κB translocates to nucleus → transcription of cytokines (TNF, IL-1, IL-6), chemokines, adhesion molecules (ICAM, VCAM, E-selectin), COX-2, iNOS, and survival genes.",
    clinicalRelevance: [
      "Central to endotoxic shock — LPS → TLR4 → NF-κB → cytokine storm (TNF-α, IL-1, IL-6)",
      "Drives chronic inflammation in RA, IBD, and psoriasis — upstream of many anti-TNF/IL-1/IL-6 targets",
      "Constitutive NF-κB activation in some lymphomas (e.g., MALT lymphoma with BCL10/MALT1/CARD11 mutations)",
      "Proteasome inhibitors (bortezomib) block IκB degradation step — used in multiple myeloma",
      "Aspirin (high dose) and some NSAIDs can inhibit NF-κB via IKKβ",
      "Mutations in NF-κB pathway components cause combined immunodeficiency or autoinflammation (e.g., NEMO/IKKγ, IκBα)",
    ],
    boardsPearls: [
      "Resting: NF-κB + IκB in cytoplasm → stimulus → IKK → IκB degraded → NF-κB to nucleus",
      "LPS/TLR4 and TNF-α/TNF-R1 both converge on NF-κB — links innate and inflammatory cytokine signaling",
      "MyD88 → IRAK4 → TRAF6 → TAK1 → IKK → NF-κB (shared with IL-1R; defective in MyD88/IRAK-4 deficiency)",
      "vs JAK-STAT — cytokine JAK phosphorylation of STATs; NF-κB uses IκB degradation, not STAT",
      "vs MAPK — parallel downstream of many receptors; distinct kinase cascade (Ras-Raf-MEK-ERK)",
      "Proteasome inhibition traps NF-κB in cytoplasm by preventing IκB degradation",
      "Rel/NF-κB family: p65 (RelA), c-Rel, RelB, p50, p52 — heterodimers bind κB DNA motifs",
    ],
    distinguishFrom: [
      "JAK-STAT pathway — STAT phosphorylation and dimerization; dominant for many interleukins and interferons",
      "MAPK/ERK pathway — growth factor and stress kinase cascade; overlaps upstream but different transcription factors",
      "NLRP3 inflammasome — caspase-1 and IL-1β maturation; can be activated by DAMPs downstream of but distinct from NF-κB",
      "IRF3 — type I interferon transcription factor from TRIF/TBK1 arm of TLR3/TLR4, not NF-κB",
      "AP-1 (Fos/Jun) — often co-activated with NF-κB via MAPK but separate transcription factor",
    ],
    pediatrics:
      "NEMO (IKKγ) deficiency — X-linked combined immunodeficiency with ectodermal dysplasia and susceptibility to pyogenic and mycobacterial infection. MyD88/IRAK-4 deficiency impairs TLR/IL-1R→NF-κB signaling → recurrent bacterial infections in infancy without severe viral susceptibility. Neonatal gram-negative sepsis — excessive NF-κB-driven cytokine release.",
  },
  {
    id: "growth-hormone",
    name: "Growth Hormone",
    etymology: "Latin growth = increase in size + hormone = messenger — anterior pituitary somatotropin (GH) stimulating hepatic IGF-1 and somatic growth",
    aliases: [
      "growth hormone",
      "gh",
      "somatotropin",
      "human growth hormone",
      "hgh",
      "pituitary growth hormone",
      "anterior pituitary gh",
    ],
    type: "Peptide hormone",
    source:
      "Anterior pituitary somatotrophs — pulsatile secretion stimulated by hypothalamic GHRH and inhibited by somatostatin; secretion also stimulated by ghrelin, exercise, sleep, and hypoglycemia",
    receptor:
      "Growth hormone receptor (GHR) on hepatocytes and peripheral tissues → JAK2/STAT5 signaling → induces IGF-1 production; direct GH effects on lipolysis and anti-insulin actions",
    function:
      "Promotes linear growth (via hepatic and local IGF-1), protein anabolism, lipolysis, and antagonism of insulin action — essential for childhood stature; excess after epiphyseal closure causes acromegaly; deficiency causes growth failure.",
    clinicalRelevance: [
      "Acromegaly — GH-secreting pituitary adenoma; ↑ IGF-1; oral glucose fails to suppress GH",
      "Gigantism — GH excess before epiphyseal closure in children",
      "GH deficiency — short stature, ↓ IGF-1, failed GH stimulation test (arginine, clonidine)",
      "Laron syndrome — GH receptor defect → high GH, low IGF-1, short stature",
      "Octreotide/lanreotide — somatostatin analogs suppress GH; pegvisomant blocks GH receptor",
      "Recombinant GH — treats GH deficiency; contraindicated in active malignancy",
    ],
    boardsPearls: [
      "GH axis: hypothalamus (GHRH + somatostatin) → pituitary GH → liver IGF-1 → growth",
      "Screen acromegaly with IGF-1, not random GH (GH is pulsatile)",
      "Oral glucose tolerance test — normal GH suppression; acromegaly fails to suppress",
      "Gigantism (child, open physes) vs acromegaly (adult, closed physes) — same hormone excess",
      "GH stimulates lipolysis and ↑ blood glucose (anti-insulin) — diabetogenic at excess levels",
      "vs IGF-1 — GH pulsatile pituitary hormone; IGF-1 stable downstream marker",
      "Somatostatin inhibits GH; ghrelin stimulates GH release",
    ],
    distinguishFrom: [
      "IGF-1 — hepatic growth mediator downstream of GH; preferred screening test for acromegaly",
      "GHRH — hypothalamic releasing hormone stimulating GH secretion",
      "Somatostatin — hypothalamic inhibitor of GH; octreotide mimics",
      "Ghrelin — gut hormone with GH secretagogue activity",
      "Prolactin — separate anterior pituitary hormone; dopamine inhibits prolactin",
      "Thyroid hormone — required for normal growth; distinct from GH axis",
    ],
    pediatrics:
      "GH deficiency causes growth failure with delayed bone age and ↓ IGF-1 — treat with recombinant GH if confirmed. Gigantism from pituitary adenoma before epiphyseal closure. Craniopharyngioma and radiation can cause GH deficiency in children.",
  },
  {
    id: "insulin-like-growth-factor-1",
    name: "Insulin-like growth factor-1",
    etymology: "insulin-like = structurally homologous to insulin + growth factor = mitogenic signal + 1 = primary circulating isoform",
    aliases: [
      "insulin-like growth factor-1",
      "insulin-like growth factor 1",
      "insulin like growth factor 1",
      "insulin-like growth factor-i",
      "insulin-like growth factor i",
      "insulin-like growth factor",
      "insulin like growth factors",
      "igf-1",
      "igf1",
      "igf 1",
      "igf",
      "somatomedin c",
      "somatomedin-c",
    ],
    type: "Growth factor",
    source:
      "Liver (major source under GH stimulation) and local autocrine/paracrine production in bone, muscle, and other tissues",
    receptor:
      "IGF-1 receptor (IGF-1R; receptor tyrosine kinase) → PI3K/Akt and MAPK pathways",
    function:
      "Primary mediator of growth hormone anabolic effects: promotes linear growth (endochondral ossification), protein synthesis, and tissue growth; circulating levels reflect integrated GH secretion over time because GH stimulates hepatic IGF-1 production.",
    clinicalRelevance: [
      "↑ IGF-1 — screening test for acromegaly (more stable than pulsatile GH)",
      "↓ IGF-1 — supports GH deficiency diagnosis (with failed GH stimulation test)",
      "Laron syndrome — GH receptor defect → low IGF-1 despite high GH",
      "IGF-1 used to monitor treatment response in acromegaly (octreotide, surgery)",
      "Graves ophthalmopathy — orbital fibroblasts express IGF-1R cross-reactivity with TSH receptor antibodies",
    ],
    boardsPearls: [
      "GH → liver IGF-1 → growth and anabolic effects",
      "Screen acromegaly with IGF-1, not random GH (GH is pulsatile)",
      "Confirm acromegaly: oral glucose fails to suppress GH; IGF-1 elevated",
      "GH deficiency: ↓ IGF-1 + failed stimulation test",
      "vs GH — measure IGF-1 for screening; GH for dynamic suppression/stimulation testing",
      "Somatomedin C = older name for IGF-1",
    ],
    distinguishFrom: [
      "Growth hormone (GH) — anterior pituitary hormone that stimulates IGF-1 production; pulsatile secretion",
      "IGF-2 — fetal growth factor; imprinting disorders (Beckwith-Wiedemann)",
      "Insulin — metabolic glucose uptake hormone; homologous structure but distinct receptor and function",
      "GHRH — hypothalamic releasing hormone stimulating GH, not IGF-1 directly",
    ],
    pediatrics:
      "Low IGF-1 with growth failure suggests GH deficiency; congenital GH resistance (Laron syndrome) shows high GH with low IGF-1; before epiphyseal closure, GH excess causes gigantism with elevated IGF-1.",
  },
  {
    id: "insulin-like-growth-factor-2",
    name: "Insulin-like growth factor-2",
    etymology: "insulin-like = homologous to insulin + growth factor = mitogenic signal + 2 = second IGF isoform — major fetal growth factor",
    aliases: [
      "insulin-like growth factor-2",
      "insulin-like growth factor 2",
      "insulin like growth factor 2",
      "insulin-like growth factor-ii",
      "insulin-like growth factor ii",
      "igf-2",
      "igf2",
      "igf 2",
      "somatomedin a",
      "somatomedin-a",
    ],
    type: "Growth factor",
    source:
      "Fetal tissues, placenta, and adult liver — IGF2 gene imprinted (paternal allele expressed); major autocrine/paracrine growth signal in utero",
    receptor:
      "IGF-1 receptor (IGF-1R) and IGF-2R (mannose-6-phosphate receptor — primarily lysosomal routing, not classic mitogenic signaling)",
    function:
      "Dominant fetal growth factor promoting placental and somatic development; after birth IGF-1 largely supersedes IGF-2 for postnatal growth; IGF-2 also involved in insulin-like metabolic signaling in selected tissues.",
    clinicalRelevance: [
      "Beckwith-Wiedemann syndrome — IGF2 overexpression from imprinting defect → macrosomia, omphalocele, hemihyperplasia, Wilms tumor risk",
      "Russell-Silver syndrome — IGF2 underexpression/hypomethylation → intrauterine and postnatal growth restriction, limb asymmetry",
      "Wilms tumor and hepatoblastoma — associated with BWS IGF2 dysregulation",
      "IGF-2 less used clinically than IGF-1 for acromegaly/GH deficiency monitoring",
    ],
    boardsPearls: [
      "IGF-2 = major fetal growth factor; IGF-1 = major postnatal GH-dependent growth factor",
      "IGF2 imprinting — paternal allele normally expressed; loss of imprinting → Beckwith-Wiedemann",
      "Beckwith-Wiedemann — macrosomia, macroglossia, omphalocele, ↑ Wilms tumor risk",
      "Russell-Silver — opposite growth restriction phenotype with IGF2 hypomethylation",
      "vs IGF-1 — measure IGF-1 for acromegaly screening; IGF-2 boards focus is imprinting disorders",
      "Somatomedin A = older name for IGF-2",
    ],
    distinguishFrom: [
      "IGF-1 — primary postnatal GH-dependent growth factor; acromegaly screening marker",
      "Growth hormone — pituitary hormone stimulating hepatic IGF-1, not IGF-2 directly on boards",
      "Insulin — metabolic hormone; homologous structure but distinct receptors",
      "EGF — epidermal growth factor; separate growth factor family",
    ],
    pediatrics:
      "Beckwith-Wiedemann and Russell-Silver syndromes present in infancy with characteristic growth and imprinting findings — screen BWS patients for Wilms tumor and hepatoblastoma. IGF-2 drives fetal growth; postnatal stature primarily reflects GH→IGF-1 axis.",
  },
  {
    id: "il-1",
    name: "Interleukin-1 (IL-1)",
    etymology: "Latin inter = between + Greek leukos = white cell + 1 = first numbered subtype",
    aliases: [
      "interleukin-1",
      "interleukin 1",
      "il-1",
      "il 1",
      "il-1α",
      "il-1β",
      "il-1 alpha",
      "il-1 beta",
    ],
    type: "Cytokine",
    source:
      "Activated macrophages, monocytes, dendritic cells, endothelial cells, and many other cell types (IL-1β is the predominant secreted form)",
    receptor:
      "IL-1 receptor type I (IL-1RI) → MyD88 → NF-κB and MAPK; naturally antagonized by IL-1 receptor antagonist (IL-1Ra)",
    function:
      "Potent pro-inflammatory cytokine and endogenous pyrogen: induces fever (hypothalamic PGE₂), activates endothelium (↑ adhesion molecules), stimulates acute-phase response, and promotes leukocyte recruitment and tissue catabolism.",
    mnemonic:
      "IL-1 = first alarm: fever + endothelium wakes up first in acute inflammation.",
    clinicalRelevance: [
      "Endogenous pyrogen with IL-6 and TNF-α → fever in infection and inflammation",
      "Central to autoinflammatory disease — unregulated IL-1 signaling (e.g., NLRP3 inflammasome → ↑ IL-1β)",
      "Anakinra (recombinant IL-1Ra) — CAPS, gout flares, RA; canakinumab (anti–IL-1β) — autoinflammatory syndromes",
      "Septic shock and SIRS — IL-1 contributes to cytokine cascade with TNF and IL-6",
      "Bone resorption in inflammatory arthritis — IL-1 stimulates osteoclast activity",
    ],
    boardsPearls: [
      "IL-1, IL-6, TNF-α — classic endogenous pyrogen triad → PGE₂ in hypothalamus → fever",
      "IL-1β released via inflammasome (NLRP3) — gout crystals, CAPS, periodic fever syndromes",
      "Anakinra = IL-1 receptor antagonist (blocks IL-1α and IL-1β)",
      "IL-1 drives acute inflammation and endothelial activation; less hepatocyte-specific than IL-6",
      "Corticosteroids ↓ IL-1 transcription among many cytokines",
    ],
    distinguishFrom: [
      "IL-6 — primarily drives hepatic acute-phase proteins (CRP, fibrinogen) via STAT3; tocilizumab target",
      "TNF-α — granuloma formation, anti-TNF indications in IBD/RA/psoriasis; overlaps in fever and inflammation",
      "IL-2 — T-cell growth factor, not primary pyrogen or acute-phase driver",
      "Prostaglandin E₂ — downstream mediator of fever, not the upstream cytokine",
    ],
    pediatrics:
      "Periodic fever syndromes (CAPS, FMF) often IL-1–driven — anakinra/canakinumab used in pediatric autoinflammatory disease. Neonatal-onset multisystem inflammatory disease (NOMID/CINCA) responds to IL-1 blockade.",
  },
  {
    id: "il-2",
    name: "Interleukin-2 (IL-2)",
    etymology: "Latin inter = between + Greek leukos = white cell + 2 = second numbered subtype",
    aliases: [
      "interleukin-2",
      "interleukin 2",
      "il-2",
      "il 2",
    ],
    type: "Cytokine",
    source: "Activated CD4⁺ T helper cells",
    receptor: "IL-2 receptor (high-affinity on activated T cells)",
    function:
      "T-cell growth factor: drives clonal expansion and survival of antigen-activated T cells; supports regulatory and effector T-cell populations.",
    mnemonic:
      "IL-2 = T cells make copies of two: activated T cell → more T cells.",
    clinicalRelevance: [
      "Aldesleukin (recombinant IL-2) for metastatic melanoma and renal cell carcinoma",
      "IL-2 signaling blockade (basiliximab) prevents transplant rejection",
      "Capillary leak syndrome with high-dose IL-2 therapy",
    ],
    boardsPearls: [
      "IL-2 = T-cell proliferation signal after antigen activation",
      "Basiliximab: anti-CD25 (IL-2 receptor α chain) for transplant induction",
      "High-dose IL-2 toxicity: capillary leak, hypotension, pulmonary edema",
    ],
    distinguishFrom: [
      "IL-1 — fever, acute inflammation; not primary T-cell growth factor",
      "IL-6 — acute-phase response, B-cell stimulation",
      "Interferon-γ — macrophage activation, TH1 response",
    ],
    pediatrics:
      "SCID from IL-2 receptor γ-chain defects (X-linked SCID); basiliximab used cautiously in pediatric transplant.",
  },
  {
    id: "il-4",
    name: "Interleukin-4 (IL-4)",
    etymology: "Latin inter = between + Greek leukos = white cell + 4 = fourth numbered subtype",
    aliases: [
      "interleukin-4",
      "interleukin 4",
      "il-4",
      "il 4",
    ],
    type: "Cytokine",
    source: "Th2 CD4⁺ T helper cells, mast cells, basophils, NKT cells",
    receptor: "IL-4 receptor (type I and type II; signals via JAK-STAT6)",
    function:
      "Key Th2 cytokine driving B-cell class switching to IgE and IgG4, promoting B-cell proliferation, and suppressing Th1 (macrophage-activating) responses.",
    mnemonic:
      "IL-4 = FOR allergy: Th2 → IgE class switch, unlike IL-5 eosinophils.",
    clinicalRelevance: [
      "Central to allergic/atopic disease — ↑ IL-4 → ↑ IgE → mast cell sensitization",
      "Helminth defense — coordinates eosinophil and IgE-mediated parasite clearance",
      "Dupilumab blocks IL-4 receptor α (shared with IL-13) — atopic dermatitis, asthma",
      "Excess Th2/IL-4 skew in atopy; Th1/IFN-γ skew needed for intracellular pathogen control",
    ],
    boardsPearls: [
      "IL-4 → class switch to IgE (allergy) and IgG4; IL-5 → eosinophils; IL-13 similar to IL-4",
      "Th1 (IFN-γ) vs Th2 (IL-4, IL-5, IL-13) — classic boards paradigm",
      "IL-4 inhibits macrophage activation — opposes IFN-γ from Th1 cells",
      "Mast cells and basophils both produce IL-4, amplifying Th2 responses",
    ],
    distinguishFrom: [
      "IL-2 — T-cell proliferation, not IgE class switching",
      "IFN-γ — Th1 cytokine; activates macrophages for intracellular killing",
      "IL-5 — eosinophil growth and activation, not primary IgE switch factor",
    ],
    pediatrics:
      "Atopic march in children — eczema, food allergy, asthma linked to Th2/IL-4 skew; early allergen sensitization drives IgE production.",
  },
  {
    id: "il-6",
    name: "Interleukin-6 (IL-6)",
    etymology: "Latin inter = between + Greek leukos = white cell + 6 = sixth numbered subtype",
    aliases: [
      "interleukin-6",
      "interleukin 6",
      "il-6",
      "il 6",
    ],
    type: "Cytokine",
    source:
      "Activated macrophages, T cells, B cells, endothelial cells, fibroblasts, and adipocytes",
    receptor:
      "IL-6 receptor (membrane-bound or soluble) + gp130 → JAK → STAT3 (classic pathway); also trans-signaling via soluble IL-6R",
    function:
      "Pro-inflammatory cytokine and endogenous pyrogen that drives the hepatic acute-phase response (↑ CRP, fibrinogen, hepcidin), supports B-cell differentiation and antibody production, and with TGF-β promotes Th17 differentiation.",
    mnemonic:
      "IL-6 = six to the liver: CRP, fibrinogen, hepcidin; acute-phase response.",
    clinicalRelevance: [
      "↑ CRP in infection/inflammation — IL-6 is the main hepatocyte stimulus for acute-phase protein synthesis",
      "Tocilizumab (anti–IL-6R) and siltuximab (anti–IL-6) — RA, cytokine release syndrome, Castleman disease",
      "Endogenous pyrogen with IL-1 and TNF-α → hypothalamic PGE₂ → fever",
      "Elevated in sepsis, cytokine storm, and MIS-C (post–COVID-19 pediatric hyperinflammation)",
      "Contributes to anemia of chronic disease via hepcidin induction",
      "STAT3 loss-of-function mutations → hyper-IgE syndrome (Job syndrome)",
    ],
    boardsPearls: [
      "IL-6 → liver → ↑ CRP and fibrinogen — link IL-6 elevation to acute-phase reactants on boards",
      "IL-1, IL-6, TNF-α — endogenous pyrogen triad",
      "TGF-β + IL-6 → Th17 (RORγt); IL-6 also opposes Treg differentiation in inflammatory settings",
      "Tocilizumab blocks IL-6 receptor — used in RA and severe cytokine release syndrome",
      "IL-6 vs IL-1 — both pyrogenic; IL-6 more specific for hepatic acute-phase response",
      "Hyper-IgE syndrome — STAT3 defect impairs IL-6/IL-10 signaling → impaired Th17 and ↑ IgE",
    ],
    distinguishFrom: [
      "IL-1 — more endothelial/leukocyte activation; anakinra target; inflammasome-driven IL-1β in autoinflammatory disease",
      "TNF-α — granuloma formation, anti-TNF biologics for IBD/psoriasis; NF-κB upstream of IL-6",
      "CRP — downstream acute-phase protein, not the cytokine itself",
      "Acute-phase protein — hepatic protein products (CRP, fibrinogen); IL-6 is upstream cytokine signal",
      "IL-4 — Th2/IgE axis, not acute-phase or pyrogenic driver",
    ],
    pediatrics:
      "MIS-C after COVID-19 — marked IL-6 elevation treated with IVIG and sometimes tocilizumab. Hyper-IgE (Job) syndrome presents in childhood with eczema, retained primary teeth, and staph abscesses from STAT3/IL-6 pathway defects.",
  },
  {
    id: "il-5",
    name: "Interleukin-5 (IL-5)",
    etymology: "Latin inter = between + Greek leukos = white cell + 5 = fifth numbered subtype",
    aliases: [
      "interleukin-5",
      "interleukin 5",
      "il-5",
      "il 5",
      "eosinophil differentiation factor",
      "edf",
    ],
    type: "Cytokine",
    source: "Th2 CD4⁺ T helper cells, mast cells, and eosinophils",
    receptor: "IL-5 receptor α (CD125) + common β chain (CD131) → JAK-STAT",
    function:
      "Th2 cytokine that promotes eosinophil growth, differentiation, recruitment, activation, and survival; also supports B-cell differentiation and IgA production.",
    mnemonic:
      "IL-5 = fivE for Eosinophils; allergy/helminths need eosinophil help.",
    clinicalRelevance: [
      "Helminth defense — eosinophils kill antibody-coated parasites via major basic protein",
      "Allergic asthma and eosinophilic esophagitis — type 2 inflammation with IL-5-driven eosinophilia",
      "Anti–IL-5 biologics (mepolizumab, reslizumab) and anti–IL-5R (benralizumab) treat severe eosinophilic asthma",
      "Hypereosinophilic syndromes can involve excessive IL-5 signaling",
    ],
    boardsPearls: [
      "IL-5 is the eosinophil cytokine; IL-4 is IgE class switching; IL-13 is mucus/airway hyperreactivity",
      "Th2 triad: IL-4, IL-5, IL-13 — IgE, eosinophils, mucus",
      "Eosinophils contain major basic protein toxic to helminths and epithelium",
      "Asthma with eosinophilia can be treated by blocking IL-5 or IL-5 receptor",
    ],
    distinguishFrom: [
      "IL-4 — B-cell class switch to IgE and Th2 differentiation",
      "IL-13 — mucus production, airway hyperreactivity, and fibrosis",
      "GM-CSF — broader granulocyte/macrophage progenitor growth, not eosinophil-focused",
      "Eotaxin (CCL11) — eosinophil chemotaxis chemokine; IL-5 keeps eosinophils alive/activated",
    ],
    pediatrics:
      "Pediatric atopic asthma can show IL-5-driven eosinophilia; helminth infection remains high-yield for eosinophilia in children with travel or exposure history.",
  },
  {
    id: "il-7",
    name: "Interleukin-7 (IL-7)",
    etymology: "Latin inter = between + Greek leukos = white cell + 7 = seventh numbered subtype",
    aliases: ["interleukin-7", "interleukin 7", "il-7", "il 7"],
    type: "Cytokine",
    source: "Bone marrow and thymic stromal cells; epithelial and fibroblastic stromal cells",
    receptor: "IL-7 receptor α (CD127) + common γ chain (CD132) → JAK1/JAK3-STAT5",
    function:
      "Lymphoid survival and development cytokine: supports early T-cell development, naïve/memory T-cell homeostasis, and early B-cell development in marrow.",
    mnemonic:
      "IL-7 = heaven for lymphocytes: keeps developing T cells alive.",
    clinicalRelevance: [
      "IL7R or common γ-chain defects impair T-cell development and can cause SCID phenotypes",
      "HIV and chemotherapy lymphopenia research often tracks IL-7/T-cell recovery",
      "Common γ chain shared with IL-2, IL-4, IL-7, IL-9, IL-15, IL-21 — X-linked SCID when defective",
    ],
    boardsPearls: [
      "IL-7 is the T-cell development/homeostasis cytokine",
      "Common γ-chain failure → absent T/NK cells with dysfunctional B-cell immunity",
      "Contrast IL-2: activated mature T-cell proliferation; IL-7: lymphoid development/survival",
    ],
    distinguishFrom: [
      "IL-2 — clonal expansion after antigen activation",
      "IL-15 — NK-cell and memory CD8 T-cell survival",
      "IL-3 — early myeloid hematopoietic progenitor growth",
    ],
    pediatrics:
      "Infants with SCID present with severe recurrent infections, chronic diarrhea, thrush, and failure to thrive; IL7R/common γ-chain defects are classic cytokine signaling causes.",
  },
  {
    id: "il-8",
    name: "Interleukin-8 (IL-8 / CXCL8)",
    etymology: "Latin inter = between + Greek leukos = white cell + 8 = eighth numbered subtype; CXCL8 = C-X-C chemokine ligand 8",
    aliases: [
      "interleukin-8",
      "interleukin 8",
      "il-8",
      "il 8",
      "cxcl8",
      "c-x-c motif chemokine ligand 8",
      "neutrophil chemotactic factor",
    ],
    type: "Cytokine",
    source:
      "Macrophages, epithelial cells, endothelial cells, airway smooth muscle cells, and other TLR-activated cells",
    receptor: "CXCR1 and CXCR2 chemokine receptors (GPCRs) on neutrophils",
    function:
      "Chemokine that recruits and activates neutrophils at sites of acute inflammation; promotes neutrophil chemotaxis, degranulation, respiratory burst, and angiogenesis.",
    mnemonic:
      "IL-8 = innate 'ate' call: neutrophils eat bacteria after following CXCL8.",
    clinicalRelevance: [
      "Acute bacterial infection and abscesses — neutrophil recruitment via IL-8/CXCL8, C5a, LTB₄, and fMLP",
      "ARDS, COPD, and severe pneumonia involve IL-8-driven neutrophilic inflammation",
      "Leukocyte adhesion defects impair neutrophil tissue entry downstream of chemotactic signals",
    ],
    boardsPearls: [
      "IL-8/CXCL8 is the classic neutrophil chemotaxis cytokine",
      "Major neutrophil chemoattractants: IL-8, C5a, LTB₄, fMLP",
      "IL-17 induces epithelial/stromal IL-8 and G-CSF → neutrophil recruitment",
      "IL-8 is a chemokine (CXCL8), but still historically named an interleukin",
    ],
    distinguishFrom: [
      "IL-17 — upstream Th17 cytokine that induces IL-8/G-CSF production",
      "C5a — complement-derived chemoattractant and anaphylatoxin",
      "IL-5 — eosinophil growth/activation, not neutrophil chemotaxis",
    ],
    pediatrics:
      "Neonatal neutrophil chemotaxis is relatively immature, contributing to infection susceptibility; leukocyte adhesion deficiency presents in infancy with delayed umbilical cord separation and absent pus despite chemotactic cytokines.",
  },
  {
    id: "tnf",
    name: "Tumor necrosis factor (TNF)",
    etymology: "Latin tumere = swell + Greek nekros = dead + factor = causal agent",
    aliases: [
      "tumor necrosis factor",
      "tumor necrosis factor-alpha",
      "tumor necrosis factor alpha",
      "tissue necrosis factor",
      "tissue necrosis factor-alpha",
      "tissue necrosis factor alpha",
      "tissue necrosis factor-α",
      "tissue necrosis factor α",
      "tnf",
      "tnf-alpha",
      "tnf alpha",
      "tnf-α",
      "tnf α",
      "tnfα",
      "tnf-a",
      "tnf a",
    ],
    type: "Cytokine",
    source:
      "Activated macrophages, monocytes, dendritic cells, T cells, NK cells, and mast cells",
    receptor:
      "TNF receptors (TNFR1/p55, TNFR2/p75) → NF-κB, JNK, and caspase-mediated apoptosis pathways",
    function:
      "Potent pro-inflammatory cytokine: activates endothelium (↑ adhesion molecules), recruits leukocytes, induces fever, supports granuloma formation, and can cause cachexia and septic shock at high systemic levels.",
    clinicalRelevance: [
      "Endogenous pyrogen with IL-1 and IL-6 → hypothalamic PGE₂ → fever",
      "Central driver of RA, psoriasis, and IBD pathogenesis — target of anti-TNF biologics (infliximab, adalimumab, etanercept)",
      "Anti-drug antibodies (ADAs) to biologics can neutralize anti-TNF drugs → secondary loss of response",
      "Septic shock — excessive TNF and other cytokines → vasodilation, capillary leak, DIC",
      "Latent TB reactivation with anti-TNF therapy — screen before starting",
      "↑ adipose TNF-α contributes to insulin resistance in obesity",
    ],
    boardsPearls: [
      "TNF-α → NF-κB activation → ↑ IL-1, IL-6, adhesion molecules, and other pro-inflammatory mediators",
      "Correct name is tumor necrosis factor (TNF), not tissue necrosis factor — common boards misnomer",
      "Anti-TNF drugs: infliximab/adalimumab (mAbs), etanercept (decoy receptor) — treat before TB, avoid live vaccines",
      "Endogenous pyrogens: IL-1, IL-6, TNF-α — classic fever triad",
      "Named for tumor necrosis in mice; in humans drives inflammation more than direct tumor killing",
      "TNF vs IL-1 — both acute-phase drivers; TNF more central to granuloma formation and anti-TNF autoimmune indications",
    ],
    distinguishFrom: [
      "IL-1 — also pyrogenic and pro-inflammatory; anakinra blocks IL-1 receptor",
      "IL-6 — acute-phase response, hepatocyte stimulation; tocilizumab blocks IL-6 receptor",
      "LT-α (lymphotoxin) — related TNF superfamily member; less emphasized on boards",
      "Corticosteroids — broadly ↓ cytokine transcription including TNF, but not receptor-targeted",
    ],
    pediatrics:
      "Same pyrogen pathway in children; anti-TNF agents used in pediatric IBD and JIA with mandatory latent TB screening and infection monitoring.",
  },
  {
    id: "lymphotoxin-beta",
    name: "Lymphotoxin Beta (LTβ)",
    etymology: "Latin lympha = clear fluid + Greek toxikon = poison + beta = second letter",
    aliases: [
      "lymphotoxin beta",
      "lymphotoxin b",
      "lymphotoxin β",
      "ltb",
      "ltβ",
      "lt beta",
      "lymphotoxin-beta",
      "lymphotoxin b beta",
      "lymphotoxin b(beta)",
      "lymphotoxin b (beta)",
      "lymphotoxin beta receptor ligand",
    ],
    type: "Cytokine",
    source:
      "Activated lymphocytes, especially T cells, B cells, and lymphoid tissue inducer cells",
    receptor:
      "LTβ receptor (LTβR) on stromal, endothelial, and myeloid cells → noncanonical NF-κB signaling",
    function:
      "TNF-superfamily cytokine that helps organize secondary lymphoid tissue architecture, high endothelial venules, follicular dendritic cell networks, and lymphoid chemokine expression.",
    clinicalRelevance: [
      "Required for normal lymph node, Peyer patch, and splenic white pulp organization",
      "LTβR signaling supports ectopic lymphoid follicles in chronic inflammation and autoimmunity",
      "Links lymphocytes to stromal cells during lymphoid organ development",
    ],
    boardsPearls: [
      "LTβ is membrane-bound and commonly pairs with LTα as LTα1β2 to signal through LTβR",
      "LTβR → noncanonical NF-κB (NIK/RelB/p52) → lymphoid organogenesis and chemokines",
      "Different from TNF-α: both are TNF-family cytokines, but LTβ is more about lymphoid architecture than fever/septic shock",
      "Peyer patches and organized follicles require lymphotoxin signaling — useful immunology association",
    ],
    distinguishFrom: [
      "TNF-α — soluble/systemic inflammation, fever, cachexia, septic shock",
      "LT-α — related lymphotoxin subunit that can signal through TNF receptors",
      "IL-7 — lymphocyte survival/development cytokine, not lymphoid stromal organization signal",
    ],
    pediatrics:
      "Defective lymphoid organogenesis in development would impair organized mucosal and nodal immune responses; Step 1 usually tests conceptually through Peyer patches/secondary lymphoid tissue.",
  },
  {
    id: "pdgf",
    name: "Platelet-derived growth factor (PDGF)",
    etymology: "platelet = small plate cell fragment + derived = drawn from + growth factor = growth signal",
    aliases: [
      "platelet-derived growth factor",
      "platelet derived growth factor",
      "pdgf",
    ],
    type: "Growth factor",
    source: "Platelets, macrophages, endothelial cells, smooth muscle cells",
    receptor: "Receptor tyrosine kinase (PDGFR-α/β)",
    function:
      "Chemotactic and mitogenic for fibroblasts and smooth muscle cells; key mediator of wound healing and vascular remodeling.",
    clinicalRelevance: [
      "Atherosclerosis: PDGF drives smooth muscle migration and intimal proliferation",
      "Glioblastoma can overexpress PDGF/PDGFR",
      "Imatinib inhibits PDGFR among other tyrosine kinases",
    ],
    boardsPearls: [
      "PDGF released at injury → SMC proliferation in vessel wall",
      "Atherosclerotic plaque: macrophages and SMCs secrete PDGF",
      "Imatinib: BCR-ABL, c-KIT, and PDGFR tyrosine kinase inhibitor",
    ],
    distinguishFrom: [
      "EGF — epithelial proliferation",
      "VEGF — angiogenesis, endothelial growth",
      "TGF-β — fibrosis and extracellular matrix deposition",
    ],
    pediatrics:
      "Wound healing same PDGF pathway; PDGF-receptor mutations rare in juvenile myelomonocytic leukemia context.",
  },
  {
    id: "acetylcholine",
    name: "Acetylcholine (ACh)",
    etymology: "acetyl = CH3CO group + Greek chole = bile + -ine = substance suffix",
    aliases: [
      "acetylcholine",
      "ach",
    ],
    type: "Neurotransmitter",
    source:
      "Cholinergic neurons (CNS), preganglionic sympathetic/parasympathetic fibers, postganglionic parasympathetic fibers, neuromuscular junction (motor end plate)",
    receptor: "Nicotinic (Nm at NMJ; Nn in autonomic ganglia) and muscarinic (M1–M5)",
    function:
      "Primary neurotransmitter of the parasympathetic nervous system; mediates neuromuscular transmission, autonomic ganglia signaling, and cognitive/arousal effects in the CNS.",
    clinicalRelevance: [
      "Myasthenia gravis — autoantibodies to nicotinic ACh receptors at NMJ",
      "Organophosphate poisoning — AChE inhibition → ↑ synaptic ACh → SLUDGE + nicotinic effects",
      "Atropine blocks muscarinic ACh receptors; neuromuscular blockers act at nicotinic NMJ receptors",
    ],
    boardsPearls: [
      "Nicotinic = ion channel (depolarization); muscarinic = GPCR (M3 → IP3/DAG, M2 → ↓ cAMP)",
      "ACh at NMJ: released from motor neuron → binds Nm receptor → muscle contraction",
      "Botulinum toxin ↓ ACh release; organophosphates ↑ ACh (inhibit AChE)",
    ],
    distinguishFrom: [
      "Dopamine, norepinephrine — catecholamine neurotransmitters, not cholinergic",
      "Acetylcholinesterase — enzyme that degrades ACh, not the transmitter itself",
    ],
    pediatrics:
      "Neonatal myasthenia gravis from transplacental anti-AChR antibodies — hypotonia, poor feeding, respiratory weakness.",
  },
  {
    id: "biogenic-amines",
    name: "Biogenic Amine",
    etymology:
      "Greek bios = life + -genic = producing + amine = nitrogen-containing — neurotransmitters and hormones derived from amino acid precursors",
    aliases: [
      "biogenic amine",
      "biogenic",
      "biogenic amine neurotransmitters",
      "biogenic amine transmitters",
      "monoamine neurotransmitters",
      "monoamine transmitters",
      "monoamines",
    ],
    type: "Neurotransmitter",
    source:
      "Synthesized in neurons and endocrine cells from aromatic amino acids — tyrosine (catecholamines), tryptophan (serotonin), histidine (histamine); packaged in synaptic vesicles or secretory granules",
    receptor:
      "GPCRs (most biogenic amines) or ligand-gated ion channels (nicotinic ACh is not biogenic amine — separate class); MAO and COMT terminate signaling",
    function:
      "Small-molecule neurotransmitters and hormones mediating mood, arousal, autonomic output, motor control, allergic responses, and GI motility — released by exocytosis and cleared by reuptake and enzymatic degradation.",
    clinicalRelevance: [
      "Catecholamines (dopamine, NE, Epi) — sympathetic fight-or-flight; Parkinson (↓ DA); pheochromocytoma",
      "Serotonin — mood, GI motility, platelet aggregation; SSRIs block reuptake; carcinoid ↑ 5-HIAA",
      "Histamine — allergy (H1), gastric acid (H2); antihistamines and H2 blockers",
      "MAO inhibitors and COMT inhibitors prolong biogenic amine signaling",
      "Reserpine depletes vesicular monoamine stores",
    ],
    boardsPearls: [
      "Biogenic amines = amino acid–derived monoamines: catecholamines, serotonin, histamine",
      "Catecholamines from tyrosine; serotonin from tryptophan; histamine from histidine",
      "vs amino acid neurotransmitters — glutamate/GABA made directly from amino acids without decarboxylation/hydroxylation cascade",
      "vs neuropeptides — peptide chains stored in dense-core granules, not small monoamines",
      "MAO degrades intracellular monoamines; reuptake transporters (DAT, NET, SERT) primary synaptic clearance",
      "Carcinoid secretes serotonin (biogenic amine) → flushing, ↑ 5-HIAA",
    ],
    distinguishFrom: [
      "Catecholamines — dopamine, NE, Epi subset with catechol ring",
      "Acetylcholine — choline-derived; not aromatic amino acid biogenic amine",
      "Amino acid neurotransmitters — glutamate, GABA, glycine",
      "Neuropeptides — substance P, endorphins; larger peptide messengers",
      "Biogenic amines vs biologics — unrelated; biologics are therapeutic proteins",
    ],
    pediatrics:
      "Neuroblastoma secretes catecholamine biogenic amines → ↑ urine VMA/HVA. AADC deficiency impairs synthesis of dopamine and serotonin biogenic amines in infancy.",
  },
  {
    id: "catecholamines",
    name: "Catecholamine",
    etymology: "catechol = benzene ring with two adjacent hydroxyl groups + amine = nitrogen-containing group",
    aliases: [
      "catecholamine",
      "catecholaminergic",
      "catacholamine",
    ],
    type: "Neurotransmitter",
    source:
      "Synthesized from tyrosine in sympathetic neurons, adrenal medullary chromaffin cells, and specific CNS nuclei (locus ceruleus, ventral tegmental area, substantia nigra)",
    receptor:
      "Adrenergic receptors (α₁ Gq, α₂ Gi, β₁/β₂/β₃ Gs) and dopamine receptors (D₁ Gs, D₂ Gi); dopamine, norepinephrine, and epinephrine bind adrenergic receptors with different affinities",
    function:
      "Biogenic amine class mediating sympathetic fight-or-flight responses, vascular tone, cardiac output, bronchodilation, and CNS reward/motor pathways. Sequential biosynthesis: dopamine → norepinephrine → epinephrine.",
    clinicalRelevance: [
      "Pheochromocytoma — excess catecholamine secretion → paroxysmal hypertension, tachycardia, headache, sweating",
      "Parkinson disease — dopamine deficiency in substantia nigra; L-DOPA replaces precursor",
      "Cocaine and tricyclic antidepressants — block catecholamine reuptake → sympathomimetic toxicity",
      "MAO inhibitors + tyramine-rich foods → hypertensive crisis from excess norepinephrine",
      "Beta-blockers, alpha-blockers, and sympathomimetics modulate catecholamine receptor signaling",
    ],
    boardsPearls: [
      "Biosynthesis: tyrosine → L-DOPA (tyrosine hydroxylase, rate-limiting) → dopamine → NE (DBH) → Epi (PNMT in adrenal medulla)",
      "Dopamine at low renal dose (D₁) dilates; higher doses lose selectivity → α/β effects",
      "Epinephrine: low dose β₂ bronchodilation; high dose α₁ vasoconstriction",
      "MAO degrades cytosolic catecholamines; COMT degrades extracellular/metabolites → metanephrines (pheo workup)",
      "Chromaffin cells and postganglionic sympathetic neurons release catecholamines — adrenal medulla is endocrine",
    ],
    distinguishFrom: [
      "Serotonin — tryptophan-derived biogenic amine; mood, GI motility, platelets; not catechol structure",
      "Histamine — histidine-derived; allergy and gastric acid; H1/H2 receptors not adrenergic",
      "Acetylcholine — cholinergic transmitter at preganglionic autonomic synapses and parasympathetic targets",
      "Norepinephrine — single member of catecholamine class, not the whole group",
      "Tyrosine — amino acid precursor; not the active signaling molecule",
    ],
    pediatrics:
      "Neuroblastoma may secrete catecholamines — urine VMA/HVA elevated. Neonatal stress triggers catecholamine surge; pheochromocytoma rare in children but screen in MEN2 kindreds.",
  },
  {
    id: "norepinephrine",
    name: "Norepinephrine",
    etymology: "nor- = chemical prefix (demethylated amine form) + Greek epi = upon + nephros = kidney + -ine = substance suffix",
    aliases: [
      "norepinephrine",
      "noradrenaline",
      "nor epinephrine",
      "nor-epinephrine",
      "ne",
      "na",
    ],
    type: "Neurotransmitter",
    source:
      "Postganglionic sympathetic neurons (primary peripheral source), adrenal medulla chromaffin cells (minor fraction vs epinephrine), locus coeruleus and other brainstem noradrenergic nuclei in CNS",
    receptor:
      "α1 (Gq — vasoconstriction), α2 (Gi — presynaptic inhibition, ↓ sympathetic outflow), β1 (Gs — ↑ heart rate and contractility); minimal β2 activity compared with epinephrine",
    function:
      "Catecholamine neurotransmitter and hormone that increases vascular tone, maintains blood pressure, supports cardiac output, and modulates arousal, attention, and mood in the CNS. Synthesized from tyrosine → L-DOPA → dopamine → norepinephrine (dopamine β-hydroxylase).",
    clinicalRelevance: [
      "First-line vasopressor in septic shock (with fluids and source control)",
      "SNRIs (venlafaxine, duloxetine) inhibit norepinephrine and serotonin reuptake",
      "Tricyclic antidepressants block NE reuptake (and other receptors)",
      "Pheochromocytoma may secrete norepinephrine and/or epinephrine → episodic hypertension",
      "MAO and COMT degrade catecholamines — MAO inhibitors ↑ NE signaling",
      "Clonidine and α2 agonists ↓ central sympathetic outflow",
    ],
    boardsPearls: [
      "Synthesis: tyrosine → L-DOPA → dopamine → norepinephrine → (PNMT in adrenal medulla) epinephrine",
      "α1 → vasoconstriction; β1 → ↑ HR/contractility; α2 presynaptic → ↓ NE release",
      "Septic shock: norepinephrine first-line vasopressor after fluid resuscitation",
      "Unopposed α if β-blocker given before α-blocker in pheochromocytoma → hypertensive crisis",
      "vs epinephrine — NE has stronger α vasoconstriction; Epi has more β2 bronchodilation",
      "vs angiotensin II — NE is catecholamine sympathetic signal; Ang II is RAAS peptide",
    ],
    distinguishFrom: [
      "Epinephrine — adrenal medulla predominant catecholamine; stronger β2 effects",
      "Dopamine — immediate precursor of norepinephrine; also used as vasopressor at low/mid/high doses",
      "Angiotensin II — RAAS peptide vasoconstrictor, not catecholamine",
      "Isoproterenol — nonselective β-agonist without α activity",
      "Phenylephrine — pure α1 agonist without endogenous NE reuptake effects",
    ],
    pediatrics:
      "Pediatric septic shock: fluids first; epinephrine favored in cold shock with low cardiac output, norepinephrine in warm vasodilatory shock per PALS guidance.",
  },
  {
    id: "dopamine",
    name: "Dopamine",
    etymology:
      "dopa = 3,4-dihydroxyphenylalanine (L-DOPA precursor) + amine = nitrogen-containing group — catecholamine named from its biosynthetic precursor",
    aliases: [
      "dopamine",
      "dopaminergic",
      "da",
    ],
    type: "Neurotransmitter",
    source:
      "Substantia nigra pars compacta (nigrostriatal motor pathway), ventral tegmental area (mesolimbic/mesocortical reward and cognition), hypothalamic tuberoinfundibular neurons (prolactin inhibition), renal vasculature, and adrenal medulla chromaffin cells (minor catecholamine fraction); also synthesized in postganglionic sympathetic neurons as immediate precursor to norepinephrine",
    receptor:
      "D1 and D5 (Gs → ↑ cAMP); D2, D3, and D4 (Gi → ↓ cAMP); at pharmacologic infusion doses dopamine also binds α and β adrenergic receptors dose-dependently",
    function:
      "Catecholamine neurotransmitter mediating voluntary movement (nigrostriatal), reward and motivation (mesolimbic), executive function (mesocortical), tonic prolactin inhibition (tuberoinfundibular), and renal/mesenteric vasodilation (D1). Biosynthetic intermediate: tyrosine → L-DOPA → dopamine → norepinephrine (dopamine β-hydroxylase).",
    mnemonic:
      "Dopamine pathways — TAN: Tuberoinfundibular (↓ prolactin), Area postrema/nucleus accumbens (reward), Nigrostriatal (movement)",
    clinicalRelevance: [
      "Parkinson disease — degeneration of substantia nigra dopaminergic neurons → bradykinesia, rigidity, resting tremor; treated with L-DOPA/carbidopa and dopamine agonists",
      "Antipsychotics — D2 receptor blockade → hyperprolactinemia, galactorrhea, extrapyramidal symptoms",
      "Dopamine agonists (cabergoline, pramipexole) — prolactinoma, Parkinson disease; impulse control disorders",
      "IV dopamine infusion — low dose D1 renal vasodilation; higher doses α/β vasopressor effects",
      "Cocaine and amphetamines — ↑ synaptic dopamine (DAT blockade or reverse transport)",
      "Neuroleptic malignant syndrome — severe D2 blockade toxicity",
    ],
    boardsPearls: [
      "Biosynthesis: tyrosine → L-DOPA (TH, rate-limiting) → dopamine (AADC) → NE (DBH) → Epi (PNMT)",
      "Nigrostriatal ↓ DA = Parkinson; mesolimbic ↑ DA = addiction/reward; tuberoinfundibular DA tonically ↓ prolactin",
      "D2 blockade (antipsychotics) → ↑ prolactin; stalk lesion also ↑ prolactin by interrupting hypothalamic dopamine",
      "Low-dose IV dopamine → D1 renal vasodilation; mid/high dose loses receptor selectivity → α/β pressor effects",
      "DAT on presynaptic terminals reuptakes dopamine — cocaine blocks DAT; amphetamines reverse transport",
      "vs norepinephrine — dopamine is precursor and distinct receptor system (D1–D5); NE is primary postganglionic sympathetic transmitter",
    ],
    distinguishFrom: [
      "Norepinephrine — downstream catecholamine product of dopamine β-hydroxylase; primary sympathetic neurotransmitter",
      "L-DOPA — dopamine precursor that crosses BBB; dopamine itself does not cross BBB for oral replacement",
      "Dopamine receptors — GPCRs that bind dopamine; distinct from adrenergic α/β receptors",
      "Dopamine β-hydroxylase — enzyme converting dopamine to norepinephrine, not the transmitter",
      "Dopamine agonist drugs — pharmacologic D2/D1 activators (cabergoline, bromocriptine), not endogenous dopamine",
    ],
    pediatrics:
      "AADC deficiency in neonates impairs dopamine and serotonin synthesis → severe encephalopathy, hypotonia, oculogyric crises. Juvenile Parkinson disease is rare; dopamine deficiency mechanism same as adult disease.",
  },
  {
    id: "histamine",
    name: "Histamine",
    etymology: "Greek histos = tissue + amine = nitrogen group",
    aliases: ["histamine"],
    type: "Neurotransmitter",
    source:
      "Mast cells, basophils (immune degranulation); histaminergic neurons in hypothalamus; enterochromaffin-like cells in gastric mucosa",
    receptor: "H1 (Gq — vasodilation, bronchoconstriction, pruritus); H2 (Gs — ↑ gastric acid); H3 (CNS presynaptic inhibition)",
    function:
      "Biogenic amine mediator of type I hypersensitivity, gastric acid secretion, vascular permeability, and CNS arousal; stored in mast cell/basophil granules and released upon IgE cross-linking.",
    clinicalRelevance: [
      "Anaphylaxis and allergic rhinitis — histamine causes vasodilation, edema, bronchospasm, urticaria",
      "H1 antihistamines (diphenhydramine, cetirizine) — allergy, pruritus, motion sickness",
      "H2 blockers (famotidine, ranitidine) — peptic ulcer disease, GERD",
      "Carcinoid syndrome — flushing from histamine/serotonin release (H1/H2 blockers help flushing)",
      "Vancomycin infusion reaction — histamine release from rapid infusion (see dedicated entry; not true IgE allergy)",
    ],
    boardsPearls: [
      "Histamine from mast cell degranulation — type I hypersensitivity effector molecule",
      "H1 → itch, bronchoconstriction, vasodilation; H2 → gastric parietal cell acid secretion",
      "First-generation H1 blockers cross BBB → sedation; second-generation less sedating",
      "Epinephrine treats anaphylaxis; antihistamines are adjunct only",
    ],
    distinguishFrom: [
      "Leukotrienes — also from mast cells; slower, prolonged bronchoconstriction in asthma (late phase)",
      "Serotonin — separate biogenic amine; carcinoid, mood, platelet aggregation",
      "Prostaglandins — arachidonic acid derived; not stored in preformed granules like histamine",
    ],
    pediatrics:
      "Food-induced anaphylaxis — histamine and other mediators from mast cell degranulation; epinephrine IM is first-line in children.",
  },
  {
    id: "serotonergic",
    name: "Serotonergic",
    etymology:
      "Serotonin + Greek -ergon = work — producing, releasing, reuptaking, or acting via serotonin (5-HT) signaling",
    aliases: [
      "serotonergic",
      "serotonergic system",
      "serotonergic pathway",
      "serotonergic neuron",
      "serotonergic drug",
      "serotonergic agent",
      "serotonergic signaling",
      "5-htergic",
    ],
    type: "Signaling pathway",
    source:
      "Raphe nuclei brainstem neurons (major CNS source); enterochromaffin cells (peripheral serotonin synthesis); serotonergic drugs include SSRIs, SNRIs, TCAs, MAOIs, triptans, and linezolid",
    receptor:
      "Postsynaptic and presynaptic 5-HT receptors (5-HT1–7 subtypes); SERT mediates presynaptic reuptake termination",
    function:
      "Descriptor for neurons, synapses, and drugs that increase, mimic, or prolong serotonin neurotransmission — regulating mood, sleep, thermoregulation, GI motility, and platelet function.",
    clinicalRelevance: [
      "SSRIs and SNRIs — block serotonin reuptake → ↑ synaptic 5-HT (serotonergic antidepressants)",
      "Serotonin syndrome — excess serotonergic activity from drug combinations (SSRI + MAOI, SSRI + linezolid, SSRI + tramadol)",
      "TCAs (especially clomipramine) — potent serotonergic reuptake inhibition",
      "Triptans — serotonergic 5-HT1B/1D agonists for acute migraine",
      "MDMA and amphetamines — increase serotonin release → serotonergic toxicity risk with SSRIs",
    ],
    boardsPearls: [
      "Serotonergic = serotonin-related; raphe nuclei are primary CNS serotonergic cell bodies",
      "SSRIs, SNRIs, MAOIs, TCAs, linezolid, tramadol, triptans — serotonergic drugs (serotonin syndrome risk when combined)",
      "Serotonin syndrome triad: mental status change, autonomic instability, neuromuscular hyperactivity (clonus, hyperreflexia)",
      "vs noradrenergic — NE/dopamine pathways from locus ceruleus and substantia nigra, not raphe serotonin",
      "Bupropion is NOT primarily serotonergic — NDRI (dopamine/NE reuptake)",
      "MAOI + SSRI = classic serotonergic drug interaction — washout periods required",
    ],
    distinguishFrom: [
      "Serotonin — the neurotransmitter molecule itself, not the adjective for pathways/drugs",
      "Serotonin syndrome — clinical toxicity from excess serotonergic signaling, not the descriptor",
      "Noradrenergic — catecholamine (NE) signaling from locus ceruleus; separate monoamine system",
      "Cholinergic — acetylcholine signaling; muscarinic/nicotinic receptors",
      "Dopaminergic — dopamine signaling; Parkinson, psychosis, reward pathways",
    ],
    pediatrics:
      "Pediatric depression treated with SSRIs (serotonergic agents) — monitor for activation and suicidality. Serotonin syndrome risk with drug interactions is the same mechanism at any age; linezolid + SSRI is a classic boards trap.",
  },
  {
    id: "cholinergic-pathways",
    name: "Cholinergic Pathway",
    etymology:
      "Greek chole = bile + Latin -in = substance suffix (acetylcholine) + Greek ergon = work + Latin via = road — neural circuits using acetylcholine as the primary neurotransmitter",
    aliases: [
      "cholinergic pathway",
      "cholinergic system",
      "cholinergic neuron",
      "cholinergic circuit",
      "cholinergic projection",
      "cholinergic tract",
      "cholinergic signaling",
      "cholinergic neurotransmission",
    ],
    type: "Signaling pathway",
    source:
      "Basal forebrain (nucleus basalis of Meynert) → cerebral cortex; brainstem pedunculopontine nucleus → thalamus/reticular formation; preganglionic sympathetic and parasympathetic fibers; postganglionic parasympathetic fibers; motor neurons at neuromuscular junction; sympathetic cholinergic sweat gland fibers",
    receptor:
      "Nicotinic receptors (ion channels) at autonomic ganglia and NMJ; muscarinic receptors (GPCRs M1–M5) at postganglionic parasympathetic effectors, sweat glands, and CNS targets",
    function:
      "Distributed acetylcholine-based neural circuits mediating cortical arousal and memory, REM sleep modulation, autonomic parasympathetic output, sympathetic sweat secretion, and skeletal muscle contraction.",
    mnemonic:
      "Nicotinic at ganglia and NMJ; Muscarinic at organ effectors — preganglionic fibers always cholinergic (both sympathetic and parasympathetic)",
    clinicalRelevance: [
      "Alzheimer disease — loss of basal forebrain cholinergic neurons → ↓ cortical ACh; donepezil/rivastigmine/galantamine inhibit AChE to ↑ synaptic ACh",
      "Myasthenia gravis — autoantibodies to nicotinic ACh receptors at NMJ → fatigable weakness",
      "Organophosphate poisoning — AChE inhibition → excess cholinergic signaling → SLUDGE (muscarinic) + fasciculations/weakness (nicotinic)",
      "Anticholinergic toxidrome — blockade of muscarinic pathways → dry skin, mydriasis, urinary retention, delirium",
      "Parkinson treatment — anticholinergics (benztropine) reduce relative cholinergic excess in striatum after dopamine loss",
      "Botulinum toxin — blocks presynaptic ACh release at NMJ → flaccid paralysis",
    ],
    boardsPearls: [
      "Cholinergic pathways = neurons/circuits using ACh — not the molecule alone (see acetylcholine entry)",
      "Basal forebrain cholinergic projections → cortex (attention, memory); lost early in Alzheimer",
      "Preganglionic autonomic fibers (sympathetic and parasympathetic) always release ACh onto nicotinic ganglionic receptors",
      "Postganglionic parasympathetic fibers release ACh onto muscarinic receptors at target organs",
      "Sympathetic postganglionic fibers are usually NE — exception: sweat glands are sympathetic cholinergic (M3)",
      "NMJ = motor neuron ACh → nicotinic Nm receptor → muscle depolarization",
      "vs adrenergic pathways — catecholamine (NE/Epi) sympathetic postganglionic signaling, not ACh (except sweat)",
      "Donepezil targets cholinergic deficit in Alzheimer — does not reverse amyloid pathology",
    ],
    distinguishFrom: [
      "Acetylcholine — neurotransmitter molecule itself, not the neural pathway descriptor",
      "Anticholinergics — drugs that block muscarinic cholinergic receptors, not pathways",
      "Cholinergic toxidrome — clinical excess cholinergic activity (SLUDGE), not anatomy",
      "Noradrenergic pathways — locus ceruleus NE projections; sympathetic postganglionic NE",
      "Dopaminergic pathways — substantia nigra → striatum; Parkinson, psychosis",
      "Muscarinic cholinergic receptors — postsynaptic receptor subtype, not the full pathway",
      "Nicotinic acetylcholine receptor — ligand-gated ion channel at NMJ/ganglia, not the pathway",
    ],
    pediatrics:
      "Neonatal myasthenia gravis from transplacental anti-AChR antibodies — cholinergic NMJ pathway dysfunction with hypotonia and poor feeding. Organophosphate exposure in children causes cholinergic crisis (miosis, bronchorrhea, SLUDGE) — atropine after decontamination. Anticholinergic toxidrome from diphenhydramine ingestion is common in toddlers.",
  },
  {
    id: "serotonin",
    name: "Serotonin",
    etymology: "Latin serum = whey + Greek tonos = tension; 5-hydroxytryptamine (5-HT) from tryptophan",
    aliases: [
      "serotonin",
      "seratonin",
      "5-ht",
      "5-hydroxytryptamine",
      "5 hydroxytryptamine",
      "5ht",
    ],
    type: "Neurotransmitter",
    source:
      "Raphe nuclei neurons in brainstem (CNS serotonergic pathways); enterochromaffin cells in GI mucosa; platelets uptake serotonin from plasma (platelets do not synthesize it)",
    receptor:
      "Multiple 5-HT receptor subtypes (5-HT1–5-HT7); mix of Gi, Gq, and ion-channel linked receptors — boards focus on 5-HT1 (anxiolytic/migraine), 5-HT2 (psychedelic/vascular), 5-HT3 (nausea, ion channel)",
    function:
      "Biogenic amine neurotransmitter regulating mood, sleep, appetite, thermoregulation, GI motility, and platelet aggregation; synthesized from tryptophan and terminated largely by presynaptic reuptake (SERT).",
    clinicalRelevance: [
      "SSRIs (fluoxetine, sertraline) — selective serotonin reuptake inhibition → ↑ synaptic 5-HT",
      "Serotonin syndrome — SSRI + MAOI or other serotonergic drugs → hyperthermia, clonus, agitation, autonomic instability",
      "Carcinoid syndrome — serotonin and histamine release → flushing, diarrhea, bronchospasm; urinary 5-HIAA elevated",
      "Triptans (5-HT1B/1D agonists) — acute migraine treatment",
      "Ondansetron — 5-HT3 antagonist for chemotherapy-induced nausea",
    ],
    boardsPearls: [
      "Synthesis: tryptophan → 5-HTP (tryptophan hydroxylase) → serotonin (aromatic L-amino acid decarboxylase); BH₄ cofactor like PAH",
      "Major metabolite 5-HIAA — elevated in carcinoid tumor workup",
      "Platelets store serotonin — contributes to primary hemostasis; SSRIs may ↑ bleeding risk",
      "MDMA and amphetamines increase synaptic serotonin release — serotonin syndrome risk with SSRIs",
      "vs dopamine/norepinephrine — separate catecholamine pathway from tyrosine, not tryptophan",
      "vs histamine — separate biogenic amine from histidine; both involved in carcinoid flushing",
    ],
    distinguishFrom: [
      "Tryptophan — essential amino acid precursor; not the active synaptic transmitter",
      "Dopamine — catecholamine from tyrosine; Parkinson and psychosis pathways",
      "Histamine — from histidine; allergy and gastric acid, not mood/platelet primary role",
      "Melatonin — also from tryptophan but downstream of serotonin N-acetylation; circadian hormone",
      "Serotonin syndrome — clinical toxicity state, not the molecule itself",
    ],
    pediatrics:
      "SSRIs used cautiously in pediatric depression with monitoring for activation and suicidality; carcinoid tumors are rare in children but 5-HIAA remains the classic screening metabolite.",
  },
  {
    id: "substance-p",
    name: "Substance P",
    etymology:
      "substance = material + P = powder (original isolation from brain acetone powder fraction)",
    aliases: [
      "substance p",
      "substance-p",
      "sp",
      "neurokinin a",
      "nk-a",
      "tachykinin substance p",
      "substance p peptide",
    ],
    type: "Neurotransmitter",
    source:
      "Sensory C-fiber neurons, dorsal horn interneurons, enteric nervous system, brainstem; stored in synaptic vesicles and released with nociceptive and inflammatory stimuli",
    receptor: "Neurokinin-1 (NK1) receptor — GPCR coupled to Gq/PLC",
    function:
      "Tachykinin neuropeptide mediating pain transmission, neurogenic inflammation, and emesis — promotes vasodilation, plasma extravasation, and spinal cord nociceptive signaling when released with CGRP from sensory nerve endings.",
    clinicalRelevance: [
      "Central sensitization in chronic pain and fibromyalgia (↑ substance P in CSF in some studies)",
      "Neurogenic inflammation after tissue injury or nerve activation",
      "NK1 receptor antagonists (aprepitant) prevent chemotherapy-induced nausea and vomiting",
      "Capsaicin (TRPV1 agonist) causes substance P depletion from sensory neurons with repeated application",
      "Carcinoid and other neuroendocrine tumors may secrete tachykinins along with serotonin",
    ],
    boardsPearls: [
      "Substance P — tachykinin neuropeptide; binds NK1 receptor",
      "Released from sensory C-fibers with pain and inflammation",
      "NK1 antagonists (aprepitant) — antiemetic for chemotherapy-induced nausea",
      "Capsaicin depletes substance P from peripheral nociceptors",
      "vs bradykinin — kinin from kallikrein; substance P is neuropeptide from neurons",
      "vs histamine — mast cell mediator; substance P from nociceptive neurons",
    ],
    distinguishFrom: [
      "Bradykinin — plasma kinin causing pain and angioedema; degraded by ACE",
      "Histamine — H1-mediated allergy and gastric acid; not primary spinal pain transmitter",
      "Serotonin — indoleamine from tryptophan; mood/GI/platelet roles",
      "CGRP — co-released neuropeptide causing vasodilation; distinct receptor",
      "Neurokinin B — related tachykinin with preferential NK3 receptor activity",
    ],
    pediatrics:
      "NK1 antagonists used for pediatric chemotherapy-induced nausea at weight-based dosing; substance P–mediated neurogenic inflammation follows same nociceptor biology in children.",
  },
  {
    id: "cgrp",
    name: "CGRP",
    etymology:
      "calcitonin gene-related peptide — peptide product of alternative splicing of the calcitonin (CALCA) gene; Greek peptos = digested",
    aliases: [
      "cgrp",
      "calcitonin gene-related peptide",
      "calcitonin gene related peptide",
      "calcitonin-gene-related peptide",
      "alpha-cgrp",
      "α-cgrp",
      "beta-cgrp",
      "β-cgrp",
    ],
    type: "Peptide hormone",
    source:
      "Sensory neurons (especially trigeminal ganglion C-fibers), enteric neurons, and vascular endothelium — co-released with substance P from activated nociceptive nerve terminals in the trigeminovascular system",
    receptor:
      "CGRP receptor — heterodimer of CLR (calcitonin receptor-like receptor) and RAMP1 (receptor activity-modifying protein 1); Gs-coupled → ↑ cAMP",
    function:
      "Potent vasodilator and mediator of neurogenic inflammation — promotes arterial dilation, plasma protein extravasation, and central nociceptive transmission; central to migraine pathophysiology when released from trigeminal afferents innervating meningeal vessels.",
    clinicalRelevance: [
      "Migraine attack — trigeminal activation → CGRP release → meningeal vasodilation and pain",
      "Triptans (5-HT1B/1D agonists) — inhibit trigeminal CGRP release (abortive migraine mechanism)",
      "CGRP monoclonal antibodies (erenumab — receptor; galcanezumab, fremanezumab — ligand) — migraine prophylaxis",
      "Gepants (ubrogepant, rimegepant) — oral CGRP receptor antagonists for acute migraine",
      "Pregabalin/gabapentin — ↓ CGRP release via calcium channel modulation in pain pathways",
    ],
    boardsPearls: [
      "CGRP = calcitonin gene-related peptide; key migraine neuropeptide",
      "Trigeminovascular system — trigeminal nerve releases CGRP onto meningeal vessels → vasodilation + headache",
      "Triptans ↓ CGRP release; CGRP antagonists treat/prevent migraine",
      "Co-released with substance P from sensory neurons — neurogenic inflammation",
      "vs calcitonin — separate peptide from same gene family; calcitonin lowers Ca²⁺, CGRP vasodilates",
      "vs substance P — tachykinin pain peptide; distinct NK1 receptor; often co-released",
      "CLR + RAMP1 = functional CGRP receptor on boards",
    ],
    distinguishFrom: [
      "Calcitonin — thyroid C-cell hormone lowering serum calcium; different physiologic role despite shared gene origin",
      "Substance P — tachykinin neuropeptide; NK1 receptor; co-released but distinct signaling",
      "VIP (vasoactive intestinal peptide) — different vasodilatory neuropeptide in gut and autonomic circuits",
      "Serotonin — triptans act via 5-HT1 receptors upstream of CGRP release, not CGRP itself",
      "Parathyroid hormone — calcium homeostasis hormone; unrelated to CGRP migraine pathway",
      "Neuropeptide Y — appetite/vasoconstrictor peptide; not migraine mediator",
    ],
    pediatrics:
      "Pediatric migraine involves same trigeminovascular CGRP biology; triptans and NSAIDs remain primary abortive agents in adolescents. CGRP monoclonal antibodies are used in adolescent migraine prophylaxis in specialist practice.",
  },
  {
    id: "neuropeptide",
    name: "Neuropeptide",
    etymology:
      "Greek neuron = nerve + peptos = digested (peptide) — short peptide neurotransmitters or neuromodulators synthesized in neurons and released from dense-core vesicles",
    aliases: [
      "neuropeptide",
      "neural peptide",
      "neuropeptide transmitter",
      "peptide neurotransmitter",
      "peptide neuromodulator",
    ],
    type: "Neurotransmitter",
    source:
      "Synthesized in neuronal cell body, transported to axon terminals, packaged in dense-core secretory granules — released from sensory neurons, hypothalamic neurons, autonomic fibers, and enteric nervous system with sustained or high-frequency stimulation",
    receptor:
      "Metabotropic GPCRs (most neuropeptides) — NK1 (substance P), CGRP receptor (CLR/RAMP1), Y receptors (NPY), opioid receptors (endorphins/enkephalins), melanocortin receptors (α-MSH)",
    function:
      "Class of peptide signaling molecules mediating pain (substance P, CGRP), appetite (NPY, α-MSH), stress responses (CRH), and autonomic/enteric coordination (VIP) — slower onset and longer duration than small-molecule neurotransmitters due to peptidergic release kinetics.",
    clinicalRelevance: [
      "Migraine — trigeminal neuropeptides CGRP and substance P drive neurogenic inflammation",
      "Chemotherapy nausea — NK1 antagonists (aprepitant) block substance P at CTZ",
      "Obesity — hypothalamic neuropeptides NPY (orexigenic) vs α-MSH/POMC (anorexigenic)",
      "Chronic pain — substance P and CGRP in central sensitization",
      "Opioid analgesia — endogenous opioid neuropeptides (β-endorphin, enkephalins) at μ receptors",
    ],
    boardsPearls: [
      "Neuropeptides = peptide neurotransmitters in dense-core vesicles — slower, longer-acting than classic small-molecule transmitters",
      "Examples: substance P, CGRP, NPY, VIP, CRH, endorphins, oxytocin, ADH (some classify as hormones too)",
      "vs biogenic amines — small monoamines (dopamine, serotonin, NE) in small synaptic vesicles",
      "vs amino acid transmitters — glutamate, GABA, glycine — ionotropic/fast synaptic signaling",
      "Substance P → NK1; CGRP → CLR/RAMP1; NPY → Y receptors — each neuropeptide has specific receptor",
      "Triptans ↓ neuropeptide (CGRP) release from trigeminal neurons",
      "Capsaicin depletes substance P from peripheral nociceptors",
    ],
    distinguishFrom: [
      "Biogenic amines — dopamine, serotonin, NE, histamine; small molecules not peptide chains",
      "Amino acid neurotransmitters — glutamate, GABA; fast ionotropic signaling",
      "Peptide hormones — some overlap (oxytocin, ADH); neuropeptide emphasizes neural release context",
      "Cytokines — immune peptides (IL-1, TNF); not primarily neuronal transmitters",
      "Neuropeptide Y — specific neuropeptide, not the general class",
      "Protein hormones — insulin, growth hormone; much larger circulating hormones",
    ],
    pediatrics:
      "Neuropeptide signaling pathways are active from fetal development — hypothalamic NPY/α-MSH circuits regulate infant feeding. Substance P–mediated nociception is present in neonates; procedural pain requires analgesia.",
  },
  {
    id: "nitric-oxide",
    name: "Nitric oxide (NO)",
    etymology: "nitric = nitrogen-derived + oxide = oxygen compound",
    aliases: [
      "nitric oxide",
      "endothelium-derived relaxing factor",
      "edrf",
    ],
    type: "Gasotransmitter",
    source:
      "Endothelial cells (eNOS), macrophages (iNOS), neurons (nNOS); synthesized from L-arginine by nitric oxide synthase (NOS)",
    receptor: "Soluble guanylyl cyclase (intracellular; not a membrane receptor)",
    function:
      "Diffuses into vascular smooth muscle → activates guanylyl cyclase → ↑ cGMP → smooth muscle relaxation and vasodilation.",
    clinicalRelevance: [
      "Nitrates (nitroglycerin) → donate NO → vasodilation in angina",
      "Sildenafil ↑ cGMP by inhibiting PDE-5 — contraindicated with nitrates (severe hypotension)",
      "Pulmonary hypertension treated with NO inhalation or PDE-5 inhibitors",
    ],
    boardsPearls: [
      "NO → guanylyl cyclase → cGMP → vasodilation (opposite of endothelin pathway)",
      "Nitrates + PDE-5 inhibitors = absolute contraindication",
      "NOS requires O₂, NADPH, and arginine — inhibited by asymmetric dimethylarginine (ADMA)",
    ],
    distinguishFrom: [
      "Nitric oxide synthase (NOS) — enzyme that synthesizes NO from L-arginine; NO is the product",
      "Nitrous oxide (N₂O) — inhaled anesthetic, not the endogenous vasodilator NO",
      "Nitroglycerin — prodrug that releases NO; not the same as endogenous NO signaling molecule",
    ],
    pediatrics:
      "Inhaled NO for persistent pulmonary hypertension of the newborn (PPHN) — selective pulmonary vasodilation.",
  },
  {
    id: "cgmp",
    name: "Cyclic GMP (cGMP)",
    etymology: "cyclic = ring-shaped + guanosine = guanine nucleoside + monophosphate = one phosphate",
    aliases: [
      "cgmp",
      "cyclic gmp",
      "cyclic guanosine monophosphate",
      "3',5'-cyclic gmp",
    ],
    type: "Second messenger",
    source:
      "Synthesized from GTP by guanylyl cyclase (soluble, activated by NO; or natriuretic peptide receptor–linked membrane form)",
    receptor: "Protein kinase G (PKG), cGMP-gated ion channels, phosphodiesterases",
    function:
      "Second messenger mediating vasodilation, natriuresis, and smooth muscle relaxation; degraded by phosphodiesterases (PDE-5 in vascular smooth muscle).",
    clinicalRelevance: [
      "↑ cGMP → vascular smooth muscle relaxation (NO and natriuretic peptide pathways)",
      "PDE-5 inhibitors (sildenafil) block cGMP degradation → prolonged vasodilation",
      "Natriuretic peptides (ANP/BNP) activate membrane guanylyl cyclase → ↑ cGMP → natriuresis",
    ],
    boardsPearls: [
      "NO → ↑ cGMP; PDE-5 breaks down cGMP — sildenafil inhibits PDE-5",
      "cGMP vs cAMP: cAMP from adenylyl cyclase (β-receptors, glucagon); cGMP from guanylyl cyclase (NO, ANP/BNP)",
      "Blue-tinged vision with sildenafil — PDE-6 (retina) also degraded when PDE-5 inhibited",
    ],
    distinguishFrom: [
      "cAMP — adenylyl cyclase second messenger (β-adrenergic, glucagon, PTH)",
      "GTP — substrate for cGMP synthesis, not the active second messenger",
    ],
    pediatrics:
      "Same NO–cGMP pathway in PPHN; sildenafil approved for pediatric PAH (weight-based dosing).",
  },
  {
    id: "prostaglandin",
    name: "Prostaglandin",
    etymology: "Greek prostates = standing before/prostate + gland = secreting organ",
    aliases: [
      "prostaglandin",
      "pge2",
      "prostaglandin e2",
      "prostaglandin e1",
      "pge1",
      "prostaglandin i2",
      "pgi2",
      "prostacyclin",
    ],
    type: "Hormone",
    source:
      "Synthesized from arachidonic acid via COX pathway in most tissues; PGE₂ widespread, PGI₂ (prostacyclin) from endothelium, PGF₂α from uterus",
    receptor: "GPCRs (EP, IP, FP subtypes) — tissue-specific effects",
    function:
      "Local autacoids mediating inflammation, fever, pain sensitization, gastric mucosal protection, renal afferent vasodilation, uterine contraction, and ductus arteriosus patency (PGE).",
    clinicalRelevance: [
      "NSAIDs ↓ prostaglandins → analgesia/antipyresis but also GI ulcers and ↓ renal perfusion",
      "PGE₁ (alprostadil) keeps ductus arteriosus open in ductal-dependent congenital heart disease",
      "PGE₂ mediates fever via hypothalamic thermoregulation",
      "PGI₂ (prostacyclin) opposes thromboxane — vasodilation and inhibits platelet aggregation",
    ],
    boardsPearls: [
      "COX converts arachidonic acid → PGH₂ → tissue-specific prostaglandins",
      "PGE₂: gastric mucosal protection, renal afferent dilation — lost with NSAIDs",
      "Prostaglandin E1 opens ductus in cyanotic CHD; indomethacin closes PDA in premies",
      "PGI₂ vs thromboxane A₂ — opposing effects on platelets and vessels",
    ],
    distinguishFrom: [
      "Leukotrienes — lipoxygenase pathway, bronchoconstriction in asthma",
      "Thromboxane A₂ — platelet aggregation and vasoconstriction, not general mucosal protection",
      "Histamine — separate mediator in allergy, not arachidonic acid derived",
    ],
    pediatrics:
      "Prostaglandin E1 infusion critical for ductal-dependent lesions (e.g., hypoplastic left heart, interrupted aortic arch) until surgery; monitor for apnea and fever.",
  },
  {
    id: "leukotriene",
    name: "Leukotriene",
    etymology: "Greek leukos = white cell + tri- = three + -ene = double-bond hydrocarbon",
    aliases: [
      "leukotriene",
      "ltb4",
      "ltb₄",
      "leukotriene b4",
      "leukotriene b₄",
      "ltc4",
      "ltd4",
      "lte4",
      "slow-reacting substance of anaphylaxis",
      "srs-a",
    ],
    type: "Hormone",
    source:
      "Synthesized from arachidonic acid via 5-lipoxygenase pathway in mast cells, eosinophils, basophils, and macrophages; not stored preformed (synthesized on demand after PLA₂ activation)",
    receptor:
      "LTB₄ — BLT1/BLT2 (chemotaxis); LTC₄/LTD₄/LTE₄ (cysteinyl leukotrienes) — CysLT1/CysLT2 (bronchoconstriction, vascular permeability)",
    function:
      "Eicosanoid mediators of inflammation: LTB₄ is a potent neutrophil chemoattractant; cysteinyl leukotrienes (LTC₄, LTD₄, LTE₄) cause bronchoconstriction, increased vascular permeability, and mucus secretion.",
    clinicalRelevance: [
      "Asthma late-phase response — cysteinyl leukotrienes cause prolonged bronchoconstriction after allergen exposure",
      "Aspirin-exacerbated respiratory disease — shunting to leukotriene pathway when COX blocked",
      "Montelukast and zafirlukast — CysLT1 receptor antagonists for asthma and allergic rhinitis",
      "Zileuton — 5-lipoxygenase inhibitor ↓ leukotriene synthesis",
      "Anaphylaxis — leukotrienes contribute alongside histamine to bronchospasm and edema",
    ],
    boardsPearls: [
      "Lipoxygenase pathway: arachidonic acid → 5-LOX → leukotrienes (not COX/prostaglandins)",
      "Cysteinyl leukotrienes (LTC₄/D₄/E₄) — slow-reacting substance of anaphylaxis (SRS-A); potent bronchoconstrictors",
      "LTB₄ — major neutrophil chemoattractant linking to chemotaxis",
      "Leukotriene modifiers (montelukast) for mild asthma or aspirin-exacerbated respiratory disease",
      "Corticosteroids ↓ phospholipase A₂ upstream — ↓ leukotriene production",
    ],
    distinguishFrom: [
      "Histamine — preformed mast cell mediator; faster onset, H1/H2 receptors",
      "Prostaglandins — COX pathway from arachidonic acid; PGE₂ causes fever and gastric protection",
      "Thromboxane A₂ — COX pathway in platelets; aggregation and vasoconstriction",
      "Chemokines (IL-8) — peptide chemoattractants, not lipoxygenase eicosanoids",
    ],
    pediatrics:
      "Montelukast approved for pediatric asthma and allergic rhinitis; same CysLT1 mechanism as in adults.",
  },
  {
    id: "cysteinyl-leukotriene",
    name: "Cysteinyl Leukotriene",
    etymology:
      "cysteinyl = cysteine-containing glutathione-derived peptide moiety + leukotriene = lipoxygenase eicosanoid — LTC₄, LTD₄, and LTE₄ subclass conjugated to cysteinyl peptides that act as slow-reacting mediators of anaphylaxis",
    aliases: [
      "cysteinyl leukotriene",
      "cysteinyl lt",
      "cysteinyl-leukotriene",
      "cyslt",
      "cysteinyl leukotriene receptor ligand",
      "peptidoleukotriene",
      "peptide leukotriene",
      "ltc4 ltd4 lte4",
      "slow reacting substance of anaphylaxis",
      "srs-a",
    ],
    type: "Hormone",
    source:
      "Synthesized on demand from arachidonic acid via 5-lipoxygenase → LTA₄ → LTC₄ synthase (glutathione conjugation) in mast cells, eosinophils, basophils, and macrophages; LTC₄ converted to LTD₄ (γ-glutamyl transpeptidase) and LTE₄ (dipeptidase)",
    receptor:
      "CysLT1 and CysLT2 GPCRs — CysLT1 mediates most bronchoconstriction and vascular permeability; montelukast and zafirlukast are selective CysLT1 antagonists",
    function:
      "Potent inflammatory eicosanoids causing bronchoconstriction, increased microvascular permeability, mucus hypersecretion, and eosinophil recruitment — major mediators of asthma late-phase response and allergic rhinitis congestion hours after allergen exposure; collectively termed slow-reacting substance of anaphylaxis (SRS-A).",
    clinicalRelevance: [
      "Asthma late-phase bronchoconstriction — cysteinyl leukotrienes peak hours after allergen",
      "Allergic rhinitis and seasonal allergies — nasal congestion and airway hyperreactivity",
      "Aspirin-exacerbated respiratory disease — COX inhibition shunts arachidonate to ↑ cysteinyl leukotrienes",
      "Anaphylaxis — contribute to bronchospasm and edema alongside histamine",
      "Montelukast and zafirlukast — CysLT1 receptor antagonists",
      "Zileuton — 5-lipoxygenase inhibitor reduces all leukotriene synthesis upstream",
    ],
    boardsPearls: [
      "Cysteinyl leukotrienes = LTC₄, LTD₄, LTE₄ — SRS-A mediators",
      "Arachidonic acid → 5-LOX → LTA₄ → LTC₄ → LTD₄ → LTE₄",
      "Potent bronchoconstrictors — more sustained than histamine in asthma late phase",
      "Montelukast blocks CysLT1 receptor — asthma and allergic rhinitis",
      "vs LTB₄ — neutrophil chemoattractant; NOT cysteinyl (uses BLT receptors)",
      "vs prostaglandins — COX pathway; leukotrienes are lipoxygenase pathway",
      "Aspirin-exacerbated respiratory disease — ↑ cysteinyl leukotrienes when COX blocked",
      "Corticosteroids ↓ PLA₂ upstream — ↓ leukotriene production",
    ],
    distinguishFrom: [
      "Leukotriene B₄ (LTB₄) — chemotactic eicosanoid; BLT receptors, not cysteinyl",
      "Leukotriene D₄ — specific cysteinyl member; montelukast target ligand",
      "Histamine — preformed mast cell mediator; faster H1-mediated effects",
      "Prostaglandin D₂ — COX pathway mast cell product",
      "Montelukast — CysLT1 antagonist drug, not the leukotriene molecule",
      "Chemokines — peptide mediators, not lipoxygenase eicosanoids",
    ],
    pediatrics:
      "Montelukast approved for pediatric asthma and allergic rhinitis — blocks cysteinyl leukotriene effects at CysLT1. Same late-phase leukotriene biology drives childhood asthma exacerbations after viral or allergen triggers.",
  },
  {
    id: "leukotriene-d4",
    name: "Leukotriene D₄",
    etymology:
      "Greek leukos = white cell + tri- = three + -ene = double bond + D = fourth cysteinyl member + 4 = structural variant — cysteinyl leukotriene derived from LTC₄ by removal of glutamic acid",
    aliases: [
      "leukotriene d4",
      "leukotriene d₄",
      "leukotriene d-4",
      "ltd4",
      "ltd₄",
      "ltd 4",
      "leukotrine d4",
      "leukotrine d₄",
      "leukotrine d-4",
      "cysteinyl leukotriene d4",
      "cysteinyl leukotriene d₄",
      "leukotriene d",
      "leukotriene d four",
    ],
    type: "Hormone",
    source:
      "Synthesized on demand from arachidonic acid via 5-lipoxygenase → LTA₄ → LTC₄ (glutathione conjugation) → LTD₄ (γ-glutamyl transpeptidase removes glutamate) in mast cells, eosinophils, basophils, and macrophages",
    receptor:
      "CysLT1 and CysLT2 receptors — GPCR-mediated smooth muscle contraction and ↑ vascular permeability; montelukast and zafirlukast are selective CysLT1 antagonists",
    function:
      "Potent cysteinyl leukotriene mediator of bronchoconstriction, mucus secretion, and microvascular leakage — major component of slow-reacting substance of anaphylaxis (SRS-A) alongside LTC₄ and LTE₄; drives asthma late-phase response hours after allergen exposure.",
    clinicalRelevance: [
      "Asthma late-phase bronchoconstriction after allergen challenge",
      "Anaphylaxis — synergizes with histamine for bronchospasm and angioedema",
      "Aspirin-exacerbated respiratory disease — COX blockade shunts arachidonate to ↑ cysteinyl leukotrienes including LTD₄",
      "Allergic rhinitis — increased nasal vascular permeability",
    ],
    boardsPearls: [
      "LTD₄ = cysteinyl leukotriene; potent bronchoconstrictor via CysLT1",
      "Pathway: arachidonic acid → 5-LOX → LTA₄ → LTC₄ → LTD₄ → LTE₄",
      "Montelukast — CysLT1 receptor antagonist blocks LTD₄/LTE₄ effects",
      "Zileuton — inhibits 5-LOX upstream, ↓ all leukotrienes including LTD₄",
      "vs LTB₄ — chemotactic for neutrophils; not cysteinyl leukotriene",
      "vs histamine — preformed, faster; LTD₄ synthesized de novo in late phase",
      "SRS-A = LTC₄ + LTD₄ + LTE₄",
    ],
    distinguishFrom: [
      "Leukotriene B₄ (LTB₄) — neutrophil chemoattractant; BLT receptors, not CysLT",
      "Leukotriene C₄ (LTC₄) — precursor cysteinyl leukotriene before glutamate removal",
      "Leukotriene E₄ (LTE₄) — downstream metabolite after glycine removal from LTD₄",
      "Leukotrienes — general class entry; LTD₄ is specific cysteinyl member",
      "Histamine — preformed mast cell mediator; H1 receptors",
      "Prostaglandin D₂ — COX pathway mast cell product; not lipoxygenase leukotriene",
    ],
    pediatrics:
      "Montelukast blocks CysLT1-mediated effects of LTD₄ in pediatric asthma and allergic rhinitis; same late-phase leukotriene biology as adults.",
  },
  {
    id: "thromboxane-a2",
    name: "Thromboxane A₂",
    etymology: "Greek thrombos = clot + oxane = oxygen ring + A2 = second A-series compound",
    aliases: [
      "thromboxane a2",
      "thromboxane a₂",
      "thromboxane",
      "thromboxane 2",
      "txa2",
      "txa₂",
    ],
    type: "Hormone",
    source:
      "Synthesized in platelets from PGH₂ by thromboxane synthase; short half-life (seconds)",
    receptor: "TP receptor (GPCR) on platelets and vascular smooth muscle",
    function:
      "Potent platelet activator and vasoconstrictor; promotes aggregation, granule release, and local thrombus formation.",
    clinicalRelevance: [
      "Aspirin irreversibly inhibits platelet COX-1 → ↓ thromboxane A₂ → antiplatelet effect",
      "Balance with prostacyclin (PGI₂) from endothelium — aspirin affects platelet TXA₂ more than endothelial PGI₂ at low doses",
      "↑ thromboxane activity contributes to arterial thrombosis in ACS",
    ],
    boardsPearls: [
      "Thromboxane A₂: platelet aggregation + vasoconstriction — key target of aspirin",
      "Aspirin ↓ TXA₂ synthesis in platelets (no nucleus → effect lasts platelet lifespan)",
      "NSAIDs reversibly inhibit COX — platelet function recovers as drug clears",
      "PGI₂ (prostacyclin) from endothelium opposes TXA₂ — vasodilation, anti-aggregation",
    ],
    distinguishFrom: [
      "Prostacyclin (PGI₂) — endothelial, vasodilates and inhibits platelets",
      "ADP — separate platelet activation pathway (P2Y12 inhibitors: clopidogrel)",
      "Thrombin — coagulation cascade protease, not eicosanoid",
    ],
    pediatrics:
      "Same aspirin/COX-1 mechanism in children; Reye syndrome risk with aspirin in viral illness — use alternatives for fever in pediatrics.",
  },
  {
    id: "platelet-activating-factor",
    name: "Platelet-Activating Factor",
    etymology:
      "platelet + activating + factor — phospholipid-derived autacoid (1-O-alkyl-2-acetyl-sn-glycero-3-phosphocholine) that potently activates platelets and mediates inflammation",
    aliases: [
      "platelet-activating factor",
      "platelet activating factor",
      "paf",
      "paf-acether",
      "acetyl glyceryl ether phosphorylcholine",
      "agepc",
    ],
    type: "Metabolite",
    mnemonic: "PAF = Potent Activator of platelets + Anaphylaxis/asthma Factor — think shock, bronchospasm, and aggregation in acute inflammation",
    source:
      "Synthesized by endothelial cells, platelets, neutrophils, macrophages, and mast cells from membrane phospholipids via PLA₂ and PAF acetyltransferase; released during inflammation, anaphylaxis, and tissue injury",
    receptor: "PAF receptor (PAFR) — GPCR on platelets, leukocytes, and vascular endothelium",
    function:
      "Potent pro-inflammatory lipid mediator — activates and aggregates platelets, increases vascular permeability, causes bronchoconstriction and hypotension, recruits and activates neutrophils; central to anaphylaxis, asthma, shock, and ischemia-reperfusion injury.",
    clinicalRelevance: [
      "Anaphylaxis — mast cell degranulation releases PAF contributing to bronchospasm, hypotension, and urticaria",
      "Asthma — PAF bronchoconstriction and airway inflammation",
      "Sepsis and septic shock — PAF-mediated vasodilation and capillary leak",
      "Ischemia-reperfusion injury — PAF from activated endothelium and leukocytes",
      "Gastrointestinal mucosal injury — PAF implicated in NSAID-related ulcer pathogenesis",
    ],
    boardsPearls: [
      "PAF = platelet-activating factor — phospholipid mediator, not peptide cytokine",
      "Extremely potent at nanomolar concentrations — platelet aggregation, bronchoconstriction, hypotension",
      "Anaphylaxis triad involves histamine, leukotrienes, and PAF among mediators",
      "Synthesized from membrane phospholipid via PLA₂ pathway — same arachidonate precursor pool as eicosanoids",
      "vs thromboxane A₂ — eicosanoid from COX pathway; PAF is separate alkyl-phospholipid mediator",
      "vs histamine — mast cell vasoactive amine; PAF is lipid with broader inflammatory effects",
      "PAF receptor antagonists studied in asthma and shock (limited clinical use on boards)",
    ],
    distinguishFrom: [
      "Thromboxane A₂ — COX-derived eicosanoid promoting platelet aggregation",
      "ADP — nucleotide platelet activator (P2Y12 receptor); separate pathway from PAF",
      "Histamine — biogenic amine from mast cells in type I hypersensitivity",
      "Leukotrienes — lipoxygenase pathway eicosanoids; bronchoconstriction in asthma",
      "Prostacyclin (PGI₂) — anti-aggregatory eicosanoid opposing thromboxane",
      "Tissue factor — initiates coagulation cascade; not a lipid inflammatory mediator",
    ],
    pediatrics:
      "Anaphylaxis in children involves the same PAF-mediated vascular and bronchial effects; epinephrine remains first-line. Asthma exacerbations share PAF/leukotriene bronchoconstrictive pathways — inhaled corticosteroids and bronchodilators are mainstay therapy.",
  },
  {
    id: "p2y12-adp-receptor",
    name: "P2Y12 ADP Receptor",
    etymology: "P = purinergic + 2 = G-protein–coupled purinoceptor family + Y = pyrimidine (ADP/UTP preference) + 12 = subtype number + ADP = adenosine diphosphate",
    aliases: [
      "p2y12 adp receptor",
      "p2y12 receptor",
      "p2y12",
      "p2y12 adp",
      "adp p2y12 receptor",
      "platelet p2y12 receptor",
      "p2y12 adp receptor antagonist target",
      "adp receptor",
      "platelet adp receptor",
      "adp receptor platelet",
      "p2y12 platelet receptor",
    ],
    type: "Signaling pathway",
    mnemonic: "P2Y12 = Platelet ADP pathway #12 — block with -grel drugs (clopidogrel, prasugrel, ticagrelor) in ACS DAPT",
    source:
      "ADP released from activated platelets, dense granules, and injured endothelium/red cells; acts in autocrine/paracrine fashion to amplify platelet activation",
    receptor:
      "Gi-coupled GPCR on platelet surface → inhibits adenylyl cyclase → ↓ cAMP → promotes inside-out signaling of GPIIb/IIIa (integrin αIIbβ3) to bind fibrinogen and aggregate",
    function:
      "Central ADP-dependent amplification of platelet activation — sustains aggregation after initial injury (complements thromboxane A₂ and thrombin pathways); required for stable arterial thrombus formation in ACS and post-PCI.",
    clinicalRelevance: [
      "P2Y12 inhibitors — clopidogrel, prasugrel, ticagrelor (oral); cangrelor (IV) — cornerstone of DAPT with aspirin in ACS and after stenting",
      "CYP2C19 poor metabolizers — reduced clopidogrel activation → less antiplatelet effect",
      "Bleeding risk with DAPT; hold before surgery per guidelines",
      "Ticagrelor — reversible inhibitor; dyspnea side effect; potent than clopidogrel",
      "Prasugrel — more potent thienopyridine; avoid in prior stroke/TIA (higher ICH risk)",
    ],
    boardsPearls: [
      "P2Y12 = Gi-coupled ADP receptor on platelets → sustained aggregation via GPIIb/IIIa activation",
      "DAPT = aspirin (COX-1/TXA₂) + P2Y12 inhibitor (ADP pathway)",
      "Clopidogrel/prasugrel — irreversible thienopyridine prodrugs; ticagrelor — reversible non-thienopyridine",
      "CYP2C19 activates clopidogrel — poor metabolizers have reduced efficacy",
      "vs GPIIb/IIIa inhibitors (abciximab) — block final common integrin, not ADP receptor",
      "vs aspirin — aspirin blocks thromboxane A₂ synthesis; P2Y12 blocks ADP signaling (complementary)",
      "ACS/NSTEMI/STEMI post-PCI — dual antiplatelet therapy standard",
    ],
    distinguishFrom: [
      "P2Y1 receptor — separate ADP receptor contributing to shape change and initial aggregation; P2Y12 is main sustained aggregation signal",
      "Thromboxane A₂ (TP receptor) — eicosanoid platelet pathway targeted by aspirin",
      "GPIIb/IIIa (integrin αIIbβ3) — final fibrinogen receptor; inhibited by abciximab/eptifibatide",
      "Thrombin (PAR-1) — protease-activated receptor pathway on platelets",
      "COX-1 — enzyme for thromboxane synthesis, not ADP receptor",
    ],
    pediatrics:
      "Atherosclerotic ACS antiplatelet protocols apply to adolescents; aspirin avoided for fever in viral illness (Reye risk). Kawasaki disease uses aspirin at anti-inflammatory doses with different risk-benefit than adult DAPT.",
  },
  {
    id: "oxytocin",
    name: "Oxytocin",
    etymology: "Greek oxys = swift + tokos = birth",
    aliases: ["oxytocin", "pitocin"],
    type: "Peptide hormone",
    source:
      "Synthesized in hypothalamic paraventricular and supraoptic nuclei; stored and released from posterior pituitary (neurohypophysis)",
    receptor: "Oxytocin receptor (OTR; Gq-coupled GPCR) on myometrium and mammary myoepithelial cells",
    function:
      "Stimulates uterine smooth muscle contraction during labor; triggers milk ejection (let-down reflex) by contracting myoepithelial cells around alveoli.",
    clinicalRelevance: [
      "Exogenous oxytocin (Pitocin) for labor induction and augmentation",
      "Milk ejection reflex — suckling afferents → posterior pituitary oxytocin release",
      "Uterine atony postpartum — oxytocin first-line to reduce hemorrhage",
      "May modulate social bonding and uterine involution (secondary boards context)",
    ],
    boardsPearls: [
      "Posterior pituitary hormones: oxytocin + ADH (vasopressin) — both made in hypothalamus",
      "Oxytocin → uterine contraction + milk ejection; ADH → water reabsorption",
      "Pitocin augments labor; monitor for uterine tachysystole and fetal distress",
      "Suckling triggers oxytocin — prolactin drives milk production (anterior pituitary)",
    ],
    distinguishFrom: [
      "ADH (vasopressin) — water retention via V2 receptors; diabetes insipidus when deficient",
      "Prolactin — anterior pituitary; milk synthesis, not ejection",
      "Prostaglandin F₂α — also uterotonic; used for cervical ripening and abortion",
    ],
    pediatrics:
      "Neonatal breastfeeding establishes suckling reflex → maternal oxytocin release; preterm infants may need lactation support but same hormonal axis.",
  },
  {
    id: "vasopressin",
    name: "Vasopressin",
    etymology: "Latin vas = vessel + pressus = pressed + -in = protein suffix",
    aliases: [
      "vasopressin",
      "antidiuretic hormone",
      "adh",
      "arginine vasopressin",
      "avp",
      "pitressin",
    ],
    type: "Peptide hormone",
    source:
      "Synthesized in hypothalamic supraoptic and paraventricular nuclei; stored and released from posterior pituitary",
    receptor:
      "V2 receptors (collecting duct; Gs → cAMP → aquaporin-2 insertion); V1 receptors (vascular smooth muscle vasoconstriction)",
    function:
      "Promotes free water reabsorption in renal collecting duct via aquaporin-2; at high levels causes vasoconstriction through V1 receptors.",
    clinicalRelevance: [
      "Central diabetes insipidus — deficient ADH → dilute polyuria and hypernatremia",
      "SIADH — inappropriate ADH → euvolemic hyponatremia with concentrated urine",
      "Desmopressin (DDAVP) — V2-selective analog for central DI and bleeding disorders",
      "Vasopressin infusion used in vasodilatory/septic shock (V1 effect)",
    ],
    boardsPearls: [
      "Posterior pituitary hormones: ADH + oxytocin — both made in hypothalamus",
      "DI: high serum osm + low urine osm; SIADH: low serum osm + inappropriately concentrated urine",
      "Desmopressin treats central DI; nephrogenic DI does not respond (collecting duct defect)",
      "Ethanol inhibits ADH — beer potomania/hyponatremia context",
      "V1 vasoconstriction — exogenous vasopressin (pitressin) for vasodilatory shock and variceal bleeding",
      "V2 water retention — aquaporin-2 insertion in collecting duct principal cells",
      "Mnemonic: ADH Adds H₂O — concentrates urine when serum osmolality is high",
      "CRH and vasopressin from PVN synergize to ↑ ACTH during stress",
    ],
    distinguishFrom: [
      "Oxytocin — uterine contraction and milk ejection, not primary water retention hormone",
      "Aldosterone — Na⁺ retention in distal nephron; ADH reabsorbs free water",
      "ANP/BNP — promote natriuresis; oppose volume retention",
    ],
    pediatrics:
      "Central DI in children may follow head trauma or craniopharyngioma; desmopressin is main therapy. SIADH occurs with CNS infection, pulmonary disease, and postoperative states.",
  },
  {
    id: "v2-receptor",
    name: "V₂ Receptor",
    etymology:
      "V = vasopressin + 2 = second receptor subtype + receptor = binding structure — Gs-coupled GPCR on renal collecting duct principal cells mediating antidiuretic (water-retaining) effects of ADH/vasopressin",
    aliases: [
      "v2 receptor",
      "v2 receptors",
      "v₂ receptor",
      "v₂ receptors",
      "vasopressin v2 receptor",
      "vasopressin v2 receptors",
      "vasopressin receptor 2",
      "avpr2",
      "v2 vasopressin receptor",
      "antidiuretic hormone receptor",
      "adh v2 receptor",
    ],
    type: "Signaling pathway",
    source:
      "Renal collecting duct principal cells (primary); also endothelial cells (V2-mediated vWF/factor VIII release)",
    receptor:
      "Gs-coupled GPCR (AVPR2) → adenylyl cyclase → ↑ cAMP → PKA phosphorylation → aquaporin-2 (AQP2) vesicle insertion into apical membrane",
    function:
      "Mediates vasopressin/ADH-induced free water reabsorption in the renal collecting duct — ligand binding → cAMP → aquaporin-2 trafficking to apical membrane → water reabsorption and concentrated urine; also triggers von Willebrand factor and factor VIII release from endothelial Weibel-Palade bodies.",
    clinicalRelevance: [
      "Central diabetes insipidus — deficient ADH → V2 pathway inactive → dilute polyuria",
      "Nephrogenic DI — X-linked AVPR2 mutations or AQP2 defects → kidneys fail to respond to ADH despite V2 ligand",
      "SIADH — excessive ADH → excessive V2 activation → euvolemic hyponatremia",
      "Desmopressin (DDAVP) — selective V2 agonist for central DI and mild vWD",
    ],
    boardsPearls: [
      "V2 = Gs → cAMP → aquaporin-2 insertion in collecting duct → water reabsorption",
      "vs V1 receptor — V1 is Gq on vascular smooth muscle → vasoconstriction; V2 is renal water retention",
      "Desmopressin = V2-selective ADH analog; vasopressin acts at both V1 and V2",
      "Central DI responds to desmopressin; nephrogenic DI does not (receptor or AQP2 defect)",
      "X-linked nephrogenic DI — AVPR2 (V2 receptor) mutations in males",
      "Mnemonic: V2 = H₂O (water); V1 = vessel (vasoconstriction)",
    ],
    distinguishFrom: [
      "V1 vasopressin receptor — Gq-coupled; vascular smooth muscle vasoconstriction",
      "Aquaporin-2 — water channel inserted downstream of V2 signaling, not the receptor",
      "Aldosterone receptor — mineralocorticoid-mediated Na⁺ retention, distinct from free water reabsorption",
      "Desmopressin — synthetic V2 agonist drug, not the receptor",
      "Oxytocin receptor — related peptide receptor for uterine contraction and milk ejection",
    ],
    pediatrics:
      "Congenital nephrogenic DI from AVPR2 or AQP2 mutations presents in infancy with hypernatremic dehydration and dilute urine. Desmopressin treats central DI but not nephrogenic DI. Restrict fluids with DDAVP in enuresis to prevent hyponatremia.",
  },
  {
    id: "crh",
    name: "CRH",
    etymology: "CRH = corticotropin-releasing hormone (also called corticotropin-releasing factor, CRF)",
    aliases: [
      "crh",
      "corticotropin-releasing hormone",
      "corticotropin releasing hormone",
      "corticotropin releasing factor",
      "crf",
      "corticotropin releasing factor",
      "hypothalamic crh",
      "corticotrophin releasing hormone",
    ],
    type: "Peptide hormone",
    source:
      "Hypothalamic paraventricular nucleus (PVN) neurons → hypophyseal portal circulation → anterior pituitary corticotrophs; co-secreted vasopressin (ADH) from PVN synergizes with CRH to amplify ACTH release during stress",
    receptor:
      "CRH receptor (CRF1/CRF2; Gs-coupled GPCR) on anterior pituitary corticotrophs",
    function:
      "Primary hypothalamic stimulus for ACTH synthesis and release from anterior pituitary → drives adrenal cortisol secretion; central integrator of stress response (HPA axis); subject to strong negative feedback from cortisol.",
    clinicalRelevance: [
      "HPA axis — stress, illness, and hypoglycemia ↑ CRH/ACTH/cortisol",
      "Cushing disease — ACTH-secreting pituitary adenoma with ↑ cortisol; CRH stimulation test may help localize source",
      "Ectopic ACTH syndrome (e.g., small cell lung cancer) — high ACTH independent of pituitary CRH feedback patterns",
      "Exogenous glucocorticoids — suppress CRH and ACTH (iatrogenic adrenal suppression)",
      "Addison disease — loss of cortisol feedback → ↑ ACTH (not CRH measurement clinically)",
      "CRH antagonists investigational for stress-related disorders",
    ],
    boardsPearls: [
      "Hypothalamus (CRH) → anterior pituitary (ACTH) → adrenal cortex (cortisol)",
      "Cortisol negative feedback ↓ CRH and ACTH — explains adrenal suppression with chronic steroids",
      "Vasopressin synergizes with CRH to ↑ ACTH during severe stress",
      "vs CRH — hypothalamic releasing hormone; ACTH is pituitary tropic hormone",
      "Cushing disease = pituitary ACTH excess; Cushing syndrome = any hypercortisolism",
      "Morning cortisol peak reflects circadian HPA drive superimposed on CRH/ACTH pulsatility",
      "Dexamethasone suppression test — evaluates feedback on CRH/ACTH axis",
    ],
    distinguishFrom: [
      "ACTH — anterior pituitary hormone acting on adrenal cortex; not hypothalamic",
      "Cortisol — adrenal end product providing negative feedback, not releasing hormone",
      "GHRH / TRH / GnRH — other hypothalamic releasing hormones with different pituitary targets",
      "Vasopressin (ADH) — water balance hormone from PVN; synergizes with CRH for ACTH but distinct primary roles",
      "Epinephrine — adrenal medullary catecholamine, not HPA peptide axis",
    ],
    pediatrics:
      "Congenital adrenal hyperplasia and adrenal insufficiency alter cortisol feedback on CRH/ACTH — neonates may present with salt wasting or virilization. Chronic exogenous steroids suppress the HPA axis; stress-dose steroids needed if axis suppressed.",
  },
  {
    id: "gastrin",
    name: "Gastrin",
    etymology:
      "Greek gaster = stomach + -in = protein suffix — peptide hormone stimulating gastric acid secretion",
    aliases: [
      "gastrin",
      "g-17",
      "g17",
      "little gastrin",
      "big gastrin",
      "gastric gastrin",
      "g cell hormone",
    ],
    type: "Peptide hormone",
    source:
      "G cells in gastric antrum and duodenum (enteroendocrine cells); secretion stimulated by gastric distension, vagal input (GRP), and amino acids/peptides in stomach; suppressed by acidic gastric pH (negative feedback)",
    receptor:
      "CCK-B (CCK2) gastrin receptor on gastric parietal cells and enterochromaffin-like (ECL) cells → Gq/Gs pathways → ↑ H⁺/K⁺-ATPase activity and histamine release",
    function:
      "Primary hormonal stimulus for gastric acid secretion — acts directly on parietal cells and indirectly via histamine from ECL cells; trophic (growth-promoting) effect on gastric mucosa increases parietal and ECL cell mass when chronically elevated.",
    clinicalRelevance: [
      "Zollinger-Ellison syndrome (gastrinoma) — ectopic gastrin secretion → refractory peptic ulcers, diarrhea, ↑ parietal cell mass",
      "Secretin stimulation test — IV secretin normally ↓ gastrin; gastrinoma shows paradoxical ↑ gastrin",
      "Chronic PPI use → achlorhydria → loss of acid feedback → hypergastrinemia and parietal cell hyperplasia",
      "Pernicious anemia / atrophic gastritis — achlorhydria → secondary hypergastrinemia",
      "MEN1 — pancreatic gastrinoma is common functional NET",
    ],
    boardsPearls: [
      "G cells (antrum) → gastrin → parietal cell acid + ECL histamine (potentiation with ACh M3 and H2)",
      "Acid in stomach ↓ gastrin release — negative feedback loop",
      "Gastrinoma: ulcers in jejunum, diarrhea, hypergastrinemia, ↑ parietal cell mass",
      "Secretin test: gastrinoma → paradoxical ↑ gastrin (diagnostic pearl)",
      "Chronic PPI → elevated gastrin → trophic mucosal changes; rebound acid on withdrawal",
      "Atrophic gastritis/achlorhydria → ↑ gastrin (loss of acid negative feedback)",
      "Measure fasting serum gastrin when suspecting gastrinoma or achlorhydric states — see lab value entry",
      "vs CCK — CCK-B receptor shared but gastrin is primary acid secretagogue from G cells",
      "vs histamine — ECL-derived H2 signal potentiates gastrin on parietal cells",
    ],
    distinguishFrom: [
      "Histamine (H2) — from ECL cells; potentiates gastrin but not primary G-cell hormone",
      "Acetylcholine (M3) — vagal stimulation of parietal cells; third acid secretagogue",
      "Secretin — duodenal hormone inhibiting acid; used diagnostically for gastrinoma",
      "Somatostatin — inhibits gastrin release from G cells",
      "CCK — primarily stimulates pancreatic enzymes and gallbladder; overlaps CCK-B receptor",
      "GRP (bombesin-like) — vagal stimulus for G-cell gastrin release, not gastrin itself",
      "Fasting serum gastrin concentration — laboratory measurement of circulating gastrin peptide",
    ],
    pediatrics:
      "Gastrinoma is rare in children but occurs in MEN1 kindreds — suspect with refractory PUD and diarrhea. Neonatal achlorhydria alters gastrin feedback physiology.",
  },
  {
    id: "ghrh",
    name: "GHRH",
    etymology: "GHRH = growth hormone-releasing hormone",
    aliases: [
      "ghrh",
      "growth hormone-releasing hormone",
      "growth hormone releasing hormone",
      "growth hormone releasing factor",
      "ghrf",
      "somatocrinin",
      "somatoliberin",
      "hypothalamic ghrh",
    ],
    type: "Peptide hormone",
    source:
      "Hypothalamic arcuate nucleus neurons → hypophyseal portal circulation → anterior pituitary somatotrophs; secretion is pulsatile and opposed by hypothalamic somatostatin",
    receptor:
      "GHRH receptor (Gs-coupled GPCR) on anterior pituitary somatotrophs",
    function:
      "Stimulates synthesis and pulsatile release of growth hormone (GH) from anterior pituitary → hepatic IGF-1 production mediates linear growth and anabolic effects; balanced by somatostatin inhibition and IGF-1 negative feedback.",
    clinicalRelevance: [
      "Acromegaly — GH-secreting pituitary adenoma with ↑ IGF-1; oral glucose fails to suppress GH",
      "Gigantism — GH excess before epiphyseal closure in children",
      "Ectopic GHRH secretion — pancreatic islet tumors, bronchial carcinoids → pituitary hyperplasia and GH excess (rare)",
      "GH deficiency — may reflect insufficient GHRH or somatotroph failure; low IGF-1 with failed GH stimulation test",
      "Octreotide/lanreotide (somatostatin analogs) — suppress GH secretion in acromegaly",
      "Pegvisomant — GH receptor antagonist lowers IGF-1",
    ],
    boardsPearls: [
      "Hypothalamus (GHRH) → anterior pituitary (GH) → liver (IGF-1) → growth",
      "GHRH stimulates GH; somatostatin inhibits GH — reciprocal hypothalamic control",
      "Screen acromegaly with IGF-1, not random GH (GH is pulsatile)",
      "Gigantism (child) vs acromegaly (adult) — same GH excess, epiphyseal status differs",
      "vs GHRH — hypothalamic releasing hormone; GH is pituitary hormone; IGF-1 is hepatic effector",
      "Laron syndrome — GH receptor defect → high GH, low IGF-1",
      "Somatostatin analogs (octreotide) treat acromegaly by inhibiting GH release",
    ],
    distinguishFrom: [
      "Growth hormone (GH) — anterior pituitary hormone; pulsatile secretion stimulated by GHRH",
      "IGF-1 — hepatic growth mediator downstream of GH; used to screen acromegaly",
      "Somatostatin — hypothalamic inhibitor of GH release; octreotide mimics this effect",
      "Prolactin — separate anterior pituitary hormone; dopamine inhibits prolactin, not GHRH pathway",
      "Thyrotropin-releasing hormone (TRH) — stimulates TSH, not GH",
    ],
    pediatrics:
      "GH deficiency causes growth failure with low IGF-1; congenital GHRH or GH defects treated with recombinant GH before epiphyseal closure. GH excess in childhood causes gigantism; after closure causes acromegaly features.",
  },
  {
    id: "gnrh",
    name: "GnRH",
    etymology: "GnRH = gonadotropin-releasing hormone",
    aliases: [
      "gnrh",
      "gonadotropin-releasing hormone",
      "gonadotropin releasing hormone",
      "lhrh",
      "luteinizing hormone-releasing hormone",
      "luteinizing hormone releasing hormone",
      "gonadorelin",
    ],
    type: "Peptide hormone",
    source:
      "Hypothalamic arcuate and preoptic neurons; released in pulsatile fashion into hypophyseal portal circulation → anterior pituitary",
    receptor:
      "GnRH receptor (GnRHR; Gq-coupled GPCR) on anterior pituitary gonadotrophs",
    function:
      "Stimulates synthesis and pulsatile release of LH and FSH from anterior pituitary → drives gonadal steroidogenesis, gametogenesis, and pubertal development; pulsatile pattern is required for normal gonadotropin secretion.",
    clinicalRelevance: [
      "Hypogonadotropic hypogonadism — deficient GnRH pulsatility (Kallmann syndrome, functional hypothalamic amenorrhea)",
      "Hyperprolactinemia — ↑ prolactin inhibits GnRH pulsatility → ↓ LH/FSH → hypogonadism",
      "Menopause — loss of ovarian estrogen removes negative feedback → ↑ FSH/LH despite intact GnRH",
      "GnRH agonists (leuprolide, goserelin) — continuous exposure → receptor downregulation → ↓ sex steroids (prostate cancer, endometriosis, precocious puberty)",
      "GnRH antagonists (ganirelix, degarelix) — immediate ↓ LH/FSH (IVF, prostate cancer)",
      "Central precocious puberty — premature activation of GnRH pulse generator; treat with GnRH agonists",
    ],
    boardsPearls: [
      "GnRH is pulsatile — continuous GnRH (agonist therapy) paradoxically suppresses gonadotropins",
      "Hypothalamus → GnRH → anterior pituitary LH/FSH → gonadal estrogen/testosterone",
      "Kallmann syndrome — ↓ GnRH neuron migration + anosmia + delayed puberty",
      "Prolactinoma inhibits GnRH → galactorrhea + amenorrhea/infertility",
      "vs CRH/TRH/GHRH — other hypothalamic releasing hormones with distinct pituitary targets",
      "Pulsatile GnRH pump — treats hypogonadotropic hypogonadism; continuous agonist suppresses axis",
    ],
    distinguishFrom: [
      "LH / FSH — anterior pituitary gonadotropins downstream of GnRH, not hypothalamic releasing hormone",
      "GnRH agonist drugs — pharmacologic continuous stimulation causing downregulation, not physiologic pulses",
      "hCG — mimics LH action at ovary/testis; does not act on pituitary GnRH receptor",
      "Prolactin — inhibits GnRH release; does not stimulate gonadotropins",
    ],
    pediatrics:
      "Central precocious puberty — GnRH agonists suppress premature pubertal progression; Kallmann presents with delayed puberty and anosmia from failed GnRH neuron migration.",
  },
  {
    id: "trh",
    name: "TRH",
    etymology: "TRH = thyrotropin-releasing hormone (tripeptide: pyroglutamyl-histidyl-prolineamide)",
    aliases: [
      "trh",
      "thyrotropin-releasing hormone",
      "thyrotropin releasing hormone",
      "thyrotropin releasing factor",
      "trf",
      "protirelin",
      "hypothalamic trh",
    ],
    type: "Peptide hormone",
    source:
      "Hypothalamic paraventricular and medial hypothalamic neurons → hypophyseal portal circulation → anterior pituitary thyrotrophs",
    receptor:
      "TRH receptor (Gq-coupled GPCR) on anterior pituitary thyrotrophs → ↑ TSH synthesis and release",
    function:
      "Primary hypothalamic stimulus for thyrotropin (TSH) release from anterior pituitary → stimulates thyroid follicular cells to synthesize and release T4/T3; also weakly stimulates prolactin release; inhibited by negative feedback from T3/T4.",
    clinicalRelevance: [
      "Primary hypothyroidism — ↑ TSH with ↓ free T4 (loss of thyroid hormone negative feedback)",
      "Hyperthyroidism (Graves) — ↓ TSH with ↑ T4/T3",
      "Secondary (central) hypothyroidism — ↓ TSH with ↓ T4 from pituitary/hypothalamic disease",
      "TSH-secreting pituitary adenoma — rare; ↑ TSH with ↑ thyroid hormones",
      "TRH stimulation test — historically distinguished pituitary vs hypothalamic causes (limited modern use)",
      "Severe illness (euthyroid sick syndrome) — altered thyroid axis testing interpretation",
    ],
    boardsPearls: [
      "Hypothalamus (TRH) → anterior pituitary (TSH) → thyroid (T4/T3)",
      "T3/T4 negative feedback ↓ TRH and TSH — primary hypothyroidism shows ↑ TSH",
      "vs TRH — hypothalamic releasing hormone; thyrotropin (TSH) is pituitary tropic hormone",
      "Graves: ↑ T4/T3, ↓ TSH (unless TSHoma)",
      "Hashimoto: ↑ TSH, ↓ T4 over time",
      "TRH also stimulates prolactin — mild physiologic co-release",
      "Neonatal TSH screening detects congenital hypothyroidism — not TRH level",
    ],
    distinguishFrom: [
      "Thyrotropin (TSH) — anterior pituitary hormone acting on thyroid; primary lab measured clinically",
      "T4/T3 — thyroid hormones providing negative feedback, not releasing hormones",
      "CRH / GHRH / GnRH — other hypothalamic releasing hormones with distinct pituitary targets",
      "Thyroid peroxidase antibodies — autoimmune marker in Hashimoto; not hypothalamic peptide",
      "Dopamine — inhibits prolactin; does not stimulate TSH like TRH",
    ],
    pediatrics:
      "Congenital hypothyroidism detected by neonatal TSH screening — treat levothyroxine promptly to prevent intellectual disability. Central hypothyroidism shows low TSH with low T4 — evaluate pituitary/hypothalamic disease.",
  },
  {
    id: "estrogen",
    name: "Estrogen",
    etymology: "Greek oistros = frenzy/estrus + -gen = producing",
    aliases: [
      "estrogen",
      "estrone",
      "e1",
      "estriol",
      "e3",
      "ethinyl estradiol",
    ],
    type: "Hormone",
    source:
      "Ovarian granulosa cells (estradiol from theca-androgen aromatization); placenta in pregnancy; adipose aromatization; small amounts from testes/adrenals",
    receptor:
      "Intracellular/nuclear estrogen receptors (ERα, ERβ) — ligand-activated transcription factors; membrane ER signaling also exists",
    function:
      "Promotes female secondary sex characteristics, endometrial proliferation, breast ductal development, epiphyseal closure, and negative feedback on FSH/LH; maintains bone density and cardiovascular effects.",
    clinicalRelevance: [
      "Estrogen deficiency — menopause, Turner syndrome, primary ovarian insufficiency → hot flashes, osteoporosis, ↑ CV risk",
      "Estrogen excess or unopposed estrogen — endometrial hyperplasia/cancer risk",
      "Tamoxifen — SERM with antagonist effect in breast, partial agonist in endometrium (see dedicated medication entry)",
      "Raloxifene — SERM with antiestrogenic breast/uterus effects and bone agonism (see dedicated medication entry)",
      "Aromatase inhibitors (anastrozole) — block peripheral/ tumor estrogen synthesis in ER+ breast cancer",
      "OCPs — ethinyl estradiol + progestin for contraception and cycle regulation",
    ],
    boardsPearls: [
      "Estradiol (E2) — most potent endogenous estrogen; see estradiol entry",
      "Estrone (E1) dominant after menopause; estriol (E3) from placenta in pregnancy",
      "Unopposed estrogen ↑ endometrial cancer risk — progesterone/progestin opposes proliferation",
      "Turner: streak gonads → ↓ estrogen → webbed neck, short stature, primary amenorrhea",
      "Aromatase converts androgens → estrogens — inhibitors used in postmenopausal breast cancer",
      "Follicular phase: estrogen ↑ → LH surge → ovulation; luteal phase dominated by progesterone",
    ],
    distinguishFrom: [
      "Estradiol — most potent endogenous estrogen; dedicated entry",
      "Progesterone — stabilizes endometrium, secretory phase; opposes estrogen-driven proliferation",
      "Prolactin — milk synthesis; high prolactin suppresses GnRH → ↓ estrogen",
      "Testosterone — androgen; aromatized to estrogen peripherally",
    ],
    pediatrics:
      "Precocious puberty — early estrogen exposure → breast development, accelerated bone age; McCune-Albright or ovarian tumor workup.",
  },
  {
    id: "endothelin-1",
    name: "Endothelin-1",
    etymology:
      "Greek endon = within + thele = nipple (historical vessel term) + -in = peptide suffix — potent vasoconstrictor peptide secreted by vascular endothelial cells",
    aliases: [
      "endothelin 1",
      "endothelin-1",
      "endothelin1",
      "endothelin",
      "et-1",
      "et1",
      "edn1",
      "endothelin peptide",
      "endothelial vasoconstrictor peptide",
    ],
    type: "Peptide hormone",
    source:
      "Vascular endothelial cells (and other tissues including kidney, heart, lung); preproendothelin cleaved to big endothelin then to active endothelin-1 by endothelin-converting enzyme",
    receptor:
      "Endothelin A (ETA) and endothelin B (ETB) G protein–coupled receptors — ETA on vascular smooth muscle mediates vasoconstriction via Gq → PLC → IP3/DAG → Ca²⁺; ETB on endothelium can release NO/prostacyclin (vasodilation) but smooth muscle ETB also constricts",
    function:
      "Most potent endogenous vasoconstrictor — increases vascular smooth muscle Ca²⁺ and tone; promotes cell proliferation, fibrosis, and inflammation; counterbalances nitric oxide and prostacyclin vasodilator pathways.",
    clinicalRelevance: [
      "↑ endothelin-1 in pulmonary arterial hypertension (PAH) — drives vasoconstriction and vascular remodeling",
      "Endothelin receptor antagonists — bosentan, ambrisentan, macitentan — PAH therapy",
      "Endothelial dysfunction in atherosclerosis, heart failure, and preeclampsia involves dysregulated endothelin/NO balance",
      "ETB receptor mediates clearance of endothelin and can release NO from endothelium",
    ],
    boardsPearls: [
      "Endothelin-1 — potent vasoconstrictor from endothelium; opposes NO",
      "ETA receptor on smooth muscle → Gq → vasoconstriction (same pathway as angiotensin II, α1)",
      "PAH treatment — endothelin receptor antagonists (bosentan, ambrisentan)",
      "vs nitric oxide — NO → cGMP → vasodilation; endothelin → vasoconstriction",
      "ET-1 mnemonic: E = Endothelium makes it; ETA = Arterial smooth muscle constricts",
      "Endothelin-converting enzyme (ECE) activates big endothelin → ET-1",
    ],
    distinguishFrom: [
      "Nitric oxide — endothelium-derived relaxing factor; cGMP vasodilator",
      "Angiotensin II — RAAS vasoconstrictor; AT1 Gq receptor, not endothelin receptor",
      "Norepinephrine — sympathetic neurotransmitter vasoconstrictor",
      "Bradykinin — vasodilator peptide degraded by ACE",
      "Endothelin-2 and endothelin-3 — related isoforms; ET-1 is dominant vascular form",
    ],
    pediatrics:
      "Pediatric PAH (idiopathic or congenital heart disease–associated) uses same endothelin pathway antagonists in specialized centers; neonatal persistent pulmonary hypertension involves pulmonary vasoconstrictor imbalance including endothelin excess relative to NO.",
  },
  {
    id: "estradiol",
    name: "Estradiol",
    etymology: "Latin oestrus = fertile period + di- = two + -ol = alcohol (steroid hydroxyl group)",
    aliases: [
      "estradiol",
      "estradiol-17β",
      "estradiol-17beta",
      "17β-estradiol",
      "17beta-estradiol",
      "17-beta estradiol",
      "e2",
      "serum estradiol",
      "plasma estradiol",
      "17β-estradiol hormone",
    ],
    type: "Hormone",
    source:
      "Ovarian granulosa cells — aromatize theca interna androgens (androstenedione, testosterone) to estradiol via aromatase (CYP19); small amounts from testicular Leydig cell aromatization and adipose tissue in males; placenta contributes estriol in pregnancy but estradiol dominates in nonpregnant cycling women",
    receptor:
      "Estrogen receptor α (ERα) and ERβ — intracellular/nuclear ligand-activated transcription factors; membrane-associated ER signaling also modulates rapid non-genomic effects",
    function:
      "Principal potent endogenous estrogen in reproductive-age women — drives follicular-phase endometrial proliferation, breast ductal development, negative feedback on FSH (with inhibin) and mid-cycle positive feedback triggering LH surge, epiphyseal closure, and bone mineralization; maintains vaginal epithelium and cardiovascular effects.",
    clinicalRelevance: [
      "Follicular phase — rising estradiol from dominant follicle → endometrial thickening and LH surge at peak",
      "Menopause and Turner syndrome — ↓ estradiol → hot flashes, osteoporosis, primary amenorrhea",
      "Unopposed estradiol — endometrial hyperplasia and cancer risk without progesterone opposition",
      "Aromatase inhibitors (anastrozole, letrozole) — block peripheral and tumor estradiol synthesis in ER+ breast cancer",
      "OCPs — ethinyl estradiol (synthetic analog) for contraception and cycle regulation",
      "Tamoxifen — SERM with antagonist effect on breast ER, partial agonist in endometrium (see dedicated medication entry)",
      "Raloxifene — SERM with antiestrogenic breast/uterus effects and bone agonism (see dedicated medication entry)",
      "Granulosa cell tumor — may secrete estradiol → precocious puberty or postmenopausal bleeding",
    ],
    boardsPearls: [
      "Estradiol (E2) — most potent endogenous estrogen; dominant in follicular phase",
      "Two-cell, two-gonadotropin model: LH → theca androgens; FSH → granulosa aromatase → estradiol",
      "Peak estradiol → positive feedback → LH surge → ovulation",
      "↓ Estradiol after menopause; estrone (E1) becomes relatively dominant from adipose aromatization",
      "Unopposed estrogen ↑ endometrial cancer — progesterone opposes proliferation",
      "vs estriol (E3) — weak estrogen from placenta in pregnancy",
      "vs estrone (E1) — weaker estrogen; ↑ after menopause",
      "Aromatase converts androgens → estradiol — inhibitors for postmenopausal ER+ breast cancer",
    ],
    distinguishFrom: [
      "Estrogen — umbrella class including estrone, estriol, and estradiol",
      "Estrone (E1) — weaker estrogen; dominant after ovarian failure",
      "Estriol (E3) — pregnancy/placental estrogen; weak receptor binding",
      "Ethinyl estradiol — synthetic estrogen in OCPs; high oral potency",
      "Progesterone — luteal-phase hormone; opposes estradiol-driven endometrial proliferation",
      "Testosterone — androgen precursor aromatized to estradiol in granulosa/adipose",
    ],
    pediatrics:
      "Precocious puberty from ovarian tumor or McCune-Albright — ↑ estradiol → breast development and accelerated bone age before age 8 in girls. Turner syndrome — streak gonads → low estradiol, webbed neck, short stature, primary amenorrhea.",
  },
  {
    id: "progesterone",
    name: "Progesterone",
    etymology: "pro- = supporting + gestare = carry pregnancy + -one = ketone hormone suffix",
    aliases: [
      "progesterone",
      "progestin",
      "progestogen",
      "progestational hormone",
      "corpus luteum hormone",
      "medroxyprogesterone",
      "norethindrone",
      "levonorgestrel",
    ],
    type: "Hormone",
    source:
      "Corpus luteum after ovulation (LH-stimulated granulosa/theca-lutein cells); placenta (syncytiotrophoblast) in pregnancy; small adrenal contribution",
    receptor:
      "Progesterone receptor (PR) — intracellular/nuclear ligand-activated transcription factor; progestins are synthetic PR agonists",
    function:
      "Transforms endometrium from proliferative to secretory phase; stabilizes endometrium for implantation; maintains early pregnancy; raises basal body temperature; supports breast alveolar development; provides negative feedback on GnRH/LH; relaxes smooth muscle (GI, ureter) in pregnancy.",
    clinicalRelevance: [
      "Luteal phase — progesterone from corpus luteum; withdrawal if no implantation → menstruation",
      "Corpus luteum of pregnancy — progesterone maintains uterine quiescence until placental takeover (~8–10 weeks)",
      "Unopposed estrogen without progesterone — endometrial hyperplasia and cancer risk",
      "OCPs and progestin-only pills/IUDs — progestins prevent ovulation and/or thicken cervical mucus",
      "Mifepristone — progesterone receptor antagonist used for medical abortion",
      "Luteal phase defect / low progesterone — infertility and recurrent pregnancy loss (controversial supplementation)",
      "17-hydroxyprogesterone — elevated in 21-hydroxylase CAH (steroid precursor, not therapeutic progesterone)",
    ],
    boardsPearls: [
      "Estrogen proliferates endometrium; progesterone stabilizes/secretory — unopposed estrogen is carcinogenic",
      "Progesterone withdrawal bleeding — drop in progesterone triggers menses",
      "↑ basal body temperature in luteal phase — progesterone thermogenic effect",
      "HRT with uterus: estrogen + progestin; estrogen alone only if hysterectomy",
      "Mifepristone blocks PR → decidual breakdown + prostaglandin sensitization (with misoprostol)",
      "vs aldosterone — mineralocorticoid; progesterone has weak anti-mineralocorticoid activity at high doses",
    ],
    distinguishFrom: [
      "Estrogen — proliferative phase hormone; drives endometrial growth; aromatized from androgens",
      "hCG — maintains corpus luteum early in pregnancy; not the same as progesterone itself",
      "Prolactin — lactation hormone; high levels suppress GnRH, not a progestational steroid",
      "17-hydroxyprogesterone — CAH screening analyte; precursor steroid, not functional luteal progesterone",
    ],
    pediatrics:
      "Adolescent anovulatory cycles may lack robust luteal progesterone → irregular menses; congenital absence of progesterone effect is not a typical isolated pediatric presentation — CAH presents with androgen excess from steroid pathway blocks.",
  },
  {
    id: "human-chorionic-gonadotropin",
    name: "Human Chorionic Gonadotropin",
    etymology:
      "Greek chorion = membrane surrounding fetus + gonad = reproductive gland + tropos = turning + -in = protein hormone suffix",
    aliases: [
      "human chorionic gonadotropin",
      "chorionic gonadotropin",
      "hcg hormone",
      "placental gonadotropin",
      "pregnancy hormone",
    ],
    type: "Hormone",
    source:
      "Syncytiotrophoblast of placenta (primary in pregnancy); also produced by gestational trophoblastic disease (hydatidiform mole, choriocarcinoma) and some germ cell tumors",
    receptor:
      "LH/hCG receptor (LHCGR) — Gs-coupled GPCR on corpus luteum, Leydig cells, and (at very high levels) TSH receptor cross-stimulation",
    function:
      "Maintains corpus luteum progesterone secretion in early pregnancy until placental progesterone takeover (~8–10 weeks); structural mimic of LH via shared α subunit and unique β subunit; supports Leydig cell testosterone in male fetus.",
    mnemonic:
      "hCG structure — Same Alpha (shared with LH, FSH, TSH), Beta unique (β-hCG detected on pregnancy tests)",
    clinicalRelevance: [
      "Rising hCG confirms pregnancy; β subunit assays distinguish pregnancy from other gonadotropins",
      "Maintains corpus luteum → progesterone until ~8–10 weeks gestation",
      "Markedly elevated in hydatidiform mole and choriocarcinoma — tumor marker for trophoblastic neoplasia",
      "Very high hCG cross-stimulates TSH receptor → hyperthyroidism in molar pregnancy",
      "Stimulates theca lutein cysts in ovaries with extreme hCG levels",
      "Used clinically as LH trigger in fertility treatment (recombinant hCG)",
      "Ectopic pregnancy — positive hCG with abnormal rise pattern and empty uterus on ultrasound",
    ],
    boardsPearls: [
      "α subunit shared with LH, FSH, TSH — β subunit is unique; pregnancy tests detect β-hCG",
      "hCG mimics LH at LHCGR — maintains corpus luteum early pregnancy",
      "Very high hCG → mole, choriocarcinoma, theca lutein cysts, hyperthyroidism",
      "Normal early pregnancy: β-hCG roughly doubles every 48–72 hours until ~10 weeks",
      "vs LH — same receptor; hCG has longer half-life and is placental/trophoblastic in pregnancy",
      "vs β-hCG lab value — this is the hormone; quantitative β-hCG is the clinical assay",
      "Testicular tumor markers: AFP + β-hCG in nonseminomatous germ cell tumors",
    ],
    distinguishFrom: [
      "LH — pituitary gonadotropin; same α subunit and LHCGR; hCG is placental with longer half-life",
      "FSH — shared α subunit; acts on FSH receptor for folliculogenesis, not corpus luteum maintenance",
      "TSH — shared α subunit; hCG cross-reacts only at pathologically high levels",
      "β-hCG (lab) — quantitative measurement of the β subunit, not the hormone mechanism itself",
      "Progesterone — steroid hormone maintained by hCG-stimulated corpus luteum",
    ],
    pediatrics:
      "Physiologic hCG is maternal/placental in pregnancy — not a pediatric endocrine hormone. Elevated β-hCG in a male child or adolescent suggests testicular germ cell tumor. Neonatal TSH screening is unrelated to hCG; maternal hCG does not cause neonatal thyrotoxicosis except in rare transplacental transfer at extreme levels.",
  },
  {
    id: "relaxin",
    name: "Relaxin",
    etymology: "Latin relaxare = to loosen + -in = protein suffix",
    aliases: ["relaxin", "relaxin hormone", "relaxin-2"],
    type: "Peptide hormone",
    source:
      "Corpus luteum (ovary) and placenta (syncytiotrophoblast/decidua) in pregnancy; also secreted by prostate and endometrium at lower levels",
    receptor:
      "Relaxin family peptide receptors (RXFP1/RXFP2; Gs-coupled GPCRs) on myometrium, cervix, pelvic ligaments, and renal vasculature",
    function:
      "Softens and ripens the cervix; relaxes pelvic ligaments and pubic symphysis for parturition; inhibits uterine contractility early in pregnancy; promotes renal vasodilation and ↑ GFR in pregnancy; remodels extracellular matrix via collagen breakdown.",
    clinicalRelevance: [
      "Rising relaxin with estrogen and progesterone prepares birth canal for delivery",
      "Contributes to ligamentous laxity in pregnancy — back pain, pubic symphysis dysfunction",
      "Renal vasodilation in pregnancy partly driven by relaxin — ↑ GFR and mild physiologic creatinine ↓",
      "Early-pregnancy uterine quiescence — relaxin (with progesterone) opposes premature contractions",
      "Investigated in heart failure and fibrotic disease (antifibrotic signaling) — not primary Step 1 therapy",
    ],
    boardsPearls: [
      "Relaxin — pregnancy hormone that loosens pelvic connective tissue for childbirth",
      "Works with estrogen and progesterone — cervical ripening and symphyseal relaxation",
      "vs oxytocin — oxytocin contracts uterus at labor; relaxin relaxes pelvic structures",
      "vs progesterone — progesterone maintains uterine quiescence; relaxin remodels connective tissue",
      "Pregnancy renal physiology — relaxin contributes to afferent arteriolar vasodilation and ↑ GFR",
    ],
    distinguishFrom: [
      "Oxytocin — uterotonic at labor and milk ejection; posterior pituitary peptide",
      "Progesterone — maintains early pregnancy and secretory endometrium; does not primarily soften cervix",
      "Prostaglandins — cervical ripening and uterine contractions at labor; arachidonic acid derivatives",
      "Estrogen — proliferative endometrium and breast development; not primary pelvic ligament relaxer",
      "Nitric oxide — endothelium-derived relaxing factor; vasodilator via cGMP, not a peptide hormone",
    ],
    pediatrics:
      "Relaxin is not a pediatric endocrine axis target on Step 1; maternal relaxin during pregnancy does not require separate neonatal management. Pubic symphysis laxity in pregnancy resolves postpartum.",
  },
  {
    id: "androgen",
    name: "Androgen",
    etymology:
      "Greek andro- = man/male + Greek -gen = producing — steroid hormones that promote male sexual development and androgenic effects via the androgen receptor",
    aliases: [
      "androgen",
      "androgenic hormone",
      "adrenal androgen",
      "male sex hormone",
    ],
    type: "Hormone",
    mnemonic:
      "Androgens = Andro-gen (male-making) — testosterone (T) for Wolffian ducts, DHT for external genitalia/prostate, DHEA as weak adrenal precursor",
    source:
      "Testicular Leydig cells (testosterone); adrenal zona reticularis (DHEA, androstenedione); ovarian theca interna (androstenedione); peripheral 5α-reduction (testosterone → DHT) and aromatization (testosterone → estradiol)",
    receptor:
      "Androgen receptor (AR) — intracellular nuclear receptor; DHT binds with highest affinity; testosterone and weaker adrenal androgens also activate AR",
    function:
      "Drive male internal genitalia (Wolffian/mesonephric duct differentiation via testosterone), external genitalia and prostate growth (via DHT), secondary sex characteristics (muscle, bone, libido, erythropoiesis), and fetal sexual differentiation; adrenal androgens contribute to pubic/axillary hair and serve as precursors.",
    clinicalRelevance: [
      "Congenital adrenal hyperplasia — enzyme blocks shunt precursors to androgen pathway → virilization",
      "Polycystic ovary syndrome — ovarian and adrenal androgen excess → hirsutism, acne, oligomenorrhea",
      "Androgen insensitivity syndrome — functional androgen excess (↑ testosterone/LH) with female external phenotype (AR defect)",
      "5α-reductase deficiency — androgens present but ↓ DHT → ambiguous external genitalia in 46,XY",
      "Androgen deprivation therapy — prostate cancer (GnRH agonists, antiandrogens, CYP17 inhibitors)",
      "Anabolic androgen abuse — exogenous androgens suppress HPG axis and spermatogenesis",
    ],
    boardsPearls: [
      "Androgens = testosterone, DHT, DHEA, androstenedione — all signal via androgen receptor (DHT strongest)",
      "Testosterone → Wolffian ducts; DHT → external male genitalia and prostate",
      "CAH virilization = androgen excess from shunted steroid precursors",
      "PCOS — ↑ free androgens (insulin resistance, ovarian theca hyperactivity)",
      "AIS — ↑ androgens but defective AR → female external phenotype, no uterus (AMH from testes)",
      "vs estrogen — feminizing hormones; aromatase converts androgens to estrogens peripherally",
      "vs anabolic steroids — synthetic androgen analogs with variable anabolic:androgenic ratios",
    ],
    distinguishFrom: [
      "Testosterone — primary circulating gonadal androgen; one specific androgen, not the class",
      "Dihydrotestosterone (DHT) — most potent androgen for prostate and external genitalia",
      "Dehydroepiandrosterone (DHEA) — weak adrenal androgen precursor",
      "Estrogen — feminizing steroid; aromatized from androgens",
      "Androgen receptor — intracellular receptor protein, not the hormone class",
      "Androgen deprivation therapy — clinical strategy blocking androgen signaling",
      "Progesterone — steroid hormone with progestogenic not androgenic primary effects",
    ],
    pediatrics:
      "Fetal androgens from testicular Leydig cells (hCG then LH) drive male differentiation; CAH causes 46,XX virilization or 46,XY excess androgen effects. Precocious puberty from adrenal or gonadal androgen excess causes early secondary sexual characteristics.",
  },
  {
    id: "testosterone",
    name: "Testosterone",
    etymology: "Latin testis = witness/testicle + Greek ster = solid + -one = ketone steroid suffix",
    aliases: [
      "testosterone",
      "serum testosterone",
      "total testosterone",
      "free testosterone",
      "t",
    ],
    type: "Hormone",
    source:
      "Testicular Leydig cells (LH-stimulated); smaller amounts from ovarian theca interna and adrenal zona reticularis (via androstenedione); peripheral aromatization to estradiol in adipose and granulosa cells",
    receptor:
      "Androgen receptor (AR) — intracellular/nuclear ligand-activated transcription factor; moderate affinity (DHT binds AR more strongly)",
    function:
      "Primary circulating androgen in males — drives Wolffian (mesonephric) duct differentiation (epididymis, vas deferens, seminal vesicles), supports spermatogenesis via Sertoli/androgen-binding protein, and promotes secondary sex characteristics (muscle mass, libido, erythropoiesis, bone density); aromatized to estrogen peripherally.",
    clinicalRelevance: [
      "Primary hypogonadism — low testosterone with ↑ LH/FSH (Klinefelter, testicular failure)",
      "Secondary hypogonadism — low testosterone with ↓/inappropriately normal LH (pituitary tumor, Kallmann)",
      "Androgen insensitivity syndrome — ↑ testosterone and LH with female external phenotype (defective AR, not low testosterone)",
      "5α-reductase deficiency — normal testosterone; impaired conversion to DHT → ambiguous external genitalia",
      "Exogenous anabolic testosterone — virilization, infertility (↓ spermatogenesis via HPG suppression)",
      "Androgen deprivation therapy in prostate cancer — GnRH agonists, antiandrogens, orchiectomy",
    ],
    boardsPearls: [
      "Testosterone from Leydig cells (LH) → Wolffian duct development (internal male genitalia)",
      "DHT (not testosterone alone) is primary driver of prostate and external male genitalia — 5α-reductase converts T → DHT",
      "AIS: 46,XY, ↑ testosterone + ↑ LH, female external phenotype, no uterus (AMH present)",
      "5α-reductase deficiency: Wolffian structures normal (testosterone OK), ambiguous external genitalia at birth",
      "Aromatase converts testosterone → estradiol — peripheral feminization if excess (e.g., AIS, obesity)",
      "vs DHEA — weak adrenal precursor; testosterone is active gonadal androgen",
    ],
    distinguishFrom: [
      "Dihydrotestosterone (DHT) — more potent AR agonist; 5α-reduced metabolite for prostate and external genitalia",
      "Dehydroepiandrosterone (DHEA) — weak adrenal androgen precursor, not primary Wolffian driver",
      "Androstenedione — immediate adrenal/ovarian precursor one step before testosterone",
      "Estrogen — aromatized from testosterone; feminizing not androgenic",
      "Anabolic steroids — synthetic testosterone analogs with altered anabolic:androgenic ratios",
    ],
    pediatrics:
      "Fetal Leydig testosterone (hCG then LH) drives Wolffian duct development; deficiency causes 46,XY undervirilization of internal ducts. Prepubertal levels are low; pubertal rise drives secondary sexual characteristics.",
  },
  {
    id: "dihydrotestosterone",
    name: "Dihydrotestosterone",
    etymology: "di- = two + hydro + testosterone (5α-reduced testosterone)",
    aliases: [
      "dihydrotestosterone",
      "dht",
      "5α-dihydrotestosterone",
      "5 alpha dihydrotestosterone",
      "5α-dht",
    ],
    type: "Hormone",
    mnemonic: "DHT = Differentiates Hair and prostate (and external male genitalia) — 5α-reductase makes DHT from testosterone",
    source:
      "Peripheral conversion of testosterone by 5α-reductase (types 1 and 2) in prostate, skin (sebaceous glands, hair follicles), and external genital tissues — not secreted directly from gonads in large amounts",
    receptor:
      "Androgen receptor (AR) — binds with higher affinity and stability than testosterone; primary ligand for androgen-dependent growth in prostate and external genital skin",
    function:
      "Potent androgen mediating differentiation of external male genitalia and prostate, prostate growth in adulthood, sebum production, and androgenic alopecia (miniaturization of scalp follicles in genetically susceptible individuals).",
    clinicalRelevance: [
      "5α-reductase deficiency — ↓ DHT → ambiguous external genitalia in 46,XY infants; Wolffian structures normal (testosterone intact); virilizes at puberty when testosterone rises",
      "Benign prostatic hyperplasia — DHT-dependent prostate growth; finasteride/dutasteride (5α-reductase inhibitors) shrink prostate",
      "Androgenetic (pattern) alopecia — follicular miniaturization from DHT in susceptible scalp regions",
      "Finasteride — type II 5α-reductase inhibitor for BPH and male-pattern hair loss",
      "Dutasteride — inhibits types I and II 5α-reductase (more complete DHT suppression than finasteride)",
    ],
    boardsPearls: [
      "DHT = 5α-reduced testosterone; stronger AR binding than testosterone",
      "External male genitalia and prostate require DHT — not testosterone alone",
      "5α-reductase deficiency: internal male ducts present, ambiguous external genitalia at birth, virilizes at puberty",
      "BPH is DHT-dependent — finasteride blocks 5α-reductase type II",
      "Male-pattern baldness — DHT miniaturizes scalp follicles; finasteride may slow progression",
      "vs testosterone — T drives Wolffian ducts; DHT drives prostate and external genitalia",
      "vs AIS — AR defect, not low DHT; female external phenotype with normal/high testosterone",
    ],
    distinguishFrom: [
      "Testosterone — precursor; drives Wolffian ducts and systemic androgen effects; weaker AR binding",
      "Dehydroepiandrosterone (DHEA) — adrenal weak androgen precursor; not converted directly to DHT without testosterone intermediate",
      "Androgen insensitivity syndrome — AR signaling defect despite normal/high DHT and testosterone",
      "Estrogen — aromatized from testosterone; does not mediate prostate or male external genital differentiation",
    ],
    pediatrics:
      "5α-reductase deficiency presents in 46,XY newborns with micropenis/ambiguous genitalia but palpable testes and male internal duct derivatives; increased virilization at puberty when testosterone surges.",
  },
  {
    id: "dehydroepiandrosterone",
    name: "Dehydroepiandrosterone",
    etymology: "dehydro- + epi- + androsterone (weak adrenal androgen steroid)",
    aliases: [
      "dehydroepiandrosterone",
      "dhea",
      "dhea-s",
      "dhea sulfate",
      "dhea-sulfate",
      "dehydroepiandrosterone sulfate",
      "adrenal androgen",
    ],
    type: "Hormone",
    source:
      "Adrenal zona reticularis (ACTH-dependent) — primary source; smaller amounts from ovarian theca; circulating DHEA-S (sulfated form) is the major measurable adrenal androgen in serum",
    receptor:
      "Weak androgen receptor agonist; primarily acts as a circulating precursor converted peripherally to androstenedione and testosterone rather than as a high-potency AR ligand",
    function:
      "Adrenal androgen precursor contributing to adrenarche (pubic/axillary hair before true gonadarche), and convertible peripherally to more potent androgens and estrogens; largest circulating steroid pool by mass in adults but lower intrinsic androgenic potency than testosterone or DHT.",
    clinicalRelevance: [
      "Congenital adrenal hyperplasia (21-hydroxylase deficiency) — ↑ DHEA/DHEA-S and androstenedione → virilized female infant",
      "Adrenarche — premature or normal pubic hair from adrenal DHEA before gonadal puberty",
      "PCOS — may have elevated adrenal and/or ovarian androgen precursors including DHEA-S",
      "Adrenocortical carcinoma or virilizing adrenal tumor — markedly ↑ DHEA-S",
      "Adrenal insufficiency — ↓ DHEA-S along with cortisol",
      "Exogenous DHEA supplements — weak androgenic/estrogenic effects after peripheral conversion",
    ],
    boardsPearls: [
      "DHEA from adrenal zona reticularis (ACTH-driven); DHEA-S is stable serum marker",
      "CAH 21-hydroxylase — ↑ 17-OHP + ↑ DHEA/androgens → virilized 46,XX infant",
      "Adrenarche = DHEA rise → pubic/axillary hair without testicular enlargement or true gonadarche",
      "vs testosterone — DHEA is weak adrenal precursor; testosterone is active Leydig product",
      "vs DHT — DHEA must be converted through androstenedione/testosterone; DHT is 5α-reduced potent androgen",
      "Virilizing tumor workup — markedly ↑ DHEA-S suggests adrenal source",
    ],
    distinguishFrom: [
      "Testosterone — potent gonadal androgen from Leydig cells; drives Wolffian differentiation and male secondary sex characteristics",
      "Dihydrotestosterone (DHT) — 5α-reduced potent metabolite of testosterone for prostate and external genitalia",
      "Androstenedione — immediate biosynthetic precursor between DHEA and testosterone",
      "Cortisol — same adrenal synthetic pathway but glucocorticoid, not androgenic",
      "17-hydroxyprogesterone — accumulates proximal to 21-hydroxylase block in CAH; not the same as DHEA",
    ],
    pediatrics:
      "Premature adrenarche — early DHEA/DHEA-S rise with pubic hair but no gonadarche; distinguish from true central precocious puberty (LH/FSH driven). CAH newborn screen targets 17-OHP; virilized female infant has elevated adrenal androgens including DHEA-S.",
  },
  {
    id: "antimullerian-hormone",
    name: "Antimüllerian Hormone",
    etymology: "Greek anti- = against + Johannes Müller (anatomist) + Latin hormon = exciter/set in motion",
    aliases: [
      "antimüllerian hormone",
      "antimullerian hormone",
      "anti-mullerian hormone",
      "anti-müllerian hormone",
      "anti mullerian hormone",
      "amh",
      "müllerian-inhibiting factor",
      "mullerian-inhibiting factor",
      "müllerian inhibiting factor",
      "mullerian inhibiting factor",
      "mif",
      "müllerian inhibiting substance",
      "mullerian inhibiting substance",
      "mis",
    ],
    type: "Peptide hormone",
    mnemonic: "AMH = Absence of Müllerian Hardware in males — Sertoli cells make AMH → paramesonephric ducts regress",
    source:
      "Fetal and prepubertal Sertoli cells in testes; granulosa cells of growing ovarian follicles in females (reflects ovarian reserve)",
    receptor:
      "AMH type II receptor (serine/threonine kinase receptor) on Müllerian duct mesenchyme — triggers apoptosis/regression of paramesonephric ducts",
    function:
      "In 46,XY fetal development, causes regression of paramesonephric (Müllerian) ducts so uterus, fallopian tubes, and upper vagina do not form; in females, absence of testicular AMH permits Müllerian duct development into female internal genitalia; in adult women, granulosa-derived AMH inhibits primordial follicle recruitment and serves as a marker of ovarian reserve.",
    clinicalRelevance: [
      "Persistent Müllerian duct syndrome — 46,XY male with uterus/fallopian tubes from AMH or AMH receptor mutation",
      "Disorders of sex development workup — AMH elevated if functional testicular Sertoli tissue present",
      "Ovarian reserve assessment — ↓ AMH with age and diminished follicle pool",
      "PCOS — may have elevated AMH from increased small antral follicles",
      "Granulosa cell tumor — may secrete AMH/estrogen",
      "Androgen insensitivity syndrome — testes present, AMH normal → no uterus despite female external phenotype",
    ],
    boardsPearls: [
      "AMH from Sertoli cells → Müllerian (paramesonephric) duct regression in male fetus",
      "Wolffian ducts need testosterone (Leydig); Müllerian fate needs AMH (male) or its absence (female)",
      "46,XY with uterus → think persistent Müllerian duct syndrome (AMH/AMHR2 defect), not AIS",
      "AIS: 46,XY, female external phenotype, no uterus (AMH present), blind vagina, ↑ testosterone",
      "5α-reductase deficiency: Wolffian structures present, ambiguous external genitalia, no uterus (AMH normal)",
      "vs inhibin B — also from Sertoli cells; inhibin B suppresses FSH, AMH regresses Müllerian ducts",
      "Serum AMH in females correlates with ovarian reserve; undetectable after menopause",
    ],
    distinguishFrom: [
      "Testosterone — preserves Wolffian (mesonephric) ducts; does not regress Müllerian ducts",
      "Inhibin B — Sertoli cell hormone inhibiting FSH; not primary Müllerian regressor",
      "Estrogen — feminizes Müllerian-derived structures when ducts persist; not the fetal regression signal",
      "hCG — placental hormone; not involved in fetal duct differentiation",
      "FSH — stimulates Sertoli/granulosa; does not directly cause Müllerian regression",
    ],
    pediatrics:
      "Fetal Sertoli AMH is essential for male internal genital patterning by 8–10 weeks gestation. AMH measurement helps distinguish testicular tissue in infants with ambiguous genitalia. Persistent Müllerian duct syndrome presents in boys with cryptorchidism, hernia containing uterus, or infertility with retained Müllerian structures.",
  },
  {
    id: "activin",
    name: "Activin",
    etymology: "Latin activus = active + -in = peptide hormone suffix",
    aliases: [
      "activin",
      "activin a",
      "activin-a",
      "activin b",
      "activin-b",
      "activin ab",
      "activin-ab",
      "serum activin",
    ],
    type: "Peptide hormone",
    mnemonic: "Activin Activates FSH — gonadal/pituitary TGF-β superfamily peptide opposing inhibin",
    source:
      "Granulosa cells of ovarian follicles; Sertoli cells of seminiferous tubules; anterior pituitary gonadotrophs; placenta and other tissues — homo- and heterodimers of inhibin β subunits (βA, βB) forming activin A, activin B, and activin AB",
    receptor:
      "Type II activin receptors (ActRIIA, ActRIIB) with type I receptors (ALK4/ACVR1B) → phosphorylation of receptor-regulated Smads (Smad2/3) → nuclear transcription of FSH β-subunit and other targets; follistatin binds activin and neutralizes its activity",
    function:
      "Stimulates pituitary FSH β-subunit synthesis and secretion — tonic positive drive on FSH release balanced by inhibin negative feedback from gonads; in ovary supports granulosa proliferation and follicle responsiveness to FSH; in testis contributes to FSH regulation and Sertoli cell function; broader roles in embryogenesis and tissue repair.",
    clinicalRelevance: [
      "Pituitary FSH regulation — activin stimulates FSH; inhibin and estradiol suppress FSH",
      "Granulosa/Sertoli cell function — reflects gonadal support of gametogenesis",
      "Follistatin — high-affinity activin-binding protein that limits activin bioactivity",
      "TGF-β superfamily — activin shares signaling with inhibin (inhibin uses betaglycan coreceptor to antagonize activin at pituitary)",
      "Excess activin activity conceptually linked to ↑ FSH states; inhibin deficiency → relative activin dominance → ↑ FSH",
    ],
    boardsPearls: [
      "Activin stimulates FSH; inhibin inhibits FSH — classic pituitary-gonad feedback pair",
      "Granulosa cells (ovary) and Sertoli cells (testis) produce both activin and inhibin",
      "Follistatin binds and neutralizes activin",
      "FSH stimulates Sertoli/granulosa → spermatogenesis support and inhibin B secretion (negative feedback)",
      "vs inhibin — selective FSH suppression; activin is FSH-stimulatory",
      "vs AMH — Müllerian duct regression and ovarian reserve marker, not primary FSH driver",
      "TGF-β superfamily — Smad2/3 signaling downstream of activin receptors",
    ],
    distinguishFrom: [
      "Inhibin — antagonizes activin at pituitary; selectively ↓ FSH secretion",
      "Follistatin — extracellular activin-binding antagonist, not a receptor ligand with identical function",
      "FSH — pituitary gonadotropin whose secretion activin promotes",
      "Estradiol — dominant ovarian steroid feedback on GnRH/FSH/LH, not the activin-inhibin peptide axis",
      "AMH — Sertoli/granulosa product for Müllerian regression and ovarian reserve",
      "TGF-β — related superfamily member with overlapping Smad pathways but distinct receptors and roles",
    ],
    pediatrics:
      "Pubertal rise in FSH drives Sertoli and granulosa maturation; activin-inhibin balance emerges with gonadal development. Disorders of sex development workup may include AMH and gonadotropins; activin itself is not a routine clinical assay on boards.",
  },
  {
    id: "inhibin",
    name: "Inhibin",
    etymology: "Latin inhibere = to restrain + -in = peptide hormone suffix",
    aliases: [
      "inhibin",
      "inhibin a",
      "inhibin-a",
      "inhibin b",
      "inhibin-b",
      "inhibin a hormone",
      "inhibin b hormone",
      "serum inhibin",
      "serum inhibin b",
      "serum inhibin a",
    ],
    type: "Peptide hormone",
    mnemonic: "Inhibin Inhibits FSH — Sertoli/granulosa feedback peptide opposing activin",
    source:
      "Inhibin B — Sertoli cells of seminiferous tubules (males); granulosa cells of ovarian follicles (females). Inhibin A — corpus luteum and placenta/granulosa-lutein cells in pregnancy",
    receptor:
      "Type II activin receptors with coreceptor betaglycan — inhibin antagonizes activin signaling at the pituitary to reduce FSH β-subunit synthesis and secretion",
    function:
      "Selectively suppresses pituitary FSH secretion via negative feedback from the gonads — inhibin B reflects Sertoli/granulosa cell function and spermatogenesis/folliculogenesis status; inhibin A contributes to maternal serum markers in pregnancy screening.",
    clinicalRelevance: [
      "↓ Inhibin B with ↑ FSH — primary testicular or ovarian failure (Klinefelter, premature ovarian insufficiency)",
      "Male infertility workup — low inhibin B suggests impaired Sertoli/germ cell function",
      "Maternal quadruple screen — ↓ inhibin A (with ↓ AFP, ↓ estriol, ↑ β-hCG) suggests Down syndrome (trisomy 21)",
      "Granulosa cell tumor — may secrete inhibin (elevated serum inhibin in woman with ovarian mass)",
      "Sertoli cell tumor — rare; may secrete inhibin or estrogen",
      "Menopause — ↓ inhibin B and estradiol → loss of negative feedback → ↑ FSH",
    ],
    boardsPearls: [
      "Inhibin = gonadal peptide hormone that selectively ↓ FSH (not LH) via pituitary feedback",
      "Inhibin B from Sertoli cells (male) and granulosa cells (female) — marker of gonadal function",
      "↓ Inhibin B + ↑ FSH + small testes → Klinefelter / primary testicular failure",
      "vs activin — stimulates FSH; inhibin opposes activin at pituitary",
      "vs AMH — AMH regresses Müllerian ducts; inhibin suppresses FSH",
      "Maternal quad screen: ↓ AFP, ↓ estriol, ↑ β-hCG, ↓ inhibin A → Down syndrome pattern",
      "FSH stimulates Sertoli cells → spermatogenesis support + inhibin B secretion",
    ],
    distinguishFrom: [
      "Activin — stimulates FSH secretion; inhibin antagonizes activin signaling",
      "Antimüllerian hormone (AMH) — Sertoli/granulosa product regulating Müllerian ducts and ovarian reserve, not primary FSH brake",
      "Estrogen/progesterone — broader negative feedback on GnRH and gonadotropins, not selective FSH suppression",
      "LH — separate gonadotropin; inhibin does not primarily suppress LH",
      "Testosterone — Leydig product; supports spermatogenesis but FSH feedback is mainly inhibin B",
      "Estradiol — dominant ovarian feedback hormone; inhibin adds selective FSH control",
    ],
    pediatrics:
      "Inhibin B rises with pubertal Sertoli cell maturation. In adolescents with delayed puberty, low inhibin B with low FSH suggests hypogonadotropic hypogonadism; low inhibin B with high FSH suggests primary gonadal failure. Maternal inhibin A is part of second-trimester aneuploidy screening, not a routine pediatric lab.",
  },
  {
    id: "calcitonin",
    name: "Calcitonin",
    etymology: "Latin calx = calcium + Greek tonos = tension/regulation + -in = peptide",
    aliases: ["calcitonin", "thyrocalcitonin"],
    type: "Peptide hormone",
    source: "Parafollicular C cells of thyroid",
    receptor: "Calcitonin receptor (Gs-coupled) on osteoclasts and kidney",
    function:
      "Lowers serum calcium by inhibiting osteoclast-mediated bone resorption; minor physiologic role in adult calcium homeostasis.",
    clinicalRelevance: [
      "Tumor marker for medullary thyroid carcinoma",
      "Elevated in MEN2-associated C-cell tumors",
      "Salmon calcitonin can treat hypercalcemia/Paget disease but is less common now",
    ],
    boardsPearls: [
      "Medullary thyroid carcinoma from parafollicular C cells secretes calcitonin",
      "MEN2A/2B: RET mutation + medullary thyroid carcinoma",
      "PTH and vitamin D dominate calcium regulation; calcitonin is a board tumor marker",
    ],
    distinguishFrom: [
      "PTH — raises calcium; from parathyroid chief cells",
      "Calcitriol — active vitamin D; increases intestinal calcium absorption",
      "Thyroglobulin — follicular thyroid marker, not C-cell marker",
    ],
  },
  {
    id: "bradykinin",
    name: "Bradykinin",
    etymology: "Greek bradys = slow + kinein = to move",
    aliases: ["bradykinin", "bradykin", "kinin"],
    type: "Peptide hormone",
    source: "Kallikrein cleavage of high-molecular-weight kininogen",
    receptor: "B2 receptor (constitutive) and B1 receptor (inflammation)",
    function:
      "Vasoactive peptide causing vasodilation, increased vascular permeability, pain, and bronchoconstriction.",
    clinicalRelevance: [
      "ACE degrades bradykinin; ACE inhibitors increase bradykinin → cough/angioedema",
      "C1 esterase inhibitor deficiency → excess bradykinin → hereditary angioedema",
      "Contributes to pain and swelling in inflammation",
    ],
    boardsPearls: [
      "ACE = kininase II; ACE inhibitors raise bradykinin",
      "Hereditary angioedema is bradykinin-mediated, not histamine-mediated",
      "No urticaria in classic bradykinin angioedema",
    ],
    distinguishFrom: [
      "Histamine — mast cell mediator with urticaria/pruritus",
      "Angiotensin II — vasoconstrictor; ACE generates it while degrading bradykinin",
    ],
  },
  {
    id: "il-3",
    name: "Interleukin-3 (IL-3)",
    etymology: "interleukin = between leukocytes + 3 = cytokine number",
    aliases: ["il-3", "il 3", "interleukin-3", "interleukin 3"],
    type: "Cytokine",
    source: "Activated T cells and mast cells",
    receptor: "IL-3 receptor (JAK-STAT)",
    function:
      "Stimulates proliferation and differentiation of early hematopoietic progenitors, especially myeloid lineages.",
    mnemonic:
      "IL-3 = three marrow lines: broad early hematopoietic progenitor support.",
    clinicalRelevance: [
      "Links T-cell activation to marrow myelopoiesis",
      "Less clinically tested than IL-5/G-CSF but high-yield as hematopoietic growth signal",
    ],
    boardsPearls: [
      "IL-3 supports bone marrow progenitor growth",
      "Contrast with GM-CSF (granulocyte/macrophage) and IL-5 (eosinophils)",
    ],
  },
  {
    id: "il-10",
    name: "Interleukin-10 (IL-10)",
    etymology: "interleukin = between leukocytes + 10 = cytokine number",
    aliases: ["il-10", "il 10", "interleukin-10", "interleukin 10"],
    type: "Cytokine",
    source: "Treg cells, Th2 cells, macrophages, dendritic cells",
    receptor: "IL-10 receptor (JAK-STAT)",
    function:
      "Anti-inflammatory cytokine that suppresses macrophage and dendritic cell cytokine production and antigen presentation.",
    mnemonic:
      "IL-10 = ten down: turns inflammatory macrophage/Th1 responses down.",
    clinicalRelevance: [
      "Limits Th1/macrophage inflammation",
      "Treg-mediated immune tolerance uses IL-10 and TGF-β",
    ],
    boardsPearls: [
      "IL-10 inhibits macrophages and Th1 responses",
      "Anti-inflammatory pair: IL-10 and TGF-β",
    ],
    distinguishFrom: ["IL-12 — promotes Th1 and IFN-γ", "IFN-γ — activates macrophages"],
  },
  {
    id: "tgf-beta",
    name: "TGF-β",
    etymology:
      "Transforming growth factor + Greek beta = second letter — cytokine/growth factor family originally named for transforming fibroblasts in culture",
    aliases: [
      "tgf-β",
      "tgf-beta",
      "tgf beta",
      "tgf-b",
      "tgf b",
      "tgfb",
      "tgfb1",
      "tgfβ",
      "transforming growth factor beta",
      "transforming growth factor-beta",
      "transforming growth factor β",
      "transforming growth factor-b",
      "transforming growth factor b",
      "transforming growth factor-beta 1",
      "transforming growth factor beta 1",
    ],
    type: "Cytokine",
    source:
      "Platelets, macrophages, T regulatory cells, fibroblasts, epithelial cells, and most tissues (latent form activated by proteases/thrombospondin)",
    receptor:
      "TGF-β receptor type II recruits and phosphorylates type I receptor (serine/threonine kinases) → phosphorylates Smad2/3 → Smad4 complex translocates to nucleus (canonical Smad pathway); also MAPK and PI3K non-Smad routes",
    function:
      "Pleiotropic cytokine/growth factor: promotes Treg differentiation and immune tolerance (with IL-10), drives fibrosis and extracellular matrix deposition, inhibits epithelial proliferation (tumor suppressor early), and with IL-6 initiates Th17 differentiation depending on cytokine context.",
    mnemonic:
      "TGF-β alone → Treg; TGF-β + IL-6 → Th17; TGF-β in tissue → fibrosis",
    clinicalRelevance: [
      "Idiopathic pulmonary fibrosis, liver cirrhosis, and diabetic nephropathy — chronic TGF-β drives collagen and mesangial matrix deposition",
      "Keloids and hypertrophic scars — excess TGF-β fibroblast activity",
      "Treg-mediated peripheral tolerance — TGF-β with IL-10 suppresses autoimmunity",
      "Marfan syndrome — fibrillin-1 normally sequesters TGF-β; deficiency → dysregulated TGF-β signaling and aortic root dilation",
      "Smad pathway inactivation in many carcinomas — loss of TGF-β tumor suppressor late in tumorigenesis",
    ],
    boardsPearls: [
      "TGF-β alone favors Treg; TGF-β + IL-6 favors Th17 (RORγt) — cytokine context is key",
      "Pro-fibrotic cytokine — ECM deposition in lung, liver, kidney fibrosis",
      "Smad2/3 pathway — serine/threonine receptor kinases, not JAK-STAT",
      "Anti-inflammatory pair with IL-10 for immune suppression",
      "Diabetic nephropathy — TGF-β contributes to mesangial expansion and GBM thickening",
      "Early tumor suppressor (growth inhibition); tumor cells often escape TGF-β cytostasis later",
      "vs IFN-γ — activates macrophages; TGF-β suppresses inflammation and promotes fibrosis",
    ],
    distinguishFrom: [
      "IL-10 — distinct anti-inflammatory cytokine; often cooperates with TGF-β but different receptor (JAK-STAT)",
      "IL-6 — with TGF-β drives Th17; alone IL-6 drives acute-phase response without Treg induction",
      "PDGF — mitogenic for smooth muscle and fibroblasts in wound healing; less central to Treg/Th17 fate",
      "EGF — epithelial mitogen; not primary Treg/Th17 polarizing cytokine",
      "TNF-α — pro-inflammatory; opposes tolerance and drives granuloma inflammation",
    ],
    pediatrics:
      "Treg development supports prevention of neonatal autoimmunity; Th17/TGF-β + IL-6 balance relevant in pediatric autoimmune and autoinflammatory disease.",
  },
  {
    id: "tyrosine-kinase",
    name: "Tyrosine Kinase",
    etymology:
      "Greek tyros = cheese (amino acid name) + Greek kinein = to move + -ase = enzyme",
    aliases: [
      "tyrosine kinase",
      "protein tyrosine kinase",
      "ptk",
      "receptor tyrosine kinase",
      "rtk",
      "non-receptor tyrosine kinase",
      "tyrosine phosphorylation kinase",
    ],
    type: "Signaling pathway",
    source:
      "Receptor tyrosine kinases (RTKs) on cell surface — EGF receptor, PDGFR, c-KIT, insulin/IGF-1 receptors; non-receptor tyrosine kinases in cytoplasm — Abl, Src family, BTK, Syk, and receptor-associated JAKs",
    receptor:
      "RTKs — ligand-induced dimerization → trans-autophosphorylation of tyrosine residues → docking sites for SH2-domain adaptors (Grb2, PI3K) → downstream Ras-MAPK and PI3K/Akt cascades",
    function:
      "Phosphorylates tyrosine residues on substrate proteins to propagate growth factor, cytokine, and antigen-receptor signals — controls proliferation, differentiation, metabolism, and survival; constitutive activation from fusion proteins or point mutations drives oncogenesis.",
    clinicalRelevance: [
      "BCR-ABL fusion tyrosine kinase — chronic myeloid leukemia (Philadelphia chromosome); imatinib inhibits",
      "c-KIT (D816V and other mutations) — systemic mastocytosis, GIST; imatinib/sunitinib",
      "PDGFR — imatinib target; glioblastoma and dermatofibrosarcoma protuberans associations",
      "EGFR mutations — non-small cell lung cancer; erlotinib/gefitinib (TKIs)",
      "BTK deficiency — X-linked agammaglobulinemia; ibrutinib inhibits BTK in CLL/lymphoma",
      "ABL1 — BCR-ABL in CML/ALL; also targeted by dasatinib, nilotinib",
      "VEGF receptor TKIs — sorafenib, sunitinib in renal cell carcinoma",
      "HER2/neu (ErbB2) amplification — breast and gastric cancer; trastuzumab (mAb), lapatinib (TKI)",
    ],
    boardsPearls: [
      "Tyrosine kinase phosphorylates tyrosine (not serine/threonine like many other kinases)",
      "RTK pathway: ligand → dimerization → autophosphorylation → Ras-MAPK and/or PI3K/Akt",
      "BCR-ABL = constitutively active tyrosine kinase in CML → imatinib (first-line TKI)",
      "Imatinib also hits c-KIT and PDGFR — GIST and some mast cell disorders",
      "HER2/neu (ErbB2) — RTK with no ligand; amplified in breast cancer → trastuzumab, lapatinib",
      "vs JAK-STAT — JAKs are tyrosine kinases associated with cytokine receptors but signal via STATs, not classic RTK→Ras-MAPK alone",
      "vs TGF-β receptor — serine/threonine kinase phosphorylates Smads, not tyrosine substrates",
      "vs tyrosine hydroxylase — rate-limiting enzyme in catecholamine synthesis, not a signaling kinase",
      "X-linked agammaglobulinemia — BTK tyrosine kinase defect → no mature B cells",
    ],
    distinguishFrom: [
      "JAK-STAT pathway — cytokine receptor–associated JAK tyrosine kinases phosphorylate STAT transcription factors",
      "Serine/threonine kinase — e.g., TGF-β receptors, PKA, PKC; different amino acid target",
      "Tyrosine hydroxylase — converts tyrosine to L-DOPA in catecholamine synthesis",
      "Tyrosine — amino acid substrate; not the kinase enzyme",
      "MAP kinase (ERK) — downstream serine/threonine kinase in Ras pathway, not tyrosine kinase itself",
    ],
    pediatrics:
      "X-linked agammaglobulinemia (BTK deficiency) presents after maternal IgG wanes with recurrent encapsulated bacterial infections. Philadelphia-positive ALL in children may require TKI plus chemotherapy.",
  },
  {
    id: "epidermal-growth-factor-receptor",
    name: "Epidermal Growth Factor Receptor",
    etymology:
      "Greek epi = upon + derma = skin + growth + factor + receptor = binder — ErbB1/HER1 transmembrane tyrosine kinase for EGF-family ligands",
    aliases: [
      "epidermal growth factor receptor",
      "egfr",
      "erbb1",
      "erbb-1",
      "her1",
      "her-1",
      "human epidermal growth factor receptor",
      "human epidermal growth factor receptor 1",
      "her1 receptor",
      "egf receptor",
      "c-erbb",
      "c-erbb1",
    ],
    type: "Signaling pathway",
    source:
      "Expressed on epithelial cells, glia, and many tumors — activated by EGF-family ligands including EGF, TGF-α, amphiregulin, and epiregulin; overexpressed or mutated in multiple carcinomas",
    receptor:
      "Receptor tyrosine kinase (RTK) — ligand-induced dimerization (homodimer or heterodimer with other ErbB family members) → trans-autophosphorylation of tyrosine residues → recruitment of GRB2–SOS, PI3K, and PLCγ → Ras-MAPK and Akt pathways",
    function:
      "Mediates epithelial proliferation, migration, differentiation, and survival — physiologic roles in wound healing and organ development; pathologic constitutive signaling from amplification or activating mutations drives tumor growth.",
    clinicalRelevance: [
      "NSCLC adenocarcinoma — sensitizing EGFR mutations (exon 19 del, L858R) → erlotinib, gefitinib, osimertinib",
      "EGFR overexpression/amplification — head and neck SCC, colorectal cancer (cetuximab/panitumumab with RAS wild-type)",
      "EGFR inhibitor acneiform rash — papulopustular folliculitis from blocked follicular EGFR signaling",
      "Glioblastoma — EGFR amplification and EGFRvIII mutant common",
      "KRAS/NRAS/BRAF mutations — predict resistance to anti-EGFR mAbs in CRC",
    ],
    boardsPearls: [
      "EGFR = ErbB1/HER1 — receptor tyrosine kinase",
      "Ligand binding → dimerization → autophosphorylation → Ras-MAPK / PI3K-Akt",
      "EGFR mutations in lung adenocarcinoma (especially nonsmokers) → TKI sensitivity",
      "Cetuximab/panitumumab — anti-EGFR monoclonal antibodies in CRC (RAS wild-type required)",
      "vs HER2 (ErbB2) — no ligand needed when amplified; trastuzumab target in breast cancer",
      "vs eGFR — estimated glomerular filtration rate (renal function), unrelated acronym",
      "EGFR inhibitor rash — classic adverse effect",
    ],
    distinguishFrom: [
      "Epidermal growth factor (EGF) — peptide ligand, not the receptor",
      "HER2/neu (ErbB2) — related ErbB family RTK; no known ligand; amplified in breast cancer",
      "FGFR — fibroblast growth factor receptor; achondroplasia FGFR3",
      "eGFR — kidney function estimate from creatinine; completely different term",
      "VEGFR — endothelial growth factor receptor for angiogenesis",
      "Tyrosine kinase inhibitor — drug class inhibiting EGFR and other kinases",
    ],
    pediatrics:
      "EGFR pathway drives normal epithelial development; pediatric gliomas may show EGFR alterations. EGFR inhibitor rashes occur in adolescents on cancer therapy. Do not confuse EGFR with eGFR on renal labs.",
  },
  {
    id: "her2",
    name: "HER2",
    etymology:
      "Human Epidermal growth factor Receptor 2 + neu = rat neuroblastoma-derived oncogene name — ErbB2 transmembrane tyrosine kinase",
    aliases: [
      "her2",
      "her-2",
      "her2/neu",
      "her-2/neu",
      "her2 neu",
      "neu protein",
      "neu proto-oncogene",
      "neu proto-oncogene protein",
      "c-neu",
      "c-erbb-2",
      "c-erbb2",
      "erbb2",
      "erbb-2",
      "human epidermal growth factor receptor 2",
      "human epidermal growth factor receptor 2 protein",
      "her2 receptor",
      "her2 protein",
      "her2 gene",
      "erbb2 gene",
    ],
    type: "Signaling pathway",
    source:
      "Expressed on epithelial cells (breast, gastric, ovarian) — member of ErbB/HER receptor tyrosine kinase family; no high-affinity ligand identified; signals when overexpressed or heterodimerizes with ligand-bound ErbB1/ErbB3",
    receptor:
      "Receptor tyrosine kinase (ErbB2/HER2) — prefers heterodimerization with other ErbB family members (especially HER3) after their ligand binding → trans-autophosphorylation → PI3K/Akt and Ras-MAPK pathways; gene amplification drives constitutive signaling without ligand",
    function:
      "Physiologic role in epithelial proliferation, differentiation, and tissue repair via ErbB family cross-talk; pathologic amplification/overexpression in carcinomas drives uncontrolled growth and is a therapeutic target.",
    clinicalRelevance: [
      "HER2-positive breast cancer — ERBB2 gene amplification → IHC 3+ or FISH amplified → trastuzumab, pertuzumab, T-DM1, lapatinib",
      "HER2-positive gastric/gastroesophageal adenocarcinoma — trastuzumab benefit",
      "HER2-low breast cancer — newer antibody-drug conjugate strategies (boards evolving)",
      "Cardiotoxicity — trastuzumab can cause reversible cardiomyopathy (monitor EF)",
      "Lapatinib — dual EGFR/HER2 small-molecule TKI",
    ],
    boardsPearls: [
      "HER2 = ErbB2 = neu protein — same receptor tyrosine kinase",
      "No known ligand — signals via heterodimerization or when amplified",
      "HER2+ breast cancer: trastuzumab (anti-HER2 mAb) — not a TKI itself but blocks receptor",
      "IHC 0/1+ negative; 2+ equivocal → reflex FISH; 3+ positive",
      "Triple-negative = ER−, PR−, HER2−; HER2+ is distinct subtype with targeted therapy",
      "vs EGFR (ErbB1/HER1) — has ligands (EGF); different drug targets (cetuximab, erlotinib)",
      "Gene amplification on chromosome 17q12 — not a translocation",
    ],
    distinguishFrom: [
      "EGFR (ErbB1/HER1) — ligand-activated RTK; lung cancer TKI target",
      "HER3 (ErbB3) — kinase-dead; pairs with HER2 as preferred signaling partner",
      "Neurology/neu — HER2/neu is oncogene name, not neurologic term",
      "Trastuzumab — monoclonal antibody drug, not the receptor protein",
      "Tyrosine kinase — enzyme class; HER2 is a receptor tyrosine kinase substrate/target",
      "BRCA1/2 — DNA repair genes; hereditary breast cancer, not HER2 receptor status",
    ],
    pediatrics:
      "Breast cancer with HER2 amplification is rare in children/adolescents. Trastuzumab cardiotoxicity monitoring applies to young adults on therapy. Neuroblastoma has N-myc amplification — different oncogene from neu/HER2.",
  },
  {
    id: "cytoplasmic-kinase",
    name: "Cytoplasmic Kinase",
    etymology:
      "Greek kytos = hollow vessel/cell + plasmos = formed/molded + Greek kinein = to move + -ase = enzyme — intracellular protein kinase not anchored as a transmembrane receptor",
    aliases: [
      "cytoplasmic kinase",
      "cytoplasmic protein kinase",
      "intracellular kinase",
      "non-receptor kinase",
      "non-receptor protein kinase",
      "cytosolic kinase",
    ],
    type: "Signaling pathway",
    source:
      "Soluble or cytosolic kinase domains released or resident in cytoplasm after second-messenger or adaptor activation — includes cAMP-dependent PKA, DAG/Ca²⁺-activated PKC, Ca²⁺/calmodulin-dependent kinases, MAP kinases (ERK, JNK, p38), Akt downstream of PI3K, and non-receptor tyrosine kinases (Src, Abl, BTK, Syk)",
    receptor:
      "Not membrane receptors themselves — activated by second messengers (cAMP, DAG, Ca²⁺), docking to phosphorylated receptor tails, or upstream kinase cascades rather than direct ligand binding at cell surface",
    function:
      "Phosphorylate serine/threonine or tyrosine residues on cytoplasmic and nuclear substrate proteins to propagate hormone, growth factor, and immune-receptor signals — regulate metabolism, gene transcription, cytoskeletal dynamics, cell cycle, and survival without requiring integral membrane kinase domains.",
    clinicalRelevance: [
      "PKA — cAMP pathway; glycogenolysis, lipolysis, ADH V2 aquaporin trafficking; amplified by cholera/pertussis toxin effects",
      "PKC — Gq/PLC → DAG + Ca²⁺; smooth muscle contraction, platelet activation, T-cell activation",
      "MAP kinase (ERK) — Ras → Raf → MEK → ERK; cell proliferation; hyperactive in many cancers",
      "Akt — PI3K pathway; growth and survival; PTEN loss → constitutive Akt signaling in cancer",
      "BCR-ABL — cytoplasmic fusion tyrosine kinase in CML; imatinib target",
      "BTK — cytoplasmic tyrosine kinase in B-cell receptor signaling; XLA when deficient; ibrutinib inhibitor",
    ],
    boardsPearls: [
      "Cytoplasmic kinases relay signals from membrane receptors via second messengers or phosphorylation cascades",
      "PKA = cAMP-dependent serine/threonine kinase (Gs → adenylyl cyclase pathway)",
      "PKC = DAG + Ca²⁺-activated (Gq → PLC pathway)",
      "MAPK/ERK cascade: Ras → Raf → MEK → ERK — downstream of many RTKs",
      "vs receptor tyrosine kinase — RTKs span membrane; cytoplasmic kinases act in cytosol/nucleus",
      "vs tyrosine hydroxylase — catecholamine synthesis enzyme, not signal transduction kinase",
      "BCR-ABL and BTK are cytoplasmic tyrosine kinases with defined drug targets (imatinib, ibrutinib)",
    ],
    distinguishFrom: [
      "Receptor tyrosine kinase — transmembrane kinase (EGFR, insulin receptor) autophosphorylates on ligand binding",
      "JAK — receptor-associated tyrosine kinase at cytokine receptor cytoplasmic tail; signals via STATs",
      "G protein — GTPase switch, not a kinase; activates adenylyl cyclase or PLC upstream of kinases",
      "Phosphatase — removes phosphate groups; kinases add phosphates (opposite enzymatic activity)",
      "Tyrosine hydroxylase — rate-limiting step in dopamine/norepinephrine synthesis",
      "Protein Kinase A (PKA) — specific cAMP-activated cytoplasmic kinase subclass",
    ],
    pediatrics:
      "BTK deficiency causes X-linked agammaglobulinemia after maternal IgG wanes. Cholera toxin permanently activates Gs → ↑ cAMP → PKA → secretory diarrhea — critical pediatric dehydration pathophysiology.",
  },
  {
    id: "il-11",
    name: "Interleukin-11 (IL-11)",
    etymology: "interleukin = between leukocytes + 11 = cytokine number",
    aliases: ["il-11", "il 11", "interleukin-11", "interleukin 11"],
    type: "Cytokine",
    source: "Bone marrow stromal cells, fibroblasts, epithelial cells, and osteoblast-lineage cells",
    receptor: "IL-11 receptor α + gp130 → JAK-STAT3",
    function:
      "IL-6-family cytokine that supports megakaryocyte maturation and platelet recovery, modulates stromal/epithelial repair, and can drive fibrosis when chronically activated.",
    mnemonic:
      "IL-11 = two ones look like platelet sticks: megakaryocytes/platelets.",
    clinicalRelevance: [
      "Oprelvekin (recombinant IL-11) was used for chemotherapy-associated thrombocytopenia",
      "IL-11/gp130 signaling overlaps with IL-6-family acute-phase and stromal repair pathways",
      "Excess IL-11 signaling has been implicated in fibrotic remodeling",
    ],
    boardsPearls: [
      "IL-11 is the platelet-support cytokine in classic interleukin tables",
      "Thrombopoietin is the main physiologic platelet regulator; IL-11 is the board-style adjunct",
      "gp130 receptor family links IL-11 with IL-6 signaling logic",
    ],
    distinguishFrom: [
      "Thrombopoietin — primary megakaryocyte/platelet growth factor from liver and kidney",
      "IL-3 — broad hematopoietic progenitor growth",
      "GM-CSF — granulocyte/macrophage progenitors, not platelet-focused",
    ],
  },
  {
    id: "il-12",
    name: "Interleukin-12 (IL-12)",
    etymology: "interleukin = between leukocytes + 12 = cytokine number",
    aliases: ["il-12", "il 12", "interleukin-12", "interleukin 12"],
    type: "Cytokine",
    source: "Macrophages and dendritic cells",
    receptor: "IL-12 receptor (JAK-STAT)",
    function:
      "Promotes Th1 differentiation and stimulates NK/T cells to produce IFN-γ, enhancing intracellular pathogen killing.",
    mnemonic:
      "IL-12 = one-two punch: APC tells T/NK cells → IFN-γ → macrophage killing.",
    clinicalRelevance: [
      "IL-12 receptor deficiency → mycobacterial and Salmonella susceptibility",
      "Key bridge from innate APCs to Th1 immunity",
    ],
    boardsPearls: [
      "IL-12 → Th1 → IFN-γ → macrophage activation",
      "Defects in IL-12/IFN-γ axis → disseminated atypical mycobacteria",
    ],
    distinguishFrom: ["IL-10 — inhibits macrophages/Th1", "IL-4 — promotes Th2 and IgE"],
  },
  {
    id: "il-13",
    name: "Interleukin-13 (IL-13)",
    etymology: "interleukin = between leukocytes + 13 = cytokine number",
    aliases: ["il-13", "il 13", "interleukin-13", "interleukin 13"],
    type: "Cytokine",
    source: "Th2 cells, type 2 innate lymphoid cells (ILC2), mast cells, basophils, and eosinophils",
    receptor:
      "IL-13 receptor α1 with IL-4 receptor α (type II IL-4 receptor) → JAK-STAT6",
    function:
      "Type 2 cytokine that increases mucus production, goblet-cell metaplasia, airway hyperreactivity, alternative macrophage activation, tissue remodeling, and IgE-associated allergic inflammation.",
    mnemonic:
      "IL-13 = unlucky airways: mucus + hyperreactivity, like IL-4 but more airway/barrier.",
    clinicalRelevance: [
      "Asthma, allergic rhinitis, atopic dermatitis, and eosinophilic esophagitis involve IL-13/IL-4 type 2 signaling",
      "Dupilumab blocks IL-4Rα shared by IL-4 and IL-13 pathways",
      "IL-13 contributes to fibrosis and mucus plugging in chronic type 2 inflammation",
    ],
    boardsPearls: [
      "Th2 triad: IL-4 = IgE switch; IL-5 = eosinophils; IL-13 = mucus/airway hyperreactivity",
      "IL-13 overlaps with IL-4 because both can signal through IL-4Rα",
      "Alternative macrophage activation and tissue repair/fibrosis are type 2 themes",
    ],
    distinguishFrom: [
      "IL-4 — stronger association with Th2 differentiation and IgE class switching",
      "IL-5 — eosinophil survival/activation",
      "IL-17 — neutrophilic mucosal inflammation, not type 2 mucus/eosinophil pattern",
    ],
    pediatrics:
      "Childhood asthma and atopic dermatitis commonly reflect type 2 inflammation; IL-13/IL-4 blockade is used in selected pediatric atopic disease.",
  },
  {
    id: "il-15",
    name: "Interleukin-15 (IL-15)",
    etymology: "interleukin = between leukocytes + 15 = cytokine number",
    aliases: ["il-15", "il 15", "interleukin-15", "interleukin 15"],
    type: "Cytokine",
    source: "Monocytes, macrophages, dendritic cells, epithelial cells, and stromal cells",
    receptor:
      "IL-15 receptor α presents IL-15 to IL-2/15Rβ (CD122) + common γ chain (CD132) → JAK1/JAK3-STAT5",
    function:
      "Supports NK-cell development, survival, and activation; maintains memory CD8⁺ T cells and promotes cytotoxic lymphocyte function.",
    mnemonic:
      "IL-15 = fifteen natural killers on patrol: NK cells + memory CD8 survival.",
    clinicalRelevance: [
      "Common γ-chain defects impair IL-15 signaling and cause absent NK cells in X-linked SCID",
      "Cancer immunotherapy research uses IL-15 agonists to expand NK and CD8 cytotoxic responses",
      "IL-15 can contribute to inflammatory cytotoxic T-cell activation in autoimmune disease",
    ],
    boardsPearls: [
      "IL-15 is the NK-cell survival/development cytokine",
      "IL-2 and IL-15 share receptor β/γ components but IL-2 expands activated T cells; IL-15 maintains NK/memory CD8 cells",
      "Absent NK cells in common γ-chain SCID reflects failed IL-15 signaling",
    ],
    distinguishFrom: [
      "IL-2 — activated T-cell clonal expansion and Treg support",
      "IL-7 — early T-cell development and lymphoid survival",
      "IL-12 — induces NK/T-cell IFN-γ production, but does not build NK cells",
    ],
    pediatrics:
      "X-linked SCID in infants includes failed IL-15 signaling with absent NK cells; presents with severe viral, fungal, and opportunistic infections.",
  },
  {
    id: "il-17",
    name: "Interleukin-17 (IL-17)",
    etymology: "interleukin = between leukocytes + 17 = cytokine number",
    aliases: [
      "il-17",
      "il 17",
      "interleukin-17",
      "interleukin 17",
      "il-17a",
      "il-17f",
      "th17 cytokine",
    ],
    type: "Cytokine",
    source: "Th17 cells, γδ T cells, innate lymphoid cells, and mucosal lymphocytes",
    receptor: "IL-17RA/IL-17RC receptor complex → Act1/TRAF6 → NF-κB and MAPK",
    function:
      "Th17 effector cytokine that induces epithelial, endothelial, fibroblast, and macrophage release of chemokines (especially IL-8/CXCL8) and G-CSF, recruiting neutrophils and strengthening mucosal defense against extracellular bacteria and fungi.",
    mnemonic:
      "IL-17 = seventeen neutrophils: Th17 calls neutrophils to mucosa.",
    clinicalRelevance: [
      "Chronic mucocutaneous candidiasis with IL-17 pathway defects",
      "Psoriasis and ankylosing spondylitis — IL-17-driven keratinocyte and neutrophilic inflammation",
      "Secukinumab/ixekizumab block IL-17A; brodalumab blocks IL-17 receptor",
      "Th17 defects contribute to recurrent Candida and Staphylococcus infections in hyper-IgE syndrome",
    ],
    boardsPearls: [
      "IL-17 recruits neutrophils indirectly by inducing IL-8/CXCL8 and G-CSF",
      "Th17 differentiation starts with TGF-β + IL-6; IL-23 sustains Th17 cells",
      "Extracellular bacteria/fungi at mucosa = Th17/IL-17 axis",
      "IL-17 is neutrophil-skewed; IL-5 is eosinophil-skewed",
    ],
    distinguishFrom: [
      "IL-8/CXCL8 — direct neutrophil chemokine downstream of IL-17",
      "IL-23 — sustains/expands Th17 cells; upstream of IL-17 production",
      "IL-12 — Th1/IFN-γ axis for intracellular pathogens",
    ],
    pediatrics:
      "Hyper-IgE syndrome presents in childhood with impaired Th17/IL-17 mucosal defense, recurrent staph abscesses, Candida, eczema, and retained primary teeth.",
  },
  {
    id: "il-18",
    name: "Interleukin-18 (IL-18)",
    etymology: "interleukin = between leukocytes + 18 = cytokine number",
    aliases: ["il-18", "il 18", "interleukin-18", "interleukin 18", "ifn-gamma-inducing factor"],
    type: "Cytokine",
    source: "Macrophages, dendritic cells, epithelial cells, and inflammasome-activated innate cells",
    receptor: "IL-18 receptor → MyD88 → NF-κB/MAPK; mature IL-18 generated by caspase-1",
    function:
      "Inflammasome-processed IL-1-family cytokine that synergizes with IL-12 to induce IFN-γ from NK and T cells, amplifying Th1/macrophage responses.",
    mnemonic:
      "IL-18 = eighteen helps twelve: with IL-12, drives IFN-γ.",
    clinicalRelevance: [
      "Inflammasome activation processes IL-1β and IL-18 via caspase-1",
      "High IL-18 is linked to macrophage activation syndrome/HLH and severe systemic inflammation",
      "Contributes to Th1 inflammation and host defense against intracellular pathogens",
    ],
    boardsPearls: [
      "IL-18 belongs with IL-1 family/inflammasome logic, not JAK-STAT common γ-chain cytokines",
      "IL-12 + IL-18 → strong IFN-γ from NK/T cells",
      "Caspase-1 processes pro–IL-1β and pro–IL-18",
    ],
    distinguishFrom: [
      "IL-12 — APC cytokine that independently promotes Th1 differentiation",
      "IL-1β — inflammasome pyrogen/endothelial activation cytokine",
      "IFN-γ — downstream macrophage-activating cytokine induced by IL-12/IL-18",
    ],
    pediatrics:
      "Macrophage activation syndrome and HLH in children can involve very high IL-18 with fever, cytopenias, hepatitis, and hyperferritinemia.",
  },
  {
    id: "il-21",
    name: "Interleukin-21 (IL-21)",
    etymology: "interleukin = between leukocytes + 21 = cytokine number",
    aliases: ["il-21", "il 21", "interleukin-21", "interleukin 21"],
    type: "Cytokine",
    source: "T follicular helper cells, Th17 cells, and activated CD4⁺ T cells",
    receptor: "IL-21 receptor + common γ chain (CD132) → JAK1/JAK3-STAT3",
    function:
      "Tfh-linked cytokine that promotes germinal center B-cell proliferation, plasma-cell differentiation, class switching, CD8⁺ T-cell function, NK-cell activity, and Th17 amplification.",
    mnemonic:
      "IL-21 = blackjack helper: Tfh helps B cells win germinal centers.",
    clinicalRelevance: [
      "Important for antibody responses and Tfh-B cell collaboration",
      "Common γ-chain cytokine; signaling overlaps with IL-2/4/7/9/15 via CD132",
      "Dysregulated IL-21 contributes to autoantibody production in autoimmune disease models",
    ],
    boardsPearls: [
      "IL-21 is the Tfh/B-cell help cytokine",
      "STAT3 pathway links IL-21 to B-cell differentiation and Th17 biology",
      "Contrast IL-4: class switch to IgE; IL-21: broader germinal center/plasma-cell support",
    ],
    distinguishFrom: [
      "IL-4 — Th2 IgE class-switching signal",
      "IL-2 — T-cell proliferation and Treg support",
      "CD40L — required contact-dependent T-cell help for class switching",
    ],
  },
  {
    id: "il-22",
    name: "Interleukin-22 (IL-22)",
    etymology: "interleukin = between leukocytes + 22 = cytokine number",
    aliases: ["il-22", "il 22", "interleukin-22", "interleukin 22"],
    type: "Cytokine",
    source: "Th17 cells, Th22 cells, type 3 innate lymphoid cells, and NK-like cells",
    receptor: "IL-22 receptor (IL-22R1 + IL-10R2) on epithelial/stromal cells → JAK-STAT3",
    function:
      "Barrier cytokine that acts mainly on epithelial cells to induce antimicrobial peptides, mucin, tight-junction support, tissue repair, and acute-phase-like responses at mucosal surfaces.",
    mnemonic:
      "IL-22 = two-two walls: reinforces epithelial barriers on both sides.",
    clinicalRelevance: [
      "Mucosal defense against extracellular bacteria and fungi, especially gut and skin barriers",
      "Can be protective in epithelial repair but pathogenic in psoriasis and chronic inflammation",
      "Works with IL-17 in keratinocytes and mucosal epithelium",
    ],
    boardsPearls: [
      "IL-22 acts on epithelium more than leukocytes — barrier repair and antimicrobial peptides",
      "Th17 output includes IL-17, IL-21, IL-22; IL-17 recruits neutrophils, IL-22 repairs barrier",
      "IL-22 is in the IL-10 cytokine family but is pro-barrier, not broadly anti-inflammatory like IL-10",
    ],
    distinguishFrom: [
      "IL-17 — neutrophil recruitment via chemokines/G-CSF",
      "IL-10 — suppresses macrophages/APCs",
      "IL-13 — type 2 mucus/airway hyperreactivity rather than Th17 barrier defense",
    ],
    pediatrics:
      "Barrier immunity matters in pediatric IBD and recurrent mucocutaneous infections; IL-22 can be protective in epithelial repair but harmful if chronically overactive.",
  },
  {
    id: "il-23",
    name: "Interleukin-23 (IL-23)",
    etymology: "interleukin = between leukocytes + 23 = cytokine number",
    aliases: [
      "il-23",
      "il 23",
      "interleukin-23",
      "interleukin 23",
      "il-23p19",
      "il12b",
      "il-12p40",
    ],
    type: "Cytokine",
    source: "Dendritic cells and macrophages",
    receptor: "IL-23 receptor + IL-12Rβ1 → JAK2/TYK2-STAT3/STAT4",
    function:
      "IL-12-family cytokine that sustains and expands committed Th17 cells, promoting IL-17, IL-21, IL-22, and GM-CSF production for mucosal defense and chronic inflammation.",
    mnemonic:
      "IL-23 = twenty-THRee keeps TH17: maintains Th17, not first differentiation.",
    clinicalRelevance: [
      "Psoriasis, psoriatic arthritis, ankylosing spondylitis, and IBD involve IL-23/Th17 inflammation",
      "Ustekinumab blocks shared IL-12/23 p40; guselkumab/risankizumab/tildrakizumab block IL-23 p19",
      "IL-23 shares p40 subunit and IL-12Rβ1 receptor component with IL-12",
    ],
    boardsPearls: [
      "TGF-β + IL-6 initiates Th17 differentiation; IL-23 maintains/expands Th17",
      "IL-23 → Th17 → IL-17/IL-22 → neutrophils + barrier defense",
      "IL-12 drives Th1/IFN-γ; IL-23 drives Th17/IL-17",
      "Anti-p40 biologics hit both IL-12 and IL-23; anti-p19 is IL-23-selective",
    ],
    distinguishFrom: [
      "IL-12 — p35+p40 cytokine for Th1 and IFN-γ",
      "IL-17 — downstream Th17 effector cytokine",
      "IL-6 — starts Th17 differentiation with TGF-β and drives acute phase response",
    ],
    pediatrics:
      "Pediatric psoriasis and IBD can involve IL-23/Th17 inflammation; IL-12/23 or IL-23 biologics may be used by specialty indication and age.",
  },
  {
    id: "ifn-gamma",
    name: "Interferon-gamma (IFN-γ)",
    etymology: "interferon = interferes with viral replication + gamma = third classic class (type II interferon)",
    aliases: [
      "ifn-gamma",
      "ifn gamma",
      "ifn-γ",
      "ifn γ",
      "interferon-gamma",
      "interferon gamma",
      "interferon-γ",
      "type ii interferon",
      "immune interferon",
      "ifng",
      "ifnγ",
    ],
    type: "Cytokine",
    source: "Th1 CD4⁺ T cells, CD8⁺ cytotoxic T cells, and NK cells (primary producers); macrophages and dendritic cells under some stimuli",
    receptor: "IFN-γ receptor (IFNGR1/IFNGR2 heterodimer) → JAK1/JAK2 → STAT1 homodimer",
    function:
      "Type II interferon that classically activates macrophages (M1), upregulates MHC class I and II on APCs, promotes Th1 immunity, and supports IgG class switching to opsonizing subclasses (IgG1, IgG3) — central cytokine for cell-mediated defense against intracellular pathogens and granuloma formation.",
    mnemonic:
      "IFN-γ = Gamma Granuloma-activator: type II interferon from Th1/NK → activates macrophages (TB, CGD therapy).",
    clinicalRelevance: [
      "Defective IL-12/IFN-γ/STAT1 axis → Mendelian susceptibility to mycobacterial disease (disseminated BCG and environmental mycobacteria)",
      "IFN-γ release assays (IGRA: QuantiFERON, T-SPOT) measure T-cell IFN-γ after TB antigen stimulation — latent/active TB screening",
      "Therapeutic IFN-γ (e.g., actimmune) reduces infection burden in chronic granulomatous disease",
      "Granulomatous diseases — tuberculosis, sarcoidosis, CGD maintained by Th1/IFN-γ–activated macrophages",
      "Type IV hypersensitivity — PPD skin test mediated by sensitized Th1 cells releasing IFN-γ",
      "Autoimmune and inflammatory conditions — IFN-γ can amplify macrophage-driven tissue injury",
    ],
    boardsPearls: [
      "IFN-γ = type II interferon — only interferon that primarily activates macrophages (not antiviral type I)",
      "Th1 signature cytokine = IFN-γ; produced by Th1, CD8⁺, and NK cells",
      "IL-12 from macrophages → Th1/NK → IFN-γ → macrophage activation (positive feedback loop)",
      "IFN-γ ↑ MHC I and II, iNOS, and ROI in macrophages — kills intracellular bacteria (TB, Listeria)",
      "IL-12 or IFN-γ receptor deficiency → disseminated atypical mycobacteria in infants",
      "IGRA = interferon-gamma release assay — TB screening alternative to PPD",
      "IFN mnemonic — ABG: Alpha/Beta = Antiviral (type I); Gamma = Granuloma/macrophage activation (type II)",
      "IL-10 and IL-4 oppose IFN-γ/Th1 macrophage activation",
      "vs IFN-α/β — type I binds IFNAR; antiviral state, not primary macrophage activator",
    ],
    distinguishFrom: [
      "IFN-α/β (type I) — bind IFNAR; antiviral JAK-STAT program; plasmacytoid DC/fibroblast sources",
      "IL-12 — upstream cytokine that induces IFN-γ production; does not directly activate macrophages",
      "IL-4 — Th2 cytokine; promotes IgE and opposes IFN-γ macrophage activation",
      "TNF-α — proinflammatory cytokine; synergizes with IFN-γ but distinct receptor and functions",
      "GM-CSF — myeloid growth factor; does not define Th1 macrophage activation program",
    ],
    pediatrics:
      "Autosomal recessive IFN-γ receptor (IFNGR1/IFNGR2) or IL-12 receptor β1 deficiency presents in infancy with disseminated BCG after vaccination and environmental mycobacterial infections — classic MSMD boards vignette. STAT1 gain-of-function can also impair IFN-γ signaling.",
  },
  {
    id: "interferons",
    name: "Interferon",
    etymology: "interfere = block viral replication + -on = substance suffix",
    aliases: ["interferon", "ifn", "type i interferon", "ifn-alpha", "ifn-beta"],
    type: "Cytokine",
    source: "Virus-infected cells, plasmacytoid dendritic cells, T cells/NK cells depending on subtype",
    receptor: "IFNAR for type I IFNs; IFNGR for IFN-γ",
    function:
      "Cytokine family that induces antiviral state, increases antigen presentation, and coordinates innate/adaptive immunity.",
    clinicalRelevance: [
      "IFN-α historically used for hepatitis C and melanoma",
      "IFN-β used in multiple sclerosis",
      "IFN-γ is Th1/macrophage activating",
    ],
    boardsPearls: [
      "Type I IFNs (α/β) are antiviral and upregulate MHC I",
      "IFN-γ is type II interferon and activates macrophages",
      "Viral immune evasion often blocks interferon signaling",
    ],
  },
  {
    id: "g-csf",
    name: "Granulocyte Colony-Stimulating Factor",
    etymology:
      "Latin granulum = small grain + Greek kytos = cell + Latin colonia = settlement + Latin stimulare = to goad + Latin factor = causal agent — hematopoietic growth factor (CSF3) that stimulates neutrophil production and release",
    aliases: [
      "granulocyte colony-stimulating factor",
      "granulocyte colony stimulating factor",
      "g-csf",
      "g csf",
      "gcsf",
      "csf3",
      "colony stimulating factor 3",
      "colony-stimulating factor 3",
      "filgrastim",
      "pegfilgrastim",
    ],
    type: "Growth factor",
    source:
      "Endothelial cells, fibroblasts, macrophages, monocytes, and stromal cells; induced by IL-17, TNF, and IL-1 during inflammation",
    receptor: "G-CSF receptor (CSF3R) — JAK2-STAT3 and PI3K pathways",
    function:
      "Stimulates proliferation and differentiation of neutrophil progenitors in bone marrow, accelerates neutrophil release from marrow stores, and prolongs neutrophil survival — primary colony-stimulating factor for the neutrophil lineage.",
    mnemonic:
      "G-CSF = Granulocytes Come from Stimulated marrow: neutrophil-specific CSF.",
    clinicalRelevance: [
      "Filgrastim (recombinant G-CSF) and pegfilgrastim — prevent/treat chemotherapy-induced neutropenia",
      "Severe congenital neutropenia and cyclic neutropenia — chronic G-CSF therapy in selected cases",
      "Drug-induced agranulocytosis (e.g., clozapine, antithyroid drugs) — G-CSF may accelerate neutrophil recovery",
      "Stem cell mobilization before autologous hematopoietic transplant",
      "Autoantibodies to G-CSF reported in some autoimmune neutropenia syndromes",
    ],
    boardsPearls: [
      "G-CSF = neutrophil-specific colony-stimulating factor (CSF3)",
      "Filgrastim — recombinant G-CSF for neutropenia after chemotherapy",
      "GM-CSF stimulates granulocytes and macrophages; G-CSF is neutrophil-focused",
      "M-CSF drives macrophage/osteoclast lineage; IL-5 drives eosinophils",
      "IL-17 induces epithelial/stromal G-CSF → neutrophil recruitment at mucosa",
      "vs GM-CSF — G-CSF narrower (neutrophils); GM-CSF broader myeloid stimulation",
    ],
    distinguishFrom: [
      "GM-CSF — stimulates granulocyte and macrophage progenitors (CSF2; sargramostim)",
      "M-CSF — macrophage/osteoclast lineage (CSF1)",
      "IL-5 — eosinophil growth and activation, not neutrophils",
      "Granulocyte-macrophage colony-stimulating factor — broader myeloid scope than G-CSF",
      "Filgrastim vs filaggrin — homophone trap; filaggrin is epidermal barrier protein",
    ],
    pediatrics:
      "Febrile neutropenia in children on chemotherapy requires urgent cultures and empiric antibiotics. Severe congenital neutropenia and cyclic neutropenia may respond to chronic G-CSF; Kostmann syndrome is a classic severe congenital neutropenia.",
  },
  {
    id: "gm-csf",
    name: "GM-CSF",
    etymology: "GM = granulocyte-macrophage + CSF = colony-stimulating factor",
    aliases: ["gm-csf", "gm csf", "granulocyte macrophage colony stimulating factor", "granulocyte-macrophage colony-stimulating factor", "granulocyte macrophage colony stimulator factor", "granulocyte-macrophage colony stimulator factor", "gm colony stimulating factor", "csf2", "sargramostim"],
    type: "Growth factor",
    source: "T cells, macrophages, endothelial cells, fibroblasts",
    receptor: "GM-CSF receptor (JAK2-STAT5)",
    function:
      "Stimulates granulocyte and macrophage progenitor proliferation and activation.",
    clinicalRelevance: [
      "Sargramostim can aid marrow recovery after chemotherapy/transplant",
      "Autoantibodies to GM-CSF associated with pulmonary alveolar proteinosis",
    ],
    boardsPearls: [
      "GM-CSF grows granulocyte/macrophage colonies",
      "G-CSF is neutrophil-focused; GM-CSF broader myeloid stimulation",
      "Autoantibodies to GM-CSF → pulmonary alveolar proteinosis (surfactant accumulation)",
      "Sargramostim — recombinant GM-CSF for marrow recovery",
    ],
  },
  {
    id: "m-csf",
    name: "M-CSF",
    etymology: "M = macrophage + CSF = colony-stimulating factor",
    aliases: [
      "m-csf",
      "m csf",
      "mcsf",
      "macrophage colony stimulating factor",
      "macrophage colony-stimulating factor",
      "csf1",
      "colony stimulating factor 1",
      "colony-stimulating factor 1",
    ],
    type: "Growth factor",
    source: "Osteoblasts, fibroblasts, endothelial cells, macrophages",
    receptor: "CSF1R (c-Fms) — receptor tyrosine kinase",
    function:
      "Promotes monocyte/macrophage survival, proliferation, and differentiation; with RANKL drives osteoclast precursor fusion and osteoclastogenesis.",
    clinicalRelevance: [
      "Essential cofactor with RANKL for osteoclast formation and bone resorption",
      "Elevated in some inflammatory and neoplastic states with macrophage expansion",
    ],
    boardsPearls: [
      "M-CSF (CSF1) + RANKL → osteoclast differentiation from monocyte/macrophage lineage",
      "CSF1R on osteoclast precursors; distinct from RANK on same pathway",
      "vs GM-CSF — M-CSF macrophage-focused; GM-CSF stimulates granulocyte and macrophage progenitors",
      "vs G-CSF — G-CSF is neutrophil-specific; M-CSF drives macrophage/osteoclast lineage",
    ],
  },
  {
    id: "g-protein",
    name: "G Protein",
    etymology:
      "G = GTP-binding + protein — heterotrimeric guanine nucleotide–binding regulatory protein (Gα, Gβ, Gγ) that transduces activated GPCR signals to intracellular effectors",
    aliases: [
      "g protein",
      "g-protein",
      "heterotrimeric g protein",
      "guanine nucleotide binding protein",
      "guanine nucleotide-binding protein",
      "g protein alpha subunit",
      "gα subunit",
      "g alpha subunit",
      "gtp-binding protein",
    ],
    type: "Signaling pathway",
    source:
      "Inner leaflet of plasma membrane — heterotrimeric complex (Gα, Gβ, Gγ) pre-associated with inactive GPCRs; Gα binds GDP when inactive, GTP when active",
    receptor:
      "Coupled to seven-transmembrane GPCRs — ligand binding catalyzes GDP→GTP exchange on Gα subunit",
    function:
      "Signal transduction switch: inactive Gα-GDP–Gβγ at rest → activated GPCR promotes GTP loading on Gα → Gα-GTP and Gβγ dissociate → each activates effectors (adenylyl cyclase, phospholipase C, ion channels, Rho GEFs) → second-messenger cascades; Gα intrinsic GTPase hydrolyzes GTP to GDP to terminate signal.",
    clinicalRelevance: [
      "Cholera toxin — ADP-ribosylates Gαs → constitutive adenylyl cyclase → secretory diarrhea",
      "Pertussis toxin — ADP-ribosylates Gαi → impaired Gi inhibition → lymphocytosis",
      "McCune-Albright — activating GNAS (Gαs) mutations → autonomous cAMP signaling",
      "Most neurotransmitter and hormone GPCRs signal through Gs, Gi, Gq, or G12/13 G proteins",
    ],
    boardsPearls: [
      "G protein = Gαβγ heterotrimer; GTP on Gα = ON, GDP = OFF",
      "Gs → ↑ adenylyl cyclase → ↑ cAMP; Gi → ↓ cAMP; Gq → PLC → IP3/DAG/Ca²⁺",
      "Gβγ can independently modulate ion channels and other effectors after dissociation",
      "Cholera toxin locks Gαs ON; pertussis toxin locks Gαi OFF (cannot inhibit adenylyl cyclase)",
      "vs GPCR — receptor is 7-TM membrane protein; G protein is transducer",
      "vs small GTPases (Ras, Rho) — monomeric, not heterotrimeric Gαβγ",
    ],
    distinguishFrom: [
      "GPCR — seven-transmembrane receptor that activates G protein; not the G protein itself",
      "Gs / Gi / Gq proteins — specific Gα subunit classes with distinct effector coupling",
      "cAMP — second messenger downstream of Gs, not the G protein",
      "Receptor tyrosine kinase — uses autophosphorylation/MAPK, not heterotrimeric G proteins",
      "Small GTPase (Ras, Rho, Rab) — monomeric switch proteins in kinase and cytoskeletal pathways",
    ],
    pediatrics:
      "Same G protein toxin mechanisms in children — cholera causes severe dehydration in infants; pertussis lymphocytosis reflects Gi blockade. McCune-Albright may present with precocious puberty from mosaic Gαs activation.",
  },
  {
    id: "gpcr",
    name: "G Protein-Coupled Receptor (GPCR)",
    etymology:
      "G = GTP-binding protein + coupled = linked + receptor = receiver (Latin recipere = to receive)",
    aliases: [
      "gpcr",
      "g-protein-coupled receptor",
      "g protein coupled receptor",
      "g protein-coupled receptor",
      "seven transmembrane receptor",
      "7 transmembrane receptor",
      "7tm receptor",
      "serpentine receptor",
      "metabotropic receptor",
    ],
    type: "Signaling pathway",
    source:
      "Largest family of cell-surface receptors — seven-transmembrane (heptahelical) proteins that transduce extracellular ligand binding into intracellular signals via heterotrimeric G proteins (Gs, Gi, Gq, G12/13)",
    receptor:
      "Couples to heterotrimeric Gαβγ subunits — Gs (adenylyl cyclase/cAMP), Gi (↓ adenylyl cyclase), Gq (phospholipase C/IP3-DAG), G12/13 (Rho pathway)",
    function:
      "Ligand binds GPCR → conformational change → G protein GDP→GTP exchange on Gα → Gα-GTP and Gβγ dissociate → effector activation (adenylyl cyclase, phospholipase C, ion channels) → second-messenger cascades; signal terminated by GTPase activity, receptor phosphorylation, and β-arrestin-mediated desensitization/internalization.",
    clinicalRelevance: [
      "Most hormones and neurotransmitters use GPCRs — adrenergic, muscarinic, dopaminergic, histaminergic, opioid, chemokine receptors",
      "β-blockers, H1/H2 antihistamines, anticholinergics, and many psychotropics target GPCRs",
      "Cholera toxin and pertussis toxin modify G protein signaling downstream of GPCRs",
      "GPCR desensitization — β-arrestin recruitment after phosphorylation limits continued signaling",
      "Many pharmacologic agonists/antagonists are GPCR-targeted (e.g., albuterol, propranolol, atropine)",
    ],
    boardsPearls: [
      "GPCR = 7-transmembrane receptor → heterotrimeric G protein → second messenger",
      "Gs → adenylyl cyclase → ↑ cAMP; Gi → ↓ cAMP; Gq → PLC → IP3/DAG/Ca²⁺",
      "Metabotropic (GPCR) vs ionotropic (ligand-gated channel) — e.g., muscarinic vs nicotinic ACh",
      "Largest receptor superfamily — target of ~30–40% of drugs",
      "β-arrestin mediates GPCR desensitization and internalization",
      "Cholera toxin (Gs) and pertussis toxin (Gi) are classic toxin–GPCR pathway board links",
    ],
    distinguishFrom: [
      "Receptor tyrosine kinase (RTK) — single transmembrane kinase domain; uses autophosphorylation and MAPK/PI3K, not heterotrimeric G proteins",
      "Ionotropic receptor — ligand-gated ion channel (nicotinic ACh, GABA-A, NMDA)",
      "Nuclear hormone receptor — intracellular DNA-binding receptors (steroids, thyroid hormone)",
      "JAK-STAT cytokine receptors — associate with JAK kinases, not G proteins",
      "Gs protein — intracellular transducer, not the membrane receptor itself",
    ],
    pediatrics:
      "Same GPCR pharmacology in children — β-agonists for asthma, H1 blockers for urticaria, and adenosine for SVT use GPCR pathways; neonatal caffeine for apnea acts partly via adenosine antagonism.",
  },
  {
    id: "gs-coupled-hormones",
    name: "Gs-Coupled Hormone",
    etymology:
      "Gs = stimulatory G protein + coupled = linked + Latin hormon = excite/set in motion",
    aliases: [
      "gs-coupled hormone",
      "gs coupled hormone",
      "gs-coupled ligands",
      "gs coupled ligands",
      "gs linked hormone",
      "hormones that use gs",
      "gs pathway hormones",
      "camp raising hormones",
      "cAMP-raising hormones",
    ],
    type: "Signaling pathway",
    source:
      "Endocrine, paracrine, and neurotransmitter ligands whose receptors couple to Gs (Gαs) → activate adenylyl cyclase → ↑ cAMP → PKA",
    receptor:
      "Gs-coupled GPCRs on target cells — β-adrenergic, glucagon, PTH1, TSH, LH, FSH, CRH, V2 vasopressin, H2 histamine, D1 dopamine, calcitonin, GLP-1, secretin, and related receptors",
    function:
      "Hormone/neurotransmitter binds Gs-linked GPCR → Gαs-GTP stimulates adenylyl cyclase → cAMP accumulates → PKA phosphorylates enzymes, channels, and transcription factors → tissue-specific responses (glycogenolysis, lipolysis, hormone secretion, water reabsorption, bronchodilation, gastric acid secretion).",
    clinicalRelevance: [
      "Glucagon and epinephrine (β-receptors) raise hepatic cAMP → glycogenolysis and gluconeogenesis",
      "PTH raises renal cAMP → phosphate excretion and ↑ calcitriol synthesis",
      "TSH, LH, and FSH drive thyroid and gonadal hormone synthesis via cAMP",
      "ADH at V2 receptor inserts aquaporin-2 via cAMP in collecting duct",
      "H2 histamine on parietal cells → cAMP → H⁺/K⁺-ATPase activation (gastric acid)",
      "Phosphodiesterase inhibitors (caffeine, theophylline, milrinone) amplify cAMP signals downstream",
    ],
    boardsPearls: [
      "Gs-coupled → adenylyl cyclase → ↑ cAMP → PKA",
      "Classic list: glucagon, epinephrine (β), PTH, TSH, LH/FSH, CRH, ADH (V2), H2 histamine, D1, calcitonin, GLP-1, secretin",
      "vs Gi-coupled — α2-adrenergic, M2 muscarinic, opioid, somatostatin → ↓ cAMP",
      "vs Gq-coupled — α1, M1/M3, H1, V1, GnRH, angiotensin II → IP3/DAG/Ca²⁺, not cAMP",
      "Cholera toxin locks Gαs ON → all Gs-coupled pathways conceptually hyperactive in enterocytes",
      "PDE inhibitors ↑ cAMP without needing hormone — theophylline, caffeine, milrinone",
    ],
    distinguishFrom: [
      "Gi-coupled hormones/neurotransmitters — ↓ adenylyl cyclase (α2, M2, opioids)",
      "Gq-coupled hormones — phospholipase C pathway (α1, M3, H1, V1, angiotensin II)",
      "Receptor tyrosine kinase hormones — insulin, growth hormone, prolactin (JAK/MAPK not Gs)",
      "Gs protein — the intracellular GTPase transducer, not the hormone group itself",
      "cAMP — second messenger downstream, not the hormone classification",
    ],
    pediatrics:
      "Same Gs–cAMP hormones in pediatrics — neonatal hypoglycemia treated with glucagon; congenital hypothyroidism involves TSH axis; β-agonists for asthma raise cAMP in airway smooth muscle.",
  },
  {
    id: "gs-protein",
    name: "Gs Protein",
    etymology:
      "G = GTP-binding regulatory protein + s = stimulatory (activates adenylyl cyclase)",
    aliases: [
      "gs protein",
      "gs",
      "gαs",
      "g alpha s",
      "g-alpha-s",
      "gαs protein",
      "stimulatory g protein",
      "g protein s",
      "g-protein s",
      "g protein stimulatory",
      "g stimulatory protein",
      "heterotrimeric g protein gs",
      "adenylyl cyclase stimulatory g protein",
    ],
    type: "Signaling pathway",
    source:
      "Membrane-associated heterotrimeric G protein (αs, β, γ subunits) linked to stimulatory GPCRs on many endocrine, neural, and metabolic target cells",
    receptor:
      "Gs-coupled GPCRs — β₁/β₂/β₃ adrenergic, D₁ dopamine, H₂ histamine, V₂ vasopressin, glucagon, TSH, LH, FSH, PTH₁, CRH, calcitonin, and related receptors",
    function:
      "Inactive Gαs–GDP–Gβγ complex at rest; ligand-activated receptor catalyzes GDP→GTP exchange on Gαs → Gαs–GTP dissociates from Gβγ → active Gαs stimulates adenylyl cyclase → ↑ cAMP → PKA activation; intrinsic GTPase on Gαs terminates signal by hydrolyzing GTP to GDP.",
    clinicalRelevance: [
      "Cholera toxin ADP-ribosylates Gαs → impaired GTPase → constitutive adenylyl cyclase activity → ↑ cAMP in enterocytes → secretory diarrhea",
      "McCune-Albright syndrome — activating GNAS (Gαs) mutations → autonomous cAMP signaling in bone, skin, and endocrine tissues",
      "β-agonists (albuterol) and glucagon act through Gs → cAMP in lung and liver",
      "PTH, TSH, LH/FSH, ADH (V2), and H2-mediated gastric acid secretion use Gs pathways",
      "Pertussis toxin affects Gi (inhibitory), not Gs — contrast for boards",
    ],
    boardsPearls: [
      "Gs = stimulatory G protein → activates adenylyl cyclase → ↑ cAMP → PKA",
      "Gi = inhibitory G protein → ↓ adenylyl cyclase → ↓ cAMP (opposite coupling)",
      "Gq activates phospholipase C (IP3/DAG), not adenylyl cyclase",
      "Cholera toxin locks Gαs ON — classic ↑ cAMP secretory diarrhea vignette",
      "Classic Gs ligands: glucagon, β-adrenergic agonists, PTH, TSH, LH/FSH, ADH (V2), H2 histamine",
      "GTP-bound Gαs is active; GDP-bound is inactive",
    ],
    distinguishFrom: [
      "Gi protein — inhibits adenylyl cyclase; pertussis toxin target",
      "Gq protein — activates phospholipase C → IP3/DAG/Ca²⁺",
      "cAMP–PKA pathway — downstream second-messenger cascade activated by Gs",
      "Receptor tyrosine kinase — does not use heterotrimeric Gαs for adenylyl cyclase activation",
      "G12/13 — Rho pathway, not cAMP",
    ],
    pediatrics:
      "McCune-Albright can present in childhood with café-au-lait macules, precocious puberty, and polyostotic fibrous dysplasia from mosaic Gαs activation. Cholera physiology is the same across ages; dehydration risk is higher in infants.",
  },
  {
    id: "cyclic-amp",
    name: "Cyclic AMP (cAMP)",
    etymology:
      "cyclic = ring-shaped + AMP = adenosine monophosphate",
    aliases: [
      "cyclic amp",
      "camp",
      "c amp",
      "c-amp",
      "cyclic adenosine monophosphate",
      "3'5'-cyclic amp",
      "3',5'-cyclic amp",
      "3'5'-cyclic adenosine monophosphate",
      "3',5'-cyclic adenosine monophosphate",
      "adenosine 3'5'-cyclic monophosphate",
      "adenosine 3',5'-cyclic monophosphate",
      "adenylate cyclase product",
      "adenylyl cyclase product",
    ],
    type: "Second messenger",
    source:
      "Synthesized from ATP by adenylyl cyclase (membrane-bound enzyme) when stimulated by active Gαs; production ↓ when Gi inhibits adenylyl cyclase",
    receptor:
      "Primarily protein kinase A (PKA); also exchange protein activated by cAMP (EPAC) and cyclic nucleotide–gated ion channels (olfactory signaling)",
    function:
      "Intracellular second messenger that amplifies extracellular GPCR signals — cAMP activates PKA to phosphorylate enzymes, ion channels, and transcription factors (e.g., CREB), mediating glycogenolysis, lipolysis, hormone secretion, water reabsorption (V2/ADH), and gene transcription.",
    clinicalRelevance: [
      "Gs-coupled hormones raise cAMP — glucagon, β-adrenergic agonists, PTH, TSH, LH/FSH, CRH, ADH (V2)",
      "Cholera toxin locks Gαs ON → constitutive adenylyl cyclase → ↑ cAMP in enterocytes → Cl⁻ and water secretion",
      "Pertussis toxin inactivates Gi → loss of adenylyl cyclase inhibition → ↑ cAMP in respiratory epithelium",
      "Phosphodiesterase inhibitors (caffeine, theophylline, milrinone) ↑ cAMP by blocking degradation",
      "McCune-Albright syndrome — mosaic Gαs activation → autonomous cAMP signaling",
    ],
    boardsPearls: [
      "ATP → adenylyl cyclase → cAMP → PKA (classic second messenger)",
      "Gs ↑ cAMP; Gi ↓ cAMP — opposite effects on same adenylyl cyclase",
      "Cholera = ↑ cAMP → secretory diarrhea; pertussis = ↑ cAMP via Gi blockade",
      "vs cGMP — cAMP from adenylyl cyclase; cGMP from guanylyl cyclase (NO, ANP)",
      "PDE breaks down cAMP — milrinone (PDE-3) ↑ cAMP in heart (inotropy)",
      "Full cascade = cyclic AMP–PKA pathway entry; cAMP is the second messenger molecule",
    ],
    distinguishFrom: [
      "Protein Kinase A (PKA) — cAMP-activated serine/threonine kinase effector",
      "cyclic AMP–PKA pathway — full Gs → adenylyl cyclase → cAMP → PKA signaling cascade",
      "cGMP — guanylyl cyclase second messenger (NO, natriuretic peptides)",
      "ATP — substrate for cAMP synthesis, not the active second messenger",
      "AMP — non-cyclic breakdown product; not the signaling molecule",
      "Gs protein — upstream G protein that activates adenylyl cyclase; not cAMP itself",
    ],
    pediatrics:
      "Same Gs–adenylyl cyclase–cAMP logic in children; β-agonists for asthma and cholera dehydration risk are especially critical in infants.",
  },
  {
    id: "diacylglycerol",
    name: "Diacylglycerol (DAG)",
    etymology:
      "di- = two + acyl = fatty acid chain + glycerol = three-carbon alcohol backbone — glycerolipid second messenger with two esterified fatty acids, generated when phospholipase C cleaves PIP₂",
    aliases: [
      "dag",
      "DAG",
      "diacylglycerol",
      "diglyceride",
      "1,2-diacylglycerol",
      "1,2-dag",
      "dag substance",
      "dag second messenger",
      "diacylglycerol second messenger",
    ],
    type: "Second messenger",
    source:
      "Generated in the inner leaflet of the plasma membrane when phospholipase C (PLCβ via Gq, or PLCγ via RTKs) hydrolyzes phosphatidylinositol 4,5-bisphosphate (PIP₂) — released concurrently with IP₃ from the same cleavage reaction",
    receptor:
      "Protein kinase C (PKC) — classic and novel isoforms; DAG (with Ca²⁺ for conventional PKC) binds C1 domain and activates serine/threonine phosphorylation of downstream substrates",
    function:
      "Lipid second messenger that remains in the membrane after PIP₂ cleavage — recruits and activates PKC to phosphorylate targets controlling smooth muscle contraction, secretion, gene expression, and platelet activation; also serves as intermediate in triglyceride synthesis (not signaling role).",
    clinicalRelevance: [
      "α1-adrenergic, M3 muscarinic, H1, V1 vasopressin, AT1 angiotensin II — Gq → PLC → DAG + IP₃",
      "Phorbol esters (TPA) mimic DAG and chronically activate PKC — tumor promoter in experimental models",
      "α1-blockers reduce Gq-mediated DAG/PKC signaling in hypertension and BPH",
    ],
    boardsPearls: [
      "PLC cleaves PIP₂ → IP₃ (Ca²⁺ release) + DAG (PKC activation) — twin second messengers",
      "DAG activates PKC at the plasma membrane; IP₃ releases ER Ca²⁺",
      "Gq-coupled receptors: α1, M1/M3, H1, V1, GnRH, oxytocin, AT1",
      "Phorbol ester = DAG mimic → persistent PKC activation",
      "vs triglyceride intermediate — metabolic DAG in lipid synthesis is not primarily a signaling molecule",
      "Full cascade = diacylglycerol–PKC pathway entry; DAG is the lipid second messenger",
      "Inositol 1,4,5-trisphosphate (IP₃) — soluble co-product from same PIP₂ cleavage; see ip3 entry",
    ],
    distinguishFrom: [
      "Diacylglycerol–PKC pathway — full Gq → PLC → DAG → PKC signaling cascade",
      "IP₃ — soluble inositol second messenger from same PIP₂ cleavage; releases Ca²⁺",
      "PIP₂ — membrane phospholipid substrate for PLC, not the active second messenger",
      "cAMP — adenylyl cyclase second messenger from Gs/Gi pathways, not Gq PLC",
      "Triacylglycerol — three fatty acids on glycerol; storage lipid, not PKC activator",
      "Phosphatidic acid — precursor to DAG in lipid synthesis pathway",
    ],
    pediatrics:
      "Same Gq–PLC–DAG–PKC physiology in children; M3-mediated bronchoconstriction in asthma uses this signaling axis.",
  },
  {
    id: "ip3",
    name: "Inositol 1,4,5-Trisphosphate (IP₃)",
    etymology:
      "inositol = cyclic six-carbon sugar alcohol + triphosphate = three phosphate groups — soluble second messenger released when phospholipase C cleaves PIP₂",
    aliases: [
      "ip3",
      "ip₃",
      "ip 3",
      "inositol trisphosphate",
      "inositol triphosphate",
      "inositol 1,4,5-trisphosphate",
      "inositol 1 4 5 trisphosphate",
      "1,4,5-inositol trisphosphate",
      "ip3 second messenger",
    ],
    type: "Second messenger",
    source:
      "Generated in cytosol when phospholipase C (PLCβ via Gq, or PLCγ via RTKs) hydrolyzes membrane phosphatidylinositol 4,5-bisphosphate (PIP₂) — released concurrently with DAG from the same cleavage reaction",
    receptor:
      "IP₃ receptor (IP₃R) on endoplasmic reticulum (and sarcoplasmic reticulum in some cells) — ligand-gated Ca²⁺ release channel; Ca²⁺ binds calmodulin → activates MLCK, CaM kinases, and other effectors",
    function:
      "Water-soluble second messenger that diffuses through cytosol to ER → opens IP₃ receptors → releases Ca²⁺ from intracellular stores into cytosol — mediating smooth muscle contraction, exocrine secretion, platelet activation, and many Gq-coupled hormone responses without direct membrane Ca²⁺ influx.",
    clinicalRelevance: [
      "Gq-coupled receptors (α1, M1/M3, H1, V1, AT1, GnRH, oxytocin) → PLC → IP₃ → Ca²⁺ release",
      "Smooth muscle contraction — vascular, bronchial, GI via Ca²⁺–calmodulin–MLCK",
      "α1-blockers and antimuscarinics reduce Gq–IP₃–Ca²⁺ signaling",
      "Ryanodine receptor on SR releases Ca²⁺ in muscle — related but distinct from IP₃R on ER",
    ],
    boardsPearls: [
      "PLC cleaves PIP₂ → IP₃ + DAG — twin second messengers",
      "IP₃ → ER Ca²⁺ release via IP₃ receptor; DAG activates PKC at membrane",
      "Gq GPCRs: α1, M3, H1, V1, GnRH, oxytocin, AT1",
      "Ca²⁺–calmodulin → MLCK → smooth muscle contraction",
      "vs DAG — lipid membrane messenger activating PKC; IP₃ is soluble Ca²⁺ mobilizer",
      "vs voltage-gated Ca²⁺ channel — membrane depolarization entry, not IP₃-mediated store release",
      "Full pathway — see IP₃–Ca²⁺–calmodulin pathway and phosphatidylinositol/IP₃ pathway entries",
    ],
    distinguishFrom: [
      "DAG — lipid second messenger from same PIP₂ cleavage; activates PKC",
      "PIP₂ — membrane phospholipid substrate for PLC, not active messenger",
      "cAMP — adenylyl cyclase second messenger from Gs/Gi, not Gq PLC",
      "Calcium — ionic effector released by IP₃; not the messenger molecule itself",
      "IP₃–Ca²⁺–calmodulin pathway — full signaling cascade; IP₃ is the soluble second messenger",
      "Ryanodine receptor — SR Ca²⁺ release in skeletal/cardiac muscle; IP₃R is on ER",
      "Inositol trisphosphate receptor — channel activated by IP₃; not synonymous with IP₃ ligand",
    ],
    pediatrics:
      "Same Gq–IP₃–Ca²⁺ physiology in children; ipratropium blocks M3 → ↓ PLC → ↓ IP₃ in asthma. Malignant hyperthermia involves ryanodine receptor Ca²⁺ release, not IP₃ pathway defect.",
  },
  {
    id: "pkc",
    name: "Protein Kinase C (PKC)",
    etymology:
      "protein = polypeptide substrate + Greek kinein = to move + -ase = enzyme + C = third named Ca²⁺-sensitive isoform family — serine/threonine kinase activated by diacylglycerol and Ca²⁺",
    aliases: [
      "pkc",
      "protein kinase c",
      "protein kinase c (pkc)",
      "protein kinase-c",
      "dag-activated protein kinase",
    ],
    type: "Signaling pathway",
    source:
      "Inactive cytosolic/membrane-associated kinase recruited to inner leaflet of plasma membrane when DAG is generated by PLC cleavage of PIP₂; conventional PKC isoforms (α, β, γ) also require Ca²⁺ binding to C2 domain; novel isoforms (δ, ε, η, θ) need DAG only; atypical (ζ, ι/λ) are DAG-independent",
    receptor:
      "Activated by DAG binding to C1 domain (and Ca²⁺ for conventional isoforms) — not a membrane receptor itself; downstream effector of Gq/PLC signaling",
    function:
      "Serine/threonine kinase that phosphorylates substrates controlling smooth muscle contraction, hormone secretion, gene expression, platelet activation, and cell proliferation — parallel arm to IP₃/Ca²⁺ signaling from the same Gq-coupled receptor activation.",
    clinicalRelevance: [
      "Gq-coupled hormones (α1, M3, V1, AT1) → DAG → PKC → vascular and bronchial smooth muscle contraction",
      "Phorbol esters (TPA) mimic DAG → chronic PKC activation — experimental tumor promoter",
      "α1-blockers reduce Gq–DAG–PKC signaling in hypertension and BPH",
      "PKC inhibitors studied in cancer and diabetic complications (limited clinical use on boards)",
    ],
    boardsPearls: [
      "Gq → PLC → PIP₂ → DAG + IP₃; DAG activates PKC, IP₃ releases Ca²⁺",
      "Conventional PKC needs DAG + Ca²⁺; novel PKC needs DAG only",
      "Phorbol ester = DAG mimic → persistent PKC activation",
      "vs PKA — PKA activated by cAMP (Gs pathway), not DAG",
      "vs PKG — cGMP-dependent kinase (NO, ANP)",
      "PKC phosphorylates serine/threonine — not tyrosine (RTKs)",
      "Full cascade — see diacylglycerol–PKC pathway entry",
      "Mnemonic: PKC = Phosphorylates after Ca²⁺ and DAG (conventional isoforms)",
    ],
    distinguishFrom: [
      "Calmodulin — Ca²⁺-binding sensor that activates MLCK and CaM kinases; not the kinase itself",
      "MLCK — Ca²⁺/calmodulin-activated kinase phosphorylating myosin light chain in smooth muscle",
      "CaM kinase — Ca²⁺/calmodulin-dependent kinase family (e.g., CaMKII in LTP)",
      "Protein Kinase A (PKA) — cAMP-activated; Gs/adenylyl cyclase pathway",
      "Protein Kinase G (PKG) — cGMP-activated; NO and natriuretic peptides",
      "DAG — lipid second messenger that activates PKC, not the kinase itself",
      "Diacylglycerol–PKC pathway — full Gq → PLC → DAG → PKC cascade",
      "Tyrosine kinase — phosphorylates tyrosine on RTK/JAK substrates",
      "Calmodulin-dependent kinase — activated by Ca²⁺–calmodulin from IP₃ arm, not DAG/PKC",
      "Phorbol ester — exogenous DAG mimic; not endogenous PKC",
    ],
    pediatrics:
      "Same Gq–DAG–PKC signaling in children; α1 and M3 pathways mediate vascular and bronchial tone relevant to pediatric asthma and shock physiology.",
  },
  {
    id: "pka",
    name: "Protein Kinase A (PKA)",
    etymology:
      "protein = polypeptide substrate + Greek kinein = to move + -ase = enzyme + A = first named cAMP-dependent isoform",
    aliases: [
      "pka",
      "protein kinase a",
      "protein kinase a (pka)",
      "camp-dependent protein kinase",
      "camp dependent protein kinase",
      "cyclic amp-dependent protein kinase",
      "cyclic amp dependent protein kinase",
      "cAMP-PKA",
      "camp-pka",
      "camp pka",
      "protein kinase a enzyme",
    ],
    type: "Signaling pathway",
    source:
      "Inactive tetramer in cytoplasm — two regulatory (R) subunits bind four cAMP molecules; catalytic (C) subunits released when cAMP accumulates after Gs-stimulated adenylyl cyclase activity",
    receptor:
      "Activated by cAMP (second messenger); not a membrane receptor itself — downstream effector of Gs-coupled GPCR signaling",
    function:
      "Serine/threonine kinase that phosphorylates enzymes, ion channels, and transcription factors after cAMP binding — mediates glycogenolysis (phosphorylates glycogen phosphorylase kinase), lipolysis (HSL, perilipin), hormone secretion, aquaporin-2 trafficking (V2/ADH), bronchial smooth muscle relaxation (β₂), and CREB-mediated gene transcription.",
    clinicalRelevance: [
      "Glucagon and epinephrine (β-receptors) → ↑ cAMP → PKA → hepatic glycogenolysis and gluconeogenesis",
      "β-agonists (albuterol) → ↑ cAMP → PKA → bronchodilation",
      "PTH → renal cAMP → PKA → phosphate excretion and calcitriol synthesis",
      "ADH at V2 receptor → cAMP → PKA → aquaporin-2 insertion in collecting duct",
      "Cholera toxin and pertussis toxin ↑ cAMP → excessive PKA activity in enterocytes/respiratory epithelium",
      "Phosphodiesterase inhibitors (milrinone, theophylline, caffeine) ↑ cAMP → amplify PKA signaling",
    ],
    boardsPearls: [
      "Gs → adenylyl cyclase → cAMP → PKA — classic GPCR second-messenger cascade",
      "PKA phosphorylates serine/threonine residues (not tyrosine — that's RTKs/JAKs)",
      "vs PKC — PKC activated by DAG + Ca²⁺ from Gq/PLC pathway, not cAMP",
      "Protein Kinase C (PKC) — see pkc entry; DAG-activated serine/threonine kinase",
      "PKA activates glycogen phosphorylase kinase → glycogenolysis in liver",
      "PKA phosphorylates CREB → gene transcription (long-term signaling)",
      "cAMP binds PKA regulatory subunits → releases active catalytic subunits",
      "Cholera = ↑ cAMP → ↑ PKA → Cl⁻ secretion; pertussis = Gi blockade → ↑ cAMP → ↑ PKA",
    ],
    distinguishFrom: [
      "cyclic AMP (cAMP) — second messenger that activates PKA; not the kinase itself",
      "cyclic AMP–PKA pathway — full Gs → adenylyl cyclase → cAMP → PKA cascade entry",
      "Protein Kinase C (PKC) — activated by DAG and Ca²⁺ from Gq/PLC, not cAMP",
      "Tyrosine kinase — phosphorylates tyrosine on RTK/JAK substrates, not serine/threonine via cAMP",
      "Protein kinase G (PKG) — activated by cGMP from guanylyl cyclase (NO, ANP/BNP)",
      "Adenylyl cyclase — synthesizes cAMP upstream of PKA",
    ],
    pediatrics:
      "Same cAMP–PKA logic in children — glucagon for neonatal hypoglycemia, β-agonists for asthma, and cholera secretory diarrhea all act through ↑ cAMP → PKA.",
  },
  {
    id: "camp-pka-pathway",
    name: "Cyclic AMP–Protein Kinase A Pathway",
    etymology: "cyclic = ring + AMP = adenosine monophosphate + protein + kinase = phosphorylating enzyme + A = first named isoform",
    aliases: [
      "cyclic amp-protein kinase a pathway",
      "cyclic amp protein kinase a pathway",
      "camp-pka pathway",
      "camp pka pathway",
      "camp/protein kinase a pathway",
      "adenylyl cyclase-camp-pka pathway",
    ],
    type: "Signaling pathway",
    source:
      "Activated by Gs-coupled GPCRs (and some ligand-gated receptors) that stimulate adenylyl cyclase after GTP-bound Gαs dissociates from Gβγ",
    receptor:
      "Gs GPCRs (β-adrenergic, glucagon, CRH, TSH, LH, FSH, PTH, ADH V2); Gi GPCRs (α2-adrenergic, M2 muscarinic) inhibit the same adenylyl cyclase",
    function:
      "Ligand → Gs → adenylyl cyclase → ATP converted to cAMP → cAMP activates protein kinase A (PKA) → PKA phosphorylates enzymes, ion channels, and transcription factors (e.g., CREB) → cellular response such as glycogen breakdown, lipolysis, or gene transcription.",
    clinicalRelevance: [
      "β-agonists (albuterol) and glucagon raise cAMP in target tissues",
      "PTH increases renal cAMP (Gs at PTH1R)",
      "V2 vasopressin receptor uses cAMP to insert aquaporin-2 in collecting duct",
      "Cholera toxin ADP-ribosylates Gαs → constitutive adenylyl cyclase activation → secretory diarrhea",
      "Pertussis toxin inactivates Gi → loss of adenylyl cyclase inhibition",
      "Phosphodiesterase inhibitors (theophylline, caffeine) ↑ cAMP by blocking degradation",
    ],
    boardsPearls: [
      "Gs → ↑ cAMP → PKA; Gi → ↓ cAMP",
      "Classic Gs ligands: glucagon, epinephrine via β-receptors, PTH, TSH, ADH (V2)",
      "Cholera = endless Gs signaling → ↑ cAMP in enterocytes → Cl⁻ secretion and water loss",
      "PKA phosphorylates glycogen phosphorylase kinase in liver (glycogenolysis)",
    ],
    distinguishFrom: [
      "Protein Kinase A (PKA) — cAMP-activated kinase; this entry is the full upstream-to-downstream pathway",
      "cGMP/PKG pathway — NO and natriuretic peptides, not adenylyl cyclase",
      "IP3/DAG pathway — Gq GPCRs use phospholipase C, not adenylyl cyclase",
      "JAK-STAT — cytokine receptors without cAMP second messenger",
    ],
    pediatrics:
      "Same Gs–cAMP–PKA logic in children; β-agonists for asthma and prostaglandin/adenosine physiology in neonates follow cAMP-related signaling.",
  },
  {
    id: "dag-pkc-pathway",
    name: "Diacylglycerol–Protein Kinase C Pathway",
    etymology: "diacyl = two acyl chains + glycerol + protein + kinase C = calcium-independent classic PKC isoform family",
    aliases: [
      "diacylglycerol-protein kinase c pathway",
      "diacylglycerol protein kinase c pathway",
      "dag-pkc pathway",
      "dag pkc pathway",
      "dag/protein kinase c pathway",
      "pip2-plc-dag-pkc pathway",
    ],
    type: "Signaling pathway",
    source:
      "Generated alongside IP3 when Gq (or some G11) GPCRs activate phospholipase Cβ, which cleaves membrane PIP2",
    receptor:
      "Gq-coupled GPCRs — α1-adrenergic, M1/M3 muscarinic, H1 histamine, V1 vasopressin, GnRH, oxytocin, angiotensin II (AT1), endothelin",
    function:
      "PLC cleaves PIP2 → diacylglycerol remains in membrane → DAG (with Ca²⁺ for some PKC isoforms) activates protein kinase C → PKC phosphorylates substrates controlling smooth muscle contraction, secretion, gene expression, and platelet activation.",
    clinicalRelevance: [
      "α1-blockers (prazosin) reduce Gq signaling in hypertension/BPH",
      "Phorbol esters (TPA) mimic DAG and chronically activate PKC — tumor promoter in models",
      "V1 vasopressin causes vasoconstriction via Gq → DAG/PKC",
    ],
    boardsPearls: [
      "Gq → PLC → PIP2 cleavage → DAG + IP3",
      "DAG activates PKC at the plasma membrane",
      "M3 muscarinic and α1 adrenergic receptors use Gq (DAG/PKC and IP3/Ca²⁺)",
      "Phorbol ester tumor promotion works through persistent PKC activation",
    ],
    distinguishFrom: [
      "cAMP/PKA pathway — Gs/Gi and adenylyl cyclase, not DAG",
      "IP3–Ca²⁺–calmodulin pathway — parallel branch from same PLC reaction, different effector",
      "RTK–MAPK — receptor tyrosine kinases, not Gq GPCR PLC cleavage",
    ],
  },
  {
    id: "ip3-calcium-calmodulin-pathway",
    name: "Inositol Triphosphate–Calcium–Calmodulin Pathway",
    etymology: "inositol = cyclic sugar alcohol + triphosphate = three phosphates + calcium + calmodulin = calcium-modulated protein",
    aliases: [
      "inositol triphosphate-calcium-calmodulin pathway",
      "inositol triphosphate calcium calmodulin pathway",
      "ip3-calcium-calmodulin pathway",
      "ip3 calcium calmodulin pathway",
      "ip3/ca2+/calmodulin pathway",
      "plc-ip3-calcium pathway",
      "ip3-calcium signaling",
    ],
    type: "Signaling pathway",
    source:
      "IP3 released when phospholipase C cleaves PIP2 downstream of Gq GPCRs (and some RTK pathways)",
    receptor:
      "IP3 receptors on endoplasmic reticulum release Ca²⁺; Ca²⁺ binds calmodulin and activates calmodulin-dependent kinases and myosin light-chain kinase (MLCK)",
    function:
      "PLC → IP3 diffuses to ER → IP3 receptor opens → Ca²⁺ efflux into cytosol → Ca²⁺–calmodulin complex activates MLCK (smooth muscle contraction), CaM kinases, and other enzymes; cytosolic Ca²⁺ is rapidly cleared by pumps and buffers.",
    clinicalRelevance: [
      "Smooth muscle contraction (vascular, bronchial, GI) via Gq → IP3 → Ca²⁺ → MLCK",
      "Exocrine secretion (salivary, pancreatic) uses IP3-mediated Ca²⁺ spikes",
      "Digitalis increases intracellular Ca²⁺ by a separate mechanism (Na⁺/K⁺-ATPase), not IP3",
      "Ryanodine receptors release Ca²⁺ from sarcoplasmic reticulum in muscle (related but distinct from IP3 receptor on ER)",
    ],
    boardsPearls: [
      "Gq → PLC → IP3 + DAG from PIP2",
      "IP3 raises cytosolic Ca²⁺ from ER stores; DAG activates PKC",
      "Ca²⁺–calmodulin activates MLCK → smooth muscle contraction",
      "Same Gq receptor often activates both PKC (DAG) and Ca²⁺ (IP3) arms",
    ],
    distinguishFrom: [
      "Calmodulin — Ca²⁺ sensor activating MLCK, CaM kinases, calcineurin, and NOS",
      "MLCK — smooth muscle contraction kinase downstream of Ca²⁺–calmodulin",
      "CaM kinase — Ca²⁺/calmodulin-dependent kinases (LTP, cardiac signaling)",
      "cAMP/PKA pathway — no IP3 or ER Ca²⁺ release",
      "DAG/PKC pathway — lipid second messenger from same PLC step, different downstream kinase",
      "Voltage-gated Ca²⁺ channels — membrane depolarization entry, not IP3 receptor",
    ],
    pediatrics:
      "Bronchoconstriction and vascular tone in children use the same Gq–IP3–Ca²⁺ signaling; malignant hyperthermia involves abnormal sarcoplasmic reticulum Ca²⁺ release (ryanodine receptor), not IP3 pathway defect.",
  },
  {
    id: "erythropoietin",
    name: "Erythropoietin",
    etymology: "Greek erythros = red + poiein = to make + -in = protein suffix",
    aliases: [
      "erythropoietin",
      "erythropoetin",
      "epo",
      "epogen",
      "hematopoietin",
    ],
    type: "Peptide hormone",
    source:
      "Primarily renal peritubular interstitial cells in adults (liver in fetus); hypoxia-inducible factor (HIF) upregulates EPO transcription when O₂ delivery falls",
    receptor:
      "EPO receptor (cytokine receptor with associated JAK2) on erythroid progenitor cells in bone marrow",
    function:
      "Stimulates survival, proliferation, and differentiation of late erythroid progenitors → increased red blood cell mass and oxygen-carrying capacity.",
    clinicalRelevance: [
      "Anemia of chronic kidney disease from relative EPO deficiency",
      "Recombinant epoetin alfa/darbepoetin treats renal and chemotherapy-related anemia",
      "EPO misuse as performance-enhancing drug (↑ hematocrit)",
      "Polycythemia vera often has low EPO with JAK2 V617F mutation",
      "EPO-secreting tumors (e.g., renal cell carcinoma) can cause secondary polycythemia",
    ],
    boardsPearls: [
      "EPO is produced by kidney in response to hypoxia via HIF",
      "EPO → JAK2 → STAT5 → erythropoiesis",
      "CKD anemia: ↓ EPO + uremia; treat with EPO and iron repletion",
      "PV: ↑ RBC mass with low EPO and JAK2 mutation is classic pattern",
    ],
    distinguishFrom: [
      "Thrombopoietin — megakaryocyte/platelet growth factor, not RBC production",
      "Colony-stimulating factors (G-CSF, GM-CSF) — myeloid lineage, not erythropoiesis",
      "Iron — required for hemoglobin synthesis but not the erythropoietic hormone signal",
    ],
    pediatrics:
      "Premature infants may receive EPO for anemia of prematurity; neonatal polycythemia workup distinguishes dehydration, twin-twin transfusion, and congenital erythrocytosis from EPO-secreting tumors.",
  },
  {
    id: "incretin",
    name: "Incretin",
    etymology: "Latin incretio = secretion inward → gut hormones that stimulate internal (endocrine) insulin release",
    aliases: [
      "incretin",
      "incretin hormone",
      "incretin effect",
      "gut incretin",
      "gip",
      "gastric inhibitory polypeptide",
      "glucose-dependent insulinotropic polypeptide",
    ],
    type: "Peptide hormone",
    source:
      "GLP-1 from intestinal L cells (distal ileum/colon); GIP from K cells (duodenum/jejunum) — both released after nutrient ingestion",
    receptor:
      "GLP-1 receptor and GIP receptor (GPCRs) on pancreatic β cells and other tissues; GLP-1 also slows gastric emptying via vagal/CNS pathways",
    function:
      "Amplify glucose-stimulated insulin secretion from pancreatic β cells after oral nutrient intake — the incretin effect explains why oral glucose provokes greater insulin release than intravenous glucose at matched glycemia.",
    clinicalRelevance: [
      "Type 2 diabetes — reduced incretin effect contributes to impaired postprandial insulin secretion",
      "GLP-1 receptor agonists (exenatide, liraglutide) mimic incretin → ↑ insulin, ↓ glucagon, ↓ appetite, slow gastric emptying",
      "DPP-4 inhibitors (sitagliptin, saxagliptin) prolong endogenous GLP-1/GIP by blocking dipeptidyl peptidase-4 degradation",
      "Incretin-based therapies generally low hypoglycemia risk when used without insulin or sulfonylureas (glucose-dependent action)",
    ],
    boardsPearls: [
      "Incretin effect = oral glucose → more insulin than IV glucose at same blood glucose",
      "Main incretins: GLP-1 (L cells) and GIP (K cells)",
      "GLP-1 → ↑ insulin, ↓ glucagon, slow gastric emptying, ↓ appetite",
      "DPP-4 degrades GLP-1 — DPP-4 inhibitors boost endogenous incretin levels",
      "vs insulin — incretins are gut hormones that signal β cells; insulin is the β-cell product",
    ],
    distinguishFrom: [
      "Insulin — β-cell hormone product; incretins stimulate its release",
      "Glucagon — raises glucose; GLP-1 suppresses glucagon secretion",
      "Amylin — co-secreted with insulin from β cells; slows gastric emptying but is not an incretin",
      "Sulfonylurea — closes KATP channels directly; not glucose/incretin dependent",
    ],
    pediatrics:
      "Incretin physiology applies in adolescents with type 2 diabetes; GLP-1 agonists are used in selected pediatric T2DM when indicated, but type 1 diabetes still requires insulin replacement.",
  },
  {
    id: "glp-1",
    name: "GLP-1",
    etymology: "glucagon-like = structurally related to glucagon + peptide-1 = first proglucagon-derived isoform",
    aliases: [
      "glp-1",
      "glp1",
      "glp 1",
      "glucagon-like peptide-1",
      "glucagon like peptide 1",
      "glucagon-like peptide 1",
    ],
    type: "Peptide hormone",
    source:
      "Intestinal L cells (distal ileum and colon) — released postprandially after nutrient exposure; also from brainstem neurons",
    receptor:
      "GLP-1 receptor (GPCR) on pancreatic β cells, gastric smooth muscle, and hypothalamus; couples to cAMP/PKA signaling",
    function:
      "Glucose-dependent insulin secretion from β cells, suppression of glucagon, delayed gastric emptying, and central satiety signaling — key incretin hormone accounting for much of the oral vs IV glucose insulin difference.",
    clinicalRelevance: [
      "Reduced incretin effect in type 2 diabetes",
      "GLP-1 receptor agonists (exenatide, liraglutide, semaglutide) — injectable mimetics with weight loss and CV/renal benefits",
      "Degraded by dipeptidyl peptidase-4 (DPP-4) — DPP-4 inhibitors prolong endogenous GLP-1",
      "Native GLP-1 has very short half-life (~2 min) due to DPP-4 cleavage",
    ],
    boardsPearls: [
      "GLP-1 from intestinal L cells after meals",
      "GLP-1 → ↑ insulin (glucose-dependent), ↓ glucagon, slow gastric emptying, ↓ appetite",
      "DPP-4 degrades GLP-1 — sitagliptin and other gliptins block this",
      "GLP-1 agonists cause weight loss; DPP-4 inhibitors are weight-neutral",
      "vs GIP — second incretin from K cells; both amplify insulin secretion",
    ],
    distinguishFrom: [
      "GIP — duodenal/jejunal K-cell incretin, not L-cell GLP-1",
      "Glucagon — raises glucose; GLP-1 suppresses glucagon",
      "GLP-2 — separate proglucagon product promoting intestinal growth, not insulinotropic",
      "DPP-4 — enzyme that degrades GLP-1, not the hormone",
    ],
    pediatrics:
      "GLP-1 physiology is relevant in adolescent type 2 diabetes; type 1 diabetes still requires insulin regardless of incretin status.",
  },
  {
    id: "angiotensin-i",
    name: "Angiotensin I",
    etymology: "Latin angio = vessel + tension = stretch + -in = protein suffix + I = first cleavage product",
    aliases: [
      "angiotensin i",
      "angiotensin 1",
      "ang i",
      "at i",
    ],
    type: "Peptide hormone",
    source:
      "Generated when renin (from juxtaglomerular cells) cleaves angiotensinogen (hepatocyte-derived) in plasma",
    receptor:
      "Minimal direct physiologic activity at low concentrations; converted to angiotensin II by angiotensin-converting enzyme (ACE, primarily pulmonary endothelium)",
    function:
      "Inactive decapeptide intermediate in the RAAS cascade; serves as substrate for ACE (and chymase in some tissues) to produce active angiotensin II.",
    clinicalRelevance: [
      "↑ in renin-secreting states (renal artery stenosis, diuretic use, heart failure)",
      "ACE inhibitors block conversion of Ang I → Ang II",
      "Direct renin inhibitors (aliskiren) reduce Ang I formation upstream",
    ],
    boardsPearls: [
      "Renin → cleaves angiotensinogen → angiotensin I (inactive decapeptide)",
      "ACE converts Ang I → Ang II (active octapeptide)",
      "↑ renin activity → ↑ Ang I and (unless ACE blocked) ↑ Ang II",
      "Ang I has little direct pressor effect — must be converted to Ang II",
    ],
    distinguishFrom: [
      "Angiotensin II — active octapeptide; vasoconstrictor, aldosterone stimulator",
      "Angiotensinogen — liver precursor protein (renin substrate)",
      "Renin — protease that creates Ang I from angiotensinogen",
      "ACE — enzyme that converts Ang I to Ang II",
    ],
    pediatrics:
      "Fetal RAAS is active; ACE inhibitor exposure in utero disrupts angiotensin II–dependent renal development — teratogenic in pregnancy.",
  },
  {
    id: "angiotensin-ii",
    name: "Angiotensin II",
    etymology: "Latin angio = vessel + tension = stretch + -in = protein suffix + II = second active peptide",
    aliases: [
      "angiotensin ii",
      "angiotensin 2",
      "ang ii",
      "ang 2",
      "at ii",
      "angiotensin-ii",
      "angiotensin-2",
      "angiotensin two",
    ],
    type: "Peptide hormone",
    source:
      "Angiotensin I converted by ACE (angiotensin-converting enzyme, kininase II) on pulmonary and systemic endothelium; also generated locally by chymase in some tissues",
    receptor:
      "AT1 receptor (Gq-coupled GPCR) — vasoconstriction, aldosterone release, sympathetic activation, thirst; AT2 receptor — counter-regulatory effects in development and tissue repair",
    function:
      "Potent vasoconstrictor and central effector of RAAS: ↑ systemic vascular resistance, preferentially constricts efferent arteriole to preserve GFR in hypovolemia, stimulates adrenal aldosterone release, ↑ proximal tubule Na⁺ reabsorption, and stimulates ADH and thirst.",
    clinicalRelevance: [
      "Central to blood pressure regulation and volume homeostasis",
      "ACE inhibitors and ARBs block Ang II effects — cornerstone of HTN, HF, and diabetic nephropathy therapy",
      "↑ Ang II in renal artery stenosis, heart failure, cirrhosis (effective hypovolemia)",
      "ACE also degrades bradykinin — ACE inhibitor cough/angioedema from ↑ bradykinin",
      "Aldosterone escape may occur with chronic ACE inhibition",
    ],
    boardsPearls: [
      "Ang II via AT1 (Gq): vasoconstriction, ↑ aldosterone, ↑ Na⁺ reabsorption, ↑ ADH",
      "Preferential efferent arteriole constriction → ↑ GFR preservation in early hypovolemia",
      "ACE = kininase II — converts Ang I → Ang II and breaks down bradykinin",
      "ARBs block AT1 without affecting bradykinin — less cough than ACE inhibitors",
      "Captopril/enalapril/lisinopril = ACE inhibitors; losartan = ARB",
      "Stimulates zona glomerulosa aldosterone release — links RAAS to mineralocorticoid axis",
      "Licorice (glycyrrhizin) mimics mineralocorticoid excess downstream of Ang II–aldosterone pathway by blocking 11β-HSD2",
    ],
    distinguishFrom: [
      "Angiotensin I — inactive precursor; requires ACE conversion",
      "Aldosterone — downstream adrenal hormone stimulated by Ang II; acts on collecting duct",
      "Renin — upstream protease; ACE inhibitors ↑ renin by blocking Ang II feedback",
      "Norepinephrine — direct sympathetic vasoconstrictor, not RAAS peptide",
    ],
    pediatrics:
      "Neonates rely on RAAS for renal perfusion and salt handling; ACE inhibitors/ARBs contraindicated in pregnancy and generally avoided in infants except specialist use.",
  },
  {
    id: "angiotensin-ii-receptor-type-1",
    name: "Angiotensin II Receptor Type 1 (AT1)",
    etymology:
      "Latin angio = vessel + tension = stretch + receptor = binder + type 1 = first characterized subtype — G protein–coupled receptor mediating most classic angiotensin II physiologic effects",
    aliases: [
      "angiotensin ii receptor type 1",
      "angiotensin ii receptor type 1 at1",
      "angiotensin 2 receptor type 1",
      "angiotensin ii type 1 receptor",
      "angiotensin 2 type 1 receptor",
      "at1 receptor",
      "at1",
      "at1r",
      "agtr1",
      "agtr1 receptor",
      "ang ii receptor type 1",
      "angiotensin ii receptor 1",
    ],
    type: "Signaling pathway",
    source:
      "Expressed on vascular smooth muscle, adrenal zona glomerulosa, proximal tubule, brain circumventricular organs, heart, and renal efferent arterioles — activated by angiotensin II generated via RAAS (ACE converts angiotensin I)",
    receptor:
      "Gq-coupled GPCR (gene AGTR1) — angiotensin II binding → phospholipase C → IP3/DAG → ↑ intracellular Ca²⁺ → vasoconstriction, aldosterone synthesis, proximal Na⁺ reabsorption, ADH release, and sympathetic activation",
    function:
      "Primary effector receptor for angiotensin II in cardiovascular and renal homeostasis — mediates systemic and renal vasoconstriction (especially efferent arteriole), stimulates adrenal aldosterone release, increases proximal tubule Na⁺ reabsorption, promotes thirst and ADH secretion, and supports normal fetal kidney development in utero.",
    clinicalRelevance: [
      "ARBs (losartan, valsartan) selectively block AT1 — ↓ vasoconstriction and ↓ efferent arteriole tone",
      "ACE inhibitors ↓ angiotensin II synthesis upstream — similar hemodynamic effects with added bradykinin accumulation",
      "AT1 blockade in bilateral renal artery stenosis → loss of efferent constriction → ↓ GFR",
      "AT1 antagonism in pregnancy (2nd–3rd trimester) → fetal renal hypoplasia, oligohydramnios, Potter sequence, neonatal anuria",
      "Chronic AT1 blockade — ↓ aldosterone, hyperkalemia risk",
    ],
    boardsPearls: [
      "AT1 = main angiotensin II receptor (Gq) — vasoconstriction, aldosterone, Na⁺ retention",
      "Ang II → AT1 constricts efferent arteriole → preserves GFR in hypovolemia/RAS",
      "ARBs block AT1; no bradykinin effect (unlike ACE inhibitors)",
      "ACE inhibitors and ARBs teratogenic — fetal renal dysgenesis/hypoplasia",
      "vs AT2 receptor — AT2 often counter-regulatory (vasodilation, development, tissue repair)",
      "Losartan/valsartan = AT1 antagonists",
      "Stimulates zona glomerulosa aldosterone release downstream of Ang II binding",
    ],
    distinguishFrom: [
      "AT2 receptor (angiotensin II receptor type 2) — vasodilation, fetal development, less classic pressor role",
      "Angiotensin II — peptide ligand, not the receptor",
      "ACE (angiotensin-converting enzyme) — generates Ang II upstream; not the receptor",
      "Mineralocorticoid receptor — aldosterone target in collecting duct, downstream of AT1-mediated aldosterone release",
      "α1-adrenergic receptor — catecholamine vasoconstriction, not RAAS peptide receptor",
      "ARBs (drug class) — pharmacologic AT1 blockers, not the receptor molecule",
    ],
    pediatrics:
      "Fetal kidneys depend on angiotensin II–AT1 signaling for normal development — ACE inhibitors and ARBs contraindicated in pregnancy (especially 2nd–3rd trimester) → renal hypoplasia, oligohydramnios, skull hypoplasia, neonatal renal failure.",
  },
  {
    id: "raas",
    name: "Raa",
    etymology: "RAA = renin-angiotensin-aldosterone + S = system",
    aliases: [
      "raas",
      "renin-angiotensin-aldosterone system",
      "renin angiotensin aldosterone system",
      "renin-angiotensin system",
      "renin angiotensin system",
    ],
    type: "Signaling pathway",
    source:
      "Activated by ↓ renal perfusion pressure, ↓ NaCl at macula densa, and ↑ sympathetic β1 tone → juxtaglomerular renin release",
    receptor:
      "Renin acts on angiotensinogen; ACE converts Ang I to Ang II; Ang II binds AT1 receptors; aldosterone acts on mineralocorticoid receptor in collecting duct",
    function:
      "Integrated hormonal cascade restoring blood pressure and volume: renin → angiotensin I → ACE → angiotensin II → vasoconstriction + aldosterone → Na⁺ and water retention + ↑ ADH/thirst; also constricts efferent arteriole to maintain GFR.",
    clinicalRelevance: [
      "Activated in hypovolemia, heart failure, cirrhosis, and renal artery stenosis",
      "ACE inhibitors, ARBs, and aldosterone antagonists are key cardiovascular and renal drugs",
      "Primary hyperaldosteronism — autonomous aldosterone with suppressed renin",
      "Secondary hyperaldosteronism — ↑ renin driving ↑ aldosterone (renal artery stenosis, diuretics)",
      "Bartter/Gitelman and loop/thiazide diuretics activate RAAS via macula densa sensing",
    ],
    boardsPearls: [
      "RAAS cascade: renin → Ang I → ACE → Ang II → aldosterone + vasoconstriction",
      "JG cells release renin; macula densa senses NaCl; liver makes angiotensinogen",
      "Ang II preferentially constricts efferent arteriole — preserves GFR when RPF falls",
      "ACE inhibitors: ↓ Ang II, ↑ bradykinin, ↑ renin; contraindicated in bilateral renal artery stenosis/pregnancy",
      "↑ renin + ↑ aldosterone → secondary hyperaldosteronism; ↓ renin + ↑ aldosterone → Conn syndrome",
      "Counter-regulatory: ANP/BNP promote natriuresis and ↓ renin/aldosterone",
    ],
    distinguishFrom: [
      "ADH (vasopressin) — separate volume/osmolality axis; Ang II also stimulates ADH",
      "Sympathetic nervous system — parallel pressor response; β1 drives renin release",
      "RAAS vs RAS abbreviation — boards use RAAS when aldosterone arm emphasized",
      "Local renin-angiotensin systems — tissue ACE/Ang II outside classic renal JGA axis",
    ],
    pediatrics:
      "Neonatal effective hypovolemia (dehydration, sepsis) activates RAAS; ACE inhibitor fetopathy from in utero RAAS blockade causes renal agenesis-like maldevelopment and oligohydramnios.",
  },
  {
    id: "alpha-2-adrenergic-receptor",
    name: "Alpha-2 Adrenergic Receptor",
    etymology: "Greek alpha = first letter + -ergic = work/active + 2 = subtype + receptor = receiver",
    aliases: [
      "alpha-2 adrenergic receptor",
      "α2 adrenergic receptor",
      "alpha-2 receptor",
      "α2 receptor",
      "alpha 2 adrenergic receptor",
      "aipha-2 adrenoreceptor",
      "aipha 2 adrenoreceptor",
      "alpha-2 adrenoreceptor",
      "alpha 2 adrenoreceptor",
      "α2 adrenoreceptor",
      "aipha-2 adrenergic receptor",
    ],
    type: "Signaling pathway",
    source:
      "Postsynaptic on brainstem and spinal cord neurons; presynaptic autoreceptors on sympathetic nerve terminals; also on pancreatic β cells and platelets",
    receptor: "Gi/Go-coupled GPCR → inhibits adenylyl cyclase → ↓ cAMP",
    function:
      "Presynaptic α2 activation inhibits norepinephrine release (negative feedback); central α2 activation ↓ sympathetic outflow → ↓ BP and sedation; reduces insulin secretion from β cells.",
    clinicalRelevance: [
      "Clonidine and dexmedetomidine — central α2 agonists for hypertension and sedation",
      "Brimonidine — α2 agonist eye drops lower IOP in glaucoma",
      "Yohimbine — α2 antagonist (historical use)",
      "Tricyclic antidepressants and MAOIs can block α2 autoreceptors → ↑ NE release",
    ],
    boardsPearls: [
      "α2 = Gi → ↓ cAMP (opposite of β2 Gs)",
      "Presynaptic α2 autoreceptor — less NE release when activated",
      "Clonidine/dexmedetomidine — central α2 agonists",
      "vs α1 — α1 is Gq vasoconstriction; α2 is mainly Gi inhibitory",
      "vs β2 — β2 bronchodilation via Gs ↑ cAMP",
    ],
    distinguishFrom: [
      "Alpha-1 adrenergic receptor — Gq → vasoconstriction, mydriasis",
      "Beta-1 adrenergic receptor — Gs → ↑ heart rate and contractility",
      "Imidazoline receptors — some clonidine effects also involve non-adrenergic receptors",
    ],
    pediatrics:
      "Clonidine used cautiously in pediatric ADHD and tic disorders; abrupt withdrawal can cause rebound hypertension.",
  },
  {
    id: "beta-2-adrenergic-receptor",
    name: "Beta-2 Adrenergic Receptor",
    etymology: "Greek beta = second letter + -ergic = work/active + 2 = subtype + receptor = receiver",
    aliases: [
      "beta-2 adrenergic receptor",
      "β2 adrenergic receptor",
      "beta-2 receptor",
      "β2 receptor",
      "beta 2 adrenergic receptor",
      "b2 receptor",
      "beta-2 adrenoreceptor",
      "beta 2 adrenoreceptor",
      "β2 adrenoreceptor",
    ],
    type: "Signaling pathway",
    source:
      "Bronchial smooth muscle, uterine myometrium, skeletal muscle vasculature, liver (glycogenolysis), and pancreatic β cells",
    receptor: "Gs-coupled GPCR → activates adenylyl cyclase → ↑ cAMP → PKA",
    function:
      "Bronchial smooth muscle relaxation (bronchodilation), uterine relaxation (tocolysis), vasodilation in skeletal muscle beds, stimulation of insulin and glucagon secretion, and hepatic glycogenolysis.",
    clinicalRelevance: [
      "Albuterol/salbutamol, terbutaline — selective β2 agonists for asthma and COPD",
      "Ritodrine/terbutaline — tocolysis for preterm labor (↓ uterine contractions)",
      "Epinephrine activates β1 and β2 (and α receptors) — bronchodilation in anaphylaxis",
      "β-blockers without selectivity block β2 → bronchospasm risk in asthmatics",
    ],
    boardsPearls: [
      "β2 = Gs → ↑ cAMP → bronchodilation and uterine relaxation",
      "Albuterol is selective β2 agonist for asthma",
      "Nonselective β-blockers (propranolol) contraindicated in asthma — block β2 bronchodilation",
      "Terbutaline/ritodrine — tocolysis via uterine β2",
      "vs β1 — β1 mainly heart (↑ HR, contractility)",
    ],
    distinguishFrom: [
      "Beta-1 adrenergic receptor — cardiac Gs effects, not bronchial selectivity",
      "Alpha-1 adrenergic receptor — Gq vasoconstriction",
      "Muscarinic M3 receptor — ACh-mediated bronchoconstriction (blocked by ipratropium)",
    ],
    pediatrics:
      "Albuterol is first-line bronchodilator in pediatric asthma; β-blocker exposure can precipitate severe bronchospasm in reactive airway disease.",
  },
  {
    id: "beta-1-adrenergic-receptor",
    name: "Beta-1 Adrenergic Receptor",
    etymology:
      "Greek beta = second letter + -ergic = work/active + 1 = subtype + receptor = receiver — Gs-coupled adrenergic receptor mediating cardiac and renal sympathetic effects",
    aliases: [
      "beta-1 adrenergic receptor",
      "β1 adrenergic receptor",
      "beta-1 receptor",
      "β1 receptor",
      "beta 1 adrenergic receptor",
      "b1 receptor",
      "beta-1 adrenoreceptor",
      "beta 1 adrenoreceptor",
      "β1 adrenoreceptor",
      "cardiac beta receptor",
    ],
    type: "Signaling pathway",
    source:
      "Cardiac sinoatrial and ventricular myocardium, juxtaglomerular cells of kidney (renin release), and adipocytes (lipolysis with some β1 expression)",
    receptor: "Gs-coupled GPCR → activates adenylyl cyclase → ↑ cAMP → PKA phosphorylation of L-type Ca²⁺ channels and phospholamban",
    function:
      "Increases heart rate (chronotropy), contractility (inotropy), and conduction velocity (dromotropy); stimulates renin release from juxtaglomerular apparatus; primary cardiac target of norepinephrine and epinephrine sympathetic signaling.",
    clinicalRelevance: [
      "Metoprolol, atenolol, bisoprolol — β1-selective blockers for hypertension, angina, and heart failure",
      "Propranolol — nonselective β-blocker also blocks β1 (and β2)",
      "Dobutamine — β1-selective inotrope for cardiogenic shock and acute decompensated HF",
      "Epinephrine and norepinephrine activate β1 → ↑ HR and contractility",
      "β-blockers mask hypoglycemia tachycardia in diabetics; abrupt withdrawal → rebound tachycardia/ischemia",
    ],
    boardsPearls: [
      "β1 = Gs → ↑ cAMP → ↑ HR, contractility, renin release",
      "Cardioselective β1 blockers — metoprolol, atenolol (still use cautiously in asthma)",
      "vs β2 — β2 bronchial/uterine; β1 cardiac dominant",
      "Dobutamine — β1 inotrope (↑ contractility) for acute HF/shock",
      "Juxtaglomerular β1 — sympathetic tone stimulates renin (RAAS)",
      "Nonselective β-blocker (propranolol) blocks β1 and β2",
    ],
    distinguishFrom: [
      "Beta-2 adrenergic receptor — bronchial and uterine Gs effects",
      "Alpha-1 adrenergic receptor — Gq vasoconstriction",
      "Muscarinic M2 receptor — Gi ↓ HR via parasympathetic ACh, not adrenergic",
      "Dopamine D1 receptor — renal vasodilation at low dopamine doses",
    ],
    pediatrics:
      "β-blockers rarely first-line in pediatric hypertension but used for arrhythmias and HOCM; asthma history favors β1-selective agents. Congenital long QT and catecholaminergic polymorphic VT may require β-blockade.",
  },
  {
    id: "histamine-h2-receptor",
    name: "Histamine H2 Receptor",
    etymology: "Greek histos = tissue + amine + H2 = second histamine receptor subtype",
    aliases: [
      "histamine h2 receptor",
      "h2 receptor",
      "h2 histamine receptor",
      "histamine-2 receptor",
    ],
    type: "Signaling pathway",
    source:
      "Gastric parietal cells (primary boards target); also cardiac, uterine, and vascular smooth muscle",
    receptor: "Gs-coupled GPCR on parietal cells → ↑ cAMP → activates H⁺/K⁺-ATPase proton pump",
    function:
      "Stimulates gastric acid secretion from parietal cells after histamine release from enterochromaffin-like cells; histamine acts with gastrin and acetylcholine (M3) to potentiate acid output.",
    clinicalRelevance: [
      "H2 blockers: famotidine, ranitidine, cimetidine — ↓ gastric acid in PUD and GERD; see histamine-2 receptor antagonist class",
      "Cimetidine — CYP450 inhibition and antiandrogenic gynecomastia; see dedicated entry",
      "Carcinoid flushing partially mediated by histamine — H2 blockers adjunctive",
      "Now largely supplanted by PPIs for acid suppression but remain boards-relevant",
    ],
    boardsPearls: [
      "H2 on parietal cells = Gs → ↑ cAMP → ↑ acid secretion",
      "H1 vs H2: H1 allergy/itch (often Gq); H2 gastric acid (Gs)",
      "Triple acid stimulation: histamine (H2) + gastrin + ACh (M3) on parietal cell",
      "Famotidine — competitive H₂ blocker; see histamine-2 receptor antagonist class",
      "Cimetidine — CYP inhibition and gynecomastia; see dedicated entry",
    ],
    distinguishFrom: [
      "Histamine H1 receptor — allergy, pruritus, bronchoconstriction; antihistamines (diphenhydramine)",
      "Muscarinic M3 receptor — also stimulates parietal acid via Gq, blocked by atropine",
      "Gastrin receptor — separate parietal cell secretagogue",
      "H⁺/K⁺-ATPase — proton pump enzyme downstream of H₂ receptor signaling",
    ],
    pediatrics:
      "H2 blockers used in pediatric GERD/PUD when indicated; PPIs increasingly preferred for erosive disease.",
  },
  {
    id: "muscarinic-cholinergic-receptors",
    name: "Muscarinic Cholinergic Receptor",
    etymology:
      "Latin musca = fly (muscarine from Amanita muscaria) + Greek chole = bile + -ergic = work — G protein–coupled acetylcholine receptors (M1–M5) on postganglionic parasympathetic effectors and selected CNS neurons",
    aliases: [
      "muscarinic cholinergic receptor",
      "muscarinic cholinergic",
      "muscarinic receptor",
      "muscarinic acetylcholine receptor",
      "muscarinic ach receptor",
      "muscarnic receptor",
      "parasympathetic muscarinic receptors",
      "metabotropic acetylcholine receptors",
    ],
    type: "Signaling pathway",
    source:
      "Postganglionic parasympathetic target organs (heart SA/AV node M2, smooth muscle and glands M3, CNS M1/M4/M5) and sweat glands (sympathetic cholinergic M3)",
    receptor:
      "GPCR family — M1/M3/M5 couple to Gq (IP3/Ca²⁺); M2/M4 couple to Gi (↓ cAMP); activated by acetylcholine from postganglionic parasympathetic fibers",
    function:
      "Mediate 'rest and digest' parasympathetic effects — ↓ heart rate (M2), bronchoconstriction and ↑ secretions (M3), GI motility, miosis, bladder contraction, and CNS cognition (M1); opposed by antimuscarinic drugs (atropine).",
    clinicalRelevance: [
      "Atropine/scopolamine — nonselective muscarinic antagonists (mydriasis, ↓ secretions, tachycardia, ileus, urinary retention)",
      "Ipratropium/tiotropium — inhaled M3 antagonists for COPD/asthma",
      "Oxybutynin — M3 antagonist for overactive bladder",
      "Organophosphate poisoning — excess ACh → muscarinic SLUDGE + nicotinic effects",
      "Donepezil — AChE inhibitor enhances muscarinic signaling in Alzheimer disease",
    ],
    boardsPearls: [
      "Muscarinic = GPCR; nicotinic = ion channel — both activated by ACh",
      "M1/M3/M5 = Gq → contraction/secretion; M2/M4 = Gi → ↓ HR",
      "SLUDGE from muscarinic overstimulation: Salivation, Lacrimation, Urination, Defecation, GI upset, Emesis",
      "Atropine blocks muscarinic — not nicotinic NMJ paralysis",
      "Sweat glands — sympathetic but muscarinic (ACh) innervation",
      "vs β2 adrenergic — epinephrine bronchodilation is β2, not muscarinic",
    ],
    distinguishFrom: [
      "Nicotinic cholinergic receptors — ligand-gated ion channels at NMJ and autonomic ganglia",
      "Acetylcholine — neurotransmitter ligand for both muscarinic and nicotinic receptors",
      "Muscarinic M1 receptor — specific CNS/parietal Gq subtype",
      "Muscarinic M3 receptor — specific peripheral smooth muscle/gland Gq subtype",
      "Beta-2 adrenergic receptor — catecholamine bronchodilation, not cholinergic",
    ],
    pediatrics:
      "Atropine overdose in children causes anticholinergic toxidrome with hyperthermia and delirium. Ipratropium safe in pediatric asthma/COPD. Muscarinic biology identical; dosing weight-based.",
  },
  {
    id: "muscarinic-m3-receptor",
    name: "Muscarinic M3 Receptor",
    etymology: "Latin musca = fly (muscarine from Amanita muscaria) + -inic = related + M3 = third muscarinic subtype",
    aliases: [
      "muscarinic m3 receptor",
      "m3 receptor",
      "m3 muscarinic receptor",
      "muscarinic acetylcholine m3 receptor",
      "muscarinic cholinergic receptor",
    ],
    type: "Signaling pathway",
    source:
      "Parasympathetic effector organs: smooth muscle (bronchial, GI, bladder detrusor), exocrine glands, gastric parietal cells; vascular endothelium (indirect vasodilation via NO)",
    receptor: "Gq-coupled GPCR → phospholipase C → IP3/DAG → ↑ intracellular Ca²⁺",
    function:
      "Mediates parasympathetic 'rest and digest' responses: bronchoconstriction, increased GI motility and secretion, bladder detrusor contraction, pupillary sphincter constriction (miosis), and contribution to gastric acid secretion.",
    clinicalRelevance: [
      "Atropine/scopolamine — nonselective muscarinic antagonists block M3 (and others)",
      "Ipratropium/tiotropium — inhaled M3 antagonists for COPD/asthma bronchodilation",
      "Oxybutynin/solifenacin — M3 antagonists for overactive bladder",
      "Pilocarpine — muscarinic agonist for glaucoma (miosis)",
      "Organophosphate poisoning — excess ACh overstimulates M3 → SLUDGE + bronchospasm",
    ],
    boardsPearls: [
      "M3 = Gq → IP3/Ca²⁺ → smooth muscle contraction and gland secretion",
      "M3 on detrusor muscle — contraction for voiding (pelvic splanchnic S2–S4)",
      "Atropine blocks M3 → ↓ secretions, mydriasis, tachycardia (also M2 on heart)",
      "Ipratropium blocks M3 in lungs → bronchodilation",
      "vs M2 — M2 on heart is Gi ↓ HR; M3 on smooth muscle is Gq contraction",
    ],
    distinguishFrom: [
      "Nicotinic acetylcholine receptor — ion channel at NMJ and autonomic ganglia",
      "Muscarinic M2 receptor — Gi on cardiac SA node ↓ heart rate",
      "Beta-2 adrenergic receptor — epinephrine-mediated bronchodilation (Gs), not ACh",
      "Histamine H1 receptor — also Gq smooth muscle effects in allergy",
    ],
    pediatrics:
      "Anticholinergics reduce secretions before surgery; paradoxical CNS excitation possible in children with atropine overdose.",
  },
  {
    id: "histamine-h1-receptor",
    name: "Histamine H1 Receptor",
    etymology:
      "Greek histos = tissue + amine + H1 = first histamine receptor subtype + receptor = receiver",
    aliases: [
      "histamine h1 receptor",
      "h1 receptor",
      "h1 histamine receptor",
      "histaminergic h1",
      "histaminergic h1 receptor",
      "histamine-1 receptor",
    ],
    type: "Signaling pathway",
    source:
      "Smooth muscle (bronchial, GI, vascular), endothelial cells, sensory nerve endings, CNS histaminergic neurons, and immune cells",
    receptor: "Gq-coupled GPCR → phospholipase C → IP3/DAG → ↑ intracellular Ca²⁺",
    function:
      "Mediates classic allergic and inflammatory effects of histamine: bronchoconstriction, vasodilation with increased capillary permeability, pruritus, and CNS arousal; first-generation H1 blockers cross the BBB and cause sedation.",
    clinicalRelevance: [
      "First-generation H1 antihistamines (diphenhydramine, chlorpheniramine) — allergy, urticaria, motion sickness; sedation and anticholinergic effects",
      "Second-generation H1 blockers (loratadine, cetirizine, fexofenadine) — less CNS penetration, less sedation",
      "Type I hypersensitivity — IgE cross-linking on mast cells releases histamine → H1-mediated wheal, flare, bronchospasm",
      "Antipsychotics and TCAs block H1 → sedation and weight gain",
      "Epinephrine is first-line in anaphylaxis; antihistamines are adjunct only",
    ],
    boardsPearls: [
      "H1 = Gq → IP3/Ca²⁺ → bronchoconstriction, vasodilation, pruritus",
      "H1 vs H2: H1 allergy/itch (Gq); H2 gastric acid on parietal cells (Gs)",
      "First-gen H1 blockers cross BBB → sedation; second-gen less sedating",
      "Diphenhydramine — H1 block + antimuscarinic → anticholinergic toxidrome in overdose",
      "vs H2 — famotidine blocks gastric acid, not allergy",
    ],
    distinguishFrom: [
      "Histamine H2 receptor — Gs on parietal cells → gastric acid secretion",
      "Muscarinic M3 receptor — also Gq smooth muscle effects but ACh-mediated, not histamine",
      "Histamine — ligand released from mast cells; not the receptor protein",
      "Leukotrienes — slower mast cell mediators in asthma late phase",
    ],
    pediatrics:
      "First-generation H1 antihistamines used cautiously in young children; paradoxical excitation possible. Food allergy anaphylaxis — H1 blockers adjunct to epinephrine.",
  },
  {
    id: "muscarinic-m1-receptor",
    name: "Muscarinic M1 Receptor",
    etymology:
      "Latin musca = fly (muscarine from Amanita muscaria) + -inic = related + M1 = first muscarinic subtype + receptor = receiver",
    aliases: [
      "muscarinic m1 receptor",
      "muscarinic m1",
      "m1 receptor",
      "m1 muscarinic receptor",
      "muscarinic acetylcholine m1 receptor",
      "muscarinic cholinergic receptor",
    ],
    type: "Signaling pathway",
    source:
      "CNS (cortical and hippocampal neurons — cognition), gastric parietal cells, and autonomic ganglia (minor postsynaptic role)",
    receptor: "Gq-coupled GPCR → phospholipase C → IP3/DAG → ↑ intracellular Ca²⁺",
    function:
      "Predominantly postsynaptic excitatory muscarinic receptor in the brain supporting learning, memory, and cortical arousal; on gastric parietal cells contributes (with H2 and gastrin) to acid secretion; nonselective muscarinic antagonists block M1 along with other subtypes.",
    clinicalRelevance: [
      "Atropine/scopolamine — nonselective muscarinic antagonists block M1 → anticholinergic toxidrome and delirium",
      "Donepezil/rivastigmine — AChE inhibitors ↑ synaptic ACh → enhanced M1 (and other muscarinic) signaling in Alzheimer disease",
      "Pilocarpine — muscarinic agonist used in glaucoma (primarily M3 on iris sphincter)",
      "Antipsychotics with anticholinergic activity block M1 → cognitive impairment and dry mouth",
      "Organophosphate poisoning — excess ACh overstimulates all muscarinic subtypes",
    ],
    boardsPearls: [
      "M1 = Gq in CNS and parietal cells — cognition and acid secretion",
      "M1 vs M2: M1 mainly CNS/GI excitation (Gq); M2 on SA node is Gi ↓ HR",
      "M1 vs M3: M3 dominates peripheral smooth muscle and glands; M1 more CNS/parietal",
      "AChE inhibitors (donepezil) enhance cholinergic tone at M1 in Alzheimer disease",
      "Atropine blocks all muscarinic subtypes nonselectively",
    ],
    distinguishFrom: [
      "Muscarinic M2 receptor — Gi on cardiac SA/AV node ↓ heart rate",
      "Muscarinic M3 receptor — Gq on smooth muscle, glands, and bladder detrusor",
      "Nicotinic acetylcholine receptor — ion channel at NMJ and autonomic ganglia",
      "Histamine H2 receptor — Gs gastric acid, not muscarinic",
    ],
    pediatrics:
      "Atropine overdose in children can cause hyperthermia, delirium, and paradoxical CNS excitation from M1 blockade in an immature CNS.",
  },
  {
    id: "serotonin-5-ht2-receptor",
    name: "Serotonin 5-HT₂ Receptor",
    etymology:
      "5-hydroxytryptamine (5-HT) + ₂ = second receptor family (subscript) + receptor = receiver — Gq-coupled serotonergic receptor family with subtypes 2A, 2B, and 2C",
    aliases: [
      "serotonin 5-ht2 receptor",
      "5-ht2 receptor",
      "5ht2 receptor",
      "5-ht-2 receptor",
      "ht2 receptor",
      "serotonergic 5-ht2",
      "serotonin 2 receptor",
      "5-ht2 family",
      "5-ht2 receptors",
    ],
    type: "Signaling pathway",
    source:
      "CNS (cortex, basal ganglia, raphe projections), platelets, vascular smooth muscle, and peripheral tissues — subtype distribution varies (2A cortical/psychedelic, 2B cardiac valvulopathy risk, 2C appetite/mood)",
    receptor:
      "Gq-coupled GPCR family (5-HT2A, 5-HT2B, 5-HT2C) → phospholipase C → IP3/DAG → ↑ intracellular Ca²⁺",
    function:
      "Second major serotonin receptor family mediating excitatory postsynaptic signaling, vascular smooth muscle contraction, platelet shape change, and CNS effects on mood, perception, and appetite; 5-HT2A antagonism by atypical antipsychotics modulates D2 blockade profile; 5-HT2A agonism underlies classic psychedelic effects.",
    clinicalRelevance: [
      "Atypical antipsychotics — 5-HT2A antagonism reduces EPS when combined with D2 blockade",
      "LSD and psilocybin — 5-HT2A agonists (key 5-HT2 family subtype on boards)",
      "Serotonin syndrome — excess 5-HT signaling across multiple receptor families",
      "Fenfluramine/phentermine (fen-phen) — 5-HT2B agonism linked to valvular heart disease",
      "Mirtazapine and cyproheptadine — 5-HT2A/2C antagonism (sedation, appetite)",
      "Trazodone — 5-HT2A antagonist contributing to antidepressant and hypnotic effects",
    ],
    boardsPearls: [
      "5-HT₂ family = Gq GPCRs — subtypes 2A, 2B, 2C (boards focus on 2A)",
      "5-HT2A — psychedelics (LSD), atypical antipsychotic antagonism, cortical signaling",
      "5-HT2B — fenfluramine valvulopathy association (serotonergic mitogenic valvular fibrosis)",
      "5-HT2C — appetite, mood; mirtazapine blocks 2A/2C contributing to weight gain",
      "5-HT₂ vs 5-HT₃: 5-HT3 is ligand-gated ion channel (ondansetron); 5-HT2 is Gq GPCR",
      "5-HT₂ vs 5-HT₁: triptans are 5-HT1B/1D agonists for migraine, not 5-HT2 agonists",
      "Atypical antipsychotics: D2 block + 5-HT2A block → less EPS than haloperidol",
    ],
    distinguishFrom: [
      "Serotonin 5-HT2A receptor — specific subtype; primary psychedelic and antipsychotic target",
      "Serotonin 5-HT3 receptor — ligand-gated ion channel; ondansetron antagonist",
      "Serotonin 5-HT1 receptors — Gi/Gq subtypes; triptan and buspirone targets",
      "Serotonin — neurotransmitter ligand; 5-HT₂ receptors are postsynaptic targets",
      "Dopamine D2 receptor — primary antipsychotic target; often co-modulated with 5-HT2A",
    ],
    pediatrics:
      "SSRIs and serotonergic drugs increase serotonin syndrome risk at any age; pediatric antidepressant trials monitor for activation and behavioral changes.",
  },
  {
    id: "serotonin-5-ht2a-receptor",
    name: "Serotonin 5-HT2A Receptor",
    etymology:
      "5-hydroxytryptamine (5-HT) + 2A = second family subtype A + receptor = receiver",
    aliases: [
      "serotonin 5-ht2a receptor",
      "5-ht2a receptor",
      "5ht2a receptor",
      "5-ht-2a receptor",
      "serotonergic 5-ht2a",
      "serotonergic 5-ht2a receptor",
      "ht2a receptor",
    ],
    type: "Signaling pathway",
    source:
      "Cortical and limbic pyramidal neurons, platelets, vascular smooth muscle, and peripheral tissues",
    receptor: "Gq-coupled GPCR → phospholipase C → IP3/DAG → ↑ intracellular Ca²⁺",
    function:
      "Key postsynaptic serotonergic receptor mediating cortical signaling, mood, perception, and vascular tone; activation by psychedelics causes hallucinations; antagonism by atypical antipsychotics reduces psychosis and may lessen extrapyramidal symptoms when combined with D2 blockade.",
    clinicalRelevance: [
      "Atypical antipsychotics (risperidone, olanzapine, quetiapine) — 5-HT2A antagonism with D2 blockade → antipsychotic effect with less EPS than typical antipsychotics",
      "LSD and psilocybin — 5-HT2A agonists → perceptual distortion and hallucinations",
      "Serotonin syndrome — excess serotonergic signaling (hyperthermia, clonus, autonomic instability) from SSRI + MAOI or other combinations",
      "Trazodone — 5-HT2A antagonist contributing to sedation and antidepressant effect",
      "Clozapine — potent 5-HT2A antagonism with broad receptor profile",
    ],
    boardsPearls: [
      "5-HT2A = Gq → IP3/Ca²⁺ — cortical signaling, vascular effects",
      "Atypical antipsychotics: D2 block + 5-HT2A block → less EPS than haloperidol",
      "LSD/psilocybin — 5-HT2A agonists (boards association)",
      "5-HT2A vs 5-HT3: 5-HT3 is ion channel (ondansetron target); 5-HT2A is Gq GPCR",
      "5-HT2A vs 5-HT1B/1D: triptans are 5-HT1 agonists for migraine, not 5-HT2A",
    ],
    distinguishFrom: [
      "Serotonin 5-HT3 receptor — ligand-gated ion channel; ondansetron antagonist for nausea",
      "Serotonin 5-HT1B/1D receptors — Gi/Gq subtypes; triptan targets for migraine",
      "Dopamine D2 receptor — primary antipsychotic target; often co-blocked with 5-HT2A",
      "Serotonin — neurotransmitter ligand from tryptophan; not the receptor",
    ],
    pediatrics:
      "SSRIs used cautiously in pediatric depression; serotonergic drug combinations increase serotonin syndrome risk at any age.",
  },
  {
    id: "serotonin-5-ht3-receptor",
    name: "Serotonin 5-HT3 Receptor",
    etymology:
      "5-hydroxytryptamine (5-HT) + 3 = third receptor family + receptor = receiver",
    aliases: [
      "serotonin 5-ht3 receptor",
      "5-ht3 receptor",
      "5ht3 receptor",
      "5-ht-3 receptor",
      "5-ht₃ receptor",
      "ht3 receptor",
      "serotonin type 3 receptor",
    ],
    type: "Signaling pathway",
    source:
      "Vagal and enteric afferent neurons in GI tract, area postrema (chemoreceptor trigger zone), nucleus tractus solitarius, and central emetic pathways",
    receptor:
      "Ligand-gated cation channel (ionotropic) — serotonin binding opens Na⁺/K⁺ channel → neuronal depolarization in emetic reflex arc",
    function:
      "Mediates fast serotonergic excitatory signaling in vagal afferents and brainstem emesis centers — activation by serotonin released from enterochromaffin cells (chemotherapy, GI irritation) or central serotonergic input triggers nausea and vomiting reflex.",
    mnemonic:
      "5-HT3 = ion channel (not GPCR) — '3' rhymes with 'free' ion flow; ondansetron blocks the channel",
    clinicalRelevance: [
      "Ondansetron, granisetron, palonosetron — selective 5-HT₃ antagonists for chemotherapy-induced and postoperative nausea",
      "Chemotherapy (cisplatin) damages GI enterochromaffin cells → ↑ serotonin → 5-HT₃ activation at CTZ and vagal afferents",
      "QT prolongation risk with 5-HT₃ antagonists at high doses",
      "Serotonin syndrome — excess serotonergic activity (primarily SSRI + MAOI); 5-HT₃ blockers are not treatment",
      "Alosetron — 5-HT₃ antagonist for severe IBS-D (restricted use; ischemic colitis risk)",
    ],
    boardsPearls: [
      "5-HT₃ = ligand-gated ion channel (ionotropic) — NOT a GPCR",
      "Ondansetron (-setron suffix) — 5-HT₃ antagonist; first-line chemotherapy antiemetic",
      "Target sites: area postrema (CTZ) + vagal afferents in gut",
      "5-HT₃ vs 5-HT2A: 5-HT₃ is ion channel (nausea); 5-HT2A is Gq GPCR (psychedelics, atypical antipsychotics)",
      "5-HT₃ vs D₂ antiemetics: ondansetron has no EPS; metoclopramide blocks D₂ with EPS risk",
      "vs muscarinic/H₁ pathways — motion sickness uses vestibular antihistamines (meclizine), not 5-HT₃",
    ],
    distinguishFrom: [
      "Serotonin 5-HT2A receptor — Gq-coupled GPCR; psychedelics and atypical antipsychotic target",
      "Serotonin 5-HT1B/1D receptors — Gi/Gq subtypes; triptan targets for migraine",
      "Serotonin — neurotransmitter ligand from tryptophan; not the receptor",
      "SERT — serotonin transporter reuptake pump; SSRI target, not receptor blockade",
      "Dopamine D2 receptor — CTZ target of metoclopramide and prochlorperazine antiemetics",
    ],
    pediatrics:
      "Weight-based ondansetron is standard for pediatric chemotherapy and postoperative nausea; 5-HT₃ antagonists preferred over D₂ blockers in children due to lower EPS risk.",
  },
  {
    id: "adrenergic-receptors",
    name: "Adrenergic Receptor",
    etymology:
      "Latin ad = toward + Greek ergon = work + receptor = receiver — GPCRs for epinephrine, norepinephrine, and dopamine (at higher doses)",
    aliases: [
      "adrenergic receptor",
      "adrenergic",
      "adrenoceptor",
      "adrenoreceptor",
      "adrenergic gpcrs",
      "catecholamine receptor",
      "alpha and beta receptors",
      "α and β receptors",
    ],
    type: "Signaling pathway",
    source:
      "Sympathetic target tissues — vascular smooth muscle, heart, bronchi, uterus, liver, kidney juxtaglomerular cells, and presynaptic nerve terminals",
    receptor:
      "GPCR family: α1 (Gq → IP3/Ca²⁺), α2 (Gi → ↓ cAMP), β1/β2/β3 (Gs → ↑ cAMP)",
    function:
      "Mediate sympathetic fight-or-flight effects — vascular tone, heart rate/contractility, bronchomotor tone, glycogenolysis, renin release, and presynaptic feedback inhibition of norepinephrine release.",
    clinicalRelevance: [
      "Epinephrine — low dose β effects (β2 bronchodilation); high dose α1 vasoconstriction predominates",
      "Dopamine infusion — dose-dependent: D1 renal vasodilation → β1 inotropy → α vasoconstriction at high dose",
      "Beta-blockers (propranolol nonselective, metoprolol β1-selective) — ↓ HR, contractility; asthma risk if β2 blocked",
      "Alpha-blockers (prazosin α1, phenoxybenzamine irreversible) — hypertension, BPH; α before β in pheochromocytoma",
      "Clonidine — central α2 agonist ↓ sympathetic outflow",
    ],
    boardsPearls: [
      "α1 = Gq → vasoconstriction, mydriasis; α2 = Gi → ↓ NE release (presynaptic autoreceptor)",
      "β1 = Gs → heart (↑ HR, contractility, renin); β2 = Gs → bronchodilation, uterine relaxation, vasodilation",
      "β3 = Gs → lipolysis in adipose (less emphasized on boards)",
      "Epinephrine: β at low dose, α1 at high dose — anaphylaxis uses IM epi (α + β)",
      "Dopamine dose: D1 → β1 → α (remember renal dose dopamine)",
      "Nonselective β-blocker contraindicated in asthma — blocks β2 bronchodilation",
      "α-block before β-block in pheochromocytoma — unopposed α1 vasoconstriction",
      "Isoproterenol — pure β agonist (β1 + β2); no α activity",
    ],
    distinguishFrom: [
      "Alpha-1 adrenergic receptor — specific Gq postsynaptic subtype",
      "Alpha-2 adrenergic receptor — Gi presynaptic autoreceptor and central sympatholytic target",
      "Beta-1 adrenergic receptor — cardiac Gs subtype",
      "Beta-2 adrenergic receptor — bronchial/uterine Gs subtype",
      "Dopamine receptors (D1/D2) — separate GPCR family; dopamine binds at low renal dose",
      "Muscarinic receptors — cholinergic ACh receptors, not adrenergic",
    ],
    pediatrics:
      "Albuterol (β2 agonist) first-line in pediatric asthma; β-blocker ingestion can cause severe bronchospasm in children. Same α-before-β rule applies if pheochromocytoma suspected.",
  },
  {
    id: "alpha-1-adrenergic-receptor",
    name: "Alpha-1 Adrenergic Receptor",
    etymology:
      "Greek alpha = first letter + -ergic = work/active + 1 = subtype + receptor = receiver",
    aliases: [
      "alpha-1 adrenergic receptor",
      "alpha-1 adrenergic",
      "α1 adrenergic",
      "α1 adrenergic receptor",
      "alpha-1 receptor",
      "α1 receptor",
      "alpha 1 adrenergic receptor",
      "a1 receptor",
      "alpha-1 adrenoreceptor",
      "alpha 1 adrenoreceptor",
      "α1 adrenoreceptor",
      "aipha-1 adrenoreceptor",
      "aipha-1 adrenergic receptor",
    ],
    type: "Signaling pathway",
    source:
      "Vascular smooth muscle, pupillary dilator muscle, bladder trigone and sphincter, prostatic smooth muscle, and hepatic portal system",
    receptor: "Gq-coupled GPCR → phospholipase C → IP3/DAG → ↑ intracellular Ca²⁺ → smooth muscle contraction",
    function:
      "Mediates sympathetic vasoconstriction, mydriasis (pupillary dilation), bladder outlet resistance, and prostatic smooth muscle tone; norepinephrine and epinephrine activate α1 at higher concentrations after β effects.",
    clinicalRelevance: [
      "Prazosin, terazosin, tamsulosin — selective α1 blockers for hypertension and BPH (tamsulosin more uroselective)",
      "Phenoxybenzamine — irreversible α-blocker used before pheochromocytoma surgery",
      "Pheochromocytoma — must block α1 before β to prevent unopposed α vasoconstriction",
      "Antipsychotics and TCAs block α1 → orthostatic hypotension and reflex tachycardia",
      "Epinephrine at high dose → α1 vasoconstriction predominates over β2 bronchodilation",
    ],
    boardsPearls: [
      "α1 = Gq → IP3/Ca²⁺ → vasoconstriction, mydriasis, BPH urinary obstruction",
      "Alpha before beta in pheochromocytoma — unopposed α1 if β blocked first",
      "Tamsulosin — α1A-selective for BPH with less orthostatic hypotension",
      "Phenylephrine — selective α1 agonist (mydriatic, vasoconstrictor)",
      "vs α2 — α1 postsynaptic Gq contraction; α2 presynaptic Gi ↓ NE release",
    ],
    distinguishFrom: [
      "Alpha-2 adrenergic receptor — Gi presynaptic autoreceptor and central sympatholytic target",
      "Beta-1 adrenergic receptor — Gs cardiac ↑ HR and contractility",
      "Beta-2 adrenergic receptor — Gs bronchodilation and uterine relaxation",
      "Muscarinic M3 receptor — also Gq smooth muscle contraction but ACh-mediated",
    ],
    pediatrics:
      "Decongestants with α-agonist activity (pseudoephedrine) used cautiously in young children; pheochromocytoma rare in pediatrics but same α-before-β principle applies.",
  },
  {
    id: "dopamine-d2-receptor",
    name: "Dopamine D2 Receptor",
    etymology:
      "Dopamine + D2 = second dopamine receptor family subtype + receptor = receiver",
    aliases: [
      "dopamine d2 receptor",
      "d2 receptor",
      "d2-receptor",
      "d2 dopamine receptor",
      "dopaminergic d2",
      "dopaminergic d2 receptor",
      "drd2",
      "drd2 receptor",
    ],
    type: "Signaling pathway",
    source:
      "Striatum (nigrostriatal and mesolimbic pathways), pituitary lactotrophs, chemoreceptor trigger zone, and presynaptic dopaminergic terminals (autoreceptors)",
    receptor: "Gi/Go-coupled GPCR → inhibits adenylyl cyclase → ↓ cAMP",
    function:
      "Primary postsynaptic target of antipsychotic drugs; mesolimbic D2 blockade reduces positive psychotic symptoms; nigrostriatal D2 blockade causes extrapyramidal symptoms and tardive dyskinesia; pituitary D2 activation (or blockade by antipsychotics) regulates prolactin secretion.",
    clinicalRelevance: [
      "Typical antipsychotics (haloperidol, fluphenazine) — potent D2 blockade → EPS and hyperprolactinemia",
      "Atypical antipsychotics — D2 blockade plus 5-HT2A antagonism → antipsychotic effect with lower EPS risk",
      "Bromocriptine/cabergoline — D2 agonists for prolactinoma and Parkinson disease",
      "Metoclopramide/domperidone — D2 antagonists → antiemetic but risk galactorrhea and EPS",
      "Parkinson disease — ↓ dopamine in substantia nigra → relative D2 understimulation in striatum",
    ],
    boardsPearls: [
      "D2 = Gi → ↓ cAMP — mesolimbic blockade treats psychosis; nigrostriatal blockade → EPS",
      "D2 blockade on lactotrophs → ↑ prolactin → amenorrhea, galactorrhea, gynecomastia",
      "Typical antipsychotics — high D2 affinity → more EPS; atypicals add 5-HT2A block",
      "D2 vs D1: D1 is Gs ↑ cAMP (striatal direct pathway); D2 is Gi (indirect pathway)",
      "Bromocriptine — D2 agonist for prolactinoma",
    ],
    distinguishFrom: [
      "Dopamine D1 receptor — Gs ↑ cAMP; striatal direct pathway; less antipsychotic target",
      "Serotonin 5-HT2A receptor — co-target of atypical antipsychotics reducing EPS",
      "Dopamine — neurotransmitter ligand; Parkinson is deficiency of dopamine, not the receptor",
      "Dopamine at renal doses — low-dose dopamine activates D1 (dilation), not selective D2",
    ],
    pediatrics:
      "Antipsychotic-induced hyperprolactinemia can cause galactorrhea and menstrual irregularity in adolescents; tardive dyskinesia risk with prolonged D2 blockade.",
  },
  {
    id: "gaba-receptor",
    name: "GABA Receptor",
    etymology:
      "Gamma-aminobutyric acid + receptor = receiver — membrane proteins binding the inhibitory neurotransmitter GABA to mediate fast (GABA-A) or slow (GABA-B) CNS inhibition",
    aliases: [
      "gaba receptor",
      "gabaergic receptor",
      "gaba receptor family",
      "gamma-aminobutyric acid receptor",
      "gaba receptor subtypes",
      "inhibitory gaba receptor",
    ],
    type: "Signaling pathway",
    source:
      "Postsynaptic and presynaptic membranes at GABAergic synapses throughout CNS — cortex, thalamus, basal ganglia, cerebellum, spinal cord",
    receptor:
      "Two major classes: GABA-A — pentameric ligand-gated Cl⁻ channel (ionotropic); GABA-B — Gi/o-coupled metabotropic GPCR heterodimer (GABA-B1/GABA-B2)",
    function:
      "GABA binding inhibits neuronal excitability — GABA-A mediates fast phasic inhibition via Cl⁻ influx (hyperpolarization); GABA-B mediates slow tonic inhibition via Gi → ↓ cAMP, opens K⁺ channels, inhibits Ca²⁺ channels; together balance cortical and spinal excitability.",
    clinicalRelevance: [
      "Benzodiazepines and barbiturates — positive allosteric modulators of GABA-A → sedation, anxiolysis, anticonvulsant effect",
      "Baclofen — GABA-B agonist for spasticity",
      "Flumazenil — reverses benzodiazepine binding at GABA-A benzodiazepine site",
      "Vigabatrin inhibits GABA breakdown; tiagabine blocks GABA reuptake — ↑ synaptic GABA available for receptors",
      "Gabapentin/pregabalin — bind α2δ subunits; structurally GABA-related but do not bind GABA receptors",
      "Alcohol and neurosteroids — allosteric GABA-A modulators",
    ],
    boardsPearls: [
      "GABA receptors = GABA-A (ionotropic Cl⁻ channel) + GABA-B (metabotropic Gi)",
      "GABA-A: benzos ↑ opening frequency; barbiturates ↑ opening duration",
      "GABA-B: baclofen agonist; Gi-coupled slow inhibition",
      "vs gabapentin — does NOT bind GABA receptors despite name similarity",
      "vs glycine receptor — separate inhibitory Cl⁻ channel in spinal cord",
      "See GABA-A receptor entry for detailed benzodiazepine/barbiturate pharmacology",
    ],
    distinguishFrom: [
      "GABA-A receptor — ionotropic Cl⁻ channel subtype; benzodiazepine and barbiturate target",
      "GABA-B receptor — metabotropic Gi-coupled receptor; baclofen target",
      "GABA — neurotransmitter ligand synthesized from glutamate via GAD, not the receptor",
      "Glycine receptor — inhibitory Cl⁻ channel in spinal cord, not GABAergic",
      "Gabapentin — α2δ calcium channel ligand, not GABA receptor agonist",
      "Glutamate receptor — excitatory (NMDA, AMPA), opposite primary CNS role",
    ],
    pediatrics:
      "Neonatal GABA signaling is developmentally regulated (GABA can be depolarizing early); phenobarbital enhances GABA-A for neonatal seizures. Benzodiazepines cause pediatric respiratory depression via GABA-A potentiation.",
  },
  {
    id: "gaba-a-receptor",
    name: "GABA-A Receptor",
    etymology:
      "Gamma-aminobutyric acid + A = first GABA receptor class + receptor = receiver",
    aliases: [
      "gaba-a receptor",
      "gaba-a",
      "gabaa",
      "gabaa receptors",
      "gaba a receptor",
      "gaba-a ion channel",
      "gaba-a chloride channel",
      "gaba-a receptor channel",
      "type a gaba receptor",
      "gaba receptor",
    ],
    type: "Signaling pathway",
    source:
      "Postsynaptic membranes throughout the CNS — especially cortex, thalamus, limbic system, and spinal cord inhibitory synapses",
    receptor:
      "Pentameric ligand-gated Cl⁻ channel (ionotropic); GABA binding → Cl⁻ influx → hyperpolarization; modulated by benzodiazepine, barbiturate, and neurosteroid sites",
    function:
      "Primary fast inhibitory neurotransmission in the CNS; chloride influx hyperpolarizes postsynaptic neurons and raises firing threshold; benzodiazepines increase frequency of channel opening; barbiturates increase duration of opening and can directly gate the channel at high doses.",
    clinicalRelevance: [
      "Benzodiazepines (diazepam, lorazepam, midazolam) — bind benzodiazepine site on GABA-A → anxiolysis, sedation, anticonvulsant, muscle relaxation",
      "Barbiturates (phenobarbital, thiopental) — enhance GABA-A at barbiturate site → CNS depression; overdose risk with respiratory depression",
      "Flumazenil — competitive benzodiazepine antagonist at GABA-A benzodiazepine site",
      "Alcohol and neurosteroids — allosteric GABA-A modulators → CNS depression",
      "Alcohol/benzodiazepine withdrawal — ↓ GABA-A tone → seizures, autonomic hyperactivity",
    ],
    boardsPearls: [
      "GABA-A = Cl⁻ channel — benzos ↑ opening frequency; barbiturates ↑ opening duration",
      "GABA-A vs GABA-B: GABA-A is ionotropic (Cl⁻); GABA-B is metabotropic Gi (baclofen target)",
      "Flumazenil reverses benzodiazepine overdose — not barbiturates",
      "Barbiturate + benzo synergy — both enhance GABA-A → dangerous respiratory depression",
      "Phenobarbital used in neonatal seizures via GABA-A potentiation",
    ],
    distinguishFrom: [
      "GABA-B receptor — Gi-coupled metabotropic receptor; baclofen is agonist",
      "GABA — inhibitory neurotransmitter ligand synthesized from glutamate via GAD",
      "Glycine receptor — Cl⁻ channel inhibitory transmitter in spinal cord",
      "Nicotinic acetylcholine receptor — cation channel excitatory at NMJ, not GABAergic",
    ],
    pediatrics:
      "Neonatal GABAergic signaling is developmentally distinct (GABA can be depolarizing early); phenobarbital enhances GABA-A for neonatal seizures; benzodiazepines used cautiously in infants.",
  },
  {
    id: "gaba-b-receptor",
    name: "GABA-B Receptor",
    etymology:
      "Gamma-aminobutyric acid + B = second GABA receptor class + receptor = receiver — metabotropic Gi/o-coupled inhibitory receptor",
    aliases: [
      "gaba-b receptor",
      "gaba-b",
      "gabab",
      "gabab receptor",
      "gaba b receptor",
      "gaba-b receptor",
      "gaba-b1 receptor",
      "gaba-b2 receptor",
      "gaba-b heterodimer",
      "metabotropic gaba receptor",
      "type b gaba receptor",
    ],
    type: "Signaling pathway",
    source:
      "Presynaptic and postsynaptic membranes at GABAergic synapses — especially spinal cord, thalamus, and cortex; requires GABA-B1/GABA-B2 heterodimer for functional Gi/o coupling",
    receptor:
      "Metabotropic GPCR heterodimer (GABA-B1 + GABA-B2) coupled to Gi/o proteins — not an ion channel; GABA binding → Gi/o activation → ↓ adenylyl cyclase/cAMP, opens GIRK K⁺ channels, inhibits voltage-gated Ca²⁺ channels",
    function:
      "Mediates slow, prolonged inhibitory neurotransmission — presynaptic GABA-B activation ↓ Ca²⁺ influx and neurotransmitter release; postsynaptic GABA-B activation hyperpolarizes via K⁺ efflux; balances excitability in spinal motor pathways and corticothalamic circuits.",
    clinicalRelevance: [
      "Baclofen — selective GABA-B receptor agonist for spasticity (MS, spinal cord injury)",
      "Intrathecal baclofen pump for severe spasticity",
      "Baclofen withdrawal — seizures, autonomic instability if stopped abruptly",
      "vs benzodiazepines — benzos modulate GABA-A ionotropic receptors, not GABA-B",
      "GHB (γ-hydroxybutyrate) — acts at GABA-B receptors (abuse/toxicity)",
    ],
    boardsPearls: [
      "GABA-B = metabotropic Gi/o-coupled receptor heterodimer (GABA-B1/GABA-B2)",
      "Baclofen = GABA-B agonist → ↓ spasticity at spinal level",
      "GABA-A vs GABA-B: GABA-A is ionotropic Cl⁻ channel (benzos); GABA-B is slow Gi inhibition",
      "Presynaptic GABA-B ↓ Ca²⁺ → ↓ neurotransmitter release; postsynaptic GABA-B opens K⁺ channels",
      "vs gabapentin — binds α2δ Ca²⁺ channel subunit, NOT GABA-B receptor",
      "vs glycine receptor — separate inhibitory Cl⁻ channel in spinal cord",
      "Abrupt baclofen cessation → withdrawal seizures",
    ],
    distinguishFrom: [
      "GABA-A receptor — ionotropic pentameric Cl⁻ channel; benzodiazepine and barbiturate target",
      "GABA — neurotransmitter ligand, not the receptor",
      "Glycine receptor — inhibitory Cl⁻ channel in spinal cord; glycine is ligand",
      "Gabapentin/pregabalin — α2δ ligands; do not bind GABA receptors",
      "Glutamate receptors — excitatory (NMDA, AMPA), opposite primary role",
      "Muscarinic acetylcholine receptor — different Gi-coupled GPCR, not GABAergic",
    ],
    pediatrics:
      "Intrathecal baclofen used in children with severe cerebral palsy spasticity; GABA-B signaling is part of normal spinal inhibitory tone. Baclofen withdrawal is dangerous at any age.",
  },
  {
    id: "nmda-receptor",
    name: "NMDA Receptor",
    etymology:
      "N-methyl-D-aspartate = synthetic glutamate analog used to characterize this receptor subtype + receptor = receiver",
    aliases: [
      "nmda receptor",
      "nmda",
      "n-methyl-d-aspartate receptor",
      "n methyl d aspartate receptor",
      "nmda receptor channel",
      "nmda ion channel",
      "nmda glutamate receptor",
      "nmda-type glutamate receptor",
      "glutamate nmda receptor",
      "glutamate and nmda receptor",
      "glutamate-nmda receptor",
      "glutamate nmda receptor channel",
      "nmda glutamate receptor channel",
      "ionotropic glutamate receptor nmda",
      "nmdar",
      "nmda-r",
    ],
    type: "Signaling pathway",
    source:
      "Postsynaptic membranes at excitatory synapses throughout the CNS — especially hippocampus (CA1), cortex, and spinal cord; critical for synaptic plasticity and learning",
    receptor:
      "Tetrameric ligand-gated cation channel (ionotropic glutamate receptor); glutamate + glycine co-agonism required; voltage-dependent Mg²⁺ block in channel pore must be relieved by postsynaptic depolarization before Ca²⁺/Na⁺ influx — coincidence detector for LTP",
    function:
      "Mediates slow excitatory postsynaptic currents with substantial Ca²⁺ influx; essential for long-term potentiation (LTP), synaptic plasticity, learning, and memory; excessive or dysregulated activation causes excitotoxic neuronal injury.",
    clinicalRelevance: [
      "Memantine — uncompetitive NMDA open-channel blocker; reduces pathologic glutamate signaling in Alzheimer disease",
      "Ketamine and phencyclidine (PCP) — NMDA receptor antagonists → dissociative anesthesia, psychotomimetic effects",
      "Alcohol — chronic ethanol inhibits NMDA receptors → compensatory upregulation → withdrawal seizures and excitotoxicity on cessation",
      "Magnesium — physiologic voltage-dependent NMDA channel blocker; Mg²⁺ sulfate used in eclampsia (seizure prevention) and torsades",
      "Anti-NMDA receptor encephalitis — autoantibodies against NR1/NR2 subunits → psychiatric symptoms, seizures, dyskinesias, autonomic instability; ovarian teratoma association in young women",
      "Excitotoxicity in stroke and status epilepticus — excessive NMDA-mediated Ca²⁺ influx drives neuronal death",
      "Dextromethorphan — NMDA antagonist at high doses (toxicity concern in overdose)",
    ],
    boardsPearls: [
      "NMDA requires THREE conditions: glutamate + glycine + depolarization (Mg²⁺ unblock)",
      "NMDA = Ca²⁺ permeable ionotropic glutamate receptor — key to LTP and excitotoxicity",
      "Memantine — NMDA antagonist for moderate Alzheimer disease (with donepezil in advanced disease)",
      "Ketamine — NMDA antagonist; dissociative anesthetic; maintains sympathetic tone (useful in shock)",
      "Anti-NMDA encephalitis — psychosis → seizures → movement disorder; check for ovarian teratoma",
      "Alcohol withdrawal seizures — chronic NMDA inhibition → upregulation → unmasked excitotoxicity",
      "vs AMPA receptor — faster EPSC, less Ca²⁺; NMDA is coincidence detector for LTP",
      "vs GABA-A — excitatory cation influx (Ca²⁺/Na⁺) vs inhibitory Cl⁻ influx",
    ],
    distinguishFrom: [
      "AMPA receptor — fast ionotropic glutamate receptor; primary rapid EPSC; less Ca²⁺ permeability",
      "Kainate receptor — ionotropic glutamate receptor; less emphasized on Step 1 than NMDA/AMPA",
      "Metabotropic glutamate receptors (mGluR) — GPCR-linked; modulate synaptic transmission indirectly",
      "GABA-A receptor — inhibitory Cl⁻ channel; opposite effect on neuronal excitability",
      "Nicotinic acetylcholine receptor — cation channel at NMJ and autonomic ganglia; ACh not glutamate",
      "Glycine receptor — inhibitory Cl⁻ channel in spinal cord; glycine is co-agonist at NMDA but separate receptor elsewhere",
    ],
    pediatrics:
      "Anti-NMDA receptor encephalitis is a leading autoimmune encephalitis in children and young adults — psychiatric presentation, seizures, and dysautonomia; immunotherapy and tumor removal if teratoma present. Ketamine used for procedural sedation in pediatrics via NMDA antagonism.",
  },
  {
    id: "mu-opioid-receptor",
    name: "Mu Opioid Receptor",
    etymology:
      "Greek mu (μ) = morphine (MOR nomenclature) + opioid + receptor = receiver — primary receptor for morphine-like analgesia",
    aliases: [
      "mu opioid receptor",
      "mu-opioid receptor",
      "μ opioid receptor",
      "μ-opioid receptor",
      "mu receptor",
      "μ receptor",
      "μ",
      "mu",
      "mor",
      "mu or",
      "μor",
      "opioid mu receptor",
      "opioid μ receptor",
    ],
    type: "Signaling pathway",
    source:
      "Brain (periaqueductal gray, thalamus, limbic system), spinal cord dorsal horn, GI tract (myenteric plexus), and peripheral sensory neurons — Gi/Go-coupled GPCR",
    receptor:
      "Gi/Go-coupled GPCR → ↓ adenylyl cyclase → ↓ cAMP → ↓ neurotransmitter release; opens K⁺ channels and closes Ca²⁺ channels → hyperpolarization and analgesia",
    function:
      "Primary mediator of opioid analgesia, euphoria, sedation, respiratory depression, miosis, and constipation; activation in PAG and spinal cord inhibits pain transmission; supraspinal and peripheral analgesic effects.",
    clinicalRelevance: [
      "Morphine, fentanyl, oxycodone, hydromorphone — full μ agonists for analgesia",
      "Buprenorphine — partial μ agonist with high receptor affinity; ceiling on respiratory depression",
      "Naloxone/naltrexone — μ (and other opioid) receptor antagonists; naloxone reverses overdose",
      "Methadone — full μ agonist for analgesia and opioid use disorder maintenance",
      "Codeine — prodrug requiring CYP2D6 conversion to morphine (μ agonism)",
      "Loperamide — peripheral μ agonist in gut; minimal CNS penetration at standard doses",
    ],
    boardsPearls: [
      "μ receptor = main opioid analgesia and respiratory depression target",
      "Opioid toxidrome: miosis + ↓ respirations + altered mental status → naloxone",
      "PAG μ-receptor activation → descending analgesia to spinal cord",
      "Buprenorphine partial agonist — hard to reverse fully with naloxone due to high affinity",
      "vs κ receptor — κ agonism more dysphoria/spinal analgesia; μ dominates classic opioid effects",
      "vs δ receptor — modulatory analgesia and mood; less primary for morphine effects",
      "Physical dependence and withdrawal reflect μ-receptor adaptation in CNS and locus coeruleus",
    ],
    distinguishFrom: [
      "Kappa opioid receptor — Gi-coupled; dysphoria, spinal analgesia, psychotomimetic at high dose",
      "Delta opioid receptor — modulatory analgesia and emotional processing",
      "NMDA receptor — glutamate receptor; ketamine antagonist, not opioid",
      "GABA-A receptor — inhibitory chloride channel; benzodiazepine target",
      "COX enzymes — NSAID target for prostaglandin-mediated pain, not opioid receptors",
      "Substance P / NK1 receptor — pain transmission neuropeptide, not opioid pathway",
    ],
    pediatrics:
      "Neonatal abstinence syndrome from maternal μ-agonist exposure (heroin, methadone, buprenorphine); codeine contraindicated in children after tonsillectomy (ultra-rapid CYP2D6 → toxic morphine levels).",
  },
  {
    id: "delta-opioid-receptor",
    name: "Delta Opioid Receptor",
    etymology:
      "Greek delta (δ) = fourth letter + opioid + receptor = receiver — DOR-class Gi-coupled GPCR modulating analgesia, mood, and autonomic tone; enkephalins are primary endogenous ligands",
    aliases: [
      "delta opioid receptor",
      "delta-opioid receptor",
      "δ opioid receptor",
      "δ-opioid receptor",
      "delta receptor",
      "δ receptor",
      "δ",
      "delta",
      "dor",
      "δor",
      "opioid delta receptor",
      "opioid δ receptor",
    ],
    type: "Signaling pathway",
    source:
      "CNS — olfactory bulb, cortex, limbic structures, spinal cord dorsal horn, and peripheral sensory neurons; Gi/Go-coupled GPCR co-expressed with μ and κ receptors",
    receptor:
      "Gi/Go-coupled GPCR → ↓ adenylyl cyclase → ↓ cAMP → ↓ neurotransmitter release; opens K⁺ channels and closes voltage-gated Ca²⁺ channels → neuronal hyperpolarization",
    function:
      "Modulates nociception (especially chronic and inflammatory pain), emotional/affective processing, and stress responses; enkephalins (Met-enkephalin, Leu-enkephalin) are primary endogenous agonists; contributes to opioid analgesia and mood effects alongside μ receptors.",
    clinicalRelevance: [
      "Enkephalins — endogenous δ (and μ) opioid peptide agonists derived from proenkephalin",
      "Exogenous opioids (morphine, fentanyl) have variable δ activity but μ agonism dominates clinical analgesia",
      "δ agonism explored for antidepressant and anxiolytic effects without full μ respiratory depression (research context)",
      "Naloxone/naltrexone — nonselective opioid antagonists block δ along with μ and κ",
      "Analgesic synergy — combined μ and δ activation may enhance pain relief in some models",
    ],
    boardsPearls: [
      "δ receptor — enkephalin-preferring opioid GPCR; modulatory analgesia and mood",
      "Gi-coupled like μ and κ — ↓ cAMP, hyperpolarization, ↓ pain transmission",
      "vs μ receptor — μ mediates primary morphine analgesia, respiratory depression, and euphoria",
      "vs κ receptor — κ more dysphoria/diuresis; δ more mood and enkephalin-linked modulation",
      "Endogenous enkephalins — δ and μ ligands from proenkephalin",
      "Naloxone blocks classical opioid GPCRs including δ — not primary target in overdose (μ-driven resp depression)",
    ],
    distinguishFrom: [
      "Mu opioid receptor — primary morphine analgesia, respiratory depression, and euphoria",
      "Kappa opioid receptor — dysphoria, spinal analgesia, diuresis; dynorphin-preferring",
      "Sigma receptor — atypical binding site; not a classical opioid GPCR; naloxone-insensitive",
      "Enkephalin — endogenous peptide ligand, not the receptor",
      "NMDA receptor — glutamate ion channel; ketamine antagonist",
      "GABA-A receptor — chloride channel; benzodiazepine target",
    ],
    pediatrics:
      "δ-opioid biology is present from fetal development; clinical opioid toxicity in children still reflects predominantly μ-receptor agonism (respiratory depression, miosis). Enkephalinergic tone participates in stress and pain modulation in neonates.",
  },
  {
    id: "sigma-opioid-receptor",
    name: "Sigma Receptor",
    etymology:
      "Greek sigma (σ) = summation sign + receptor = receiver — originally classified as opioid receptor type 3; now recognized as distinct non-opioid binding sites (σ1 and σ2) not coupled to classic Gi opioid GPCR signaling",
    aliases: [
      "sigma receptor",
      "σ receptor",
      "σ",
      "sigma",
      "sigma opioid receptor",
      "σ opioid receptor",
      "σ-opioid receptor",
      "sigma-1 receptor",
      "σ1 receptor",
      "sigma 1 receptor",
      "sigma 2 receptor",
      "σ2 receptor",
      "opioid sigma receptor",
      "opioid σ receptor",
    ],
    type: "Signaling pathway",
    source:
      "σ1 — endoplasmic reticulum/mitochondria-associated chaperone-regulated binding site (SIGMAR1); σ2 — distinct transmembrane protein; expressed in CNS, immune cells, and peripheral tissues — not a Gi-coupled opioid GPCR",
    receptor:
      "Atypical ligand-regulated binding sites — modulate Ca²⁺ signaling, ion channel function, and neurotransmitter release; structurally and pharmacologically distinct from μ, δ, and κ opioid GPCRs",
    function:
      "Modulates NMDA glutamate signaling, dopamine release, and cellular stress responses; σ1 agonism linked to neuroprotection and psychotomimetic effects at high doses; does not mediate classic opioid analgesia or naloxone-reversible respiratory depression.",
    clinicalRelevance: [
      "Pentazocine — κ-agonist with σ-agonist activity → psychotomimetic/dysphoric effects at higher doses",
      "Haloperidol metabolite and atypical antipsychotics — σ receptor affinity contributes to extrapyramidal and metabolic side-effect profiles",
      "Dextromethorphan — NMDA antagonist with σ1 activity at high doses",
      "Cocaine and methamphetamine — interact with σ receptors (addiction pharmacology)",
      "Naloxone — does not reliably antagonize σ-mediated effects; reverses μ-driven opioid overdose",
      "DTZ (ditolylguanidine) — prototypical σ ligand (research tool)",
    ],
    boardsPearls: [
      "σ receptor — NOT a true classical opioid GPCR despite historical 'opioid receptor' label",
      "μ, δ, κ = Gi-coupled opioid GPCRs; σ = separate atypical site (σ1, σ2)",
      "Pentazocine psychotomimetic effects — κ + σ activity, not pure μ agonism",
      "Naloxone reverses μ-opioid overdose — does not explain σ-mediated psychotomimesis",
      "vs μ receptor — μ mediates morphine analgesia and respiratory depression",
      "vs κ receptor — κ is true opioid GPCR; σ is pharmacologically distinct",
      "σ1 chaperone activity at ER-mitochondria interface — cellular stress modulation",
    ],
    distinguishFrom: [
      "Mu opioid receptor — Gi-coupled GPCR; morphine analgesia; naloxone-reversible overdose",
      "Delta opioid receptor — Gi-coupled enkephalin-preferring opioid GPCR",
      "Kappa opioid receptor — Gi-coupled dynorphin-preferring opioid GPCR; dysphoria",
      "NMDA receptor — ionotropic glutamate receptor; σ modulates but is not NMDA",
      "Naloxone — opioid GPCR antagonist; poor σ antagonist",
      "Pentazocine — mixed κ agonist + σ activity drug, not the receptor itself",
    ],
    pediatrics:
      "Pediatric opioid overdose management targets μ-receptor reversal with naloxone; σ-mediated psychotomimetic effects from mixed agonists (e.g., pentazocine) are not the primary neonatal abstinence or respiratory depression mechanism.",
  },
  {
    id: "aflatoxin",
    name: "Aflatoxin",
    etymology: "Aspergillus flavus toxin — a = Aspergillus + flavus = yellow + toxin",
    aliases: [
      "aflatoxin",
      "aflatoxin b1",
      "afb1",
    ],
    type: "Metabolite",
    source:
      "Mycotoxin produced by Aspergillus flavus and Aspergillus parasiticus contaminating stored grains, peanuts, and corn in hot, humid climates",
    receptor:
      "Metabolized to epoxide that forms DNA adducts (especially TP53 codon 249 mutation in hepatocytes)",
    function:
      "Potent hepatocarcinogen — no physiologic function; causes mutagenic injury to hepatocytes and synergizes with chronic hepatitis B for hepatocellular carcinoma development.",
    clinicalRelevance: [
      "Major environmental risk factor for hepatocellular carcinoma in sub-Saharan Africa and Asia",
      "Synergistic with chronic HBV infection for HCC",
      "Contamination of food supply in resource-limited settings with poor storage",
      "Acute aflatoxicosis — high-dose ingestion causes acute liver failure (outbreaks)",
    ],
    boardsPearls: [
      "Aflatoxin (Aspergillus) + HBV → hepatocellular carcinoma in endemic regions",
      "TP53 mutation classic association with aflatoxin exposure",
      "vs alcohol — both cause liver disease but aflatoxin is mycotoxin carcinogen",
      "HCC risk factors: cirrhosis, HBV, HCV, aflatoxin, hemochromatosis, alcohol",
    ],
    distinguishFrom: [
      "Alcohol — metabolic hepatotoxin, not fungal mycotoxin",
      "Cyclophosphamide metabolites — bladder carcinogen, not liver mycotoxin",
      "Aromatic amines — bladder/urothelial carcinogen in dye workers",
    ],
    pediatrics:
      "Children in endemic areas exposed via contaminated food; HCC from aflatoxin + HBV typically manifests in adulthood but exposure begins in childhood.",
  },
  {
    id: "tetrodotoxin",
    name: "Tetrodotoxin",
    etymology:
      "Tetra- = four + odo- = tooth + toxin — named for pufferfish (Tetraodontidae) whose ovaries/liver concentrate this potent neurotoxin",
    aliases: [
      "tetrodotoxin",
      "ttx",
      "pufferfish toxin",
      "fugu toxin",
      "tetraodontoxin",
    ],
    type: "Metabolite",
    source:
      "Marine neurotoxin concentrated in pufferfish (fugu) ovaries/liver; also produced by certain bacteria (Vibrio, Pseudomonas) symbiotic with marine animals; found in blue-ringed octopus salivary glands",
    receptor:
      "Voltage-gated Na⁺ channel (site 1) — binds extracellular pore from outside; physically blocks ion permeation",
    function:
      "No physiologic function — potent neurotoxin that prevents voltage-gated Na⁺ channel opening → abolishes action potential generation and propagation in nerves and muscle.",
    mnemonic:
      "TTX and Saxitoxin both block Na⁺ channels (close the pore) — vs Ciguatoxin/Batrachotoxin that force channels open",
    clinicalRelevance: [
      "Pufferfish (fugu) poisoning — perioral numbness, ascending paralysis, respiratory failure; no antidote — supportive care",
      "Blue-ringed octopus envenomation — TTX in saliva causes rapid paralysis",
      "Research tool to selectively block Na⁺ channels and study action potential physiology",
      "Local anesthetics and antiarrhythmics also target voltage-gated Na⁺ channels (different binding site/mechanism)",
    ],
    boardsPearls: [
      "TTX blocks voltage-gated Na⁺ channels → no action potentials → paralysis",
      "Pufferfish poisoning — numbness, weakness, respiratory arrest; fugu prepared by licensed chefs in Japan",
      "vs saxitoxin — both block Na⁺ channels; saxitoxin from shellfish/red tide",
      "vs ciguatoxin/batrachotoxin — those open/persistently activate Na⁺ channels, TTX blocks them",
      "vs local anesthetics — both inhibit Na⁺ channels; TTX binds site 1 externally",
      "Tetrodotoxin is heat-stable — cooking does not reliably detoxify improperly prepared fugu",
    ],
    distinguishFrom: [
      "Saxitoxin — dinoflagellate toxin; also blocks Na⁺ channels; paralytic shellfish poisoning",
      "Ciguatoxin — opens Na⁺ channels; ciguatera fish poisoning from reef fish",
      "Batrachotoxin — irreversibly opens Na⁺ channels; poison dart frog toxin",
      "Local anesthetic — reversible Na⁺ channel block for analgesia",
      "Tubocurarine — nicotinic ACh receptor blocker at NMJ, not Na⁺ channel toxin",
      "Botulinum toxin — blocks ACh release presynaptically, not Na⁺ channel blockade",
    ],
    pediatrics:
      "Pediatric fugu or seafood toxin exposure is rare outside endemic regions; TTX poisoning management is supportive ventilation regardless of age.",
  },
  {
    id: "saxitoxin",
    name: "Saxitoxin",
    etymology:
      "Named for Saxidomus giganteus (butter clam) + toxin — dinoflagellate-derived neurotoxin causing paralytic shellfish poisoning",
    aliases: [
      "saxitoxin",
      "stx",
      "paralytic shellfish poison",
      "paralytic shellfish poisoning toxin",
      "red tide toxin",
      "psp toxin",
    ],
    type: "Metabolite",
    source:
      "Neurotoxin produced by marine dinoflagellates (Alexandrium, Gymnodinium, Pyrodinium) during algal blooms (red tide) — accumulates in filter-feeding shellfish (mussels, clams, oysters)",
    receptor:
      "Voltage-gated Na⁺ channel (site 1) — binds extracellularly like tetrodotoxin; blocks Na⁺ permeation and action potential generation",
    function:
      "No physiologic function — blocks neuronal and muscle voltage-gated Na⁺ channels → prevents depolarization and causes flaccid paralysis at high doses.",
    mnemonic:
      "Saxitoxin + TTX = Na⁺ channel blockers (shellfish/red tide vs pufferfish)",
    clinicalRelevance: [
      "Paralytic shellfish poisoning (PSP) — ingestion of contaminated shellfish → perioral tingling, ataxia, ascending paralysis, respiratory failure",
      "Red tide algal blooms — public health shellfish harvesting bans when saxitoxin detected",
      "Rapid onset within hours of shellfish ingestion — severity dose-dependent",
      "Supportive care — mechanical ventilation for respiratory paralysis; no specific antidote",
    ],
    boardsPearls: [
      "Saxitoxin blocks voltage-gated Na⁺ channels — same general mechanism as tetrodotoxin (site 1)",
      "Paralytic shellfish poisoning — dinoflagellate bloom → shellfish accumulate toxin",
      "Red tide → avoid shellfish; tingling lips → ascending paralysis",
      "vs ciguatoxin — ciguatoxin opens Na⁺ channels; saxitoxin blocks them",
      "vs botulism — botulinum blocks ACh release; saxitoxin blocks Na⁺ channels",
      "Heat-stable toxin — cooking shellfish does not reliably detoxify",
    ],
    distinguishFrom: [
      "Tetrodotoxin — pufferfish toxin; also blocks Na⁺ channels at site 1",
      "Ciguatoxin — reef fish toxin that opens Na⁺ channels; ciguatera not paralytic shellfish poisoning",
      "Brevetoxin — different dinoflagellate toxin (Karenia); neurotoxic shellfish poisoning, not classic PSP saxitoxin",
      "Botulinum toxin — presynaptic ACh release blockade, not Na⁺ channel pore block",
      "Scombroid poisoning — histamine from spoiled fish, not saxitoxin Na⁺ channel blockade",
    ],
    pediatrics:
      "Children are susceptible to paralytic shellfish poisoning from contaminated seafood; smaller body mass may worsen toxicity — supportive respiratory care is critical.",
  },
  {
    id: "ciguatoxin",
    name: "Ciguatoxin",
    etymology:
      "Spanish cigua = sea snail + toxin — marine toxin bioaccumulated in tropical reef carnivorous fish causing ciguatera poisoning",
    aliases: [
      "ciguatoxin",
      "ctx",
      "ciguatera toxin",
      "reef fish toxin",
    ],
    type: "Metabolite",
    source:
      "Lipophilic polyether neurotoxin produced by marine dinoflagellates (Gambierdiscus toxicus) growing on reef algae — bioaccumulates up the food chain in large tropical reef fish (barracuda, grouper, snapper, moray eel)",
    receptor:
      "Voltage-gated Na⁺ channel — binds and keeps channels open or shifts activation to more negative potentials → persistent Na⁺ influx and depolarization",
    function:
      "No physiologic function — causes sustained opening of voltage-gated Na⁺ channels → membrane depolarization, repetitive firing, and eventual inactivation exhaustion → neurologic and cardiovascular toxicity.",
    mnemonic:
      "Ciguatoxin + Batrachotoxin open Na⁺ channels — vs TTX/Saxitoxin that block (close) them",
    clinicalRelevance: [
      "Ciguatera fish poisoning — ingestion of large reef carnivorous fish in Caribbean/Indo-Pacific → GI symptoms plus neurologic toxicity",
      "Classic symptoms — reversal of hot/cold sensation (temperature dysesthesia), perioral paresthesias, pruritus, bradycardia, hypotension",
      "Chronic fatigue and neurologic symptoms may persist weeks to months",
      "No antidote — supportive care; mannitol historically used but evidence mixed",
      "Avoid large apex reef predators — toxin concentrates with fish size and trophic level",
    ],
    boardsPearls: [
      "Ciguatoxin opens/activates voltage-gated Na⁺ channels — opposite of TTX/saxitoxin blockade",
      "Ciguatera — reef fish (barracuda, grouper) → GI + neurologic; hot-cold reversal pathognomonic",
      "Gambierdiscus dinoflagellate on algae → bioaccumulates in fish",
      "vs saxitoxin — saxitoxin blocks Na⁺; ciguatoxin persistently opens Na⁺",
      "vs scombroid — histamine fish poisoning, not Na⁺ channel toxin",
      "Lipophilic toxin — not destroyed by cooking",
    ],
    distinguishFrom: [
      "Tetrodotoxin — blocks Na⁺ channels; pufferfish not reef fish ciguatera",
      "Saxitoxin — shellfish PSP toxin; blocks Na⁺ channels",
      "Batrachotoxin — poison dart frog toxin; also opens Na⁺ channels irreversibly",
      "Scombroid poisoning — histamine from improperly stored fish (tuna, mahi-mahi)",
      "Mercury toxicity — metal bioaccumulation in fish; neurologic but different mechanism",
      "Shellfish allergy — IgE-mediated, not ciguatoxin channel effect",
    ],
    pediatrics:
      "Children traveling to tropical regions may be exposed via reef fish consumption; ciguatera causes similar temperature dysesthesia and GI-neurologic syndrome across ages.",
  },
  {
    id: "batrachotoxin",
    name: "Batrachotoxin",
    etymology:
      "Greek batrachos = frog + toxin — extremely potent steroidal alkaloid neurotoxin from poison dart frogs (Phyllobates genus)",
    aliases: [
      "batrachotoxin",
      "btx",
      "poison dart frog toxin",
      "phyllobates toxin",
    ],
    type: "Metabolite",
    source:
      "Steroidal alkaloid neurotoxin found in skin of poison dart frogs (Phyllobates terribilis, P. aurotaenia); also in feathers of some New Guinea birds (Pitohui, Ifrita); frogs may sequester toxin from dietary arthropods (Choresine beetles)",
    receptor:
      "Voltage-gated Na⁺ channel — irreversibly binds and keeps channels open at resting membrane potential → persistent depolarization",
    function:
      "No physiologic function — one of the most potent natural Na⁺ channel activators; prevents channel inactivation → sustained depolarization, nerve/muscle inexcitability from inactivation block, and fatal arrhythmias or paralysis.",
    mnemonic:
      "Batrachotoxin (frog) + Ciguatoxin (fish) = Na⁺ channel openers; TTX + Saxitoxin = Na⁺ blockers",
    clinicalRelevance: [
      "Poison dart frog toxicity — indigenous use of frog secretions on blow darts; minute amounts lethal",
      "Mechanism opposite to tetrodotoxin — opens rather than blocks Na⁺ channels",
      "Research tool to study Na⁺ channel gating and inactivation",
      "Cardiotoxic — ventricular arrhythmias from persistent cardiac Na⁺ current",
    ],
    boardsPearls: [
      "Batrachotoxin irreversibly opens voltage-gated Na⁺ channels → persistent depolarization",
      "Poison dart frogs (Phyllobates) — one of most toxic land animals",
      "vs tetrodotoxin/saxitoxin — those block Na⁺ pores; batrachotoxin forces channels open",
      "vs ciguatoxin — both activate Na⁺ channels; batrachotoxin from frogs, ciguatoxin from reef fish",
      "Channel inactivation exhaustion → paralysis despite initial depolarization",
      "Extremely potent — microgram quantities can be lethal",
    ],
    distinguishFrom: [
      "Tetrodotoxin — blocks Na⁺ channels; pufferfish toxin",
      "Saxitoxin — blocks Na⁺ channels; shellfish PSP",
      "Ciguatoxin — reef fish toxin opening Na⁺ channels; ciguatera syndrome",
      "Ouabain — blocks Na⁺/K⁺-ATPase, not voltage-gated Na⁺ channel gating",
      "Veratridine — plant alkaloid that also activates Na⁺ channels; less potent research context",
      "Botulinum toxin — presynaptic ACh blockade, unrelated Na⁺ channel mechanism",
    ],
    pediatrics:
      "Accidental exposure outside endemic regions is exceedingly rare; Na⁺ channel opener toxicity would present with rapid neurologic and cardiac dysfunction requiring supportive care.",
  },
  {
    id: "glucagon",
    name: "Glucagon",
    etymology: "Greek glykys = sweet + agō = leading (toward glucose) + -in = protein suffix",
    aliases: [
      "glucagon",
      "pancreatic glucagon",
      "hyperglycemic factor",
    ],
    type: "Peptide hormone",
    source:
      "Secreted by pancreatic islet α cells; proglucagon also processed to GLP-1 in intestinal L cells",
    receptor:
      "Glucagon receptor (Gs-coupled GPCR on hepatocytes) → ↑ cAMP → activation of glycogen phosphorylase and gluconeogenic enzymes",
    function:
      "Primary counter-regulatory hormone to insulin — raises blood glucose via hepatic glycogenolysis and gluconeogenesis; also lipolytic in adipose tissue at high levels.",
    clinicalRelevance: [
      "Type 1 diabetes — loss of glucagon counter-regulation worsens hypoglycemia unawareness",
      "Glucagon injection treats severe hypoglycemia when IV access limited",
      "Glucagon bypasses β-receptor blockade in refractory anaphylaxis on β-blockers",
      "Glucagonoma — pancreatic α-cell tumor with necrolytic migratory erythema, diabetes, weight loss",
      "Excess glucagon suppressed by insulin and somatostatin from δ cells",
    ],
    boardsPearls: [
      "α cells secrete glucagon; β cells secrete insulin",
      "Glucagon → ↑ cAMP in liver → glycogenolysis + gluconeogenesis → ↑ glucose",
      "Insulin ↓ glucagon secretion (intra-islet paracrine regulation)",
      "Glucagonoma — rash (necrolytic migratory erythema) + hyperglycemia + anemia",
      "Give glucagon for hypoglycemia or β-blocker overdose anaphylaxis",
      "GLP-1 from L cells is separate incretin product of proglucagon gene",
    ],
    distinguishFrom: [
      "Insulin — lowers glucose; β-cell product",
      "GLP-1 — incretin from intestinal L cells; ↑ insulin, ↓ glucagon",
      "Epinephrine — counter-regulatory catecholamine in hypoglycemia, not pancreatic α-cell hormone",
      "Cortisol and GH — other counter-regulatory hormones with slower onset",
    ],
    pediatrics:
      "Neonates rely on glycogen stores at birth; glucagon response immature in infants — hypoglycemia management emphasizes glucose infusion.",
  },
  {
    id: "somatostatin",
    name: "Somatostatin",
    etymology: "Greek soma = body + statos = standing still + -in = protein suffix",
    aliases: [
      "somatostatin",
      "somatotropin release-inhibiting factor",
      "somatotropin release inhibiting factor",
      "growth hormone inhibiting hormone",
      "growth hormone-inhibiting hormone",
      "sst",
    ],
    type: "Peptide hormone",
    source:
      "Pancreatic islet δ cells, hypothalamic neurons (inhibit GH release), gastric/intestinal D cells, and other neuroendocrine tissues",
    receptor:
      "Somatostatin receptors (SSTR1–5; Gi-coupled) → ↓ cAMP and ↓ Ca²⁺ → inhibited hormone secretion",
    function:
      "Universal inhibitory peptide — suppresses secretion of growth hormone, TSH, glucagon, insulin, gastrin, VIP, and GI secretions; slows gastric emptying and intestinal motility.",
    clinicalRelevance: [
      "Octreotide/lanreotide — somatostatin analogs for carcinoid syndrome, VIPoma, variceal bleeding prophylaxis",
      "Treats secretory diarrhea from neuroendocrine tumors",
      "Inhibits insulin and glucagon — can worsen diabetes or cause hyperglycemia with octreotide",
      "Hypothalamic somatostatin inhibits GH — analog to continuous GnRH suppressing gonadotropins",
    ],
    boardsPearls: [
      "δ cells of pancreatic islets secrete somatostatin",
      "Inhibits GH, TSH, insulin, glucagon, gastrin, VIP",
      "Octreotide = somatostatin analog for carcinoid flush/diarrhea and VIPoma watery diarrhea",
      "Paracrine inhibition of neighboring α and β cells within islet",
      "vs dopamine — also inhibits GH but via different receptor (used in acromegaly adjunct)",
    ],
    distinguishFrom: [
      "Octreotide — synthetic somatostatin analog with longer half-life, not endogenous hormone",
      "Dopamine agonists — inhibit GH via D2 receptors (cabergoline/bromocriptine)",
      "Insulin — lowers glucose; somatostatin inhibits insulin release",
      "Gastrin — stimulates acid secretion; somatostatin inhibits gastrin",
    ],
    pediatrics:
      "Octreotide used in neonatal hyperinsulinism and chylothorax in specialized pediatric settings; somatostatin physiology same across ages.",
  },
  {
    id: "vasoactive-intestinal-peptide",
    name: "Vasoactive Intestinal Peptide (VIP)",
    etymology: "Latin vas = vessel + activus = active + Latin intestinum = intestine + peptos = digested",
    aliases: [
      "vasoactive intestinal peptide",
      "vasoactive peptide",
      "vip",
      "vip hormone",
    ],
    type: "Peptide hormone",
    source:
      "Parasympathetic neurons and VIPergic enteric neurons in GI tract; also pancreatic islet and adrenal medulla; overproduced by VIPoma (pancreatic neuroendocrine tumor)",
    receptor:
      "VIP receptors VPAC1/VPAC2 (Gs-coupled) → ↑ cAMP → smooth muscle relaxation and epithelial chloride/water secretion",
    function:
      "Potent vasodilation; relaxes GI smooth muscle (including lower esophageal sphincter); stimulates intestinal and pancreatic bicarbonate-rich fluid secretion — major mediator of secretory diarrhea when pathologically elevated.",
    clinicalRelevance: [
      "VIPoma — pancreatic NET secreting excess VIP → WDHA syndrome; see dedicated condition entries",
      "Achalasia — loss of inhibitory myenteric neurons (NO/VIP) → failed LES relaxation",
      "Octreotide/lanreotide suppress VIP secretion in VIPoma and secretory diarrhea",
      "Contributes to vasodilatory flushing in some neuroendocrine syndromes",
    ],
    boardsPearls: [
      "VIP = vasoactive intestinal peptide — secretory diarrhea + hypokalemia → think VIPoma",
      "WDHA syndrome: Watery Diarrhea, Hypokalemia, Achlorhydria — see dedicated condition entry",
      "VIP relaxes LES — achalasia involves loss of NO/VIP inhibitory neurons",
      "Octreotide = somatostatin analog treats VIPoma diarrhea",
      "Secretory diarrhea (VIP, cholera) — high-volume, persists with fasting; vs osmotic diarrhea",
      "vs gastrinoma — peptic ulcers and acid hypersecretion, not WDHA secretory pattern",
    ],
    distinguishFrom: [
      "Somatostatin — inhibits VIP and other secretions; octreotide is its analog",
      "Cholera toxin — ADP-ribosylates Gs in enterocytes → secretory diarrhea without VIPoma",
      "Gastrin — stimulates acid secretion; gastrinoma causes ulcers not WDHA",
      "Serotonin/carcinoid — flushing and diarrhea; elevated 5-HIAA, not VIP",
      "Acetylcholine — parasympathetic muscarinic effects overlap but VIP is non-cholinergic co-transmitter in some pathways",
    ],
    pediatrics:
      "VIPoma is rare in children but occurs in MEN1 kindreds; secretory diarrhea with dehydration and hypokalemia requires aggressive fluids and electrolyte replacement. Achalasia physiology (loss of inhibitory neurons) applies across ages.",
  },
  {
    id: "hepcidin",
    name: "Hepcidin",
    etymology: "Greek hepar = liver + Latin caedere = to cut (hepcidin was first identified as liver-derived antimicrobial peptide)",
    aliases: [
      "hepcidin",
      "hamp",
      "hepcidin antimicrobial peptide",
      "liver iron regulatory hormone",
      "iron regulatory hormone",
    ],
    type: "Peptide hormone",
    source:
      "Synthesized mainly by hepatocytes; gene HAMP; production stimulated by iron loading and IL-6/inflammation, suppressed by iron deficiency and hypoxia (via erythropoietin-driven pathways)",
    receptor:
      "Binds ferroportin (iron export channel) on enterocytes and macrophages → ferroportin internalization and degradation → ↓ intestinal iron absorption and ↓ macrophage iron release",
    function:
      "Master regulator of systemic iron homeostasis — ↑ hepcidin restricts iron entry into plasma; ↓ hepcidin permits iron absorption and recycling to meet erythropoietic demand.",
    mnemonic: "Hepcidin holds iron hostage — blocks ferroportin export",
    clinicalRelevance: [
      "Anemia of chronic disease — IL-6 ↑ hepcidin → iron sequestered in macrophages, ↓ serum iron and TIBC, ↑ ferritin",
      "Hereditary hemochromatosis — HFE and related defects → inappropriately low hepcidin → ↑ iron absorption and overload",
      "Juvenile hemochromatosis — HAMP (hepcidin) or HJV mutations → severe hepcidin deficiency and early iron overload",
      "Iron deficiency anemia — low hepcidin allows compensatory ↑ intestinal iron absorption",
    ],
    boardsPearls: [
      "Hepcidin ↓ ferroportin → ↓ iron export from gut and macrophages",
      "IL-6 → ↑ hepcidin → anemia of chronic disease (high ferritin, low iron, low TIBC)",
      "Iron deficiency → ↓ hepcidin → ↑ absorption",
      "HFE hemochromatosis → relative hepcidin deficiency → ↑ transferrin saturation and ferritin",
      "HAMP mutation → juvenile hemochromatosis with severe cardiomyopathy",
      "vs transferrin — iron transport protein, not regulatory hormone",
    ],
    distinguishFrom: [
      "Ferroportin — iron export channel degraded by hepcidin, not the hormone itself",
      "Transferrin — plasma iron carrier; TIBC reflects transferrin availability",
      "Ferritin — intracellular iron storage protein; ↑ in inflammation and iron overload",
      "Erythropoietin — stimulates erythropoiesis; hypoxia suppresses hepcidin indirectly to provide iron",
      "IL-6 — upstream cytokine inducing hepcidin in inflammation, not the iron effector itself",
    ],
    pediatrics:
      "Neonatal hemochromatosis is a distinct fulminant syndrome unrelated to HFE hepcidin regulation; juvenile hemochromatosis from HAMP/HJV presents in teens with heart failure and hypogonadism.",
  },
  {
    id: "secretin",
    name: "Secretin",
    etymology: "Latin secretio = separation/secretion + -in = protein suffix",
    aliases: [
      "secretin",
      "intestinal secretin",
      "duodenal secretin",
    ],
    type: "Peptide hormone",
    source:
      "S cells in duodenal and proximal jejunal mucosa (enteroendocrine cells in crypts of Lieberkühn — see crypt entry)",
    receptor:
      "Secretin receptor (Gs-coupled GPCR on pancreatic ductal cells and biliary epithelium) → ↑ cAMP → bicarbonate-rich fluid secretion",
    function:
      "Classic enterogastrone — released when acidic gastric chyme enters duodenum → stimulates bicarbonate-rich pancreatic duct secretion and bile flow to neutralize duodenal pH; inhibits gastric acid secretion and gastric motility.",
    clinicalRelevance: [
      "Secretin stimulation test — IV secretin normally ↓ gastrin; gastrinoma shows paradoxical ↑ gastrin (diagnostic)",
      "Zollinger-Ellison syndrome (gastrinoma) — secretin test distinguishes from other hypergastrinemia",
      "Part of duodenal hormonal response to acid and fat alongside CCK",
      "Recombinant secretin historically used in pancreatic function testing",
    ],
    boardsPearls: [
      "Secretin released by duodenal S cells in response to H⁺ (acidic chyme)",
      "Secretin → pancreatic bicarbonate (neutralizes acid) + bile secretion",
      "Secretin ↓ gastric acid secretion — enterogastrone",
      "Secretin stimulation test: gastrinoma → paradoxical ↑ gastrin",
      "vs CCK — CCK responds to fats/amino acids; stimulates enzymes and gallbladder contraction",
      "Acid in duodenum → secretin → bicarbonate; fat/protein → CCK → enzymes",
    ],
    distinguishFrom: [
      "CCK — stimulated by fats and amino acids; pancreatic enzymes and gallbladder contraction, not primary bicarbonate response",
      "Gastrin — stimulates acid; secretin inhibits acid and is used diagnostically for gastrinoma",
      "Somatostatin — inhibits secretin and other GI hormones",
      "GIP (K cells) — glucose-dependent insulinotropic peptide; responds to fat and carbohydrate",
    ],
    pediatrics:
      "Cystic fibrosis impairs pancreatic bicarbonate secretion despite secretin signaling — thick mucus blocks ducts; presents with steatorrhea and failure to thrive.",
  },
  {
    id: "cholecystokinin",
    name: "Cholecystokinin",
    etymology: "Greek chole = bile + kystis = bladder + kinēsis = movement + -in = protein suffix",
    aliases: [
      "cholecystokinin",
      "cck",
      "pancreozymin",
      "pancreozymin-cck",
      "intestinal cck",
    ],
    type: "Peptide hormone",
    source:
      "I cells in duodenal and jejunal mucosa (enteroendocrine cells); also neurons in enteric nervous system and brain (satiety)",
    receptor:
      "CCK-A (CCK1) receptor on gallbladder smooth muscle and pancreatic acinar cells; CCK-B (CCK2) receptor overlaps gastrin receptor on parietal cells",
    function:
      "Released when fats and amino acids enter duodenum → stimulates pancreatic enzyme secretion, gallbladder contraction, and relaxation of sphincter of Oddi to deliver bile and enzymes for fat digestion; contributes to satiety via vagal and central pathways.",
    clinicalRelevance: [
      "Post-cholecystectomy — loss of CCK-coordinated gallbladder emptying; bile drips continuously",
      "CCK-B/gastrin receptor overlap — CCK can stimulate acid at high levels (less prominent than gastrin)",
      "CCK antagonists investigated for pancreatitis and satiety modulation (boards concept)",
      "Gallstone risk altered with impaired CCK-gallbladder axis",
    ],
    boardsPearls: [
      "CCK from I cells — fat and amino acids in duodenum trigger release",
      "CCK → pancreatic enzyme secretion + gallbladder contraction + sphincter of Oddi relaxation",
      "Sphincter of Oddi — see dedicated anatomy entry",
      "Secretin (acid) → bicarbonate; CCK (fat/protein) → enzymes + bile delivery",
      "CCK-A on gallbladder and pancreas; CCK-B overlaps gastrin receptor",
      "Satiety hormone — slows gastric emptying and reduces food intake",
      "vs secretin — different stimulus (fat/amino acid vs acid) and effect (enzymes vs bicarbonate)",
    ],
    distinguishFrom: [
      "Secretin — acid-triggered bicarbonate secretion; inhibits acid",
      "Gastrin — primary gastric acid secretagogue from G cells in antrum",
      "GIP — incretin from K cells; potentiates insulin release",
      "Sphincter of Oddi — smooth muscle valve at ampulla; see dedicated entry",
      "Motilin — interdigestive motility between meals; see dedicated entry",
    ],
    pediatrics:
      "Neonates have immature CCK-mediated gallbladder and pancreatic responses; breast milk fat triggers physiologic CCK release promoting satiety after feeds.",
  },
  {
    id: "ghrelin",
    name: "Ghrelin",
    etymology:
      "Proto-Indo-European root *ghre- = to grow + -lin = peptide suffix — orexigenic gut hormone originally named for growth hormone secretagogue activity",
    aliases: [
      "ghrelin",
      "growth hormone secretagogue",
      "ghs",
      "hunger hormone",
      "stomach ghrelin",
      "gastric ghrelin",
    ],
    type: "Peptide hormone",
    source:
      "Primarily P/D cells (X/A-like endocrine cells) in gastric fundus/body oxyntic mucosa; also duodenum, pancreas, and hypothalamus in smaller amounts — levels rise during fasting and fall after meals",
    receptor:
      "Growth hormone secretagogue receptor (GHSR) — Gq-coupled on arcuate nucleus neurons and pituitary somatotrophs; requires acylation (octanoylation) at serine-3 for activity",
    function:
      "Orexigenic (appetite-stimulating) hormone — activates NPY/AgRP neurons and inhibits POMC/CART neurons in hypothalamic arcuate nucleus; stimulates growth hormone release from anterior pituitary; promotes gastric motility and acid secretion.",
    clinicalRelevance: [
      "Prader-Willi syndrome — ↑ ghrelin contributes to hyperphagia and obesity",
      "Gastric bypass surgery — ↓ circulating ghrelin and reduced hunger",
      "Chronic starvation and anorexia — elevated ghrelin",
      "Ghrelin mimetics investigated for GH deficiency and cachexia (boards concept)",
      "Suppresses after nutrient intake — leptin and insulin provide opposing satiety signals",
    ],
    boardsPearls: [
      "Ghrelin = hunger hormone from stomach — ↑ before meals, ↓ after eating",
      "Stimulates NPY/AgRP (eat) and inhibits POMC (stop eating) in arcuate nucleus",
      "Also stimulates GH release — growth hormone secretagogue receptor (GHSR)",
      "vs leptin — leptin from adipose signals satiety (↓ with weight loss); ghrelin is orexigenic",
      "vs CCK — CCK promotes satiety after fat; ghrelin stimulates hunger during fasting",
      "Prader-Willi — hyperphagia with ↑ ghrelin and hypothalamic dysfunction",
      "Acylated ghrelin is active form — serine octanoylation required",
    ],
    distinguishFrom: [
      "Leptin — adipose-derived satiety hormone; opposes ghrelin",
      "Cholecystokinin (CCK) — postprandial satiety and enzyme secretion",
      "Peptide YY (PYY) — distal gut satiety signal released after meals",
      "Gastrin — gastric acid secretagogue from G cells; distinct peptide",
      "Growth hormone-releasing hormone (GHRH) — hypothalamic GH stimulus; separate from ghrelin pathway",
      "Motilin — interdigestive motility hormone, not primary appetite signal",
    ],
    pediatrics:
      "Prader-Willi syndrome presents in infancy with hypotonia and feeding difficulty, then hyperphagia and obesity in childhood with elevated ghrelin. Neonatal fasting ghrelin surges are part of normal hunger signaling.",
  },
  {
    id: "motilin",
    name: "Motilin",
    etymology:
      "Latin motus = motion + -ilin = peptide suffix — intestinal hormone stimulating gastrointestinal motility during the interdigestive (fasting) period",
    aliases: [
      "motilin",
      "motilin hormone",
      "interdigestive hormone",
      "mmc hormone",
      "migrating motor complex hormone",
    ],
    type: "Peptide hormone",
    source:
      "M cells (mo cells) of duodenal and jejunal mucosa — secreted during fasting between meals; plasma motilin peaks cyclically to initiate phase III of the migrating motor complex (MMC)",
    receptor:
      "Motilin receptor (GPR38/MLNR) — Gq-coupled; erythromycin acts as motilin receptor agonist at sub-antibiotic doses",
    function:
      "Stimulates gastric and small intestinal smooth muscle contractions during interdigestive (fasting) motility — initiates phase III migrating motor complex (housekeeper waves) that sweep undigested residue toward colon; distinct from postprandial CCK-driven digestive motility.",
    clinicalRelevance: [
      "Diabetic gastroparesis — impaired motility; erythromycin used as motilin receptor agonist prokinetic",
      "Post-vagotomy and postoperative ileus — disrupted MMC and motilin cycling",
      "Erythromycin at low prokinetic doses mimics motilin — accelerates gastric emptying",
      "Bloating and bacterial overgrowth — impaired MMC clearance contributes to SIBO (conceptual)",
    ],
    boardsPearls: [
      "Motilin — fasting/interdigestive hormone; stimulates migrating motor complex (MMC)",
      "Phase III MMC — powerful peristaltic contractions between meals; motilin initiates",
      "Erythromycin = motilin receptor agonist at low doses → prokinetic for gastroparesis",
      "vs CCK — CCK rises after meals with fat/protein; motilin peaks during fasting",
      "vs gastrin — gastrin stimulates acid; motilin stimulates interdigestive motility",
      "M cells in duodenum/jejunum secrete motilin — not the same as gastric M (μ) opioid receptors",
    ],
    distinguishFrom: [
      "Cholecystokinin (CCK) — postprandial hormone for enzymes and gallbladder contraction",
      "Gastrin — meal-related acid secretion from antral G cells",
      "Secretin — acid-triggered bicarbonate secretion",
      "Erythromycin — macrolide antibiotic that also agonizes motilin receptor prokinetically",
      "Migrating motor complex (MMC) — motility pattern driven by motilin, not the hormone itself",
      "G cells — gastrin-secreting cells; distinct from motilin-secreting M cells",
    ],
    pediatrics:
      "Neonatal GI motility matures over weeks; erythromycin prokinetic use in pediatric gastroparesis follows same motilin-agonist mechanism as in adults with careful QT monitoring.",
  },
  {
    id: "chemokines",
    name: "Chemokine",
    etymology: "Greek chemeia = chemistry + kinein = to move",
    aliases: [
      "chemokine",
      "cxc chemokines",
      "cc chemokines",
      "chemotactic cytokines",
      "chemoattractant cytokines",
    ],
    type: "Cytokine",
    source:
      "Endothelial cells, fibroblasts, macrophages, epithelial cells, and activated leukocytes",
    receptor:
      "G protein–coupled chemokine receptors (e.g., CXCR1/2, CCR5) on leukocytes",
    function:
      "Small chemotactic cytokines that create tissue concentration gradients directing leukocyte migration (chemotaxis) during inflammation, lymphocyte homing, and angiogenesis.",
    clinicalRelevance: [
      "IL-8/CXCL8 recruits neutrophils to bacterial infection sites",
      "RANTES/CCL5 and MIP — HIV co-receptor CCR5 on macrophages (maraviroc target)",
      "Eotaxin/CCL11 recruits eosinophils in allergy and parasitic disease",
      "Chemokine gradients guide lymphocyte entry into lymph nodes and inflamed tissues",
    ],
    boardsPearls: [
      "Chemokines = chemotactic cytokines; named CXC, CC, CX3C, C by cysteine motif",
      "IL-8 (CXCL8) — classic neutrophil chemoattractant (still called interleukin-8)",
      "C5a and LTB₄ are lipid chemoattractants, not chemokines",
      "Th17 → IL-17 → epithelial IL-8/G-CSF → neutrophil recruitment",
      "vs cytokine broadly — chemokines specifically direct cell trafficking",
    ],
    distinguishFrom: [
      "Complement C5a — anaphylatoxin and chemoattractant, not a chemokine",
      "Leukotriene B₄ (LTB₄) — lipid chemoattractant from lipoxygenase pathway",
      "Selectins — endothelial adhesion molecules for rolling, not soluble gradients",
      "Interleukins (non-chemokine) — e.g., IL-2 T-cell growth, IL-4 Th2, without primary chemotaxis role",
    ],
    pediatrics:
      "Neonatal leukocyte chemotaxis is relatively immature; leukocyte adhesion deficiency impairs tissue entry despite normal chemokine production.",
  },
  {
    id: "ifn-alpha",
    name: "Interferon-alpha (IFN-α)",
    etymology: "interferon = interferes with viral replication + alpha = first type I class",
    aliases: [
      "ifn-alpha",
      "ifn alpha",
      "ifn-α",
      "ifn α",
      "interferon-alpha",
      "interferon alpha",
      "interferon-α",
      "type i interferon alpha",
      "alpha interferon",
    ],
    type: "Cytokine",
    source: "Plasmacytoid dendritic cells, virus-infected leukocytes, therapeutic recombinant forms",
    receptor: "Type I interferon receptor (IFNAR1/IFNAR2) → JAK1/TYK2 → STAT1/STAT2",
    function:
      "Type I interferon that induces antiviral state (↑ MHC I, PKR, oligoadenylate synthetase), enhances antigen presentation, and modulates innate/adaptive immunity.",
    mnemonic:
      "IFN-α = Alpha Antiviral: type I interferon from plasmacytoid DCs — classic antiviral and hep C therapy (historically).",
    clinicalRelevance: [
      "Historically used for chronic hepatitis C (now largely replaced by DAAs)",
      "Used in hairy cell leukemia and some viral malignancies",
      "Autoimmune diseases (SLE) may have ↑ type I interferon signature",
      "PEGylated IFN-α with ribavirin was standard HCV regimen pre-DAA era",
    ],
    boardsPearls: [
      "Type I IFNs (α and β) bind IFNAR → JAK-STAT antiviral program",
      "IFN-α from plasmacytoid dendritic cells during viral infection",
      "vs IFN-γ — type II, macrophage-activating, not primary antiviral",
      "IFN mnemonic — ABG: Alpha/Beta = Antiviral (type I); Gamma = Granuloma/macrophage activation (type II)",
    ],
    distinguishFrom: [
      "IFN-β — type I interferon; MS therapy, similar IFNAR signaling",
      "IFN-γ — type II; Th1/NK product activating macrophages",
      "IL-12 — induces IFN-γ, not type I antiviral interferon",
    ],
    pediatrics:
      "Congenital type I interferonopathies (e.g., Aicardi-Goutières) show interferon signature; IFN-α rarely used in children for HCV now.",
  },
  {
    id: "ifn-beta",
    name: "Interferon-beta (IFN-β)",
    etymology: "interferon = interferes with viral replication + beta = second type I class",
    aliases: [
      "ifn-beta",
      "ifn beta",
      "ifn-β",
      "ifn β",
      "interferon-beta",
      "interferon beta",
      "interferon-β",
      "type i interferon beta",
      "beta interferon",
    ],
    type: "Cytokine",
    source: "Fibroblasts, epithelial cells, most nucleated cells (endogenous); recombinant forms for MS",
    receptor: "Type I interferon receptor (IFNAR1/IFNAR2) → JAK1/TYK2 → STAT1/STAT2",
    function:
      "Type I interferon with antiviral and immunomodulatory effects — ↓ T-cell trafficking to CNS, shifts cytokine balance, and upregulates anti-inflammatory pathways relevant to MS.",
    mnemonic:
      "IFN-β = Beta Brain (MS): type I interferon — fibroblast-derived antiviral signal; therapeutic DMT for relapsing-remitting multiple sclerosis.",
    clinicalRelevance: [
      "Disease-modifying therapy for relapsing-remitting multiple sclerosis",
      "Flu-like symptoms and injection-site reactions with subcutaneous/IM forms",
      "Same IFNAR pathway as IFN-α but distinct tissue sources and clinical use",
      "Interferon-beta-1a (Avonex, Rebif) and interferon-beta-1b (Betaseron) formulations",
    ],
    boardsPearls: [
      "Type I interferon — binds IFNAR, not IFN-γ receptor",
      "MS DMT: interferon-β, glatiramer, natalizumab, fingolimod (know class)",
      "IFN mnemonic — ABG: Alpha/Beta = Antiviral (type I); Gamma = Granuloma/macrophage activation (type II)",
      "vs IFN-α — both type I; β classically fibroblast-derived and used in MS",
    ],
    distinguishFrom: [
      "IFN-α — type I; plasmacytoid DC source; HCV therapy historically",
      "IFN-γ — type II; macrophage activation, TB/CGD therapy",
      "Glatiramer acetate — MS immunomodulator, not interferon",
    ],
    pediatrics:
      "MS in adolescents may use interferon-β; pediatric MS is rare — distinguish from ADEM and other demyelinating disorders.",
  },
  {
    id: "melatonin",
    name: "Melatonin",
    etymology: "Greek melas = black + tonos = tension (serotonin derivative)",
    aliases: [
      "melatonin",
      "n-acetyl-5-methoxytryptamine",
      "pineal hormone melatonin",
    ],
    type: "Hormone",
    source: "Pineal gland (epithalamus); secretion ↑ in darkness, suppressed by light via retinohypothalamic tract",
    receptor: "MT1 and MT2 melatonin receptors (GPCR) in suprachiasmatic nucleus",
    function:
      "Regulates circadian rhythm and sleep-wake cycle — promotes sleep onset in darkness; modulates seasonal reproduction in some species; antioxidant properties.",
    clinicalRelevance: [
      "Jet lag and shift-work sleep disorder — exogenous melatonin may aid sleep timing",
      "Ramelteon — MT1/MT2 agonist for insomnia",
      "Pineal tumors — rare; can disrupt circadian regulation",
      "Seasonal affective disorder — light therapy affects melatonin suppression",
    ],
    boardsPearls: [
      "Melatonin from pineal gland; synthesis from serotonin via N-acetyltransferase",
      "Light inhibits melatonin — suprachiasmatic nucleus is master circadian clock",
      "Ramelteon mimics melatonin at MT1/MT2 — sleep onset without GABA activity",
      "vs cortisol — peaks in morning (ACTH axis), melatonin peaks at night",
      "Pineal gland calcification (brain sand) — common incidental CT finding in adults",
    ],
    distinguishFrom: [
      "Serotonin — melatonin precursor; wake/mood neurotransmitter",
      "Cortisol — HPA axis stress hormone with morning peak",
      "GABA — inhibitory neurotransmitter; benzodiazepine target, not melatonin pathway",
      "Ramelteon — synthetic MT1/MT2 agonist drug, not endogenous melatonin",
    ],
    pediatrics:
      "Melatonin sometimes used in pediatric circadian rhythm disorders and autism-related insomnia under specialist guidance; pineal tumors are rare in children.",
  },
  {
    id: "orexin",
    name: "Orexin",
    etymology: "Greek orexis = appetite + -in = peptide suffix (hypocretin neuropeptide system; dual naming with hypocretin)",
    aliases: [
      "orexin",
      "prexin",
      "hypocretin",
      "prepro-orexin",
      "prepro orexin",
      "orexin neuropeptide",
      "hypocretin orexin",
    ],
    type: "Neurotransmitter",
    source: "Lateral hypothalamic neurons (project widely to wake-promoting brainstem and cortex)",
    receptor: "Orexin-1 receptor (OX1R) and orexin-2 receptor (OX2R) — GPCRs",
    function:
      "Promotes and stabilizes wakefulness — activates monoaminergic and cholinergic arousal systems and inhibits inappropriate REM intrusion; co-regulates appetite and energy balance. Cleaved from prepro-orexin into orexin A (hypocretin-1) and orexin B (hypocretin-2).",
    clinicalRelevance: [
      "Narcolepsy type 1 — autoimmune loss of orexin neurons; low CSF hypocretin-1 (orexin A)",
      "Cataplexy, sleep paralysis, hypnagogic hallucinations — REM intrusion from orexin deficiency",
      "Suvorexant/daridorexant/lemborexant — dual orexin receptor antagonists (DORAs) for insomnia",
      "Modafinil — wake-promoting therapy in narcolepsy (does not replace orexin)",
    ],
    boardsPearls: [
      "Orexin = hypocretin — same lateral hypothalamic neuropeptide system, dual naming",
      "Orexin A = hypocretin-1; orexin B = hypocretin-2 — from same prepro-orexin precursor",
      "Narcolepsy type 1 = cataplexy + excessive daytime sleepiness + low CSF hypocretin-1",
      "DORAs (suvorexant) block OX1R/OX2R → promote sleep without GABA-A activity",
      "vs melatonin — pineal circadian hormone; orexin stabilizes wakefulness from lateral hypothalamus",
      "vs histamine (H1) — separate tuberomammillary wake pathway blocked by sedating antihistamines",
    ],
    distinguishFrom: [
      "Hypocretin-1 (orexin A) — specific peptide; CSF assay measures hypocretin-1",
      "Hypocretin-2 (orexin B) — sibling peptide preferentially activating OX2R",
      "Melatonin — pineal hormone promoting sleep timing, not orexin wake stability",
      "Modafinil — wake-promoting drug; mechanism distinct from orexin peptide replacement",
      "Suvorexant — synthetic orexin receptor antagonist drug, not endogenous orexin",
    ],
    pediatrics:
      "Narcolepsy often begins in adolescence; excessive daytime sleepiness mistaken for laziness — low CSF hypocretin-1 confirms type 1.",
  },
  {
    id: "hypocretin-1",
    name: "Hypocretin-1",
    etymology: "hypo- = under + Latin creare = to create + -in = peptide suffix (orexin A)",
    aliases: [
      "hypocretin-1",
      "hypocretin 1",
      "hypocretin-1 orexin a",
      "orexin a",
      "orexin-a",
      "orexin a",
      "hcrt-1",
      "hcrt1",
    ],
    type: "Neurotransmitter",
    source: "Lateral hypothalamic orexin/hypocretin neurons",
    receptor: "Orexin-1 (OX1R) and orexin-2 (OX2R) GPCRs",
    function:
      "Stabilizes wakefulness and arousal — promotes monoaminergic and cholinergic wake-active systems; inhibits REM sleep; regulates appetite and energy balance with hypocretin-2 (orexin B).",
    clinicalRelevance: [
      "Narcolepsy type 1 — autoimmune loss of hypocretin neurons; low CSF hypocretin-1",
      "Cataplexy — sudden loss of muscle tone triggered by emotion; associated with hypocretin deficiency",
      "Suvorexant — dual orexin receptor antagonist for insomnia (blocks OX1R/OX2R)",
      "Obesity research — orexin neurons link arousal and feeding",
    ],
    boardsPearls: [
      "Narcolepsy type 1 = low CSF hypocretin-1 + cataplexy + excessive daytime sleepiness",
      "Hypocretin = orexin; same peptides, dual naming",
      "Narcolepsy — ↓ REM latency, sleep attacks, hypnagogic hallucinations, sleep paralysis",
      "vs narcolepsy type 2 — EDS without cataplexy; hypocretin levels may be normal",
      "vs sleep apnea — disrupted sleep from obstruction, not primary hypocretin loss",
    ],
    distinguishFrom: [
      "Melatonin — pineal hormone promoting sleep timing, not orexin wake stability",
      "Histamine (H1) — tuberomammillary wake pathway; blocked by sedating antihistamines",
      "Modafinil — wake-promoting drug used in narcolepsy, not hypocretin replacement",
      "Hypocretin-2 (orexin B) — sibling peptide; both from same precursor prepro-orexin",
    ],
    pediatrics:
      "Narcolepsy often begins in adolescence; excessive daytime sleepiness mistaken for laziness or depression — low CSF hypocretin-1 confirms type 1.",
  },
  {
    id: "hypocretin-2",
    name: "Hypocretin-2",
    etymology: "hypo- = under + Latin creare = to create + -in = peptide suffix (orexin B)",
    aliases: [
      "hypocretin-2",
      "hypocretin 2",
      "hypocretin-2 orexin b",
      "orexin b",
      "orexin-b",
      "orexin b",
      "hcrt-2",
      "hcrt2",
    ],
    type: "Neurotransmitter",
    source: "Lateral hypothalamic orexin/hypocretin neurons (cleaved from prepro-orexin with hypocretin-1)",
    receptor: "Orexin-2 receptor (OX2R) preferentially; also orexin-1 receptor (OX1R) at higher concentrations",
    function:
      "Stabilizes wakefulness and regulates REM sleep architecture — orexin B binds preferentially OX2R to promote arousal and inhibit inappropriate REM intrusion; works with hypocretin-1 (orexin A) from the same neurons to maintain consolidated wakefulness and metabolic homeostasis.",
    clinicalRelevance: [
      "Narcolepsy type 1 — autoimmune destruction of neurons producing both hypocretin-1 and hypocretin-2",
      "Cataplexy and sleep paralysis — REM intrusion phenomena linked to orexin deficiency",
      "Suvorexant/daridorexant/lemborexant — dual orexin receptor antagonists (OX1R/OX2R) for insomnia",
    ],
    boardsPearls: [
      "Hypocretin-2 = orexin B; hypocretin-1 = orexin A — same precursor prepro-orexin",
      "Orexin B preferentially activates OX2R; orexin A preferentially OX1R",
      "Narcolepsy type 1 — loss of both peptides; low CSF hypocretin-1 measured clinically",
      "Dual orexin receptor antagonists (DORAs) promote sleep by blocking orexin wake signal",
      "vs hypocretin-1 — sibling peptide; CSF hypocretin-1 is standard clinical assay",
    ],
    distinguishFrom: [
      "Hypocretin-1 (orexin A) — sibling neuropeptide; CSF assay targets hypocretin-1",
      "Melatonin — pineal circadian hormone, not lateral hypothalamic orexin",
      "Histamine (H1) — tuberomammillary wake pathway",
      "Modafinil — wake-promoting drug, does not replace orexin peptides",
      "Serotonin — separate biogenic amine; carcinoid secretes serotonin not orexin",
    ],
    pediatrics:
      "Narcolepsy type 1 from orexin neuron loss often begins in adolescence; CSF hypocretin-1 (reflecting loss of neurons producing both peptides) confirms diagnosis.",
  },
  {
    id: "peptide-hormone",
    name: "Peptide Hormone",
    etymology:
      "Greek peptos = digested + hormaein = to excite/set in motion — protein-based signaling molecules",
    aliases: [
      "peptide hormone",
      "peptide-hormone",
      "protein hormone",
      "polypeptide hormone",
      "amino acid-derived peptide hormone",
      "water-soluble hormone",
      "water soluble hormone",
    ],
    type: "Hormone",
    function:
      "Hormones synthesized as peptide/protein chains that are water-soluble, stored in secretory granules, and act on cell-surface receptors (GPCRs, receptor tyrosine kinases, or guanylyl cyclase–linked receptors) because they cannot cross the lipid bilayer — triggering second-messenger cascades or receptor phosphorylation rather than direct gene activation.",
    clinicalRelevance: [
      "Insulin and glucagon — pancreatic islet peptide hormones regulating glucose",
      "Anterior pituitary hormones — GH, ACTH, TSH, LH, FSH, prolactin (all peptides)",
      "PTH and calcitonin — calcium homeostasis via membrane receptors",
      "ADH and ANP/BNP — volume/osmolality regulation",
      "GI regulatory peptides — gastrin, secretin, CCK, motilin",
      "Peptide hormone excess/deficiency syndromes — insulinoma, glucagonoma, SIADH, acromegaly (GH)",
    ],
    boardsPearls: [
      "Peptide hormones = water-soluble → cell-surface receptors → second messengers (cAMP, IP3/DAG, Ca²⁺, tyrosine kinase)",
      "Classic examples: insulin, glucagon, GH, ACTH, TSH, LH/FSH, PTH, ADH, calcitonin, gastrin",
      "vs steroid hormones — lipid-soluble, intracellular/nuclear receptors, slower genomic effects",
      "vs thyroid hormone (T3/T4) — amine-derived but behaves like steroid (intracellular receptor)",
      "vs catecholamines — amine neurohormones (epinephrine) with membrane receptors but not peptide chains",
      "Prohormone processing common — proinsulin → insulin + C-peptide; proopiomelanocortin → ACTH/MSH/endorphins",
    ],
    distinguishFrom: [
      "Steroid hormone — cholesterol-derived, nuclear receptor, examples cortisol/aldosterone/sex steroids",
      "Thyroid hormone (T3/T4) — tyrosine-derived amines with intracellular nuclear receptors",
      "Catecholamine — biogenic amine (dopamine, epinephrine, norepinephrine), not polypeptide",
      "Steroidogenic enzyme — intracellular catalyst, not secreted endocrine signal",
      "Neurotransmitter — synaptic signaling molecule; overlap exists (e.g., ACh) but endocrine peptides act hormonally",
    ],
    pediatrics:
      "Congenital peptide hormone deficiencies include GH deficiency (short stature), ACTH deficiency (adrenal crisis), and diabetes from insulin deficiency (type 1). Neonatal hypoglycemia workup includes insulin, GH, and cortisol levels.",
  },
  {
    id: "signaling-peptide",
    name: "Signaling Peptide",
    etymology:
      "Latin signum = sign/signal + Greek peptos = digested (peptide) — short chain of amino acids secreted as an extracellular messenger to bind cell-surface receptors",
    aliases: [
      "signaling peptide",
      "signalling peptide",
      "signal peptide",
      "peptide signaling molecule",
      "peptide signalling molecule",
      "extracellular signaling peptide",
      "secreted peptide signal",
    ],
    type: "Peptide hormone",
    function:
      "Water-soluble peptide chains secreted by endocrine, paracrine, or neuronal cells that act as extracellular signals — binding membrane receptors (GPCRs, receptor tyrosine kinases, or guanylyl cyclase–linked receptors) to activate second-messenger cascades; includes peptide hormones, cytokines, chemokines, growth factors, and many neuropeptides.",
    clinicalRelevance: [
      "Insulin and glucagon — metabolic peptide hormones",
      "Angiotensin II, ADH, ANP — cardiovascular/volume peptide signals",
      "ACTH, TSH, GH, LH/FSH — anterior pituitary peptide hormones",
      "Cytokines (IL-1, IL-6, TNF) — immune signaling peptides",
      "EGF, PDGF — growth factor peptide signals via RTKs",
      "Gastrin, secretin, CCK — GI regulatory peptides",
      "Substance P, orexin — neuropeptide signaling peptides",
    ],
    boardsPearls: [
      "Signaling peptides = secreted amino acid chains acting on membrane receptors",
      "Water-soluble → cannot cross membrane → need cell-surface receptor → second messengers (cAMP, IP3/DAG, Ca²⁺, RTK phosphorylation)",
      "vs steroid hormones — lipophilic, intracellular/nuclear receptors",
      "vs thyroid hormone (T3/T4) — amine-derived but intracellular receptor like steroids",
      "Prohormone processing — proinsulin, POMC, angiotensinogen → active peptides",
      "Peptide hormone is subset; cytokines and growth factors are also signaling peptides",
      "vs signal peptide (ER targeting sequence) — N-terminal ER import sequence on nascent proteins, not extracellular hormone",
    ],
    distinguishFrom: [
      "Peptide hormone — endocrine signaling peptide subset acting at distant targets",
      "Cytokine — immune/inflammatory signaling peptide; often paracrine",
      "Growth factor — peptide mitogen (EGF, VEGF); often acts via RTK",
      "Neuropeptide — peptide signaling in nervous system (substance P, NPY)",
      "Steroid hormone — lipid-soluble, nuclear receptor, not peptide",
      "Signaling pathway — intracellular cascade (JAK-STAT, cAMP) downstream of peptide binding",
      "Signal peptide (ER sequence) — N-terminal hydrophobic leader directing cotranslational ER entry; unrelated extracellular signaling role",
      "Amino acid neurotransmitter — single amino acids (glutamate, GABA), not peptide chains",
    ],
    pediatrics:
      "Congenital deficiencies of peptide signaling hormones present in infancy — congenital hypothyroidism (though T4 is amine), GH deficiency, and insulin deficiency (type 1 diabetes). Cytokine signaling peptides mediate neonatal sepsis inflammatory response.",
  },
  {
    id: "adenylyl-cyclase",
    name: "Adenylyl Cyclase",
    etymology:
      "adenosine (from ATP substrate) + -yl + cyclase = ring-forming enzyme — membrane enzyme synthesizing cyclic AMP from ATP",
    aliases: [
      "adenylyl cyclase",
      "adenylate cyclase",
      "adenyl cyclase",
      "adenylyl cyclase camp",
      "adenylate cyclase cyclic amp",
      "adenylate cyclase / cyclic amp",
      "adenylyl cyclase / cyclic amp",
      "atp to camp enzyme",
      "membrane-bound adenylyl cyclase",
    ],
    type: "Signaling pathway",
    source:
      "Transmembrane enzyme at inner leaflet of plasma membrane — activated by Gαs-GTP and inhibited by Gαi-GTP after GPCR stimulation",
    receptor:
      "Regulated by heterotrimeric G proteins — Gs stimulates, Gi inhibits; also modulated by Ca²⁺/calmodulin and PKC in some isoforms",
    function:
      "Catalyzes conversion of ATP → 3′,5′-cyclic AMP (cAMP) + pyrophosphate — amplifies extracellular GPCR signals into intracellular second messenger that activates protein kinase A (PKA) and other cAMP effectors.",
    clinicalRelevance: [
      "Cholera toxin — ADP-ribosylates Gαs → constitutive adenylyl cyclase activation → secretory diarrhea",
      "Pertussis toxin — inactivates Gi → loss of adenylyl cyclase inhibition → ↑ cAMP",
      "β-adrenergic agonists (albuterol) → Gs → adenylyl cyclase → bronchodilation",
      "Glucagon, PTH, TSH, LH/FSH, CRH, ADH (V2) — Gs-coupled hormones use adenylyl cyclase",
      "McCune-Albright — mosaic Gαs mutations → autonomous adenylyl cyclase/cAMP signaling",
      "Phosphodiesterase inhibitors — block cAMP degradation downstream of adenylyl cyclase",
    ],
    boardsPearls: [
      "Adenylyl cyclase = adenylate cyclase — ATP → cAMP",
      "Gs ↑ adenylyl cyclase; Gi ↓ adenylyl cyclase — same enzyme, opposite regulation",
      "cAMP is the product — see cyclic AMP entry; PKA is main effector",
      "Cholera toxin locks Gαs ON → ↑ adenylyl cyclase → ↑ cAMP → secretory diarrhea",
      "vs guanylyl cyclase — synthesizes cGMP (NO, ANP), not cAMP",
      "vs phospholipase C — cleaves PIP2 to IP3/DAG (Gq pathway), not cAMP",
      "Full cascade: Gs → adenylyl cyclase → cAMP → PKA (camp-pka-pathway entry)",
    ],
    distinguishFrom: [
      "Cyclic AMP (cAMP) — second messenger product, not the synthesizing enzyme",
      "Guanylyl cyclase — produces cGMP from GTP",
      "Phospholipase C — Gq effector cleaving PIP2",
      "Protein kinase A — phosphorylates substrates after cAMP binding",
      "Gs protein — upstream GTPase that activates adenylyl cyclase",
      "Phosphodiesterase — degrades cAMP, does not synthesize it",
    ],
    pediatrics:
      "Cholera causes severe dehydration in infants via Gαs–adenylyl cyclase–cAMP enterocyte secretion. β-agonists for pediatric asthma use same adenylyl cyclase → cAMP → bronchodilation pathway.",
  },
  {
    id: "arachidonic-acid-phospholipase-a2-pathway",
    name: "Arachidonic Acid / Phospholipase A₂ Pathway",
    etymology:
      "Greek arachis = peanut (source of related fatty acid name) + eicosatetraenoic + phospholipid + -ase = cleaving enzyme — PLA₂ releases arachidonic acid from membrane phospholipids for eicosanoid synthesis",
    aliases: [
      "arachidonic acid",
      "phospholipase a2",
      "phospholipase a2 pathway",
      "phospholipase a₂",
      "pla2",
      "pla₂",
      "arachidonic acid phospholipase a2",
      "arachidonic acid / phospholipase a2",
      "arachidonic acid pathway",
      "eicosanoid precursor pathway",
      "aa pathway",
      "membrane phospholipid to arachidonic acid",
    ],
    type: "Signaling pathway",
    source:
      "Arachidonic acid (20:4 ω-6) esterified in membrane phospholipids (especially phosphatidylcholine, phosphatidylinositol); released by cytosolic or secretory phospholipase A₂ (PLA₂) after Ca²⁺ rise or receptor activation",
    receptor:
      "PLA₂ activated by ↑ cytosolic Ca²⁺, phosphorylation, and inflammatory stimuli; free arachidonic acid acts as substrate for cyclooxygenase (COX) and lipoxygenase (LOX) enzymes",
    function:
      "PLA₂ hydrolyzes sn-2 ester bond of membrane phospholipids → releases arachidonic acid → COX pathway produces prostaglandins and thromboxane; LOX pathway produces leukotrienes; mediates inflammation, pain, fever, bronchoconstriction, platelet aggregation, and gastric protection.",
    clinicalRelevance: [
      "NSAIDs inhibit COX → ↓ prostaglandin synthesis from arachidonic acid → analgesia, antipyresis, GI ulcer risk",
      "Aspirin irreversibly acetylates COX-1/COX-2 — antiplatelet via ↓ thromboxane A₂",
      "Zileuton inhibits 5-lipoxygenase → ↓ leukotrienes in asthma",
      "Montelukast blocks cysteinyl leukotriene receptor (CysLT1)",
      "Corticosteroids induce lipocortin (annexin-1) → inhibit PLA₂ → ↓ arachidonic acid release",
      "Snake venom PLA₂ — tissue necrosis and inflammation",
    ],
    boardsPearls: [
      "PLA₂ releases arachidonic acid from membrane phospholipids",
      "Arachidonic acid → COX → prostaglandins, thromboxane (NSAID target)",
      "Arachidonic acid → 5-LOX → leukotrienes (zileuton, montelukast)",
      "Corticosteroids ↓ PLA₂ activity via lipocortin — upstream of COX/LOX",
      "vs phospholipase C — cleaves PIP2 to IP3/DAG (Gq), not arachidonic acid",
      "Thromboxane A₂ (platelet aggregation) vs prostacyclin PGI₂ (vasodilation, anti-aggregate)",
      "Aspirin = irreversible COX inhibitor; other NSAIDs mostly reversible",
    ],
    distinguishFrom: [
      "Phospholipase C — cleaves PIP2 → IP3 + DAG (Gq second messengers), not eicosanoids",
      "Phospholipase A₂ vs C — different substrates and products; both are membrane lipid enzymes",
      "Prostaglandins — COX products downstream of arachidonic acid",
      "Leukotrienes — LOX products downstream of arachidonic acid",
      "Cyclooxygenase (COX) — enzyme acting on free arachidonic acid, not membrane release step",
      "Lipoxin — anti-inflammatory LOX metabolites, distinct from pro-inflammatory leukotrienes",
    ],
    pediatrics:
      "PGE₁ (alprostadil) keeps ductus arteriosus patent in ductal-dependent congenital heart disease — prostaglandin from arachidonic acid pathway. Aspirin avoided for fever in viral illness (Reye syndrome). Leukotriene modifiers used in pediatric asthma.",
  },
  {
    id: "jak2",
    name: "Janus Kinase 2",
    etymology:
      "Janus = Roman two-faced god + kinase = phosphorylating enzyme + 2 = second family member — non-receptor tyrosine kinase associated with cytokine and hormone receptors",
    aliases: [
      "jak2",
      "jak 2",
      "janus kinase 2",
      "janus kinase-2",
      "janus kinase ii",
      "jak2 kinase",
      "jak2 tyrosine kinase",
      "jak2 v617f",
      "jak2 mutation",
    ],
    type: "Signaling pathway",
    source:
      "Cytoplasmic non-receptor tyrosine kinase constitutively associated with cytoplasmic tails of type I cytokine receptors (EPO, TPO, GM-CSF, GH) and some other hematopoietic receptors",
    receptor:
      "JAK2 pairs with JAK1 or TYK2 on cytokine receptor dimers — ligand binding induces receptor conformation → JAK transphosphorylation → STAT phosphorylation and nuclear translocation",
    function:
      "Ligand binds cytokine receptor → JAK2 autophosphorylates and phosphorylates receptor tails → recruits STAT proteins → STATs dimerize and translocate to nucleus → transcription of proliferation and survival genes (e.g., erythropoiesis after EPO).",
    clinicalRelevance: [
      "JAK2 V617F activating mutation — polycythemia vera (>95%), essential thrombocythemia, primary myelofibrosis",
      "Constitutive JAK2 activity → cytokine-independent hematopoietic proliferation",
      "Erythropoietin → EPO receptor → JAK2/STAT5 → red cell production (exogenous EPO therapy)",
      "JAK inhibitors (ruxolitinib) — treat myelofibrosis and polycythemia vera",
      "JAK2 exon 12 mutations — JAK2 V617F–negative polycythemia vera subset",
    ],
    boardsPearls: [
      "JAK2 = Janus kinase 2 — tyrosine kinase on cytokine receptor cytoplasmic tails",
      "JAK2 V617F — hallmark of polycythemia vera (low EPO, ↑ Hct, splenomegaly)",
      "JAK-STAT pathway — cytokine signal: receptor → JAK → STAT → gene transcription",
      "EPO receptor signals through JAK2/STAT5 → erythropoiesis",
      "vs BCR-ABL — tyrosine kinase in CML (Philadelphia chromosome), not JAK2",
      "vs receptor tyrosine kinase (EGFR, insulin) — autophosphorylates own receptor; JAKs associate with non-kinase cytokine receptors",
      "Ruxolitinib — JAK1/JAK2 inhibitor for myeloproliferative neoplasms",
    ],
    distinguishFrom: [
      "JAK1/JAK3 — other JAK family members paired with different cytokine receptors (IFN-γ uses JAK1/JAK2)",
      "STAT5 — transcription factor phosphorylated by JAK2, not the kinase itself",
      "BCR-ABL — fusion tyrosine kinase in CML; different pathway and drug (imatinib)",
      "Receptor tyrosine kinase — insulin, EGF receptors have intrinsic kinase domain",
      "Tyrosine kinase — broad class; JAK2 is non-receptor tyrosine kinase for cytokine receptors",
      "EPO — ligand for erythropoietin receptor; JAK2 is downstream signal transducer",
    ],
    pediatrics:
      "Polycythemia vera is primarily adult MPN; JAK2 V617F testing applies when adolescent presents with unexplained erythrocytosis. EPO used in pediatric chronic kidney disease anemia via same JAK2/STAT5 erythropoiesis pathway.",
  },
  {
    id: "phosphatidylinositol-ip3-pathway",
    name: "Phosphatidylinositol / Inositol Trisphosphate Pathway",
    etymology:
      "phosphatidyl = fatty acid diester + inositol = cyclic sugar alcohol + triphosphate = three phosphate groups — PIP₂ in membrane cleaved by PLC to IP₃ and DAG",
    aliases: [
      "phosphatidylinositol",
      "inositol trisphosphate",
      "inositol triphosphate",
      "pip2",
      "pip₂",
      "phosphatidylinositol 4,5-bisphosphate",
      "phosphatidylinositol 4 5 bisphosphate",
      "phosphatidylinositol / inositol trisphosphate",
      "phosphatidylinositol inositol trisphosphate",
      "plc-ip3 pathway",
      "pip2-ip3 pathway",
      "phosphoinositide signaling",
    ],
    type: "Signaling pathway",
    source:
      "Phosphatidylinositol 4,5-bisphosphate (PIP₂) in inner leaflet of plasma membrane — substrate for phospholipase C (PLC) activated by Gq-coupled GPCRs and some receptor tyrosine kinases",
    receptor:
      "Gq GPCRs (α1-adrenergic, M1/M3 muscarinic, H1 histamine, V1 vasopressin, GnRH, angiotensin II AT1) → Gαq activates PLCβ → cleaves PIP₂",
    function:
      "PLC hydrolyzes PIP₂ → inositol 1,4,5-trisphosphate (IP₃) + diacylglycerol (DAG); IP₃ diffuses to ER → binds IP₃ receptor → Ca²⁺ release into cytosol; DAG activates PKC at membrane — parallel second-messenger arms from one phosphoinositide cleavage.",
    clinicalRelevance: [
      "Smooth muscle contraction — Gq → IP₃ → Ca²⁺ → MLCK (vascular, bronchial, GI)",
      "α1-blockers (prazosin) reduce Gq–PLC–IP₃ signaling in hypertension/BPH",
      "Exocrine secretion — pancreatic and salivary acinar cells use IP₃-mediated Ca²⁺ spikes",
      "Oxytocin and angiotensin II — Gq-coupled hormones using PIP₂/PLC/IP₃",
      "Lithium — may affect phosphoinositide cycle (inositol monophosphatase inhibition)",
    ],
    boardsPearls: [
      "PIP₂ (phosphatidylinositol 4,5-bisphosphate) → PLC → IP₃ + DAG",
      "IP₃ releases Ca²⁺ from ER stores via IP₃ receptor",
      "DAG activates protein kinase C (parallel arm — see dag-pkc-pathway)",
      "Gq GPCRs — M3, α1, H1, V1 use phosphatidylinositol/PLC pathway",
      "vs cAMP pathway — Gs uses adenylyl cyclase, not PIP₂ cleavage",
      "vs arachidonic acid — PLA₂ releases AA from phospholipids; PLC cleaves PIP₂ head group",
      "Ca²⁺–calmodulin–MLCK — smooth muscle contraction downstream of IP₃",
    ],
    distinguishFrom: [
      "DAG/PKC pathway — lipid arm from same PLC cleavage; IP₃ is soluble Ca²⁺-mobilizing arm",
      "cAMP/PKA pathway — Gs/Gi and adenylyl cyclase, not phosphoinositide",
      "Arachidonic acid/PLA₂ — eicosanoid precursor release, different phospholipase",
      "Ryanodine receptor — SR Ca²⁺ release in muscle; IP₃ receptor is on ER",
      "Phosphatidylinositol 3-kinase (PI3K) — phosphorylates PI to PIP₃ for Akt pathway, not PLC cleavage",
      "Calcium channel — voltage-gated membrane entry vs IP₃-mediated ER release",
    ],
    pediatrics:
      "Bronchoconstriction in asthma involves Gq–IP₃–Ca²⁺ in airway smooth muscle. Same phosphoinositide signaling in all ages; anticholinergics (ipratropium) block M3 → ↓ PLC activation.",
  },
  {
    id: "ras-mapk-pathway",
    name: "Ras / Mitogen-Activated Protein Kinase Pathway",
    etymology:
      "Ras = rat sarcoma viral oncogene + MAPK = mitogen-activated protein kinase — RTK→Ras→Raf→MEK→ERK kinase cascade transmitting growth factor signals to nucleus",
    aliases: [
      "ras",
      "ras protein",
      "ras/mapk pathway",
      "ras mapk pathway",
      "ras-mapk pathway",
      "ras-erk pathway",
      "map kinase pathway",
      "mapk pathway",
      "mitogen-activated protein kinase",
      "mitogen activated protein kinase",
      "erk pathway",
      "raf-mek-erk cascade",
      "ras-raf-mek-erk",
      "growth factor signaling cascade",
    ],
    type: "Signaling pathway",
    source:
      "Activated by growth factors (EGF, PDGF, insulin, IGF-1) binding receptor tyrosine kinases (RTKs) or some GPCRs — Ras-GTP recruited to membrane via GRB2–SOS adaptor complex after RTK autophosphorylation",
    receptor:
      "Receptor tyrosine kinases — EGF receptor, PDGF receptor, insulin receptor, RET; Ras is small GTPase switch (GTP = ON, GDP = OFF)",
    function:
      "Ligand → RTK dimerization and autophosphorylation → GRB2–SOS exchanges GDP for GTP on Ras → active Ras-GTP recruits Raf (MAPKKK) → phosphorylates MEK (MAPKK) → phosphorylates ERK (MAPK) → ERK translocates to nucleus → phosphorylates transcription factors (e.g., ELK-1) → cell proliferation, differentiation, and survival.",
    clinicalRelevance: [
      "RAS oncogene mutations (KRAS, NRAS, HRAS) — constitutively active GTP-bound Ras → uncontrolled proliferation (pancreatic, colorectal, melanoma, lung adenocarcinoma)",
      "BRAF V600E mutation — constitutively active Raf in melanoma and other cancers",
      "Neurofibromatosis type 1 — NF1 encodes Ras-GAP; loss → ↑ Ras activity → neurofibromas, café-au-lait spots",
      "Noonan syndrome — activating mutations in Ras pathway components (PTPN11/SHP2, SOS1, KRAS)",
      "BRAF and MEK inhibitors (vemurafenib, trametinib) — targeted therapy in BRAF-mutant melanoma",
      "Cardiac hypertrophy — chronic MAPK activation in pressure overload",
    ],
    boardsPearls: [
      "RTK → Ras → Raf → MEK → ERK — classic MAP kinase cascade",
      "Ras = small GTPase; GTP-bound = active; oncogenic mutations impair GTP hydrolysis",
      "NF1 = neurofibromin (Ras-GAP) — accelerates Ras GTP hydrolysis; NF1 loss → ↑ Ras signaling",
      "KRAS mutations — common in pancreatic and colorectal cancer; often mutually exclusive with EGFR inhibitor benefit in CRC",
      "BRAF V600E — melanoma target; BRAF inhibitors can cause secondary skin cancers (paradoxical MAPK activation)",
      "vs PI3K/Akt — parallel RTK branch for metabolism and survival, not same kinase cascade",
      "vs JAK-STAT — cytokine receptors use JAKs, not Ras-MAPK primarily",
      "MEK is dual-specificity kinase — phosphorylates both Tyr and Ser/Thr on ERK",
    ],
    distinguishFrom: [
      "PI3K/Akt/mTOR pathway — parallel RTK signaling for growth and metabolism",
      "JAK-STAT pathway — cytokine receptors; not Ras-dependent MAPK in classic form",
      "cAMP/PKA pathway — GPCR second messenger, not RTK-Ras cascade",
      "G protein (heterotrimeric) — different GTP-binding switch from monomeric Ras",
      "Raf — MAP kinase kinase kinase (MAPKKK) downstream of Ras",
      "ERK — extracellular signal-regulated kinase; terminal MAPK in classic cascade",
      "Oncogene — functional category; RAS is classic oncogene in this pathway",
    ],
    pediatrics:
      "Neurofibromatosis type 1 presents in childhood with café-au-lait macules, neurofibromas, and learning issues from NF1 (Ras-GAP) loss. Noonan syndrome causes short stature, pulmonic stenosis, and facial dysmorphism from Ras pathway gain-of-function. Same MAPK cascade logic across ages.",
  },
  {
    id: "mapkk",
    name: "MAPKK",
    etymology:
      "Mitogen-Activated Protein Kinase Kinase — dual-specificity kinase that phosphorylates and activates MAPK (ERK); also called MEK",
    aliases: [
      "mapkk",
      "map kinase kinase",
      "mapk kinase",
      "mek",
      "mek1",
      "mek2",
      "map2k",
      "map2k1",
      "map2k2",
      "mitogen activated protein kinase kinase",
      "mitogen-activated protein kinase kinase",
      "dual specificity map kinase kinase",
    ],
    type: "Signaling pathway",
    source:
      "Activated by Raf (MAPKKK) after growth factor stimulation of receptor tyrosine kinases → Ras-GTP recruits Raf to membrane",
    receptor:
      "MEK1/MEK2 (MAP2K1/MAP2K2) — dual-specificity kinases phosphorylating both threonine and tyrosine residues on ERK (MAPK)",
    function:
      "Middle tier of the Ras–MAPK cascade — Raf (MAPKKK) phosphorylates and activates MEK (MAPKK), which in turn phosphorylates ERK (MAPK) on Thr and Tyr in activation loop → active ERK translocates to nucleus and phosphorylates transcription factors (ELK-1, c-Fos) → cell proliferation, differentiation, and survival.",
    clinicalRelevance: [
      "BRAF V600E melanoma — constitutively active Raf → ↑ MEK → ↑ ERK; MEK inhibitors (trametinib) used with BRAF inhibitors",
      "KRAS/NRAS mutations — upstream of MEK; MEK inhibition less effective when Ras is mutant",
      "Cardiac hypertrophy — chronic MAPKK/ERK activation in pressure overload",
      "Noonan syndrome — gain-of-function in Ras pathway components upstream of MEK",
      "MEK inhibitor paradox — in BRAF wild-type contexts can activate MAPK via RAF dimerization",
    ],
    boardsPearls: [
      "MAPKK = MEK — dual-specificity kinase between Raf and ERK",
      "Ras → Raf (MAPKKK) → MEK (MAPKK) → ERK (MAPK) — memorize cascade order",
      "MEK phosphorylates both Tyr and Thr on ERK — dual-specificity, not tyrosine kinase only",
      "Trametinib — MEK inhibitor for BRAF-mutant melanoma (often combined with vemurafenib)",
      "vs MAPKKK (Raf) — Raf activates MEK; MEK activates ERK",
      "vs MAPK (ERK) — terminal kinase in classic cascade; MEK is one step upstream",
      "vs PI3K/Akt — parallel RTK branch; not same kinase tier",
    ],
    distinguishFrom: [
      "MAPKKK (Raf) — kinase upstream of MEK; BRAF mutations constitutively activate this tier",
      "MAPK (ERK) — terminal mitogen-activated protein kinase phosphorylated by MEK",
      "Ras — small GTPase switch recruiting Raf; not a kinase",
      "Ras-MAPK pathway — full cascade; MAPKK is the MEK tier within it",
      "PI3K — lipid kinase activating Akt; parallel RTK signaling",
      "JAK — cytokine receptor–associated tyrosine kinase; not Ras-MAPK tier",
      "Tyrosine kinase — RTKs phosphorylate Tyr; MEK is dual-specificity Ser/Thr + Tyr on ERK",
    ],
    pediatrics:
      "Noonan syndrome and neurofibromatosis type 1 illustrate developmental consequences of dysregulated Ras-MAPK signaling upstream of MEK in children. Same MEK/ERK cascade logic applies across ages.",
  },
  {
    id: "endogenous-opioid",
    name: "Endogenous Opioid",
    etymology:
      "Greek endon = within + Latin opium = poppy juice + -oid = resembling — endogenous peptide neurotransmitters and hormones that activate opioid receptors to modulate pain, mood, and autonomic function",
    aliases: [
      "endogenous opioid",
      "endogenous opiate",
      "endogenous opioid peptide",
      "endogenous opioid system",
      "opioid peptide",
      "natural opioid",
      "body opioid",
    ],
    type: "Neurotransmitter",
    source:
      "β-endorphin from proopiomelanocortin (POMC) in hypothalamus/pituitary; enkephalins (met/leu) and dynorphins from separate precursors in CNS neurons, adrenal medulla, and gut — released with nociceptive and stress stimuli",
    receptor:
      "μ (mu), δ (delta), and κ (kappa) opioid GPCRs — Gi/Go coupled → ↓ cAMP, ↓ Ca²⁺ influx, ↑ K⁺ efflux → hyperpolarization and ↓ neurotransmitter release",
    function:
      "Inhibit pain transmission in spinal cord and brainstem (gate control at substantia gelatinosa), produce analgesia and euphoria, modulate GI motility and respiratory drive, and dampen sympathetic outflow — physiologic counterpart to exogenous opioid drugs.",
    clinicalRelevance: [
      "Exercise-induced euphoria ('runner's high') — partly endogenous opioid release",
      "Spinal opioid receptors targeted by intrathecal morphine in severe pain",
      "Naloxone reverses both exogenous opioids and endogenous opioid effects in overdose",
      "Stress and pain activate POMC → ACTH and β-endorphin co-release",
      "Opioid tolerance and dependence involve receptor desensitization and downregulation",
    ],
    boardsPearls: [
      "Endogenous opioids — β-endorphin, enkephalins, dynorphins",
      "β-endorphin from POMC (same precursor as ACTH and MSH)",
      "μ receptor — primary analgesia; exogenous morphine/fentanyl agonists",
      "Spinal enkephalinergic interneurons inhibit substance P release — pain gate",
      "Naloxone — opioid receptor antagonist reverses toxidrome",
      "vs exogenous opioids — morphine/heroin are drugs; endorphins are native peptides",
      "κ agonism — dysphoria/sedation; μ agonism — analgesia and respiratory depression",
    ],
    distinguishFrom: [
      "Exogenous opioids — morphine, fentanyl, heroin; drug class not endogenous peptides",
      "Substance P — tachykinin pain transmitter; blocked at NK1 not opioid receptor",
      "Endocannabinoids — lipid mediators modulating pain separately from opioid system",
      "GABA — inhibitory amino acid neurotransmitter, not opioid peptide",
      "ACTH — co-derived from POMC but regulates cortisol, not opioid receptor",
    ],
    pediatrics:
      "Neonatal abstinence syndrome from maternal opioid use reflects fetal μ-receptor dependence on exogenous opioids, not endogenous peptides. Endogenous β-endorphin participates in stress response in infants; naloxone can precipitate withdrawal in opioid-exposed neonates.",
  },
  {
    id: "neurokinin-1-receptor",
    name: "Neurokinin 1 Receptor",
    etymology:
      "neuro- = nerve + Latin kinin = movement + 1 = first subtype + receptor = receiver — G protein–coupled receptor preferentially activated by substance P (tachykinin) in pain, emesis, and neurogenic inflammation",
    aliases: [
      "neurokinin 1",
      "neurokinin 1 receptor",
      "neurokinin-1",
      "neurokinin-1 receptor",
      "nk1",
      "nk1 receptor",
      "nk-1",
      "nk-1 receptor",
      "nk1r",
      "substance p receptor",
      "tachykinin nk1 receptor",
      "tac1 receptor",
    ],
    type: "Neurotransmitter",
    source:
      "Expressed on neurons in dorsal horn, brainstem emesis centers (area postrema, NTS), enteric nervous system, and peripheral inflammatory cells — activated by substance P released from sensory C-fibers",
    receptor:
      "GPCR (NK1R) coupled to Gq → PLC → IP₃/DAG → Ca²⁺ release and PKC activation",
    function:
      "Mediates nociceptive signaling, neurogenic inflammation (vasodilation, plasma extravasation), and emesis — central NK1 activation in chemoreceptor trigger zone and vomiting center drives delayed chemotherapy-induced nausea and vomiting.",
    clinicalRelevance: [
      "NK1 receptor antagonists (aprepitant, fosaprepitant) prevent delayed chemotherapy-induced nausea and vomiting",
      "Substance P / NK1 pathway in migraine and chronic pain sensitization",
      "Capsaicin depletes substance P from nociceptors, indirectly reducing NK1 activation",
      "NK1 antagonists combined with 5-HT₃ antagonists and dexamethasone for antiemetic triplet regimens",
    ],
    boardsPearls: [
      "Neurokinin 1 (NK1) receptor — primary receptor for substance P",
      "NK1 antagonists (aprepitant) — antiemetic for chemotherapy nausea (delayed phase)",
      "Substance P from sensory neurons → NK1 → pain and neurogenic inflammation",
      "vs 5-HT₃ receptor — ondansetron target for acute CINV; NK1 for delayed phase",
      "vs opioid receptors — separate analgesic pathway; naloxone does not block NK1",
      "Tachykinin family — substance P (NK1), neurokinin A (NK2), neurokinin B (NK3)",
    ],
    distinguishFrom: [
      "Substance P — peptide ligand, not the receptor",
      "Neurokinin 2/3 receptors — prefer neurokinin A/B; different tachykinin selectivity",
      "5-HT₃ receptor — serotonin ion channel in acute emesis; different antiemetic drug target",
      "Opioid μ receptor — endogenous opioid and morphine analgesia pathway",
      "Histamine H₁ receptor — allergy and vestibular nausea, not substance P pathway",
    ],
    pediatrics:
      "Aprepitant used at weight-based dosing for pediatric chemotherapy-induced nausea. Substance P/NK1 nociceptive biology is the same in children; NK1 antagonists do not replace opioid analgesia for severe pain.",
  },
  {
    id: "neuropeptide-y",
    name: "Neuropeptide Y",
    etymology:
      "neuro- = nerve + peptide = amino acid chain + Y = tyrosine-rich N-terminal — 36-amino-acid neuropeptide homologous to pancreatic polypeptide family regulating appetite, sympathetic tone, and vascular tone",
    aliases: [
      "neuropeptide y",
      "npy",
      "neuropeptide-y",
      "neuropeptide y peptide",
    ],
    type: "Neurotransmitter",
    source:
      "Synthesized in hypothalamic arcuate nucleus (with AgRP neurons), sympathetic ganglia, adrenal medulla, and enteric neurons — co-released with norepinephrine from sympathetic nerve terminals",
    receptor:
      "Y1, Y2, Y4, Y5 GPCRs (Gi-coupled) — Y1 and Y5 stimulate feeding; Y2 presynaptic autoreceptor inhibits further NPY release",
    function:
      "Potent orexigenic signal stimulating food intake, reduces energy expenditure, promotes vasoconstriction and modulates anxiety/seizure threshold — counter-regulates anorexigenic α-MSH/leptin pathways in hypothalamic energy balance.",
    clinicalRelevance: [
      "↑ NPY/AgRP arcuate neuron activity drives hunger — opposite of POMC/CART anorexigenic neurons",
      "Sympathetic co-transmission — NPY with NE causes sustained vasoconstriction",
      "Seizure protection and anxiolytic effects at some central Y receptors (research context)",
      "Obesity research — chronic hyperleptinemia may fail to suppress NPY (leptin resistance)",
    ],
    boardsPearls: [
      "Neuropeptide Y (NPY) — orexigenic hypothalamic peptide; stimulates appetite",
      "Arcuate nucleus — NPY/AgRP neurons (hunger) vs POMC/CART (satiety)",
      "Co-released with norepinephrine from sympathetic neurons → vasoconstriction",
      "vs leptin — anorexigenic adipokine inhibiting NPY neurons",
      "vs ghrelin — stomach-derived hunger hormone; both increase appetite via hypothalamus",
      "Pancreatic polypeptide family — NPY, PYY, PP share structural homology",
    ],
    distinguishFrom: [
      "Peptide YY (PYY) — gut hormone released postprandially to reduce appetite (anorexigenic)",
      "Pancreatic polypeptide (PP) — islet/gut peptide; related family member",
      "AgRP — orexigenic neuropeptide co-expressed with NPY in arcuate neurons",
      "α-MSH — anorexigenic POMC product opposing NPY",
      "Substance P — tachykinin pain/emesis peptide, not appetite regulator",
    ],
    pediatrics:
      "Hypothalamic appetite circuits mature in infancy; failure to thrive and obesity both involve energy-balance neuropeptide signaling. Prader-Willi syndrome causes hyperphagia through hypothalamic dysregulation including NPY pathway hyperactivity.",
  },
  {
    id: "nicotinic-acetylcholine-receptor",
    name: "Nicotinic Acetylcholine Receptor",
    etymology:
      "Latin nicotiana = tobacco plant + acetyl + Greek chole + receptor — ligand-gated cation channel activated by acetylcholine at neuromuscular junction and autonomic ganglia (named for nicotine agonism)",
    aliases: [
      "nicotinic acetylcholine",
      "nicotinic acetylcholine receptor",
      "nicotinic ach receptor",
      "nachr",
      "nicotinic receptor",
      "nm receptor",
      "nn receptor",
      "nicotinic cholinergic receptor",
      "muscle-type nicotinic receptor",
      "ganglionic nicotinic receptor",
      "acetylcholine nicotinic receptor",
    ],
    type: "Neurotransmitter",
    source:
      "Postsynaptic membrane of skeletal muscle motor end plate (Nm subtype) and postganglionic neurons in autonomic ganglia plus adrenal medulla chromaffin cells (Nn subtype) — pentameric transmembrane ion channel",
    receptor:
      "Ligand-gated nonselective cation channel (Na⁺/K⁺/Ca²⁺) — ACh binding causes depolarization; blocked by nondepolarizing neuromuscular blockers (rocuronium, vecuronium) or persistently activated by succinylcholine",
    function:
      "Mediates fast excitatory synaptic transmission at neuromuscular junction (skeletal muscle contraction) and autonomic ganglia (preganglionic → postganglionic signaling); distinct from slower muscarinic GPCR effects of ACh on target organs.",
    clinicalRelevance: [
      "Myasthenia gravis — autoantibodies destroy nicotinic ACh receptors at NMJ → fatigable weakness",
      "Neonatal myasthenia — transplacental anti-AChR antibodies",
      "Organophosphate poisoning — excess ACh causes nicotinic fasciculations, weakness, paralysis",
      "Neuromuscular blockers — nondepolarizing (competitive) and depolarizing (succinylcholine) act at nicotinic NMJ receptor",
      "Nicotine — exogenous agonist at ganglionic and CNS nicotinic receptors (addiction, ↑ BP)",
      "Curare derivatives — competitive nicotinic antagonists at NMJ",
    ],
    boardsPearls: [
      "Nicotinic ACh receptor = ligand-gated ion channel (ionotropic)",
      "Nm at neuromuscular junction; Nn at autonomic ganglia",
      "vs muscarinic — GPCR; sweat glands and target organs postganglionic parasympathetic",
      "Myasthenia gravis — antibodies to nicotinic receptor at NMJ",
      "Succinylcholine — depolarizing NMJ blocker; rocuronium — nondepolarizing competitive block",
      "Preganglionic autonomic fibers always release ACh onto nicotinic receptors",
      "Atropine blocks muscarinic only — does not reverse nicotinic paralysis (use pralidoxime for organophosphates)",
    ],
    distinguishFrom: [
      "Muscarinic acetylcholine receptor — GPCR (M1–M5); organ effectors not NMJ",
      "Acetylcholine — neurotransmitter ligand, not the receptor protein",
      "Acetylcholinesterase — degrades ACh in synaptic cleft",
      "GABA-A receptor — ligand-gated chloride channel inhibitory in CNS",
      "Nicotinic acid — niacin (vitamin B₃), unrelated to ACh receptor despite name overlap",
    ],
    pediatrics:
      "Neonatal myasthenia causes hypotonia and feeding difficulty from maternal anti-nicotinic receptor antibodies. Congenital myasthenic syndromes include nicotinic receptor subunit mutations. Succinylcholine caution in children with undiagnosed pseudocholinesterase deficiency.",
  },
  {
    id: "msh",
    name: "Melanocyte-Stimulating Hormone (α-MSH)",
    etymology:
      "Greek melas = black + kytos = cell + Latin stimulans = goading + hormone = Greek horman = to set in motion — POMC-derived peptide that stimulates melanogenesis via melanocortin receptors",
    aliases: [
      "msh",
      "melanocyte-stimulating hormone",
      "melanocyte stimulating hormone",
      "alpha-msh",
      "α-msh",
      "alpha msh",
      "melanocortin",
      "melanotropin",
    ],
    type: "Peptide hormone",
    source:
      "Cleaved from proopiomelanocortin (POMC) in anterior pituitary corticotrophs and hypothalamic arcuate POMC neurons — released with ACTH from pituitary; hypothalamic α-MSH acts on MC3R/MC4R for satiety",
    receptor:
      "Melanocortin receptors (GPCRs) — MC1R on melanocytes (↑ melanogenesis); MC3R/MC4R in hypothalamus (anorexigenic, oppose NPY/AgRP); MC2R is ACTH receptor, not primary α-MSH target",
    function:
      "Stimulates melanin synthesis in skin melanocytes (MC1R), promotes satiety and energy expenditure via hypothalamic melanocortin signaling (MC3R/MC4R), and contributes to skin pigmentation responses to UV and inflammation.",
    mnemonic:
      "MSH from POMC — Makes Skin Hue; opposes NPY appetite (Melanocortin = Makes you Cut calories).",
    clinicalRelevance: [
      "Addison disease — ↑ ACTH from POMC → excess MSH fragments → diffuse hyperpigmentation (palmar creases, buccal mucosa)",
      "Primary adrenal insufficiency vignette — hyperpigmentation links POMC/MSH to low cortisol",
      "MC4R loss-of-function mutations — common genetic obesity (impaired anorexigenic melanocortin signaling)",
      "Afamelanotide — synthetic α-MSH analog for erythropoietic protoporphyria (photoprotection)",
      "UV exposure and inflammation stimulate local melanogenesis via MC1R",
    ],
    boardsPearls: [
      "α-MSH from POMC — same precursor as ACTH and β-endorphin",
      "Addison: ↓ cortisol → ↑ ACTH/POMC → ↑ MSH → hyperpigmentation",
      "Hypothalamic α-MSH → MC4R → satiety; NPY/AgRP oppose melanocortin pathway",
      "MC1R — skin melanogenesis; red hair/fair skin polymorphisms",
      "vs ACTH — both POMC products; ACTH acts on adrenal MC2R, MSH on melanocytes/MC4R",
      "vs melanin — pigment product; MSH is hormone stimulating its synthesis",
    ],
    distinguishFrom: [
      "ACTH — POMC peptide acting on adrenal MC2R to stimulate cortisol",
      "Melanin — pigment synthesized in melanocytes, not the hormone",
      "NPY — orexigenic neuropeptide opposing α-MSH satiety signaling",
      "Melanoma — malignant melanocyte tumor; unrelated to MSH hormone physiology",
      "MSH2 — mismatch repair protein (Lynch syndrome); homonym only",
      "POMC — prohormone precursor giving ACTH, MSH, and β-endorphin",
    ],
    pediatrics:
      "Congenital adrenal hyperplasia and other causes of primary adrenal insufficiency in children cause hyperpigmentation from elevated POMC/MSH. MC4R mutations are a recognized monogenic obesity cause in pediatric patients.",
  },
  {
    id: "growth-factor",
    name: "Growth Factor",
    etymology:
      "Latin factor = agent + growth = increase in size — secreted signaling molecule that stimulates cell proliferation, differentiation, migration, or survival in target tissues",
    aliases: [
      "growth factor",
      "growth factors",
      "cell growth factor",
      "cell growth factors",
      "mitogenic factor",
      "mitogenic factors",
      "trophic factor",
      "trophic factors",
    ],
    type: "Growth factor",
    source:
      "Paracrine, autocrine, and sometimes endocrine secretion from epithelial cells, fibroblasts, platelets, endothelial cells, stromal cells, neurons, and tumors — major families include EGF, FGF, PDGF, VEGF, TGF-β, and IGF-1",
    receptor:
      "Most bind receptor tyrosine kinases (RTKs) — ligand-induced dimerization → autophosphorylation → Ras-MAPK, PI3K-Akt, and PLCγ cascades; TGF-β family uses serine/threonine kinase receptors with Smad signaling; IGF-1 binds IGF-1 receptor (RTK)",
    function:
      "Regulate embryonic development, tissue repair, angiogenesis, hematopoiesis, and organ homeostasis — coordinate cell division and survival in response to injury, growth demands, or local microenvironment signals.",
    mnemonic:
      "Growth factors Grow cells via RTKs — EGF, FGF, PDGF, VEGF (EFPV) are boards favorites.",
    clinicalRelevance: [
      "Oncogenesis — constitutive growth factor/RTK signaling (EGFR mutations, RAS, BCR-ABL)",
      "Targeted cancer therapy — erlotinib/gefitinib (EGFR), bevacizumab (VEGF), imatinib (BCR-ABL tyrosine kinase)",
      "Wound healing — PDGF and VEGF recruit fibroblasts and endothelial cells",
      "Achondroplasia — constitutive FGFR3 signaling inhibits endochondral bone growth",
      "Pulmonary fibrosis — TGF-β drives fibroblast activation and collagen deposition",
      "GH–IGF-1 axis — growth hormone stimulates hepatic IGF-1, a key growth factor for linear growth",
    ],
    boardsPearls: [
      "Growth factor → usually RTK → MAPK and PI3K pathways → proliferation/survival",
      "EGF/EGFR, FGF/FGFR, PDGF/PDGFR, VEGF/VEGFR — memorize ligand–receptor pairs",
      "Ligand binding → receptor dimerization → autophosphorylation → signal transduction",
      "vs cytokine — overlap; growth factors emphasize mitogenesis and tissue remodeling",
      "vs peptide hormone — hormones often endocrine (insulin, GH); growth factors often paracrine",
      "vs steroid hormone — lipophilic nuclear receptor signaling, not membrane RTK",
      "TGF-β — growth factor superfamily using Smad pathway, not classic RTK",
      "vs peptide growth factor — growth factor is umbrella concept; peptide growth factor specifies polypeptide ligands",
    ],
    distinguishFrom: [
      "Peptide growth factor — subset of secreted polypeptide mitogens (EGF, FGF family)",
      "Cytokine — immune/inflammatory signaling peptides (ILs, TNF); functional overlap",
      "Peptide hormone — endocrine regulators (insulin, TSH); many act systemically",
      "Steroid hormone — intracellular/nuclear receptor, not RTK ligand",
      "Second messenger — intracellular signal (cAMP), not extracellular growth factor",
      "Growth hormone — pituitary hormone stimulating IGF-1; not synonymous with all growth factors",
      "IGF-1 — specific growth factor downstream of GH; growth factor is broader category",
    ],
    pediatrics:
      "FGFR3 mutations cause achondroplasia presenting at birth. GH deficiency lowers IGF-1 growth factor signaling → short stature treatable with recombinant GH. Pediatric cancers may exploit growth factor/RTK pathways.",
  },
  {
    id: "epidermal-growth-factor",
    name: "Epidermal Growth Factor (EGF)",
    etymology:
      "Greek epi = upon + derma = skin + growth + factor — peptide mitogen first isolated from mouse submaxillary glands by Stanley Cohen (Nobel 1986)",
    aliases: [
      "epidermal growth factor",
      "egf",
      "urogastrone",
    ],
    type: "Growth factor",
    source:
      "Salivary glands, duodenal Brunner's glands, kidneys, platelets, macrophages, and many epithelial tissues — autocrine/paracrine secretion; also found in breast milk and saliva",
    receptor:
      "EGFR (ErbB1/HER1) — receptor tyrosine kinase; ligand binding → EGFR dimerization → trans-autophosphorylation of tyrosine residues → phosphotyrosine docking sites recruit GRB2-SOS (Ras-MAPK), PI3K-Akt, and PLCγ cascades",
    function:
      "Potent mitogen for epithelial cells, fibroblasts, and endothelial cells — drives cell proliferation, differentiation, migration, and survival. Essential for wound healing, GI mucosal repair, and embryonic development. Brunner's glands secrete EGF to protect duodenal mucosa.",
    clinicalRelevance: [
      "Brunner's glands of duodenum secrete EGF + bicarbonate — protects proximal duodenal mucosa from gastric acid",
      "Wound healing — EGF promotes re-epithelialization and granulation tissue formation",
      "Cancer — autocrine EGF/EGFR loops drive tumor growth; EGFR mutations in NSCLC adenocarcinoma → erlotinib, gefitinib, osimertinib",
      "Anti-EGFR monoclonal antibodies (cetuximab, panitumumab) block EGF binding — used in colorectal cancer (RAS wild-type)",
      "EGF in breast milk — contributes to neonatal gut maturation",
    ],
    boardsPearls: [
      "EGF = ligand; EGFR = receptor (ErbB1/HER1) — don't confuse with eGFR (estimated glomerular filtration rate)",
      "Brunner's glands (duodenal submucosa) secrete EGF + mucus + bicarbonate — classic histology question",
      "EGF → EGFR → Ras-MAPK pathway → cell proliferation; constitutive activation = oncogenesis",
      "Stanley Cohen & Rita Levi-Montalcini — Nobel 1986 for discovery of EGF and NGF",
      "EGF family includes EGF, TGF-α, amphiregulin, epiregulin — all bind EGFR",
      "TGF-α (not TGF-β) is an EGF family member that also signals through EGFR",
    ],
    distinguishFrom: [
      "EGFR — the receptor, not the ligand; EGFR mutations are what's targeted in NSCLC",
      "TGF-α — EGF family member also binding EGFR; often produced by tumors (autocrine loop)",
      "TGF-β — completely different superfamily; Smad signaling; immunosuppressive and pro-fibrotic",
      "NGF — nerve growth factor; neuronal survival/differentiation; different receptor (TrkA)",
      "eGFR — estimated glomerular filtration rate; renal function measure, unrelated",
      "VEGF — vascular endothelial growth factor; angiogenesis, not epithelial proliferation",
    ],
    pediatrics:
      "EGF in breast milk aids neonatal intestinal mucosal maturation and repair. Brunner's gland hyperplasia is rare in children. EGFR pathway is involved in some pediatric gliomas.",
  },
  {
    id: "phosphotyrosine",
    name: "Phosphotyrosine",
    etymology:
      "Greek phosphoros = light-bearing (phosphate group) + tyros = cheese (tyrosine first isolated from cheese casein by Liebig, 1846)",
    aliases: [
      "phosphotyrosine",
      "phosphotyrosines",
      "p-tyr",
      "ptyr",
      "tyrosine phosphorylation",
    ],
    type: "Signaling pathway",
    source:
      "Generated by tyrosine kinases (receptor tyrosine kinases like EGFR, PDGFR, insulin receptor; and non-receptor kinases like Src, Abl, JAK, BTK) that transfer γ-phosphate from ATP to the hydroxyl group of tyrosine residues on substrate proteins",
    receptor:
      "Recognized by SH2 (Src homology 2) domains and PTB (phosphotyrosine-binding) domains on downstream signaling proteins — these domains dock onto specific phosphotyrosine motifs to assemble signaling complexes",
    function:
      "Phosphotyrosine residues serve as molecular switches and docking sites that recruit and activate downstream signaling proteins. RTK autophosphorylation creates specific phosphotyrosine patterns → recruit distinct SH2-containing adaptors (GRB2 → Ras-MAPK, PI3K p85 → Akt, PLCγ, STATs) → amplify and diversify the signal.",
    mnemonic:
      "pTyr = Parking spots — phosphotyrosines are 'parking spots' where SH2-domain proteins dock to start signaling cascades",
    clinicalRelevance: [
      "BCR-ABL (CML) — constitutive tyrosine kinase → persistent phosphotyrosine signaling → uncontrolled proliferation; imatinib blocks this",
      "EGFR mutations (NSCLC) — constitutive autophosphorylation → permanent phosphotyrosine docking sites → Ras-MAPK/PI3K always on",
      "Insulin receptor — tyrosine kinase; insulin binding → autophosphorylation → IRS-1 phosphotyrosine → PI3K-Akt → GLUT4 translocation",
      "JAK-STAT pathway — JAKs phosphorylate receptor tyrosines → STATs dock via SH2 domains → dimerize → translocate to nucleus",
      "Phosphatases (SHP-1, SHP-2, PTP1B) dephosphorylate phosphotyrosine → terminate signaling; PTP1B is a diabetes drug target",
    ],
    boardsPearls: [
      "Tyrosine kinase → phosphotyrosine → SH2 domain docking → signal transduction (Ras-MAPK, PI3K-Akt, STAT)",
      "RTK autophosphorylation = the receptor phosphorylates its OWN tyrosines after ligand-induced dimerization",
      "SH2 domains read phosphotyrosine + surrounding residues → specificity of signaling complex assembly",
      "Imatinib inhibits BCR-ABL tyrosine kinase → no phosphotyrosine → no downstream signaling → CML remission",
      "Serine/threonine kinases (PKA, PKC, Raf) are far more abundant but phosphotyrosine signaling is disproportionately important in growth control and cancer",
      "Phosphotyrosine is <1% of total protein phosphorylation but drives most oncogenic signaling",
    ],
    distinguishFrom: [
      "Phosphoserine / phosphothreonine — much more abundant (~98% of phosphorylation); recognized by 14-3-3 and other non-SH2 domains",
      "SH2 domain — the reader/docking module that binds phosphotyrosine; not the modification itself",
      "SH3 domain — binds proline-rich motifs, NOT phosphotyrosine",
      "Tyrosine kinase — the enzyme that creates phosphotyrosine; phosphotyrosine is the product",
      "Tyrosine kinase inhibitor (TKI) — drug that blocks kinase activity → prevents phosphotyrosine generation",
    ],
  },
];

const signalingById = new Map(
  SIGNALING_MOLECULES.map((entry) => [entry.id, entry]),
);

export function getSignalingById(id: string): SignalingEntry | undefined {
  return signalingById.get(id);
}

export interface SignalingAliasMatch {
  alias: string;
  signalingId: string;
}

export function buildSignalingAliasIndex(): SignalingAliasMatch[] {
  const matches: SignalingAliasMatch[] = [];
  for (const entry of SIGNALING_MOLECULES) {
    for (const alias of entry.aliases) {
      matches.push({ alias: alias.toLowerCase(), signalingId: entry.id });
    }
  }
  return matches.sort((a, b) => b.alias.length - a.alias.length);
}
