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
