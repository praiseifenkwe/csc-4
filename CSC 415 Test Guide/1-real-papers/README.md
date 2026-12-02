# 1 · The Real Papers ⭐ (read this first)

[← back to the main guide](../README.md)

These are **two real question papers** from this course's practical test (photos shared by students).
Every set has the **same shape**, only the app changes:

| Part of the question | Contact Book paper | Habit Tracker paper |
|---|---|---|
| HTML & CSS: form + display area + special background | contact form, search box, business = different colour | habit form, "Done today" button, done today = different colour |
| **JavaScript classes**: a main class, a "manager" class, a child class that **extends** + **overrides display** | `Contact`, `ContactBook`, `BusinessContact` | `Habit`, `HabitTracker`, `WeeklyHabit` |
| **Error handling**: a method **throws**, the page uses **try...catch** to show it | add(): empty name / duplicate phone | markDone(): already done today |
| **Saving**: array → `JSON.stringify` → storage → `JSON.parse` | **localStorage** | **cookie** + a `getCookie()` function |
| Q2: a small **validation form** | Nigerian phone → `+234…` | time `HH:MM` (00:00–23:59) |

👉 So your paper will most likely be **the same 4 parts with a different app** (e.g. a library, a shop, a student list).
Learn the **shape** below and you can adapt it to any app.

| # | Solution (open in Chrome) | Tested |
|---|---|---|
| 1 | [1-contact-book.html](1-contact-book.html) | ✅ |
| 2 | [2-nigerian-phone.html](2-nigerian-phone.html) | ✅ |
| 3 | [3-habit-tracker.html](3-habit-tracker.html) | ✅ (cookies: see the ⚠ note) |
| 4 | [4-time-24h.html](4-time-24h.html) | ✅ |

