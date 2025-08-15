function addTwoNumbers(a, b) {
    return a + b;
}
// console.log(addTwoNumbers(5, 7));

function addAllNumbers(...numbers) {
    let total = 0;
    for (let number of numbers) {
        total += number;
    }
    return total;
}

console.log(addAllNumbers(5, 7, 4545, 5, 41, 4, 15, 15));