# CSC 415 / 434: Practical Test Guide

The test follows **one shape**, seen on two real papers (Contact Book and Habit Tracker):
**HTML/CSS form → JavaScript classes (with `extends`) → `throw` + `try...catch` → save with JSON (localStorage or cookie)**, plus a small **validation form**.

## 🧭 Go through it in this order
| # | Folder | What's there | Time |
|---|---|---|---|
| **1** | [**1-real-papers**](1-real-papers/README.md) | The 2 real papers: the **new concepts** (classes, extends, throw/try-catch, cookies, regex) + **all 4 answers**, question → code with comments | 45 min |
| **2** | [**2-the-pattern**](2-the-pattern/README.md) | The shape both papers share: how to decode a paper, the writing order, and a ✏️ template to change for any app | 20 min |
| **3** | [**3-practice-paper**](3-practice-paper/README.md) | A new paper in the same style (Library + email). Try it, then check the solution | 40 min |
| ✍️ | [**my-practice**](my-practice/README.md) | **Your workspace.** Write your own attempts here | — |
| — | [_extras](_extras/README.md) | ⚪ Older material (todo app, past-student apps, class demos, small tasks). **Not needed now.** | — |

## 📱 On your phone
Tap **1 → 2 → 3** above. Each page has the question, then the full commented code.

## ⚡ Test-day checklist
1. Read the paper and **fill in the pattern table** (item class / child class / manager / what throws / storage).
2. Write it in the order **CSS → HTML → Item → Child → Manager → Page**.
3. Every throw has a **try...catch** around the call, and the error shows in `<p id="error">`.
4. **`load()` rebuilds with `new`**, otherwise you get "display is not a function" after a refresh.
5. **Cookies?** Test with **Live Server** (right-click the HTML → Open with Live Server). Double-clicking the file won't keep cookies in Chrome.
6. **Test it:** add one item, trigger each error, refresh.
7. **Q2:** form + `e.preventDefault()` + `/^…$/.test(value)` + show the result.
8. Build **only what the paper asks**.
