function displayName (){
    let name = prompt('Enter your name');
    console.log(name);
    alert(name);
}

function inputNumbers (){
    let num1 = prompt('Enter the first number');
    let num2 = prompt('Enter the second number');
    let result = addTwoNumbers(num1, num2);
    document.writeln(result);
}

function addTwoNumbers(firstNumber, secondNumber){
    return parseInt(firstNumber) + parseInt(secondNumber);
}