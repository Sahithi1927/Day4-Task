let choice = Number(prompt(
`Choose a Task

1. Employee Management System
2. Student Result Portal
3. E-Commerce Cart
4. Login Authentication
5. Traffic Signal System
6. ATM Withdrawal System
7. Online Food Order
8. Cashback Generator
9. Hospital Patient Check
10. Mini Employee Portal

Enter your choice (1-10):`
));

if (choice === 1) {
//Task 1: Employee Management System
let employees = [
    {
        name: "Sahithi",
        id: 101,
        salary: 30000
    },
    {
        name: "vyshu",
        id: 102,
        salary: 60000
    }
];

console.log("Employee Details");

for(let emp of employees){
    console.log("Name :", emp.name);
    console.log("ID :", emp.id);
    console.log("Salary :", emp.salary);

    if(emp.salary > 30000){
        console.log("Employee Eligible For Bonus");
    }
    else{
        console.log("Employee Not Eligible For Bonus");
    }

    console.log("-----------------------");
}
}


if (choice === 2) {
//Task 2: Student Result Portal
let m1 = Number(prompt("Enter Subject 1 Marks"));
let m2 = Number(prompt("Enter Subject 2 Marks"));
let m3 = Number(prompt("Enter Subject 3 Marks"));
let total = m1 + m2 + m3;
let percentage = total / 3;

console.log("Total Marks =", total);
console.log("Percentage =", percentage);
if(percentage >= 90){
    console.log("Grade : A+");
}
else if(percentage >= 80){
    console.log("Grade : A");
}
else if(percentage >= 70){
    console.log("Grade : B");
}
else if(percentage >= 60){
    console.log("Grade : C");
}
else{
    console.log("Fail");
}
}


if (choice === 3) {
//Task 3: E-Commerce Cart
let products = [
    {name:"Laptop", price:50000},
    {name:"Mouse", price:1000},
    {name:"Keyboard", price:2000}
];
function calculateBill(items){

    let total = 0;

    for(let item of items){
        total += item.price;
    }

    console.log("Total Bill =", total);

    if(total > 5000){

        let discount = total * 0.10;
        let finalBill = total - discount;

        console.log("Discount =", discount);
        console.log("Final Bill =", finalBill);

    }
    else{
        console.log("No Discount");
    }

}

calculateBill(products);
}


if (choice === 4) {
//Task 4: Login Authentication
let username = "admin";
let password = "12345";

let user = prompt("Enter Username");
let pass = prompt("Enter Password");

(user === username && pass === password)
?
console.log("Login Success")
:
console.log("Invalid Credentials");
}

if (choice === 5) {
//Task 5: Traffic Signal System
let signal = prompt("Enter Signal Color");

switch(signal){

    case "Red":
    case "red":
        console.log("Stop");
        break;

    case "Yellow":
    case "yellow":
        console.log("Ready");
        break;

    case "Green":
    case "green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");

}
}

if (choice === 6) {
//Task 6: ATM Withdrawal System
let balance = Number(prompt("Enter Balance"));

let withdraw = Number(prompt("Enter Withdrawal Amount"));

if(withdraw <= balance){

    balance = balance - withdraw;

    console.log("Withdrawal Successful");

    console.log("Remaining Balance =", balance);

}
else{

    console.log("Insufficient Balance");

}
}

if (choice === 7) {
//Task 7: Online Food Order
function orderPlaced(callback){

    console.log("Order Received");

    callback();

}

function foodPreparing(callback){

    console.log("Food Preparing");

    callback();

}

function foodDelivered(){

    console.log("Food Delivered");

}

orderPlaced(function(){

    foodPreparing(function(){

        foodDelivered();

    });

});
}

if (choice === 8) {
//Task 8: Cashback Generator
function* cashback(){

    yield "10% Cashback";

    yield "20% Cashback";

    yield "50% Cashback";

    yield "Better Luck Next Time";

}

let offer = cashback();

console.log(offer.next().value);

console.log(offer.next().value);

console.log(offer.next().value);

console.log(offer.next().value);
}

if (choice === 9) {
//Task 9: Hospital Patient Check
let age = Number(prompt("Enter Age"));

let weight = Number(prompt("Enter Weight"));

if(age > 18){

    if(weight > 50){

        console.log("Eligible For Treatment");

    }
    else{

        console.log("Not Eligible");

    }

}
else{

    console.log("Not Eligible");

}
}

if (choice === 10) {
//Task 10: Mini Employee Portal
let employeesList = [];
function addEmployee(id, name, salary){

    employeesList.push({

        id:id,

        name:name,

        salary:salary

    });

}
function viewEmployees(){

    console.log("Employee List");

    for(let emp of employeesList){

        console.log(emp);

    }

}
function calculateBonus(){

    for(let emp of employeesList){

        if(emp.salary > 30000){

            console.log(emp.name + " Eligible For Bonus");

        }
        else{

            console.log(emp.name + " Not Eligible");

        }

    }

}
function searchEmployee(id){

    for(let emp of employeesList){

        if(emp.id === id){

            console.log("Employee Found");

            console.log(emp);

            return;

        }

    }

    console.log("Employee Not Found");

}
function deleteEmployee(id){

    for(let i=0;i<employeesList.length;i++){

        if(employeesList[i].id === id){

            employeesList.splice(i,1);

            console.log("Employee Deleted");

            return;

        }

    }

    console.log("Employee Not Found");

}
function totalEmployees(){

    console.log("Total Employees =", employeesList.length);

}
addEmployee(101,"Sahithi",30000);

addEmployee(102,"Vyshu",60000);

addEmployee(103,"Vinnu",45000);

viewEmployees();

calculateBonus();

searchEmployee(102);

deleteEmployee(101);

viewEmployees();

totalEmployees();
}