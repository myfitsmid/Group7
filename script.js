"use strict";

// Confirm that the JavaScript file loaded.
console.log("Soccer Stats website loaded.");

// Store basic project information.
const websiteName = "Soccer Stats";
const groupNumber = 7;

console.log("Website:", websiteName);
console.log("Group:", groupNumber);

// Barcelona player data (snapshot from ESPN, checked Dec 4, 2026).
const players = [
    { name: "Raphinha", goals: 18, assists: 3 },
    { name: "Lamine Yamal", goals: 11, assists: 11 },
    { name: "Fermín López", goals: 8, assists: 5 },
    { name: "Anthony Gordon", goals: 2, assists: 5 },
    { name: "Dani Olmo", goals: 2, assists: 3 },
    { name: "Karim Adeyemi", goals: 2, assists: 2 },
    { name: "Pedri", goals: 1, assists: 4 }
];

// Loop through the players and use a condition to check performance.
for (const player of players) {
    if (player.goals >= 10) {
        console.log(player.name + " has scored at least 10 goals.");
    } else {
        console.log(player.name + " has scored fewer than 10 goals.");
    }
}

// Get the page elements.
const searchInput = document.getElementById("player-search");
const playerTable = document.getElementById("player-table");
const searchResult = document.getElementById("search-result");
const topScorersButton = document.getElementById("top-scorers-btn");
const showAllButton = document.getElementById("show-all-btn");

// Tracks whether only top scorers should be shown.
let topScorersOnly = false;

// Remove accents and capital letters so "fermin" matches "Fermín".
function normalize(text) {
    const result = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    console.debug("normalize():", text, "->", result);
    return result;
}

// Display player information using the search and button filter.
function displayPlayers() {
    console.group("displayPlayers()");

    // Check that the page elements exist.
    if (!searchInput || !playerTable || !searchResult) {
        console.error("Missing page element. Check the IDs in code.html.");
        console.groupEnd();
        return;
    }

    const searchText = normalize(searchInput.value.trim());
    console.log("Search text:", searchText || "(empty)");
    console.log("Top scorers only:", topScorersOnly);

    let matches = 0;
    playerTable.replaceChildren();

    for (const player of players) {
        const nameMatches = normalize(player.name).includes(searchText);
        const scorerMatches = !topScorersOnly || player.goals >= 10;

        if (nameMatches && scorerMatches) {
            const row = document.createElement("tr");
            const details = [
                player.name,
                player.goals,
                player.assists,
                player.goals + player.assists
            ];

            for (const detail of details) {
                const cell = document.createElement("td");
                cell.textContent = detail;
                row.appendChild(cell);
            }

            playerTable.appendChild(row);
            matches++;
            console.log("Match found:", player.name);
        }
    }

    if (matches === 0) {
        searchResult.textContent = "No players found.";
        console.warn("No players matched the search.");
    } else if (matches === 1) {
        searchResult.textContent = "1 player found.";
    } else {
        searchResult.textContent = matches + " players found.";
    }

    console.log("Total matches:", matches);
    console.groupEnd();
}

// Show only players with 10 or more goals.
function showTopScorers() {
    console.log("Top Scorers button clicked.");
    topScorersOnly = true;
    displayPlayers();
}

// Clear the search and show every player.
function showAllPlayers() {
    console.log("Show All button clicked.");
    topScorersOnly = false;
    if (searchInput) {
        searchInput.value = "";
    }
    displayPlayers();
}

// Event listeners.
if (searchInput) {
    searchInput.addEventListener("input", displayPlayers);
}

if (topScorersButton) {
    topScorersButton.addEventListener("click", showTopScorers);
}

if (showAllButton) {
    showAllButton.addEventListener("click", showAllPlayers);
}

// Display all players when the page first loads.
console.table(players);
displayPlayers();
