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