**Contents:** [New concepts](#-part-a-the-new-concepts) · [Contact Book](#paper-1--q1-contact-book) · [Nigerian phone](#paper-1--q2-nigerian-phone-number) · [Habit Tracker](#paper-2--q1-habit-tracker) · [24h time](#paper-2--q2-24-hour-time) · [Adapting to a new app](#-adapting-to-a-different-app)

---

## 📚 PART A: the new concepts

### 1. Classes: a blueprint for objects
```js
class Contact {
    constructor(name, phone) {   // runs when you do: new Contact(...)
        this.name = name;        // "this" = the object being made
        this.phone = phone;
    }
    display() {                  // a METHOD (a function that belongs to the class)
        return this.name + " | " + this.phone;
    }
}

const c = new Contact("Ada", "0801");   // make one
c.display();                            // "Ada | 0801"
```
- **Write `function` inside a class? No.** Methods are just `name() { ... }`.
- **Classes must be written ABOVE** the line where you use `new`.

### 2. extends + super + override
```js
class BusinessContact extends Contact {      // gets EVERYTHING Contact has
    constructor(name, phone, company) {
        super(name, phone);                  // MUST call super first: runs Contact's constructor
        this.company = company;              // then add the extra
    }
    display() {                              // OVERRIDE = same name → replaces the parent's version
        return this.name + " | " + this.phone + " | " + this.company;
    }
}
```
- `contact instanceof BusinessContact` → `true` or `false`. Use it to pick the special CSS class.

### 3. throw + try...catch
```js
// inside a method: THROW stops the method and sends the error up
if (name === "") {
    throw new Error("Name cannot be empty");
}

// on the page: TRY the risky call, CATCH the error, show its message
try {
    book.add(contact);
    errorBox.textContent = "";        // worked → clear old error
} catch (err) {
    errorBox.textContent = err.message;   // "Name cannot be empty"
}
```

### 4. ⚠ The trap: JSON loses your methods
`JSON.stringify` saves only the **data**. After `JSON.parse` you get **plain objects** with **no `display()`**.
So when loading, **rebuild** each one with `new`:
```js
const data = JSON.parse(localStorage.getItem("contacts")) || [];
this.contacts = data.map(function (c) {
    if (c.company) {                                   // how we know which class it was
        return new BusinessContact(c.name, c.phone, c.email, c.company);
    }
    return new Contact(c.name, c.phone, c.email);
});
```
If you forget this, the page crashes after a refresh with **"display is not a function"**.

### 5. Cookies (instead of localStorage)
```js
// SAVE: encodeURIComponent makes the JSON safe for a cookie. max-age is in seconds (1 year)
function setCookie(name, value) {
    document.cookie = name + "=" + encodeURIComponent(value) + "; max-age=31536000; path=/";
}

// READ: document.cookie is ONE string: "habits=...; theme=dark". Find the piece we want
function getCookie(name) {
    const pieces = document.cookie.split("; ");
    for (let piece of pieces) {
        if (piece.startsWith(name + "=")) {
            return decodeURIComponent(piece.slice(name.length + 1));
        }
    }
    return null;
}

// use it exactly like localStorage:
setCookie("habits", JSON.stringify(habits));
const text = getCookie("habits");
const data = text ? JSON.parse(text) : [];
```
> ⚠ **Chrome does NOT keep cookies for files opened by double-click (`file:///...`).**
> Run it with **Live Server** in VS Code (right-click the HTML → **Open with Live Server**).
> If Live Server isn't installed, your code is still correct. Tell the invigilator that cookies need the page to be served, not double-clicked.

### 6. Regex mini-sheet (for the validation questions)
| Symbol | Means |
|---|---|
| `^` … `$` | start … end (the **whole** text must match) |
| `\d` | one digit 0-9 |
| `{10}` | exactly 10 of the thing before it |
| `[0-5]` | one character from 0 to 5 |
| `(a\|b)` | a OR b |
| `\+` | a real `+` sign |

Use it: `/^0\d{10}$/.test(text)` → `true` / `false`.
**Can't remember regex in the test?** Each Q2 below has a **no-regex backup**.

---

## PAPER 1 · Q1: Contact Book

### ❓ The question
> Create a Contact Book application where contacts can be **added, deleted, searched by name**, and **persisted across browser sessions**.
> - **HTML & CSS:** a form for the contact (name, phone number, email, and an optional company). A display area showing all contacts. A search input that filters the list as the user types. Business contacts should be shown with a different background.
> - **JavaScript classes:** a `Contact` class & a `ContactBook` class with the necessary methods, and a `BusinessContact` class that extends `Contact` (adds the company name and overrides the display method).
> - **Error handling:** the add method should throw an error when the name is empty or the phone number already exists. Use try...catch to display the error message on the page.
> - **JSON & Local Storage:** the Contact Book should save the array of contacts in local storage with `JSON.stringify()` and load it with `JSON.parse()`.

### 💭 The thinking
1. **Classes first:** `Contact` (name, phone, email, `display()`) → `BusinessContact extends Contact` (+ company, new `display()`) → `ContactBook` (array + `add`, `delete`, `search`, `save`, `load`).
2. `add()` **throws** for an empty name or a duplicate phone (`find` the same phone).
3. Phone numbers are unique, so **delete by phone** (no id needed).
4. `search(text)` = `filter` the names that `includes` the text. Empty search = everyone.
5. Page: form **submit** → build `Contact` or `BusinessContact` (is company filled?) → `try { book.add() } catch`.
6. Search box listens to **`"input"`** → redraw. Business → `instanceof` → add the `.business` CSS class.
7. **Load:** rebuild the class objects (concept 4).

### 💻 The code
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Book</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 30px auto; padding: 0 10px; }
        form input { display: block; width: 100%; box-sizing: border-box; padding: 8px; margin: 5px 0; }
        button { padding: 6px 12px; cursor: pointer; }
        #search { width: 100%; box-sizing: border-box; padding: 8px; margin-top: 20px; }
        #error { color: red; }
        .contact {
            border: 1px solid #ccc; border-radius: 6px; padding: 10px; margin: 8px 0;
            display: flex; justify-content: space-between; align-items: center;
        }
        /* the question: business contacts get a DIFFERENT BACKGROUND */
        .business { background: lightblue; }
    </style>
