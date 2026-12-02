# 2 · Past Test Apps

[← back to the main guide](../README.md)

> ⚠ **Important:** we don't have the real test questions, only what past students wrote in the group chat (quoted below).
> Each app here is a **built-out interpretation**. In the test, **build only what HIS question asks for.**
> Start with the **minimum**, get it working, and add extras only if the question mentions them and you have time.

**What past students said (exact words from the chat):**
> - "Ours was a **to-do list using LocalStorage**, and a **form to extract path and query parameters from a URL** entered by the user"
> - "I believe mine was to create **a form, local storage, a todo list, or a note pad with flash cards**. 2 of these I believe"
> - "Ours was to do a **warehouse inventory app** or whatever that was"
> - "Ours was a **logger using local storage** and to **return file extension given a file name**"
> - "Just know how to use **store, save and retrieve** in JavaScript"

Every list app uses the same pattern as the master template: **LOAD → CHANGE → SAVE → SHOW**.

---

### 1. Todo list with localStorage → [1-todo-list.html](1-todo-list.html)
- **Minimum:** add a todo, show the list, delete, **survives refresh (localStorage)**.
- **Common extra:** tick as done.
- **Extras in my version (optional):** edit, filter (all / active / done), "clear completed", duplicate check.
- 💡 The simpler version, [`../1-master-template/todo-explained.html`](../1-master-template/todo-explained.html), is closer to the minimum.

### 2. URL → path + query parameters → [2-url-path-and-query.html](2-url-path-and-query.html)
- **Minimum:** a form; on submit, show the **path** and each **query parameter**.
- **Extras in my version (optional):** protocol, host, port, fragment, example buttons, a "by hand" method.
- 💡 The minimum version with commented code is in [`../4-small-tasks/`](../4-small-tasks/README.md).

### 3. Notepad → [3-notepad.html](3-notepad.html)
- **Minimum:** title + text, add, show, delete, **localStorage**.
- **Extras in my version (optional):** edit, search, date stamp.

### 4. Flash cards → [4-flashcards.html](4-flashcards.html)
- **Minimum:** add a card (question + answer), show **one card at a time**, flip to see the answer, next card, **localStorage**.
- **Extras in my version (optional):** previous, shuffle, delete, keyboard shortcuts, starter cards.

### 5. Warehouse inventory → [5-warehouse-inventory.html](5-warehouse-inventory.html)
- **Minimum:** add an item (name, quantity, price), show the items, delete, **localStorage**.
- **Likely extras:** change quantity (+ / −), total stock value.
- **Extras in my version (optional):** category, edit, search, low-stock warning, merging items with the same name.

### 6. Logger + file extension → [6-logger-and-file-extension.html](6-logger-and-file-extension.html)
- **Minimum (logger):** type a message → add it with the **time** → show the list → **localStorage**.
- **Minimum (extension):** a function that returns the extension of a file name.
- **Extras in my version (optional):** log levels (INFO / WARNING / ERROR), filter by level, clear logs, auto "page opened" log.
- 💡 The minimum file-extension version is in [`../4-small-tasks/`](../4-small-tasks/README.md).

### 7. Form → [7-form-validator.html](7-form-validator.html)
- **Minimum:** a form; on submit, check fields aren't empty and show an error or success message (`e.preventDefault()`).
- **Extras in my version (optional):** regex checks (letters-only name, email format, exactly 10-character password), red/green borders.

---

## How to use them
1. Read the **minimum** for each one above. That's what to aim for in the test.
2. On a computer: open the app in Chrome, use it, and refresh to see the data stay.
3. Read the code and find the 4 parts: **load**, **change**, **save**, **show**. Skip the extras.
