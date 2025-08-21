const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.getAttribute("data-value");
        const action = button.getAttribute("data-action");

        if (action === "clear") {
            expression = "";
            display.value = "";
        } 
        else if (action === "delete") {
            expression = expression.slice(0, -1);
            display.value = expression;
        } 
        else if (action === "equals") {
            try {
                expression = eval(expression.replace(/÷/g, "/").replace(/×/g, "*")).toString();
                display.value = expression;
            } catch {
                display.value = "Error";
                expression = "";
            }
        } 
        else if (value) {
            expression += value;
            display.value = expression;
        }
    });
});

// Keyboard Support
document.addEventListener("keydown", (event) => {
    if (!isNaN(event.key) || "+-*/().".includes(event.key)) {
        expression += event.key;
        display.value = expression;
    } 
    else if (event.key === "Enter") {
        try {
            expression = eval(expression).toString();
            display.value = expression;
        } catch {
            display.value = "Error";
            expression = "";
        }
    } 
    else if (event.key === "Backspace") {
        expression = expression.slice(0, -1);
        display.value = expression;
    } 
    else if (event.key === "Escape") {
        expression = "";
        display.value = "";
    }
});
