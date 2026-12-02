# 3 · Practice Paper (same shape, new app)

[← back to the main guide](../README.md)

I wrote this paper in the **same style as the real ones**. It mixes both: **search** from paper 1, and a **toggle that throws** + **cookies** from paper 2.
**On a computer:** write it yourself in a new file using [the pattern](../2-the-pattern/README.md), then compare.
**On your phone:** read the question, think through the 6 blocks, then scroll to the solution.

## ❓ The question
> **1.** Create a **Library** application where books can be **added**, **borrowed and returned (toggle)**, and **searched by title**, and persisted across browser sessions.
> - **HTML & CSS:** a form for the book (title, author, ISBN, and an optional file size in MB for e-books). A display area showing all books with a "Borrow" button for each. A search input that filters the list as the user types. E-books should be shown with a different background, and borrowed books should also have a different background.
> - **JavaScript classes:** a `Book` class & a `Library` class with the necessary methods, and an `EBook` class that extends `Book` (adds the file size and overrides the display method).
> - **Error handling:** the add method should throw an error when the title is empty or the ISBN already exists. The borrow method should throw an error when the book is already borrowed. Use try...catch to display the error message on the page.
> - **JSON & Cookies:** the Library should save the array of books in a cookie as a JSON string (`JSON.stringify()`), and load it back with a `getCookie()` function and `JSON.parse()`.
>
> **2.** Create a simple HTML form that validates an **email address** and displays it in a single format (all **lowercase**).

## 🧩 Map it to the pattern first (do this before coding)
| Block | For this paper |
|---|---|
| Item class | `Book`: title, author, isbn, borrowed · `borrow()` **throws** if already borrowed · `giveBack()` · `display()` |
| Child class | `EBook extends Book`: + size · overrides `display()` to add "E-book, 5 MB" |
| Manager class | `Library`: books array · `add` (**throws**: empty title / same ISBN) · `borrow` · `giveBack` · `search` · `save`/`load` with **cookies** |
| Special backgrounds | `instanceof EBook` → `.ebook` · `book.borrowed` → `.borrowed` |
| try…catch | on submit (add), and on the Borrow button click |
| Rebuild on load | a saved `size` means it was an `EBook` |

---

## 💻 Solution 1: Library
Runnable: [solution-1-library.html](solution-1-library.html) (cookies: use **Live Server**). Tested: add, both add errors, e-book background, borrow → grey, borrow twice → error, return, search, reload.
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Library</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 30px auto; padding: 0 10px; }
        form input { display: block; width: 100%; box-sizing: border-box; padding: 8px; margin: 5px 0; }
        button { padding: 6px 12px; cursor: pointer; margin-left: 4px; }
        #search { width: 100%; box-sizing: border-box; padding: 8px; margin-top: 20px; }
        #error { color: red; }
        .book {
            border: 1px solid #ccc; border-radius: 6px; padding: 10px; margin: 8px 0;
            display: flex; justify-content: space-between; align-items: center;
        }
        .ebook { background: lightblue; }       /* e-books: different background */
        .borrowed { background: lightgray; }    /* borrowed books: different background */
    </style>
