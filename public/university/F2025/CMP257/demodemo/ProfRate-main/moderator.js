//This javascript controls how the moderator dashboard shows and deletes reviews
// Moderator dashboard JS
let reviews = [
    { id: 1, student: "Ali", professor: "Dr. Mohamed Hamza Elsayed Mahmoud Ibrahim", text: "Great professor!" },
    { id: 2, student: "Sarah", professor: "Dr. Sadok Kallel", text: "Very helpful, but exams are tough." },
    { id: 3, student: "Leila", professor: "Dr. Gheith A. Abandah", text: "One of the best professors." }
];

function loadReviews() {
    const list = document.getElementById("reviewsList");
    list.innerHTML = "";

    if (reviews.length === 0) {
        list.innerHTML = '<p class="placeholder">No reviews found.</p>';
        return;
    }

    reviews.forEach((review) => {
        const card = document.createElement("div");
        card.className = "review-card";

        const text = document.createElement("p");
        text.className = "review-text";
        text.textContent = `${review.student} reviewed ${review.professor}: ${review.text}`;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteReview(review.id);

        card.appendChild(text);
        card.appendChild(deleteBtn);
        list.appendChild(card);
    });
}

function deleteReview(id) {
    reviews = reviews.filter(r => r.id !== id);
    loadReviews();
}

document.addEventListener("DOMContentLoaded", loadReviews);
