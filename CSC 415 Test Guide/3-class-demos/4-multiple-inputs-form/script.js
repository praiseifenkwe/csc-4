// MULTIPLE INPUTS FORM
// Two inputs (name + email) and an output div, with NO submit button.
// So: update the output LIVE whenever EITHER input changes.

const text = document.getElementById("text");
const email = document.getElementById("email");
const output = document.getElementById("output");
const form = document.getElementById("form");

function showValues() {
    output.innerHTML =
        "Name: " + text.value + "<br>" +
        "Email: " + email.value;
}

// same function for both inputs
text.addEventListener("input", showValues);
email.addEventListener("input", showValues);

// pressing Enter inside the form shouldn't reload the page
form.addEventListener("submit", function (e) {
    e.preventDefault();
    showValues();
});
