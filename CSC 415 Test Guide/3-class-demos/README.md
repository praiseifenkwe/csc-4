# 3 · Class Demos (from the course's "CURRENT" Drive folder)

[← back to the main guide](../README.md)

The **`index.html` files are the real ones** from the course folder that past students shared.
The original `script.js` files couldn't be downloaded, and **no written questions were in the folder**, only the folder names.
So each `script.js` here is my **best guess** at the task, based on the folder name and the HTML. Each is kept short.
Small assumptions are noted below (e.g. "8 characters" for the password minimum).

**His style in every demo:** `<form id="form">` + `<input id="text">` + an output element + `<script src="script.js">`.
The JS is always: **grab elements → listen (`submit` or `input`) → `e.preventDefault()` → read `.value` → show the result.**

| Folder | What it does | Key idea |
|---|---|---|
| [1-change-live-text](1-change-live-text/) | text appears in a red span **as you type** | `"input"` event |
| [2-input-value-display](2-input-value-display/) | on submit, adds the value below | `querySelector(".content")` (a **class**) |
| [3-json](3-json/) | parse / stringify / nested data / try-catch | run with `node json.js` |
| [4-multiple-inputs-form](4-multiple-inputs-form/) | name + email shown live (no submit button) | one function for two inputs |
| [5-password-length-checker](5-password-length-checker/) | too short (red) / OK (green) | `.length` (the 8-character minimum is my assumption) |
| [6-php-code](6-php-code/) | just `echo "Hello World!"` (this is the **real** file) | PHP is low priority |
| [7-simple-form-validation](7-simple-form-validation/) | "This field is required" | `trim()` + `return` to stop (the extra "at least 3 characters" rule is optional) |
| [8-url-parser](8-url-parser/) | protocol, host, **path**, **query params** | `new URL()` + `createElement` for output |

**To run one:** open its folder and open `index.html` in Chrome. Its `script.js` loads automatically.
