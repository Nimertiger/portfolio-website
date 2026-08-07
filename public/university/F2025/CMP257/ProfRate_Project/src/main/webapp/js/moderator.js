//This javascript controls how the moderator dashboard shows and deletes reviews
// MODERATOR DASHBOARD SCRIPT

document.addEventListener("DOMContentLoaded", () => {
  loadAllReviews();
  loadReportedReviews();
});

// Load ALL reviews
function loadAllReviews() {
  const list = document.getElementById("allReviewsList");
  list.innerHTML = "";

  let allReviews = JSON.parse(localStorage.getItem("allReviews")) || [];

  if (allReviews.length === 0) {
    list.innerHTML = "<p class='placeholder'>No reviews yet.</p>";
    return;
  }

  allReviews.forEach((review, index) => {
    const card = document.createElement("div");
    card.className = "review-card";

    card.innerHTML = `
      <div class="review-text">
        <strong>${review.reviewer}</strong> on <em>${review.professor}</em><br>
        "${review.review}"
      </div>
      <button class="delete-btn" onclick="deleteAllReview(${index})">Delete</button>
    `;

    list.appendChild(card);
  });
}

// Load REPORTED reviews
function loadReportedReviews() {
  const list = document.getElementById("reportedReviewsList");
  list.innerHTML = "";

  let reports = JSON.parse(localStorage.getItem("reportedReviews")) || [];

  if (reports.length === 0) {
    list.innerHTML = "<p class='placeholder'>No reports</p>";
    return;
  }

  reports.forEach((review, index) => {
    const card = document.createElement("div");
    card.className = "review-card reported";

    card.innerHTML = `
      <div class="review-text">
        <strong>${review.reviewer}</strong> on <em>${review.professor}</em><br>
        "${review.review}"
      </div>
      <button class="delete-btn" onclick="deleteReportedReview(${index})">Remove</button>
    `;

    list.appendChild(card);
  });
}

// Delete from ALL reviews
function deleteAllReview(index) {
  let all = JSON.parse(localStorage.getItem("allReviews")) || [];

  if (confirm("Delete this review permanently?")) {
    all.splice(index, 1);
    localStorage.setItem("allReviews", JSON.stringify(all));
    loadAllReviews();
  }
}

// Delete ONLY reported review
function deleteReportedReview(index) {
  let reported = JSON.parse(localStorage.getItem("reportedReviews")) || [];

  if (confirm("Remove this report (but keep review)?")) {
    reported.splice(index, 1);
    localStorage.setItem("reportedReviews", JSON.stringify(reported));
    loadReportedReviews();
  }
}