</head>
<body>
    <h1>Contact Book</h1>

    <!-- the FORM: name, phone, email, optional company -->
    <form id="contactForm">
        <input type="text" id="name" placeholder="Name">
        <input type="text" id="phone" placeholder="Phone number">
        <input type="email" id="email" placeholder="Email">
        <input type="text" id="company" placeholder="Company (optional)">
        <button type="submit">Add contact</button>
    </form>

    <!-- where the try...catch error message shows -->
    <p id="error"></p>

    <!-- SEARCH box: filters the list as the user types -->
    <input type="text" id="search" placeholder="Search by name...">

    <!-- DISPLAY area: all contacts appear here -->
    <div id="contactList"></div>

    <script>
        // ================================================================
        // PART 1: THE CLASSES
        // (classes must be written BEFORE we use "new", so they come first)
        // ================================================================

        // ---- Contact: one person ----
        class Contact {
            constructor(name, phone, email) {
                this.name = name;
                this.phone = phone;
                this.email = email;
            }

            // returns the text we show on the page for this contact
            display() {
                return this.name + " | " + this.phone + " | " + this.email;
            }
        }

        // ---- BusinessContact: a Contact PLUS a company ----
        // "extends" = it gets everything Contact has (name, phone, email, display)
        class BusinessContact extends Contact {
            constructor(name, phone, email, company) {
                super(name, phone, email);   // let Contact's constructor fill name, phone, email
                this.company = company;      // the extra thing a business contact has
            }

            // OVERRIDE: same method name as in Contact, so this version replaces it
            display() {
                return this.name + " | " + this.phone + " | " + this.email + " | Company: " + this.company;
            }
        }

        // ---- ContactBook: holds the array of contacts + all the actions ----
        class ContactBook {
            constructor() {
                this.contacts = [];
                this.load();          // fill the array from localStorage at the start
            }

            add(contact) {
                // ERROR 1: empty name
                if (contact.name === "") {
                    throw new Error("Name cannot be empty");
                }
                // ERROR 2: phone number already in the book
                const alreadyThere = this.contacts.find(function (c) {
                    return c.phone === contact.phone;
                });
                if (alreadyThere) {
                    throw new Error("Phone number already exists");
                }
                // no errors: add it and save
                this.contacts.push(contact);
                this.save();
            }

            // phone numbers are unique, so we use the phone to know which one to delete
            delete(phone) {
                this.contacts = this.contacts.filter(function (c) {
                    return c.phone !== phone;      // keep everyone EXCEPT this phone
                });
                this.save();
            }

            // returns only the contacts whose name contains the search text
            search(text) {
                return this.contacts.filter(function (c) {
                    return c.name.toLowerCase().includes(text.toLowerCase());
                });
            }

            save() {
                localStorage.setItem("contacts", JSON.stringify(this.contacts));
            }

            load() {
                const data = JSON.parse(localStorage.getItem("contacts")) || [];

                // ⚠ JSON.parse gives back PLAIN objects: they have the data but NOT the
                //    display() method. So we turn each one back into a real class object.
                //    If it has a company, it was a BusinessContact.
                this.contacts = data.map(function (c) {
                    if (c.company) {
                        return new BusinessContact(c.name, c.phone, c.email, c.company);
                    }
                    return new Contact(c.name, c.phone, c.email);
                });
            }
        }

        // ================================================================
        // PART 2: THE PAGE
        // ================================================================

        const book = new ContactBook();   // creating it also loads the saved contacts

        // GRAB the elements
        const form = document.getElementById("contactForm");
        const nameBox = document.getElementById("name");
        const phoneBox = document.getElementById("phone");
        const emailBox = document.getElementById("email");
        const companyBox = document.getElementById("company");
        const errorBox = document.getElementById("error");
        const searchBox = document.getElementById("search");
        const contactList = document.getElementById("contactList");

        // ---- ADD: when the form is submitted ----
        form.addEventListener("submit", function (e) {
            e.preventDefault();                 // stop the page from reloading

            // READ the boxes
            const name = nameBox.value.trim();
            const phone = phoneBox.value.trim();
            const email = emailBox.value.trim();
            const company = companyBox.value.trim();

            // company typed → BusinessContact, otherwise a normal Contact
            let contact;
            if (company !== "") {
                contact = new BusinessContact(name, phone, email, company);
            } else {
                contact = new Contact(name, phone, email);
            }

            // TRY to add. If add() throws an error, jump to catch and show the message
            try {
                book.add(contact);
                errorBox.textContent = "";      // success: clear any old error
                form.reset();                   // empty all the boxes
                showContacts();
            } catch (err) {
                errorBox.textContent = err.message;
            }
        });

        // ---- SEARCH: redraw the list every time the user types ----
        searchBox.addEventListener("input", showContacts);

        // ---- SHOW: draw the contacts that match the search box ----
        function showContacts() {
            const matches = book.search(searchBox.value.trim());   // empty search = everyone

            contactList.innerHTML = "";         // wipe the page list (the data is untouched)

            if (matches.length === 0) {
                contactList.textContent = "No contacts found";
                return;
            }

            for (let contact of matches) {
                const div = document.createElement("div");
                div.className = "contact";

                // business contact? add the class that gives a different background
                if (contact instanceof BusinessContact) {
                    div.classList.add("business");
                }

                // the text comes from display(): the overridden one for business contacts
                const text = document.createElement("span");
                text.textContent = contact.display();

                // DELETE button
                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "Delete";
                deleteBtn.addEventListener("click", function () {
                    book.delete(contact.phone);
                    showContacts();
                });

                div.appendChild(text);
                div.appendChild(deleteBtn);
                contactList.appendChild(div);
            }
        }

        // draw the saved contacts when the page first opens
        showContacts();
    </script>