</head>
<body>
    <h1>Library</h1>

    <form id="bookForm">
        <input type="text" id="title" placeholder="Title">
        <input type="text" id="author" placeholder="Author">
        <input type="text" id="isbn" placeholder="ISBN">
        <input type="number" id="size" placeholder="File size in MB (e-books only)">
        <button type="submit">Add book</button>
    </form>

    <p id="error"></p>
    <input type="text" id="search" placeholder="Search by title...">
    <div id="bookList"></div>

    <script>
        // ================= COOKIE HELPERS =================
        function setCookie(name, value) {
            document.cookie = name + "=" + encodeURIComponent(value) + "; max-age=31536000; path=/";
        }

        function getCookie(name) {
            const pieces = document.cookie.split("; ");
            for (let piece of pieces) {
                if (piece.startsWith(name + "=")) {
                    return decodeURIComponent(piece.slice(name.length + 1));
                }
            }
            return null;
        }

        // ================= ITEM CLASS =================
        class Book {
            constructor(title, author, isbn, borrowed) {
                this.title = title;
                this.author = author;
                this.isbn = isbn;
                this.borrowed = borrowed || false;   // new books are not borrowed
            }

            // THROWS if it's already borrowed
            borrow() {
                if (this.borrowed) {
                    throw new Error('"' + this.title + '" is already borrowed');
                }
                this.borrowed = true;
            }

            giveBack() {
                this.borrowed = false;
            }

            display() {
                let text = this.title + " by " + this.author + " (ISBN " + this.isbn + ")";
                if (this.borrowed) {
                    text += " [BORROWED]";
                }
                return text;
            }
        }

        // ================= CHILD CLASS =================
        class EBook extends Book {
            constructor(title, author, isbn, size, borrowed) {
                super(title, author, isbn, borrowed);
                this.size = size;
            }

            // OVERRIDE: also show the file size
            display() {
                let text = this.title + " by " + this.author + " (ISBN " + this.isbn + ") | E-book, " + this.size + " MB";
                if (this.borrowed) {
                    text += " [BORROWED]";
                }
                return text;
            }
        }

        // ================= MANAGER CLASS =================
        class Library {
            constructor() {
                this.books = [];
                this.load();
            }

            add(book) {
                if (book.title === "") {
                    throw new Error("Title cannot be empty");
                }
                const exists = this.books.find(function (b) { return b.isbn === book.isbn; });
                if (exists) {
                    throw new Error("A book with that ISBN already exists");
                }
                this.books.push(book);
                this.save();
            }

            borrow(book) {
                book.borrow();        // may throw → goes up to the try...catch on the page
                this.save();
            }

            giveBack(book) {
                book.giveBack();
                this.save();
            }

            search(text) {
                return this.books.filter(function (b) {
                    return b.title.toLowerCase().includes(text.toLowerCase());
                });
            }

            save() {
                setCookie("books", JSON.stringify(this.books));
            }

            load() {
                const text = getCookie("books");
                const data = text ? JSON.parse(text) : [];
                // rebuild the class objects; a saved "size" means it was an EBook
                this.books = data.map(function (b) {
                    if (b.size) {
                        return new EBook(b.title, b.author, b.isbn, b.size, b.borrowed);
                    }
                    return new Book(b.title, b.author, b.isbn, b.borrowed);
                });
            }
        }

        // ================= THE PAGE =================
        const library = new Library();

        const form = document.getElementById("bookForm");
        const titleBox = document.getElementById("title");
        const authorBox = document.getElementById("author");
        const isbnBox = document.getElementById("isbn");
        const sizeBox = document.getElementById("size");
        const errorBox = document.getElementById("error");
        const searchBox = document.getElementById("search");
        const bookList = document.getElementById("bookList");

        form.addEventListener("submit", function (e) {
            e.preventDefault();
            const title = titleBox.value.trim();
            const author = authorBox.value.trim();
            const isbn = isbnBox.value.trim();
            const size = sizeBox.value.trim();

            let book;
            if (size !== "") {
                book = new EBook(title, author, isbn, Number(size));
            } else {
                book = new Book(title, author, isbn);
            }

            try {
                library.add(book);
                errorBox.textContent = "";
                form.reset();
                showBooks();
            } catch (err) {
                errorBox.textContent = err.message;
            }
        });

        searchBox.addEventListener("input", showBooks);

        function showBooks() {
            const matches = library.search(searchBox.value.trim());
            bookList.innerHTML = "";

            for (let book of matches) {
                const div = document.createElement("div");
                div.className = "book";
                if (book instanceof EBook) {
                    div.classList.add("ebook");
                }
                if (book.borrowed) {
                    div.classList.add("borrowed");   // added last, so grey wins over blue
                }

                const text = document.createElement("span");
                text.textContent = book.display();
                div.appendChild(text);

                // Borrow: TRY, and CATCH the "already borrowed" error
                const borrowBtn = document.createElement("button");
                borrowBtn.textContent = "Borrow";
                borrowBtn.addEventListener("click", function () {
                    try {
                        library.borrow(book);
                        errorBox.textContent = "";
                        showBooks();
                    } catch (err) {
                        errorBox.textContent = err.message;
                    }
                });
                div.appendChild(borrowBtn);

                // Return: only shown while borrowed (the toggle back)
                if (book.borrowed) {
                    const returnBtn = document.createElement("button");
                    returnBtn.textContent = "Return";
                    returnBtn.addEventListener("click", function () {
                        library.giveBack(book);
                        errorBox.textContent = "";
                        showBooks();
                    });
                    div.appendChild(returnBtn);
                }

                bookList.appendChild(div);
            }
        }

        showBooks();
    </script>
</body>
</html>
```

## 💻 Solution 2: Email
Runnable: [solution-2-email.html](solution-2-email.html). Tested.
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Validator</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 500px; margin: 30px auto; padding: 0 10px; }
        input, button { padding: 8px; }
        .valid { color: green; }
        .invalid { color: red; }
    </style>
</head>
<body>
    <h1>Email Validator</h1>

    <form id="emailForm">
        <label for="email">Email:</label>
        <input type="text" id="email" placeholder="e.g. Ada@Gmail.com">
        <button type="submit">Validate</button>
    </form>

    <p id="result"></p>

    <script>
        // something@something.something, with no spaces
        //   [^\s@]+  = one or more characters that are NOT a space and NOT an @
        //   @        = exactly one @
        //   \.       = a real dot
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const form = document.getElementById("emailForm");
        const emailBox = document.getElementById("email");
        const result = document.getElementById("result");

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const email = emailBox.value.trim();

            if (emailPattern.test(email)) {
                result.textContent = "Valid: " + email.toLowerCase();   // the single format
                result.className = "valid";
            } else {
                result.textContent = "Invalid email address";
                result.className = "invalid";
            }
        });
    </script>
</body>
</html>
```
| You type | Result |
|---|---|
| `Ada@Gmail.com` | Valid: ada@gmail.com |
| `ada.gmail.com`, `a@b`, `a b@c.com` | Invalid email address |
