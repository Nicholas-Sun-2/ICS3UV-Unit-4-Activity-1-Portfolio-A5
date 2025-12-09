/**
 * @author Nicholas Sun
 * @version 1.0.0
 * @date 2025-12-08
 * @fileoverview Prints all numbers converted to ASCII characters between the start and the end.
 */

const start: number = parseInt(
  prompt("Choose a starting value between 32 and 126.") || "0",
);
const end: number = parseInt(
  prompt(`Choose an ending value between ${start} and 126.`) || "0",
);

for (
  // Initialize the counter.
  let counter: number = start;
  // Check if the counter is less than or equal to the ending value.
  counter <= end;
  // Increase the counter.
  counter += 1
) {
  // Print the corresponding ASCII character.
  console.log(`${counter} = ${String.fromCharCode(counter)}`);
}
