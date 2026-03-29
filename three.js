// Array এর মধ্যে সবচেয়ে বড় number বের করা
// let numbers = [12, 45, 23, 67, 34, 89, 54];
// let max = numbers[0];
// for (const number of numbers) {
//   if (number > 50) {
//     if (number > max) {
//       max = number;
//     }
//   }
// }
// console.log(max);

let numbers = [15, 42, 7, 89, 34, 22];
let max = Math.max(...numbers);
console.log(max);