</body>
</html>
```

### ✅ What it shows
| Action | Result |
|---|---|
| Add Ada, 0801 (no company) | normal white card |
| Add Bola, 0802, company Shell | **light blue** card ending in `Company: Shell` |
| Add with an empty name | red: `Name cannot be empty` |
| Add another contact with 0801 | red: `Phone number already exists` |
| Type `bo` in search | only Bola shows |
| Refresh the page | everything is still there |

---

## PAPER 1 · Q2: Nigerian phone number

### ❓ The question
> Create a simple HTML form that validates a Nigerian phone number (it can start with **0** or **+234**) and displays it in a single format (e.g. **+2347034188591**).

### 💭 The thinking
- `0` + 10 digits (`07034188591`, 11 characters) → valid → drop the 0 and add `+234`.
- `+234` + 10 digits (`+2347034188591`) → valid, already in the right format.
- Anything else → invalid.

### 💻 The code
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nigerian Phone Validator</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 500px; margin: 30px auto; padding: 0 10px; }
        input, button { padding: 8px; }
        .valid { color: green; }
        .invalid { color: red; }
    </style>
</head>
<body>
    <h1>Nigerian Phone Number</h1>

    <form id="phoneForm">
        <label for="phone">Phone number:</label>
        <input type="text" id="phone" placeholder="07034188591 or +2347034188591">
        <button type="submit">Validate</button>
    </form>

    <p id="result"></p>

    <script>
        // Returns the number as +234XXXXXXXXXX, or null if it isn't valid.
        //   ^       = start of the text
        //   \d{10}  = exactly 10 digits
        //   \+      = a real "+" sign (a plain + means something else in regex)
        //   $       = end of the text (so nothing extra is allowed after it)
        function formatNigerianPhone(phone) {
            // starts with 0, then 10 digits: 07034188591
            if (/^0\d{10}$/.test(phone)) {
                return "+234" + phone.slice(1);      // drop the 0, put +234 in front
            }
            // starts with +234, then 10 digits: +2347034188591
            if (/^\+234\d{10}$/.test(phone)) {
                return phone;                        // already in the right format
            }
            return null;                             // anything else is invalid
        }

        // GRAB the elements
        const form = document.getElementById("phoneForm");
        const phoneBox = document.getElementById("phone");
        const result = document.getElementById("result");

        // LISTEN for submit
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const formatted = formatNigerianPhone(phoneBox.value.trim());

            if (formatted === null) {
                result.textContent = "Invalid Nigerian phone number";
                result.className = "invalid";
            } else {
                result.textContent = "Valid: " + formatted;   // the single format
                result.className = "valid";
            }
        });
    </script>
</body>
</html>
```

