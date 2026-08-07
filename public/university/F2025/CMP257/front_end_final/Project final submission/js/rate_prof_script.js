//This javascript lets users submit and display professor ratings and reviews, and allows upvoting, downvoting, and report of reviews on the page.
// This javascript lets users submit and display professor ratings and reviews
// and allows reporting reviews to the moderator dashboard
document.addEventListener('DOMContentLoaded', () => {

  // SAME PROFESSOR LIST AS FIND_PROF
  const professors = [
    { name: "Dr. Mohamed Hamza Elsayed Mahmoud Ibrahim" },
    { name: "Dr. Gheith A. Abandah" },
    { name: "Dr. Sadok Kallel" },
    { name: "Dr. Ziyad M. Sharawi" },
    { name: "Dr. Geoffrey B. Miller" }
  ];

  const searchBtn = document.getElementById('search-prof');
  const profInput = document.getElementById('professor-name');
  const form = document.getElementById('rateForm');
  const reviewsContainer = document.getElementById('reviewsContainer');

  // Hide form initially
  form.style.display = "none";

  let selectedProfessor = null;
  let reviews = [];

  // SEARCH PROFESSOR
  searchBtn.addEventListener('click', () => {
    const query = profInput.value.trim().toLowerCase();

    if (!query) {
      alert("Please enter a professor name.");
      return;
    }

    const found = professors.find(p =>
      p.name.toLowerCase() === query ||
      p.name.toLowerCase().includes(query)
    );

    if (found) {
      selectedProfessor = found.name;
      form.style.display = "block";   // show form
      alert(`Professor found: ${selectedProfessor}`);
      displayReviews();
    } else {
      selectedProfessor = null;
      form.style.display = "none";    // hide form
      reviewsContainer.innerHTML = '<p class="placeholder">No reviews yet.</p>';
      alert("Professor not found.");
    }
  });

  // DISPLAY REVIEWS
  function displayReviews() {
    reviewsContainer.innerHTML = '';

    const filtered = reviews.filter(r => r.professor === selectedProfessor);

    if (filtered.length === 0) {
      reviewsContainer.innerHTML = '<p class="placeholder">No reviews yet.</p>';
      return;
    }

    filtered.forEach((rev, index) => {
      const card = document.createElement('div');
      card.className = 'review-card';

      card.innerHTML = `
        <strong>${rev.professor}</strong><br>
        Teaching Clarity: ${rev.teaching} / 5<br>
        Course Difficulty: ${rev.difficulty} / 5<br>
        Material Helpfulness: ${rev.resources} / 5<br>
        Workload Level: ${rev.assignments} / 5<br>
        Grading: ${rev.grading} / 5<br>
        Review: "${rev.review}"<br><br>
        Upvotes: ${rev.upvotes} |
        Downvotes: ${rev.downvotes} |
        <button onclick="reportReview(${index})">Report</button>
        <hr>
      `;

      reviewsContainer.appendChild(card);
    });
  }

  // REPORT REVIEW (SEND TO MODERATOR)
  window.reportReview = (index) => {

    const review = reviews[index];

    let reportedReviews = JSON.parse(localStorage.getItem("reportedReviews")) || [];

    reportedReviews.push({
      professor: review.professor,
      text: review.review
    });

    localStorage.setItem("reportedReviews", JSON.stringify(reportedReviews));

    alert("This review was reported and sent to moderation.");
  };

  // SUBMIT REVIEW
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!selectedProfessor) {
      alert("Search and select a professor first!");
      return;
    }

    const newReview = {
      professor: selectedProfessor,
      teaching: parseInt(document.getElementById('teaching').value),
      difficulty: parseInt(document.getElementById('difficulty').value),
      resources: parseInt(document.getElementById('resources').value),
      assignments: parseInt(document.getElementById('assignments').value),
      grading: parseInt(document.getElementById('grading').value),
      review: document.getElementById('review').value.trim(),
      upvotes: 0,
      downvotes: 0
    };

    reviews.push(newReview);
    displayReviews();
    form.reset();
  });

});