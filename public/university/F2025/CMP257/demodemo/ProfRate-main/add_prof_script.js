// Form validation and submission
const form = document.querySelector(".add-prof-form");

form.addEventListener("submit", function (e) {
  const profName = document.getElementById("profName").value.trim();
  const department = document.getElementById("department").value.trim();
  const university = document.getElementById("university").value.trim();

  if (!profName || !department || !university) {
    e.preventDefault(); 
    alert("Please fill in all required fields (Professor Name, Department, University).");
  } else {
    // Add new professor to dummy array
    const newId = professors.length + 1;
    const email = document.getElementById("email").value.trim();
    professors.push({ id: newId, name: profName, department, university, email });
    console.log("New professor added:", professors[professors.length - 1]);
    alert("Professor added successfully!");
    form.reset();
    e.preventDefault(); // prevent actual form submission for demo purposes
  }
});
