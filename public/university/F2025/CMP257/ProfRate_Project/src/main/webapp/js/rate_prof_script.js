document.addEventListener("DOMContentLoaded", () => {

    const searchBtn = document.getElementById("search-prof");
    const input = document.getElementById("professor-name");
    const form = document.getElementById("rateForm");

    let selectedProfId = null;

    form.style.display = "none";

    searchBtn.onclick = async () => {

        const name = input.value.trim();

        if (!name) {
            alert("Enter a professor name.");
            return;
        }

        const res = await fetch(`searchProfForRating?name=${encodeURIComponent(name)}`);
        const data = await res.json();

        if (!data.found) {
            alert("Professor not found.");
            form.style.display = "none";
            selectedProfId = null;
            return;
        }

        selectedProfId = data.id;
        alert("Professor found: " + data.name);
        form.style.display = "block";
    };

    form.onsubmit = () => {
        if (!selectedProfId) {
            alert("Search for a professor first.");
            return false;
        }

		form.action = "add-review";

        
        // build hidden input
        let hidden = document.createElement("input");
        hidden.type = "hidden";
        hidden.name = "professor_id";
        hidden.value = selectedProfId;

        form.appendChild(hidden);

        return true;
    };
});
