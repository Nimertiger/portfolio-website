// This javascript displays a list of professors on the page and filters them by name or department when the user types a query and clicks the search button.
// Add dummy values 
let professors = [
    { id: 1, name: "Dr. Mohamed Hamza Elsayed Mahmoud Ibrahim", department: "Computer Science", university: "AUS", email: "meibrahim@aus.edu" },
    { id: 2, name: "Dr. Gheith A. Abandah", department: "Computer Engineering", university: "AUS", email: "gabandah@aus.edu" },
    { id: 3, name: "Dr. Sadok Kallel", department: "Mathematics", university: "AUS", email: "skallel@aus.edu" },
    { id: 4, name: "Dr. Ziyad M. Sharawi", department: "Mathematics", university: "AUS", email: "zsharawi@aus.edu" },
    { id: 5, name: "Dr. Geoffrey B. Miller", department: "English", university: "AUS", email: "gmiller@aus.edu" }
];

const searchInput = document.getElementById('search');
const searchButton = document.querySelector('.search-bar-container button');
const resultsContainer = document.querySelector('.results');

function displayResults(list) {
  resultsContainer.innerHTML = '';
  if (list.length === 0) {
    resultsContainer.innerHTML = '<p class="placeholder">No results found.</p>';
    return;
  }

  list.forEach(prof => {
    const profCard = document.createElement('div');
    profCard.className = 'prof-card';

    // Encode name for URL safety
    const encodedName = encodeURIComponent(prof.name);

    profCard.innerHTML = `
      <a href="prof.html?name=${encodedName}" style="font-weight:bold; text-decoration:none;">
        ${prof.name}
      </a>
      <br>
      Department: ${prof.department}<br>
      University: ${prof.university}<br>
      Email: ${prof.email || 'N/A'}
    `;

    resultsContainer.appendChild(profCard);
  });
}


searchButton.addEventListener('click', () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    displayResults([]);
    return;
  }

  // Filter professors by name or department
  const filtered = professors.filter(prof =>
    prof.name.toLowerCase().includes(query) || prof.department.toLowerCase().includes(query)
  );

  displayResults(filtered);
});
