const searchInput = document.getElementById("search");
const resultsContainer = document.querySelector(".results");
const form = document.querySelector(".search-bar-container");

form.addEventListener("submit", async (e) => {
    e.preventDefault(); // stop page refresh

    const query = searchInput.value.trim();
    if (!query) return;

    const res = await fetch(`searchProfessor?query=${encodeURIComponent(query)}`);
    const data = await res.json();

    const list = data.results;

    resultsContainer.innerHTML = "";

    if (!list || list.length === 0) {
        resultsContainer.innerHTML = `<p class="placeholder">No professors found.</p>`;
        return;
    }

    list.forEach(prof => {
        const card = document.createElement("div");
        card.className = "prof-card";

        card.innerHTML = `
            <a href="professor_details.jsp?id=${prof.id}" style="font-weight:bold;">
                ${prof.name}
            </a>
            <br>
            Department: ${prof.department}
        `;

        resultsContainer.appendChild(card);
    });
});
