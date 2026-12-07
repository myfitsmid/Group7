
// AI assistance: ChatGPT helped develop the search feature.

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const results = document.getElementById("results");

async function searchPlayer() {

    const name = searchInput.value.trim();

    if (name === "") {
        results.textContent = "Please enter a player name.";
        return;
    }

    results.textContent = "Loading...";
    searchBtn.disabled = true;

    try {
        const response = await fetch(
            "https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p="
            + encodeURIComponent(name)
        );

        if (!response.ok) {
            throw new Error("API request failed.");
        }

        const data = await response.json();

        results.replaceChildren();

        const players = (data.player || []).filter(player =>
            player.strSport === "Soccer" &&
            ["barcelona", "fc barcelona"].includes(
                (player.strTeam || "").toLowerCase()
            )
        );

        if (players.length === 0) {
            results.textContent = "No Barcelona players found.";
            return;
        }

        for (const player of players) {

            const card = document.createElement("div");
            card.className = "card p-3 mb-3";

            const details = [
                player.strPlayer,
                "Club: " + (player.strTeam || "Unknown"),
                "Position: " + (player.strPosition || "Unknown"),
                "Nationality: " + (player.strNationality || "Unknown")
            ];

            for (const detail of details) {
                const paragraph = document.createElement("p");
                paragraph.textContent = detail;
                card.appendChild(paragraph);
            }

            results.appendChild(card);
        }

    } catch (error) {
        results.textContent = "Unable to retrieve player information.";
        console.error(error);
    } finally {
        searchBtn.disabled = false;
    }
}

searchBtn.addEventListener("click", searchPlayer);

searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchPlayer();
    }
});
