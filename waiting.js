if (typeof navigator !== "undefined" && /^ru\b/i.test(navigator.language)) {
  document.documentElement.lang = "ru";
  document.title = "Reels • отложено";
  document.getElementById("heading").textContent = "Reels ждёт открытия";
  document.getElementById("explanation").textContent = "Видео загрузится только после перехода на эту вкладку.";
  document.getElementById("open").textContent = "Открыть ролик";
}
let url;
try { url = reelUrl(decodeURIComponent(location.hash.slice(1))); } catch {}
if (url) {
  const link = document.getElementById("open");
  link.href = url;
  link.hidden = false;
  let opening = false;
  async function activate() {
    if (opening || document.visibilityState !== "visible") return;
    try {
      const tab = await chrome.tabs.getCurrent();
      // An activation event may arrive while another getCurrent() is pending.
      if (!opening && tab?.active && document.visibilityState === "visible") {
        opening = true;
        location.replace(url);
      }
    } catch {}
  }
  document.addEventListener("visibilitychange", activate);
  chrome.tabs.onActivated.addListener(activate);
  activate();
}