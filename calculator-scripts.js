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

function operate(num1, num2, operator) {

    let val1 = num1;
    let val2 = num2;

    if (operator === "+") {
        let answer = addFunction(val1, val2);
        return answer
    }

    else if (operator === "-") {
        let answer = subtractFunction(val1, val2);
        return answer
    }

    else if (operator === "/") {
        let answer = divideFunction(val1, val2);
        return answer
    }

    else if (operator === "x") {
        let answer = multiplyFunction(val1, val2);
        return answer
    }

}

// what I'm doing here is trying to capture the button clicks and add to the display
// we need an if else statement for each number and operator
// and if equals is clicked we calculate the sum
// and if all clear is clicked we clear the sum

function checkSum(string) {

    let values = string.split("");

    for (i = 0; i < values.length; i++)
        if (values[i] === "+" || values[i] === "-" || values[i] === "x" || values[i] === "/") {
            sumVisual.textContent += ""
            }
        else {
            continue
        }
}

function captureNumbers() {

    seven.addEventListener('click', () => sumVisual.textContent += "7");
    eight.addEventListener('click', () => sumVisual.textContent += "8");
    nine.addEventListener('click', () => sumVisual.textContent += "9");
    four.addEventListener('click', () => sumVisual.textContent += "4");
    five.addEventListener('click', () => sumVisual.textContent += "5");
    six.addEventListener('click', () => sumVisual.textContent += "6");
    one.addEventListener('click', () => sumVisual.textContent += "1");
    two.addEventListener('click', () => sumVisual.textContent += "2");
    three.addEventListener('click', () => sumVisual.textContent += "3");
    zero.addEventListener('click', () => sumVisual.textContent += "0");
    plus.addEventListener('click', () => sumVisual.textContent += "+");
    minus.addEventListener('click', () => {
        
        sumVisual.textContent += "-"
    });
    multiple.addEventListener('click', () => sumVisual.textContent += "x");
    divide.addEventListener('click', () => sumVisual.textContent += "/");
    allClear.addEventListener('click', () => sumVisual.textContent = "");

}

captureNumbers()