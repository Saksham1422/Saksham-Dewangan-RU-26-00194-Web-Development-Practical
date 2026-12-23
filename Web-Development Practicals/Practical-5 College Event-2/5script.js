const startDate = new Date("2027-01-11T10:00:00");
const box = document.getElementById("countdown");

function updateCountdown() {
    const left = startDate - new Date();
    if (left <= 0) {
        box.textContent = "Vyom 2k27 has started!";
        return;
    }
    const days = Math.floor(left / 86400000);
    const hours = Math.floor(left / 3600000) % 24;
    const minutes = Math.floor(left / 60000) % 60;
    const seconds = Math.floor(left / 1000) % 60;
    box.textContent = days + " Days " + hours + " Hrs " + minutes + " Min " + seconds + " Sec to go";
}

updateCountdown();
setInterval(updateCountdown, 1000);

const activities = ["🎯 Try the dart game!", "🍔 Visit the food stalls!", "💃 Join the dance floor!", "🎤 Sing at open mic!"];

document.getElementById("surprise").addEventListener("click", function () {
    const pick = Math.floor(Math.random() * activities.length);
    document.getElementById("activity").textContent = activities[pick];
});