const departmentForm = document.getElementById("departmentForm");
const departmentSelect = document.getElementById("departmentSelect");

departmentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!departmentSelect.value) {
    alert("Please select a department before continuing.");
    return;
    }
});