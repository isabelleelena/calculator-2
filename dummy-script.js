function equalsResponse(string) {

    let values = string.split("");
    
    if (values.includes("+")) {
        let index = values.indexOf("+");
        let numOne = values.slice(0, index - 1).join("");
        let numTwo = values.slice(index + 1, values.length - 1).join("");
        let answer = operate(numOne, numTwo, "+");
        sumVisual.textContent = answer;
    }
        
    else if (values.includes("-")) {
        let index = values.indexOf("-");
        let numOne = values.slice(0, index - 1).join("");
        let numTwo = values.slice(index + 1, values.length - 1).join("");
        let answer = operate(numOne, numTwo, "-");
        sumVisual.textContent = answer;
    }
        
    else if (values.includes("x")) {
        let index = values.indexOf("x");
        let numOne = values.slice(0, index - 1).join("");
        let numTwo = values.slice(index + 1, values.length - 1).join("");
        let answer = operate(numOne, numTwo, "x");
        sumVisual.textContent = answer;
    }
        
    else if (values.includes("/")) {
        let index = values.indexOf("/");
        let numOne = values.slice(0, index - 1).join("");
        let numTwo = values.slice(index + 1, values.length - 1).join("");
        let answer = operate(numOne, numTwo, "/");
        sumVisual.textContent = answer;
    } 

}