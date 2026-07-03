export interface ToxinEntry {
  id: string;
  name: string;
  etymology: string;
  aliases: string[];
  source: string;
  type: string;
  mechanism: string;
  target: string;
  diseases: string[];
  mnemonic?: string;
  boardsPearls: string[];
  distinguishFrom?: string[];
  pediatrics?: string;
}

export const TOXINS: ToxinEntry[] = [
  {
    id: "shiga-toxin",
    name: "Shiga toxin",
    etymology:
      "Named for Kiyoshi Shiga, who discovered Shigella dysenteriae in 1897",
    aliases: [
      "shiga toxin",
      "shiga-like toxin",
      "verotoxin",
      "stx",
      "stx1",
      "stx2",
    ],
    source:
      "Shigella dysenteriae type 1 (Shiga toxin); enterohemorrhagic E. coli / EHEC O157:H7 (Shiga-like toxin / Stx1, Stx2)",
    type: "AB₅ toxin",
    mechanism:
      "B pentamer binds Gb3 (globotriaosylceramide) receptors on host cell surface → endocytosis → A subunit cleaves 28S rRNA of the 60S ribosomal subunit (N-glycosidase activity) → irreversible halt of protein synthesis → cell death. Preferentially damages renal glomerular endothelial cells and intestinal epithelium.",
    target: "28S rRNA in the 60S ribosomal subunit; Gb3-expressing endothelial cells (especially renal glomeruli)",
    diseases: [
      "Bacillary dysentery — bloody diarrhea, tenesmus, fever (Shigella)",
      "Hemorrhagic colitis — bloody diarrhea without fever (EHEC O157:H7)",
      "Hemolytic uremic syndrome (HUS) — microangiopathic hemolytic anemia + thrombocytopenia + acute renal failure, classically post-EHEC diarrhea",
    ],
    mnemonic:
      "SHIGa toxin → SHIts blood + Gets HUS; targets 60S (SIXty-S → Shiga SIXty)",
    boardsPearls: [
      "EHEC: do NOT treat with antibiotics — lysis releases more Shiga toxin → ↑ risk of HUS",
      "HUS triad: microangiopathic hemolytic anemia (schistocytes) + thrombocytopenia + renal failure",
      "Shiga toxin = identical mechanism to ricin (both are N-glycosidases cleaving 28S rRNA)",
      "Gb3 receptors are concentrated on renal glomerular endothelium → explains renal tropism in HUS",
      "Stx2 (EHEC) is more strongly associated with HUS than Stx1",
      "Sorbitol-MacConkey agar: EHEC O157:H7 does NOT ferment sorbitol (colorless colonies)",
    ],
    distinguishFrom: [
      "Cholera toxin — ADP-ribosylates Gs → ↑ cAMP → secretory (watery, rice-water) diarrhea; no bloody stool",
      "Heat-labile toxin (LT) of ETEC — same Gs mechanism as cholera toxin; traveler's diarrhea",
      "Shigella exotoxin vs endotoxin — Shiga toxin is the exotoxin; LPS endotoxin also contributes to sepsis",
      "Ricin — same ribosome-inactivating mechanism but from castor beans, not bacteria",
    ],
    pediatrics:
      "HUS is the most common cause of acute renal failure in children. Classic presentation: child with bloody diarrhea → 5–10 days later develops pallor, petechiae, oliguria. Supportive care only (no antibiotics, no anti-diarrheals). Most children recover renal function.",
  },
  {
    id: "exotoxin-a",
    name: "Exotoxin A",
    etymology:
      "Greek exo- = outside + Latin toxicum = poison + 'A' designating the primary exotoxin of Pseudomonas aeruginosa",
    aliases: [
      "exotoxin a",
      "pseudomonas exotoxin a",
      "pe toxin",
      "eta",
      "pea",
    ],
    source: "Pseudomonas aeruginosa",
    type: "AB toxin (ADP-ribosyltransferase)",
    mechanism:
      "B domain binds α2-macroglobulin receptor (LRP1/CD91) on host cells → receptor-mediated endocytosis → acidic endosome triggers translocation of catalytic A domain into cytoplasm → A domain ADP-ribosylates elongation factor 2 (EF-2) at the diphthamide residue → irreversible inactivation of EF-2 → complete halt of protein synthesis → cell death. Identical mechanism to diphtheria toxin.",
    target: "Elongation factor 2 (EF-2) — diphthamide residue (modified histidine)",
    diseases: [
      "Pseudomonas pneumonia — necrotizing, especially in CF and ventilated ICU patients",
      "Pseudomonas sepsis / bacteremia — high mortality; toxin contributes to tissue destruction and immune evasion",
      "Burn wound infections — P. aeruginosa colonizes burns; Exotoxin A causes local tissue necrosis",
      "Corneal ulcers / keratitis — contact lens wearers; local cytotoxicity from toxin",
    ],
    mnemonic:
      "Exotoxin A = EF-2 Assassin; same kill as Diphtheria (both ADP-ribosylate EF-2) — 'Diphtheria and Pseudomonas are EF-2 killers'",
    boardsPearls: [
      "Exotoxin A and diphtheria toxin share the SAME mechanism — ADP-ribosylation of EF-2 at diphthamide → halt protein synthesis",
      "Different receptor: diphtheria toxin binds HB-EGF; Exotoxin A binds LRP1/CD91 (α2-macroglobulin receptor)",
      "Most virulent P. aeruginosa strains produce Exotoxin A — it is the organism's most toxic extracellular product",
      "P. aeruginosa also produces other virulence factors: elastase, phospholipase C, pyocyanin (blue-green pigment), endotoxin (LPS)",
      "Pyocyanin generates reactive oxygen species → tissue damage + impairs ciliary function",
      "CF patients are chronically colonized with P. aeruginosa → Exotoxin A contributes to progressive lung destruction",
      "Anti-Pseudomonal antibiotics: piperacillin-tazobactam, cefepime, ceftazidime, carbapenems (meropenem), aminoglycosides, fluoroquinolones",
    ],
    distinguishFrom: [
      "Diphtheria toxin — same EF-2 ADP-ribosylation mechanism but from Corynebacterium diphtheriae; encoded by β-prophage; causes pseudomembranous pharyngitis and myocarditis",
      "Cholera toxin — ADP-ribosylates Gsα (NOT EF-2) → ↑ cAMP → secretory diarrhea",
      "Pertussis toxin — ADP-ribosylates Giα (NOT EF-2) → ↑ cAMP → lymphocytosis, whooping cough",
      "Shiga toxin — inhibits protein synthesis too but by cleaving 28S rRNA (N-glycosidase), NOT by ADP-ribosylating EF-2",
    ],
    pediatrics:
      "P. aeruginosa is the leading cause of chronic pulmonary infection and mortality in cystic fibrosis. Early childhood acquisition with mucoid strains is associated with worse outcomes. Exotoxin A contributes to the necrotizing pneumonia seen in CF exacerbations. Aggressive anti-pseudomonal regimens and airway clearance are cornerstones of CF pulmonary care.",
  },
  {
    id: "diphtheria-toxin",
    name: "Diphtheria toxin",
    etymology:
      "Greek diphthera = leather/membrane (referring to the pseudomembrane) + Latin toxicum = poison",
    aliases: [
      "diphtheria toxin",
      "corynebacterium diphtheriae toxin",
      "diphtheria exotoxin",
      "dt",
    ],
    source:
      "Corynebacterium diphtheriae — only toxigenic strains lysogenized by β-prophage (tox⁺ gene encoded by bacteriophage, not bacterial chromosome)",
    type: "AB toxin (ADP-ribosyltransferase)",
    mechanism:
      "B fragment binds heparin-binding epidermal growth factor precursor (HB-EGF) on host cells → receptor-mediated endocytosis → acidic pH in endosome triggers translocation of A fragment into cytoplasm → A fragment ADP-ribosylates elongation factor 2 (EF-2) at the diphthamide residue (a uniquely modified histidine) → irreversible inactivation of EF-2 → complete halt of protein synthesis → cell death. Heart and neural tissue are particularly susceptible.",
    target: "Elongation factor 2 (EF-2) — diphthamide residue",
    diseases: [
      "Pharyngeal/tonsillar diphtheria — gray-white pseudomembrane in oropharynx that bleeds when scraped; sore throat, low-grade fever, cervical lymphadenopathy ('bull neck')",
      "Myocarditis — toxin-mediated cardiac damage; dilated cardiomyopathy, arrhythmias, heart block; leading cause of death",
      "Neuropathy — demyelinating polyneuropathy; cranial nerves first (palatal paralysis, diplopia), then peripheral motor neuropathy weeks later",
      "Cutaneous diphtheria — chronic non-healing ulcer with gray membrane; more common in tropics",
    ],
    mnemonic:
      "ABCDEFG — ADP-ribosylation, Beta-prophage encodes toxin, Corynebacterium, Diphtheriae, EF-2 target, Fatal myocarditis, Gray pseudomembrane",
    boardsPearls: [
      "Toxin gene is on β-prophage — non-lysogenized C. diphtheriae are nontoxigenic",
      "Diphtheria toxin and Pseudomonas Exotoxin A share identical mechanism (ADP-ribosylate EF-2) but bind different receptors (HB-EGF vs LRP1/CD91)",
      "Elek test — in vitro immunodiffusion test to confirm toxin production by C. diphtheriae isolate",
      "Gram stain: Gram-positive rods in V and L shapes (Chinese letter pattern); metachromatic (volutin) granules on Albert or Löffler stain",
      "Culture on Löffler coagulated serum medium (enhances growth) or tellurite agar (selective — black colonies)",
      "Treatment: diphtheria antitoxin (DAT) neutralizes unbound toxin + antibiotics (erythromycin or penicillin) to kill organism",
      "DTaP (children) / Tdap (adults) vaccine contains inactivated toxoid — prevents toxin-mediated disease",
      "Pseudomembrane = fibrin, dead epithelial cells, WBCs, bacteria; obstruction risk in children (airway smaller)",
    ],
    distinguishFrom: [
      "Exotoxin A (Pseudomonas) — same EF-2 target and ADP-ribosylation mechanism; different organism, different receptor",
      "Cholera toxin — ADP-ribosylates Gsα (NOT EF-2) → ↑ cAMP → secretory diarrhea",
      "Pertussis toxin — ADP-ribosylates Giα (NOT EF-2) → ↑ cAMP → lymphocytosis",
      "Shiga toxin — halts protein synthesis by cleaving 28S rRNA (N-glycosidase), not ADP-ribosylation of EF-2",
      "Tetanus toxin (tetanospasmin) — cleaves SNARE proteins, blocks inhibitory neurotransmitter release → spastic paralysis; no effect on protein synthesis",
    ],
    pediatrics:
      "DTaP vaccine series (2, 4, 6, 15–18 months, 4–6 years) prevents diphtheria in children. Pharyngeal diphtheria in unimmunized children carries high risk of airway obstruction due to small caliber airways. Myocarditis is the most common cause of death. Bull neck appearance from cervical lymphadenopathy and soft tissue edema is a classic pediatric boards image.",
  },
  {
    id: "adenylate-cyclase-toxin",
    name: "Adenylate cyclase toxin",
    etymology:
      "Greek adenos = gland (adenine base) + Latin cyclus = circle (cyclizes ATP) + Greek toxikon = poison — bacterial toxin with intrinsic adenylate cyclase enzyme activity that floods host cells with cAMP",
    aliases: [
      "adenylate cyclase toxin",
      "act",
      "cyaa",
      "bordetella adenylate cyclase",
      "adenylyl cyclase toxin",
      "ac toxin",
    ],
    source:
      "Bordetella pertussis — secreted RTX (repeats-in-toxin) family toxin; also found in B. bronchiseptica and B. parapertussis",
    type: "RTX toxin with intrinsic adenylate cyclase (AC) catalytic domain",
    mechanism:
      "Binds αMβ2 integrin (CR3/CD11b/CD18) on neutrophils, macrophages, and dendritic cells → inserts into host cell membrane forming pores → catalytic AC domain enters cytoplasm and is activated by host calmodulin → converts ATP to supraphysiologic levels of cAMP → cAMP overload disrupts phagocyte oxidative burst, chemotaxis, and superoxide production → impairs innate immune killing of B. pertussis. Pore-forming activity also directly lyses immune cells at high concentrations.",
    target: "Phagocytes (neutrophils, macrophages, dendritic cells) — CR3/CD11b/CD18 integrin",
    diseases: [
      "Whooping cough (pertussis) — ACT is a critical early virulence factor enabling B. pertussis to resist innate immune clearance during initial respiratory tract colonization",
      "Contributes to the characteristic lymphocytosis indirectly — by crippling phagocyte function, shifts immune balance (pertussis toxin is the primary cause of lymphocytosis via Giα ADP-ribosylation)",
    ],
    mnemonic:
      "ACT = 'Adenylate Cyclase Toxin ACTs on phagocytes' — raises cAMP in neutrophils/macrophages → they can't ACT (phagocytose/kill bacteria)",
    boardsPearls: [
      "ACT is calmodulin-activated — host calmodulin binds the bacterial AC domain → massively amplifies cyclase activity inside the phagocyte",
      "ACT vs pertussis toxin — both raise cAMP but via different mechanisms: ACT has intrinsic adenylate cyclase activity (directly makes cAMP); pertussis toxin ADP-ribosylates Giα → blocks inhibition of host adenylate cyclase → ↑ cAMP",
      "ACT targets phagocytes via CR3 → impairs oxidative burst and chemotaxis → B. pertussis survives on airway mucosa",
      "B. pertussis virulence factor summary: pertussis toxin (Giα ADP-ribosylation → lymphocytosis), FHA (adhesin), ACT (cAMP in phagocytes), tracheal cytotoxin (ciliary damage), pertactin (adhesin)",
      "RTX toxin family — ACT belongs to the same family as E. coli hemolysin (HlyA); RTX toxins form pores in target cell membranes",
      "ACT is NOT in the acellular pertussis vaccine — DTaP/Tdap contains pertussis toxoid + FHA ± pertactin ± fimbriae, but not ACT",
      "Tracheal cytotoxin — another pertussis virulence factor; damages ciliated epithelium (mucociliary escalator); different from ACT",
    ],
    distinguishFrom: [
      "Pertussis toxin — AB₅ toxin that ADP-ribosylates Giα → ↑ cAMP in diverse cell types + lymphocytosis; different mechanism from ACT's intrinsic cyclase",
      "Cholera toxin — ADP-ribosylates Gsα → ↑ cAMP; targets intestinal epithelium → secretory diarrhea; not an adenylate cyclase itself",
      "Edema toxin (Bacillus anthracis) — also an adenylate cyclase (edema factor/EF) activated by calmodulin; produces edema in anthrax; structurally and functionally analogous to ACT's catalytic domain",
      "Tracheal cytotoxin — peptidoglycan fragment that kills ciliated cells; no adenylate cyclase activity",
      "FHA — adhesin protein, not a toxin; mediates attachment rather than immune evasion via cAMP",
    ],
    pediatrics:
      "ACT contributes to pertussis severity in infants and young children by disabling innate immune defenses in the airway. Infants <6 months are most vulnerable (before completing primary DTaP series). Maternal Tdap vaccination (third trimester) provides passive anti-pertussis antibodies. ACT itself is not a vaccine antigen, but antibodies against other virulence factors (pertussis toxoid, FHA) are protective.",
  },
  {
    id: "phospholipase-c",
    name: "Phospholipase C",
    etymology:
      "Greek phosphoros = light-bearing + Greek lipos = fat + Greek -ase = enzyme + C = cleaves on the glycerol side of the phosphodiester bond — enzyme that hydrolyzes phospholipids at the sn-3 position",
    aliases: [
      "phospholipase c",
      "plc",
      "alpha toxin",
      "lecithinase",
      "clostridium perfringens alpha toxin",
    ],
    source:
      "Clostridium perfringens (alpha toxin — most important virulence factor), Pseudomonas aeruginosa (PlcH — hemolytic phospholipase C), Listeria monocytogenes (PI-PLC and PC-PLC — phagosomal escape), Bacillus cereus, Staphylococcus aureus (beta-toxin/sphingomyelinase C)",
    type: "Phospholipase / lecithinase (zinc-dependent metalloenzyme in C. perfringens)",
    mechanism:
      "Hydrolyzes phosphatidylcholine (lecithin) and sphingomyelin in host cell membranes → disrupts membrane integrity → cell lysis. C. perfringens alpha toxin: cleaves lecithin in RBC membranes (→ hemolysis), muscle cell membranes (→ myonecrosis), and platelet membranes (→ thrombocytopenia + DIC). Also generates diacylglycerol (DAG) and inositol phosphates → activates host signaling cascades → amplifies inflammatory response.",
    target: "Phospholipids (phosphatidylcholine/lecithin, sphingomyelin) in eukaryotic cell membranes",
    diseases: [
      "Gas gangrene (clostridial myonecrosis) — C. perfringens alpha toxin destroys muscle tissue; crepitus (gas in tissue from anaerobic fermentation); rapid progression; surgical emergency",
      "Hemolysis — alpha toxin lyses RBCs → intravascular hemolysis → anemia, jaundice, hemoglobinuria",
      "DIC — platelet destruction + endothelial damage → disseminated intravascular coagulation",
      "Pseudomonas tissue destruction — PlcH contributes to lung injury in pneumonia and burn wound infections",
    ],
    mnemonic:
      "Alpha toxin = 'A Lecithinase Producing Havoc on Membranes' — Lecithinase → Lysis → Gas gangrene",
    boardsPearls: [
      "C. perfringens alpha toxin = lecithinase (phospholipase C) — the most important virulence factor in gas gangrene",
      "Nagler reaction — alpha toxin produces opacity on egg yolk agar (lecithin hydrolysis) → inhibited by specific antitoxin on one half of plate → identifies C. perfringens",
      "Gas gangrene: crepitus on palpation + foul-smelling wound + rapid tissue necrosis + large Gram-positive rods with NO spores in tissue (spores form only in adverse conditions, not actively growing in tissue)",
      "Double-zone hemolysis on blood agar = C. perfringens — inner zone of complete hemolysis (alpha toxin) + outer zone of partial hemolysis (theta toxin/perfringolysin O)",
      "Treatment of gas gangrene: surgical debridement (primary) + IV penicillin + clindamycin (↓ toxin production); hyperbaric oxygen adjunctive",
      "Listeria PI-PLC and PC-PLC — work with listeriolysin O (LLO) to lyse phagosomal/vacuolar membranes → escape into cytoplasm → actin-based motility",
      "vs phospholipase A₂ — cleaves at sn-2 position releasing arachidonic acid (PGE₂, leukotrienes); different enzyme, different role (inflammation not membrane lysis)",
    ],
    distinguishFrom: [
      "Phospholipase A₂ (PLA₂) — cleaves sn-2 fatty acid from phospholipids → releases arachidonic acid → eicosanoid synthesis (prostaglandins, leukotrienes); involved in inflammation, NOT membrane destruction like PLC alpha toxin",
      "Perfringolysin O (theta toxin) — C. perfringens pore-forming cholesterol-dependent cytolysin; contributes to hemolysis and tissue damage alongside alpha toxin",
      "C. perfringens enterotoxin — causes food poisoning (watery diarrhea); acts on tight junctions, NOT a phospholipase",
      "Streptolysin O — Streptococcal cholesterol-dependent cytolysin; oxygen-labile; ASO titer used diagnostically; different from phospholipase C",
      "Sphingomyelinase (S. aureus beta-toxin) — a type of phospholipase C specific for sphingomyelin; hot-cold hemolysis phenomenon",
    ],
    pediatrics:
      "Gas gangrene from C. perfringens can occur in children after penetrating trauma, compound fractures, or surgical wounds. Neonatal gas gangrene (omphalitis) is rare but rapidly fatal. Rapid surgical debridement is life-saving. Clostridial food poisoning (enterotoxin, different from alpha toxin) causes self-limited watery diarrhea and is common in children after consuming improperly stored meats.",
  },
  {
    id: "heat-labile-toxin",
    name: "Heat-labile toxin",
    etymology:
      "Latin labile = liable to slip/change (destroyed by heat at 60°C) — toxin that loses activity upon heating; 'LT' abbreviation",
    aliases: [
      "heat-labile toxin",
      "heat labile toxin",
      "lt",
      "lt toxin",
      "etec lt",
      "labile toxin",
    ],
    source:
      "Enterotoxigenic E. coli (ETEC) — the most common cause of traveler's diarrhea worldwide",
    type: "AB₅ toxin (structurally and functionally similar to cholera toxin)",
    mechanism:
      "B pentamer binds GM1 ganglioside on intestinal epithelial cell surface → receptor-mediated endocytosis → A subunit ADP-ribosylates the Gsα subunit of the stimulatory G protein → permanently activates adenylyl cyclase → ↑ intracellular cAMP → activation of CFTR chloride channel → massive Cl⁻ secretion into intestinal lumen → Na⁺ and water follow osmotically → profuse watery (secretory) diarrhea. Identical mechanism to cholera toxin.",
    target: "Gsα subunit of stimulatory G protein → adenylyl cyclase activation → CFTR Cl⁻ channel",
    diseases: [
      "Traveler's diarrhea — profuse watery (rice-water-like) diarrhea; most common infectious cause of diarrhea in travelers to developing countries",
      "Secretory diarrhea in children in endemic areas — major cause of infant morbidity/mortality in developing countries",
    ],
    mnemonic:
      "LT = Labile = Like cholera toxin — 'Labile Loves Gs' (ADP-ribosylates Gsα → ↑ cAMP)",
    boardsPearls: [
      "LT mechanism = cholera toxin mechanism — both ADP-ribosylate Gsα → ↑ cAMP → secretory diarrhea; same GM1 receptor",
      "LT is heat-LABILE (destroyed at 60°C); ST is heat-STABLE (survives 100°C)",
      "ETEC produces LT, ST, or both — LT acts via cAMP; ST acts via cGMP; both cause watery diarrhea",
      "Traveler's diarrhea: ETEC is #1 cause; also Campylobacter, Shigella, Salmonella, norovirus",
      "No inflammatory markers in stool — secretory diarrhea (no blood, no WBCs, no mucus); unlike Shigella/EHEC which are invasive/bloody",
      "Treatment: oral rehydration therapy (ORT) is cornerstone; antibiotics (azithromycin or fluoroquinolone) shorten illness if severe",
      "Cholera toxin vs LT: structurally homologous AB₅ toxins, identical Gsα target; cholera = V. cholerae, LT = ETEC",
      "vs pertussis toxin — pertussis toxin ADP-ribosylates Giα (inhibitory G protein) → also ↑ cAMP but by removing the brake, not stepping on the gas",
    ],
    distinguishFrom: [
      "Heat-stable toxin (ST) — ETEC; activates guanylyl cyclase → ↑ cGMP → secretory diarrhea via different second messenger",
      "Cholera toxin — identical mechanism to LT but from Vibrio cholerae; rice-water diarrhea; more severe volume loss",
      "Pertussis toxin — ADP-ribosylates Giα (NOT Gsα) → ↑ cAMP by different route; respiratory pathogen, not enteric",
      "Shiga toxin — inhibits protein synthesis (ribosome inactivation); causes bloody diarrhea + HUS; different mechanism entirely",
      "C. difficile toxin A/B — glucosylate Rho GTPases → cytoskeletal disruption → inflammatory diarrhea; not ADP-ribosylation",
    ],
    pediatrics:
      "ETEC is a leading cause of diarrheal death in children <5 years in developing countries. LT-producing ETEC causes dehydrating watery diarrhea. Oral rehydration solution (ORS) is the most important intervention — reduces mortality dramatically. No approved ETEC vaccine yet for widespread use. Breastfeeding is protective (anti-LT antibodies in breast milk).",
  },
  {
    id: "heat-stable-toxin",
    name: "Heat-stable toxin",
    etymology:
      "Latin stabilis = standing firm (survives boiling at 100°C) — small peptide toxin that retains activity after heating; 'ST' abbreviation",
    aliases: [
      "heat-stable toxin",
      "heat stable toxin",
      "st",
      "st toxin",
      "sta",
      "stb",
      "etec st",
      "stable toxin",
    ],
    source:
      "Enterotoxigenic E. coli (ETEC) — often co-produced with heat-labile toxin (LT)",
    type: "Small peptide toxin (STa = 18–19 amino acids; guanylyl cyclase activator)",
    mechanism:
      "STa binds and activates guanylyl cyclase C (GC-C) receptor on the luminal surface of intestinal epithelial cells → ↑ intracellular cGMP → activates CFTR chloride channel (via cGMP-dependent protein kinase II) → Cl⁻ secretion into lumen + inhibition of NHE3 (Na⁺/H⁺ exchanger) → ↓ Na⁺ and water absorption → net secretory diarrhea. STa mimics endogenous guanylin/uroguanylin (the natural ligands of GC-C).",
    target: "Guanylyl cyclase C (GC-C) receptor on intestinal epithelial brush border → ↑ cGMP",
    diseases: [
      "Traveler's diarrhea — watery, non-bloody secretory diarrhea (same clinical picture as LT-mediated diarrhea)",
      "Infantile diarrhea in developing countries — major cause of dehydration and death in children <5",
    ],
    mnemonic:
      "ST = Stable = Stimulates Guanylyl cyclase → ↑ cGMP; 'ST Stays hot and makes cGMP'",
    boardsPearls: [
      "ST → ↑ cGMP (via guanylyl cyclase C); LT → ↑ cAMP (via Gsα ADP-ribosylation) — both cause secretory diarrhea through CFTR activation but via different second messengers",
      "STa mimics guanylin/uroguanylin — endogenous peptides that normally regulate intestinal fluid secretion",
      "Linaclotide (IBS-C drug) is a GC-C agonist — pharmacologically mimics STa mechanism → ↑ cGMP → ↑ intestinal fluid secretion → relieves constipation",
      "ST is a tiny peptide (18–19 aa) — heat stability comes from multiple intramolecular disulfide bonds that resist thermal denaturation",
      "ETEC can produce LT alone, ST alone, or BOTH — strains producing both tend to cause more severe diarrhea",
      "Secretory diarrhea = large-volume watery stool, no blood/WBCs/mucus, persists with fasting (osmotic diarrhea stops with fasting)",
      "Stool osmotic gap <50 mOsm/kg = secretory; >125 mOsm/kg = osmotic — boards loves this distinction",
    ],
    distinguishFrom: [
      "Heat-labile toxin (LT) — ADP-ribosylates Gsα → ↑ cAMP; same clinical result (secretory diarrhea) but different second messenger; LT is destroyed by heat, ST survives boiling",
      "Cholera toxin — identical to LT mechanism (Gsα → ↑ cAMP); from V. cholerae not E. coli",
      "Shiga toxin — ribosome inactivation → bloody diarrhea + HUS; EHEC not ETEC; completely different mechanism",
      "C. perfringens enterotoxin — pore-forming toxin disrupting tight junctions; self-limited food poisoning",
      "Guanylin/uroguanylin — endogenous GC-C ligands that ST mimics; normal physiologic intestinal regulators",
    ],
    pediatrics:
      "ST-producing ETEC is a major cause of dehydrating diarrhea in infants and young children in the developing world. ORS is life-saving. Zinc supplementation reduces duration and severity of diarrheal episodes in children. The pharmacologic GC-C agonist linaclotide (used for IBS-C in adults) exploits the same receptor that ST activates — illustrates toxin mechanism becoming therapeutic target.",
  },
];

const toxinById = new Map(TOXINS.map((entry) => [entry.id, entry]));

export function getToxinById(id: string): ToxinEntry | undefined {
  return toxinById.get(id);
}

export interface ToxinAliasMatch {
  alias: string;
  toxinId: string;
}

export function buildToxinAliasIndex(): ToxinAliasMatch[] {
  const matches: ToxinAliasMatch[] = [];
  for (const entry of TOXINS) {
    for (const alias of entry.aliases) {
      matches.push({ alias: alias.toLowerCase(), toxinId: entry.id });
    }
  }
  return matches.sort((a, b) => b.alias.length - a.alias.length);
}
