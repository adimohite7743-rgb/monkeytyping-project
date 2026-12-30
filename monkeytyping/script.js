
const textDisplay = document.getElementById("textDisplay");
const input = document.getElementById("input");

const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const timerDisplay = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

const words = [
    "these", "state", "where", "school", "show",
    "of", "eye", "even", "house", "the",
    "be", "form", "out", "think", "word",
    "many", "late", "in", "into", "no",
    "like", "problem", "group", "change", "too",
    "even", "way", "well", "new", "most",
    "by", "know", "without", "between", "she",
    "right", "world", "work", "people", "great",
    "small", "place", "water", "number", "study"
];

let paragraph = "";
let timeLeft = 30;
let timer;
let started = false;
let startTime;

// Generate random words
function generateText() {

    paragraph = "";

    for (let i = 0; i < 50; i++) {

        let random = Math.floor(Math.random() * words.length);

        paragraph += words[random] + " ";

    }

    displayText();
}

// Display characters
function displayText() {

    textDisplay.innerHTML = "";

    for (let i = 0; i < paragraph.length; i++) {

        let span = document.createElement("span");

        span.textContent = paragraph[i];

        span.id = "char" + i;

        textDisplay.appendChild(span);

    }

    updateCursor();
}

// Update yellow cursor
function updateCursor() {

    document.querySelectorAll(".current").forEach(char => {
        char.classList.remove("current");
    });

    let position = input.value.length;

    let currentChar = document.getElementById("char" + position);

    if (currentChar) {
        currentChar.classList.add("current");
    }

}

// Start test
startBtn.addEventListener("click", function () {

    if (started) return;

    generateText();

    input.value = "";
    input.disabled = false;
    input.focus();

    timeLeft = 30;
    started = true;

    startTime = Date.now();

    timerDisplay.textContent = timeLeft;

    timer = setInterval(function () {

        timeLeft--;

        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            input.disabled = true;
            started = false;

        }

    }, 1000);

});

// Typing functionality
input.addEventListener("input", function () {

    let typedText = input.value;

    let correct = 0;

    for (let i = 0; i < paragraph.length; i++) {

        let char = document.getElementById("char" + i);

        char.classList.remove("correct", "wrong");

        if (i < typedText.length) {

            if (typedText[i] === paragraph[i]) {

                char.classList.add("correct");
                correct++;

            } else {

                char.classList.add("wrong");

            }

        }

    }

    // Accuracy
    let accuracy = 100;

    if (typedText.length > 0) {
        accuracy = (correct / typedText.length) * 100;
    }

    accuracyDisplay.textContent = Math.round(accuracy) + "%";

    // WPM
    let timePassed = (Date.now() - startTime) / 1000;

    let wpm = 0;

    if (timePassed > 0) {
        wpm = (correct / 5) / (timePassed / 60);
    }

    wpmDisplay.textContent = Math.round(wpm);

    updateCursor();

});

// Reset functionality
resetBtn.addEventListener("click", function () {

    clearInterval(timer);

    started = false;

    input.value = "";
    input.disabled = true;

    timeLeft = 30;

    timerDisplay.textContent = "30";
    wpmDisplay.textContent = "0";
    accuracyDisplay.textContent = "100%";

    generateText();

});

// Initial display
generateText();

