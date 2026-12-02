// === ЗАВДАННЯ 1 ===
console.log(a); // undefined (var піднімається наверх, але значення ще немає)
var a = 10;

// console.log(b); // Помилка: не можна звертатися до let до оголошення
let b = 20;

// console.log(c); // Помилка: не можна звертатися до const до оголошення
const c = 30;


// === ЗАВДАННЯ 2 ===
function testScope() {
    if (true) {
        var x = 5;    // видно у всій функції
        let y = 10;   // видно тільки всередині if
        const z = 15; // видно тільки всередині if
    }
    console.log(x); // 5
    // console.log(y); // Помилка: y не існує за межами if
    // console.log(z); // Помилка: z не існує за межами if
}
testScope();


// === ЗАВДАННЯ 3 ===
console.log(5 + "5");       // "55" (склеїло як текст)
console.log("5" - 2);       // 3 (відняло як числа)
console.log(true + false);  // 1 (1 + 0 = 1)
console.log(null + 1);      // 1 (0 + 1 = 1)
console.log(undefined + 1); // NaN (не число)
console.log(0 == false);    // true (значення однакові)
console.log(0 === false);   // false (різні типи даних: число і булеве)


// === ЗАВДАННЯ 4 ===
const person = {
    name: "John",
    age: 30
};

person.age = 31; // змінилось (властивості об'єкта міняти можна)
person.city = "New York"; // додалось нове поле
console.log(person); // { name: "John", age: 31, city: "New York" }

// person = { name: "tea", age: 25 }; // Помилка: перезаписати const не можна

// Робимо об'єкт повністю незмінним
Object.freeze(person);
person.age = 40; // не спрацює, об'єкт заморожений
console.log(person); // { name: "John", age: 31, city: "New York" }


// === ЗАВДАННЯ 5 ===
function checkType(value) {
    return typeof value; // повертає тип змінної
}

console.log(checkType(10));      // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null));    // "object"