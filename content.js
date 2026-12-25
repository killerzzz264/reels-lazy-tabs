window.addEventListener("auxclick", async (event) => {
  if (!event.isTrusted || event.button !== 1 || event.shiftKey || event.altKey ||
      event.ctrlKey || event.metaKey || event.defaultPrevented) return;
  const path = event.composedPath();
  const anchor = path.find(node => node instanceof HTMLAnchorElement && node.hasAttribute("href"));
  if (!anchor || path.slice(0, path.indexOf(anchor)).some(node =>
    node instanceof Element && node.matches("button, [role=button], input"))) return;
  const url = reelUrl(anchor.href);
  if (!url || !chrome.runtime?.id) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  try {
    const reply = await chrome.runtime.sendMessage({type: "queueReel", url});
    if (!reply?.ok) throw new Error("Cannot queue Reel");
  } catch {
    alert(typeof navigator !== "undefined" && /^ru\b/i.test(navigator.language) ? "Не удалось отложить ролик. Попробуй открыть его обычным кликом." : "Could not defer this Reel. Try opening the link normally.");
  }
}, {capture: true});