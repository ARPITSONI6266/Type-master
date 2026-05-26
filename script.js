const textDisplay = document.getElementById('textDisplay');
const typingInput = document.getElementById('typingInput');
const timerElement = document.getElementById('timer');
const wpmElement = document.getElementById('wpm');
const accuracyElement = document.getElementById('accuracy');

const paragraphs = [
    "Programming is the process of creating a set of instructions that tell a computer how to perform a task. It can be done using a variety of computer languages, such as Java, Python, or JavaScript.",
    "The quick brown fox jumps over the lazy dog. This classic phrase contains every single letter in the English alphabet and is perfect for testing your typing speed mechanics.",
    "A clean code repository is highly readable and straightforward to maintain. Writing consistent software structures ensures scalability and makes team collaboration smoother over long-term project cycles."
];

let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistakes = 0;
let isTyping = false;

// Load a random paragraph and break it down into individual span elements
function loadParagraph() {
    const randomIndex = Math.floor(Math.random() * paragraphs.length);
    textDisplay.innerHTML = "";
    
    // Split text into letters and wrap each inside a <span> tag
    paragraphs[randomIndex].split("").forEach(char => {
        let span = `<span class="char">${char}</span>`;
        textDisplay.innerHTML += span;
    });
    
    textDisplay.querySelectorAll('.char')[0].classList.add('active');
    // Automatically auto-focus input when the application mounts
    document.addEventListener("click", () => typingInput.focus());
}

function focusInput() {
    typingInput.focus();
}

// Main logic engine tracking user keystrokes
function initTyping() {
    const characters = textDisplay.querySelectorAll('.char');
    let typedChar = typingInput.value.split("")[charIndex];

    // If the timer hasn't started yet, turn it on!
    if (!isTyping) {
        timer = setInterval(startTimer, 1000);
        isTyping = true;
    }

    // Handle Backspace / character deletion tracking
    if (typedChar == null) {
        if (charIndex > 0) {
            charIndex--;
            characters[charIndex].classList.remove('correct', 'incorrect');
        }
    } else {
        // Compare user input character to standard text array position
        if (characters[charIndex].innerText === typedChar) {
            characters[charIndex].classList.add('correct');
        } else {
            mistakes++;
            characters[charIndex].classList.add('incorrect');
        }
        charIndex++; // Move target pointer to next letter
    }

    // Dynamic underline cursor behavior tracking
    characters.forEach(span => span.classList.remove('active'));
    if(charIndex < characters.length) {
        characters[charIndex].classList.add('active');
    }

    // Live calculations
    let timeElapsed = maxTime - timeLeft;
    if (timeElapsed <= 0) timeElapsed = 1; // Prevent division by zero
    
    // WPM Logic: (Total Characters Typed / 5) / time elapsed in minutes
    let wpm = Math.round(((charIndex - mistakes) / 5) / (timeElapsed / 60));
    wpm = wpm < 0 || !wpm || wpm === Infinity ? 0 : wpm;
    
    let accuracy = Math.round(((charIndex - mistakes) / (charIndex || 1)) * 100);

    wpmElement.innerText = wpm;
    accuracyElement.innerText = `${accuracy}%`;
}

function startTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        timerElement.innerText = `${timeLeft}s`;
    } else {
        clearInterval(timer);
        typingInput.value = ""; // Disables further input typing when time is up
    }
}

function resetTest() {
    loadParagraph();
    typingInput.value = "";
    clearInterval(timer);
    timeLeft = maxTime;
    charIndex = 0;
    mistakes = 0;
    isTyping = false;
    timerElement.innerText = `${timeLeft}s`;
    wpmElement.innerText = 0;
    accuracyElement.innerText = "100%";
}

// Bind active interface listeners
typingInput.addEventListener("input", initTyping);
loadParagraph();