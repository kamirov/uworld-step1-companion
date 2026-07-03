const CHATGPT_HOSTS = new Set([
  "chatgpt.com",
  "chat.openai.com",
]);

const TYPING_GRACE_MS = 400;

const RECORDING_ARIA_RE =
  /\b(stop recording|cancel recording|stop listening|end voice)\b/i;

let typingUntil = 0;
const scanAllowedListeners = new Set<() => void>();

export function isChatGptPage(loc: Location = window.location): boolean {
  const host = loc.hostname.toLowerCase();
  if (CHATGPT_HOSTS.has(host)) return true;
  return host.endsWith(".chatgpt.com") || host.endsWith(".chat.openai.com");
}

export function isEditableElement(el: Element): boolean {
  if (el instanceof HTMLInputElement) {
    return el.type !== "hidden";
  }
  if (el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) {
    return true;
  }
  if (el instanceof HTMLElement && el.isContentEditable) return true;
  const role = el.getAttribute("role");
  return role === "textbox" || role === "searchbox";
}

export function isInsideEditable(node: Node): boolean {
  const el = node instanceof Element ? node : node.parentElement;
  if (!el) return false;
  return (
    el.closest(
      '[contenteditable]:not([contenteditable="false"]), textarea, input:not([type="hidden"]), select, [role="textbox"], [role="searchbox"]',
    ) != null
  );
}

function isRecordingAudio(): boolean {
  for (const btn of document.querySelectorAll("button[aria-label]")) {
    const label = btn.getAttribute("aria-label") ?? "";
    if (RECORDING_ARIA_RE.test(label)) return true;
  }
  return false;
}

function isTyping(): boolean {
  return Date.now() < typingUntil;
}

export function isScanAllowed(): boolean {
  if (!isChatGptPage()) return true;
  if (isRecordingAudio()) return false;
  if (isTyping()) return false;
  return true;
}

export function onScanAllowed(callback: () => void): () => void {
  scanAllowedListeners.add(callback);
  return () => {
    scanAllowedListeners.delete(callback);
  };
}

function notifyScanAllowed(): void {
  if (!isScanAllowed()) return;
  for (const callback of scanAllowedListeners) {
    callback();
  }
}

function scheduleScanAllowedCheck(delayMs: number): void {
  window.setTimeout(() => {
    notifyScanAllowed();
  }, delayMs);
}

function markTyping(): void {
  typingUntil = Date.now() + TYPING_GRACE_MS;
  scheduleScanAllowedCheck(TYPING_GRACE_MS + 50);
}

export function startScanIdleGate(): void {
  if (!isChatGptPage()) return;

  const onInputActivity = (event: Event): void => {
    if (!(event.target instanceof Element)) return;
    if (
      !isEditableElement(event.target) &&
      !isInsideEditable(event.target)
    ) {
      return;
    }
    markTyping();
  };

  document.addEventListener("input", onInputActivity, true);
  document.addEventListener("keydown", onInputActivity, true);
  document.addEventListener("compositionstart", onInputActivity, true);
  document.addEventListener("compositionupdate", onInputActivity, true);
}
