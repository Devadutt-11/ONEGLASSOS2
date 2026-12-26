# ONEGLASS-OS2

ONEGLASS-OS2 is a small browser-based desktop demo built with plain HTML, CSS, and JavaScript. It has a cyberpunk-style desktop, draggable windows, a simple notes app, and a tiny terminal with a few built-in commands.

No framework, build step, or package installation is needed.

## What you can do

- Open the welcome window from the **ONEGLASS-OS2** title in the top-left corner.
- Open **Spider Note** by clicking its icon.
- Open **Terminal** by clicking its icon.
- Drag windows by their headers.
- Close windows with the **X** button.
- Create, rename, edit, and delete notes.
- Run commands from the in-page terminal.

## Run it locally

The easiest way is to open `index.html` directly in a browser.

If you prefer to use a local web server, run this from the project folder:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

To stop the server, press `Ctrl+C` in the terminal where it is running.

> A local server is optional. It is useful if your browser has stricter rules for loading local files or if you want to test the site like a normal website.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and the desktop, notes, and terminal UI |
| `style.css` | Layout, colors, window styling, and hover effects |
| `script.js` | Clock, window controls, dragging, notes, and terminal commands |
| `download.jpg` | Desktop background image |
| `Spider-Man Web Notes Icon.png` | Spider Note app icon |
| `Neon Cyberpunk Command Prompt.png` | Terminal app icon |

## Using the desktop

### Welcome window

The welcome window appears when the page loads. It explains what ONEGLASS-OS2 is and has a **Close** button.

To reopen it, click the **ONEGLASS-OS2** label in the top-left corner.

### Spider Note

Click the Spider Note icon to open the notes window.

Inside the notes app:

1. Click **+** to create a new note.
2. Select a note from the sidebar.
3. Type a title in the title field.
4. Write the note body in the text area.
5. Click **Delete Note** to remove the selected note.

The notes are stored only in the current browser tab's memory. Refreshing or closing the page clears them.

### Terminal

Click the Terminal icon to open the terminal window. Type a command and press **Enter**.

The terminal currently supports:

| Command | What it does |
| --- | --- |
| `help` | Shows the available commands |
| `status` | Reports that all systems are operational |
| `clear` | Clears the terminal output |
| `openspidernotes` | Opens the Spider Note window |
| `makemeroot` | Starts the root-access riddle |
| `exit` | Closes the terminal window |

Commands are case-insensitive, so `HELP`, `Help`, and `help` all work.

#### Root-access riddle

Run:

```text
makemeroot
```

The terminal asks:

> What was the name of Peter Parker's AI (made by him)?

Enter the answer:

```text
karen
```

If the answer is correct, the terminal enters root mode. Any other answer returns `ACCESS DENIED`.

## Development

There is no build or test setup. Edit the three main files and refresh the browser:

```text
index.html  -> page structure
style.css   -> visual design
script.js   -> behavior and commands
```

For a quick local server, use:

```bash
python3 -m http.server 8000
```

If Python is not installed, open `index.html` directly in your browser instead.

## Notes about the current version

- The app is a frontend demo; it does not connect to a backend.
- Notes are temporary and are not saved after a refresh.
- The terminal is a simulated command interface, not a real operating-system shell.
- The welcome window can be dragged by its body; the notes and terminal windows can be dragged by their headers.
- The app is designed for desktop-sized browser windows.
