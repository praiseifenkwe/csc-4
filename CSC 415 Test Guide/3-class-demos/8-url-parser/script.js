// URL PARSER (past test: "extract path and query parameters from a URL entered by the user")
// The HTML has NO output element, so we CREATE one with the DOM.

const form = document.querySelector("form");      // this form has no id
const urlInput = document.getElementById("url");

// create a <div> to show results and add it after the form
const output = document.createElement("div");
form.after(output);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let url;
    try {
        url = new URL(urlInput.value.trim());     // built-in URL parser
    } catch (err) {
        output.innerHTML = "<p style='color:red'>Invalid URL. Include http:// or https://</p>";
        return;
    }

    // query parameters → one <li> each
    let params = "";
    url.searchParams.forEach(function (value, key) {
        params += `<li>${key} = ${value}</li>`;
    });

    output.innerHTML = `
        <p><b>Protocol:</b> ${url.protocol}</p>
        <p><b>Host:</b> ${url.hostname}</p>
        <p><b>Port:</b> ${url.port || "(default)"}</p>
        <p><b>Path:</b> ${url.pathname}</p>
        <p><b>Query string:</b> ${url.search || "(none)"}</p>
        <p><b>Query parameters:</b></p>
        <ul>${params || "<li>(none)</li>"}</ul>
        <p><b>Fragment:</b> ${url.hash || "(none)"}</p>`;
});

// Try: https://www.example.com:8080/students/list.html?level=400&dept=csc#top
