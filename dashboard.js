let currentUser = localStorage.getItem("currentUser");
let authStatus = localStorage.getItem("status");

let msg = "";

if (authStatus === "signup") {
  msg = `Hello ${currentUser}, nice to have you here `;
} else if (authStatus === "login") {
  msg = `Welcome back ${currentUser}, nice to have you here `;
}

document.querySelector("main").textContent = msg;

// document.querySelector(
//   "main"
// ).textContent = `Hello ${currentUser}, nice to have you here.`;
