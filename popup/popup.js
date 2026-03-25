const toggle = document.getElementById("toggle");
const domainEl = document.getElementById("domain");
const statusEl = document.getElementById("status");

let currentDomain = "";

// get the active tabs domain and load saved state
chrome.tabs.query({ active: true, currentWindow: true}, (tabs) => {
    const url = new URL(tabs[0].url);
    currentDomain = url.hostname;
    domainEl.textcontent = currentDomain;

    chrome.storage.local.get([currentDomain], (result) => {
        const enabled = result[currentDomain] || false;
        toggle.checked = enabled;
        statusEl.textContent = enabled ? "On" : "off";
    });
});

// when user clicks the toggle
toggle.addEventListener("change", () => {
    const enabled = toggle.checked;
    statusEl.textContent = enabled ? "On" : "Off";

    // save to storage
    chrome.storage.local.set({ [currentDomain]: enabled});

    // send message to the content script on the active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, {
            action: "toggle",
            enabled: enabled,
        });
    });
});