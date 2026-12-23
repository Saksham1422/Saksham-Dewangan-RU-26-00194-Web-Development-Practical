document.querySelectorAll(".course button").forEach(function (button) {
    button.addEventListener("click", function () {
        const details = button.nextElementSibling;
        details.classList.toggle("show");
        button.textContent = details.classList.contains("show") ? "Hide Details" : "View Details";
    });
});