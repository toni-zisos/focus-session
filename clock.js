const hourHand = document.getElementById("hour-hand");
const minuteHand = document.getElementById("minute-hand");
const secondHand = document.getElementById("second-hand");

function updateClock() {
    const now = new Date();
    const seconds = now.getSeconds();
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;
    hourHand.setAttribute("transform", "rotate(" + hours * 30 + ")");
    minuteHand.setAttribute("transform", "rotate(" + minutes * 6 + ")");
    secondHand.setAttribute("transform", "rotate(" + seconds * 6 + ")");
}

updateClock();
setInterval(updateClock, 1000);