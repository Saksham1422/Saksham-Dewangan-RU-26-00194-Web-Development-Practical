const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

function calculate(operation) {
    if (num1.value === "" || num2.value === "") {
        result.textContent = "Enter both numbers";
    } else {
        result.textContent = operation(Number(num1.value), Number(num2.value));
    }
}

document.getElementById("addBtn").addEventListener("click", function () { calculate(add); });
document.getElementById("subBtn").addEventListener("click", function () { calculate(subtract); });
document.getElementById("mulBtn").addEventListener("click", function () { calculate(multiply); });
document.getElementById("divBtn").addEventListener("click", function () { calculate(divide); });
document.getElementById("clearBtn").addEventListener("click", function () {
    num1.value = "";
    num2.value = "";
    result.textContent = "0";
});