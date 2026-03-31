// Please see documentation at https://docs.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your Javascript code.

const notesContainer = document.getElementById("floating-notes");
const emojis = ["🎵", "🎶", "✨"];

function createNote() {
    const note = document.createElement("div");
    note.classList.add("floating-note");
    note.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    // Random horizontal start position
    note.style.left = Math.random() * window.innerWidth + "px";
    note.style.fontSize = (20 + Math.random() * 20) + "px";
    note.style.animationDuration = (4 + Math.random() * 3) + "s"; // 4–7 seconds

    notesContainer.appendChild(note);

    // Remove note after animation
    setTimeout(() => {
        note.remove();
    }, 7000);
}

// Create a new note every 0.5 seconds
setInterval(createNote, 500);