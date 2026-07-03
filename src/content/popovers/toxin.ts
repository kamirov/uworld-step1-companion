import { getToxinById } from "../../data/toxins";
import { renderPopoverTitle } from "../popoverIcons";
import {
  renderListSection,
  renderPediatricsSection,
  renderRichPopoverContent,
} from "../popoverShared";

export function renderToxinPopover(
  toxinId: string,
  popover: HTMLDivElement,
): boolean {
  const entry = getToxinById(toxinId);
  if (!entry || !popover) return false;

  popover.classList.add("usmle-organ-popover--rich");
  popover.innerHTML = renderRichPopoverContent(
    `
    ${renderPopoverTitle(entry.name, "toxin", entry.etymology)}
    <div class="usmle-organ-popover__layer"><strong>Source:</strong> ${entry.source}</div>
    <div class="usmle-organ-popover__layer"><strong>Type:</strong> ${entry.type}</div>
    <div class="usmle-organ-popover__layer"><strong>Target:</strong> ${entry.target}</div>
    <div class="usmle-organ-popover__meaning">${entry.mechanism}</div>
    ${entry.mnemonic ? `<div class="usmle-organ-popover__section-label">Mnemonic</div><div class="usmle-organ-popover__mechanism">${entry.mnemonic}</div>` : ""}
  `,
    `
    ${renderListSection("Diseases", entry.diseases)}
    ${renderListSection("Distinguish from", entry.distinguishFrom ?? [])}
    ${renderListSection("Boards pearls", entry.boardsPearls)}
    ${entry.pediatrics ? renderPediatricsSection(entry.pediatrics) : ""}
  `,
  );
  return true;
}
