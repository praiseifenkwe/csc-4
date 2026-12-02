// SIMPLE FORM VALIDATION
// Don't let the form submit if the input is empty. Show the error in <p id="errorText"> (red).

const form = document.getElementById("form");
const text = document.getElementById("text");
const errorText = document.getElementById("errorText");

form.addEventListener("submit", function (e) {
    e.preventDefault();                       // ALWAYS stop the reload first

    const value = text.value.trim();          // trim so "   " counts as empty

    if (value === "") {
        errorText.textContent = "This field is required";
        return;                               // stop here: don't continue
    }

    if (value.length < 3) {
        errorText.textContent = "Must be at least 3 characters";
        return;
    }

    // passed every check
    errorText.textContent = "";
    alert("Form submitted: " + value);
    form.reset();
});
