/**
 * Solution to day 2 (part 2) of AoC 2026.
 *
 * Mostly the same just rearranging the input before counting.
 *
 * @author Dan McCarthy
 */

import fs from "node:fs";

const order = {
  r: "o",
  o: "y",
  y: "g",
  g: "b",
  b: "v",
  v: "r",
};

const input = fs.readFileSync("input.txt", "utf8").split("");
let totals = { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 };

for (let char of input) {
  totals[char]++;
}
console.log(`Totals for each input: ${Object.entries(totals).join(" ")}`);

const new_input =
  "r".repeat(totals.r) +
  "v".repeat(totals.v) +
  "b".repeat(totals.b) +
  "g".repeat(totals.g) +
  "y".repeat(totals.y) +
  "o".repeat(totals.o);
console.log(`Longest possible input: ${new_input}`);

let curr = "r";
let totalDistance = 0;

for (let next of new_input) {
  if (curr == next) {
    totalDistance += 6;
    continue;
  }

  while (curr != next) {
    totalDistance++;
    curr = order[curr];
  }
}

console.log(`Total Distance Traveled: ${totalDistance}`);
