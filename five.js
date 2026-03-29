// 🧠 Problem: Palindrome Check
let word = "madam";
let reversed = "";
for (let i = word.length - 1; i >= 0; i--) {
  reversed += word[i];
}
if (word === reversed) {
  console.log("Palindrome");
} else {
  console.log("not palindrome");
}
console.log(reversed);
