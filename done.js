const okButton = document.getElementById("ok");

chrome.storage.local.get(["theme", "note"], function (data) {
    document.body.className = data.theme || "theme-orbit";
    if (data.note) {
        document.getElementById("done-note").textContent = "📝 " + data.note;
    }
});

const sound = new Audio("sound_2_marimba.wav");
chrome.storage.local.get("sound", function (data) {
    if (data.sound !== false) {
        sound.play();
    }
});

okButton.addEventListener("click", function () {
    window.close();
});

const notesButton = document.getElementById("notes-button");

notesButton.addEventListener("click", function () {
    chrome.windows.create({ url: "notes.html", type: "popup", width: 400, height: 400 });
});

const startBreakButton = document.getElementById("start-break");
const continueButton = document.getElementById("continue");
const next = new URLSearchParams(location.search).get("next");

okButton.style.display = "none";
startBreakButton.style.display = "none";
continueButton.style.display = "none";

if (next === "break") {
    startBreakButton.style.display = "inline-block";
} else if (next === "focus") {
    document.getElementById("title").textContent = "Break is over!";
    document.title = "Break is over!";
    document.getElementById("text").textContent = "Ready for the next round?";
    continueButton.style.display = "inline-block";
} else {
    okButton.style.display = "inline-block";
}

function startPhase(phase, round, minutes) {
    chrome.storage.local.set({ phase: phase, round: round, total: minutes * 60 * 1000 }, function () {
        chrome.alarms.create("timer", { delayInMinutes: minutes });
        window.close();
    });
}

startBreakButton.addEventListener("click", function () {
    chrome.storage.local.get(["round", "focusMinutes"], function (data) {
        let minutes = 5;
        if (data.focusMinutes >= 50) {
            minutes = 10;
        }
        if (data.round === 4) {
            minutes = 15;
        }
        startPhase("break", data.round, minutes);
    });
});

continueButton.addEventListener("click", function () {
    chrome.storage.local.get(["round", "focusMinutes"], function (data) {
        let nextRound = data.round + 1;
        if (nextRound > 4) {
            nextRound = 1;
        }
        startPhase("focus", nextRound, data.focusMinutes || 25);
    });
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