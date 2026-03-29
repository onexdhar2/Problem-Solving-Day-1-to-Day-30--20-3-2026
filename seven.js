// 🧠 Problem: Odd Number Filter
// let maths = [11, 22, 33, 44, 55, 66];
// const oddNumber = maths.filter((num) => num % 2 !== 0);
// console.log(oddNumber);
let numbers = [1, 2, 3, 4, 5, 6];

for (const number of numbers) {
  if (number % 2 !== 0) {
    console.log(number);
  }
}
