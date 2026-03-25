const STYLE_ID = "darkmodr-style";

function applyDarkMode() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      html {
        filter: invert(1) hue-rotate(180deg) !important;
        background: #fff !important;
      }
      img, video, picture, canvas, svg, iframe,
      [style*="background-image"] {
        filter:invert(1) hue-rotate(180deg) !important;
      }
    `;
    document.head.appendChild(style);
}

function removeDarkMode() {
    const style = document.getElementById(STYLE_ID);
    if (style) style.remove();
}

// on page load: check stored state for this domain
const domain = window.location.hostname;
chrome.storage.local.get([domain], (result) => {
    if (result[domain]) {
        applyDarkMode();
    }
});

// listen for toggle messages from the popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "toggle") {
        if (message.enabled) {
            applyDarkMode();
        } else {
            removeDarkMode();
        }
    }
});
