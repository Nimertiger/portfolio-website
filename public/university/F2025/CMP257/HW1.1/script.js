document.getElementById("userForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = parseInt(document.getElementById("age").value);
  const bio = document.getElementById("bio").value.trim();
  const color = document.getElementById("color").value;

  if (!name || !email || !age) return alert("Please fill in all required fields.");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return alert("Invalid email format.");
  if (age < 18 || age > 100) return alert("Age must be between 18 and 100.");
  if (bio.length > 200) return alert("Bio must not exceed 200 characters.");

  const cardGrid = document.getElementById("cardGrid");
  const col = document.createElement("div");
  col.className = "col-lg-4 col-md-6 col-sm-12";
  const card = document.createElement("div");
  card.className = "card shadow";
  card.style.backgroundColor = color || "#f8f9fa";
  const cardBody = document.createElement("div");
  cardBody.className = "card-body";
  cardBody.innerHTML = `
    <h5 class="card-title">${name}</h5>
    <p class="card-text"><strong>Email:</strong> ${email}</p>
    <p class="card-text"><strong>Age:</strong> ${age}</p>
    ${bio ? `<p class="card-text"><em>${bio}</em></p>` : ""}
  `;
  card.appendChild(cardBody);
  col.appendChild(card);
  cardGrid.appendChild(col);
  document.getElementById("userForm").reset();
});

