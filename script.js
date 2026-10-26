"use strict";

// Confirm that the JavaScript file loaded.
console.log("MLS Player Stats website loaded.");

// Store basic project information.
const websiteName = "MLS Player Stats";
const groupNumber = 7;

console.log("Website:", websiteName);
console.log("Group:", groupNumber);

// Fictional player data for practice.
const playerName = "Alex Rivera";
const goals = 14;
const assists = 8;

// Calculate total goal contributions.
const goalContributions = goals + assists;

console.log("Player:", playerName);
console.log("Goals:", goals);
console.log("Assists:", assists);
console.log("Total goal contributions:", goalContributions);

// Use a condition to check the player's performance.
if (goals >= 10) {
    console.log(playerName + " has scored at least 10 goals.");
} else {
    console.log(playerName + " has scored fewer than 10 goals.");
}