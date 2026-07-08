// Capturing all of the buttons

let sumVisual = document.querySelector(".sum-content");
let seven = document.querySelector(".seven");
let eight = document.querySelector(".eight");
let nine = document.querySelector(".nine");
let four = document.querySelector(".four");
let five = document.querySelector(".five");
let six = document.querySelector(".six");
let one = document.querySelector(".one");
let two = document.querySelector(".two");
let three = document.querySelector(".three");
let zero = document.querySelector(".zero");
let plus = document.querySelector(".plus");
let minus = document.querySelector(".minus");
let multiple = document.querySelector(".multiply");
let divide = document.querySelector(".divide")
let equals = document.querySelector(".equals");
let allClear = document.querySelector(".all-clear");

// functions for operations

function addFunction(num1, num2) {

    let sum = num1 + num2;
    return sum

}

function subtractFunction(num1, num2) {
    
    let sum = num1 - num2;
    return sum

}

function multiplyFunction(num1, num2) {

    let sum = num1 * num2;
    return sum

}

function divideFunction(num1, num2) {

    let sum = num1 / num2;
    return sum

}

// Function that checks what operation needs to happen

function operate(num1, num2, operator) {

    let val1 = Number(num1);
    let val2 = Number(num2);

    if (operator === "+") {
        let answer = addFunction(val1, val2);
        return answer
    }

    else if (operator === "-") {
        let answer = subtractFunction(val1, val2);
        return answer
    }

    else if (operator === "/") {

        if (val2 === 0) {
            sumVisual.textContent = "";
            sumVisual.textContent = "You can't divide by zero you silly billy!";
            sumVisual.style.fontSize = "30px";
            sumVisual.style.textAlign = "right";
        }

        else {
            let answer = divideFunction(val1, val2);
            return answer
        }
    }

    else if (operator === "x") {
        let answer = multiplyFunction(val1, val2);
        return answer
    }

}

// Function used to make sure sum only ever has two numbers involved

function checkSum(operator) {

    let values = (sumVisual.textContent).split("");

        if (values.includes("+") || values.includes("-") || values.includes("x") || values.includes("/")) {
            let newNum = equalsResponse(sumVisual.textContent);
            sumVisual.textContent = "";
            sumVisual.textContent = `${newNum}${operator}`;
        }
        else {
            sumVisual.textContent += `${operator}`
        }

}

// Function that adds the sum 

function equalsResponse(string) {

    let values = string.split("");

    if (!values.includes("+") && !values.includes("-") && !values.includes("x") && !values.includes("/")) {
        let answer = string.join("")
    }

    else {

        if (values.includes("+")) {
            let index = values.indexOf("+");
            let numOne = values.slice(0, index).join("");
            let numTwo = values.slice(index + 1, values.length).join("");
            let answer = operate(numOne, numTwo, "+");

            if (!Number.isInteger(answer)) {
                return answer.toFixed(1);
            }

            else {
                return answer;
            }
        }

        else if (values.includes("-")) {
            let index = values.indexOf("-");
            let numOne = values.slice(0, index).join("");
            let numTwo = values.slice(index + 1, values.length).join("");
            let answer = operate(numOne, numTwo, "-");

            if (!Number.isInteger(answer)) {
                return answer.toFixed(1);
            }

            else {
                return answer;
            }
        }
            
        else if (values.includes("x")) {
            let index = values.indexOf("x");
            let numOne = values.slice(0, index).join("");
            let numTwo = values.slice(index + 1, values.length).join("");
            let answer = operate(numOne, numTwo, "x");
            
            if (!Number.isInteger(answer)) {
                return answer.toFixed(1);
            }

            else {
                return answer;
            }
        }
            
        else if (values.includes("/")) {
            let index = values.indexOf("/");
            let numOne = values.slice(0, index).join("");
            let numTwo = values.slice(index + 1, values.length).join("");

                let answer = operate(numOne, numTwo, "/");
                
            if (!Number.isInteger(answer)) {
                return answer.toFixed(1);
            }

            else {
                return answer;
            }

        } 

    }

}

// Function that takes in all the input from the buttons and does stuff with it

function captureNumbers() {

    let result = false;

    seven.addEventListener('click', () => {
        
            if (result === false) {
                sumVisual.textContent += "7"
            }
            
            else {
                result = false;
                sumVisual.textContent = "";
                sumVisual.textContent = "7";
            }
        });

    eight.addEventListener('click', () =>  {
        
            if (result === false) {
                sumVisual.textContent += "8"
            }
            
            else {
                result = false;
                sumVisual.textContent = "";
                sumVisual.textContent = "8";
            }
        });
    nine.addEventListener('click', () => {
        
            if (result === false) {
                sumVisual.textContent += "9"
            }
            
            else {
                result = false;
                sumVisual.textContent = "";
                sumVisual.textContent = "9";
            }
        });
    four.addEventListener('click', () => {
        
            if (result === false) {
                sumVisual.textContent += "4"
            }
            
            else {
                result = false;
                sumVisual.textContent = "";
                sumVisual.textContent = "4";
            }
        });
    five.addEventListener('click', () => {
        
            if (result === false) {
                sumVisual.textContent += "5"
            }
            
            else {
                result = false;
                sumVisual.textContent = "";
                sumVisual.textContent = "5";
            }
        });
    six.addEventListener('click', () => {
        
            if (result === false) {
                sumVisual.textContent += "6"
            }
            
            else {
                result = false;
                sumVisual.textContent = "";
                sumVisual.textContent = "6";
            }
        });
    one.addEventListener('click', () => {
        
            if (result === false) {
                sumVisual.textContent += "1"
            }
            
            else {
                result = false;
                sumVisual.textContent = "";
                sumVisual.textContent = "1";
            }
        });
    two.addEventListener('click', () => {
        
            if (result === false) {
                sumVisual.textContent += "2"
            }
            
            else {
                result = false;
                sumVisual.textContent = "";
                sumVisual.textContent = "2";
            }
        });
    three.addEventListener('click', () => {
        
            if (result === false) {
                sumVisual.textContent += "3"
            }
            
            else {
                result = false;
                sumVisual.textContent = "";
                sumVisual.textContent = "3";
            }
        });
    zero.addEventListener('click', () => {
        
            if (result === false) {
                sumVisual.textContent += "0"
            }
            
            else {
                result = false;
                sumVisual.textContent = "";
                sumVisual.textContent = "0";
            }
        });

    plus.addEventListener('click', () => {
        checkSum("+")
    });
    minus.addEventListener('click', () => {
        checkSum("-")
    });
    multiple.addEventListener('click', () => {
        checkSum("x")
    });
    divide.addEventListener('click', () => {
        checkSum("/")
    });

    allClear.addEventListener('click', () => sumVisual.textContent = "");

    equals.addEventListener('click', () => {
        let calculation = equalsResponse(sumVisual.textContent);
        sumVisual.textContent = "";
        sumVisual.textContent = calculation;
        result = true;
        return result
    });

}

captureNumbers()