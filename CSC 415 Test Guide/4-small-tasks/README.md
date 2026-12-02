# 4 · Small Tasks (past test questions)

[← back to the main guide](../README.md)

Two short tasks that came up in past tests alongside the bigger app.
Each has: **the question → the thinking → the code (commented) → what it shows.**
Runnable versions: [`1-file-extension.html`](1-file-extension.html) and [`2-url-path-and-query.html`](2-url-path-and-query.html) (open in Chrome).

---

## Task 1: Return the file extension of a file name

### ❓ The question
> Write a function that takes a file name and returns its extension.
> e.g. `"photo.jpg"` → `"jpg"`, `"report.final.pdf"` → `"pdf"`, `"README"` → no extension.

### 💭 The thinking
1. The extension is everything **after the LAST dot**.
2. `lastIndexOf(".")` gives the **position** of the last dot (or `-1` if there's no dot).
3. `slice(position + 1)` gives everything **after** that position.

> Why `lastIndexOf` and not `indexOf`? `indexOf` finds the **first** dot, so `"report.final.pdf"` would wrongly give `"final.pdf"`.

### 💻 The code: just the function
```js
function getFileExtension(fileName) {
    // 1. find WHERE the last dot is
    //    "report.final.pdf".lastIndexOf(".") → 12
    //    "README".lastIndexOf(".")           → -1 (no dot)
    const dot = fileName.lastIndexOf(".");

    // 2. no dot? → no extension
    if (dot === -1) {
        return "No extension";
    }

    // 3. return everything AFTER the dot
    //    slice(13) → from position 13 to the end → "pdf"
    return fileName.slice(dot + 1);
}

// tests (see them with F12 → Console, or run the file with node)
console.log(getFileExtension("photo.jpg"));          // jpg
console.log(getFileExtension("report.final.pdf"));   // pdf
console.log(getFileExtension("README"));             // No extension
```

### 💻 The code: on a web page (if he wants input + button)
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>File Extension</title>
</head>
<body>
    <h1>File Extension Finder</h1>

    <!-- where the user types the file name -->
    <input type="text" id="fileName" placeholder="e.g. notes.txt">
    <button id="checkBtn">Get extension</button>

    <!-- where the answer appears -->
    <p id="result"></p>

    <script>
        // the function from above
        function getFileExtension(fileName) {
            const dot = fileName.lastIndexOf(".");
            if (dot === -1) {
                return "No extension";
            }
            return fileName.slice(dot + 1);
        }

        // GRAB the elements
        const fileNameBox = document.getElementById("fileName");
        const checkBtn = document.getElementById("checkBtn");
        const result = document.getElementById("result");

        // LISTEN for the click
        checkBtn.addEventListener("click", function () {
            // READ what was typed (trim removes extra spaces)
            const name = fileNameBox.value.trim();

            // empty? tell them and stop
            if (name === "") {
                result.textContent = "Please type a file name";
                return;
            }

            // SHOW the answer
            result.textContent = "Extension: " + getFileExtension(name);
        });
    </script>
</body>
</html>
```

### ✅ What it shows
| You type | Result |
|---|---|
| `photo.jpg` | Extension: jpg |
| `report.final.pdf` | Extension: pdf |
| `README` | Extension: No extension |
| *(nothing)* | Please type a file name |

---

## Task 2: Extract the path and query parameters from a URL

### ❓ The question
> Create a form where the user enters a URL. When submitted, display the **path** and each **query parameter** of the URL.
> e.g. `https://site.com/students/list?level=400&dept=csc` →
> path `/students/list`, parameters `level = 400`, `dept = csc`.

### 💭 The thinking
1. It's a **form**, so listen for `"submit"` and call `e.preventDefault()` so the page doesn't reload.
2. JavaScript has a built-in **`URL`** reader: `new URL(text)` splits a URL into its parts.
3. `url.pathname` is the path. `url.searchParams` holds the query pairs; loop over them with `forEach`.
4. If the text isn't a valid URL, `new URL` **throws an error**, so wrap it in `try / catch`.

**The parts of a URL:**
```
https://site.com:8080/students/list?level=400&dept=csc#top
└─┬─┘   └──┬───┘ └┬─┘ └─────┬─────┘ └────────┬──────────┘ └┬┘
protocol  host   port     path         query (?…&…)    fragment
```
| Part | Code | Example result |
|---|---|---|
| protocol | `url.protocol` | `https:` |
| host | `url.hostname` | `site.com` |
| port | `url.port` | `8080` (empty if default) |
| **path** | `url.pathname` | `/students/list` |
| query (whole) | `url.search` | `?level=400&dept=csc` |
| **query pairs** | `url.searchParams.forEach(...)` | `level = 400`, `dept = csc` |
| fragment | `url.hash` | `#top` |

### 💻 The code
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>URL Parser</title>
</head>
<body>
    <h1>URL Parser</h1>

    <!-- a FORM: pressing Enter or clicking the button triggers "submit" -->
    <form id="form">
        <input type="text" id="url" placeholder="https://site.com/students/list?level=400&dept=csc" size="50">
        <button type="submit">Parse</button>
    </form>

    <!-- where the results appear -->
    <div id="output"></div>

    <script>
        // GRAB the elements
        const form = document.getElementById("form");
        const urlBox = document.getElementById("url");
        const output = document.getElementById("output");

        // LISTEN for submit
        form.addEventListener("submit", function (e) {
            // stop the form from reloading the page
            e.preventDefault();

            // READ what was typed
            const typed = urlBox.value.trim();

            // try to turn the text into a URL object.
            // If it isn't a valid URL, new URL() throws an error → catch shows a message
            let url;
            try {
                url = new URL(typed);
            } catch (err) {
                output.textContent = "Invalid URL. Start with http:// or https://";
                return;   // stop here
            }

            // BUILD the result as HTML text
            let html = "<p><b>Path:</b> " + url.pathname + "</p>";
            html += "<p><b>Query parameters:</b></p>";
            html += "<ul>";

            // searchParams holds every key=value pair after the "?"
            // forEach gives us (value, key) for each pair. Note: VALUE comes first!
            let count = 0;
            url.searchParams.forEach(function (value, key) {
                html += "<li>" + key + " = " + value + "</li>";
                count++;
            });

            // no "?" in the URL → no parameters
            if (count === 0) {
                html += "<li>(none)</li>";
            }

            html += "</ul>";

            // SHOW it
            output.innerHTML = html;
        });
    </script>
</body>
</html>
```

### ✅ What it shows
For `https://site.com/students/list?level=400&dept=csc`:
```
Path: /students/list
Query parameters:
  • level = 400
  • dept = csc
```
For `hello` → `Invalid URL. Start with http:// or https://`
