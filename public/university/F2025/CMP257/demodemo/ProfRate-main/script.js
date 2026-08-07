// SIGN UP
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("signup-username").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value.trim();

    if (username === "" || email === "" || password === "") {
      alert("Please fill out all fields.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      alert("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    // Load existing users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    if (users.some(u => u.email === email)) {
      alert("Email already registered. Please sign in.");
      return;
    }

    // Save new user
    const newUser = { username, email, password, major: "", year: "" };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("user", JSON.stringify(newUser)); // auto-login

    alert("Sign up successful! Redirecting to your dashboard...");
    signupForm.reset();
    window.location.href = "user.html";
  });
}

// SIGN IN
const signinForm = document.getElementById("signinForm");
if (signinForm) {
  signinForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("signin-email").value.trim();
    const password = document.getElementById("signin-password").value.trim();

    if (email === "" || password === "") {
      alert("Please fill out all fields.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      alert("Please enter a valid email address.");
      return;
    }

    // Load existing users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check credentials
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      alert("Invalid email or password.");
      return;
    }

    // Save current user and redirect
    localStorage.setItem("user", JSON.stringify(user));
    alert("Sign in successful! Redirecting to your dashboard...");
    signinForm.reset();
    window.location.href = "user.html";
  });
}
