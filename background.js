chrome.alarms.onAlarm.addListener(function (alarm) {
    chrome.notifications.create({
        type: "basic",
        iconUrl: "icon_focus.png",
        title: "Focus Session",
        message: "Time is up!"
    });
    chrome.windows.create({ url: "done.html", type: "popup", width: 320, height: 470 });
    chrome.storage.local.get(["trees", "forests"], function (data) {
        let trees = (data.trees || 0) + 1;
        let forests = data.forests || 0;
        if (trees >= 25) {
            trees = 0;
            forests = forests + 1;
        }
        chrome.storage.local.set({ trees: trees, forests: forests });
    });
});