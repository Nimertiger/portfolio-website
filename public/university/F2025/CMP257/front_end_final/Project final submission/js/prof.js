document.addEventListener('DOMContentLoaded', () => {

  // Get professor name from URL
  const params = new URLSearchParams(window.location.search);
  const profName = params.get('name') || "Professor Name";
  document.getElementById('profName').textContent = decodeURIComponent(profName);

  const reviewsContainer = document.getElementById('reviewsContainer');
  const form = document.getElementById('submitReviewForm');

  const reviewerInput = document.getElementById('username');
  const reviewInput = document.getElementById('reviewText');
  const ratingTeaching = document.getElementById('ratingTeaching');
  const ratingDifficulty = document.getElementById('ratingDifficulty');
  const ratingResources = document.getElementById('ratingResources');
  const ratingAssignments = document.getElementById('ratingAssignments');
  const ratingGrading = document.getElementById('ratingGrading');

  // Dummy reviews
  let reviews = [
    { reviewer: "Ali", teaching: 4, difficulty: 3, resources: 5, assignments: 4, grading: 5, review: "Explains concepts clearly.", upvotes: 2, downvotes: 0 },
    { reviewer: "Sarah", teaching: 3, difficulty: 4, resources: 4, assignments: 3, grading: 4, review: "Helpful, but exams are tough.", upvotes: 1, downvotes: 1 }
  ];

  function displayReviews() {
    reviewsContainer.innerHTML = '';

    if (reviews.length === 0) {
      reviewsContainer.innerHTML = '<p class="placeholder">No reviews yet.</p>';
      return;
    }

    reviews.forEach((rev, index) => {
      const card = document.createElement('div');
      card.className = 'review-card';

      card.innerHTML = `
        <strong>${rev.reviewer}</strong> wrote:
        <div>Teaching Clarity: ${rev.teaching}/5</div>
        <div>Course Difficulty: ${rev.difficulty}/5</div>
        <div>Material Helpfulness: ${rev.resources}/5</div>
        <div>Work Overload: ${rev.assignments}/5</div>
        <div>Grading: ${rev.grading}/5</div>
        <p>"${rev.review}"</p>
        <button onclick="upvote(${index})">Upvote (${rev.upvotes})</button>
        <button onclick="downvote(${index})">Downvote (${rev.downvotes})</button>
        <button onclick="reportReview(${index})">Report</button>
        <hr>
      `;

      reviewsContainer.appendChild(card);
    });
  }

  // REPORT REVIEW
  window.reportReview = (index) => {

    const review = reviews[index];

    let reportedReviews = JSON.parse(localStorage.getItem("reportedReviews")) || [];

    reportedReviews.push({
      professor: profName,
      reviewer: review.reviewer,
      review: review.review,
      teaching: review.teaching,
      difficulty: review.difficulty,
      resources: review.resources,
      assignments: review.assignments,
      grading: review.grading,
      upvotes: review.upvotes,
      downvotes: review.downvotes
    });

    localStorage.setItem("reportedReviews", JSON.stringify(reportedReviews));

    alert("Review reported successfully. A moderator will review it.");
  };

  // Voting
  window.upvote = (index) => {
    reviews[index].upvotes++;
    displayReviews();
  };

  window.downvote = (index) => {
    reviews[index].downvotes++;
    displayReviews();
  };

  // Submit Review
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const newReview = {
      reviewer: reviewerInput.value.trim() || "Anonymous",
      teaching: parseInt(ratingTeaching.value),
      difficulty: parseInt(ratingDifficulty.value),
      resources: parseInt(ratingResources.value),
      assignments: parseInt(ratingAssignments.value),
      grading: parseInt(ratingGrading.value),
      review: reviewInput.value.trim(),
      upvotes: 0,
      downvotes: 0
    };

    reviews.push(newReview);
    displayReviews();
    form.reset();
  });

  // Initial display
  displayReviews();
});