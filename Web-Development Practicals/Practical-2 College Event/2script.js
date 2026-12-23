const form = document.getElementById("regForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    msg.textContent = "Thank you " + document.getElementById("name").value + ", your form is complete!";
});

form.addEventListener("reset", function () {
    msg.textContent = "";
});