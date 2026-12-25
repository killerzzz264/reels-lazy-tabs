importScripts("url.js");

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (message?.type !== "queueReel" || !sender.tab || sender.frameId !== 0 ||
      !instagramOrigin(sender.url)) return;
  const url = reelUrl(message.url);
  if (!url) { reply({ok:false}); return; }
  chrome.tabs.create({
    active: false,
    windowId: sender.tab.windowId,
    openerTabId: sender.tab.id,
    url: chrome.runtime.getURL("waiting.html") + "#" + encodeURIComponent(url)
  }).then(() => reply({ok:true}), () => reply({ok:false}));
  return true;
});