const noteBox = document.getElementById("note");

chrome.storage.local.get(["theme", "note"], function (data) {
    document.body.className = data.theme || "theme-orbit";
    noteBox.value = data.note || "";
});

noteBox.addEventListener("input", function () {
    chrome.storage.local.set({ note: noteBox.value });
});