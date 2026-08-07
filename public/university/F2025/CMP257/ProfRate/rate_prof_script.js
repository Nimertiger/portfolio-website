
const form = document.querySelector(".rate-form");
const formContainer = document.querySelector(".rate-prof");

form.addEventListener("submit", function(e) {
  e.preventDefault(); 

  const courseCode = document.getElementById("course-code").value.trim();
  const quality = parseInt(document.getElementById("quality-teaching").value);
  const difficulty = parseInt(document.getElementById("difficulty").value);
  const activity = parseInt(document.getElementById("class-activity").value);
  const review = document.getElementById("review").value.trim();

  if (!courseCode || !review || quality < 1 || quality > 10 || difficulty < 1 || difficulty > 10 || activity < 1 || activity > 10) {
    alert("Please fill all fields correctly. Ratings must be between 1–10.");
    return;
  }

  
  const oldMsg = document.querySelector(".rate-prof p.confirmation");
  if (oldMsg) oldMsg.remove(); 

  let msg = document.createElement("p");
  msg.textContent = `Thank you! Your rating for ${courseCode} has been submitted.`;
  msg.style.color = "green";
  msg.style.fontWeight = "bold";
  msg.classList.add("confirmation");

  formContainer.appendChild(msg);

  form.reset(); 
});
