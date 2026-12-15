console.log("task 1");
let n = prompt("Enter n number:");
if (n == null || n == "") {
    n = 5
}
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
        if ((i + j) % 2 == 0) {
            row += "1 ";
        } else {
            row += "0 ";
        }
    }
    console.log(row);
}
console.log("task 2");

let a = prompt("Enter a:") * 1;
let r = prompt("Enter r:") * 1;
let k = prompt("Enter n:") * 1;

let line = "";
let sum = 0;
for (let i = 0; i < k; i++) {
    line += a + " ";
    sum += a;
    a *= r;
}
console.log("Ряд: " + line);
console.log("Сума: " + sum);
console.log("task 3");
let operation = prompt("Enter operation (+, -, *, /):");
let a1 = prompt("Enter first number:") * 1;
let b1 = prompt("Enter second number:") * 1;
switch (operation) {
    case "+":
        console.log(a1 + b1);
        break;
    case "-":
        console.log(a1 - b1);
        break;
    case "*":
        console.log(a1 * b1);
        break;
    case "/":
        if (b1 === 0) {
            console.log("Error: Division by zero");
        } else {
            console.log(a1 / b1);
        }
        break;
    default:
        console.log("Invalid operation");
}