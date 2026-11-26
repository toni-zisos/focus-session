const okButton = document.getElementById("ok");

chrome.storage.local.get("theme", function (data) {
    document.body.className = data.theme || "theme-orbit";
});

const sound = new Audio("sound_2_marimba.wav");
sound.play();

okButton.addEventListener("click", function () {
    window.close();
});

const forestBox = document.getElementById("forest");
const forestCount = document.getElementById("forest-count");

function drawForest() {
    chrome.storage.local.get(["trees", "forests"], function (data) {
        const trees = data.trees || 0;
        let mini = "";
        for (let i = 0; i < trees; i++) {
            mini += '<svg width="16" height="20" viewBox="-40 -110 80 112">'
                + treeShape(treeTypes[i % treeTypes.length]) + '</svg>';
        }
        drawSvg(forestBox, mini);
        forestCount.textContent = "Trees: " + trees + "/25 - Forests: " + (data.forests || 0);
    });
}

drawForest();
setInterval(drawForest, 1000);