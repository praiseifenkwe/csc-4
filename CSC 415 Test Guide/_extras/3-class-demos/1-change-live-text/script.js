// CHANGE LIVE TEXT
// Whatever you type in the input shows up in the red <span> AS YOU TYPE.
// Key idea: the "input" event fires on EVERY keystroke.

const text = document.getElementById("text");
const span = document.getElementById("span");

text.addEventListener("input", function () {
    span.textContent = text.value;
});
