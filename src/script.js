let count = 0;
const counterSpan = document.getElementById('Counter');

function updateDisplay() {
    counterSpan.textContent = count;
}

function plusButtons() {
    count++;
    updateDisplay();
}

function minusButtons() {
    count--;
    updateDisplay();
}

window.plusButtons = plusButtons
window.minusButtons = minusButtons