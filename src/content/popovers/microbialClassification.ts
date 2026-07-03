import { getMicrobialClassificationById } from "../../data/microbialClassification";
import { renderPopoverTitle } from "../popoverIcons";
import {
  renderListSection,
  renderPediatricsSection,
  renderRichPopoverContent,
} from "../popoverShared";

export function renderMicrobialClassificationPopover(
  microbialClassificationId: string,
  popover: HTMLDivElement,
): boolean {
  const entry = getMicrobialClassificationById(microbialClassificationId);
  if (!entry || !popover) return false;

  popover.classList.add("usmle-organ-popover--rich");
  popover.innerHTML = renderRichPopoverContent(
    `
    ${renderPopoverTitle(entry.name, "microbial-classification", entry.etymology)}
    <div class="usmle-organ-popover__meaning">${entry.definition}</div>
    ${entry.mnemonic ? `<div class="usmle-organ-popover__section-label">Mnemonic</div><div class="usmle-organ-popover__mechanism">${entry.mnemonic}</div>` : ""}
  `,
    `
    ${renderListSection("Examples", entry.examples)}
    ${renderListSection("Clinical significance", entry.clinicalSignificance)}
    ${renderListSection("Identification", entry.identification)}
    ${renderListSection("Distinguish from", entry.distinguishFrom ?? [])}
    ${renderListSection("Boards pearls", entry.boardsPearls)}
    ${entry.pediatrics ? renderPediatricsSection(entry.pediatrics) : ""}
  `,
  );
  return true;
}