### 🛟 No-regex backup (same results, tested)
```js
// true if the text is only digits 0-9
function onlyDigits(text) {
    if (text === "") return false;
    for (let ch of text) {
        if (ch < "0" || ch > "9") return false;
    }
    return true;
}

function formatNigerianPhone(phone) {
    // 0 + 10 digits = 11 characters
    if (phone.startsWith("0") && phone.length === 11 && onlyDigits(phone)) {
        return "+234" + phone.slice(1);
    }
    // +234 + 10 digits = 14 characters; check digits AFTER the "+"
    if (phone.startsWith("+234") && phone.length === 14 && onlyDigits(phone.slice(1))) {
        return phone;
    }
    return null;
}
```

### ✅ What it shows
| You type | Result |
|---|---|
| `07034188591` | Valid: +2347034188591 |
| `+2347034188591` | Valid: +2347034188591 |
| `7034188591` / `0703418859` / `0703abc8591` | Invalid Nigerian phone number |

---

## PAPER 2 · Q1: Habit Tracker

### ❓ The question
> Create a Habit Tracker that tracks habits, **marks a habit as done for the day (toggle)**, and shows the **number of days each habit has been completed**.
> - **HTML & CSS:** a form to add a habit and choose its type (daily or weekly). A display area showing the habit list with a "Done today" button for each habit. A habit completed today should have a different background.
> - **JavaScript classes:** a `Habit` class & a `HabitTracker` class with the necessary methods, and a `WeeklyHabit` class that extends `Habit` (adds a target number of days per week and shows the progress, e.g. 2/3).
> - **Error handling:** the mark-done method should throw an error when the habit has already been marked done today. Use try...catch to display the error message on the page.
> - **JSON & Cookies:** the Habit Tracker should save the array of habits in a cookie as a JSON string (`JSON.stringify()`), and load it back with a `getCookie()` function and `JSON.parse()`.

### 💭 The thinking
1. Each habit keeps a **list of dates** it was done (`doneDates`). **Days completed = `doneDates.length`.**
2. Today's date as text: `new Date().toDateString()` (e.g. `"Wed Dec 02 2026"`). Done today = the list `includes` it.
3. `markDone()` **throws** if it's already done today, otherwise it `push`es today.
4. "Toggle": the question also wants the error, so **Done today** always tries `markDone` (a second click gives the error), and an **Undo** button appears to un-mark.
5. `WeeklyHabit extends Habit` + `target`. `display()` is overridden to show `doneThisWeek / target`.
6. Save with `setCookie` and load with `getCookie` (concept 5), rebuilding the class objects (concept 4). Use the saved `type` to know which class it was.

