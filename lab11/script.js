function findMax(a, b) {
    return a > b ? a : b;
}
console.log(findMax(10, 20));

function subtract(a, b) {
    return b - a;
}
console.log(subtract(10, 20));
const sqrt = (n) => Math.sqrt(n);
console.log(sqrt(25));
function geometricProgression(a, r, n) {
    return a * Math.pow(r, n - 1);
}
console.log(geometricProgression(2, 3, 4));
function createDivider(divisor){
    return function(number){
        return number / divisor;
    }
}
const dilenyana2 = createDivider(2);
console.log(dilenyana2(10));

const numberSet = new Set([1, 2, 3, 4, 5]);
function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}
processSet(numberSet, (element) => {
    console.log(element * 2);
});
