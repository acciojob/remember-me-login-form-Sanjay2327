const username = document.getElementById("username");
const password = document.getElementById("password");
const checkbox = document.getElementById("checkbox");
const existing = document.getElementById("existing");


function checkExisting() {
  if (localStorage.getItem("username") !== null) {
        existing.hidden = false;
    } else {
        existing.hidden = true;
    }
}
checkExisting() ;
document.addEventListener("DOMContentLoaded", checkExisting);

document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault()
    alert("Logged in as " + username.value);
    if (checkbox.checked) {
        localStorage.setItem("username", username.value);
        localStorage.setItem("password", password.value);
    } else {
        localStorage.removeItem("username");
        localStorage.removeItem("password");
    }
    checkExisting()
});

  
existing.addEventListener("click", () => {
    alert("Logged in as " + localStorage.getItem("username"))
})