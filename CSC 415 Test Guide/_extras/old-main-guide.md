# CSC 415 / 434: Practical Test. Everything You MUST Know

## 🚨 NEW: the REAL test papers → [0-real-test-questions](0-real-test-questions/README.md)
Two real papers (Contact Book + Habit Tracker). They need **classes, extends, throw/try...catch, localStorage/cookies, regex validation**.
**Read that page FIRST.** The rest of this guide is the foundation it builds on (forms, DOM, createElement, JSON).

## 🧭 Start here: the order to go through things

| Order | Where | What to do | Time |
|---|---|---|---|
| **0** | [**0-real-test-questions/**](0-real-test-questions/README.md) | ⭐ The real papers: new concepts + all 4 answers, question → code with comments. | 45 min |
| **1** | **This page** (below) | Read sections 1–8. This is everything you must know. | 30 min |
| **2** | [1-master-template/](1-master-template/) | Open `todo-explained.html` in a browser, use it, then read the code top to bottom. | 20 min |
| **3** | [my-practice/](my-practice/) | Rebuild the todo app yourself in `practice.html`. | 30 min |
| **4** | [2-past-test-apps/](2-past-test-apps/) | The 7 actual past test tasks. Use each one, then skim its code. | 30 min |
| **5** | [3-class-demos/](3-class-demos/) | The lecturer's real class demos. Short, so read them all. | 15 min |
| **6** | [4-small-tasks/](4-small-tasks/) | Past test questions: **file extension** + **URL path & query**. Question → code with comments. | 10 min |
| — | [_extras/](_extras/) | ⚪ **Ignore for the test.** Older practice files and the long theory guide. | — |

### 📱 Reading on your phone? Follow this route
0. ⭐ [**0-real-test-questions**](0-real-test-questions/README.md): the REAL papers, new concepts + full answers ← **start here**
1. **This page, sections 1–11** (scroll down). Everything you must know, with all the code inline. ← the most important part
2. [**4-small-tasks**](4-small-tasks/README.md): file extension + URL questions, with commented code
3. [**1-master-template/todo-explained.html**](1-master-template/todo-explained.html): the full todo app as code; read the `QUESTION` / `WHY` comments
4. [**3-class-demos**](3-class-demos/README.md): tap any folder → `script.js` (each is 10–20 lines)
5. *(optional)* [**2-past-test-apps**](2-past-test-apps/README.md): skim the table to see what each app does

> **On a computer:** open the `.html` files in Chrome to run them; open them in VS Code to read the code.
> **On GitHub / phone:** this page and every folder's README display nicely; `.html` files show as code (to *run* one, download it and open it in a browser).

---

> **The idea:** every past test was a small web page that reads input, shows things on the page, and (usually) **saves with localStorage**. If you can do every section below **without looking**, you can build whatever he asks.
>
> Past tasks: todo list (localStorage) · URL → path + query parameters · form · notepad / flash cards · warehouse inventory · logger (localStorage) + file extension from a filename.

**Contents**
1. [Test-day routine](#1-test-day-routine)
2. [The HTML you need](#2-the-html-you-need)
3. [JavaScript basics you actually use](#3-javascript-basics-you-actually-use)
4. [The 5 DOM moves](#4-the-5-dom-moves)
5. [Events: click, submit, input](#5-events-click-submit-input)
6. [Arrays + objects](#6-arrays--objects)
7. [localStorage: THE key skill](#7-localstorage-the-key-skill)
8. [The master template (todo / any list app)](#8-the-master-template-todo--any-list-app)
9. [Adapting the template to other apps](#9-adapting-the-template-to-other-apps)
10. [Small tasks (string, URL, form, password, live text, JSON)](#10-small-tasks)
11. [Bug checklist](#11-bug-checklist)
12. [What you can let go](#12-what-you-can-let-go)

---

## 1. Test-day routine

1. Make a folder → VS Code **File → Open Folder** → new file `index.html` (and `script.js` if he wants separate files).
2. Type `!` + **Tab** for the HTML skeleton.
3. **Plan on paper (3 min):** *What data? How is it added? How is it shown? Can it be deleted/edited? Must it survive refresh?*
4. Build in small steps. After each step: **Ctrl+S → browser F5 → F12 Console** (red errors show the line number).
5. **Build only what the question asks.** Underline each requirement; each is probably a mark. Get those working first, and add extras only if you have time.
6. Comment your code (`// save to localStorage`).

---

## 2. The HTML you need

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My App</title>
    <style>
        .finished { text-decoration: line-through; color: gray; }
    </style>
</head>
<body>
    <h1>My App</h1>

    <form id="form">
        <label for="text">Item:</label>
        <input type="text" id="text" name="text" placeholder="Type here">
        <button type="submit">Add</button>
    </form>

    <p id="error" style="color:red"></p>
    <ul id="list"></ul>        <!-- empty: JavaScript fills it -->

    <script src="script.js"></script>   <!-- or <script> ... </script> here, at the END of body -->
</body>
</html>
```

- `<label for="x">` must match `<input id="x">`. `name="x"` is the key sent with the form.
- Input types: `text`, `email`, `password`, `number`, `date`, `checkbox`, `radio` (same `name` = pick one).
- `<select id="s"><option value="A">Shown text</option></select>` · `<textarea id="t"></textarea>`
- Script at the **end of body**, so the elements exist before JS looks for them.

---

## 3. JavaScript basics you actually use

```js
let count = 0;          // can change
const MAX = 10;         // can't change
let name = "Ada";       // string (text)
let age = 20;           // number
let done = false;       // boolean

`Hello ${name}`         // template string (backticks)
5 === "5"               // false: always use === (checks type too)
Number("5") + 5         // 10  (input values are TEXT, so convert before maths)
"5" + 5                 // "55" (+ joins text)

text.trim()             // remove spaces at both ends
text.length             // number of characters (NO brackets)
text.toUpperCase()      // methods NEED brackets ()
text.includes("abc")    // true/false

if (x === "") {
    alert("Empty!");
    return;             // stop the function here
} else if (x.length < 3) {
    ...
} else {
    ...
}

for (let item of items) { console.log(item); }     // each value in an array
for (let i = 0; i < 5; i++) { console.log(i); }    // 0 1 2 3 4

function add(a, b) { return a + b; }
```

---

## 4. The 5 DOM moves

| Move | Code |
|---|---|
| **GRAB** | `const box = document.getElementById("text");` (id in **quotes**) · `document.querySelector(".content")` for a class |
| **READ** | `box.value.trim()` (always a string) |
| **CLEAR** | `box.value = "";` |
| **SHOW** | `output.textContent = "Hi";` (plain) · `output.innerHTML = "<b>Hi</b>";` (with HTML) |
| **BUILD** | `const li = document.createElement("li");` → `li.textContent = "Milk";` → `list.appendChild(li);` |

Also: `list.innerHTML = "";` (wipe) · `el.style.color = "red";` · `el.className = "finished";`

---

## 5. Events: click, submit, input

```js
// CLICK
button.addEventListener("click", function () {
    // runs on every click
});                      // ← ends with });

// SUBMIT (forms): ALWAYS preventDefault or the page reloads and everything vanishes
form.addEventListener("submit", function (e) {
    e.preventDefault();
    // read inputs, validate, show
});

// INPUT: fires on EVERY keystroke (live updates)
box.addEventListener("input", function () {
    output.textContent = box.value;
});

// CHANGE: checkbox ticked/unticked, dropdown changed
checkbox.addEventListener("change", function () { ... });
```

---

## 6. Arrays + objects

```js
let items = [];                                   // empty array
items.push({ id: 1, text: "Milk", finished: false });  // ADD an object
items.length                                      // how many

let item = items[0];                              // first one
item.text                                         // "Milk"
item.finished = !item.finished;                   // FLIP true ↔ false

items = items.filter(i => i.id !== 1);            // DELETE (keep all EXCEPT id 1)
let found = items.find(i => i.id === 1);          // FIND one
let total = items.reduce((sum, i) => sum + i.qty, 0);   // ADD UP a field
```

---

## 7. localStorage: THE key skill

localStorage keeps data after refresh, but **stores only text**. So:

```js
// SAVE: array/object → text
localStorage.setItem("items", JSON.stringify(items));

// LOAD: text → array (or empty array the first time)
let items = JSON.parse(localStorage.getItem("items")) || [];

// Others
localStorage.removeItem("items");    // delete one key
localStorage.clear();                // delete everything
```

- `JSON.stringify` = object/array → text (to **store**)
- `JSON.parse` = text → object/array (to **use**)
- `|| []` = "if nothing was saved yet, start empty"
- Check it in the browser: **F12 → Application → Local Storage**

---

## 8. The master template (todo / any list app)

**LOAD → CHANGE → SAVE → SHOW.** Every button does: change the data → `saveItems()` → `showItems()`.

```html
<input type="text" id="inputBox" placeholder="Type a todo">
<button id="addButton">Add</button>
<ul id="listOnPage"></ul>

<script>
    // 1. LOAD the data + GRAB the elements (must be at the top)
    let todos = JSON.parse(localStorage.getItem("todos")) || [];

    const inputBox = document.getElementById("inputBox");
    const addButton = document.getElementById("addButton");
    const listOnPage = document.getElementById("listOnPage");

    // 2. THE ACTION: Add
    addButton.addEventListener("click", function () {
        const typed = inputBox.value.trim();
        if (typed === "") {
            alert("Please type something");
            return;
        }
        todos.push({ id: Date.now() + Math.random(), text: typed, finished: false });
        saveTodos();
        showTodos();
        inputBox.value = "";
    });

    // 3. SAVE tool
    function saveTodos() {
        localStorage.setItem("todos", JSON.stringify(todos));
    }

    // 4. SHOW tool
    function showTodos() {
        listOnPage.innerHTML = "";                 // wipe the PAGE (not the data)

        for (let todo of todos) {                  // ⚠ "let" is required
            const li = document.createElement("li");

            // text
            const textPart = document.createElement("span");
            textPart.textContent = todo.text;
            if (todo.finished) textPart.className = "finished";

            // delete
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", function () {
                todos = todos.filter(item => item.id !== todo.id);
                saveTodos();
                showTodos();
            });

            // tick
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = todo.finished;
            checkbox.addEventListener("change", function () {
                todo.finished = !todo.finished;
                saveTodos();
                showTodos();
            });

            li.appendChild(checkbox);
            li.appendChild(textPart);
            li.appendChild(deleteButton);
            listOnPage.appendChild(li);
        }
    }

    // 5. PRESS START (at the very bottom)
    showTodos();
</script>
```

**Edit an item** (add inside the loop):
```js
const editButton = document.createElement("button");
editButton.textContent = "Edit";
editButton.addEventListener("click", function () {
    const newText = prompt("Edit:", todo.text);
    if (newText !== null && newText.trim() !== "") {
        todo.text = newText.trim();
        saveTodos();
        showTodos();
    }
});
li.appendChild(editButton);
```

Full explained version: [1-master-template/todo-explained.html](1-master-template/todo-explained.html).

---

## 9. Adapting the template to other apps

It's the **same template**. Only the **object shape** and **what you show** change.

| App | Object you `push` | What `show` displays | Extra |
|---|---|---|---|
| **Todo** | `{ id, text, finished }` | checkbox + text + Delete | flip `finished` |
| **Notepad** | `{ id, title, body, date: new Date().toLocaleString() }` | title, body, date, Edit, Delete | Edit via `prompt` or by filling the form |
| **Warehouse inventory** | `{ id, name, qty: Number(...), price: Number(...) }` | a table row: name, qty, price, `qty*price`, + / − / Delete | total value: `items.reduce((s, i) => s + i.qty * i.price, 0)`; low stock: `i.qty < 5` |
| **Logger** | `{ time: new Date().toLocaleString(), level: "INFO", message }` | `[time] [level] message` | newest first: `logs.unshift(...)`; filter by level; Clear = `logs = []` + `removeItem` |
| **Flash cards** | `{ id, question, answer }` | ONE card at a time: `cards[current]` | `let current = 0; let showAnswer = false;` Next: `current = (current + 1) % cards.length`, Flip: `showAnswer = !showAnswer` |

Table instead of list: build `tr` + `td` instead of `li`, and append into a `<tbody id="...">`.

Working examples of every one of these: [2-past-test-apps/](2-past-test-apps/).

---

## 10. Small tasks

### File extension from a filename *(past test)*
```js
function getFileExtension(fileName) {
    const dot = fileName.lastIndexOf(".");          // position of the LAST dot, -1 if none
    if (dot <= 0 || dot === fileName.length - 1) {
        return "";                                  // no extension ("README", ".gitignore", "file.")
    }
    return fileName.slice(dot + 1).toLowerCase();   // everything after the dot
}
getFileExtension("report.final.PDF");   // "pdf"
getFileExtension("README");             // ""
```

### URL → path + query parameters *(past test)*
```html
<form id="form">
    <input type="text" id="url" placeholder="https://site.com/a/b?x=1&y=2">
    <button type="submit">Parse</button>
</form>
<div id="output"></div>
<script>
    document.getElementById("form").addEventListener("submit", function (e) {
        e.preventDefault();
        const output = document.getElementById("output");
        let u;
        try {
            u = new URL(document.getElementById("url").value.trim());
        } catch (err) {
            output.textContent = "Invalid URL (include http:// or https://)";
            return;
        }
        let html = `<p>Protocol: ${u.protocol}</p>
                    <p>Host: ${u.hostname}</p>
                    <p>Port: ${u.port || "(default)"}</p>
                    <p>Path: ${u.pathname}</p>
                    <p>Query parameters:</p><ul>`;
        u.searchParams.forEach(function (value, key) {
            html += `<li>${key} = ${value}</li>`;
        });
        html += `</ul><p>Fragment: ${u.hash || "(none)"}</p>`;
        output.innerHTML = html;
    });
</script>
```
URL parts: `scheme://host:port/path?query#fragment`. Query pairs are joined by `&`.

### Simple form validation
```js
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const value = text.value.trim();
    if (value === "") { errorText.textContent = "This field is required"; return; }
    if (value.length < 3) { errorText.textContent = "At least 3 characters"; return; }
    errorText.textContent = "";
    alert("Submitted: " + value);
    form.reset();
});
```
Format checks with regex: `/^[A-Za-z ]+$/.test(name)` (letters only) · `/^\S+@\S+\.\S+$/.test(email)` (email) · `/^\d{11}$/.test(phone)` (11 digits)

### Password length checker
```js
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const pw = text.value;
    if (pw.length < 8) {
        output.textContent = `Too short (${pw.length}/8)`;
        output.style.color = "red";
    } else {
        output.textContent = "Password OK";
        output.style.color = "green";
    }
});
```
Live version: use `"input"` instead of `"submit"` (and no `preventDefault`).

### Change live text / show input as you type
```js
text.addEventListener("input", function () {
    span.textContent = text.value;
});
```

### Input value display (on submit, add below)
```js
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const p = document.createElement("p");
    p.textContent = text.value;
    document.querySelector(".content").appendChild(p);   // . = class
    text.value = "";
});
```

### Multiple inputs → one output (live)
```js
function showValues() {
    output.innerHTML = "Name: " + nameBox.value + "<br>Email: " + emailBox.value;
}
nameBox.addEventListener("input", showValues);
emailBox.addEventListener("input", showValues);
```

### JSON
```js
const obj = JSON.parse('{"name":"Ada","scores":[70,80]}');   // text → object
obj.name            // "Ada"
obj.scores[1]       // 80
const text = JSON.stringify(obj);                            // object → text
try { JSON.parse("{bad}"); } catch (err) { console.log("Invalid JSON"); }
```
Real class demos (exact HTML from the course folder + tested scripts): [3-class-demos/](3-class-demos/).

---

## 11. Bug checklist

When it doesn't work, open **F12 → Console** and check these:

| Symptom | Likely cause |
|---|---|
| `Cannot read properties of null` | wrong id, or the id isn't in quotes: `getElementById("text")` |
| `X is not defined` | spelling or capitals differ: `todos` vs `todo`, `showTodos` vs `showtodos` |
| page reloads and everything vanishes | missing `e.preventDefault()` in submit |
| items appear twice | forgot `list.innerHTML = ""` (check it's spelled `innerHTML`) |
| every Delete removes the LAST item | missing `let` in `for (let todo of todos)` |
| `[object Object]` on the page | showing the whole object, use `todo.text` |
| `[Function: ...]` | forgot `()`: `.toUpperCase()` |
| `"5" + "3"` gives `"53"` | wrap in `Number()` |
| data gone after refresh | forgot `saveTodos()`, or forgot `JSON.parse`/`JSON.stringify` |
| page freezes | `showTodos()` called **inside** `showTodos` (put the start call outside, at the bottom) |
| nothing happens | check `appendChild` (capital C), and that the listener ends with `});` |

**Habit:** write each name once, then **copy-paste** it. Most bugs are typos.

---

## 12. What you can let go

Classes/inheritance · regex beyond the 3 patterns above · switch/do-while/ternary details · "predict the output" traps · cookies · DOM traversal (`childNodes`, siblings) · HTTP/URI/HTML/CSS theory · CSS beyond basic colours/classes · PHP (the course folder's PHP was only `echo "Hello World!"`).

Longer reference (theory, extra exercises): [_extras/full-guide.md](_extras/full-guide.md). Not needed for the test.
