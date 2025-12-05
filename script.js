const button = document.querySelector("button");
// const login = document.querySelector(".login");

button.addEventListener("click", (event) => {
  event.preventDefault();

  const username = document.getElementById("username");
  const email = document.getElementById("email");
  const password = document.getElementById("password");

  const userError = document.querySelector(".username-error");
  const mailError = document.querySelector(".email-error");
  const passwordError = document.querySelector(".password-error");

  if (username.value.trim() === "") {
    userError.textContent = "please fill in this section";
    return;
  } else if (username.value.length < 5) {
    userError.textContent = "Too short";
    return;
  } else if (username.value.length > 10) {
    userError.textContent = "Too long";
    return;
  } else {
    userError.textContent = "";
  }

  if (email.value.trim() === "") {
    mailError.textContent = "please fill in this section";
    return;
  } else if (!email.value.endsWith("@gmail.com")) {
    mailError.textContent = "invalid mail";
    return;
  } else {
    mailError.textContent = "";
  }

  if (password.value.trim() === "") {
    passwordError.textContent = "please fill in this section";
    return;
  } else if (password.value.length < 6) {
    passwordError.textContent = "password must be at least 6 characters";
    return;
  } else {
    passwordError.textContent = "";
  }

  //   localStorage.setItem("username", username.value);
  //   localStorage.setItem("email", email.value);
  //   localStorage.setItem("password", password.value);

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let mailExists = users.some((user) => user.email === email.value);
  if (mailExists) {
    mailError.textContent = "Email is already registered";
    return;
  } else {
    mailError.textContent = "";
  }

  let nameExists = users.some((user) => user.username === username.value);
  if (nameExists) {
    userError.textContent = "Username taken";
    return;
  } else {
    userError.textContent = "";
  }

  newUser = {
    id: Math.random(),
    username: username.value,
    email: email.value,
    password: password.value,
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", username.value);
  localStorage.setItem("status", "signup");

  window.location.href = "dashboard.html";
});

// login.addEventListener("click", (e) => {
//   window.location.href = "login.html";
// });
