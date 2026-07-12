export interface MicrobialClassificationEntry {
  id: string;
  name: string;
  etymology: string;
  aliases: string[];
  definition: string;
  examples: string[];
  clinicalSignificance: string[];
  identification: string[];
  mnemonic?: string;
  boardsPearls: string[];
  distinguishFrom?: string[];
  pediatrics?: string;
}

export const MICROBIAL_CLASSIFICATION: MicrobialClassificationEntry[] = [
  {
    id: "facultative-anaerobe",
    name: "Facultative anaerobe",
    etymology:
      "Latin facultas = capability + Greek an- = without + aēr = air + bios = life",
    aliases: [
      "facultative anaerobe",
      "facultative anaerobic",
      "facultative organism",
    ],
    definition:
      "Organism that generates energy by aerobic respiration when oxygen is present but can switch to fermentation or anaerobic respiration in its absence.",
    examples: [
      "Staphylococcus aureus",
      "Escherichia coli",
      "Listeria monocytogenes",
      "Streptococcus species (most are facultative)",
      "Enterococcus species",
      "Salmonella",
      "Corynebacterium diphtheriae",
    ],
    clinicalSignificance: [
      "Can colonize and infect both oxygenated tissues (skin, blood) and anaerobic niches (abscesses, deep tissues)",
      "Frequently isolated in mixed aerobic–anaerobic wound infections",
      "Empiric antibiotic regimens for intra-abdominal infections must cover facultative organisms (e.g. E. coli) alongside strict anaerobes",
    ],
    identification: [
      "Growth on both aerobic and anaerobic culture plates",
      "Thioglycolate broth: growth throughout the medium, heaviest near the top",
    ],
    mnemonic:
      "FACultative = FACes both ways — grows WITH or WITHOUT O₂",
    boardsPearls: [
      "Facultative anaerobe ≠ aerotolerant anaerobe — facultative organisms prefer O₂ when available; aerotolerant organisms (e.g. Lactobacillus) gain no benefit from it",
      "Most clinically important Gram-negative rods (Enterobacteriaceae) are facultative anaerobes",
      "Obligate aerobes (Mycobacterium, Nocardia, Pseudomonas) cannot survive without O₂ → lung apices favored",
      "Obligate anaerobes (Clostridium, Bacteroides, Actinomyces) are killed by O₂ → abscess/foul-smelling infections",
    ],
    distinguishFrom: [
      "Obligate aerobe — requires O₂ (Mycobacterium, Nocardia, Pseudomonas: 'Nagging Pests Must Breathe')",
      "Obligate anaerobe — killed by O₂ (Clostridium, Bacteroides, Actinomyces)",
      "Aerotolerant anaerobe — does not use O₂ but tolerates it (Lactobacillus, Streptococcus pyogenes by some classifications)",
    ],
    pediatrics:
      "Neonatal sepsis organisms (E. coli, GBS) are facultative anaerobes, enabling colonization across birth canal, skin, and bloodstream environments.",
  },
  {
    id: "urease-positive",
    name: "Urease-positive",
    etymology:
      "Greek ouron = urine + -ase = enzyme suffix — enzyme that hydrolyzes urea",
    aliases: [
      "urease-positive",
      "urease positive",
      "urease producer",
      "urease producing",
    ],
    definition:
      "Organism that produces urease, an enzyme that hydrolyzes urea into ammonia (NH₃) and CO₂, raising local pH.",
    examples: [
      "Proteus mirabilis — alkaline urine → struvite (staghorn) stones",
      "Helicobacter pylori — survives gastric acid via urease-generated ammonia cloud",
      "Ureaplasma urealyticum — urease needed for ATP generation",
      "Klebsiella pneumoniae",
      "Cryptococcus neoformans (fungal, also urease-positive)",
      "Nocardia (variable)",
    ],
    clinicalSignificance: [
      "H. pylori urease neutralizes gastric acid → colonization of gastric mucosa → gastritis, peptic ulcers, gastric adenocarcinoma, MALToma",
      "Proteus urease alkalinizes urine → struvite (magnesium ammonium phosphate) stone formation → staghorn calculi",
      "Ammonia production is directly cytotoxic to epithelium",
    ],
    identification: [
      "Christensen urea agar — turns pink/magenta when urease splits urea (ammonia raises pH → phenol red indicator turns pink)",
      "Rapid urease test (CLO test) — biopsy-based test for H. pylori",
      "Urea breath test — ¹³C- or ¹⁴C-labeled urea given orally; labeled CO₂ in breath confirms active H. pylori urease activity",
    ],
    mnemonic:
      "CHUCK Pees on Urea — Cryptococcus, H. pylori, Ureaplasma, C(K)lebsiella, Proteus",
    boardsPearls: [
      "Struvite stones = 'infection stones' — strongly associated with urease-positive organisms, especially Proteus",
      "H. pylori urease is the basis of the urea breath test (non-invasive) and rapid urease / CLO test (invasive, biopsy)",
      "Alkaline urine pH (>7) with recurrent UTIs → suspect urease-producing organism (Proteus)",
      "Ureaplasma lacks a cell wall (Mollicutes) — urease is its only energy-generating mechanism",
    ],
    distinguishFrom: [
      "Urease-negative enteric organisms — E. coli, Salmonella, Shigella (helps differentiate on biochemical testing)",
    ],
  },
  {
    id: "encapsulated",
    name: "Encapsulated organism",
    etymology: "Latin en- = in + capsula = small box/container",
    aliases: [
      "encapsulated",
      "encapsulated organism",
      "encapsulated bacteria",
      "encapsulated bacterium",
      "capsulated",
      "polysaccharide capsule",
      "bacterial capsule",
    ],
    definition:
      "Organism surrounded by a polysaccharide capsule that inhibits complement deposition and phagocytosis, making opsonization (by antibodies or C3b) essential for clearance.",
    examples: [
      "Streptococcus pneumoniae — most common cause of community-acquired pneumonia, meningitis in adults",
      "Haemophilus influenzae type b — epiglottitis, meningitis in unvaccinated children",
      "Neisseria meningitidis — meningococcemia, meningitis",
      "Klebsiella pneumoniae — currant-jelly sputum, alcoholics/diabetics",
      "Escherichia coli (K1 capsule) — neonatal meningitis",
      "Salmonella typhi (Vi capsule)",
      "Group B Streptococcus (S. agalactiae) — neonatal sepsis/meningitis",
      "Cryptococcus neoformans — meningitis in immunocompromised",
      "Pseudomonas aeruginosa (mucoid capsule in CF patients)",
    ],
    clinicalSignificance: [
      "Capsule is the major virulence factor — antiphagocytic, prevents C3b deposition",
      "Asplenic / hyposplenic patients (sickle cell, splenectomy) at extreme risk for overwhelming post-splenectomy infection (OPSI) with encapsulated organisms",
      "Complement deficiencies (especially C3, terminal components) → recurrent infections with encapsulated bacteria",
      "Vaccines against encapsulated organisms target the capsular polysaccharide (conjugate vaccines convert T-independent → T-dependent response)",
    ],
    identification: [
      "Quellung reaction — capsular swelling with type-specific antisera (classically for S. pneumoniae)",
      "India ink — negative staining reveals capsule as clear halo (Cryptococcus neoformans)",
      "Mucoid colonies on culture — mucoid appearance reflects heavy capsule production",
    ],
    mnemonic:
      "Some Killers Have Pretty Nice Capsules — Strep pneumo, Klebsiella, H. influenzae, Pseudomonas, Neisseria, Cryptococcus (+ E. coli, Salmonella, GBS)",
    boardsPearls: [
      "Asplenic patients need vaccination against S. pneumoniae, H. influenzae b, N. meningitidis + daily prophylactic penicillin",
      "Conjugate vaccines (e.g. PCV13, Hib) link capsular polysaccharide to protein carrier → T-cell-dependent response → effective in children <2 years",
      "Polysaccharide-only vaccines (e.g. PPSV23) elicit T-independent B-cell response → poor in children <2 years",
      "Quellung = German for 'swelling' — capsule visibly swells when mixed with specific antisera",
      "IgG2 subclass deficiency → recurrent sinopulmonary infections with encapsulated organisms",
    ],
    distinguishFrom: [
      "Non-encapsulated organisms — rely on other virulence factors (pili, toxins, intracellular survival) rather than antiphagocytic capsule",
      "Biofilm — extracellular matrix produced by bacteria on surfaces; distinct from individual cell capsules",
    ],
    pediatrics:
      "Children <2 years cannot mount effective T-independent antibody responses to polysaccharide antigens → conjugate vaccines (Hib, PCV13) are critical. Neonates at risk for E. coli K1 and GBS meningitis.",
  },
  {
    id: "lactose-fermenting",
    name: "Lactose-fermenting",
    etymology:
      "Latin lac = milk + -ose = sugar suffix + Latin fermentare = to cause to rise/leaven",
    aliases: [
      "lactose-fermenting",
      "lactose fermenting",
      "lactose fermenter",
      "lactose-fermenting bacteria",
      "lactose-fermenting organism",
    ],
    definition:
      "Gram-negative enteric bacterium that possesses the enzymes (β-galactosidase, galactoside permease) to ferment lactose, producing acid that turns pH-indicator media pink or dark.",
    examples: [
      "Escherichia coli — pink colonies on MacConkey; green metallic sheen on EMB",
      "Klebsiella pneumoniae — mucoid pink colonies on MacConkey",
      "Enterobacter — pink colonies on MacConkey",
      "Citrobacter",
      "Serratia marcescens — slow/late lactose fermenter",
    ],
    clinicalSignificance: [
      "MacConkey agar differentiates lactose fermenters (pink) from non-fermenters (colorless) — critical for identifying enteric pathogens",
      "Non-lactose fermenters (Salmonella, Shigella, Proteus) are more likely primary enteric pathogens",
      "Lactose fermenters are generally part of normal gut flora (E. coli) but can still cause UTIs, sepsis, pneumonia",
    ],
    identification: [
      "MacConkey agar — pink/red colonies (acid from lactose fermentation turns neutral red indicator)",
      "EMB (Eosin-Methylene Blue) agar — dark purple colonies with green metallic sheen (E. coli); pink colonies (other lactose fermenters)",
      "ONPG test — detects β-galactosidase in slow/late fermenters",
    ],
    mnemonic:
      "Lactose is KEE(n)CS — Klebsiella, E. coli, Enterobacter, Citrobacter, Serratia",
    boardsPearls: [
      "MacConkey agar = selective (bile salts + crystal violet inhibit Gram-positives) AND differential (lactose fermentation → pink colonies)",
      "EMB agar: green metallic sheen is classic for E. coli — strong acid production precipitates dye",
      "Non-lactose fermenters on MacConkey are colorless — think Salmonella, Shigella, Proteus",
      "Serratia marcescens is a slow (late) lactose fermenter and can produce red pigment (prodigiosin) at 25°C",
    ],
    distinguishFrom: [
      "Non-lactose fermenter — colorless on MacConkey (Salmonella, Shigella, Proteus, Pseudomonas)",
      "Slow/late lactose fermenter — Serratia, Citrobacter can appear non-fermenting early but turn pink with prolonged incubation",
    ],
    pediatrics:
      "E. coli (lactose-fermenting K1 strain) is the #1 cause of Gram-negative neonatal meningitis. Identifying lactose fermentation on culture helps narrow differential in pediatric UTIs and bacteremia.",
  },
  {
    id: "enteric",
    name: "Enteric bacteria",
    etymology:
      "Greek enterikos = of the intestine, from enteron = intestine/gut",
    aliases: [
      "enteric",
      "enteric bacteria",
      "enteric organism",
      "enterobacteriaceae",
      "enteric gram-negative rod",
    ],
    definition:
      "Family Enterobacteriaceae: Gram-negative, facultatively anaerobic rods that inhabit the GI tract. Ferment glucose, reduce nitrates to nitrites, and are oxidase-negative. Includes both normal flora and major pathogens.",
    examples: [
      "Escherichia coli — most common cause of UTI, Gram-negative neonatal meningitis (K1)",
      "Klebsiella pneumoniae — pneumonia in alcoholics/diabetics, currant-jelly sputum",
      "Proteus mirabilis — UTI with staghorn (struvite) stones, swarming motility",
      "Enterobacter — nosocomial infections, resistant to many β-lactams",
      "Serratia marcescens — nosocomial, red pigment (prodigiosin)",
      "Salmonella — gastroenteritis (non-typhoidal), typhoid fever (S. typhi)",
      "Shigella — bacillary dysentery, low inoculum, no animal reservoir",
      "Citrobacter",
      "Yersinia — mesenteric lymphadenitis (pseudoappendicitis), plague",
    ],
    clinicalSignificance: [
      "All produce LPS endotoxin (lipid A) → sepsis, DIC, septic shock via TNF-α / IL-1 release",
      "Most common cause of UTI (E. coli ~80% of uncomplicated UTIs)",
      "Most common cause of Gram-negative sepsis / bacteremia in hospitalized patients",
      "Oxidase-negative distinguishes Enterobacteriaceae from Pseudomonas (oxidase-positive)",
    ],
    identification: [
      "MacConkey agar — selective for Gram-negatives; differentiates lactose fermenters (pink) from non-fermenters (colorless)",
      "EMB agar — green metallic sheen = E. coli (strong acid from lactose fermentation)",
      "Oxidase test: negative (vs Pseudomonas = positive)",
      "Biochemical panels: TSI, urease, indole, citrate, motility differentiate genera",
    ],
    mnemonic:
      "Enterics are 'Oxidase-Negative Facultative Gram-Negative Rods' — if it's oxidase-positive, it's NOT Enterobacteriaceae (think Pseudomonas)",
    boardsPearls: [
      "Oxidase-negative = Enterobacteriaceae; oxidase-positive Gram-negative rod = Pseudomonas (not an enteric)",
      "All ferment glucose; lactose fermentation subdivides them (E. coli, Klebsiella = yes; Salmonella, Shigella = no)",
      "Endotoxin (lipid A of LPS) is released on bacterial lysis → fever, shock, DIC",
      "Nitrate reduction to nitrite is the basis of the urine dipstick nitrite test for UTI",
    ],
    distinguishFrom: [
      "Pseudomonas aeruginosa — Gram-negative rod but oxidase-positive, non-fermenter, NOT Enterobacteriaceae",
      "Vibrio — Gram-negative curved rod, oxidase-positive; not classified as Enterobacteriaceae",
      "Bacteroides — obligate anaerobe, not a facultative enteric",
    ],
    pediatrics:
      "E. coli K1 is the #1 cause of Gram-negative neonatal meningitis. Salmonella bacteremia is more common in young children (especially with sickle cell disease — functional asplenia). Shigella can cause seizures in children even before diarrhea onset.",
  },
  {
    id: "k-capsule",
    name: "K capsule (K antigen)",
    etymology:
      "K from German Kapsel = capsule — designation in the Kauffman–White serotyping scheme for Enterobacteriaceae surface antigens (O = somatic/LPS, H = flagellar, K = capsular)",
    aliases: [
      "k capsule",
      "k antigen",
      "k1 capsule",
      "k1 antigen",
      "capsular k antigen",
    ],
    definition:
      "Polysaccharide capsular antigen found on certain Enterobacteriaceae (especially E. coli). The K1 capsule is composed of polysialic acid, which mimics human neural cell adhesion molecule (NCAM), enabling immune evasion.",
    examples: [
      "E. coli K1 — polysialic acid capsule; #1 cause of Gram-negative neonatal meningitis",
      "E. coli K5 — heparan sulfate–like capsule; associated with UTI strains",
      "Klebsiella K antigens — thick mucoid capsule producing characteristic currant-jelly sputum",
    ],
    clinicalSignificance: [
      "K1 capsule mimics host NCAM → poor immunogenicity → evades complement and phagocytosis",
      "K1 E. coli colonizes neonatal GI tract (acquired from maternal vaginal flora) → bacteremia → meningitis across immature blood-brain barrier",
      "K capsule blocks access of antibodies and complement to underlying O antigen (LPS)",
      "K antigen typing is used epidemiologically (e.g. O157:H7:K- for EHEC — note EHEC typically lacks K antigen)",
    ],
    identification: [
      "Serotyping with anti-K antisera",
      "K capsule can mask O antigen on agglutination testing — boiling the sample destroys K antigen, exposing O antigen",
      "Mucoid colonies on culture suggest heavy capsule production",
    ],
    mnemonic:
      "K = Kapsel (German) = Capsule; K1 = #1 cause of Gram-negative neonatal meningitis (K-1, number-1)",
    boardsPearls: [
      "Enterobacteriaceae antigens: O = sOmatic (LPS/cell wall), H = flagellar (Hauch = German for 'breath/film'), K = Kapsular",
      "K1 polysialic acid mimics human NCAM → molecular mimicry → poor neonatal immune response",
      "GBS (Group B Strep) is #1 overall cause of neonatal meningitis; E. coli K1 is #1 Gram-negative cause",
      "Heavily encapsulated Klebsiella (K antigens) → mucoid colonies → 'currant-jelly' sputum in pneumonia",
    ],
    distinguishFrom: [
      "O antigen — somatic antigen (LPS outer polysaccharide); determines serogroup (e.g. O157)",
      "H antigen — flagellar protein antigen; determines serotype within serogroup (e.g. H7)",
      "Vi antigen — capsular virulence antigen specific to Salmonella typhi (analogous to K but uses Vi designation)",
      "Polysaccharide capsule (general) — see 'encapsulated organism' entry; K antigen is the specific Enterobacteriaceae nomenclature",
    ],
    pediatrics:
      "E. coli K1 neonatal meningitis: acquired during vaginal delivery from colonized mother. Presents in first week of life with poor feeding, lethargy, bulging fontanelle. Empiric treatment: ampicillin + gentamicin (or cefotaxime).",
  },
  {
    id: "oocyst",
    name: "Oocyst",
    etymology:
      "Greek ōon = egg + kystis = bladder/sac — the encysted zygote stage of apicomplexan and coccidian parasites",
    aliases: [
      "oocyst",
      "oocysts",
    ],
    definition:
      "Thick-walled environmentally resistant stage produced by coccidian/apicomplexan parasites after sexual reproduction. Contains sporozoites that are infectious upon ingestion. Key transmission vehicle for Cryptosporidium, Toxoplasma gondii, Cyclospora, and Isospora (Cystoisospora).",
    examples: [
      "Cryptosporidium parvum — acid-fast oocysts in stool; chlorine-resistant; AIDS chronic diarrhea",
      "Toxoplasma gondii — oocysts shed in cat feces; sporulate in environment → infectious",
      "Cyclospora cayetanensis — acid-fast oocysts; larger than Cryptosporidium; needs TMP-SMX",
      "Cystoisospora (Isospora) belli — acid-fast oocysts; AIDS diarrhea; TMP-SMX",
    ],
    clinicalSignificance: [
      "Oocyst wall resists chlorination → waterborne outbreaks (Cryptosporidium pool/water supply outbreaks)",
      "Toxoplasma oocysts in cat litter → primary infection risk for pregnant women (congenital toxoplasmosis)",
      "Modified acid-fast stain detects coccidian oocysts in stool — standard Gram/O&P may miss them",
      "Oocysts require sporulation in the environment to become infectious (Toxoplasma: 1–5 days outside cat)",
    ],
    identification: [
      "Modified acid-fast (Kinyoun) stain of stool — oocysts appear red/pink on green/blue background",
      "Stool antigen detection / PCR (Cryptosporidium, Giardia panel)",
      "Autofluorescence under UV — Cyclospora oocysts autofluoresce (Cryptosporidium does not)",
      "Size helps differentiate: Cryptosporidium ~4–6 µm, Cyclospora ~8–10 µm, Isospora ~25–30 µm",
    ],
    mnemonic:
      "Acid-fast oocysts in stool: 'CCIs are acid-fast' — Cryptosporidium, Cyclospora, Isospora (Cystoisospora)",
    boardsPearls: [
      "Acid-fast oocysts in stool + AIDS diarrhea = Cryptosporidium (most common); also Cyclospora, Isospora",
      "Cryptosporidium oocysts resist chlorine → pool/water outbreaks; need filtration or UV treatment",
      "Toxoplasma: cat feces → oocysts → sporulation → ingestion → tachyzoites (acute) → bradyzoites (latent tissue cysts)",
      "Pregnant women should avoid cat litter — risk of ingesting sporulated Toxoplasma oocysts",
      "Oocyst ≠ cyst: oocysts are the product of sexual reproduction; cysts (e.g. Giardia) are vegetative dormant forms",
    ],
    distinguishFrom: [
      "Cyst — dormant vegetative form (Giardia, Entamoeba); NOT the product of sexual reproduction; not acid-fast",
      "Trophozoite — active feeding/motile form (Giardia, Entamoeba, Trichomonas)",
      "Spore (bacterial) — endospore of Clostridium/Bacillus; completely different biology",
      "Egg/ovum (helminth) — multicellular parasite eggs (Ascaris, Schistosoma); not protozoal oocysts",
    ],
    pediatrics:
      "Cryptosporidium is a common cause of daycare-associated diarrheal outbreaks (oocysts in pools, water play). Congenital toxoplasmosis from maternal primary infection (oocyst ingestion) → chorioretinitis, hydrocephalus, intracranial calcifications.",
  },
  {
    id: "bactericidal",
    name: "Bactericidal",
    etymology:
      "Latin bacterium = small rod + -cida = killer (from caedere = to cut/kill) — agent that kills bacteria",
    aliases: [
      "bactericidal",
      "bactericidal antibiotic",
      "bactericidal agent",
      "bactericidal drug",
    ],
    definition:
      "An antimicrobial agent that directly kills bacteria (↓ colony count ≥99.9% / ≥3-log reduction in 18–24 hours). Distinguished from bacteriostatic agents, which only inhibit growth. Bactericidal drugs are required for serious infections where host immune defenses are inadequate (endocarditis, meningitis, neutropenic fever).",
    examples: [
      "Penicillins / β-lactams — inhibit cell wall transpeptidase → osmotic lysis",
      "Cephalosporins — same mechanism as penicillins",
      "Carbapenems (imipenem, meropenem) — broadest-spectrum β-lactams",
      "Vancomycin — binds D-Ala-D-Ala; prevents cell wall cross-linking",
      "Aminoglycosides (gentamicin, tobramycin) — irreversibly bind 30S → misread mRNA → defective proteins → cell death",
      "Fluoroquinolones (ciprofloxacin, levofloxacin) — inhibit DNA gyrase (topoisomerase II) and topoisomerase IV",
      "Metronidazole — free radicals damage DNA in anaerobes/protozoa",
      "Daptomycin — depolarizes bacterial cell membrane",
      "Isoniazid — bactericidal against actively growing M. tuberculosis",
      "Trimethoprim-sulfamethoxazole (TMP-SMX) — bactericidal in combination (each alone is bacteriostatic)",
    ],
    clinicalSignificance: [
      "Endocarditis — bactericidal agents required (bacteria sequestered in vegetations, poor immune access)",
      "Meningitis — bactericidal agents needed (limited immune effectors in CSF)",
      "Neutropenic fever — bactericidal preferred (host neutrophils unavailable to finish off inhibited bacteria)",
      "Osteomyelitis — prolonged bactericidal therapy needed to penetrate bone",
      "Bacteriostatic agents may be adequate for most other infections in immunocompetent patients",
    ],
    identification: [
      "Minimum bactericidal concentration (MBC) — lowest concentration that kills ≥99.9% of bacteria",
      "MBC/MIC ratio ≤4 = bactericidal; >4 = bacteriostatic for that organism",
      "Time-kill curves — plot log CFU/mL vs time; ≥3-log kill at 24h = bactericidal",
    ],
    mnemonic:
      "Bactericidal drugs: 'Always Very Finely Quash Pathogens' — Aminoglycosides, Vancomycin, Fluoroquinolones, β-lactams (Penicillins/Cephalosporins), Metronidazole. Or think: '-cidal drugs target structures/processes whose disruption = cell death (wall, DNA, membrane)'",
    boardsPearls: [
      "Bactericidal = kills; bacteriostatic = inhibits growth (host immune system finishes the job)",
      "β-lactams + aminoglycosides = synergistic bactericidal combination (enterococcal endocarditis)",
      "Bactericidal + bacteriostatic together can be antagonistic — bacteriostatic slows growth, but some bactericidal drugs (β-lactams) require actively growing cells to kill",
      "Aminoglycosides are concentration-dependent killers; β-lactams are time-dependent killers",
      "Some drugs are bacteriostatic at low concentrations, bactericidal at high (e.g. chloramphenicol against some organisms)",
      "MBC = minimum bactericidal concentration; MIC = minimum inhibitory concentration",
    ],
    distinguishFrom: [
      "Bacteriostatic — inhibits growth without killing; includes tetracyclines, macrolides (erythromycin), chloramphenicol, clindamycin, linezolid, TMP or sulfonamides alone, tigecycline",
      "Fungicidal vs fungistatic — analogous concept for antifungals (amphotericin B = fungicidal; fluconazole = fungistatic)",
      "Minimum inhibitory concentration (MIC) — lowest concentration that prevents visible growth; does not distinguish -cidal from -static",
    ],
    pediatrics:
      "Neonatal meningitis and sepsis require bactericidal regimens (ampicillin + gentamicin or cefotaxime). Bacteriostatic agents alone are inadequate for neonatal CNS infections due to immature immune system.",
  },
  {
    id: "trophozoite",
    name: "Trophozoite",
    etymology:
      "Greek tropho = nourishment + zoon = animal + -ite = stage — the actively feeding, motile form of a protozoan",
    aliases: [
      "trophozoite",
      "trophozoites",
    ],
    definition:
      "The active, motile, metabolically active feeding stage of protozoan parasites. Trophozoites replicate by binary fission, cause tissue damage, and are responsible for clinical disease symptoms. They are fragile and do not survive outside the host (unlike cysts/oocysts).",
    examples: [
      "Entamoeba histolytica — trophozoites with ingested RBCs (pathognomonic); flask-shaped colonic ulcers",
      "Giardia lamblia — pear-shaped trophozoite with 2 nuclei ('owl-eye face'), 4 pairs of flagella; duodenal/jejunal attachment",
      "Trichomonas vaginalis — pear-shaped flagellated trophozoite; NO cyst form (trophozoite only → STI only)",
      "Naegleria fowleri — amoeboid trophozoite in CSF; primary amebic meningoencephalitis",
      "Plasmodium — ring-form trophozoite inside RBCs (blood smear diagnosis)",
      "Toxoplasma gondii — tachyzoite (rapidly dividing trophozoite) vs bradyzoite (encysted latent form)",
    ],
    clinicalSignificance: [
      "Trophozoites cause active disease — tissue invasion, inflammation, cell destruction",
      "Trophozoites are fragile → cannot survive environmental exposure → not the transmissible form (cysts/oocysts are)",
      "Exception: Trichomonas has NO cyst form → trophozoite is both the disease-causing AND transmitted form (direct contact only)",
      "Diagnosis often relies on identifying trophozoites: wet mount (Trichomonas), stool O&P (Entamoeba, Giardia), blood smear (Plasmodium), CSF wet mount (Naegleria)",
    ],
    identification: [
      "Stool ova and parasites (O&P) — trophozoites seen in fresh/liquid stool samples; cysts in formed stool",
      "Wet mount — motile trophozoites (Trichomonas on vaginal wet prep, Naegleria in CSF)",
      "Peripheral blood smear — intraerythrocytic ring trophozoites (Plasmodium)",
      "Trichrome stain — Entamoeba histolytica trophozoites with ingested RBCs",
      "Fresh specimens essential — trophozoites degrade quickly; preserved specimens show cysts better",
    ],
    mnemonic:
      "TROPHOzoite = TROPHy hunter — actively feeding, moving, and causing damage; CYST = dormant survival pod for transmission",
    boardsPearls: [
      "Trophozoite = active disease form; cyst/oocyst = transmission/environmental survival form",
      "Entamoeba histolytica trophozoites ingesting RBCs distinguishes pathogenic E. histolytica from non-pathogenic E. dispar",
      "Giardia trophozoite attaches to duodenal/jejunal brush border → malabsorption without invasion",
      "Trichomonas = no cyst → trophozoite-only lifecycle → cannot survive in environment → STI transmission only",
      "Plasmodium ring trophozoite in RBCs = diagnostic finding on blood smear; 'banana-shaped' gametocyte in P. falciparum",
      "Toxoplasma tachyzoite (acute) vs bradyzoite (latent cyst) — reactivation in AIDS converts bradyzoites back to tachyzoites",
    ],
    distinguishFrom: [
      "Cyst — dormant thick-walled form for environmental survival and fecal-oral transmission (Giardia, Entamoeba); NOT the disease-causing form",
      "Oocyst — product of sexual reproduction in apicomplexans (Cryptosporidium, Toxoplasma); environmentally resistant",
      "Sporozoite — infectious form released from oocyst/mosquito salivary gland; invades host cells to become trophozoite",
      "Schizont — multinucleated replicative stage (Plasmodium) that ruptures to release merozoites",
    ],
    pediatrics:
      "Giardia trophozoite attachment to jejunal villi causes malabsorption and failure to thrive in children (daycare outbreaks). Plasmodium trophozoites in pediatric cerebral malaria cause diffuse capillary sequestration. Neonatal exposure to Trichomonas trophozoites during delivery can cause vaginal discharge or respiratory symptoms.",
  },
  {
    id: "ssrna-virus",
    name: "ssRNA virus",
    etymology:
      "ss = single-stranded + RNA = ribonucleic acid — viruses whose genome consists of a single strand of RNA",
    aliases: [
      "ssrna",
      "ssrna virus",
      "single-stranded rna virus",
      "single-stranded rna",
      "single stranded rna",
    ],
    definition:
      "Viruses with a genome composed of single-stranded RNA. Divided into positive-sense (+ssRNA, genome directly serves as mRNA for translation) and negative-sense (−ssRNA, genome must first be transcribed into complementary mRNA by viral RNA-dependent RNA polymerase). This distinction determines whether the virus carries its own polymerase in the virion.",
    examples: [
      "+ssRNA (positive-sense): Picornaviridae (Poliovirus, Rhinovirus, HAV, Coxsackie, Echovirus), Flaviviridae (HCV, Dengue, Zika, West Nile, Yellow Fever), Togaviridae (Alphavirus: Chikungunya, EEE, WEE), Matonaviridae (Rubella), Coronaviridae (SARS-CoV-2), Caliciviridae (Norovirus, HEV), Retroviridae (HIV — +ssRNA but uses reverse transcriptase)",
      "−ssRNA (negative-sense): Orthomyxoviridae (Influenza), Paramyxoviridae (Measles, Mumps, RSV, Parainfluenza), Rhabdoviridae (Rabies), Filoviridae (Ebola, Marburg), Bunyavirales (Hantavirus, Rift Valley Fever), Arenaviridae (LCMV, Lassa)",
      "Segmented −ssRNA: Orthomyxoviridae (Influenza — 8 segments), Bunyavirales (3 segments), Arenaviridae (2 segments)",
    ],
    clinicalSignificance: [
      "+ssRNA = genome is ready-to-translate mRNA → naked +ssRNA is infectious on its own (can hijack ribosomes immediately upon entry)",
      "−ssRNA = genome is antisense → must carry RNA-dependent RNA polymerase (RdRp) in virion to make mRNA → naked −ssRNA is NOT infectious",
      "Segmented genomes allow reassortment (antigenic shift) — Influenza segments reassort in co-infected cells → pandemic strains",
      "RNA viruses have high mutation rates (no proofreading by RdRp) → antigenic drift, drug resistance, quasispecies",
      "Retroviruses (HIV) are +ssRNA but unique: reverse transcriptase → dsDNA → integrates into host genome",
    ],
    identification: [
      "+ssRNA: genome directly translatable; naked RNA is infectious; polymerase NOT in virion (except Retroviruses)",
      "−ssRNA: genome needs transcription first; naked RNA NOT infectious; RdRp MUST be carried in virion",
      "Segmented vs non-segmented: key for reassortment potential (segmented = can swap gene segments between strains in co-infection)",
    ],
    mnemonic:
      "Positive-sense = 'Positive attitude, ready to go' — genome directly translates like mRNA. Negative-sense = 'Negative, needs work first' — must be converted to mRNA before translation. 'Always Bring Polymerase for Negative feelings' — negative-sense viruses MUST Bring their own Polymerase.",
    boardsPearls: [
      "+ssRNA naked genome is infectious (acts as mRNA) — −ssRNA naked genome is NOT infectious (needs polymerase to make mRNA first)",
      "−ssRNA viruses MUST carry RdRp in virion — without it, genome is useless; this is a classic boards distinction",
      "Segmented −ssRNA viruses: 'BOAR' — Bunyavirales, Orthomyxo (Influenza), Arenaviridae, Reoviridae (dsRNA but segmented too)",
      "Influenza antigenic shift = reassortment of 8 genome segments in co-infected host (pig = 'mixing vessel') → pandemic",
      "Antigenic drift = point mutations from RdRp errors → seasonal flu; applies to all RNA viruses",
      "Retroviruses (HIV) break the +ssRNA rule — carry reverse transcriptase, not standard RdRp; genome → dsDNA → integration",
      "All −ssRNA viruses are enveloped — there are NO naked −ssRNA viruses (need envelope + polymerase to be viable)",
      "Caliciviridae (Norovirus) and Picornaviridae are +ssRNA, naked (no envelope), icosahedral — classic non-enveloped +ssRNA",
    ],
    distinguishFrom: [
      "dsRNA virus — double-stranded RNA; Reoviridae (Rotavirus, Coltivirus); segmented; carries RdRp like −ssRNA",
      "dsDNA virus — double-stranded DNA; most DNA viruses (Herpes, Adeno, Papilloma, Pox); replicate in nucleus (except Poxvirus)",
      "ssDNA virus — single-stranded DNA; Parvoviridae (Parvovirus B19); smallest DNA virus",
      "+ssRNA vs −ssRNA — the single most tested virology classification distinction on boards",
      "Retrovirus — technically +ssRNA but uses reverse transcriptase → dsDNA → integration; does NOT follow standard +ssRNA lifecycle",
    ],
    pediatrics:
      "Many key pediatric pathogens are ssRNA: RSV (−ssRNA, #1 cause bronchiolitis), Rotavirus (dsRNA but related concept), Measles/Mumps (−ssRNA paramyxovirus), Rubella (+ssRNA matonavirus), Coxsackievirus (hand-foot-mouth, +ssRNA picorna), Rhinovirus (+ssRNA, common cold). Understanding +ssRNA vs −ssRNA helps predict which viruses can be targeted by polymerase inhibitors and why some viral genomes are more mutagenic.",
  },
  {
    id: "togavirus",
    name: "Togavirus",
    etymology:
      "Latin toga = cloak + Latin virus = poison — enveloped +ssRNA virus family (Togaviridae) named for viral envelope resembling a cloak",
    aliases: [
      "togavirus",
      "togaviruses",
      "togaviridae",
      "togavirus family",
      "alpha virus family",
    ],
    definition:
      "Family of enveloped positive-sense single-stranded RNA viruses — clinically important genus Alphavirus includes mosquito-borne arboviruses causing fever, rash, and arthralgia; replicate in cytoplasm; not segmented.",
    examples: [
      "Alphavirus — Chikungunya virus (severe arthralgia), Eastern equine encephalitis (EEE), Western equine encephalitis (WEE), Venezuelan equine encephalitis (VEE)",
      "Rubella — reclassified to Matonaviridae (Rubivirus); NOT Togaviridae on current taxonomy but historically grouped",
      "Sindbis virus — prototype alphavirus",
    ],
    clinicalSignificance: [
      "Alphaviruses transmitted by Aedes and other mosquitoes — arboviral febrile illness",
      "Chikungunya — debilitating symmetric polyarthralgia; Aedes vector (overlaps dengue geography)",
      "Equine encephalitides — EEE has high mortality; WEE milder; mosquito-borne CNS disease",
      "+ssRNA enveloped — genome directly translatable as mRNA",
    ],
    identification: [
      "Serology (IgM/IgG) or PCR for specific alphavirus",
      "Travel/endemic exposure history — geographic association",
      "CSF pleocytosis in encephalitic presentations",
    ],
    mnemonic:
      "RNA · ss · enveloped · (+) sense — Togaviridae Alphavirus: Chikungunya, EEE, WEE (rubella is Matonaviridae now)",
    boardsPearls: [
      "Togaviridae = Alphavirus genus high-yield — Chikungunya, EEE, WEE",
      "Chikungunya — Aedes-borne; fever + rash + severe arthralgia (vs dengue flavivirus)",
      "Rubella is NOT Togaviridae — now Matonaviridae (Rubivirus)",
      "vs Flaviviridae — dengue, Zika, West Nile, HCV; also +ssRNA enveloped but different family",
      "vs Paramyxovirus — measles/mumps are −ssRNA enveloped, not togavirus",
      "Arbovirus = arthropod-borne; many alphaviruses are arboviruses",
    ],
    distinguishFrom: [
      "Matonaviridae — rubella (Rubivirus); formerly classified with togaviruses",
      "Flaviviridae — dengue, Zika, West Nile, yellow fever, HCV; +ssRNA enveloped arboviruses",
      "Paramyxoviridae — measles, mumps, RSV; −ssRNA enveloped",
      "Picornaviridae — enterovirus, rhinovirus; +ssRNA naked",
      "Alphavirus — genus within Togaviridae; chikungunya and equine encephalitis viruses",
    ],
    pediatrics:
      "Chikungunya causes significant arthralgia in children during outbreaks. EEE can cause severe pediatric encephalitis with high morbidity. Rubella (matonavirus, not togavirus) teratogenicity is the classic congenital infection boards topic.",
  },
  {
    id: "matonavirus",
    name: "Matonavirus",
    etymology:
      "matrix + RNA + virus — family name Matonaviridae for enveloped +ssRNA viruses including rubella (Rubivirus genus)",
    aliases: [
      "matonavirus",
      "matonaviruses",
      "matonaviridae",
      "matonavirus family",
      "rubivirus family",
    ],
    definition:
      "Family of enveloped positive-sense single-stranded RNA viruses — genus Rubivirus contains rubella virus (German measles); distinct from paramyxoviruses (measles/rubeola) and from Togaviridae (alphaviruses).",
    examples: [
      "Rubivirus — rubella virus (German measles, three-day measles)",
      "Congenital rubella syndrome from maternal primary infection",
    ],
    clinicalSignificance: [
      "Rubella — mild acquired exanthem with postauricular lymphadenopathy",
      "Teratogenic if maternal primary infection in first trimester — congenital rubella syndrome (cataracts, PDA, deafness)",
      "MMR vaccine includes rubella (live attenuated) — prevents CRS",
      "NOT paramyxovirus — rubella is +ssRNA; measles (rubeola) is −ssRNA paramyxovirus",
    ],
    identification: [
      "Rubella IgM — acute infection",
      "Maternal rubella IgG — immunity documentation in pregnancy",
      "PCR/serology for congenital infection workup",
    ],
    mnemonic:
      "RNA · ss · enveloped · (+) sense — Matonaviridae: Rubella (German measles); NOT rubeola (measles = paramyxovirus)",
    boardsPearls: [
      "Matonaviridae = rubella virus family (Rubivirus)",
      "German measles (rubella) ≠ rubeola (measles) — different families and severity",
      "Congenital rubella triad: cataracts + sensorineural deafness + PDA",
      "MMR prevents rubella; vaccine contraindicated in pregnancy",
      "vs Togaviridae — rubella reclassified out of togaviruses into Matonaviridae",
      "vs Paramyxoviridae — measles (rubeola) and mumps are paramyxoviruses, not matonaviruses",
      "Acquired rubella mild; teratogenicity is boards-critical distinction",
    ],
    distinguishFrom: [
      "Togaviridae — alphaviruses (chikungunya, EEE, WEE); rubella no longer classified here",
      "Paramyxoviridae — measles (rubeola), mumps, RSV; −ssRNA enveloped",
      "Measles (rubeola) — severe paramyxovirus exanthem with Koplik spots; not rubella",
      "Parvovirus B19 — fifth disease; ssDNA non-enveloped",
      "Rubivirus — genus containing rubella within Matonaviridae",
    ],
    pediatrics:
      "Congenital rubella syndrome from maternal first-trimester infection — classic pediatric boards triad. MMR at 12–15 months prevents CRS. Acquired rubella is mild in children; arthritis more common in adolescent females.",
  },
  {
    id: "coronavirus",
    name: "Coronavirus",
    etymology:
      "Latin corona = crown + virus = poison — enveloped viruses with club-shaped spike peplomers resembling a solar corona on electron microscopy",
    aliases: [
      "coronavirus",
      "coronaviruses",
      "coronaviridae",
      "coronavirus family",
      "cov",
    ],
    definition:
      "Family of enveloped positive-sense single-stranded RNA viruses (Coronaviridae) with the largest RNA virus genomes — four genera include alphacoronaviruses (common cold HCoV-229E, NL63) and betacoronaviruses (SARS-CoV, SARS-CoV-2, MERS-CoV, HCoV-OC43); clinically important for COVID-19, SARS, MERS, and endemic URI.",
    examples: [
      "SARS-CoV-2 — COVID-19 pandemic; ACE2 receptor; spike protein vaccine target",
      "SARS-CoV (SARS-CoV-1) — 2003 SARS outbreak; ACE2 receptor",
      "MERS-CoV — Middle East respiratory syndrome; DPP4 (CD26) receptor; camel reservoir",
      "HCoV-OC43, HCoV-229E — endemic common cold coronaviruses",
      "HCoV-NL63, HCoV-HKU1 — additional endemic human coronaviruses",
    ],
    clinicalSignificance: [
      "Endemic coronaviruses — mild URI, reinfection common (partial immunity)",
      "SARS-CoV-2 — pandemic respiratory disease; anosmia, hypoxemia, ARDS, MIS-C",
      "SARS-CoV — high mortality 2003 outbreak; contained",
      "MERS-CoV — high mortality; camel zoonosis; healthcare clusters",
      "Spike (S) protein determines receptor tropism — ACE2 vs DPP4",
    ],
    identification: [
      "RT-PCR from respiratory specimens — diagnostic for SARS-CoV-2, SARS, MERS",
      "Serology — exposure and vaccine response assessment",
      "Chest imaging — bilateral ground-glass in severe COVID-19",
    ],
    mnemonic:
      "RNA · ss · enveloped · (+) sense — Coronavirus: crown-like spikes; largest +ssRNA genome",
    boardsPearls: [
      "Coronavirus = RNA, ss, enveloped, positive sense — crown spikes on EM",
      "SARS-CoV-2 and SARS-CoV use ACE2; MERS-CoV uses DPP4 (CD26)",
      "COVID-19 vaccine targets spike protein — mRNA and protein subunit platforms",
      "vs Paramyxovirus F protein — coronavirus uses spike (S) for attachment/fusion, not paramyxovirus F",
      "vs Influenza — orthomyxovirus (−ssRNA segmented); coronavirus +ssRNA non-segmented",
      "Largest RNA virus genome (~30 kb) — high recombination potential in co-infection",
    ],
    distinguishFrom: [
      "Paramyxovirus — −ssRNA enveloped; F and H/HN proteins; measles, RSV, mumps",
      "Orthomyxovirus — influenza; segmented −ssRNA; HA and NA",
      "Picornavirus — naked +ssRNA; rhinovirus common cold",
      "SARS-CoV-2 — specific betacoronavirus; not synonymous with all coronaviruses",
      "Spike protein — coronavirus entry protein; distinct from paramyxovirus F protein",
    ],
    pediatrics:
      "Endemic coronaviruses cause frequent mild URI in children. COVID-19 usually milder in children than adults; MIS-C is a unique post-infectious hyperinflammatory complication. MERS and SARS predominantly severe in adults with comorbidities.",
  },
  {
    id: "orthomyxoviridae",
    name: "Orthomyxoviridae",
    etymology:
      "Greek orthos = straight + myxa = mucus + Latin -idae = family suffix — true influenza virus family, distinguished from paramyxoviruses by segmented genome and nuclear replication",
    aliases: [
      "orthomyxoviridae",
      "orthomyxovirus family",
      "influenza virus family",
    ],
    definition:
      "Family of enveloped negative-sense segmented single-stranded RNA viruses — includes influenza A, B, and C; defined by hemagglutinin (HA) and neuraminidase (NA) surface glycoproteins, antigenic drift and shift (influenza A), and annual seasonal epidemics with pandemic potential.",
    examples: [
      "Influenza A — H1N1, H3N2, H5N1 (avian); undergoes antigenic drift and shift",
      "Influenza B — seasonal epidemics; no antigenic shift (no animal reservoir)",
      "Influenza C — mild respiratory illness; less clinically prominent",
      "Hemagglutinin (HA) and neuraminidase (NA) — subtype antigens (H1N1, H3N2)",
      "M2 proton channel — influenza A only; target of amantadine (obsolete)",
    ],
    clinicalSignificance: [
      "Seasonal influenza epidemics every winter — abrupt fever, myalgias, cough",
      "Antigenic drift — point mutations in HA/NA → seasonal epidemics; requires annual vaccine update",
      "Antigenic shift — segment reassortment in influenza A → novel HA subtype → pandemic",
      "Secondary bacterial pneumonia (S. aureus, S. pneumoniae) after influenza",
      "Oseltamivir/zanamivir target neuraminidase; baloxavir inhibits cap-dependent endonuclease",
    ],
    identification: [
      "Rapid influenza diagnostic test or RT-PCR from nasopharyngeal swab",
      "Hemagglutination inhibition (HAI) assay — serotyping and vaccine strain selection",
      "8-segment genome in influenza A/B — enables reassortment",
    ],
    mnemonic:
      "RNA · ss · enveloped · (−) sense · segmented — Orthomyxoviridae: HA/NA spikes; replicates in nucleus",
    boardsPearls: [
      "Orthomyxoviridae = influenza viruses — RNA, ss, enveloped, negative sense, segmented",
      "Influenza ≠ Haemophilus influenzae — classic boards name trap",
      "Antigenic drift = point mutation → seasonal epidemic; shift = reassortment → pandemic (influenza A only)",
      "HA binds sialic acid (entry); NA cleaves sialic acid (release)",
      "Replicates in nucleus — cap-snatching from host pre-mRNA (unique among RNA viruses)",
      "vs Paramyxoviridae — paramyxo non-segmented; orthomyxo segmented",
      "Pig = mixing vessel for influenza A reassortment (human + avian co-infection)",
    ],
    distinguishFrom: [
      "Paramyxoviridae — measles, mumps, RSV; −ssRNA enveloped but NON-segmented",
      "Picornaviridae — rhinovirus, enterovirus; +ssRNA naked, non-segmented",
      "Coronaviridae — +ssRNA enveloped; spike protein not HA/NA",
      "Haemophilus influenzae — bacterium; unrelated to influenza virus",
      "Orthomyxovirus — genus-level term; Orthomyxoviridae is the family",
    ],
    pediatrics:
      "Annual influenza vaccine recommended ≥6 months. Children <5 at higher complication risk. Avoid salicylates during influenza (Reye syndrome). Oseltamivir weight-based for high-risk pediatric patients.",
  },
  {
    id: "reoviridae",
    name: "Reoviridae",
    etymology:
      "Respiratory Enteric Orphan + -idae = family suffix — family of non-enveloped double-stranded segmented RNA viruses; 'orphan' because early isolates lacked known disease association",
    aliases: [
      "reoviridae",
      "reovirus family",
    ],
    definition:
      "Family of non-enveloped double-stranded segmented RNA viruses with icosahedral double-shelled capsids — clinically important genus Rotavirus causes severe pediatric gastroenteritis; also includes Colorado tick fever virus and classic reovirus serotypes.",
    examples: [
      "Rotavirus (genus Rotavirus) — wheel-shaped dsRNA virus; leading pediatric dehydrating diarrhea before vaccine",
      "Colorado tick fever virus — biphasic febrile illness; erythrocyte-associated viremia",
      "Classic reovirus serotypes — mild respiratory and GI illness",
      "11-segment dsRNA genome in rotavirus — reassortment between strains possible",
    ],
    clinicalSignificance: [
      "Rotavirus — historically #1 cause of severe dehydrating gastroenteritis in infants",
      "Live oral rotavirus vaccine (RotaTeq, Rotarix) dramatically reduced hospitalizations",
      "NSP4 enterotoxin — rotavirus viroporin driving secretory diarrhea",
      "Colorado tick fever — reovirus transmitted by Dermacentor tick in western U.S.",
      "Segmented dsRNA allows reassortment (rotavirus G/P serotype variation)",
    ],
    identification: [
      "Rotavirus stool antigen (EIA) or PCR",
      "Wheel-shaped virions on EM — rotavirus pathognomonic",
      "dsRNA genome — requires viral polymerase in core; naked dsRNA not infectious alone",
    ],
    mnemonic:
      "RNA · ds · naked · segmented — Reoviridae: double-shelled icosahedral capsid; rotavirus = wheel on EM",
    boardsPearls: [
      "Reoviridae = RNA, ds, naked (non-enveloped), segmented",
      "Rotavirus — wheel shape on EM; live oral vaccine at 2, 4, 6 months",
      "vs Picornaviridae — picorna = +ssRNA; reovirus = dsRNA",
      "vs Orthomyxoviridae — influenza = −ssRNA enveloped; reovirus = dsRNA naked",
      "Colorado tick fever — biphasic fever, leukopenia, thrombocytopenia; tick vector",
      "Segmented genome allows reassortment — rotavirus G/P serotypes",
    ],
    distinguishFrom: [
      "Picornaviridae — ssRNA, non-segmented; rhinovirus, enterovirus, HAV",
      "Caliciviridae — norovirus; +ssRNA naked; all-age outbreaks",
      "Orthomyxoviridae — influenza; −ssRNA enveloped segmented",
      "Rotavirus — genus within Reoviridae; most clinically important member",
      "Reovirus — common name for family members; Reoviridae is formal family",
    ],
    pediatrics:
      "Rotavirus vaccine (2, 4, 6 months) is core pediatric immunization; contraindicated in SCID. Transient lactose intolerance after rotavirus infection common. Colorado tick fever can affect children in endemic Rocky Mountain regions.",
  },
  {
    id: "systemic-fungi",
    name: "Systemic fungi",
    etymology:
      "Greek systema = organized whole (body-wide) + Latin fungus = mushroom — fungi capable of causing deep tissue/organ dissemination",
    aliases: [
      "systemic fungi",
      "systemic mycosis",
      "systemic mycoses",
      "endemic mycosis",
      "endemic mycoses",
      "endemic fungi",
      "systemic fungal infection",
    ],
    definition:
      "Dimorphic fungi that cause primary systemic infection in immunocompetent hosts — mold at 25°C (environmental form) and yeast (or spherule) at 37°C (tissue form). Each has a characteristic geographic endemic zone. Distinguished from opportunistic fungi, which require immunosuppression.",
    examples: [
      "Histoplasma capsulatum — Ohio/Mississippi River valleys; bird/bat droppings; intracellular yeast in macrophages",
      "Blastomyces dermatitidis — Great Lakes, Ohio/Mississippi valleys; broad-based budding yeast",
      "Coccidioides immitis — Southwestern US (San Joaquin Valley); spherules with endospores in tissue",
      "Paracoccidioides brasiliensis — Latin America; 'captain's wheel' / 'pilot's wheel' budding yeast",
      "Talaromyces (Penicillium) marneffei — Southeast Asia; immunocompromised (AIDS); intracellular yeast with central septum",
    ],
    clinicalSignificance: [
      "All cause primary pulmonary infection → can disseminate hematogenously",
      "Immunocompetent hosts typically self-limit; immunocompromised → disseminated disease",
      "Dimorphism is the key virulence mechanism — yeast form resists phagocytic killing",
      "Geographic history is essential for diagnosis (travel/residence in endemic area)",
      "Cell-mediated immunity (T cells, macrophages) is the primary defense — HIV/CD4 <200 → dissemination risk",
    ],
    identification: [
      "Tissue biopsy/cytology — characteristic yeast morphology for each species",
      "Culture at 25°C (mold) and 37°C (yeast) — demonstrates thermal dimorphism (definitive)",
      "Urine/serum antigen testing (Histoplasma, Blastomyces)",
      "Serology (complement fixation, immunodiffusion) — Coccidioides",
      "Sabouraud agar at room temperature → mold form; blood agar at 37°C → yeast conversion",
    ],
    mnemonic:
      "Systemic fungi live in the HEAT: Histoplasma, (Endospore-forming) Coccidioides, (African) Paracoccidioides, Talaromyces — all are mold in cold, yeast in heat (37°C). 'Cold = Mold, Heat = Yeast' (except Coccidioides → spherules, not yeast)",
    boardsPearls: [
      "'Cold = Mold, Heat = Yeast' — thermal dimorphism rule for all systemic/endemic fungi",
      "Coccidioides is the exception — forms spherules with endospores (not budding yeast) at 37°C",
      "All can infect immunocompetent hosts (unlike opportunistic fungi which need immunosuppression)",
      "Histoplasma: cave exploration + bat/bird droppings → pneumonia → small yeast inside macrophages",
      "Blastomyces: broad-based budding yeast (thick refractile wall) — 'B for Broad-Based Budding'",
      "Coccidioides: Southwest + erythema nodosum + spherules + eosinophilia → valley fever",
      "Paracoccidioides: Latin America + 'captain's wheel' (multiple peripheral buds around central yeast)",
      "Treatment: itraconazole (mild-moderate); amphotericin B (severe/disseminated)",
      "vs opportunistic fungi (Aspergillus, Mucor, Crypto, Candida) — those need immunosuppression to cause invasive disease",
    ],
    distinguishFrom: [
      "Opportunistic fungi — Aspergillus, Mucor, Cryptococcus, Candida, Pneumocystis; require immunocompromise for invasive disease; NOT dimorphic (except Candida yeast↔pseudohyphae)",
      "Dermatophytes — superficial fungi (tinea); do NOT disseminate; NOT dimorphic in same sense",
      "Dimorphic vs thermally dimorphic — systemic fungi are specifically thermally dimorphic (temperature-dependent morphology switch)",
    ],
    pediatrics:
      "Systemic mycoses in children mirror adult patterns but are often milder. Histoplasmosis in infants can present as disseminated disease (hepatosplenomegaly, pancytopenia) especially if immunocompromised. Coccidioidomycosis in children endemic to the Southwest may present as community-acquired pneumonia with eosinophilia. Blastomycosis is less common in children. All suspected disseminated fungal infections in pediatric HIV warrant urgent antigen testing and empiric amphotericin B.",
  },
  {
    id: "gram-variable",
    name: "Gram-Variable",
    etymology:
      "eponym: Hans Christian Gram (Danish bacteriologist, developed the stain in 1884) + Latin variabilis = changeable — organisms that stain inconsistently gram-positive and gram-negative",
    aliases: [
      "gram-variable",
      "gram variable",
      "gram-indeterminate",
      "gram variable rod",
    ],
    definition:
      "Description of bacteria that do not reliably retain the crystal violet–iodine complex, so they appear a mix of gram-positive (purple) and gram-negative (pink) cells on the same smear — usually because of a thin or aging/damaged gram-positive–type cell wall.",
    examples: [
      "Gardnerella vaginalis — gram-variable rod of bacterial vaginosis (clue cells)",
      "Clostridium species — can lose the purple stain in older cultures",
      "Bacillus species — may stain variably with age",
      "Actinomyces / Mycobacterium — stain poorly or variably by routine Gram method",
    ],
    clinicalSignificance: [
      "Prevents definitive gram classification — pushes toward morphology, special stains, or molecular ID",
      "Classic exam trigger: 'gram-variable rod + clue cells + fishy vaginal discharge' → Gardnerella/BV",
      "Older cultures of true gram-positives can appear gram-variable — interpret with growth phase",
    ],
    identification: [
      "Mixed purple and pink organisms on a single Gram smear",
      "Correlate with morphology (rod vs coccobacillus) and clinical context",
      "Use special stains (e.g., Giemsa) or molecular methods when Gram is inconclusive",
    ],
    mnemonic:
      "Gram-VARIABLE = can't make up its mind — Gardnerella is the board favorite (clue cells, fishy whiff).",
    boardsPearls: [
      "Gardnerella vaginalis is THE classic gram-variable rod on Step 1",
      "Gram-variable usually = thin or damaged gram-positive–type wall staining inconsistently",
      "Aging cultures of Clostridium/Bacillus may appear gram-variable",
      "When Gram is unhelpful, rely on clinical clues, morphology, and special stains",
    ],
    distinguishFrom: [
      "Gram-positive — retains crystal violet, appears purple (thick peptidoglycan)",
      "Gram-negative — loses crystal violet, counterstains pink (thin wall + outer membrane)",
      "Gram-indeterminate/poorly staining — Mycobacteria (acid-fast), Treponema (too thin), Mycoplasma (no wall) need alternative methods",
    ],
    pediatrics:
      "The concept is the same in children; the highest-yield pediatric-adjacent association is Gardnerella/bacterial vaginosis in adolescents, where a gram-variable rod and clue cells support the diagnosis.",
  },
];

const microbialClassificationById = new Map(
  MICROBIAL_CLASSIFICATION.map((entry) => [entry.id, entry]),
);

export function getMicrobialClassificationById(
  id: string,
): MicrobialClassificationEntry | undefined {
  return microbialClassificationById.get(id);
}

export interface MicrobialClassificationAliasMatch {
  alias: string;
  microbialClassificationId: string;
}

export function buildMicrobialClassificationAliasIndex(): MicrobialClassificationAliasMatch[] {
  const matches: MicrobialClassificationAliasMatch[] = [];
  for (const entry of MICROBIAL_CLASSIFICATION) {
    for (const alias of entry.aliases) {
      matches.push({
        alias: alias.toLowerCase(),
        microbialClassificationId: entry.id,
      });
    }
  }
  return matches.sort((a, b) => b.alias.length - a.alias.length);
}
