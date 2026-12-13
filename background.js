function finishFocus(state) {
    chrome.notifications.create({
        type: "basic",
        iconUrl: "icon_focus.png",
        title: "Focus Session",
        message: "Time is up!"
    });
    let page = "done.html";
    if (state.pomodoro) {
        page = "done.html?next=break";
    }
    chrome.windows.create({ url: page, type: "popup", width: 320, height: 470 });
    chrome.storage.local.get(["trees", "forests"], function (data) {
        let trees = (data.trees || 0) + 1;
        let forests = data.forests || 0;
        if (trees >= 25) {
            trees = 0;
            forests = forests + 1;
        }
        chrome.storage.local.set({ trees: trees, forests: forests });
    });
}

chrome.alarms.onAlarm.addListener(function (alarm) {
    if (alarm.name === "badge") {
        updateBadge();
        return;
    }
    chrome.storage.local.get(["pomodoro", "phase", "round"], function (state) {
        if (state.pomodoro && state.phase === "break") {
            chrome.notifications.create({
                type: "basic",
                iconUrl: "icon_focus.png",
                title: "Focus Session",
                message: "Break is over. Time to focus!"
            });
            chrome.windows.create({ url: "done.html?next=focus", type: "popup", width: 320, height: 470 });
        } else {
            finishFocus(state);
        }
    });
});

function updateBadge() {
    chrome.storage.local.get(["badge", "paused"], function (data) {
        if (data.badge === false) {
            chrome.action.setBadgeText({ text: "" });
            return;
        }
        if (data.paused) {
            chrome.action.setBadgeText({ text: "II" });
            return;
        }
        chrome.alarms.get("timer", function (alarm) {
            if (alarm) {
                const minutes = Math.ceil((alarm.scheduledTime - Date.now()) / 60000);
                chrome.action.setBadgeText({ text: String(minutes) });
            } else {
                chrome.action.setBadgeText({ text: "" });
            }
        });
    });
}

chrome.storage.onChanged.addListener(function () {
    setTimeout(updateBadge, 500);
});

chrome.alarms.get("badge", function (alarm) {
    if (!alarm) {
        chrome.alarms.create("badge", { periodInMinutes: 1 });
    }
});