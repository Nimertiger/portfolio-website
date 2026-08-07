document.addEventListener('DOMContentLoaded', () => {
  const departmentForm = document.getElementById("departmentForm");
  const departmentSelect = document.getElementById("departmentSelect");

  // Dummy professors for all departments
  const departmentProfessors = {
    "Department of Architecture": ["Dr. Lina Khalid", "Dr. Omar Farid"],
    "Department of Economics": ["Dr. Sarah Ahmed", "Dr. Tamer Ali"],
    "Department of English": ["Dr. Geoffrey B. Miller", "Dr. Hana Youssef"],
    "Department of International Studies": ["Dr. Khaled Mansour", "Dr. Leila Hossam"],
    "Department of Media Communication": ["Dr. Omar Selim", "Dr. Nada Fathy"],
    "Department of Psychology": ["Dr. Aisha Hassan", "Dr. Karim Saleh"],
    "Department of Finance": ["Dr. Youssef Alwan", "Dr. Mona Hamed"],
    "Department of Biology, Chemistry and Environmental Sciences": ["Dr. Samir Abbas", "Dr. Fatma Nabil"],
    "Department of Accounting and Information Systems": ["Dr. Ahmed Mostafa", "Dr. Sarah Nabil"],
    "Department of Management, Strategy and Entrepreneurship": ["Dr. Tamer Salah", "Dr. Rana Khaled"],
    "Department of Marketing and Supply Chain Management": ["Dr. Hany Fathi", "Dr. Dina Samir"],
    "Department of Chemical and Biological Engineering": ["Dr. Omar Zaki", "Dr. Rania Adel"],
    "Department of Civil Engineering": ["Dr. Hossam Elmasry", "Dr. Laila Youssef"],
    "Department of Electrical Engineering": ["Dr. Khaled Fathy", "Dr. Mona Omar"],
    "Department of Industrial Engineering": ["Dr. Amr Hassan", "Dr. Salma Karim"],
    "Department of Mechanical Engineering": ["Dr. Tamer Nabil", "Dr. Dina Khaled"],
    "Department of Computer Science and Engineering": ["Dr. Mohamed Hamza", "Dr. Gheith A. Abandah"],
    "Department of Mathematics and Statistics": ["Dr. Sadok Kallel", "Dr. Ziyad M. Sharawi"],
    "Department of Physics": ["Dr. Ahmed Rami", "Dr. Lina Youssef"],
    "Department of Art and Design": ["Dr. Maya Samir", "Dr. Omar Khaled"],
    "Department of Arabic and Translational Studies": ["Dr. Salma Farid", "Dr. Youssef Tamer"]
  };

  departmentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    //Validation
    if (!departmentSelect.value) {
      alert("Please select a department before continuing.");
      return;
    }

    const selectedDept = departmentSelect.value;
    const professors = departmentProfessors[selectedDept] || [];

    //Display results as links
    let resultsDiv = document.getElementById('deptResults');
    if (!resultsDiv) {
      resultsDiv = document.createElement('div');
      resultsDiv.id = 'deptResults';
      resultsDiv.style.marginTop = '20px';
      departmentForm.appendChild(resultsDiv);
    }
    resultsDiv.innerHTML = '';

    if (professors.length === 0) {
      resultsDiv.innerHTML = `<p class="placeholder">No professors found for ${selectedDept} (dummy data).</p>`;
    } else {
      const ul = document.createElement('ul');
      professors.forEach(prof => {
        const li = document.createElement('li');

        // Create link to professor page
        const a = document.createElement('a');
        a.href = `prof.html?name=${encodeURIComponent(prof)}`; // URL parameter passes professor name
        a.textContent = prof;
        a.style.color = "#2a7df9"; // optional styling
        a.style.textDecoration = "underline";
        
        li.appendChild(a);
        ul.appendChild(li);
      });
      resultsDiv.innerHTML = `<h3>Professors in ${selectedDept}:</h3>`;
      resultsDiv.appendChild(ul);
    }
  });
});
