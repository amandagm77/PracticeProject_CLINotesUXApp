![Node.js](https://img.shields.io/badge/Node.js-Runtime-green)
![JavaScript](https://img.shields.io/badge/JavaScript-Logic-yellow)
![CLI](https://img.shields.io/badge/CLI-Menu%20App-blue)
![Architecture](https://img.shields.io/badge/Architecture-Layered%20MVC-lightgrey)

# 📓 Notes CLI Journal

## 📌 Description

A command-line journal application that lets users create, view, and delete simple text notes from a menu-driven interface. Notes are persisted locally to a JSON file between sessions. Built as a practice project to apply core software architecture principles (layered architecture, Separation of Concerns, Single Responsibility Principle) alongside intentional UX design in a CLI context.

---

## 🚀 Features

* Menu-driven interface with numbered options
* Add a new note with a title and content
* View all saved notes, including their creation timestamp
* Delete a note by ID
* Consistent success (✔) and error (✖) feedback for every action
* Graceful handling of invalid input (bad menu choice, empty fields, non-existent IDs)
* Notes persist between sessions via a local JSON file

---

## 🧩 User Stories

- As a user, I want to add a note with a title and content so I can capture my thoughts.
- As a user, I want to view all my saved notes so I can revisit what I've written.
- As a user, I want to delete a note I no longer need.
- As a user, I want clear feedback when something succeeds or fails, so I always know the result of my action.
- As a user, I want the app to handle mistakes (like invalid input) without crashing.

---

## 🛠️ Technologies Used

### Runtime

* Node.js
* JavaScript (CommonJS modules)
* Built-in `readline` module (no external dependencies)

### Data Storage

* Local JSON file (`src/data/notes.json`)

---

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/amandagm77/PracticeProject_CLINotesUXApp
```

2. Navigate into the project folder:

```bash
cd notes-cli
```

3. Install dependencies (none required beyond Node.js itself, but this sets up `package.json` correctly):

```bash
npm install
```

4. Make sure you have Node.js installed (v16 or later recommended).

---

## ▶️ Usage

Run the app from the project root:

```bash
node index.js
```

You'll see a menu with four options:

```
===== Notes Journal =====
1. View all notes
2. Add a new note
3. Delete a note
4. Exit
==========================
```

1. Choose `2` to add a note — you'll be prompted for a title and content.
2. Choose `1` to view all saved notes, including their ID and timestamp.
3. Choose `3` and enter a note's ID to delete it.
4. Choose `4` to exit the app. Your notes are saved automatically after every change.

---

## 📂 Project Structure

Project structure highlighting the layered architecture used throughout:

```
notes-cli/
├── src/
│   ├── models/
│   │   └── Note.js              # Defines the shape of a Note
│   ├── services/
│   │   └── noteService.js       # Business logic: create, list, delete, persistence
│   ├── controllers/
│   │   └── noteController.js    # Coordinates between view and service
│   ├── views/
│   │   └── menuView.js          # Console UI: menus, prompts, messages
│   ├── utils/
│   │   └── errorHandler.js      # Centralized error-to-message handling
│   └── data/
│       └── notes.json           # Local JSON "database"
├── index.js                     # Entry point / main application loop
├── package.json
├── .gitignore
└── README.md
```

---

## 🧱 Architecture Overview

This project follows a layered architecture, where each folder has one clear responsibility:

| Layer | File(s) | Responsibility |
|---|---|---|
| Model | `Note.js` | Defines what a note *is* — no logic, no I/O |
| Service | `noteService.js` | Business logic, validation, and file persistence |
| Controller | `noteController.js` | Routes user input to the correct service call and result to the view |
| View | `menuView.js` | All user-facing input/output — the UX layer |
| Utils | `errorHandler.js` | Shared, reusable error-to-message translation |

Each layer only communicates with the layer directly next to it, which keeps responsibilities isolated and makes the app easier to extend or modify without breaking unrelated parts.

---

## 📈 Scalability Considerations

The app currently stores notes in a single local JSON file, loaded and saved entirely into memory on every operation. That's appropriate for a small, single-user learning project, but here's what would need to change at scale — and how the current architecture already prepares for it:

* **Storage**: A flat JSON file doesn't scale well past a few thousand notes (slow reads/writes, no safe concurrent access). Because `noteService.js` is the *only* file that touches `notes.json`, swapping it for a real database (SQLite, Postgres, MongoDB) later would mean rewriting one file — nothing in `views/` or `controllers/` would need to change.
* **Concurrency**: Right now, only one user runs this CLI at a time. Supporting multiple simultaneous users (e.g., as a web API) would require replacing file writes with a database that handles concurrent access safely.
* **Growing feature set**: Adding features like tags, search, or note editing mostly means adding new functions to `noteService.js` and `noteController.js` — not rewriting the whole app.
* **Swapping the interface**: Because `menuView.js` is the only file with `console.log`/`readline` calls, the same `models/` and `services/` core could power a web UI or REST API later with minimal changes to the underlying business logic.

---

## 🪞 Design Reflection

- **How is the application structured, and why?**
  The app uses a layered architecture: Model (`Note.js`), Service (`noteService.js`), Controller (`noteController.js`), and View (`menuView.js`). Each layer only talks to the one next to it, so changes in one (e.g., swapping JSON for a database) don't ripple through the whole app.

- **Does each part have a clear, focused responsibility?**
  Yes — the model defines data shape, the service handles business logic and persistence, the controller coordinates flow, and the view handles all user-facing input/output.

- **Could another developer understand this easily?**
  Yes — every controller function follows the same try/catch pattern, and every view function has a single clear purpose (prompt, display, or message), making the code predictable to navigate.

- **Where was duplication reduced through reuse?**
  The `ask()` helper in `menuView.js` is reused by every prompt function instead of each one wrapping `readline` separately. The try/catch + `handleError` pattern is reused across all controller functions.

- **How does the application communicate clearly with the user?**
  Every action results in a clear success (✔) or error (✖) message in plain language, and the menu is redisplayed consistently after every action.

- **What design choices improve usability or accessibility?**
  Success/error states use both a symbol and a text label, not color alone, so feedback isn't lost in terminals without color support or for colorblind users. The menu format never changes, so the interaction pattern stays predictable.

- **How would this need to change if it scaled?**
  The JSON file storage in `noteService.js` would be replaced with a real database. Because that logic is isolated to one file, this swap wouldn't require changes to the model, controller, or view layers.

- **How does the system behave when something goes wrong?**
  Services throw descriptive errors for invalid input (empty title, bad ID, file failures). Controllers catch these and pass them to the view's `showError()`, so the app never crashes on bad input — it just informs the user and re-shows the menu.

---

## 🧠 What I Learned

* How to structure a project using a layered / MVC-style architecture
* Applying Separation of Concerns and Single Responsibility Principle in practice
* Designing a consistent error handling strategy across multiple layers
* Wrapping Node's callback-based `readline` in Promises for cleaner `async/await` code
* Designing clear, accessible console UX (consistent feedback, no color-only cues)
* Thinking through scalability tradeoffs for a simple local-storage application

---

## 🔮 Future Improvements

* Add note editing (update title/content of an existing note)
* Add search/filter by keyword or date
* Add automated tests for `noteService.js`
* Replace JSON file storage with a lightweight database (e.g., SQLite)
* Add tagging/categorization for notes

---

## 👤 Author

Amanda McIntire

---

## 📄 License

This project was created as a practice exercise for learning software architecture and UX design principles, and is intended for educational and portfolio purposes.