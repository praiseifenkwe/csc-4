# 2 · The Pattern (the shape of every paper)

[← back to the main guide](../README.md)

Both real papers are the **same question with different names**. Learn this shape once and you can write any version.

## 🧩 The paper, decoded
| The paper says… | You write… | Contact Book | Habit Tracker |
|---|---|---|---|
| "Create a form… display area…" | **HTML**: form + `<p id="error">` + `<div>` list | name, phone, email, company | name, type, target |
| "…should have a different background" | **CSS** class + `classList.add()` | `.business` | `.done-today` |
| "X class" | **Item class**: fields + `display()` | `Contact` | `Habit` |
| "Y class that extends X (adds…, overrides display)" | **Child class**: `extends`, `super()`, extra field, new `display()` | `BusinessContact` (+company) | `WeeklyHabit` (+target) |
| "Z class with the necessary methods" | **Manager class**: array + `add`, `delete`/`search`/…, `save`, `load` | `ContactBook` | `HabitTracker` |
| "…method should throw an error when…" | `throw new Error("…")` inside that method | `add`: empty name / duplicate phone | `markDone`: already done today |
| "Use try…catch to display the error" | `try { manager.method() } catch (err) { errorBox.textContent = err.message }` | on submit | on "Done today" click |
| "save… with JSON.stringify… load with JSON.parse" | `save()` + `load()` (**rebuild with `new`**) | localStorage | cookie + `getCookie()` |
| Q2 "validate… and display in one format" | form + regex `.test()` + show the result | Nigerian phone | 24h time |

## ✍️ The order to write it (in the test)
| Block | What | Time |
|---|---|---|
| 1 | **CSS**: the card style + the special background class | 2 min |
| 2 | **HTML**: form inputs, `<p id="error">`, search box (if asked), list `<div>` | 5 min |
| 3 | **Item class**: `constructor` + `display()` (+ any method that throws) | 5 min |
| 4 | **Child class**: `extends` + `super(...)` + extra field + override `display()` | 3 min |
| 5 | **Manager class**: array, `add` (with the `throw` rules), the other methods, `save`, `load` | 10 min |
| 6 | **Page**: `new Manager()`, grab elements, submit with **try…catch**, `show()`, call `show()` | 10 min |
| ✔ | **Test**: add one, trigger each error, refresh | 5 min |
| Q2 | the validation form | 10 min |

## 💻 The template (every ✏️ is a spot you change)
Runnable copy: [pattern-template.html](pattern-template.html). Tested: add, both errors, special background, search, delete, reload.
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PATTERN TEMPLATE</title>
    <!-- ================= BLOCK 1: CSS ================= -->
    <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 30px auto; padding: 0 10px; }
        form input { display: block; width: 100%; box-sizing: border-box; padding: 8px; margin: 5px 0; }
        button { padding: 6px 12px; cursor: pointer; }
        #error { color: red; }
        .item {
            border: 1px solid #ccc; border-radius: 6px; padding: 10px; margin: 8px 0;
            display: flex; justify-content: space-between; align-items: center;
        }
        .special { background: lightblue; }   /* ✏️ the "different background" from the question */
    </style>
