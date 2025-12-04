const loginBtn = document.querySelector("button");
const loginUsername = document.getElementById("username");
const loginPassword = document.getElementById("password");
const loginError = document.querySelector(".login-error");

loginBtn.addEventListener("click", (e) => {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let userFound = users.find((user) => user.username === loginUsername.value);

  if (!userFound) {
    loginError.textContent = "incorrect password or username";
    return;
  }

  if (userFound.password !== loginPassword.value) {
    loginError.textContent = "incorrect password or username";
    return;
  }

  localStorage.setItem("currentUser", userFound.username);
  localStorage.setItem("status", "login");
  loginError.textContent = "";

  window.location.href = "dashboard.html";
});
