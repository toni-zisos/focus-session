const soundBox = document.getElementById("sound");
const badgeBox = document.getElementById("badge");

chrome.storage.local.get(["theme", "sound", "badge"], function (data) {
    document.body.className = data.theme || "theme-orbit";
    soundBox.checked = data.sound !== false;
    badgeBox.checked = data.badge !== false;
});

soundBox.addEventListener("change", function () {
    chrome.storage.local.set({ sound: soundBox.checked });
});

badgeBox.addEventListener("change", function () {
    chrome.storage.local.set({ badge: badgeBox.checked });
});