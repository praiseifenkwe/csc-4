// INPUT VALUE DISPLAY
// On submit, show what was typed inside <div class="content">.
// NOTE: the div has a CLASS, not an id → use querySelector(".content")

const form = document.getElementById("form");
const text = document.getElementById("text");
const content = document.querySelector(".content");   // . = class

form.addEventListener("submit", function (e) {
    e.preventDefault();                 // stop the page from reloading

    const value = text.value.trim();
    if (value === "") {
        alert("Please enter a text");   // alert, so no leftover error text sits in the content div
        return;
    }

    // add each submitted value as a new paragraph
    const p = document.createElement("p");
    p.textContent = value;
    content.appendChild(p);

    text.value = "";                    // clear the input
});
