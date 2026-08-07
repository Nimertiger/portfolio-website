const form = document.querySelector(".add-prof-form");

form.addEventListener("submit", function (e) {
  const profName = document.getElementById("profName").value.trim();
  const department = document.getElementById("department").value.trim();
  const university = document.getElementById("university").value.trim();

  if (!profName || !department || !university) {
    e.preventDefault(); 
    alert("Please fill in all required fields (Professor Name, Department, University).");
  }
});