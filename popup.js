const button = document.getElementById("start");
const input = document.getElementById("minutes");
const message = document.getElementById("message");
const countdown = document.getElementById("countdown");
const stopButton = document.getElementById("stop");
const presetButtons = document.querySelectorAll(".preset");
const setup = document.getElementById("setup");
const pauseButton = document.getElementById("pause");
const resumeButton = document.getElementById("resume");
const dotsGroup = document.getElementById("dots");
const planet = document.getElementById("planet");
const themeSelect = document.getElementById("theme");
const barsBox = document.getElementById("bars");
const treeGroup = document.getElementById("tree");
const forestBox = document.getElementById("forest");
const forestCount = document.getElementById("forest-count");
const pomodoroButton = document.getElementById("pomodoro");
const phaseText = document.getElementById("phase");
const pomodoroPresets = document.querySelectorAll(".pomodoro-preset");
const notesButton = document.getElementById("notes-button");
const settingsButton = document.getElementById("settings-button");

for (let i = 0; i < 25; i++) {
    const angle = i / 25 * 2 * Math.PI;
    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dot.setAttribute("cx", 70 + 60 * Math.sin(angle));
    dot.setAttribute("cy", 70 - 26 * Math.cos(angle));
    dot.setAttribute("r", 3.4);
    dot.setAttribute("fill", "#2DE2E6");
    dotsGroup.appendChild(dot);
}

for (let i = 0; i < 25; i++) {
    const bar = document.createElement("div");
    bar.className = "bar";
    barsBox.appendChild(bar);
}

chrome.storage.local.get("theme", function (data) {
    const theme = data.theme || "theme-orbit";
    document.body.className = theme;
    themeSelect.value = theme;
});

themeSelect.addEventListener("change", function () {
    document.body.className = themeSelect.value;
    chrome.storage.local.set({ theme: themeSelect.value });
});

function startTimer(minutes) {
    message.textContent = "Timer: " + minutes + " minutes";
    chrome.alarms.create("timer", { delayInMinutes: minutes }, updateCountdown);
    chrome.storage.local.set({ total: minutes * 60 * 1000 });
    chrome.storage.local.remove(["pomodoro", "phase", "round", "focusMinutes"]);
}

button.addEventListener("click", function () {
    startTimer(Number(input.value));
});

for (const preset of presetButtons) {
    preset.addEventListener("click", function () {
        startTimer(Number(preset.textContent));
    });
}

pomodoroButton.addEventListener("click", function () {
    setup.classList.toggle("pomodoro-open");
});

for (const preset of pomodoroPresets) {
    preset.addEventListener("click", function () {
        const focus = Number(preset.textContent);
        message.textContent = "";
        setup.classList.remove("pomodoro-open");
        chrome.storage.local.set({ pomodoro: true, phase: "focus", round: 1, focusMinutes: focus, total: focus * 60 * 1000 }, function () {
            chrome.alarms.create("timer", { delayInMinutes: focus }, updateCountdown);
        });
    });
}

notesButton.addEventListener("click", function () {
    chrome.windows.create({ url: "notes.html", type: "popup", width: 400, height: 400 });
});

settingsButton.addEventListener("click", function () {
    chrome.runtime.openOptionsPage();
});

stopButton.addEventListener("click", function () {
    chrome.storage.local.remove(["paused", "pomodoro", "phase", "round", "focusMinutes"], function () {
        chrome.alarms.clear("timer", updateCountdown);
    });
    message.textContent = "Timer stopped";
});

pauseButton.addEventListener("click", function () {
    chrome.alarms.get("timer", function (alarm) {
        const remaining = alarm.scheduledTime - Date.now();
        chrome.storage.local.set({ paused: remaining }, function () {
            chrome.alarms.clear("timer", updateCountdown);
        });
        message.textContent = "Paused";
    });
});

resumeButton.addEventListener("click", function () {
    chrome.storage.local.get("paused", function (data) {
        chrome.storage.local.remove("paused", function () {
            chrome.alarms.create("timer", { when: Date.now() + data.paused }, updateCountdown);
        });
        message.textContent = "Timer resumed";
    });
});

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
}

function drawOrbit(remainingMs) {
    chrome.storage.local.get(["total", "trees", "forests", "pomodoro", "phase", "round"], function (data) {
        let fraction = 1;
        if (remainingMs !== null && data.total) {
            fraction = remainingMs / data.total;
        }
        fraction = Math.min(Math.max(fraction, 0), 1);

        const lit = Math.round(fraction * 25);
        const dots = dotsGroup.children;
        for (let i = 0; i < 25; i++) {
            if (i >= 25 - lit) {
                dots[i].setAttribute("fill", "#2DE2E6");
            } else {
                dots[i].setAttribute("fill", "#3A2E66");
            }
        }

        const bars = barsBox.children;
        for (let i = 0; i < 25; i++) {
            if (i < lit) {
                bars[i].style.opacity = "1";
            } else {
                bars[i].style.opacity = "0.15";
            }
        }

        const angle = (1 - fraction) * 2 * Math.PI;
        planet.setAttribute("cx", 70 + 60 * Math.sin(angle));
        planet.setAttribute("cy", 70 - 26 * Math.cos(angle));

        if (data.pomodoro && remainingMs !== null) {
            if (data.phase === "break") {
                phaseText.textContent = "Break";
            } else {
                phaseText.textContent = "Focus - round " + data.round + "/4";
            }
        } else {
            phaseText.textContent = "";
        }

        const grow = 0.15 + 0.85 * (1 - fraction);
        const type = treeTypes[(data.trees || 0) % treeTypes.length];
        drawSvg(treeGroup, '<g transform="translate(80 108) scale(' + grow + ')">'
            + treeShape(type) + '</g>');
        if (data.pomodoro && data.phase === "break" && remainingMs !== null) {
            drawSvg(treeGroup, "");
        }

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

function showButtons(state) {
    setup.style.display = "none";
    pauseButton.style.display = "none";
    stopButton.style.display = "none";
    resumeButton.style.display = "none";
    themeSelect.style.display = "none";

    if (state === "idle") {
        setup.style.display = "block";
        themeSelect.style.display = "inline-block";
    } else if (state === "running") {
        pauseButton.style.display = "inline-block";
        stopButton.style.display = "inline-block";
    } else if (state === "paused") {
        stopButton.style.display = "inline-block";
        resumeButton.style.display = "inline-block";
    }
}

function updateCountdown() {
    chrome.alarms.get("timer", function (alarm) {
        if (alarm) {
            const remaining = Math.ceil((alarm.scheduledTime - Date.now()) / 1000);
            countdown.textContent = formatTime(Math.max(remaining, 0));
            showButtons("running");
            drawOrbit(alarm.scheduledTime - Date.now());
        } else {
            chrome.storage.local.get("paused", function (data) {
                if (data.paused) {
                    countdown.textContent = formatTime(Math.ceil(data.paused / 1000));
                    showButtons("paused");
                    drawOrbit(data.paused);
                } else {
                    countdown.textContent = "00:00";
                    showButtons("idle");
                    drawOrbit(null);
                }
            });
        }
    });
}
updateCountdown();
setInterval(updateCountdown, 1000);