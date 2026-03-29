// let numbers = [8, 3, 12, 5, 1, 9];
// let samllest = numbers[0];
// for (const num of numbers) {
//   if (num < samllest) {
//     samllest = num;
//   }
// }
// console.log(samllest);

// let numbers = [25, 10, 5, 30, 15];

// let min = Math.min(...numbers)
// console.log(min)

let numbers = [25, 10, 5, 30, 15];
let min = numbers[0];

for (const num of numbers) {
  if (num < min) {
    min = num;
  }
}
console.log(min);