</head>
<body>
    <!-- ================= BLOCK 2: HTML ================= -->
    <h1>My App</h1>                                                   <!-- ✏️ app name -->

    <form id="itemForm">
        <input type="text" id="name" placeholder="Name">               <!-- ✏️ one input per field -->
        <input type="text" id="code" placeholder="Unique code">
        <input type="text" id="extra" placeholder="Extra (optional)">  <!-- ✏️ the child class's extra field -->
        <button type="submit">Add</button>
    </form>

    <p id="error"></p>                                                 <!-- error from try...catch shows here -->
    <input type="text" id="search" placeholder="Search by name...">   <!-- only if the question asks for search -->
    <div id="itemList"></div>                                          <!-- the display area -->

    <script>
        // ================= BLOCK 3: THE ITEM CLASS =================
        class Item {                                          // ✏️ Contact / Habit / Book ...
            constructor(name, code) {                         // ✏️ its fields
                this.name = name;
                this.code = code;
            }
            display() {                                       // the text shown on the page
                return this.name + " | " + this.code;
            }
        }

        // ================= BLOCK 4: THE CHILD CLASS =================
        class SpecialItem extends Item {                      // ✏️ BusinessContact / WeeklyHabit ...
            constructor(name, code, extra) {
                super(name, code);                            // parent fills its own fields FIRST
                this.extra = extra;                           // ✏️ the extra field
            }
            display() {                                       // OVERRIDE: same name, new version
                return this.name + " | " + this.code + " | " + this.extra;
            }
        }

        // ================= BLOCK 5: THE MANAGER CLASS =================
        class Manager {                                       // ✏️ ContactBook / HabitTracker ...
            constructor() {
                this.items = [];
                this.load();
            }

            add(item) {
                if (item.name === "") {                       // ✏️ the error rules from the question
                    throw new Error("Name cannot be empty");
                }
                const exists = this.items.find(function (i) { return i.code === item.code; });
                if (exists) {
                    throw new Error("That code already exists");
                }
                this.items.push(item);
                this.save();
            }

            delete(code) {
                this.items = this.items.filter(function (i) { return i.code !== code; });
                this.save();
            }

            search(text) {
                return this.items.filter(function (i) {
                    return i.name.toLowerCase().includes(text.toLowerCase());
                });
            }

            save() {
                localStorage.setItem("items", JSON.stringify(this.items));
                // COOKIE version: setCookie("items", JSON.stringify(this.items));
            }

            load() {
                const data = JSON.parse(localStorage.getItem("items")) || [];
                // COOKIE version: const text = getCookie("items"); const data = text ? JSON.parse(text) : [];

                // REBUILD the class objects (JSON.parse loses the methods)
                this.items = data.map(function (i) {
                    if (i.extra) {                            // ✏️ how to tell it was the child class
                        return new SpecialItem(i.name, i.code, i.extra);
                    }
                    return new Item(i.name, i.code);
                });
            }
        }

        // ================= BLOCK 6: THE PAGE =================
        const manager = new Manager();

        const form = document.getElementById("itemForm");
        const nameBox = document.getElementById("name");
        const codeBox = document.getElementById("code");
        const extraBox = document.getElementById("extra");
        const errorBox = document.getElementById("error");
        const searchBox = document.getElementById("search");
        const itemList = document.getElementById("itemList");

        // ADD: submit → build the right class → TRY add → CATCH shows the error
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = nameBox.value.trim();
            const code = codeBox.value.trim();
            const extra = extraBox.value.trim();

            let item;
            if (extra !== "") {
                item = new SpecialItem(name, code, extra);
            } else {
                item = new Item(name, code);
            }

            try {
                manager.add(item);
                errorBox.textContent = "";
                form.reset();
                showItems();
            } catch (err) {
                errorBox.textContent = err.message;
            }
        });

        searchBox.addEventListener("input", showItems);

        // SHOW: wipe → loop → createElement → fill → appendChild
        function showItems() {
            const matches = manager.search(searchBox.value.trim());
            itemList.innerHTML = "";

            for (let item of matches) {
                const div = document.createElement("div");
                div.className = "item";
                if (item instanceof SpecialItem) {            // ✏️ the special-background rule
                    div.classList.add("special");
                }

                const text = document.createElement("span");
                text.textContent = item.display();

                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "Delete";
                deleteBtn.addEventListener("click", function () {
                    manager.delete(item.code);
                    showItems();
                });

                div.appendChild(text);
                div.appendChild(deleteBtn);
                itemList.appendChild(div);
            }
        }

        showItems();
    </script>
</body>
</html>
```

## 🔀 The two kinds of "throw" method
**Kind A: checks before adding** (Contact Book). It lives in the **manager**:
```js
add(item) {
    if (item.name === "") throw new Error("Name cannot be empty");
    if (this.items.find(function (i) { return i.code === item.code; })) throw new Error("Already exists");
    this.items.push(item);
    this.save();
}
```
**Kind B: a toggle that can't happen twice** (Habit Tracker). It lives in the **item**, and the manager calls it and then saves:
```js
// in the Item class
markDone() {
    if (this.isDoneToday()) throw new Error("Already marked done today");
    this.doneDates.push(today());
}
// in the Manager class
markDone(item) {
    item.markDone();   // if this throws, save() is skipped and the error goes to the page's catch
    this.save();
}
// on the page: a button per item
doneBtn.addEventListener("click", function () {
    try { manager.markDone(item); errorBox.textContent = ""; show(); }
    catch (err) { errorBox.textContent = err.message; }
});
```

## 🍪 localStorage ↔ cookie: the only lines that change
| | localStorage | cookie |
|---|---|---|
| save | `localStorage.setItem("items", JSON.stringify(this.items));` | `setCookie("items", JSON.stringify(this.items));` |
| load | `const data = JSON.parse(localStorage.getItem("items")) \|\| [];` | `const text = getCookie("items");`<br>`const data = text ? JSON.parse(text) : [];` |
| extra | nothing | write `setCookie()` + `getCookie()` at the top (see [the habit tracker](../1-real-papers/3-habit-tracker.html)), and run it with **Live Server** |

## ✅ Q2 pattern (any "validate X and display it in one format")
```js
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const value = box.value.trim();
    if (/^PATTERN$/.test(value)) {             // ✏️ the regex for this question
        result.textContent = "Valid: " + value;  // ✏️ convert to the single format if asked
        result.className = "valid";
    } else {
        result.textContent = "Invalid";
        result.className = "invalid";
    }
});
```
| Asked to validate | Regex |
|---|---|
| Nigerian phone (0 or +234) | `/^0\d{10}$/` or `/^\+234\d{10}$/` |
| 24h time HH:MM | `/^([01]\d\|2[0-3]):[0-5]\d$/` |
| Email | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |
| Only letters (a name) | `/^[A-Za-z ]+$/` |
| Exactly N digits (e.g. 9) | `/^\d{9}$/` |
| Date DD/MM/YYYY (simple) | `/^(0[1-9]\|[12]\d\|3[01])\/(0[1-9]\|1[0-2])\/\d{4}$/` |

**Next:** try the [practice paper](../3-practice-paper/README.md) using this template.
