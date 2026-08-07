document.addEventListener("DOMContentLoaded", async () => {
    console.log("Top professors JS loaded!");

    const container = document.getElementById("top-professors");
    console.log("Container:", container);

    try {
        const res = await fetch("topProfessors");
        console.log("Fetch response:", res);

        const data = await res.json();
        console.log("Top professor list:", data);

        const list = data.results;

        if (!list || list.length === 0) {
            container.innerHTML = "<p>No ratings yet.</p>";
            return;
        }

        container.innerHTML = ""; 

        list.forEach(p => {
            const card = document.createElement("div");
            card.className = "prof-card";
            card.innerHTML = `
                <h3>${p.name}</h3>
                <p>${p.department}</p>
                <a href="professor_details.jsp?id=${p.id}">View Profile</a>
            `;
            container.appendChild(card);
        });

    } catch (err) {
        console.error("Error loading top professors:", err);
        container.innerHTML = "<p>Error loading data.</p>";
    }
});
