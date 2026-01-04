// LOGIN VALIDATION
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const error = document.getElementById("errorMsg");
    const success = document.getElementById("successMsg");

    error.classList.add("d-none");
    success.classList.add("d-none");

    if (email === "" || password === "") {
      error.classList.remove("d-none");
    } else {
      success.classList.remove("d-none");
    }
  });
}

// REGISTER VALIDATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const fname = document.getElementById("fname").value.trim();
    const lname = document.getElementById("lname").value.trim();
    const email = document.getElementById("remail").value.trim();
    const password = document.getElementById("rpassword").value.trim();
    const cpassword = document.getElementById("cpassword").value.trim();

    const error = document.getElementById("regError");
    const success = document.getElementById("regSuccess");

    error.classList.add("d-none");
    success.classList.add("d-none");

    if (!fname || !lname || !email || !password || !cpassword) {
      error.textContent = "All fields are required";
      error.classList.remove("d-none");
    } else if (password !== cpassword) {
      error.textContent = "Passwords do not match";
      error.classList.remove("d-none");
    } else {
      success.classList.remove("d-none");
    }
  });
}
