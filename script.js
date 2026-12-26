function updateTime() {
    var currentTime = new Date().toLocaleString();
    var timetext = document.querySelector("#time");
    timetext.innerHTML = currentTime;
}

updateTime();
setInterval(updateTime, 1000);

function dragElement(element, headerId) {
    var initialX = 0;
    var initialY = 0;
    var currentX = 0;
    var currentY = 0;

    var header = document.getElementById(headerId);
    var dragHandle = header || element;
    dragHandle.onmousedown = startDrag;

    function startDrag(e) {
        e = e || window.event;
        e.preventDefault();
        initialX = e.clientX;
        initialY = e.clientY;
        document.onmouseup = stopDrag;
        document.onmousemove = drag;
    }

    function drag(e) {
        e = e || window.event;
        e.preventDefault();
        currentX = initialX - e.clientX;
        currentY = initialY - e.clientY;
        initialX = e.clientX;
        initialY = e.clientY;
        element.style.top = (element.offsetTop - currentY) + "px";
        element.style.left = (element.offsetLeft - currentX) + "px";
    }

    function stopDrag() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

function closewindow(element) {
    element.style.display = "none";
}

function openwindow(element) {
    element.style.display = "block";
}

var container = document.getElementById("container");
var closeButton = document.getElementById("close");
var openButton = document.getElementById("name");

closeButton.addEventListener("click", function() {
    closewindow(container);
});
openButton.addEventListener("click", function() {
    openwindow(container);
});
var notesWindow = document.getElementById("noteswindow");
var notesAppButton = document.querySelector("#spider img");
var notesCloseButton = document.getElementById("notesclose");

notesAppButton.addEventListener("click", function() {
    openwindow(notesWindow);
});

notesCloseButton.addEventListener("click", function() {
    closewindow(notesWindow);
});

dragElement(container);
dragElement(notesWindow, "notesheader");
let notes = [];
let activateNote = null;
const newNoteButton = document.getElementById("newnote");
const notesList = document.getElementById("noteslist");
const noteTitle = document.getElementById("notestitle");
const noteArea = document.getElementById("notesarea");
const deleteButton = document.getElementById("deleteNote");
function createNote() {
    const note = {
        id: Date.now() + Math.random(),
        title: "untitled",
        content: ""
    };
    notes.push(note);
    activateNote = note.id;
    renderNotes();
    openNote(note.id);
}
function renderNotes() {
    notesList.innerHTML = "";
    notes.forEach(note => {
        const noteElement = document.createElement("button");
        noteElement.className = "note";
        if (note.id === activateNote) {
            noteElement.classList.add("active");
        }
        noteElement.textContent = note.title || "untitled";
        noteElement.addEventListener("click", function() {
            openNote(note.id);
        });
        notesList.appendChild(noteElement);
    });
}
function openNote(id) {
    const note = notes.find(note => note.id === id);
    if (!note) return;
    activateNote = note.id;
    noteTitle.value = note.title;
    noteArea.value = note.content;
    renderNotes();
}
noteTitle.addEventListener("input", function() {
    const note = notes.find(note => note.id === activateNote);
    if (!note) return;
    note.title = noteTitle.value;
    renderNotes();
});
noteArea.addEventListener("input", function() {
    const note = notes.find(note => note.id === activateNote);
    if (!note) return;
    note.content = noteArea.value;
});
deleteButton.addEventListener("click", function() {
    if (activateNote === null) return;
    notes = notes.filter(note => note.id !== activateNote);
    activateNote = notes.length > 0 ? notes[0].id : null;
    if (activateNote !== null) {
        openNote(activateNote);
    } else {
        noteTitle.value = "";
        noteArea.value = "";
    }
    renderNotes();
});
newNoteButton.addEventListener("click", createNote);
var terminalWindow = document.getElementById("terminalwindow");
var terminalClose = document.getElementById("terminalclose");
var terminalIcon = document.getElementById("terminal");
var terminalOutput = document.getElementById("terminalOuput");
var terminalInput = document.getElementById("terminalInput");
var awaitingRootAnswer = false;
dragElement(terminalWindow, "terminalwindowheader");
terminalIcon.addEventListener("click", function() {
    openwindow(terminalWindow);
});
terminalClose.addEventListener("click", function() {
    closewindow(terminalWindow);
});
function getResponse(command) {
    if (awaitingRootAnswer) {
        awaitingRootAnswer = false;
        if (command === "karen") {
            
            terminalOutput.classList.add("root-mode");
            return "Accees Granted Androus...."
        }
        return "ACCESS DENIED";
    } else if (command === "help") {
        return "Available commands: help, clear, status, opensipdernotes,exit, makemeroot";
    } else if (command === "makemeroot") {
        awaitingRootAnswer = true;
        
        return "ROOT ACCESS REQUIRED - Riddle: What was the name of Peter Parker's AI (made by him)?";
    } else if (command === "status") {
        return "All systems are operational";
    } else if (command === "clear") {
        terminalOutput.innerHTML = "";
        return "";
    } else if (command === "openspidernotes") {
        openwindow(notesWindow);
        return "";
    }else if(command === 'exit'){
        closewindow(terminalWindow);
        return "";
    } else {
        return "Invalid command";
    }
}
terminalInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        var command = terminalInput.value.trim().toLowerCase();
        terminalOutput.innerHTML += `<p style='margin: 4px 0;'>&gt; ${command}</p>`;
        var response = getResponse(command);
        if (response !== "") {
            terminalOutput.innerHTML += `<p style='margin: 4px 0;'>${response}</p>`;
        }
        terminalInput.value = "";
    }
});
