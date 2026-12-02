# 2 · Past Test Apps

[← back to the main guide](../README.md)

These are the **actual tasks past students got** in this test, each built, tested, and commented.
Every list app here uses the same pattern as the master template: **LOAD → CHANGE → SAVE → SHOW**.

| File | Past test task | Look for |
|---|---|---|
| [1-todo-list.html](1-todo-list.html) | Todo list with localStorage | add, tick, edit, delete, filter |
| [2-url-path-and-query.html](2-url-path-and-query.html) | Form that extracts the **path and query parameters** from a URL | `new URL(text)` → `.pathname`, `.searchParams` |
| [3-notepad.html](3-notepad.html) | Notepad (localStorage) | each note = `{ title, body, date }`, edit + search |
| [4-flashcards.html](4-flashcards.html) | Notepad with **flash cards** | ONE card at a time (`current` index), flip, next/prev |
| [5-warehouse-inventory.html](5-warehouse-inventory.html) | Warehouse inventory app | table rows, + / − quantity, total value, low stock |
| [6-logger-and-file-extension.html](6-logger-and-file-extension.html) | Logger (localStorage) **+ file extension** from a filename | `logs.unshift(...)`, `lastIndexOf(".")` + `slice` |
| [7-form-validator.html](7-form-validator.html) | Form with validation | `e.preventDefault()`, regex `.test()`, error messages |

## How to use them
1. Open each in **Chrome** and use it. Refresh to see the data stay.
2. Open in **VS Code** and find the 4 parts: where it **loads**, what **changes** the data, where it **saves**, where it **shows**.
3. Notice what's different from the todo app: usually just the **object shape** and **what gets displayed**.
