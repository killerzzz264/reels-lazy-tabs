<div align="center">

<img src="icons/icon128.png" width="96" height="96" alt="Reels Lazy Tabs icon">

# Reels Lazy Tabs

**Open now. Watch later.**

A lightweight Chrome extension that prevents Instagram Reels opened with the middle mouse button from loading until you select their tab.

</div>

## Why?

Opening several Reels in background tabs can cause Chrome's memory usage to grow rapidly. This extension replaces those background loads with small local placeholder tabs. When you select one, it opens the original Reel automatically.

- Middle-click on a Reel link on Instagram → a deferred tab opens in the background.
- Switch to the tab → the original video loads.
- Only Reel links on Instagram are intercepted; normal left-clicks and other sites are unaffected.
- No external libraries, tracking, data uploads, or broad browser permissions.

This is a workaround for excessive background loading, not a patch to Chrome or Instagram itself. It does not unload Reels that have already been opened.

## Installation

1. Download this repository as a ZIP and extract it to a permanent folder.
2. Open `chrome://extensions` in Google Chrome.
3. Enable **Developer mode** and select **Load unpacked**.
4. Choose the extracted folder containing `manifest.json`.

Keep the folder on your computer. Chrome loads the extension directly from it.

## Usage

Navigate to a profile's Reels grid on Instagram and open videos with the middle mouse button. Tabs titled **Reels • pending** (or **Reels • отложено** in Russian Chrome) are waiting; selecting one loads the video. Open links with a regular click for normal Instagram behavior. Context-menu actions and modified clicks are not intercepted.

## Checks

Run `node test.cjs` to check URL validation, middle-click handling, message errors, and deferred tab activation. In a live Chrome test, ten queued background tabs and the Instagram grid remained around 0.7–0.8 GiB of Chrome private memory; selecting one loaded the correct Reel. The memory figures are specific to that test.

## По-русски

Расширение откладывает загрузку Reels, открытых средней кнопкой мыши, до перехода на соответствующую вкладку. Другие сайты и обычные клики не затрагиваются. Для установки скачай репозиторий, распакуй его и загрузи папку через `chrome://extensions` → «Режим разработчика» → «Загрузить распакованное расширение».

## Author

[Alexander (@killerzzz264)](https://github.com/killerzzz264)