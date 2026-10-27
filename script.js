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
//  Display player information and filter by name.

const searchInput = document.getElementById("player-search");
const playerTable = document.getElementById("player-table");
const searchResult = document.getElementById("search-result");

function displayPlayer() {
    const searchText = searchInput.value.trim().toLowerCase();

    // Remove the previous result before displaying a new one.
    playerTable.replaceChildren();

    // Check whether the player's name matches the search.
    if (playerName.toLowerCase().includes(searchText)) {
        const row = document.createElement("tr");

        const playerDetails = [
            playerName,
            goals,
            assists,
            goalContributions
        ];

        playerDetails.forEach(function (detail) {
            const cell = document.createElement("td");
            cell.textContent = detail;
            row.appendChild(cell);
        });

        playerTable.appendChild(row);

        searchResult.textContent = "1 player found.";
        console.log("Search result: player found.");
    } else {
        searchResult.textContent = "No players found.";
        console.log("Search result: no players found.");
    }
}

// Update the table when the user types.
searchInput.addEventListener("input", displayPlayer);

// Display the player when the page first loads.
displayPlayer();