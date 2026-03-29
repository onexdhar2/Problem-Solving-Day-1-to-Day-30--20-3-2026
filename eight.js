let str = "javascript";
let vowel = "a,e,i,o,u";
let count = 0;

for (const char of str) {
  if (vowel.includes(char)) {
    count++;
  }
}
console.log(count);
