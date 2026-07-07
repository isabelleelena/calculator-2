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
let plus = document.querySelector(".plus");
let minus = document.querySelector(".minus");
let multiple = document.querySelector(".multiply");
let divide = document.querySelector(".divide")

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

console.log(operate(3, 2, "x"))