### 💻 The code
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Habit Tracker</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 30px auto; padding: 0 10px; }
        form input, form select { padding: 8px; margin: 4px 0; }
        button { padding: 6px 12px; cursor: pointer; }
        #error { color: red; }
        .habit {
            border: 1px solid #ccc; border-radius: 6px; padding: 10px; margin: 8px 0;
            display: flex; justify-content: space-between; align-items: center;
        }
        /* the question: a habit completed today gets a DIFFERENT BACKGROUND */
        .done-today { background: lightgreen; }
    </style>
</head>
<body>
    <h1>Habit Tracker</h1>

    <!-- the FORM: habit name + type (daily or weekly) -->
    <form id="habitForm">
        <input type="text" id="name" placeholder="Habit name">
        <select id="type">
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
        </select>
        <label for="target">Target days per week (weekly only):</label>
        <input type="number" id="target" min="1" max="7" value="3">
        <button type="submit">Add habit</button>
    </form>

    <!-- where the try...catch error message shows -->
    <p id="error"></p>

    <!-- DISPLAY area: the habit list -->
    <div id="habitList"></div>

    <script>
        // ================================================================
        // PART 1: HELPERS (today's date + the two cookie functions)
        // ================================================================

        // today as text, e.g. "Wed Dec 02 2026". We store these in each habit.
        function today() {
            return new Date().toDateString();
        }

        // SAVE a cookie.  encodeURIComponent makes the JSON safe to put in a cookie.
        // max-age = how many seconds the cookie lives (here: 1 year)
        function setCookie(name, value) {
            document.cookie = name + "=" + encodeURIComponent(value) + "; max-age=31536000; path=/";
        }

        // READ a cookie.  document.cookie is ONE string like "habits=...; theme=dark"
        // so we split it into pieces and find the one starting with "habits="
        function getCookie(name) {
            const pieces = document.cookie.split("; ");
            for (let piece of pieces) {
                if (piece.startsWith(name + "=")) {
                    return decodeURIComponent(piece.slice(name.length + 1));   // the part after "name="
                }
            }
            return null;   // no cookie with that name yet
        }

        // ================================================================
        // PART 2: THE CLASSES
        // ================================================================

        // ---- Habit: a daily habit ----
        class Habit {
            constructor(name, doneDates) {
                this.name = name;
                this.type = "daily";
                this.doneDates = doneDates || [];   // the days it was done, e.g. ["Wed Dec 02 2026"]
            }

            isDoneToday() {
                return this.doneDates.includes(today());
            }

            // the question: THROW an error if it's already marked done today
            markDone() {
                if (this.isDoneToday()) {
                    throw new Error('"' + this.name + '" has already been marked done today');
                }
                this.doneDates.push(today());
            }

            // the "toggle" back: remove today from the list
            unmarkDone() {
                this.doneDates = this.doneDates.filter(function (d) {
                    return d !== today();
                });
            }

            // the number of days completed = how many dates are in the list
            display() {
                return this.name + " (daily): " + this.doneDates.length + " day(s) completed";
            }
        }

        // ---- WeeklyHabit: a Habit PLUS a target number of days per week ----
        class WeeklyHabit extends Habit {
            constructor(name, target, doneDates) {
                super(name, doneDates);   // let Habit's constructor fill name + doneDates
                this.type = "weekly";
                this.target = target;
            }

            // how many of the done dates are in THIS week (Sunday to today)
            doneThisWeek() {
                const startOfWeek = new Date();
                startOfWeek.setHours(0, 0, 0, 0);                              // midnight today
                startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay()); // back to Sunday
                return this.doneDates.filter(function (d) {
                    return new Date(d) >= startOfWeek;
                }).length;
            }

            // OVERRIDE display(): show the progress, e.g. 2/3
            display() {
                return this.name + " (weekly): " + this.doneThisWeek() + "/" + this.target +
                       " this week, " + this.doneDates.length + " day(s) completed";
            }
        }

        // ---- HabitTracker: holds the array of habits + the actions ----
        class HabitTracker {
            constructor() {
                this.habits = [];
                this.load();          // fill the array from the cookie at the start
            }

            add(habit) {
                this.habits.push(habit);
                this.save();
            }

            // if habit.markDone() throws, the error goes up to the try...catch on the page
            markDone(habit) {
                habit.markDone();
                this.save();          // only reached when there was no error
            }

            unmarkDone(habit) {
                habit.unmarkDone();
                this.save();
            }

            save() {
                setCookie("habits", JSON.stringify(this.habits));
            }

            load() {
                const text = getCookie("habits");
                const data = text ? JSON.parse(text) : [];

                // ⚠ JSON.parse gives back PLAIN objects with no methods,
                //    so turn each one back into a real Habit / WeeklyHabit
                this.habits = data.map(function (h) {
                    if (h.type === "weekly") {
                        return new WeeklyHabit(h.name, h.target, h.doneDates);
                    }
                    return new Habit(h.name, h.doneDates);
                });
            }
        }

        // ================================================================
        // PART 3: THE PAGE
        // ================================================================

        const tracker = new HabitTracker();   // creating it also loads the saved habits

        // GRAB the elements
        const form = document.getElementById("habitForm");
        const nameBox = document.getElementById("name");
        const typeBox = document.getElementById("type");
        const targetBox = document.getElementById("target");
        const errorBox = document.getElementById("error");
        const habitList = document.getElementById("habitList");

        // ---- ADD: when the form is submitted ----
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = nameBox.value.trim();
            if (name === "") {
                errorBox.textContent = "Please type a habit name";
                return;
            }

            // weekly → WeeklyHabit with its target, otherwise a normal Habit
            if (typeBox.value === "weekly") {
                tracker.add(new WeeklyHabit(name, Number(targetBox.value)));
            } else {
                tracker.add(new Habit(name));
            }

            errorBox.textContent = "";
            form.reset();
            showHabits();
        });

        // ---- SHOW: draw every habit ----
        function showHabits() {
            habitList.innerHTML = "";           // wipe the page list (the data is untouched)

            for (let habit of tracker.habits) {
                const div = document.createElement("div");
                div.className = "habit";

                // done today? add the class that gives a different background
                if (habit.isDoneToday()) {
                    div.classList.add("done-today");
                }

                // the text comes from display(): the overridden one for weekly habits
                const text = document.createElement("span");
                text.textContent = habit.display();
                div.appendChild(text);

                // "Done today" button: TRY to mark it; if it throws, CATCH and show the error
                const doneBtn = document.createElement("button");
                doneBtn.textContent = "Done today";
                doneBtn.addEventListener("click", function () {
                    try {
                        tracker.markDone(habit);
                        errorBox.textContent = "";
                        showHabits();
                    } catch (err) {
                        errorBox.textContent = err.message;
                    }
                });
                div.appendChild(doneBtn);

                // the toggle back: only shown when it's done today
                if (habit.isDoneToday()) {
                    const undoBtn = document.createElement("button");
                    undoBtn.textContent = "Undo";
                    undoBtn.addEventListener("click", function () {
                        tracker.unmarkDone(habit);
                        errorBox.textContent = "";
                        showHabits();
                    });
                    div.appendChild(undoBtn);
                }

                habitList.appendChild(div);
            }
        }

        // draw the saved habits when the page first opens
        showHabits();
    </script>
