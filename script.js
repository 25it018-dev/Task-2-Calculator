const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

// Button click handling
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (button.classList.contains("number") || button.classList.contains("operator")) {
            currentInput += value;
            display.value = currentInput;
        }

        // Clear screen
        if (button.classList.contains("clear")) {
            currentInput = "";
            display.value = "";
        }

        // Delete last character
        if (button.classList.contains("delete")) {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
        }

        // Evaluate on "=" press
        if (button.classList.contains("equals")) {
            try {
                currentInput = eval(currentInput);
                display.value = currentInput;
            } catch {
                display.value = "Error";
                currentInput = "";
            }
        }
    });
});

// BONUS: Keyboard Support
document.addEventListener("keydown", (e) => {
    if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
        currentInput += e.key;
        display.value = currentInput;
    }

    if (e.key === "Enter") {
        try {
            currentInput = eval(currentInput);
            display.value = currentInput;
        } catch {
            display.value = "Error";
            currentInput = "";
        }
    }

    if (e.key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    }

    if (e.key === "Escape") {
        currentInput = "";
        display.value = "";
    }
});
