# CSC 415 / 434 – Web Design & Data Security — PRACTICAL TEST GUIDE

**Lecturer:** Dr. Victor Odumuyiwa  **Format:** practical on a NITHub computer with VS Code. He tells you what to build, and you build it.

> Open this file in VS Code and press **Ctrl+Shift+V** for a nicer preview.
> Working answers for every likely task are in the `practice/` folder. Open any `.html` file in Chrome to see it work.

---

## ✅ FINAL CHECKLIST: what to KNOW for the test

### 🔴 MUST KNOW (every past test used these)
**HTML**
- [ ] The skeleton: `<!DOCTYPE html>`, head (meta charset, title), body, `<script>` at the END of body
- [ ] `<input type="text" id="...">`, `<button id="...">`, an empty `<ul id="...">` / `<div id="...">` for output
- [ ] Form: `<form id="form">` + `<label for="x">` ↔ `<input id="x" name="x">`
- [ ] External JS: `<script src="script.js"></script>`

**JavaScript basics**
- [ ] `let` (can change) vs `const` (can't); strings in quotes; `===` not `==`
- [ ] `if / else`, `return;` to stop a function early
- [ ] `for (let item of array)` loop
- [ ] Template strings: `` `Hello ${name}` ``
- [ ] `.value` is always TEXT → use `Number()` before maths
- [ ] `.trim()`, `.length` (no brackets), `.toUpperCase()` (needs brackets)

**DOM (getting things on/off the page)**
- [ ] GRAB: `document.getElementById("id")` (id in QUOTES); `querySelector(".class")` for a class
- [ ] LISTEN: `button.addEventListener("click", function () { ... });` (ends with `});`)
- [ ] Other events: `"submit"` (forms; always `e.preventDefault()`), `"input"` (live, every keystroke)
- [ ] READ: `input.value.trim()`  ·  CLEAR: `input.value = ""`
- [ ] SHOW: `element.textContent = "..."`  or  `element.innerHTML = "..."`
- [ ] BUILD: `createElement` → set `textContent` → `appendChild` (create → fill → append)
- [ ] WIPE before redrawing: `list.innerHTML = ""`

**Arrays + objects**
- [ ] `array.push(item)` to add; `array.filter(item => item.id !== id)` to delete
- [ ] Object: `{ id: ..., text: ..., finished: false }`, read with `todo.text`
- [ ] Flip true/false: `todo.finished = !todo.finished`

**localStorage (THE key skill)**
- [ ] LOAD: `let data = JSON.parse(localStorage.getItem("key")) || [];`
- [ ] SAVE: `localStorage.setItem("key", JSON.stringify(data));`
- [ ] Why: localStorage stores only TEXT → `stringify` to save, `parse` to load
- [ ] Every action: change data → `save()` → `show()`;  call `show()` once at the very bottom

**The two small string tasks from past tests**
- [ ] File extension: `name.slice(name.lastIndexOf(".") + 1)`  (check there IS a dot first)
- [ ] URL path + query: `const u = new URL(text);` → `u.pathname`, `u.searchParams.forEach((value, key) => ...)`

**Debugging**
- [ ] F12 → Console: the red error gives the line number
- [ ] Copy-paste names; most bugs are capital-letter typos (`innerHTML`, `appendChild`, `getElementById`)

### ⚪ CAN LET GO (low chance, based on past tests)
- Classes / inheritance / `super`
- Regex in depth (just know `/^...$/.test(value)` exists)
- switch, do-while, ternary details, the "predict the output" traps
- Cookies, try/catch details, DOM traversal (`childNodes`, siblings)
- HTTP / URI / HTML / CSS theory, doctypes, status codes
- CSS beyond basic `color`, `background`, `.class { }`
- PHP (the folder's PHP was just `echo "Hello World!"`)

---

## 🔥 WHAT PAST STUDENTS GOT (most important info in this guide)

From past students in the group chat, previous tests were **small DOM apps that SAVE DATA WITH localStorage**, often plus **one small string/URL task**:

| Past test task | Practice file |
|---|---|
| To-do list using localStorage | `practice/16-todo-app.html` |
| Form to extract the **path and query parameters** from a URL | `practice/friend-folder/8-url-parser.html` |
| Form / notepad | `practice/01-form-validator.html`, `practice/06-note-app.html` |
| Notepad with **flash cards** | `practice/20-flashcards.html` |
| **Warehouse inventory** app | `practice/18-warehouse-inventory.html` |
| **Logger** using localStorage + **return the file extension** from a filename | `practice/19-logger-file-extension.html` |

**The real "CURRENT" Drive folder** (the link past students shared) contains these exact class-demo tasks, each as `index.html` + an external `script.js`. The real HTML is copied as-is into `practice/friend-folder/real-folder-html/`, with a short tested `script.js` for each:
Change Live Text · Input Value Display · JSON (`json.js`, run with `node json.js`) · Multiple Inputs Form · Password Length Checker · PHP Code (just `echo "Hello World!"`) · Simple Form Validation · URL Parser.
Common style in all of them: `<form id="form">`, `<input id="text">`, an output element, `e.preventDefault()` on submit, and `<script src="script.js">`.

**"Just know how to store, save and retrieve"** (advice passed on from past students). Every one of these apps is the SAME pattern:
```js
let data = JSON.parse(localStorage.getItem("key")) || [];        // LOAD (retrieve)
function save() { localStorage.setItem("key", JSON.stringify(data)); }  // SAVE (store)
function render() { /* clear the list, loop data, createElement, appendChild */ }
// form submit → data.push(...) → save() → render()
// delete      → data = data.filter(...) → save() → render()
// update      → find(...) then change it → save() → render()
render();
```
**localStorage + DOM + forms is now TOP priority (Tier 1), above everything else.**

---

## ⚠ SCOPE: "UP TO DOM"?

A classmate asked in the group whether the test is "only up to DOM" or the whole deck (regex, error handling, localStorage). Nobody answered, so study in this order:

**TIER 1: core ("up to DOM"). Master these first.**
- JS basics: variables, operators, if/else, switch, ternary, loops, functions, scope, plus the **predict-the-output tricks (Section 5)**
- Arrays, objects, for…of / for…in, break/continue, classes and inheritance, JSON.parse/stringify
- DOM: traversing (children, childNodes, parentElement, siblings), selecting (getElementById… querySelectorAll)
- Events: onclick, addEventListener, `this`, event.target, changing style, createElement/appendChild
- Practice files: `15-recap-exercises` ⭐ (all his "Write the Code" / "Find the Bug" tasks), `14-dom-basics` ⭐, `02`, `03`, `04`, `05`, `07`, `08`, `09`, `11`, `friend-folder/1, 2, 3, 4, 8`

**TIER 2: rest of the slides. Learn after Tier 1 feels solid.**
- Form validation (`onsubmit` / `preventDefault`), regex, try/catch, cookies, localStorage
- Practice files: `16-todo-app` ⭐, `01`, `06`, `10`, `12`, `friend-folder/5, 7`
- String methods (Tier 1, but practise them here): `17-string-methods` ⭐

**TIER 3: only if there's time.** HTTP/URI theory (Section 6), PHP (Section 7), pure HTML/CSS (`13`).

---

## 0. YOUR PROGRESS + WHAT'S LEFT

### ✅ Already done
| Topic | Status |
|---|---|
| 3.1 HTML skeleton (doctype, meta charset + viewport, link/script for external files) | ✅ passed, written twice |
| 3.2 Semantic layout (header, nav, main, section, article) | ✅ done. Remember: links are `<li><a href>`, and close tags with `/` |
| 3.2 Table (caption, thead/tbody/tfoot, tr, th, td) | ✅ done. Remember: every cell sits inside a `<tr>`; it's `<tfoot>`, not `tfooter` |
| 3.2 Form: text, number, select, label `for` ↔ input `id` | ✅ done. Remember: `for` goes ONLY on `<label>`; inputs get `id` |
| 3.3 CSS | ✅ skimmed. The slide selectors are type, `*`, `ul em`, `body > p`, `#id`, `.class`, `[type="text"]` |
| JS Lesson 1: variables, `let`/`const`, data types, `typeof`, naming rules | ✅ passed 7/7 |
| JS Lesson 2: strings, template literals, `.length` (no `()`) vs `.toUpperCase()` (needs `()`), operators, `+` joins strings | ✅ done |
| JS Lesson 3: `==` vs `===`, `&&` `\|\|` `!`, if / else if (highest first), ternary | ✅ done |
| JS Lesson 4: switch (+ break / fall-through), for / while / do-while, for-of / for-in, break / continue | ✅ done |

### ▶ FINAL PRIORITY LIST (this replaces the older table below it)

**🔴 MUST DO (about 2 hours). Don't skip any of these.**
1. **Build the todo app step by step with Claude** (`practice.html`). It teaches DOM + events + arrays + localStorage. *1 hr 15 min*
2. **Read the 7 real-folder scripts** (`practice/friend-folder/real-folder-html/`). Each one is 10–20 lines and matches his exact demo style. *20 min*
3. **Write `getFileExtension()` and the URL path/query extraction from memory.** These were past test tasks. *15 min*
4. **Sleep.**

**🟡 SHOULD DO (about 1 hour, if you have time after the must-dos)**
5. Read `18-warehouse-inventory`, `20-flashcards` and `19-logger` (past test apps). Spot load → change → save → render in each. *30 min*
6. `01-form-validator`: regex for name, email and password. *15 min*
7. Morning: skim Section 1 (exam-day steps) and the 4-step pattern at the top. *15 min*

**⚪ CAN SKIP (low chance, based on the past tests)**
- Classes and inheritance deep-dives, Section 5 traps, HTTP/URI theory, PHP, CSS layout extras, the cookie/theme switcher, quiz, cart, grades.

### (older plan, kept for reference) What's left (about 3 hours)

| # | Do this | How | Time |
|---|---|---|---|
| 1 | **Build the todo app step by step with Claude** (6 steps) | Write each step in `practice.html`, say "check", fix, next. You'll learn functions, arrays, objects, DOM events, `createElement` and **localStorage** along the way. | **1 hr 15 min** |
| 2 | Read the past-test apps: `18-warehouse-inventory`, `20-flashcards`, `19-logger-file-extension` | Open each in Chrome, use it, then read the code. Find the same 4 steps: **load → change → save → render**. | 30 min |
| 3 | String/URL mini tasks: file extension + URL parser (`friend-folder/8`) | Read them, then write `getFileExtension()` yourself from memory. | 15 min |
| 4 | Forms + validation: `01-form-validator` (regex, `e.preventDefault()`) | Read and understand the pattern. | 20 min |
| 5 | Section 5 traps (predict the output) | Cover the answers and guess. | 15 min |
| 6 | **SLEEP** | Being rested helps you more than another hour of studying. | — |
| 7 | Morning (optional) | Skim Section 1 (exam-day steps), Section 3.11 (plan before coding), and the 4-step pattern at the top. | 20 min |

**If you're running out of time, cut from the bottom:** skip 5 first, then 4. **Never skip 1.**

**Skip entirely** (low chance given the past tests): classes/inheritance deep-dives, HTTP/URI theory beyond a skim, PHP, CSS layout extras.

The goal: be able to write **load → change → save → render** from memory, because every past test was that pattern.

---

## 1. EXAM DAY — STEP BY STEP IN VS CODE

1. **Make a folder** on the Desktop named after your matric number, e.g. `YOURMATRIC_CSC415`.
2. VS Code → **File → Open Folder** → pick that folder.
3. New file → name it `index.html` (or whatever he says). **The `.html` extension matters.**
4. Type `!` and press **Tab** (or Enter). This is Emmet, and it writes the whole HTML skeleton for you. If it doesn't work, type the skeleton yourself (Section 3.1).
5. Write your code. **Ctrl+S often.** Turn on auto-save: File → Auto Save.
6. **To run it:**
   - Right-click the file in VS Code's sidebar → **Reveal in File Explorer** → double-click the file (opens in the browser), **or**
   - If the **Live Server** extension is installed: right-click → *Open with Live Server* (it auto-refreshes).
7. In the browser press **F12 → Console** to see `console.log` output and **errors in red** (they tell you the line number).
8. After every change: **Ctrl+S in VS Code → F5 in the browser.**

**Handy VS Code shortcuts**

| Shortcut | What it does |
|---|---|
| `!` + Tab | HTML boilerplate |
| `Shift+Alt+F` | Auto-format / indent your code (looks neat for marking) |
| `Ctrl+/` | Comment / uncomment line |
| `Alt+↑/↓` | Move line up/down |
| `Shift+Alt+↓` | Duplicate line |
| `Ctrl+D` | Select next occurrence (multi-edit) |
| Emmet: `input:text` + Tab | `<input type="text" name="" id="">` |
| Emmet: `ul>li*5` + Tab | a list with 5 items |
| Emmet: `table>tr*3>td*4` + Tab | 3×4 table |

**Strategy in the hall**
- **Read the whole question first.** Underline each requirement. Each one is probably a mark.
- **Get something working early**, then add features. Half a working app beats a full broken one.
- **Comment your code** (`// validate email`). Lecturers mark what they can understand.
- **Test as you go.** Don't write 100 lines and then run it for the first time.
- If stuck on one part, write a comment like `// TODO: sort by score` and move to the next part.
- If he asks for separate files: `style.css` and `script.js`, linked as shown in Section 3.1.

---

## 2. WHAT HE'S MOST LIKELY TO ASK (from his own slides)

These are lifted from the **"Practice", "Assignment", "Classwork" and "Mini Project"** slides in his decks. A practical test almost always reuses these.

| Likelihood | Task | My solution |
|---|---|---|
| ⭐⭐⭐⭐⭐ | **Form validator**: name (letters only), email, password (letters & numbers, 10 chars) | `practice/01-form-validator.html` |
| ⭐⭐⭐⭐⭐ | **Student grades**: names + scores in arrays, pass/fail, grade A–F, switch for remark | `practice/02-student-grades.html` |
| ⭐⭐⭐⭐ | **Student & Course classes**: change surname, register course, display course titles | `practice/05-student-course-classes.html` |
| ⭐⭐⭐⭐ | **Note app** with localStorage (add, edit, delete, survive refresh) | `practice/06-note-app.html` |
| ⭐⭐⭐⭐ | **Quiz app**: one question at a time, green/red feedback, final score + remark | `practice/07-quiz-app.html` |
| ⭐⭐⭐⭐ | **JSON → results table** (parse, average, Pass/Fail) | `practice/09-json-results-table.html` |
| ⭐⭐⭐ | **Shopping cart**: add/remove buttons, running total | `practice/08-shopping-cart.html` |
| ⭐⭐⭐ | **Leap year** function / **calculator** / **inspiration quote app** | `practice/03-leap-year-calculator-quotes.html` |
| ⭐⭐⭐ | **Login (do…while) + attendance (while) + display (for)** with prompt() | `practice/04-login-attendance.html` |
| ⭐⭐⭐ | **Live registration validator**: username, strong password, +234 phone | `practice/12-live-registration-validator.html` |
| ⭐⭐⭐ | **Theme switcher** (light/dark) remembered with cookie, then localStorage | `practice/10-theme-switcher.html` |
| ⭐⭐ | **Library system / Bank account / Shop inventory** (classes + inheritance) | `practice/11-classes-library-bank-inventory.html` |
| ⭐⭐ | Plain **HTML + CSS page**: semantic tags, table, form, styling | `practice/13-html-css-page.html` |
| ⭐ | PHP/MySQL is in the course outline, but **no PHP slides were given**. If he asks, the machine needs XAMPP. See Section 7. | — |

### From your friend's practice folder (possibly last year's tasks, so treat these as HIGH priority)
Only the task **names** were visible, so these are my best guess at each task.

| Task | My solution |
|---|---|
| Change Live Text (text updates as you type) | `practice/friend-folder/1-change-live-text.html` |
| Input Value Display (type → click → show it) | `practice/friend-folder/2-input-value-display.html` |
| JSON (parse, nested data → table, stringify, try/catch) | `practice/friend-folder/3-json.html` |
| Multiple Inputs Form (text, radio, checkbox, select… → show all) | `practice/friend-folder/4-multiple-inputs-form.html` |
| Password Length Checker (live length + strength) | `practice/friend-folder/5-password-length-checker.html` |
| PHP Code (form handled by PHP) | `practice/friend-folder/6-php-code/form.php` |
| Simple Form Validation (his `onsubmit="return valForm(event)"` style) | `practice/friend-folder/7-simple-form-validation.html` |
| URL Parser (scheme, host, port, path, query, fragment) | `practice/friend-folder/8-url-parser.html` |

---

## 3. CHEAT SHEET

### 3.1 HTML skeleton (memorise this)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Page</title>
  <style>
    /* internal CSS here */
  </style>
  <!-- OR external: <link rel="stylesheet" href="style.css"> -->
</head>
<body>

  <h1>Hello</h1>

  <!-- script at the END of body so the elements already exist -->
  <script>
    // JS here
  </script>
  <!-- OR external: <script src="script.js"></script> -->
</body>
</html>
```

> **Why the script goes at the bottom:** if `<script>` is in `<head>`, `document.getElementById(...)` returns `null` because the element hasn't loaded yet. The fix is to put the script at the end of the body, or wrap it in `window.onload = function () { ... }`.

### 3.2 HTML you'll actually use

```html
<!-- Semantic HTML5 layout -->
<header>…</header>  <nav>…</nav>  <main>…</main>
<section>…</section>  <article>…</article>  <aside>…</aside>  <footer>…</footer>

<a href="page2.html">Link</a>      <img src="pic.jpg" alt="description">
<ul><li>bullet</li></ul>           <ol><li>numbered</li></ol>
<br> (line break)   <hr> (horizontal line)   <!-- comment -->

<!-- Table -->
<table border="1">
  <caption>Results</caption>
  <thead><tr><th>Name</th><th>Score</th></tr></thead>
  <tbody><tr><td>Ada</td><td>70</td></tr></tbody>
</table>

<!-- Form -->
<form id="myForm">
  <label for="name">Name</label>
  <input type="text" id="name" placeholder="Full name">
  <input type="email" id="email">
  <input type="password" id="pw">
  <input type="number" id="age" min="1">
  <input type="date">  <input type="checkbox"> <input type="radio" name="g" value="M">
  <select id="dept"><option value="CSC">Computer Science</option></select>
  <textarea id="note" rows="4"></textarea>
  <button type="submit">Submit</button>
</form>
```

### 3.3 CSS essentials

```css
/* selectors */
h1 { }              /* type */          * { }              /* universal */
#black { }          /* id */            .black { }         /* class */
h1.black { }        /* h1 with class */ ul em { }          /* descendant */
body > p { }        /* direct child */  input[type="text"] { } /* attribute */
h1, h2, h3 { }      /* group */         button:hover { }   /* hover */

/* things you'll use constantly */
body { font-family: Arial, sans-serif; background-color: #f4f4f4; color: #333; margin: 0; padding: 20px; }
.box { width: 300px; padding: 15px; margin: 10px auto; border: 1px solid #ccc; border-radius: 8px; }
.center { text-align: center; }          /* left | right | center | justify */
button { padding: 8px 16px; cursor: pointer; background: #2563eb; color: white; border: none; border-radius: 5px; }
.error { color: red; font-size: 0.9em; }   .success { color: green; }
.hidden { display: none; }
table { border-collapse: collapse; width: 100%; }  th, td { border: 1px solid #999; padding: 8px; }

/* simple layouts */
.row { display: flex; gap: 10px; justify-content: space-between; align-items: center; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
```
Colours: by name `red`, by hex `#ff0000`, or by rgb `rgb(255,0,0)`.
**Three ways to add CSS:** inline (`style="color:red"`), internal (`<style>` in head), external (`<link rel="stylesheet" href="style.css">`).
**Cascade/specificity:** inline > #id > .class > tag. More specific wins; if equal, the later rule wins.

### 3.4 JavaScript basics

```js
let x = 5;  const PI = 3.14;  var old = 1;   // const cannot be reassigned
let s = `Hello ${name}`;   // template string (BACKTICKS + ${})
typeof x;                  // "number"
Number("42"); parseInt("42"); parseFloat("4.5");   // string → number
(3.14159).toFixed(2);      // "3.14"
Math.floor(4.7); Math.round(4.5); Math.random(); Math.max(1,5,3);
Math.floor(Math.random() * 100) + 1;   // random 1–100

// strings
s.length; s.toUpperCase(); s.toLowerCase(); s.trim(); s.includes("lo");
s.startsWith("He"); s.split(" "); s.substring(0, 3); s.charAt(0); s.replace("a","b");

// == vs ===
5 == "5"   // true  (converts type)
5 === "5"  // false (strict: value AND type). ALWAYS use ===

// popups (browser only)
alert("Hi");  let n = prompt("Enter number:");  let ok = confirm("Sure?");
// prompt() returns a STRING, so use Number(n) before doing maths!
```

**Functions**
```js
function add(a, b) { return a + b; }
const add2 = (a, b) => a + b;          // arrow function

// Local variables: declared INSIDE a function (parameters too), only usable inside it
function testAvailability() {
  let y = "Local variable!";
  console.log(y);          // works
}
// console.log(y);         // ReferenceError: y is not defined

// Global variables: declared OUTSIDE any function/block, usable everywhere below (including inside functions)
let globalVar = "Accessible everywhere!";
function show() { console.log(globalVar); }   // works
```

**Control structures**
```js
if (score >= 70) { } else if (score >= 60) { } else { }
let access = age < 18 ? "denied" : "allowed";      // ternary
switch (grade) {
  case "A": remark = "Excellent"; break;
  case "B": remark = "Very Good"; break;
  default:  remark = "Fail";
}
for (let i = 0; i < 10; i++) { }
while (cond) { }
do { } while (cond);           // runs AT LEAST once
for (let item of array) { }    // VALUES of an array
for (let key in object) { }    // KEYS of an object → object[key]
break;     // leave loop       continue;  // skip to next iteration
```

### 3.5 Arrays

```js
let a = [3, 1, 2];
a.length;  a[0];  a[a.length - 1];     // last item
a.push(4);        // add to END        a.pop();      // remove from END (returns it)
a.unshift(0);     // add to START      a.shift();    // remove from START (returns it)
a.indexOf(2);     // position or -1    a.includes(2); // true/false
a.concat([9]);    // new joined array  a.reverse();
a.splice(i, 1);   // REMOVE 1 item at index i (used for delete buttons!)
a.join(", ");     // "3, 1, 2"

a.sort();                       // ⚠ sorts as STRINGS: [1,10,2,5]
a.sort((x, y) => x - y);        // ✅ numbers ascending
a.sort((x, y) => y - x);        // numbers descending

a.forEach((item, i) => console.log(i, item));
let doubled = a.map(n => n * 2);
let passed  = a.filter(n => n >= 50);
let total   = a.reduce((sum, n) => sum + n, 0);
let found   = people.find(p => p.name === "Ada");
let idx     = people.findIndex(p => p.id === 3);
```

### 3.6 Objects, classes, inheritance

```js
let dog = { name: "Cooper", age: 4, colors: ["gray"], specs: { weight: 2.4 } };
dog.name;  dog["name"];  dog.specs.weight;  dog.age = 5;  dog.breed = "Shih Tzu";

class Animal {
  constructor(name, sound) { this.name = name; this.sound = sound; }
  speak() { return `${this.name} says ${this.sound}`; }   // method: no "function" keyword
}
class Dog extends Animal {
  constructor(name, breed) {
    super(name, "Woof");       // MUST call super() before using `this`
    this.breed = breed;
  }
  speak() { return super.speak() + "!!"; }   // override + call parent
  fetch() { return `${this.name} fetches`; } // new method
}
let d = new Dog("Rex", "Lab");
d instanceof Animal;   // true
```

### 3.7 DOM — the core of every practical

```js
// SELECT
document.getElementById("name");
document.querySelector(".card");        // first match (CSS selector: "#id", ".class", "tag")
document.querySelectorAll("li");        // all matches (NodeList, use forEach)
document.getElementsByClassName("x");   document.getElementsByTagName("div");

// READ / WRITE
input.value;                     // what the user typed (ALWAYS a string)
el.textContent = "plain text";   // safe
el.innerHTML = "<b>html</b>";    // renders HTML
el.style.backgroundColor = "green";  el.style.display = "none";   // camelCase!
el.classList.add("error");  el.classList.remove("error");  el.classList.toggle("dark");
el.setAttribute("disabled", true);  el.getAttribute("href");

// CREATE & ADD / REMOVE
let li = document.createElement("li");
li.textContent = "New item";
list.appendChild(li);
li.remove();
list.innerHTML = "";   // clear everything inside

// TRAVERSE
el.parentElement; el.children; el.childNodes; el.nextElementSibling; el.previousElementSibling;

// EVENTS
btn.addEventListener("click", function () { ... });
input.addEventListener("input", () => { ... });    // fires on EVERY keystroke (live validation)
select.addEventListener("change", () => { ... });
el.addEventListener("mouseover", ...); "mouseout", "keydown", "submit"
window.onload = function () { ... };

// inline style (also accepted in his slides):
// <button onclick="doSomething()">Click</button>

// event.target = the element that triggered the event
btn.addEventListener("click", function (event) { console.log(event.target); });
```

**FORM SUBMIT PATTERN (memorise this)**
```js
document.getElementById("myForm").addEventListener("submit", function (e) {
  e.preventDefault();               // stop the page reloading!
  let name = document.getElementById("name").value.trim();
  if (name === "") { showError("Name is required"); return; }
  // ... all valid
});
```
His slides use the attribute version: `<form onsubmit="return valForm(event)">`, where returning `false` blocks the submit.

### 3.8 Regex (form validation)

```js
/pattern/flags          flags: g = global (all matches), i = ignore case
pattern.test(str)       // true/false  ← USE THIS FOR VALIDATION
str.match(pattern)      // array of matches or null
str.replace(/cat/g, "dog");  str.search(/bat/);  str.split(/\d/);
```
| Symbol | Meaning |
|---|---|
| `^` / `$` | start / end of string. **Use both for validation** so the WHOLE input must match |
| `[a-z]` `[A-Z]` `[0-9]` `[a-zA-Z0-9]` | one character from the set |
| `[^>]` | any char EXCEPT `>` |
| `\d` `\w` `\s` | digit, word char (letter/digit/_), whitespace |
| `.` | any char (`\.` = a real dot) |
| `+` `*` `?` | 1 or more, 0 or more, 0 or 1 |
| `{10}` `{5,15}` `{8,}` | exactly 10, between 5 and 15, 8 or more |
| `(a|b)` | group / OR |
| `(?=.*[A-Z])` | lookahead: "must contain somewhere an uppercase" |

**Ready-made patterns**
```js
const nameRe   = /^[A-Za-z ]+$/;                       // letters (and spaces) only
const emailRe  = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const pw10Re   = /^[A-Za-z0-9]{10}$/;                   // letters & numbers, EXACTLY 10
const userRe   = /^[A-Za-z0-9]{5,15}$/;                 // alphanumeric 5-15
const strongPw = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;  // 8+, 1 upper, 1 digit, 1 special
const ngPhone  = /^\+234\d{10}$/;                       // +234 then 10 digits
const dateRe   = /^\d{4}-\d{2}-\d{2}$/;                 // YYYY-MM-DD
const hashtags = /#\w+/g;                               // "#Javascript #Regex"
const htmlTags = /<[^>]+>/g;                            // "<div>", "</div>"
```

### 3.9 JSON, localStorage, cookies, try/catch

```js
let obj  = JSON.parse('{"name":"Ada","age":20}');   // text → object  (keys MUST be "double-quoted")
let text = JSON.stringify(obj);                     // object → text

localStorage.setItem("key", "value");       // saves STRINGS only
localStorage.getItem("key");                // null if missing
localStorage.removeItem("key");  localStorage.clear();
// arrays/objects:
localStorage.setItem("notes", JSON.stringify(notes));
let notes = JSON.parse(localStorage.getItem("notes")) || [];   // || [] handles first load

document.cookie = "theme=dark; max-age=31536000; path=/";   // set (adds, doesn't erase others)
document.cookie;   // "theme=dark; name=Ada" → split("; ") then split("=")

try { JSON.parse(badText); }
catch (e) { console.log("Invalid data: " + e.message); }
finally { /* always runs */ }
```
**localStorage vs cookies:** localStorage is NOT sent with every HTTP request (faster) and holds more data (~5MB vs ~4KB). Cookies ARE sent to the server with each request, which is why they're used for login sessions.

> ⚠ Cookies may not work when you open the file by double-clicking (`file://`) in Chrome. Use Live Server, or Firefox. localStorage works either way.

### 3.10 Smaller items from the slides (all appear somewhere in his decks)

```js
// Comments
// single line
/* multi
   line */

// Number formats (all are type "number"; JS numbers are 64-bit floating point)
let intNr = 1, decNr = 1.5, expNr = 1.4e15;
let octNr = 0o10;   // 8   (octal)
let hexNr = 0x3E8;  // 1000 (hexadecimal)
let binNr = 0b101;  // 5   (binary)

// Common methods from his "Common JavaScript Methods" slide
alert("msg");  prompt("question");  confirm("sure?");
document.write("<h1>Hello</h1>");     // writes straight into the page (avoid after page loads: it wipes the page)
document.writeln("line");             // same, but adds a newline

// Array extras listed on his slide
let a = ["x", "y", "z"];
delete a[1];        // leaves a HOLE: ["x", empty, "z"], length still 3 (so prefer splice)
a.splice(1, 1);     // actually removes 1 item at index 1
a.splice(1, 0, "new");   // inserts "new" at index 1

// Methods outside a class (plain functions) vs inside a class (called on an object)
function greet() { console.log("Hello!"); }          greet();
class Person { greet() { console.log("Hello!"); } }   new Person().greet();

// Events from his table
el.onmouseover = () => el.style.color = "red";     // mouse moves onto element
el.onmouseout  = () => el.style.color = "black";   // mouse leaves element
input.onchange = () => { };   // value changed AND user left the field
input.onkeydown = (e) => console.log(e.key);
window.onload = () => { };    // page finished loading
// One HTML attribute handler per event type; addEventListener can add MANY of the same type.

// Regex extras
/\bin/gi          // \b = word boundary → matches "In" in "In the beginning" but not "in" inside "beginning"
/pattern/u        // u flag = full Unicode matching
"a1b2c3".split(/\d/)   // ['a','b','c','']
"cat, bat".search(/bat/)  // 5  (-1 if not found)

// Error handling: checking the error type, and rethrowing
try { riskyThing(); }
catch (e) {
  if (e instanceof TypeError) { /* ... */ }
  else if (e instanceof RangeError) { /* ... */ }
  else { throw e; }       // pass on errors you can't handle
}
throw new Error("Something went wrong");   // create your own error
```

**Core DOM Objects (his table):** `document` (the whole page), `Element`/`HTMLElement` (one element), `Attr` (an attribute), `Node` (anything in the tree: element, text, comment), `NodeList` (ordered list of nodes, e.g. from querySelectorAll), `NamedNodeMap` (unordered list, e.g. attributes), `NodeIterator`/`NodeFilter` (walking through nodes), `Events`.
**HTMLCollection vs NodeList:** getElementsBy… return an HTMLCollection (live, has `item()` and `namedItem()`). querySelectorAll returns a NodeList (static, has `item()` and `forEach`).
**children vs childNodes:** `children` = elements only. `childNodes` = also text (whitespace) and comment nodes, which is why his slide uses index `[3]`, not `[1]`.

**Uses of URIs in HTML (Lecture 2):** linking documents (`<a>`, `<link>`), stylesheets/scripts (`<link>`, `<script>`), images/objects (`<img>`, `<object>`, `<input>`), image maps (`<map>`, `<area>`), forms (`<form action>`), frames (`<iframe>`), citations (`<q>`, `<blockquote>`, `<ins>`, `<del>`), metadata (`<head>`).
**Why URIs are "uniform":** different identifier types work in the same context; common syntax has the same meaning everywhere; new schemes can be added without breaking old ones; identifiers can be reused in many contexts.
**Basics of programming (Lecture 1):** Input (hard-coded / manually supplied / dynamically supplied) → Processing → Output (screen / database / storage device / printed). Primitive types: Boolean, Int, Char, Float, Double. Data structures: arrays, lists, graphs.
**HTTP parameters:** version, URI, date/time formats, character sets, content encoding, media types, language tags (e.g. `en`, `en-US`).

---

## 3.11 PLAN BEFORE YOU CODE (do this in the hall: 3 minutes on paper)

When he gives you a task you've never seen, answer these 5 questions first. This is the advice from the group (Tari), and it works for ANY app:

| Question | Your answer becomes… |
|---|---|
| 1. **What data** do I store? | a variable / array of objects: `let todos = [{text, done}]` |
| 2. How does the user **CREATE** it? | a form/input + button → `push()` into the array |
| 3. How do I **SHOW** it? | DOM: `render()` with `createElement` + `appendChild` (or `innerHTML`) |
| 4. How do they **UPDATE / DELETE**? | buttons per item → `find()` then change it / `filter()` or `splice()` to remove |
| 5. Must it **survive a refresh**? | `localStorage.setItem(key, JSON.stringify(data))` and read with `JSON.parse(getItem(key)) \|\| []` |

**localStorage is built into the browser. You only USE it** (setItem / getItem / removeItem / clear). You never "code a storage system".

### "I need to… → use…" map

| I need to… | Use |
|---|---|
| get what the user typed | `input.value.trim()` |
| react to a click / typing / submit / dropdown | `addEventListener("click" / "input" / "submit" / "change")` |
| stop the form reloading the page | `e.preventDefault()` |
| check a format (email, phone, letters only) | `/^…$/.test(value)` |
| check a length | `value.length` |
| do maths on input | `Number(value)` first |
| show text / HTML on the page | `el.textContent` / `el.innerHTML` |
| add an item to the page | `createElement` → set text → `appendChild` |
| show/hide or recolour | `el.style.display` / `el.style.backgroundColor` / `classList.toggle` |
| find one item in an array | `find()` / `indexOf()` / `includes()` |
| keep only some items (delete, filter) | `filter()` |
| change every item | `map()` / `for…of` |
| add everything up (cart total, average) | `reduce()` or a `for` loop with `total +=` |
| loop an object's properties | `for…in` |
| save / load data | `localStorage` + `JSON.stringify` / `JSON.parse` |
| handle bad data without crashing | `try { } catch (e) { }` |
| delay something (quiz next question) | `setTimeout(fn, 1000)` |
| random number 1–N | `Math.floor(Math.random() * N) + 1` |

**String methods with WHEN to use each one** (plus 15 classic string exercises): open `practice/17-string-methods.html`. Type into its box and the results update live.
**Worked example of this planning:** `practice/16-todo-app.html`. The plan is written at the top as comments.

> **W3Schools** (w3schools.com/js) is good for a quick look-up tonight, e.g. "JS string methods" or "JS localStorage". Don't count on internet at NITHub, though. This guide and the practice files work offline.

---

## 4. THE UNIVERSAL APP TEMPLATE

Nearly every task (note app, cart, quiz, todo) is this shape:

```js
// 1. DATA
let items = JSON.parse(localStorage.getItem("items")) || [];

// 2. SELECT elements
const input = document.getElementById("itemInput");
const list  = document.getElementById("list");

// 3. RENDER: redraw the UI from the data
function render() {
  list.innerHTML = "";
  items.forEach((item, i) => {
    const li = document.createElement("li");
    li.textContent = item;
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => { items.splice(i, 1); save(); render(); };
    li.appendChild(del);
    list.appendChild(li);
  });
}

// 4. SAVE
function save() { localStorage.setItem("items", JSON.stringify(items)); }

// 5. EVENTS
document.getElementById("addBtn").addEventListener("click", () => {
  const v = input.value.trim();
  if (v === "") return alert("Type something");
  items.push(v); save(); render(); input.value = "";
});

render();   // 6. initial draw
```
**Data → render() → events change data → save() → render() again.** Learn this and you can build anything he asks.

---

## 5. TRAPS & "PREDICT THE OUTPUT" ANSWERS

His recap slides have trick questions. All answers below were **verified by running them**.

| Code | Output | Why |
|---|---|---|
| `5 == "5"` / `5 === "5"` | `true` / `false` | `==` converts type, `===` doesn't |
| `5 + "5"` | `"55"` | `+` with a string **joins** |
| `5 * "5"` | `25` | `*` `-` `/` convert strings to numbers |
| `"3" + 4 * 2` | `"38"` | `*` first (8), then `"3"+8` joins |
| `"3" * 4 + 2` | `14` | |
| `"3" - 4 + "1"` | `"-11"` | `"3"-4 = -1`, then `-1+"1"` joins |
| `10 % 4 * 3` | `6` | left to right: 2 × 3 |
| `2 ** 3 ** 2` | `512` | `**` goes RIGHT to left: 2⁹ |
| `let i=5; let j = i++ + ++i;` | `i=7, j=12` | `i++` uses 5 then i=6; `++i` makes 7 → 5+7 |
| `5 > 3 > 1` | `false` | `5>3` is `true` → `true > 1` → `1 > 1` → false |
| `0 \|\| "none"` | `"none"` | 0 is falsy |
| `c=10; c+=5; c%=4` | `3` | 15 % 4 |
| `let city="Abuja"; city.length; city.toUpperCase(); city` | `5`, `"ABUJA"`, `"Abuja"` | toUpperCase returns a NEW string; the original is unchanged |
| `x=4, y=9: x>3 && y<5` / `x>3 \|\| y<5` / `!(x===y)` | `false` / `true` / `true` | |
| `typeof ("3" * 4)` | `"number"` | |
| `score=72; score >= 70 ? "A" : "B"` | `"A"` | |
| `for i 1..10: if even continue; if i>7 break; log i` | `1 3 5 7` | 9 is odd but > 7 → break |
| `n=0; do { n += 3 } while (n < 10)` | `12` | 3, 6, 9, 12 → stops |
| `switch("Sat") { case "Sat": case "Sun": "Weekend" }` | `"Weekend"` | empty case falls through to the next |
| nested loops: `for i 1..4, for j 1..i, if j===3 break, total += j` | `10` | 1 + (1+2) + (1+2) + (1+2) |
| `k=10; while(k>0){ k-=3; if(k%2===0) continue; count++ }` | `k = -2, count = 2` | k: 7 (odd, count), 4, 1 (odd, count), -2 |
| `nums=[3,1,2]; push(4); shift()` | `[1,2,4]`, length `3`, `indexOf(2)` = `1`, `includes(3)` = `false` | |
| `[5,1,10,2].sort()` | `[1,10,2,5]` | sort() compares **as strings** |
| then `b = a; b.push(7); a.length` | `5` | same array |
| `c = a.concat([0]); c.pop(); c.pop();` → `a.length, c.length` | `5 4` | concat makes a NEW array |
| `a.reverse()[0]` | `7` | |
| `let b = a; b.push(7)` | `a` changes too | arrays/objects are copied **by reference** |
| `JSON.parse(JSON.stringify(p))` | real independent copy | deep copy |
| `const rate = 0.1; rate = 0.2;` | **TypeError** | can't reassign const |
| variable declared with `let` inside a function, used outside | **ReferenceError** | local scope |
| switch `case 2:` with no `break` | **falls through** into case 1 | `level=2` → `["priority","snacks"]` |
| `if (count = 0)` | assigns 0, never true | use `===` |
| `for (i = 0; i <= list.length; i++)` | reads `undefined` at the end | use `<` |
| Fixed `averagePass([40,50,60,90])` | `66.67` | bugs: `<=`→`<`, `>50`→`>=50`, `=`→`===` |
| `calculateBill(250)` | `18812.5` | 100×50 + 100×75 + 50×100 = 17500, +7.5% VAT |
| Employee/Manager/Director | `Ada: 100`, `Bola: 250`, `Chidi: 800`, total `1150`, `true` | Director uses Manager's constructor (it has none of its own); pay = (300+100)×2 |
| `new Square(4).describe()` | `Square has area 16` | overridden `area()` is used |

**Other common mistakes in practicals**
- Forgetting `e.preventDefault()`, so the form reloads the page and your message flashes and disappears.
- `input.value` is a **string**. `"5" + "3"` = `"53"`. Use `Number(...)`.
- `getElementById("#name")` ❌ has an extra `#`. Use `getElementById("name")`, but `querySelector("#name")` ✅.
- `el.style.background-color` ❌. Use `el.style.backgroundColor` ✅.
- Typos in ids. Check the **console (F12)** for `Cannot read properties of null`, which means your selector found nothing.
- `localStorage` stores only strings, so always `JSON.stringify` / `JSON.parse`.
- `a.sort()` on numbers. Use `a.sort((x,y)=>x-y)`.

---

## 6. THEORY QUICK REVIEW (in case he asks questions too)

**Course outline:** Intro to web app dev → HTML5 → CSS → JavaScript → PHP/MySQL.

**Web / WWW.** Invented by **Tim Berners-Lee, 1989, at CERN**. He wrote the first web client and server in 1990, gave the first specs for URI, HTTP and HTML, founded the **W3C (1994)**, and is a professor at MIT. **W3C** standardises the Web; **IETF** makes the Internet work better (engineering).

**3 mechanisms the Web relies on:**
1. Uniform naming scheme: **URI**
2. Protocol to access resources: **HTTP**
3. Hypertext for navigation: **HTML**

**Architecture:** 3-tier = client (browser) ↔ web server (+ PHP interpreter) ↔ database server (MySQL/Oracle/Sybase). N-tier adds file/mail servers, etc.
**Static page** = same HTML every time. **Dynamic page** = the server (e.g. PHP) generates HTML per request.
**Web design entails:** graphics design, page layout (CSS), document structuring (HTML), scripting (dynamism), UX design, SEO; server-side, command-line and client-side scripting.

**URI syntax:** `scheme:[//[user:password@]host[:port]][/]path[?query][#fragment]`
e.g. `http://mail.unilag.edu.ng:8080/zimbra/?a=1&b=2#1` → scheme `http`, host `mail.unilag.edu.ng`, port `8080`, path `/zimbra/`, query `a=1&b=2`, fragment `1`.
- **URL** = URI that also says *how to locate* it (access mechanism). **URN** = name that stays globally unique & persistent (`urn:...`).
- URL pieces: naming scheme + host machine name + resource path.
- **Relative URLs** (base `localhost/400level/relative/index.html`):
  - `/image/x.jpg` → `localhost/image/x.jpg` (from the root)
  - `../image/x.jpg` → `localhost/400level/image/x.jpg` (up one level)
  - `./image/x.jpg` and `image/x.jpg` → `localhost/400level/relative/image/x.jpg`
  - Uses: easy porting test → live. Problems: SEO, duplicate content, spider traps.

**HTTP**
- Client–server, **request–response** protocol; the foundation of the web; runs over TCP/IP (application layer).
- **Connectionless**, **stateless** (forgets after each request; that's why we need cookies/sessions), **media independent** (any data with a MIME type).
- HTTP/1.0 uses a new connection per request; HTTP/1.1 can reuse one (keep-alive).
- Message = **start-line + headers + empty line (CRLF) + optional body**.
- Request line: `GET /index.htm HTTP/1.1`. Status line: `HTTP/1.1 200 OK`.
- **Methods:** GET (fetch), HEAD (GET without body), POST (submit data), PUT (upload/replace), DELETE, TRACE (echo request), OPTIONS (list supported methods), CONNECT (tunnel for HTTPS through proxy). Methods are case-sensitive and uppercase.
- **Header types:** general, request, response, entity. Examples: `Host`, `User-Agent`, `Accept`, `Accept-Language`, `Accept-Encoding: gzip`, `Referer`, `Content-Type`, `Content-Length`, `Server`, `ETag`, `Last-Modified`, `Location`.
- **Status codes:** 1xx informational, 2xx success, 3xx redirection, 4xx client error, 5xx server error. **200 OK, 304 Not Modified (use cache), 401 Authorization Required, 404 Not Found, 500 Internal Server Error.**
- Dates always in **GMT**. Default charset **US-ASCII**. Media type format `type/subtype`, e.g. `text/html`, registered with **IANA**.

**HTML**
- Element = start tag to end tag. Empty elements: `<br> <hr> <img> <link> <meta> <input>`. Attributes go only in start tags.
- Pre-HTML5 versions were based on **SGML** and needed a **DTD**. HTML5 doctype is just `<!DOCTYPE html>`.
- HTML5 = W3C + **WHATWG**. New: semantic elements (header, footer, section, article, aside, nav, main, figure, dialog), Forms 2.0, local storage, WebSocket, Server-Sent Events, Canvas, audio/video, geolocation, microdata, drag-and-drop.
- HTML5 is flexible: case-insensitive tags, optional quotes, optional attribute values, optional closing of empty elements. `<script src>` and `<link>` no longer need `type`.

**CSS**
- Cascading Style Sheets describe presentation (fonts, colours, spacing). It was added in HTML4 to fix HTML 3.2's layout mess.
- **Why CSS:** easy maintenance, flexibility, reuse, faster load, multi-device, web standard.
- Rule = **selector { property: value; }**. Each declaration ends with `;`.
- **Inheritance:** child tags inherit parent styles. **Cascade:** more specific selector wins.
- Comments: `/* ... */`.

**Extra theory details (from the line-by-line re-read)**

*Lecture 1*
- **Processing of a PHP page:** (1) the client requests the page → (2) the web server passes the HTML+PHP file to the PHP processor → (3) PHP runs (maybe queries MySQL) → (4) pure HTML is sent back to the client. The browser never sees PHP code.
- "What happens when you program?" It's **communication**: computer and programmer must use the **same vocabulary**, and there's a **need for interpretation** (compiler/interpreter).
- Email clients in the n-tier diagram: Outlook, Zimbra. Database servers: MySQL, Oracle, Sybase.

*Lecture 2*
- Tim Berners-Lee is an **Oxford University** graduate.
- "URI" means two things. As the naming **architecture** it's *Uniform Resource **Identification***; as the address of **one resource** it's *Uniform Resource **Identifier***. Defined in **RFC 3986**.
- **Resource** = anything a URI can identify, even non-internet things (people, books, abstract concepts). **Identifier** = information that distinguishes one resource from all others. It doesn't mean the resource will be accessed.
- **Scheme:** starts with a letter, then letters/digits/`+`/`.`/`-`. Registered with **IANA**. Examples: `http`, `https`, `ftp`, `mailto`, `file`, `data`, `ldap`, `news`, `tel`, `telnet`, `urn`.
- **Authority:** optional `user:password@`, then the host (name or IP; **IPv6 goes in brackets** `[2001:db8::7]`), then optional `:port`.
- **Path:** must start with `/` if there is an authority, and must never start with `//`.
- **Query:** after `?`, pairs separated by `&` or `;`. **Fragment:** after `#`, points to a section inside the resource.
- Example analysis, `http://video.google.com/?hl=fr&tab=wv&q=victor+hugo`: scheme `http`, host `video.google.com`, path `/`, query `hl=fr&tab=wv&q=victor+hugo` (3 parameters), no port (default 80), no fragment.
- `mailto:John.Doe@example.com` has **no `//`**, because some schemes don't use an authority.
- Relative-URL trap: `.../image/x.jpg` is **not** "up two levels". `...` is treated as an ordinary folder name, giving `.../relative/.../image/x.jpg`.

*Lecture 3 (HTTP)*
- **Internet Protocol Suite (TCP/IP) layers:**
  - **Application**: HTTP, FTP, SMTP, DNS, DHCP, SSH, Telnet, TLS/SSL, POP, IMAP, SNMP…
  - **Transport**: TCP, UDP, SCTP, DCCP…
  - **Internet**: IP (IPv4/IPv6), ICMP, IGMP, IPsec
  - **Link**: ARP, PPP, Ethernet, DSL, ISDN, FDDI
- Version format: `HTTP/<major>.<minor>`, e.g. `HTTP/1.1`.
- **3 allowed date formats (always GMT):** RFC 822/1123 `Sun, 06 Nov 1994 08:49:37 GMT` (preferred); RFC 850 `Sunday, 06-Nov-94 08:49:37 GMT`; ANSI C **asctime()** `Sun Nov  6 08:49:37 1994`.
- Content encoding: `Accept-Encoding: gzip` / `compress` / `deflate`. Language tags: primary tag + optional **subtags**, e.g. `en`, `en-US`, `en-cockney`, `x-pig-latin`.
- **POST request example:**
  ```
  POST /cgi-bin/process.cgi HTTP/1.1
  Host: www.example.com
  Content-Type: application/x-www-form-urlencoded
  Content-Length: 31

  licenseID=string&content=string
  ```
  GET puts data in the URL; POST puts it in the **body** (needs `Content-Type` + `Content-Length`).
- **Caching:** the browser sends `If-Modified-Since` / `If-None-Match` (with the `ETag`) → the server answers **304 Not Modified** → the browser uses its cached copy. `Cache-Control: no-cache` / `Pragma: no-cache` forces a fresh copy; `max-age` says how long to cache. `Connection: Keep-Alive` + `Keep-Alive: timeout=5, max=100` reuses the connection.
- **Fixing HTTP's shortcoming (statelessness):** a *browser-based* solution stores state on the client (**cookies**, **localStorage**). An *application-based* solution stores it on the server (**sessions**, a database, hidden form fields / URL parameters).

*Lecture 4 (HTML)*
- Headings `<h1>`–`<h6>`; table parts `<thead>`, `<tbody>`, **`<tfoot>`**, `<caption>`, `<colgroup>`/`<col span="2">`.
- Doctypes: HTML 4.01 **Strict** (no deprecated/presentational elements, no frames), **Transitional** (allows deprecated elements like `<font>`), **Frameset** (allows frames). XHTML 1.0 has the same three, but must be **well-formed XML**. XHTML 1.1 = Strict + modules (e.g. ruby for East-Asian languages). HTML5 = `<!DOCTYPE html>`. Browsers don't actually read the DTD.
- Older embed tags you might be asked to name: `<applet>`, `<object>`, `<frame>`, `<iframe>`.

*Lecture 5 (CSS)*
- CSS is defined in **RFC 2318** (media type `text/css`). Hex colours use 2 digits per channel, from `00` (0) to `FF` (255): `#RRGGBB`.

**JavaScript theory**
- Dynamically typed (a variable can hold any type). 8 data types. `let`/`var` can be reassigned; `const` can't.
- Naming: start with a letter, `$` or `_` (no digit); case-sensitive; no reserved words; camelCase.
- Frameworks: front-end React, Angular, Vue, Svelte…; back-end Node.js, Express, Next.js, Nuxt…
- Control structures: selection (if, if-else, switch) and iteration (for = fixed, while = pretest, do-while = posttest).

---

## 7. IF PHP COMES UP (low chance)

It needs XAMPP/WAMP running, with files in `C:\xampp\htdocs\yourfolder\`, opened at `http://localhost/yourfolder/file.php`.
```php
<?php
  $name = $_POST['name'] ?? '';        // read form data (form method="post" action="file.php")
  echo "Hello " . htmlspecialchars($name);   // . joins strings; htmlspecialchars prevents XSS
  $scores = [70, 45, 88];
  foreach ($scores as $s) { echo $s >= 50 ? "Pass<br>" : "Fail<br>"; }
?>
```

---

Good luck tomorrow. You've got this. 💪