</body>
</html>
```

### ✅ What it shows
| Action | Result |
|---|---|
| Add "Read" (daily), "Gym" (weekly, 3) | `Read (daily): 0 day(s) completed`, `Gym (weekly): 0/3 this week, 0 day(s) completed` |
| Click Gym's **Done today** | Gym turns **green**: `1/3 this week, 1 day(s) completed` + an Undo button |
| Click Gym's **Done today** again | red: `"Gym" has already been marked done today` |
| Click **Undo** | back to 0/3, not green |
| Refresh (with **Live Server**) | everything is still there |

---

## PAPER 2 · Q2: 24-hour time

### ❓ The question
> Create a simple HTML form that validates a time in 24-hour **HH:MM** format (00:00 to 23:59).

### 💭 The thinking
- Hours: `00`–`19` → `[01]\d`, or `20`–`23` → `2[0-3]`.
- Minutes: `00`–`59` → `[0-5]\d`.
- Pattern: `/^([01]\d|2[0-3]):[0-5]\d$/`

### 💻 The code
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>24-hour Time Validator</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 500px; margin: 30px auto; padding: 0 10px; }
        input, button { padding: 8px; }
        .valid { color: green; }
        .invalid { color: red; }
    </style>
</head>
<body>
    <h1>24-hour Time (HH:MM)</h1>

    <form id="timeForm">
        <label for="time">Time:</label>
        <input type="text" id="time" placeholder="e.g. 14:30">
        <button type="submit">Validate</button>
    </form>

    <p id="result"></p>

    <script>
        // HH:MM from 00:00 to 23:59
        //   ^ and $        = the WHOLE text must match, nothing extra
        //   [01]\d         = hours 00-19 (a 0 or 1, then any digit)
        //   2[0-3]         = hours 20-23
        //   ( ... | ... )  = either of the two
        //   :              = a real colon
        //   [0-5]\d        = minutes 00-59
        const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

        // GRAB the elements
        const form = document.getElementById("timeForm");
        const timeBox = document.getElementById("time");
        const result = document.getElementById("result");

        // LISTEN for submit
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const time = timeBox.value.trim();

            if (timePattern.test(time)) {
                result.textContent = time + " is a valid time";
                result.className = "valid";
            } else {
                result.textContent = "Invalid. Use HH:MM between 00:00 and 23:59";
                result.className = "invalid";
            }
        });
    </script>
</body>
</html>
```

