const screen = document.querySelector(".screen");//Select the screen
const numberButtons = document.querySelectorAll(".numbers button");// select all numbers
const operatorButtons = document.querySelectorAll(".operators button");// select all operators 
let firstNumber = null;// the first number saved
let operator = null;// operator
let currentInput = "";// the current running input which is string and be converted to number 
let shouldResetScreen = false; // this is a flag whcih is important to know when to clear screen or not like then typing 5 3 it will continue the current number and make it 53 hence we take it as string and when operator it stores the previes number and wipes the screen true means new number or operator and false means continue old 



function updateScreen(value) {// function to update screen
    if (typeof (value) === "number" && Number.isFinite(value)) {// rounding valid answer to 8 decimals
        screen.textContent = Math.round(value * 1e8) / 1e8;
        return;
    }
    screen.textContent = value;// if its error 
}

numberButtons.forEach((button) => {// taking the numbers as input
    button.addEventListener("click", () => {
        if (shouldResetScreen) {
            currentInput = "";
            shouldResetScreen = false
        }
        currentInput += button.textContent;
        updateScreen(currentInput)
    })
})

operatorButtons.forEach((button) => {// taking operators as input
    button.addEventListener("click", () => {
        if (button.textContent === "Clear") {// clear operators clear the screen and stat fresh
            firstNumber = null;
            operator = null;
            currentInput = "";
            shouldResetScreen = true;
            updateScreen("");
        }
        else if (button.textContent === '=') {// in = operator we perform the calculation we also check the should reset screen as if we type operator 2 times like 2++ it will consider the first number as 2 and result in 4 hecne we also added it
            if (firstNumber != null && operator != null && currentInput != "" && !shouldResetScreen) {
                const result = operate(operator, firstNumber, Number(currentInput));// cal the operate funciton
                updateScreen(result);
                firstNumber = null;
                operator = null;
                currentInput = String(result);
                if (result === "Cannot Divide By Zero") {// when divide by 0
                    currentInput = ""
                }
                shouldResetScreen = true;// saying this is the result when insert new number wipe the screen
            }
        }
        else {// this is the operator of +-*/ and we implemented them
            if (!shouldResetScreen && firstNumber != null && operator != null) {// when there is chaining
                const result = operate(operator, firstNumber, Number(currentInput));
                updateScreen(result);

                if (result === "Cannot Divide By Zero") {// if old result is the error then reset
                    firstNumber = null;
                    operator = null;
                    currentInput = "";
                    shouldResetScreen = true;
                    return;
                }

                firstNumber = result;// if its result after chainign like 2+3-4 when we put the - the result becomes the first number
                currentInput = String(result);
            } else if (currentInput != "") {
                firstNumber = Number(currentInput);// if normal and no chain happend just do normally
            }

            operator = button.textContent;// store the operator
            shouldResetScreen = true;
        }
    })
})

function operate(operator, num1, num2) {// swich case to operate wrt the operator
    switch (operator) {
        case "+":
            return add(num1, num2);
        case "-":
            return subtract(num1, num2);
        case "*":
            return multiply(num1, num2);
        case "/":
            if (num2 === 0) {
                return "Cannot Divide By Zero"
            }
            return divide(num1, num2);
    }
}

// individual functions below
function add(num1, num2) {
    return num1 + num2;
}
function subtract(num1, num2) {
    return num1 - num2;
}
function multiply(num1, num2) {
    return num1 * num2;
}
function divide(num1, num2) {
    return num1 / num2;
}