const modSigninForm = document.getElementById("modSigninForm");

if (modSigninForm) {
  modSigninForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("mod-email").value.trim();
    const password = document.getElementById("mod-password").value.trim();

    // Dummy moderator credentials
    const moderator = {
      email: "moderator@prof.com",
      password: "mod123",
      role: "moderator"
    };

    if (email === moderator.email && password === moderator.password) {
      // Save moderator login status
      localStorage.setItem("loggedInUser", JSON.stringify(moderator));
      alert("Moderator login successful!");
      window.location.href = "moderator.html";
    } else {
      alert("Invalid credentials. Only moderator can log in here.");
    }
  });
}
