/**
 * Solution to day 2 (part 1) of AoC 2026.
 * 
 * @author Dan McCarthy
 */

import fs from "node:fs"

const order = {
    "r": "o",
    "o": "y",
    "y": "g",
    "g": "b",
    "b": "v",
    "v": "r"
}

const input = fs.readFileSync("input.txt", "utf8").split("")
let curr = "r";
let totalDistance = 0;

for (let next of input) {
    if (curr == next) {
        totalDistance +=  6;
        continue;
    }

    while (curr != next) {
        totalDistance++;
        curr = order[curr]
    }
}

console.log(`Total Distance Traveled: ${totalDistance}`);