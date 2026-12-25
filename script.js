let firstNum = null;
let selectedOp = null;

function appendNumber(number) {
    let display = document.getElementById("display");

    display.value += number;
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
    
    display.value = result;
}
