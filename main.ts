/**
 * @author Brayden Thistle
 * @version 1.0.0
 * @date 2026-01-03
 * @fileoverview this program prompts the user for 10 random numbers and then the program finds the largest value insdie it and displays it along with the list of numbers.
 */

const NumberAmount = 10;
const Numbers: number[] = new Array(NumberAmount);

console.log("You will be entering 10 random numbers.");

for (let count = 0; count < NumberAmount; count++) {
  const userinput = prompt("Enter a Number:");
  Numbers[count] = Number(userinput);
}

let LargestNumber = Numbers[0];

for (let LargeNumber = 1; LargeNumber < NumberAmount; LargeNumber++) {
  if (Numbers[LargeNumber] > LargestNumber) {
    LargestNumber = Numbers[LargeNumber];
  }
} 

console.log(`The largest value in your list is: ${LargestNumber}`);

console.log(`Here is the list of numbers: ${Numbers}`);

console.log("\nDone.")