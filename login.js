const loginBtn = document.querySelector("button");
const loginEmail = document.getElementById("email");
const loginPassword = document.getElementById("password");
const loginError = document.querySelector(".login-error");

loginBtn.addEventListener("click", (e) => {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let userFound = users.find((user) => user.email === loginEmail.value);

  if (!userFound) {
    loginError.textContent = "Email not found";
    return;
  }

  if (userFound.password !== loginPassword.value) {
    loginError.textContent = "incorrect password or Email";
    return;
  }

  localStorage.setItem("currentUser", userFound.username);
  localStorage.setItem("status", "login");
  loginError.textContent = "";

  window.location.href = "dashboard.html";
});
