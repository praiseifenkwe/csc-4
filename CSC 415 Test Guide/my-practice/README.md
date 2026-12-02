# My Practice

[← back to the main guide](../README.md)

**`practice.html`** is my own rebuild of the todo app, written from memory. It's a work in progress.

**Open bugs to fix** (from the last check):
- function names don't match: use `saveTodos` / `showTodos` everywhere (copy-paste them)
- `todo.push` → `todos.push` · `todoInput = ""` → `todoInput.value = ""`
- `innerHtml` → `innerHTML` · `appendchild` → `appendChild` · `todo.finish` → `todo.finished`
- `for (todo of todos)` → `for (let todo of todos)`
- `todo.finished != todo.finished` → `todo.finished = !todo.finished`
- move `showTodos();` OUTSIDE the function, to the very bottom
- add the `.finished` style in `<head>`

Compare with [`../1-master-template/todo-explained.html`](../1-master-template/todo-explained.html) when stuck.
