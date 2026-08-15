const herName = "Esther";

console.log(herName.toLowerCase());
console.log(herName.toUpperCase());

//exampple

function lowerMe(value) {
  return value.toLowerCase();
}
console.log(lowerMe(herName));

// trim(),
const trimExample = "   Hello, World!   ";
console.log(trimExample);
console.log(trimExample.trim());
console.log(trimExample.trimStart());
console.log(trimExample.trimEnd());

//indexOf(), AND includes()

//startsWith() AND endsWith()
let filename = "report_final_2024.pdf";
console.log(filename.startsWith("report")); // true
console.log(filename.startsWith("draft")); // false
console.log(filename.endsWith(".pdf")); // true
console.log(filename.endsWith(".docx")); // false

// slice() AND substring()
let myString = "Esther";
console.log(myString.slice(0, 3));
console.log(myString.slice(3));
console.log(myString.slice(-3));
console.log(myString.substring(0, 3));
console.log(myString.substring(3));
console.log(myString.substring(-3));
