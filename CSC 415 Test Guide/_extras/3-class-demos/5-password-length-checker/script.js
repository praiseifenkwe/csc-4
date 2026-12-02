// PASSWORD LENGTH CHECKER
// On submit, check the password's length and show the result in <p id="output">.
// Key: value.length (a PROPERTY, so no brackets)

const form = document.getElementById("form");
const text = document.getElementById("text");
const output = document.getElementById("output");

const MIN_LENGTH = 8;

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const password = text.value;

    if (password.length === 0) {
        output.textContent = "Please enter a password";
        output.style.color = "red";
    } else if (password.length < MIN_LENGTH) {
        output.textContent = `Too short! ${password.length} characters, need at least ${MIN_LENGTH}`;
        output.style.color = "red";
    } else {
        output.textContent = `Password OK (${password.length} characters)`;
        output.style.color = "green";
    }
});
