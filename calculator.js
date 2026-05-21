// =================================================================
// CI (Coding Intelligence) - Basic Display Input Engine
// =================================================================

const display = document.querySelector('.number-box');
const buttons = document.querySelectorAll('.keys button');

// Suru ma display block empty chha bhane state setup safe banaune
if (display.innerText.trim() === "") {
    display.innerText = "0";
}

// 1. Core Display Handler Function (Display ma thapne dynamic text)
function sendToDisplay(value) {
    // Dynamic Visual Animation Effect Setup
    display.style.transform = 'scale(1.1)';
    display.style.transition = 'transform 0.05s ease-in-out';
    setTimeout(() => {
        display.style.transform = 'scale(1)';
    }, 50);

    // Operational filters for numbers and symbols
    if (value === 'C') {
        display.innerText = '0'; // Clear display completely
    } else {
        if (display.innerText === '0' && value !== '.') {
            display.innerText = value; // Default '0' lai first input le replace garchha
        } else {
            display.innerText += value; // Baki bhedak values screen ma append/thapidai janchha
        }
    }
}

// 2. Mouse Clicks Layer Listeners
buttons.forEach(button => {
    button.addEventListener('click', () => {
        sendToDisplay(button.innerText.trim());
    });
});

// 3. Real Keyboard Keys Setup (Flasher & Input Sync System)
window.addEventListener('keydown', (event) => {
    let key = event.key;

    // Browser core systems shortcuts reset handler
    if (key === ' ' || key === '/') {
        event.preventDefault();
    }

    // Normalizing keyboard buttons array format
    if (key === 'Escape') key = 'C';
    if (key === 'Enter') key = '=';

    // Allow numbers and all symbol keys to pass directly to display mapping
    const validInputs = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/', '%', '=', 'C'];
    
    if (validInputs.includes(key)) {
        sendToDisplay(key);
    }

    // Physical button feedback style mechanism
    buttons.forEach(button => {
        const btnText = button.innerText.trim();
        if (
            btnText === key || 
            (key === 'C' && button.classList.contains('key2')) ||
            (key === '=' && button.classList.contains('key3'))
        ) {
            button.style.transform = 'scale(0.92)';
            button.style.opacity = '0.7';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
                button.style.opacity = '1';
            }, 80);
        }
    // (Tapai ko keydown block ko loop lines ya thakincha)
    });
});

// =================================================================
// MODULE 4: CI MATH INTELLIGENCE BRAIN (Tapping From Existing Flow)
// =================================================================

// Math calculation calculate garne safe processing module
function runMathIntelligence() {
    let currentExpression = display.innerText;

    // Boundary rules check syntax failure ko laagi
    if (!currentExpression || currentExpression === 'Error' || currentExpression === '0') return;

    try {
        // Percentage syntax handler matrix (Example: converts 50%2 to standard calculation float)
        if (currentExpression.includes('%')) {
            currentExpression = currentExpression.replace(/(\d+(\.\d+)?)\s*%\s*(\d+(\.\d+)?)/g, '($1/100)*$3');
        }

        // Processing dynamic token patterns securely using isolated context injection
        let evaluatedResult = Function(`"use strict"; return (${currentExpression})`)();

        // Edge case: Error control when dividing system by 0
        if (evaluatedResult === Infinity || evaluatedResult === -Infinity) {
            display.innerText = "Error";
        } else {
            // Decimals processing to avoid float noise errors (like 0.1 + 0.2 structural balance)
            if (Number.isInteger(evaluatedResult)) {
                display.innerText = evaluatedResult;
            } else {
                display.innerText = Math.round(evaluatedResult * 100000) / 100000;
            }
        }
    } catch (syntaxError) {
        display.innerText = "Error"; // Operator lines clash bhaye screen ma direct Error filter out dinxa
    }
}

// =================================================================
// MODULE 5: CONNECTING EQUAL TARGET TO DISPLAY CONTROLLER
// =================================================================
// We inject `=` action direct entry right over tapai ko `sendToDisplay` function rules
// Yesko laagi mathi ko 'sendToDisplay' function ko internal operational structure ma yo routing intercept logic thapincha:

const originalSendToDisplay = sendToDisplay;
sendToDisplay = function(value) {
    if (value === '=') {
        runMathIntelligence(); // Direct compute processing engine pathaune
    } else {
        originalSendToDisplay(value); // Standard dynamic numbers and operators path thapne logic
    }
};

//last code ending touchup
const use = document.querySelector("#use");

//adding event
function openPage() {
  window.location.href = "use.html";
}