### 🛟 No-regex backup (same results, tested)
```js
// uses onlyDigits() from the phone backup above
function isValidTime(time) {
    if (time.length !== 5 || time[2] !== ":") return false;   // must look like HH:MM
    const hours = time.slice(0, 2);
    const minutes = time.slice(3);
    if (!onlyDigits(hours) || !onlyDigits(minutes)) return false;
    return Number(hours) <= 23 && Number(minutes) <= 59;
}
```

### ✅ What it shows
| You type | Result |
|---|---|
| `00:00`, `14:30`, `23:59` | valid |
| `24:00`, `12:60`, `9:30` (needs `09:30`), `1230` | invalid |

---

## 🔁 Adapting to a different app
> Full version with a ✏️ template: [**2-the-pattern**](../2-the-pattern/README.md). Practise it: [**3-practice-paper**](../3-practice-paper/README.md).

Your paper will probably be the same shape with a new app. Swap the names:

| Piece | Contact Book | Habit Tracker | Your app (e.g. Library) |
|---|---|---|---|
| Item class | `Contact` | `Habit` | `Book` (title, author) |
| Child class (`extends`, overrides `display`) | `BusinessContact` (+ company) | `WeeklyHabit` (+ target) | `EBook` (+ file size) |
| Manager class (array + methods) | `ContactBook` | `HabitTracker` | `Library` |
| Method that throws | `add` | `markDone` | e.g. `add`: empty title / duplicate |
| Special background | `instanceof BusinessContact` | `isDoneToday()` | e.g. `instanceof EBook` |
| Storage | localStorage | cookie | whichever the paper says |

**Order to write it in the test:**
1. HTML form + error `<p>` + display `<div>` (+ CSS for the special class).
2. The item class → its child class → the manager class (`save` / `load` included).
3. `const book = new Manager();` + grab elements.
4. Submit handler with **try...catch**.
5. `show()` function (`createElement` → `appendChild`), then call `show()` once at the bottom.
6. Test: add, the error case, refresh.
