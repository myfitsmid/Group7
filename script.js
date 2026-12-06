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

// Event listeners for the search box and buttons.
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

// Contact form validation.
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

const fields = [
    { input: document.getElementById("contact-name"), error: document.getElementById("name-error"), label: "Name", min: 2 },
    { input: document.getElementById("contact-email"), error: document.getElementById("email-error"), label: "Email", min: 0 },
    { input: document.getElementById("contact-message"), error: document.getElementById("message-error"), label: "Message", min: 10 }
];

// Check one field and show an error message if needed.
function validateField(field) {
    const value = field.input.value.trim();
    let message = "";

    if (value === "") {
        message = field.label + " is required.";
    } else if (value.length < field.min) {
        message = field.label + " must be at least " + field.min + " characters.";
    } else if (field.label === "Email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        message = "Enter a valid email, like name@example.com.";
    }

    field.error.textContent = message;
    field.input.classList.toggle("is-invalid", message !== "");
    console.log("validateField():", field.label, message || "OK");
    return message === "";
}

if (contactForm) {
    // Let JavaScript show the error messages instead of the browser pop-ups.
    contactForm.noValidate = true;

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        let formIsValid = true;

        for (const field of fields) {
            if (!validateField(field)) {
                formIsValid = false;
            }
        }

        if (formIsValid) {
            formStatus.textContent = "Form passed validation. (Demo only: nothing is sent.)";
            contactForm.reset();
        } else {
            formStatus.textContent = "";
        }
    });

    // Recheck a field while the user fixes it.
    for (const field of fields) {
        field.input.addEventListener("input", function () {
            formStatus.textContent = "";
            if (field.input.classList.contains("is-invalid")) {
                validateField(field);
            }
        });
    }
}

"use strict";

// Website information
const websiteName = "Soccer Stats";
const groupNumber = 7;

console.log("Soccer Stats website loaded.");
console.log("Website:", websiteName);
console.log("Group:", groupNumber);

// Barcelona player statistics
// Saved statistics from December 4, 2026.
const players = [
    { name: "Raphinha", goals: 18, assists: 3 },
    { name: "Lamine Yamal", goals: 11, assists: 11 },
    { name: "Fermín López", goals: 8, assists: 5 },
    { name: "Anthony Gordon", goals: 2, assists: 5 },
    { name: "Dani Olmo", goals: 2, assists: 3 },
    { name: "Karim Adeyemi", goals: 2, assists: 2 },
    { name: "Pedri", goals: 1, assists: 4 }
];

// Check player performance
for (const player of players) {
    if (player.goals >= 10) {
        console.log(player.name + " has scored at least 10 goals.");
    } else {
        console.log(player.name + " has scored fewer than 10 goals.");
    }
}

// Get page elements
const searchInput = document.getElementById("player-search");
const playerTable = document.getElementById("player-table");
const searchResult = document.getElementById("search-result");
const topScorersButton = document.getElementById("top-scorers-btn");
const showAllButton = document.getElementById("show-all-btn");

let topScorersOnly = false;

// Remove accents and capital letters
function normalize(text) {
    return text.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

// Display and filter players
function displayPlayers() {
    console.group("displayPlayers()");

    if (!searchInput
