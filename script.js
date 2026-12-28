let firstNum = null;
let selectedOp = null;

function appendNumber(number) {
    let display = document.getElementById("display");

    display.value += number;
}

function openSciCal(){
    window.location.href = "sciCal.html";
}

function openCalc(){
    window.location.href = "index.html";
}

function clearField(){
    let display = document.getElementById("display");
    display.value = "";
    
    firstNum = null;
    selectedOp = null;
}

function appendSign(operator){
    let display = document.getElementById("display");

    firstNum = Number(display.value);
    selectedOp = operator;

    display.value= "";
}

function compute(){
    let display = document.getElementById("display");

    let secondNum = Number(display.value);
    let result;

    if(selectedOp === "+"){
        result = Number(firstNum + secondNum);
    }
    else if(selectedOp === "-"){
        result = Number(firstNum - secondNum);
    }
    else if(selectedOp === "*"){
        result = Number(firstNum * secondNum);
    }
    else if(selectedOp === "/"){
        result = Number(firstNum / secondNum);
    }
    else if(selectedOp === "Math.PI"){
        result = Number(firstNum * Math.PI);
    }
    else if(selectedOp === "Math.sqrt"){
        result = Math.sqrt(firstNum);
    }
    else if(selectedOp === "**"){
        result = firstNum ** secondNum;
    }
    else if(selectedOp === "%"){
        result = firstNum % secondNum;
    }
    else if(selectedOp === "Math.factorial"){
        function factorial(n) {
            if (n === 0 || n === 1) {  
                return 1;
            } else {
                return n * factorial(n - 1);
            }
        }
        result = factorial(firstNum);
    }
    
    display.value = result;
}
