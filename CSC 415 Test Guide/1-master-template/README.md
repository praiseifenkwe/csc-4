# 1 · Master Template: learn this first

[← back to the main guide](../README.md)

**`todo-explained.html`** is a complete todo list app that saves with localStorage. Every past test was a variation of this, so it's the one file you most need to understand.

## How to use it
1. **Run it:** open the file in Chrome. Add todos, tick one, delete one, then press **F5**. They're still there (that's localStorage).
2. **Read it:** open it in VS Code and read top to bottom. Each part starts with the **question a developer asks** and **why** the code is there.
3. **Rebuild it:** go to [`../my-practice/`](../my-practice/) and write it yourself.

## The idea in one line
**LOAD → CHANGE → SAVE → SHOW.** Every button changes the data, then calls `saveTodos()` and `showTodos()`.

## How the file is ordered (top-down)
| Step | What | Why there |
|---|---|---|
| 1 | Load `todos` from localStorage + grab the 3 elements | everything below uses them |
| 2 | The Add button click | the main action; it needs a save tool and a show tool |
| 3 | `saveTodos()` | written because step 2 needed it |
| 4 | `showTodos()` (with Delete + checkbox inside) | written because step 2 needed it |
| 5 | `showTodos();` | "press start": draws saved todos when the page opens |
