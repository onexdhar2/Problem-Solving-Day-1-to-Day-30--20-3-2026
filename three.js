let numbers = [12, 45, 23, 67, 34, 89, 54];
let max = numbers[0];
for (const number of numbers) {
  if (number > 50) {
    if (number > max) {
      max = number;
    }
  }
}
console.log(max);
