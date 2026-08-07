const form = document.getElementById("userForm");
const grid = document.getElementById("cardGrid");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEdit");

let editingIndex = null;

function validEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function getContrastColor(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  const brightness = (299 * r + 587 * g + 114 * b) / 1000;
  return brightness > 150 ? "#0b1220" : "#ffffff";
}

function buildCardContent(data) {
  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML = `
    <h5 class="card-title mb-2">${data.name}</h5>
    <p class="card-text mb-1"><strong>Email:</strong> ${data.email}</p>
    <p class="card-text mb-2"><strong>Age:</strong> ${data.age}</p>
    ${data.bio ? `<p class="card-text mb-3"><em>${data.bio}</em></p>` : ""}
    <div class="d-flex gap-2">
      <button class="btn btn-sm btn-light edit-btn">Edit</button>
    </div>
  `;
  return body;
}

function applyCardColor(card, hex) {
  const bg = hex || "#1a1f2e";
  const fg = getContrastColor(bg);
  card.style.backgroundColor = bg;
  card.style.color = fg;
}

function readForm() {
  return {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    age: parseInt(document.getElementById("age").value),
    bio: document.getElementById("bio").value.trim(),
    color: document.getElementById("color").value
  };
}

function clearForm() {
  form.reset();
}

function setEditingMode(on) {
  if (on) {
    submitBtn.textContent = "Update Card";
    cancelEditBtn.classList.remove("d-none");
  } else {
    submitBtn.textContent = "Add Card";
    cancelEditBtn.classList.add("d-none");
    editingIndex = null;
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const data = readForm();

  if (!data.name || !data.email || !data.age) {
    alert("Please fill in all required fields.");
    return;
  }
  if (!validEmail(data.email)) {
    alert("Invalid email format.");
    return;
  }
  if (data.age < 18 || data.age > 100) {
    alert("Age must be between 18 and 100.");
    return;
  }
  if (data.bio.length > 200) {
    alert("Bio must not exceed 200 characters.");
    return;
  }

  if (editingIndex === null) {
    const col = document.createElement("div");
    col.className = "col-lg-4 col-md-6 col-sm-12";
    const card = document.createElement("div");
    card.className = "card shadow h-100";
    applyCardColor(card, data.color && data.color !== "#000000" ? data.color : null);
    const content = buildCardContent(data);
    card.appendChild(content);
    col.appendChild(card);
    grid.appendChild(col);

    content.querySelector(".edit-btn").addEventListener("click", () => {
      const idx = Array.from(grid.children).indexOf(col);
      editingIndex = idx;
      document.getElementById("name").value = data.name;
      document.getElementById("email").value = data.email;
      document.getElementById("age").value = data.age;
      document.getElementById("bio").value = data.bio;
      document.getElementById("color").value = data.color || "#000000";
      setEditingMode(true);
    });
  } else {
    const col = grid.children[editingIndex];
    const card = col.querySelector(".card");
    card.innerHTML = "";
    applyCardColor(card, data.color && data.color !== "#000000" ? data.color : null);
    const content = buildCardContent(data);
    card.appendChild(content);

    content.querySelector(".edit-btn").addEventListener("click", () => {
      const idx = Array.from(grid.children).indexOf(col);
      editingIndex = idx;
      document.getElementById("name").value = data.name;
      document.getElementById("email").value = data.email;
      document.getElementById("age").value = data.age;
      document.getElementById("bio").value = data.bio;
      document.getElementById("color").value = data.color || "#000000";
      setEditingMode(true);
    });

    setEditingMode(false);
  }

  clearForm();
});

cancelEditBtn.addEventListener("click", function () {
  clearForm();
  setEditingMode(false);
});

