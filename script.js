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

function displayArray(){
    let myArr = [50, 'Christian', 10, 15, 45, 'John'];

    myArr.forEach((element =>{
        document.writeln(element);
    }));
}

function objExample(){
    let myObj = {};
    let name = prompt ("Enter your name");
    let age = prompt ("Enter your age");
    let address = prompt ("Enter your address");
    myObj.name = name;
    myObj.age = parseInt(age);
    myObj.address = address;
    alert(myObj.name);
    alert(myObj.age); 
    alert(myObj.address);
    alert(JSON.stringify(myObj));
    let newName = prompt('Enter a new name');
    myObj.name = newName;
    alert(myObj.name);
    alert(myObj.age); 
    alert(myObj.address);
    alert(JSON.stringify(myObj));
}