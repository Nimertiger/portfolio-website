document.addEventListener('DOMContentLoaded', () => {

  // Load user from storage
  let user = JSON.parse(localStorage.getItem("user"));

  // If not logged in → redirect
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  // Display user info
  document.getElementById("username").textContent = user.username;
  document.getElementById("email").textContent = user.email;
  document.getElementById("major").textContent = user.major || "Not set";
  document.getElementById("year").textContent = user.year || "Not set";

  // Prefill edit form
  document.getElementById("editUsername").value = user.username;
  document.getElementById("editEmail").value = user.email;
  document.getElementById("editMajor").value = user.major || "";
  document.getElementById("editYear").value = user.year || "";

  // Save profile changes
  document.getElementById("editForm").addEventListener('submit', e => {
    e.preventDefault();

    user.username = document.getElementById("editUsername").value;
    user.email = document.getElementById("editEmail").value;
    user.major = document.getElementById("editMajor").value;
    user.year = document.getElementById("editYear").value;

    localStorage.setItem("user", JSON.stringify(user));
    alert("Profile updated!");

    location.reload();
  });

  // Logout
  document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.href = "index.html";
  });

  // Load user reviews (dummy for now)
  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  const container = document.getElementById("userReviews");

  const myReviews = reviews.filter(r => r.userEmail === user.email);

  if (myReviews.length === 0) return;

  container.innerHTML = "";
  myReviews.forEach(r => {
    const div = document.createElement("div");
    div.className = "review-card";
    div.innerHTML = `
      <strong>${r.professor}</strong><br>
      Teaching: ${r.teaching}/5 |
      Difficulty: ${r.difficulty}/5 <br>
      "${r.review}"
    `;
    container.appendChild(div);
  });

});
